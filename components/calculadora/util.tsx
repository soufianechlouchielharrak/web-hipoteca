"use client";
import { Fragment, type ReactNode, useEffect, useRef, useState } from "react";

/** Pinta el texto de la IA: párrafos, listas con "- " y **negritas**. Sin HTML del modelo. */
export function TextoIA({ texto }: { texto: string }) {
  const bloques = texto.replace(/\r/g, "").split(/\n{2,}/).filter((b) => b.trim());
  return (
    <>
      {bloques.map((b, i) => {
        const lineas = b.split("\n").filter((l) => l.trim());
        if (lineas.length && lineas.every((l) => /^\s*([-•*]|\d+\.)\s+/.test(l)))
          return (
            <ul key={i}>
              {lineas.map((l, j) => (
                <li key={j}>{negritas(l.replace(/^\s*([-•*]|\d+\.)\s+/, ""))}</li>
              ))}
            </ul>
          );
        return (
          <p key={i}>
            {lineas.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                {negritas(l.replace(/^#+\s*/, ""))}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}

function negritas(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*)/g).map((t, i) => (t.startsWith("**") && t.endsWith("**") ? <strong key={i}>{t.slice(2, -2)}</strong> : t));
}

/** Valor que se acerca al objetivo en ~0,6 s: para que las cifras grandes "cuenten" al cambiar. */
export function useAnimado(objetivo: number, ms = 600) {
  const [v, setV] = useState(objetivo);
  const desde = useRef(objetivo);
  const actual = useRef(objetivo);
  useEffect(() => {
    desde.current = actual.current;
    const t0 = performance.now();
    let raf = 0;
    const paso = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      actual.current = desde.current + (objetivo - desde.current) * e;
      setV(actual.current);
      if (k < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [objetivo, ms]);
  return v;
}

/** Lee una respuesta de texto en streaming y avisa con el texto acumulado. */
export async function leerTexto(res: Response, alRecibir: (texto: string) => void) {
  if (!res.body) {
    const t = await res.text();
    alRecibir(t);
    return t;
  }
  const lector = res.body.getReader();
  const dec = new TextDecoder();
  let texto = "";
  for (;;) {
    const { done, value } = await lector.read();
    if (done) break;
    texto += dec.decode(value, { stream: true });
    alRecibir(texto);
  }
  return texto;
}
