// Catálogo único de guías: las 37 originales (texto sencillo) y las guías largas (con figuras y tablas).
// Todo lo que muestra guías (índice, páginas, sitemap, enlaces) lee de aquí.
import { GUIAS } from "@/lib/guias";
import { GUIAS_LARGAS } from "@/lib/guias-largas";
import { ARTICULOS } from "@/lib/articulos";
import type { Bloque, CategoriaId, Fuente, IconoId } from "@/lib/guias-largas/tipos";

export interface Categoria { id: CategoriaId; titulo: string; descripcion: string }

export const CATEGORIAS: Categoria[] = [
  { id: "empezar", titulo: "Empieza aquí", descripcion: "Presupuesto, ahorro y los pasos de una compra, antes de visitar ninguna casa." },
  { id: "cuenta", titulo: "Cómo funciona tu hipoteca por dentro", descripcion: "Cuota, intereses, tipos y amortización, con ejemplos calculados." },
  { id: "perfil", titulo: "Tu perfil y la decisión del banco", descripcion: "Situación laboral, historial, ayuda familiar y qué hacer si te dicen que no." },
  { id: "ofertas", titulo: "Compara y negocia tu financiación", descripcion: "Ofertas, bonificaciones, seguros e intermediarios: compara el coste completo." },
  { id: "vivienda", titulo: "Elige y comprueba la vivienda", descripcion: "Comunidad, cargas, derechos, protección y viabilidad antes de comprometerte." },
  { id: "tramites", titulo: "Trámites, documentos y firma", descripcion: "Oferta, notaría, impuestos, tasación y los papeles de la vivienda." },
  { id: "impuestos", titulo: "Impuestos y diferencias territoriales", descripcion: "Bases, anexos, ayuda familiar y referencias fiscales de la compra por territorio." },
  { id: "despues", titulo: "Después de la compra", descripcion: "Gastos de propietario, eficiencia energética y qué hacer ante imprevistos." },
];

const CATEGORIA_DE: Record<string, CategoriaId> = {
  "que-casa-me-puedo-permitir": "empezar", "pasos-comprar-vivienda-con-hipoteca": "empezar", "cuanto-ahorrar-entrada-hipoteca": "empezar",
  "gastos-comprar-vivienda": "empezar", "checklist-visita-vivienda-antes-comprar": "empezar", "comprar-o-alquilar-con-numeros": "empezar",
  "cuota-hipoteca-ejemplos-importe-plazo": "cuenta", "tin-tae-diferencias": "cuenta", "que-es-el-euribor": "cuenta", "hipoteca-fija-variable-mixta": "cuenta",
  "hipoteca-80-90-100-financiacion": "cuenta", "amortizar-hipoteca-cuota-o-plazo": "cuenta", "comision-amortizacion-anticipada-hipoteca": "cuenta", "subrogacion-novacion-hipoteca": "cuenta",
  "hipoteca-para-autonomos": "perfil", "hipoteca-mayores-de-45-anos": "perfil", "hipoteca-jovenes-ayudas-aval": "perfil", "hipoteca-en-pareja": "perfil",
  "hipoteca-no-residentes-extranjeros": "perfil", "hipoteca-segunda-residencia": "perfil", "mejorar-perfil-antes-hipoteca": "perfil",
  "historial-credito-cirbe-asnef-hipoteca": "perfil", "documentacion-pedir-hipoteca": "perfil", "broker-hipotecario-como-funciona": "perfil",
  "fein-fiae-oferta-vinculante": "tramites", "productos-vinculados-bonificaciones-hipoteca": "tramites", "clausulas-hipoteca-revisar-antes-de-firmar": "tramites",
  "seguros-hipoteca-vida-hogar": "tramites", "tasacion-vivienda-hipoteca": "tramites", "proceso-firma-hipoteca-notaria": "tramites", "nota-simple-registro-propiedad": "tramites",
  "arras-contrato-reserva-compra": "tramites", "impuestos-compra-vivienda-itp-iva-ajd": "tramites", "hipoteca-obra-nueva": "tramites",
  "gastos-mantenimiento-propietario": "despues", "que-hacer-si-no-puedes-pagar-hipoteca": "despues", "cancelar-hipoteca-registro-propiedad": "despues",
};

const ICONO_DE: Record<CategoriaId, IconoId> = { empezar: "casa", cuenta: "calculadora", perfil: "personas", tramites: "documento", despues: "llave", ofertas: "balanza", vivienda: "casa", impuestos: "calculadora" };

export interface GuiaVista {
  fecha: string;
  actualizada?: string;
  slug: string;
  title: string;
  short: string;
  description: string;
  categoria: CategoriaId;
  icono: IconoId;
  resumen: string[];
  secciones: { title: string; bloques: Bloque[] }[];
  faq: { p: string; r: string }[];
  sources: Fuente[];
  /** Guía larga (con resumen, figuras y preguntas frecuentes) frente a las originales, más breves. */
  larga: boolean;
  relacionadas?: string[];
  /** false = la página existe pero lleva noindex y no entra en el sitemap (contenido pendiente de ampliar). */
  indexable?: boolean;
}

const nuevas = new Set(GUIAS_LARGAS.map((g) => g.slug));

const originales: GuiaVista[] = GUIAS.filter((g) => !nuevas.has(g.slug)).map((g) => {
  const categoria = CATEGORIA_DE[g.slug] ?? "empezar";
  return {
    fecha: g.fecha, slug: g.slug, title: g.title, short: g.short, description: g.description, categoria, icono: ICONO_DE[categoria],
    resumen: [], faq: [], larga: false, sources: [...g.sources],
    secciones: g.sections.map((s) => ({ title: s.title, bloques: s.paragraphs.map((p): Bloque => ({ p })) })),
  };
});

const largas: GuiaVista[] = GUIAS_LARGAS.map((g) => ({ ...g, larga: true }));

/** Guías largas primero dentro de cada categoría: son las más completas. */
export const GUIAS_TODAS: GuiaVista[] = [...largas, ...originales, ...ARTICULOS.map(g => ({ ...g, larga: true, indexable: g.profundo }))];

export function guiasDe(categoria: CategoriaId) {
  return GUIAS_TODAS.filter((g) => g.categoria === categoria);
}

/** Hasta seis guías para seguir leyendo: primero las de la misma categoría. */
export function relacionadas(slug: string, max = 6): GuiaVista[] {
  const g = GUIAS_TODAS.find((x) => x.slug === slug);
  if (!g) return [];
  const elegidas = (g.relacionadas ?? []).map(s => GUIAS_TODAS.find(x => x.slug === s)).filter((x): x is GuiaVista => Boolean(x && x.slug !== slug));
  const terminos = new Set(g.slug.split("-").filter(t => t.length > 3));
  const afinidad = (x: GuiaVista) => x.slug.split("-").filter(t => terminos.has(t)).length;
  const mismas = GUIAS_TODAS.filter((x) => x.categoria === g.categoria && x.slug !== slug).sort((a,b) => afinidad(b) - afinidad(a));
  const otras = GUIAS_TODAS.filter((x) => x.categoria !== g.categoria);
  return [...new Map([...elegidas, ...mismas, ...otras].map(x => [x.slug, x])).values()].slice(0, max);
}

const palabras = (t: string) => t.split(/\s+/).filter(Boolean).length;
const textoBloque = (b: Bloque): string => ("p" in b ? b.p : "h3" in b ? b.h3 : "ul" in b ? b.ul.join(" ") : "ol" in b ? b.ol.join(" ") : "nota" in b ? b.nota : "datos" in b ? [b.datos.titulo, ...b.datos.columnas, ...b.datos.filas.flat(), b.datos.nota].join(" ") : "");
/** Palabras del texto de la guía (sin tablas ni figuras). */
export function contarPalabras(g: GuiaVista) {
  return palabras([g.resumen.join(" "), ...g.secciones.flatMap((s) => [s.title, ...s.bloques.map(textoBloque)]), ...g.faq.map((f) => `${f.p} ${f.r}`)].join(" "));
}
export const minutosLectura = (g: GuiaVista) => Math.max(1, Math.round(contarPalabras(g) / 200));
