import Article from "@/components/editorial/Article";
import { Contacto } from "@/components/calculadora/Contacto";
import { pageMetadata } from "@/lib/site";

const TITULO = "Simulación gratuita de tu hipoteca";
const INTRO = "Una broker hipotecaria titulada estudia tu caso y te dice si la hipoteca es viable o no. Es gratuito.";

export const metadata = pageMetadata(TITULO, INTRO, "/simulacion-gratuita");

export default function Page() {
  return (
    <Article title={TITULO} intro={INTRO} path="/simulacion-gratuita" category="Estudio sin coste">
      <Contacto />

      <h2>Qué incluye</h2>
      <p>Una broker hipotecaria titulada te llama, revisa tu situación con datos reales y te explica si la hipoteca es viable antes de que gastes tiempo o dinero en visitas. Si hace falta, te pide la documentación necesaria, siempre por un canal que te explicará.</p>

      <h2>Antes de empezar</h2>
      <p>Puedes ver primero un presupuesto orientativo en la <a href="/#calculadora">calculadora</a>. Es una estimación con hipótesis explícitas, no una oferta ni una aprobación bancaria.</p>
    </Article>
  );
}
