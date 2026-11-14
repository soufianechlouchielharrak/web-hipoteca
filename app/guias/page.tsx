import Article from "@/components/editorial/Article";
import GuideLinks from "@/components/editorial/GuideLinks";
import { GUIAS_TODAS } from "@/lib/guias-todas";
import { pageMetadata } from "@/lib/site";

const TOTAL = GUIAS_TODAS.length;
const COMPLETAS = GUIAS_TODAS.filter((g) => g.larga).length;

export const metadata = pageMetadata("Guías de hipotecas y compra de vivienda", `${TOTAL} guías prácticas para comprar vivienda con hipoteca: presupuesto, gastos, documentación, ofertas, FEIN, TIN y TAE, amortización, ayuda familiar y más, con ejemplos calculados y fuentes oficiales.`, "/guias");

export default function Page() {
  return <Article title="Guías para comprar vivienda con hipoteca" intro={`Tu compra, con las cuentas claras: ${TOTAL} guías para entender lo que estás calculando, preparar tu documentación y llegar al banco con las preguntas adecuadas. ${COMPLETAS} de ellas son guías completas, con figuras, tablas calculadas y preguntas frecuentes.`} path="/guias" crumb="Guías" ads>
    <GuideLinks />
    <h2>Del cálculo a la conversación con tu banco</h2>
    <p>Estas guías explican el funcionamiento y los límites de la herramienta. Contienen ejemplos educativos calculados con el mismo motor que la calculadora y enlaces a fuentes públicas como el BOE o el Banco de España. No son recomendaciones individuales ni ofertas de financiación.</p>
    <p>Empieza por tu presupuesto, revisa la entrada y los gastos, y después compara escenarios con las mismas condiciones. Consulta la <a href="/metodologia">metodología</a> para saber qué incluye cada resultado y el <a href="/glosario">glosario hipotecario</a> si algún término te resulta nuevo.</p>
    <p>¿Prefieres calcular? Prueba las <a href="/herramientas">herramientas gratuitas</a>: impuestos de la compra, amortización anticipada, comparador de tipos, cuadro de amortización, TAE y cambio de hipoteca.</p>
  </Article>;
}
