import type { MetadataRoute } from "next";
import { GUIAS_TODAS } from "@/lib/guias-todas";
import { HERRAMIENTAS, REVISION_DATOS, REVISION_HERRAMIENTAS } from "@/lib/herramientas";
import { LEGAL_COMPLETO, SITE_URL } from "@/lib/site";
import { REVISION_FISCAL } from "@/lib/hipoteca/fiscalidad";
import { REVISION_EXPERIENCIA } from "@/lib/recorridos";
import { PUBLICACION_ARTICULOS } from "@/lib/articulos";

// Solo URL canónicas e indexables. Las páginas legales entran cuando tienen los datos del responsable
// (mientras tanto llevan noindex). Fecha = última modificación relevante del contenido.
const ACTUALIZADO = REVISION_DATOS;

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas: [string, string, number][] = [
    ["", REVISION_EXPERIENCIA, 1],
    ["/simulacion-gratuita", ACTUALIZADO, 0.9],
    ["/guias", PUBLICACION_ARTICULOS, 0.8],
    ["/herramientas", REVISION_HERRAMIENTAS, 0.8],
    ["/glosario", "2026-11-14", 0.7],
    ...HERRAMIENTAS.map((h): [string, string, number] => [`/herramientas/${h.slug}`, h.slug === "impuestos-compra-vivienda" ? REVISION_FISCAL : REVISION_HERRAMIENTAS, 0.8]),
    ...GUIAS_TODAS.filter(g => g.indexable !== false).map((g): [string, string, number] => [`/guias/${g.slug}`, g.actualizada ?? (g.fecha > ACTUALIZADO ? g.fecha : ACTUALIZADO), g.larga ? 0.9 : 0.8]),
    ["/como-funciona", ACTUALIZADO, 0.6],
    ["/metodologia", REVISION_EXPERIENCIA, 0.5],
    ["/sobre-nosotros", ACTUALIZADO, 0.4],
    ...(LEGAL_COMPLETO ? ["/contacto", "/privacidad", "/cookies"].map((p): [string, string, number] => [p, p === "/contacto" ? ACTUALIZADO : REVISION_EXPERIENCIA, 0.2]) : []),
  ];
  return paginas.map(([path, lastModified, priority]) => ({ url: SITE_URL + path, lastModified, changeFrequency: "monthly", priority }));
}
