import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { INMOBI_ACTIVO, INMOBI_PCODE } from "@/lib/consent";
import { OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site";
import { ADSENSE_ACTIVO, ADSENSE_CLIENT } from "@/lib/adsense";
import "./globals.css";
import "./hipoteca.css";
import "./brand.css";
import "./calculadora-compacta.css";
import "./editorial.css";
import "./guias.css";
import "./presupuesto.css";
import "./refinamiento.css";
import RegistroOrigen from "@/components/RegistroOrigen";
import ContactoMovil from "@/components/ContactoMovil";

// Los iconos salen de app/icon.png y app/apple-icon.png (convención de archivos de Next).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} | Calcula qué casa te puedes permitir`,
  description: "Calcula tu presupuesto, cuota y gastos de compra. Compara escenarios y entiende tu hipoteca con ayuda de la inteligencia artificial, sin registro.",
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME, locale: "es_ES", type: "website", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  formatDetection: { telephone: false },
  // Código de verificación de Google Search Console (método «Etiqueta HTML»), si se configura.
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  // Verificación del sitio en AdSense (método «Metaetiqueta»); no carga anuncios.
  ...(ADSENSE_ACTIVO ? { other: { "google-adsense-account": ADSENSE_CLIENT } } : {}),
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f7f5ef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // `w-mod-js` lo pone Webflow con un script en el <head>; `w-mod-ix` lo añade Interactions al arrancar.
    <html lang="es" className="w-mod-js" suppressHydrationWarning>
      <body className="body-2">
        {INMOBI_ACTIVO && <Script id="inmobi-choice" src="/consent/inmobi.js" data-pcode={INMOBI_PCODE} strategy="beforeInteractive" />}
        {children}<RegistroOrigen /><ContactoMovil />
      </body>
    </html>
  );
}
