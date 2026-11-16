import type { ReactNode } from "react";
import type { IconoId } from "@/lib/guias-largas/tipos";
import { PIE_IMAGEN, imagenDe } from "@/lib/guias-imagenes";

// Iconos de línea en una cuadrícula de 48 × 48.
const ICONOS: Record<IconoId, ReactNode> = {
  casa: <><path d="M6 23 24 7l18 16" /><path d="M10 20v21h28V20" /><path d="M20 41V28h8v13" /></>,
  documento: <><path d="M12 6h16l8 8v28H12z" /><path d="M28 6v8h8" /><path d="M18 24h12M18 31h12" /></>,
  calculadora: <><rect x="11" y="6" width="26" height="36" rx="3" /><rect x="16" y="11" width="16" height="7" /><path d="M17 25h2M24 25h2M31 25h0M17 31h2M24 31h2M31 31h0M17 37h2M24 37h2" /></>,
  escudo: <><path d="M24 5l15 6v12c0 10-7 17-15 20-8-3-15-10-15-20V11z" /><path d="m17 24 5 5 9-11" /></>,
  calendario: <><rect x="8" y="10" width="32" height="30" rx="3" /><path d="M8 19h32M16 6v7M32 6v7" /><path d="M16 26h2M23 26h2M30 26h2M16 33h2M23 33h2" /></>,
  personas: <><circle cx="17" cy="16" r="6" /><circle cx="33" cy="18" r="5" /><path d="M5 40c0-8 5-13 12-13s12 5 12 13M30 28c6 0 11 4 11 11" /></>,
  hoja: <><path d="M10 38C10 20 22 8 40 8c0 18-10 30-28 30" /><path d="M10 38 26 22" /></>,
  balanza: <><path d="M24 8v32M12 40h24M10 14h28" /><path d="M10 14 5 26h10zM38 14l-5 12h10z" /></>,
  llave: <><circle cx="17" cy="19" r="8" /><path d="m23 25 17 17M34 36l4-4M29 31l3-3" /></>,
  lupa: <><circle cx="21" cy="21" r="12" /><path d="m30 30 12 12" /></>,
  grafico: <><path d="M8 40h34M8 40V8" /><path d="M14 32v-8M23 32V16M32 32v-12M41 32V12" /></>,
  cartera: <><rect x="6" y="14" width="36" height="26" rx="3" /><path d="M6 22h36M18 14V9h12v5" /><circle cx="24" cy="31" r="2" /></>,
};

const PALETA = ["#102333", "#b8904f", "#d8b574", "#acbac5", "#263442", "#e6d9bf"];

function semilla(texto: string) {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) { h ^= texto.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function aleatorio(seed: number) {
  let a = seed;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

/**
 * Portada ilustrada de cada guía: el mosaico de la marca (generado a partir del identificador de la guía,
 * para que cada una tenga el suyo) y un icono del tema. Es decorativa, por eso no tiene texto alternativo.
 */
export default function GuiaHero({ slug, icono }: { slug: string; icono: IconoId }) {
  const imagen = imagenDe(slug);
  if (imagen) return <Portada src={imagen.src} alt={imagen.alt} pie={imagen.pie} />;
  const rnd = aleatorio(semilla(slug));
  const cols = 14, filas = 3, w = 64, h = 80, x0 = 320;
  const celdas: ReactNode[] = [];
  for (let f = 0; f < filas; f++) {
    for (let c = 0; c < cols; c++) {
      if (rnd() < 0.46) continue;
      const color = PALETA[Math.floor(rnd() * PALETA.length)];
      celdas.push(<rect key={`${f}-${c}`} x={x0 + c * w} y={f * h} width={w} height={h} fill={color} opacity={0.92} />);
    }
  }
  return (
    <svg className="guia-hero" viewBox="0 0 1216 240" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <rect width="1216" height="240" fill="#f3eee3" />
      {celdas}
      <rect x="0" y="0" width="360" height="240" fill="#f3eee3" />
      <circle cx="170" cy="120" r="84" fill="#d8b574" />
      <circle cx="170" cy="120" r="84" fill="none" stroke="#102333" strokeWidth="3" />
      <g transform="translate(110 60) scale(2.5)" fill="none" stroke="#102333" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">{ICONOS[icono]}</g>
    </svg>
  );
}

/** Ilustración de cabecera con su pie: se indica que es una imagen generada con IA. */
export function Portada({ src, alt, pie = PIE_IMAGEN }: { src: string; alt: string; pie?: string }) {
  return (
    <figure className="guia-portada">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={1200} height={750} fetchPriority="high" decoding="async" />
      <figcaption>{pie}</figcaption>
    </figure>
  );
}
