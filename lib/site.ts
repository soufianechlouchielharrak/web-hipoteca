import type { Metadata } from "next";

export const SITE_URL = (process.env.SITE_URL || "https://tuhipotecafacil.es").replace(/\/$/, "");
export const SITE_NAME = "TuHipotecaFácil.es";
// Titular del sitio (autónomo). Las variables de entorno permiten corregirlo sin tocar el código.
export const RESPONSABLE = {
  nombre: process.env.SITE_LEGAL_NAME || "Soufiane Chlouchi El Harrak",
  nif: process.env.SITE_LEGAL_NIF || "55224937M",
  domicilio: process.env.SITE_LEGAL_ADDRESS || "Carrer del Mas d'en Garrot, 25, 43130 Tarragona (Tarragona)",
  email: process.env.SITE_CONTACT_EMAIL || "dauriainmobiliaria@gmail.com",
};
export const LEGAL_COMPLETO = Object.values(RESPONSABLE).every(Boolean);

// Imagen para redes sociales (1200 × 630) e identificadores compartidos por los datos estructurados.
export const OG_IMAGE = { url: "/brand/og.png", width: 1200, height: 630, alt: "TuHipotecaFácil.es: calcula gratis qué casa te puedes permitir" };
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PUBLICADO = "2026-10-04";

/** Añade la marca al título solo si el resultado no supera la longitud que Google suele mostrar. */
function tituloConMarca(title: string) {
  if (title.includes(SITE_NAME)) return title;
  const conMarca = `${title} | ${SITE_NAME}`;
  return conMarca.length <= 62 ? conMarca : title;
}

export function pageMetadata(title: string, description: string, path: string, type: "website" | "article" = "website"): Metadata {
  const t = tituloConMarca(title);
  return {
    title: { absolute: t },
    description,
    alternates: { canonical: path },
    openGraph: { title: t, description, url: path, locale: "es_ES", siteName: SITE_NAME, type, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: t, description, images: [OG_IMAGE.url] },
  };
}

/** Serializa JSON-LD sin permitir que un "<" cierre el <script>. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
