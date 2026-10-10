import type { MetadataRoute } from "next";
import { GUIAS } from "@/lib/guias";
import { LEGAL_COMPLETO, PUBLICADO, SITE_URL } from "@/lib/site";

// Solo URL canónicas e indexables. Las páginas legales entran cuando tienen los datos del responsable
// (mientras tanto llevan noindex). Fecha = última modificación relevante del contenido.
const ACTUALIZADO = "2026-10-10";

export default function sitemap(): MetadataRoute.Sitemap {
  const paginas: [string, string, number][] = [
    ["", ACTUALIZADO, 1],
    ["/simulacion-gratuita", ACTUALIZADO, 0.9],
    ["/guias", ACTUALIZADO, 0.8],
    ...GUIAS.map((g): [string, string, number] => [`/guias/${g.slug}`, PUBLICADO, 0.8]),
    ["/como-funciona", ACTUALIZADO, 0.6],
    ["/metodologia", ACTUALIZADO, 0.5],
    ["/sobre-nosotros", ACTUALIZADO, 0.4],
    ...(LEGAL_COMPLETO ? ["/contacto", "/aviso-legal", "/privacidad", "/cookies"].map((p): [string, string, number] => [p, ACTUALIZADO, 0.2]) : []),
  ];
  return paginas.map(([path, lastModified, priority]) => ({ url: SITE_URL + path, lastModified, changeFrequency: "monthly", priority }));
}
