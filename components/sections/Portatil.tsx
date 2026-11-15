"use client";
// Una única calculadora real. Sticky fija la pantalla durante el recorrido;
// transform y clip-path solo controlan su zoom. Al terminar, vuelve al flujo.
import { type ReactNode, useLayoutEffect, useRef } from "react";
import { Casa, Check, Chispa, Subida } from "@/components/calculadora/iconos";

/** Parte del recorrido en la que el portátil se queda quieto antes de empezar a acercarse. */
const PAUSA = 0.12;

const suave = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const entre = (v: number, a: number, b: number) => Math.min(1, Math.max(0, (v - a) / (b - a)));

export default function Portatil({ children }: { children: ReactNode }) {
  const pista = useRef<HTMLDivElement>(null);
  const escena = useRef<HTMLDivElement>(null);
  const hueco = useRef<HTMLDivElement>(null);
  const pantalla = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const T = pista.current!;
    const S = escena.current!;
    const H = hueco.current!;
    const P = pantalla.current!;
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const movil = window.matchMedia("(max-width: 767px)");
    const quieto = () => reducir.matches || movil.matches;
    let r0 = { x: 0, y: 0, w: 1, h: 1 };
    let b0 = 0;
    let recorrido = 0;
    let ancho = 0;
    let alto = 0;
    let raf = 0;
    let abierta = false;

    const medir = () => {
      const s = S.getBoundingClientRect();
      const r = H.getBoundingClientRect();
      r0 = { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
      b0 = r.width * 0.03; // grosor del marco: el mismo 3 % que --b en el CSS
      ancho = S.clientWidth;
      alto = S.clientHeight;
      recorrido = alto * 0.75;
      T.style.height = `${recorrido + P.offsetHeight}px`;
    };

    const pintar = () => {
      raf = 0;
      if (quieto()) return;
      const tr = T.getBoundingClientRect();
      // 1 px de margen: el scroll puede quedarse en una fracción por debajo del final.
      const p = recorrido > 0 && -tr.top < recorrido - 1 ? entre(-tr.top, 0, recorrido) : 1;
      const e = suave(entre(p, PAUSA, 1));
      const R = {
        x: r0.x * (1 - e),
        y: r0.y * (1 - e),
        w: r0.w + (ancho - r0.w) * e,
        h: r0.h + (alto - r0.h) * e,
      };
      const b = b0 * (R.w / r0.w);
      const st = T.style;
      st.setProperty("--rx", `${R.x}px`);
      st.setProperty("--ry", `${R.y}px`);
      st.setProperty("--rw", `${R.w}px`);
      st.setProperty("--rh", `${R.h}px`);
      st.setProperty("--b", `${b}px`);
      st.setProperty("--fuera", `${entre(p, 0.03, 0.24)}`);
      T.classList.toggle("is-cerca", tr.top < alto * 0.55);

      if (p >= 1) {
        if (!abierta) {
          P.style.transform = "";
          P.style.clipPath = "";
          P.classList.add("is-abierta");
          T.classList.add("is-abierta");
          abierta = true;
        }
        return;
      }
      abierta = false;
      P.classList.remove("is-abierta");
      T.classList.remove("is-abierta");
      // Dónde caería la sección sin transformar y dónde está la escena fijada.
      // El anclaje sticky mantiene el contenido inmóvil sin compensar el scroll.
      // Solo se transforma la pantalla completa, nunca su contenido.
      const k = R.w / ancho;
      const visible = R.h / k;
      const radio = (b * 0.4) / k;
      P.style.transform = `translate3d(${R.x}px, ${R.y}px, 0) scale(${k})`;
      P.style.clipPath = `inset(0 0 ${Math.max(0, P.offsetHeight - visible)}px 0 round ${radio}px)`;
    };

    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(pintar);
    };
    const recalcular = () => {
      if (quieto()) return;
      medir();
      abierta = false;
      pintar();
    };
    const aplicarMovimiento = () => {
      T.classList.toggle("is-quieto", quieto());
      P.classList.toggle("is-quieto", quieto());
      if (quieto()) {
        P.style.transform = "";
        P.style.clipPath = "";
        T.style.height = "auto";
      } else recalcular();
    };

    // Clic en la pantalla o foco dentro de ella antes de abrirse: lleva al final del zoom.
    const irAlFinal = (suaveScroll: boolean) => {
      const tr = T.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + tr.top + recorrido, behavior: suaveScroll ? "smooth" : "auto" });
    };
    const alClicar = () => irAlFinal(true);
    const alEnfocar = () => {
      if (!abierta && !quieto()) irAlFinal(false);
    };
    const alNavegar = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash || hash === "#" || quieto() || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const target = document.getElementById(hash.slice(1));
      if (!target || !P.contains(target)) return;
      event.preventDefault();
      const scale = P.getBoundingClientRect().width / P.offsetWidth;
      const offset = (target.getBoundingClientRect().top - P.getBoundingClientRect().top) / scale;
      const top = window.scrollY + T.getBoundingClientRect().top + recorrido + Math.max(0, offset - 110);
      window.scrollTo({ top, behavior: "smooth" });
    };
    const boton = S.querySelector<HTMLButtonElement>(".lx-hit");

    aplicarMovimiento();
    // Las visitas desde otras páginas con /#calculadora deben terminar el zoom
    // antes de colocar el destino; su posición transformada no es el destino real.
    let activo = true;
    const abrirDestino = () => {
      if (!activo || quieto() || !window.location.hash) return;
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target || !P.contains(target)) return;
      const scale = P.getBoundingClientRect().width / P.offsetWidth;
      const offset = (target.getBoundingClientRect().top - P.getBoundingClientRect().top) / scale;
      window.scrollTo({ top: window.scrollY + T.getBoundingClientRect().top + recorrido + Math.max(0, offset - 90), behavior: "instant" });
    };
    document.fonts.ready.then(abrirDestino);
    window.addEventListener("hashchange", abrirDestino);
    const ro = new ResizeObserver(recalcular);
    ro.observe(P);
    ro.observe(document.documentElement);
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", recalcular);
    reducir.addEventListener("change", aplicarMovimiento);
    movil.addEventListener("change", aplicarMovimiento);
    boton?.addEventListener("click", alClicar);
    P.addEventListener("focusin", alEnfocar);
    document.addEventListener("click", alNavegar);
    return () => {
      activo = false;
      window.removeEventListener("hashchange", abrirDestino);
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", recalcular);
      reducir.removeEventListener("change", aplicarMovimiento);
      movil.removeEventListener("change", aplicarMovimiento);
      boton?.removeEventListener("click", alClicar);
      P.removeEventListener("focusin", alEnfocar);
      document.removeEventListener("click", alNavegar);
    };
  }, []);

  return (
    <>
      <div className="lx-track" ref={pista}>
        <div className="lx-stage" ref={escena}>
          <div className="lx-slot" ref={hueco} aria-hidden />
          <div className="lx-laptop" aria-hidden>
            <div className="lx-lid">
              <span className="lx-cam" />
            </div>
            <div className="lx-glass" />
            <div className="lx-base">
              <span className="lx-notch" />
            </div>
            <div className="lx-shadow" />
          </div>
          <button type="button" className="lx-hit" tabIndex={-1} aria-hidden />
        </div>
        {/* Capa por encima de la pantalla (la calculadora va entre el portátil y esta capa). */}
        <div className="lx-over" aria-hidden>
          <div className="lx-bubbles">
            <Burbuja n={1} icono={<Chispa />} titulo="Asesor IA" hora="ahora">
              Prueba qué cambia en tu presupuesto si aportas <b>10.000 € más</b>.
            </Burbuja>
            <Burbuja n={2} icono={<Subida />} titulo="Tipos de hipoteca" hora="simulación">
              Te comparo fija, variable y mixta con tu cuota real.
            </Burbuja>
            <Burbuja n={3} icono={<Check />} titulo="Ejemplo de viabilidad" hora="hace 1 min">
              Tu cuota sería el 23 % de tus ingresos: en este ejemplo.
            </Burbuja>
            <Burbuja n={4} icono={<Casa />} titulo="Madrid" hora="≈ 59 m²">
              Tu presupuesto traducido a metros, provincia a provincia.
            </Burbuja>
          </div>
          <p className="lx-hint">
            <span className="lx-mouse" /> Sigue bajando para abrir la calculadora
          </p>
        </div>
        <div className="lx-screen" ref={pantalla}>
          {children}
        </div>
      </div>
    </>
  );
}

function Burbuja({ n, icono, titulo, hora, children }: { n: number; icono: ReactNode; titulo: string; hora: string; children: ReactNode }) {
  return (
    <div className={`lx-bubble lx-bubble-${n}`}>
      <div className="lx-bubble-head">
        <span className="lx-bubble-ico">{icono}</span>
        <b>{titulo}</b>
        <span className="lx-bubble-time">{hora}</span>
      </div>
      <p>{children}</p>
    </div>
  );
}
