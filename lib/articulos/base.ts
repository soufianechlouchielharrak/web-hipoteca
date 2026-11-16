import type { CategoriaId, Fuente, GuiaLarga } from "../guias-largas/tipos";
export { p, ul, ol, nota, tabla, s, faq } from "../guias-largas/revision-helpers";
export { F_BDE_GUIA, F_LCCI, F_LPH, F_ITPAJD, F_BDE_CONTRATACION } from "../guias-largas/fuentes";
export { F_CIVIL } from "../guias-largas/revision-helpers";
export const F_TASACION: Fuente = { label: "Banco de España: tasaciones aportadas por el cliente y vigencia", url: "https://clientebancario.bde.es/pcb/es/blog/Que_debes_saber_1b0fc1cf8aab761.html" };
export const F_RECLAMAR: Fuente = { label: "Banco de España: cómo realizar una reclamación y plazos", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/consultasreclama/comorealizarrecl/" };
export const F_LAU: Fuente = { label: "BOE: Ley de Arrendamientos Urbanos, artículos 14 y 25", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003" };
export const F_SEGURO: Fuente = { label: "BOE: Ley de Contrato de Seguro, artículos 11, 12 y 22", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1980-22501" };
export const F_MERCADO: Fuente = { label: "BOE: Ley 2/1981 del mercado hipotecario, artículo 3 bis", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1981-8598" };
export const F_SUELO: Fuente = { label: "BOE: Ley de Suelo y Rehabilitación Urbana", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11723" };
export const F_CATASTRO_LEY: Fuente = { label: "BOE: Ley del Catastro Inmobiliario", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163" };
export const F_REFERENCIA: Fuente = { label: "Catastro: consulta del valor de referencia", url: "https://www.sedecatastro.gob.es/Accesos/SECAccvr.aspx" };
export const F_HERENCIA: Fuente = { label: "Banco de España: acreditación de la condición de heredero", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/herencias/guia-textual/Derechodeinformacionsobrelasposicionesdelcausante/Acreditacion_de_de6814e11eca761.html" };
export const F_IVA_COMPRA: Fuente = { label: "AEAT: compra de vivienda, IVA o ITP", url: "https://sede.agenciatributaria.gob.es/Sede/iva/iva-operaciones-inmobiliarias/compro-vivienda-tengo-que-pagar-itp.html" };

export interface Articulo extends GuiaLarga {
  numero: number;
  intencion: "Informativa" | "Comparativa" | "Investigación comercial";
  relacionadas: string[];
  clavesVisuales: [string, string, string];
}
const comparativas = new Set([7,8,21,22,26,27,28,49,53,60,61,70,72,73,74,75,77]);
const iconos: Record<CategoriaId, GuiaLarga["icono"]> = { empezar: "cartera", perfil: "personas", cuenta: "calculadora", tramites: "documento", despues: "llave", ofertas: "balanza", vivienda: "casa", impuestos: "calculadora" };
export function articulo(numero: number, slug: string, title: string, short: string, description: string, categoria: CategoriaId, clavesVisuales: Articulo["clavesVisuales"], resumen: string[], secciones: GuiaLarga["secciones"], faq: GuiaLarga["faq"], sources: Fuente[], relacionadas: string[]): Articulo {
  return { numero, slug, title, short, description, categoria, clavesVisuales, resumen, secciones, faq, sources, relacionadas, fecha: "2026-11-16", icono: iconos[categoria], intencion: numero === 11 || numero === 30 ? "Investigación comercial" : comparativas.has(numero) ? "Comparativa" : "Informativa" };
}
export const euros = (n: number, decimales = 0) => n.toLocaleString("es-ES", { minimumFractionDigits: decimales, maximumFractionDigits: decimales }) + " €";
