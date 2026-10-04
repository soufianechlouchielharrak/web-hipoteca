"use client";
import { type FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { type Datos, type Escenario, eur } from "@/lib/hipoteca/calculo";
import type { Campos } from "@/lib/hipoteca/parser";
import { Check, Chispa, Enviar, Micro, Recargar, Subida } from "./iconos";
import { TextoIA, leerTexto } from "./util";
import { claseDictado, mensajeErrorVoz, type Reconocedor } from "@/lib/hipoteca/dictado";

export interface Turno {
  rol: "usuario" | "ia";
  texto: string;
}

/** Estado del asesor: análisis inicial y preguntas de seguimiento sobre los datos actuales. */
export function useAsistente(datos: Datos, precioObjetivo: number | null) {
  const [hilo, setHilo] = useState<Turno[]>([]);
  const [cargando, setCargando] = useState(false);
  const [fuente, setFuente] = useState<"ia" | "local" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [firma, setFirma] = useState<string | null>(null);
  const ctrl = useRef<AbortController | null>(null);
  const hiloRef = useRef(hilo);
  hiloRef.current = hilo;
  const actual = useRef({ datos, precioObjetivo });
  actual.current = { datos, precioObjetivo };

  const pedir = useCallback(async (pregunta?: string) => {
    ctrl.current?.abort();
    const ac = new AbortController();
    ctrl.current = ac;
    const { datos, precioObjetivo } = actual.current;
    const previo = pregunta ? hiloRef.current : [];
    const base: Turno[] = pregunta ? [...previo, { rol: "usuario", texto: pregunta }] : [];
    setHilo([...base, { rol: "ia", texto: "" }]);
    setCargando(true);
    setError(null);
    if (!pregunta) setFirma(JSON.stringify([datos, precioObjetivo]));
    try {
      const res = await fetch("/api/ia/analisis", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ datos, precioObjetivo, pregunta, historial: previo }),
        signal: ac.signal,
      });
      if (!res.ok) throw new Error((await res.text()) || "No se ha podido conectar con el asesor.");
      setFuente(res.headers.get("x-fuente") === "ia" ? "ia" : "local");
      await leerTexto(res, (texto) => setHilo([...base, { rol: "ia", texto }]));
    } catch (e) {
      if (ac.signal.aborted) return;
      setError(e instanceof Error ? e.message : "No se ha podido conectar con el asesor.");
      setHilo(base.length ? base.slice(0, -1) : []);
    } finally {
      if (ctrl.current === ac) setCargando(false);
    }
  }, []);

  useEffect(() => () => ctrl.current?.abort(), []);

  return {
    hilo, cargando, fuente, error,
    desactualizado: firma !== null && firma !== JSON.stringify([datos, precioObjetivo]),
    analizar: useCallback(() => pedir(), [pedir]),
    preguntar: useCallback((q: string) => pedir(q), [pedir]),
  };
}
export type Asistente = ReturnType<typeof useAsistente>;

// ---------------------------------------------------------------------------------------------
// Caja de texto libre

const EJEMPLOS = [
  {
    titulo: "Pareja en Valencia",
    texto: "Somos una pareja de 34 y 36 años, cobramos 2.300 y 1.900 € netos al mes, tenemos 60.000 € ahorrados y queremos comprar en Valencia. Los dos tenemos contrato indefinido.",
  },
  {
    titulo: "Funcionaria en Bilbao",
    texto: "Tengo 29 años, soy funcionaria, cobro 2.100 € netos y tengo 35.000 € ahorrados. Me gusta un piso en Bilbao de unos 250.000 €.",
  },
  {
    titulo: "Autónomo en Málaga",
    texto: "Soy autónomo en Málaga, tengo 45 años, ingreso unos 3.500 € al mes, tengo 90.000 € ahorrados y pago 300 € al mes del coche. Busco obra nueva.",
  },
];

export function CuentaIA({ alRellenar }: { alRellenar: (c: Campos) => void }) {
  const [texto, setTexto] = useState("");
  useEffect(() => {
    const recibir = (event: Event) => {
      const value = (event as CustomEvent<unknown>).detail;
      if (typeof value === "string") setTexto(value.slice(0, 1200));
    };
    window.addEventListener("hipoteca:consulta", recibir);
    return () => window.removeEventListener("hipoteca:consulta", recibir);
  }, []);
  const [cargando, setCargando] = useState(false);
  const [estado, setEstado] = useState<{ resumen: string; faltan: string[]; fuente: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dictado, setDictado] = useState<"listo" | "iniciando" | "escuchando">("listo");
  const [vozMensaje, setVozMensaje] = useState("");
  const rec = useRef<Reconocedor | null>(null);
  const timerVoz = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const parar = () => rec.current?.stop();
    const ocultar = () => { if (document.hidden) parar(); };
    document.addEventListener("visibilitychange", ocultar);
    return () => {
      document.removeEventListener("visibilitychange", ocultar);
      if (timerVoz.current) clearTimeout(timerVoz.current);
      const r = rec.current;
      if (r) { r.onstart = r.onend = r.onerror = r.onresult = null; r.abort(); }
    };
  }, []);

  const dictar = () => {
    if (rec.current) {
      if (dictado === "iniciando") rec.current.abort();
      else rec.current.stop();
      setVozMensaje("Terminando dictado…");
      return;
    }
    if (!window.isSecureContext) {
      setVozMensaje("El micrófono necesita una conexión HTTPS. Abre la versión segura de la web para dictar.");
      return;
    }
    const Clase = claseDictado();
    if (!Clase) {
      setVozMensaje("Tu navegador no incluye dictado web. Puedes usar el micrófono del teclado de tu móvil o escribir aquí.");
      document.getElementById("hc-texto")?.focus();
      return;
    }
    const r = new Clase();
    r.lang = "es-ES";
    r.interimResults = true;
    // Una intervención por sesión también funciona en navegadores móviles.
    r.continuous = false;
    const inicio = texto.trim() ? `${texto.trim()} ` : "";
    let recibido = false;
    let fallo = false;
    r.onstart = () => {
      if (rec.current !== r) return;
      if (timerVoz.current) clearTimeout(timerVoz.current);
      setDictado("escuchando");
      setVozMensaje("Te escucho. Habla y pulsa Parar cuando termines.");
    };
    r.onresult = (event) => {
      if (rec.current !== r) return;
      const partes = Array.from(event.results, (result) => result[0].transcript.trim());
      recibido = partes.some(Boolean);
      setTexto((inicio + partes.join(" ")).slice(0, 1200));
    };
    r.onerror = (event) => {
      if (rec.current !== r) return;
      fallo = true;
      if (timerVoz.current) clearTimeout(timerVoz.current);
      rec.current = null;
      setVozMensaje(event.error === "aborted" ? "Dictado detenido. Puedes revisar el texto." : mensajeErrorVoz(event.error));
      setDictado("listo");
    };
    r.onend = () => {
      if (rec.current && rec.current !== r) return;
      if (timerVoz.current) clearTimeout(timerVoz.current);
      rec.current = null;
      setDictado("listo");
      if (!fallo) setVozMensaje(recibido ? "Texto listo. Revísalo y pulsa Rellenar con IA." : "No he recibido texto. Pulsa Dictar para volver a intentarlo.");
    };
    rec.current = r;
    setDictado("iniciando");
    setVozMensaje("Permite el acceso al micrófono si el navegador lo solicita.");
    try {
      r.start();
      timerVoz.current = setTimeout(() => {
        fallo = true;
        r.abort();
        rec.current = null;
        setDictado("listo");
        setVozMensaje("No se ha iniciado el micrófono. Comprueba el permiso del navegador y vuelve a intentarlo.");
      }, 15000);
    } catch {
      rec.current = null;
      setDictado("listo");
      setVozMensaje(mensajeErrorVoz("start"));
    }
  };

  const enviar = async (e?: FormEvent) => {
    e?.preventDefault();
    rec.current?.stop();
    if (texto.trim().length < 6) {
      setError("Cuéntanos un poco más: ahorros, ingresos, edad y dónde quieres comprar.");
      return;
    }
    setCargando(true);
    setError(null);
    try {
      const res = await fetch("/api/ia/extraer", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ texto }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "No se ha podido leer tu situación.");
      setEstado({ resumen: json.resumen, faltan: json.faltan ?? [], fuente: json.fuente });
      alRellenar(json.campos ?? {});
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se ha podido leer tu situación.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <form className="hc-card hc-ask" onSubmit={enviar}>
      <div className="hc-ask-head">
        <span className="hc-ai-badge"><Chispa /></span>
        <div>
          <h3 className="hc-h3">Cuéntaselo a la IA</h3>

        </div>
      </div>
      <div className="hc-ask-box">
        <label className="hc-sr" htmlFor="hc-texto">Tu situación</label>
        <textarea
          id="hc-texto"
          rows={2}
          maxLength={1200}
          value={texto}
          placeholder="Ej.: 2.500 €/mes, 40.000 € de ahorro, 34 años. Quiero comprar en Valencia."
          readOnly={dictado !== "listo"}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) enviar();
          }}
        />
        <div className="hc-ask-actions">
          {(
            <button
              type="button"
              className={`hc-voice-btn${dictado === "escuchando" ? " is-live" : ""}`}
              onClick={dictar}
              disabled={cargando}
              aria-describedby="hc-voz-status"
              aria-pressed={dictado === "escuchando"}
              aria-label={dictado !== "listo" ? "Parar el dictado" : "Dictar por voz"}
              title={dictado !== "listo" ? "Parar el dictado" : "Dictar por voz"}
            >
              <Micro /> {dictado === "iniciando" ? "Cancelar" : dictado === "escuchando" ? "Parar" : "Dictar"}
            </button>
          )}
          <button type="submit" className="hc-btn hc-btn-ai" disabled={cargando || dictado !== "listo"}>
            {cargando ? <span className="hc-spinner" aria-hidden /> : <Chispa />}
            {cargando ? "Leyendo tu situación…" : "Rellenar con IA"}
          </button>
        </div>
      </div>
      <p id="hc-voz-status" className="hc-voice-status" role="status" aria-live="polite">{vozMensaje}</p>
      <details className="hc-examples"><summary>Ver ejemplos</summary>
      <div className="hc-chips" aria-label="Ejemplos">
        {EJEMPLOS.map((ej) => (
          <button key={ej.titulo} type="button" className="hc-chip" onClick={() => setTexto(ej.texto)}>
            {ej.titulo}
          </button>
        ))}
      </div>
      </details>
      <div aria-live="polite">
        {error && <p className="hc-note hc-note-error">{error}</p>}
        {estado && !error && (
          <p className="hc-note hc-note-ok">
            <Check /> <span>{estado.resumen}{estado.faltan.length > 0 && <> Revisa abajo: <b>{estado.faltan.join(", ")}</b>.</>}</span>
          </p>
        )}
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------------------------
// Asesor: escenarios, análisis y preguntas

const SUGERENCIAS = ["¿Me conviene fija o variable?", "¿Qué ayudas puedo pedir?", "¿Cuánto debería ahorrar?", "¿Qué gastos tendré?"];

export function Asesor({ a, escenarios }: { a: Asistente; escenarios: Escenario[] }) {
  const [pregunta, setPregunta] = useState("");
  const fin = useRef<HTMLDivElement>(null);
  const hayAnalisis = a.hilo.length > 0;

  useEffect(() => {
    const el = fin.current?.parentElement;
    if (el) el.scrollTop = el.scrollHeight;
  }, [a.hilo]);

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    const q = pregunta.trim();
    if (!q || a.cargando) return;
    setPregunta("");
    a.preguntar(q);
  };

  return (
    <section className="hc-card hc-advisor" aria-labelledby="hc-asesor">
      <div className="hc-advisor-head">
        <span className="hc-ai-badge"><Chispa /></span>
        <div>
          <h3 className="hc-h3" id="hc-asesor">Tu asesor con IA</h3>
          <p className="hc-muted">Te explica el resultado, cómo mejorarlo y responde a tus dudas.</p>
        </div>
        {a.fuente && <span className={`hc-tag${a.fuente === "ia" ? " is-ai" : ""}`}>{a.fuente === "ia" ? "IA" : "Automático"}</span>}
      </div>

      {escenarios.length > 0 && (
        <div className="hc-scen">
          <p className="hc-k">Cómo subir tu presupuesto</p>
          <ul>
            {escenarios.slice(0, 3).map((e) => (
              <li key={e.id} title={e.detalle}>
                <Subida className="hc-scen-ico" />
                <span className="hc-scen-t">{e.titulo}</span>
                <span className="hc-scen-v">{eur(e.precio)}<small>+{eur(e.delta)}</small></span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!hayAnalisis ? (
        <button type="button" className="hc-btn hc-btn-ai hc-btn-block" onClick={a.analizar} disabled={a.cargando}>
          <Chispa /> Analizar mi caso con IA
        </button>
      ) : (
        <div className="hc-thread" aria-live="polite" aria-busy={a.cargando}>
          {a.hilo.map((t, i) =>
            t.rol === "usuario" ? (
              <p key={i} className="hc-msg-user">{t.texto}</p>
            ) : (
              <div key={i} className="hc-msg-ai">
                {t.texto ? <TextoIA texto={t.texto} /> : <span className="hc-typing" aria-label="Escribiendo"><i /><i /><i /></span>}
                {a.cargando && i === a.hilo.length - 1 && t.texto && <span className="hc-caret" aria-hidden />}
              </div>
            ),
          )}
          <div ref={fin} />
        </div>
      )}

      {a.desactualizado && !a.cargando && (
        <button type="button" className="hc-stale" onClick={a.analizar}>
          <Recargar /> Has cambiado los datos: actualizar el análisis
        </button>
      )}
      {a.error && <p className="hc-note hc-note-error">{a.error}</p>}

      {hayAnalisis && (
        <>
          <div className="hc-chips">
            {SUGERENCIAS.map((s) => (
              <button key={s} type="button" className="hc-chip" disabled={a.cargando} onClick={() => a.preguntar(s)}>
                {s}
              </button>
            ))}
          </div>
          <form className="hc-ask-line" onSubmit={enviar}>
            <label className="hc-sr" htmlFor="hc-pregunta">Pregunta al asesor</label>
            <input
              id="hc-pregunta"
              value={pregunta}
              maxLength={500}
              autoComplete="off"
              placeholder="Pregunta lo que quieras sobre tu hipoteca…"
              onChange={(e) => setPregunta(e.target.value)}
            />
            <button type="submit" className="hc-icon-btn hc-icon-btn-solid" disabled={a.cargando || !pregunta.trim()} aria-label="Enviar pregunta">
              <Enviar />
            </button>
          </form>
        </>
      )}
    </section>
  );
}
