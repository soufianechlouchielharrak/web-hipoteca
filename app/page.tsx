import Nav from "@/components/sections/Nav";
import HeroGrid from "@/components/sections/HeroGrid";
import Hero from "@/components/sections/Hero";
import Portatil from "@/components/sections/Portatil";
import Calculadora from "@/components/calculadora/Calculadora";
import Features from "@/components/sections/Features";
import Footer from "@/components/sections/Footer";
import IntroCards from "@/components/sections/IntroCards";
import Apps from "@/components/sections/Apps";
import Search from "@/components/sections/Search";
import FeaturesTwo from "@/components/sections/FeaturesTwo";
import FeatureSlider from "@/components/sections/FeatureSlider";
import StickySteps from "@/components/sections/StickySteps";
import Testimonials from "@/components/sections/Testimonials";
import Cta from "@/components/sections/Cta";
import VideoFloat from "@/components/sections/VideoFloat";
import SearchPopup from "@/components/sections/SearchPopup";
import { pageMetadata, SITE_URL } from "@/lib/site";
import Interactions from "@/components/Interactions";

export const metadata = pageMetadata("Calculadora de hipoteca con IA: qué casa te puedes permitir", "Calcula tu presupuesto de vivienda, cuota y gastos. Introduce seis datos, compara escenarios y entiende tu hipoteca con IA, sin registro.", "/");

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
        <IntroCards />
        <Apps />
        <Features />
        <Search />
        <FeaturesTwo />
        <FeatureSlider />
        <StickySteps />
        <Testimonials />
        <Cta />
        <VideoFloat />
      </main>
      <Footer />
      <SearchPopup />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "TuHipotecaFácil.es", url: SITE_URL, applicationCategory: "FinanceApplication", operatingSystem: "Web", inLanguage: "es", description: "Simulador orientativo de presupuesto, cuota y gastos de compra de vivienda.", isAccessibleForFree: true }).replace(/</g, "\\u003c") }} />
      <Interactions />
    </>
  );
}
