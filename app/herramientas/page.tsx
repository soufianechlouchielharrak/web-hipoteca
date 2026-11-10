import Article from "@/components/editorial/Article";
import Revision from "@/components/editorial/Revision";
import { HERRAMIENTAS } from "@/lib/herramientas";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Herramientas gratuitas para tu hipoteca", "Calculadoras gratuitas para comprar vivienda con hipoteca: impuestos de la compra, amortización anticipada, comparador de tipos y cuadro de amortización.", "/herramientas");

export default function Page() {
  return <Article title="Herramientas gratuitas para tu hipoteca" intro="Calculadoras sencillas y sin registro para las decisiones más habituales al comprar una vivienda: cuánto pagarás de impuestos, qué tipo de hipoteca te conviene y cómo se reparte tu cuota." path="/herramientas" crumb="Herramientas" category="Herramientas gratuitas">
    <div className="guide-links">{HERRAMIENTAS.map((h) => <a className="guide-link" href={`/herramientas/${h.slug}`} key={h.slug}><h3>{h.titulo}</h3><p>{h.descripcion}</p><span>Abrir la herramienta →</span></a>)}</div>
    <h2>Y la calculadora principal</h2>
    <p>Si todavía no sabes qué precio de vivienda puedes permitirte, empieza por la <a href="/#calculadora">calculadora de presupuesto</a>: con seis datos te dice hasta qué precio puedes comprar, tu cuota y los gastos.</p>
    <h2>Cómo funcionan estas herramientas</h2>
    <p>Todas usan el mismo motor de cálculo que la calculadora principal y los ejemplos de las guías, de modo que las cifras son coherentes en toda la web. Los datos que escribes en estas herramientas se procesan en tu navegador y no se envían a ningún servidor. Los tipos de interés, el euríbor y los impuestos son valores de referencia que puedes modificar. Consulta la <a href="/metodologia">metodología</a> para conocer sus límites.</p>
    <Revision />
  </Article>;
}
