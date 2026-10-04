// Convierte el texto libre del usuario en datos de la calculadora (Claude con herramienta forzada).
// Sin clave o si Claude falla, usa el intérprete local.
import { interpretar } from "@/lib/hipoteca/parser";
import {
  HERRAMIENTA_EXTRAER, MODELO, SISTEMA_EXTRAER, camposDeHerramienta, claude, faltanLocal, limitar, resumenLocal,
} from "@/lib/hipoteca/ia";

export async function POST(req: Request) {
  if (!limitar(req)) return Response.json({ error: "Demasiadas peticiones. Prueba en unos minutos." }, { status: 429 });
  let texto = "";
  try {
    const body = await req.json();
    texto = typeof body?.texto === "string" ? body.texto.trim().slice(0, 1200) : "";
  } catch {
    return Response.json({ error: "Petición no válida." }, { status: 400 });
  }
  if (texto.length < 6) return Response.json({ error: "Cuéntanos un poco más sobre tu situación." }, { status: 400 });

  const ia = claude();
  if (ia) {
    try {
      const msg = await ia.messages.create(
        {
          model: MODELO,
          max_tokens: 600,
          system: SISTEMA_EXTRAER,
          tools: [HERRAMIENTA_EXTRAER],
          tool_choice: { type: "tool", name: HERRAMIENTA_EXTRAER.name },
          messages: [{ role: "user", content: texto }],
        },
        { signal: req.signal },
      );
      const uso = msg.content.find((b) => b.type === "tool_use");
      if (uso && uso.type === "tool_use") {
        const r = camposDeHerramienta(uso.input as Record<string, unknown>);
        return Response.json({ ...r, fuente: "ia" });
      }
    } catch (e) {
      console.error("[ia/extraer]", e instanceof Error ? e.message : e);
    }
  }
  const campos = interpretar(texto);
  return Response.json({ campos, faltan: faltanLocal(campos), resumen: resumenLocal(campos), fuente: "local" });
}
