import Nav from "@/components/sections/Nav";
import HeroGrid from "@/components/sections/HeroGrid";
import Hero from "@/components/sections/Hero";
import Portatil from "@/components/sections/Portatil";
import Calculadora from "@/components/calculadora/Calculadora";
import Footer from "@/components/sections/Footer";
import IntroCards from "@/components/sections/IntroCards";
import Apps from "@/components/sections/Apps";
import Search from "@/components/sections/Search";
import StickySteps from "@/components/sections/StickySteps";
import Cta from "@/components/sections/Cta";
import VideoFloat from "@/components/sections/VideoFloat";
import SearchPopup from "@/components/sections/SearchPopup";
import { ORG_ID, SITE_NAME, SITE_URL, WEBSITE_ID, jsonLd, pageMetadata } from "@/lib/site";
import { CONTACTO } from "@/lib/contacto";
import { BrokerPerfil } from "@/components/editorial/BrokerCard";
import Interactions from "@/components/Interactions";
import RecorridosCompra from "@/components/editorial/RecorridosCompra";

export const metadata = pageMetadata("Calculadora de hipoteca gratis: qué casa te puedes permitir", "Calcula gratis tu presupuesto, cuota y gastos con seis datos y sin registro. Y si quieres, un broker hipotecario estudia tu caso sin coste.", "/");

// Entidades reales y visibles en la web; sin valoraciones ni datos inventados.
const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-web.png`, width: 1000, height: 176 },
      ...(CONTACTO.telefono ? { contactPoint: { "@type": "ContactPoint", telephone: `+34 ${CONTACTO.telefono}`, contactType: "customer service", areaServed: "ES", availableLanguage: "es" } } : {}),
    },
    { "@type": "WebSite", "@id": WEBSITE_ID, url: SITE_URL, name: SITE_NAME, inLanguage: "es-ES", publisher: { "@id": ORG_ID } },
    {
      "@type": "WebApplication", "@id": `${SITE_URL}/#calculadora`, name: "Calculadora de hipoteca de TuHipotecaFácil.es", url: `${SITE_URL}/#calculadora`,
      applicationCategory: "FinanceApplication", operatingSystem: "Web", inLanguage: "es-ES", isAccessibleForFree: true,
      description: "Simulador orientativo de presupuesto de compra, cuota mensual y gastos de una hipoteca.",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, publisher: { "@id": ORG_ID },
    },
  ],
};

export default function Home() {
  return (
    <>
      <Nav />
      <main id="contenido" className="page-wrapper">
        <HeroGrid />
        <Hero />
        <Portatil>
          <Calculadora />
        </Portatil>
        <RecorridosCompra compacto />
        <IntroCards />
        <Apps />
        <Search />
        <StickySteps />
        <div className="broker-home"><BrokerPerfil id="broker-inicio" /></div>
        <Cta />
        <VideoFloat />
      </main>
      <Footer />
      <SearchPopup />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(SCHEMA)} />
      <Interactions />
    </>
  );
}
