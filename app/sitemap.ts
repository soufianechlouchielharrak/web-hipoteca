import type { MetadataRoute } from "next";
import { GUIAS } from "@/lib/guias";
import { LEGAL_COMPLETO, SITE_URL } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/como-funciona", "/guias", "/metodologia", "/sobre-nosotros", "/simulacion-gratuita", ...GUIAS.map(g=>`/guias/${g.slug}`), ...(LEGAL_COMPLETO ? ["/contacto", "/aviso-legal", "/privacidad", "/cookies"] : [])];
  return paths.map(path=>({ url: SITE_URL + path, lastModified: "2026-10-04", changeFrequency: "monthly", priority: path ? 0.7 : 1 }));
}
