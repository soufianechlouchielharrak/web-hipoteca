"use client";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { type EntradaBusqueda, palabrasDe, plano, preparar, puntuar, resaltar } from "@/lib/busqueda";
import { CONTACTO } from "@/lib/contacto";
import WhatsAppLink from "@/components/WhatsAppLink";

const SUGERENCIAS = ["me han denegado la hipoteca", "cuánto me prestan", "gastos de comprar", "euríbor", "autónomos", "arras", "TAE", "documentación"];
const POR_DEFECTO = 10;

function Resaltado({ texto, palabras }: { texto: string; palabras: string[] }) {
  return <>{resaltar(texto, palabras).map((t, i) => (t.m ? <mark key={i}>{t.s}</mark> : <span key={i}>{t.s}</span>))}</>;
}

/**
 * Buscador instantáneo de guías, herramientas y términos del glosario. Mientras no se escribe nada, muestra el índice
 * por categorías (`children`, que llega ya renderizado en el servidor y por eso sigue siendo rastreable).
 */
export default function BuscadorGuias({ indice, children }: { indice: EntradaBusqueda[]; children: ReactNode }) {
  const [q, setQ] = useState("");
  const [todos, setTodos] = useState(false);
  const preparadas = useMemo(() => indice.map(preparar), [indice]);

  // Permite enlaces como /guias?q=euribor
  useEffect(() => {
    const inicial = new URLSearchParams(window.location.search).get("q");
    if (inicial) setQ(inicial.slice(0, 80));
  }, []);

  const palabras = useMemo(() => palabrasDe(q), [q]);
  const raices = useMemo(() => palabras.map((w) => w.p), [palabras]);
  const frase = useMemo(() => plano(q).replace(/[^a-z0-9]+/g, " ").trim(), [q]);
  const resultados = useMemo(() => {
    if (palabras.length === 0) return [];
    return preparadas
      .map((x) => ({ e: x.e, p: puntuar(x, palabras, frase) }))
      .filter((r): r is { e: EntradaBusqueda; p: number } => r.p !== null)
      .sort((a, b) => b.p - a.p || a.e.t.localeCompare(b.e.t, "es"));
  }, [preparadas, palabras, frase]);

  const buscando = q.trim().length > 0;
  const visibles = todos ? resultados : resultados.slice(0, POR_DEFECTO);
  const estado = !buscando ? "" : resultados.length === 0 ? "Sin resultados" : `${resultados.length} ${resultados.length === 1 ? "resultado" : "resultados"}`;

  return (
    <div className="buscador">
      <form className="buscador-form" role="search" onSubmit={(e) => { e.preventDefault(); if (resultados[0]) window.location.href = resultados[0].e.u; }}>
        <label className="buscador-label" htmlFor="buscador-q">¿Qué estás buscando?</label>
        <div className="buscador-caja">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m15.5 15.5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          <input
            id="buscador-q"
            type="search"
            value={q}
            autoComplete="off"
            enterKeyHint="search"
            placeholder="Escribe tu duda: «gastos», «me han denegado la hipoteca»…"
            onChange={(e) => { setQ(e.target.value.slice(0, 80)); setTodos(false); }}
            onKeyDown={(e) => { if (e.key === "Escape") setQ(""); }}
          />
          {buscando && <button type="button" className="buscador-borrar" aria-label="Borrar búsqueda" onClick={() => setQ("")}>×</button>}
        </div>
      </form>

      {!buscando && (
        <div className="buscador-chips">
          <span>Prueba con:</span>
          {SUGERENCIAS.map((s) => <button type="button" key={s} onClick={() => { setQ(s); setTodos(false); }}>{s}</button>)}
        </div>
      )}

      <p className="solo-lectores" role="status" aria-live="polite">{estado}</p>

      {buscando && (
        <section className="buscador-res" aria-label="Resultados de la búsqueda">
          {resultados.length > 0 ? (
            <>
              <p className="buscador-cuenta">{estado} para «{q.trim()}»</p>
              <ul>
                {visibles.map(({ e }) => (
                  <li key={e.u}>
                    <a href={e.u} className="buscador-item">
                      {e.img && /* eslint-disable-next-line @next/next/no-img-element */ <img src={e.img} alt="" width={96} height={60} loading="lazy" decoding="async" />}
                      <span className="buscador-item-txt">
                        <span className="buscador-item-meta"><i>{e.tipo}</i>{e.cat}</span>
                        <b><Resaltado texto={e.t} palabras={raices} /></b>
                        <small><Resaltado texto={e.d} palabras={raices} /></small>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              {!todos && resultados.length > POR_DEFECTO && (
                <button type="button" className="buscador-mas" onClick={() => setTodos(true)}>Mostrar los {resultados.length} resultados</button>
              )}
            </>
          ) : (
            <div className="buscador-vacio">
              <p><b>No hemos encontrado nada para «{q.trim()}».</b> Prueba con otras palabras (por ejemplo, «cuota», «impuestos» o «documentos») o con una de estas búsquedas:</p>
              <div className="buscador-chips">
                {SUGERENCIAS.map((s) => <button type="button" key={s} onClick={() => setQ(s)}>{s}</button>)}
              </div>
              <p>¿Sigues sin encontrarlo? Cuéntale tu caso a {CONTACTO.nombre || "un broker"} sin coste: <a href="/simulacion-gratuita">pide tu simulación gratuita</a>{CONTACTO.whatsapp && <> o <WhatsAppLink className="wa-link">escríbele por WhatsApp</WhatsAppLink></>}.</p>
            </div>
          )}
        </section>
      )}

      <div hidden={buscando}>{children}</div>
    </div>
  );
}
