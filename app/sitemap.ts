import type { MetadataRoute } from "next";
import { GUIAS } from "@/lib/guias";
import { HERRAMIENTAS, REVISION_DATOS } from "@/lib/herramientas";
import { LEGAL_COMPLETO, SITE_URL } from "@/lib/site";

// Solo URL canónicas e indexables. Las páginas legales entran cuando tienen los datos del responsable
// (mientras tanto llevan noindex). Fecha = última modificación relevante del contenido.
const ACTUALIZADO = REVISION_DATOS;

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas: [string, string, number][] = [
    ["", ACTUALIZADO, 1],
    ["/simulacion-gratuita", ACTUALIZADO, 0.9],
    ["/guias", ACTUALIZADO, 0.8],
    ["/herramientas", ACTUALIZADO, 0.8],
    ...HERRAMIENTAS.map((h): [string, string, number] => [`/herramientas/${h.slug}`, ACTUALIZADO, 0.8]),
    ...GUIAS.map((g): [string, string, number] => [`/guias/${g.slug}`, ACTUALIZADO, 0.8]),
    ["/como-funciona", ACTUALIZADO, 0.6],
    ["/metodologia", ACTUALIZADO, 0.5],
    ["/sobre-nosotros", ACTUALIZADO, 0.4],
    ...(LEGAL_COMPLETO ? ["/contacto", "/privacidad", "/cookies"].map((p): [string, string, number] => [p, ACTUALIZADO, 0.2]) : []),
  ];
  return paginas.map(([path, lastModified, priority]) => ({ url: SITE_URL + path, lastModified, changeFrequency: "monthly", priority }));
}
