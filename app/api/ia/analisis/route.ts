// Análisis del caso y preguntas de seguimiento, en streaming de texto.
// El servidor recalcula todo a partir de los datos: nunca se fía de cifras que lleguen del cliente.
import { sanear } from "@/lib/hipoteca/calculo";
import {
  MODELO, PEDIR_ANALISIS, SISTEMA_ANALISIS, analisisLocal, claude, contexto, limitar, respuestaLocal,
} from "@/lib/hipoteca/ia";

interface Mensaje { rol: "usuario" | "ia"; texto: string }

export async function POST(req: Request) {
  if (!limitar(req, 30)) return new Response("Demasiadas peticiones. Prueba en unos minutos.", { status: 429 });
  let body: { datos?: unknown; precioObjetivo?: unknown; pregunta?: unknown; historial?: unknown };
  try {
    body = await req.json();
  } catch {
    return new Response("Petición no válida.", { status: 400 });
  }
  const datos = sanear((body.datos ?? {}) as object);
  const precioObjetivo =
    typeof body.precioObjetivo === "number" && body.precioObjetivo > 0 && body.precioObjetivo < 1e8 ? body.precioObjetivo : null;
  const pregunta = typeof body.pregunta === "string" ? body.pregunta.trim().slice(0, 500) : "";
  const historial: Mensaje[] = Array.isArray(body.historial)
    ? body.historial
        .filter((m): m is Mensaje => !!m && (m.rol === "usuario" || m.rol === "ia") && typeof m.texto === "string")
        .slice(-8)
        .map((m) => ({ rol: m.rol, texto: m.texto.slice(0, 2500) }))
    : [];

  const ia = claude();
  const local = () =>
    new Response(pregunta ? respuestaLocal(pregunta, datos, precioObjetivo) : analisisLocal(datos, precioObjetivo), {
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-fuente": "local" },
    });
  if (!ia) return local();

  // Conversación con turnos alternos que empieza y acaba en el usuario. Si el hilo arranca con
  // el análisis de la IA, delante va la petición que lo generó.
  const turnos: Mensaje[] = pregunta ? [...historial, { rol: "usuario", texto: pregunta }] : [{ rol: "usuario", texto: PEDIR_ANALISIS }];
  if (turnos[0].rol === "ia") turnos.unshift({ rol: "usuario", texto: PEDIR_ANALISIS });
  const mensajes: { role: "user" | "assistant"; content: string }[] = [];
  for (const m of turnos) {
    const role = m.rol === "usuario" ? "user" : "assistant";
    const ultimo = mensajes[mensajes.length - 1];
    if (ultimo?.role === role) ultimo.content += `\n\n${m.texto}`;
    else mensajes.push({ role, content: m.texto });
  }

  const stream = ia.messages.stream(
    {
      model: MODELO,
      max_tokens: pregunta ? 500 : 700,
      system: `${SISTEMA_ANALISIS}\n\nCONTEXTO\n${contexto(datos, precioObjetivo)}${
        pregunta ? "\n\nResponde a la última pregunta en unas 100 palabras. Si no trata de hipotecas o de comprar vivienda, redirígela con amabilidad." : ""
      }`,
      messages: mensajes,
    },
    { signal: req.signal },
  );

  // Se espera al primer evento antes de responder: si Claude falla de entrada (clave, cuota,
  // caída), la respuesta es la local y la interfaz la marca como «Automático», no como «IA».
  const eventos = stream[Symbol.asyncIterator]();
  let siguiente: Awaited<ReturnType<typeof eventos.next>>;
  try {
    siguiente = await eventos.next();
  } catch (e) {
    console.error("[ia/analisis]", e instanceof Error ? e.message : e);
    return local();
  }

  const enc = new TextEncoder();
  const cuerpo = new ReadableStream<Uint8Array>({
    async start(ctrl) {
      try {
        while (!siguiente.done) {
          const ev = siguiente.value;
          if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") ctrl.enqueue(enc.encode(ev.delta.text));
          siguiente = await eventos.next();
        }
      } catch (e) {
        // Corte a mitad de respuesta: se cierra con un aviso y lo ya escrito se queda.
        console.error("[ia/analisis]", e instanceof Error ? e.message : e);
        ctrl.enqueue(enc.encode("\n\n(Se ha cortado la respuesta. Vuelve a intentarlo.)"));
      }
      ctrl.close();
    },
    cancel() {
      stream.abort();
    },
  });
  return new Response(cuerpo, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-fuente": "ia" },
  });
}
