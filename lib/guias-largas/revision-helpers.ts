import { GUIAS } from "@/lib/guias";
import type { Bloque, CategoriaId, Fuente, GuiaLarga } from "./tipos";

/** Conserva URL, título y publicación; la revisión sustituye íntegramente al texto anterior. */
export function revisar(slug: string, categoria: CategoriaId, resumen: string[], secciones: GuiaLarga["secciones"], faq: GuiaLarga["faq"], sources: Fuente[], description?: string): GuiaLarga {
  const original = GUIAS.find(g => g.slug === slug);
  if (!original) throw new Error(`Guía inexistente: ${slug}`);
  return { slug, fecha: original.fecha, actualizada: "2026-11-14", title: original.title, short: original.short, description: description ?? original.description, categoria, icono: categoria === "perfil" ? "personas" : categoria === "cuenta" ? "calculadora" : "documento", resumen, secciones, faq, sources };
}
export const p = (p: string): Bloque => ({ p });
export const ul = (...ul: string[]): Bloque => ({ ul });
export const ol = (...ol: string[]): Bloque => ({ ol });
export const nota = (titulo: string, nota: string): Bloque => ({ titulo, nota });
export const tabla = (titulo: string, columnas: string[], filas: string[][], nota: string): Bloque => ({ datos: { titulo, columnas, filas, nota } });
export const s = (title: string, ...bloques: Bloque[]): GuiaLarga["secciones"][number] => ({ title, bloques });
export const faq = (p: string, r: string): GuiaLarga["faq"][number] => ({ p, r });

export const F_SEGUROS = { label: "Banco de España: seguros hipotecarios y pólizas alternativas", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Seguros_hipotecarios.html" };
export const F_PRODUCTOS = { label: "Banco de España: productos vinculados al préstamo", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Productos_vincu_68ea24e53ab1d51.html" };
export const F_CIVIL = { label: "BOE: Código Civil", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763" };
export const F_L2 = { label: "BOE: Ley 2/1994, subrogación y modificación de préstamos hipotecarios", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1994-7556" };
