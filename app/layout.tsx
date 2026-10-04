import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";
import "./hipoteca.css";
import "./brand.css";
import "./calculadora-compacta.css";
import "./editorial.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "TuHipotecaFácil.es | Calcula qué casa te puedes permitir con IA",
  description: "Calcula tu presupuesto, cuota y gastos de compra. Compara escenarios y entiende tu hipoteca con ayuda de la inteligencia artificial, sin registro.",
  icons: { icon: "/brand/logo.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // `w-mod-js` lo pone Webflow con un script en el <head>; `w-mod-ix` lo añade Interactions al arrancar.
    <html lang="es" className="w-mod-js" suppressHydrationWarning>
      <body className="body-2">{children}</body>
    </html>
  );
}
