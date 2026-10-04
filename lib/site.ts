import type { Metadata } from "next";

export const SITE_URL = (process.env.SITE_URL || "https://tuhipotecafacil.es").replace(/\/$/, "");
export const RESPONSABLE = {
  nombre: process.env.SITE_LEGAL_NAME || "",
  nif: process.env.SITE_LEGAL_NIF || "",
  domicilio: process.env.SITE_LEGAL_ADDRESS || "",
  email: process.env.SITE_CONTACT_EMAIL || "",
};
export const LEGAL_COMPLETO = Object.values(RESPONSABLE).every(Boolean);
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, locale: "es_ES", siteName: "TuHipotecaFácil.es", type: "website", images: [{ url: "/brand/logo.png", width: 2172, height: 724, alt: "TuHipotecaFácil.es" }] },
    twitter: { card: "summary", title, description, images: ["/brand/logo.png"] },
  };
}
