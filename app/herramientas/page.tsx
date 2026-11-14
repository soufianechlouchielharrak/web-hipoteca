import Article from "@/components/editorial/Article";
import Revision from "@/components/editorial/Revision";
import { HERRAMIENTAS } from "@/lib/herramientas";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Herramientas gratuitas para tu hipoteca", "Calcula cuota, impuestos, TAE, amortización anticipada y ahorro al cambiar de hipoteca. Seis herramientas gratuitas, con ejemplos y sin registro.", "/herramientas");

export default function Page() {
  return <Article title="Herramientas gratuitas para tu hipoteca" intro="Calculadoras sencillas y sin registro para las decisiones más habituales al comprar una vivienda: cuánto pagarás de impuestos, qué tipo de hipoteca te conviene y cómo se reparte tu cuota." path="/herramientas" crumb="Herramientas" category="Herramientas gratuitas">
    <h2>Elige según la decisión que tienes delante</h2>
    <ul><li>¿Cuánto pagaría al mes? <a href="/herramientas/cuadro-amortizacion-hipoteca">Calcula la cuota con importe, TIN y plazo</a>.</li><li>¿Puedo llegar a la compra? Estima <a href="/herramientas/impuestos-compra-vivienda">impuestos y gastos</a> y comprueba tu entrada.</li><li>¿Qué oferta encaja mejor? Compara <a href="/herramientas/comparador-tipos-hipoteca">fija, variable y mixta</a> y después el <a href="/herramientas/calculadora-tae-hipoteca">coste con productos y comisiones</a>.</li><li>¿Ya tienes hipoteca? Estudia <a href="/herramientas/amortizacion-anticipada">amortizar ahorros</a> o <a href="/herramientas/cambiar-hipoteca-compensa">cambiar de condiciones</a>.</li></ul>
    <div className="guide-links">{HERRAMIENTAS.map((h) => <a className="guide-link" href={`/herramientas/${h.slug}`} key={h.slug}><h3>{h.titulo}</h3><p>{h.descripcion}</p><span>Abrir la herramienta →</span></a>)}</div>
    <h2>Y la calculadora principal</h2>
    <p>Si todavía no sabes qué precio de vivienda puedes permitirte, empieza por la <a href="/#calculadora">calculadora de presupuesto</a>: con seis datos te dice hasta qué precio puedes comprar, tu cuota y los gastos.</p>
    <h2>Cómo funcionan estas herramientas</h2>
    <p>Todas usan el mismo motor de cálculo que la calculadora principal y los ejemplos de las guías, de modo que las cifras son coherentes en toda la web. Los datos que escribes en estas herramientas se procesan en tu navegador y no se envían a ningún servidor. El interés y el euríbor son hipótesis editables. Los impuestos se estiman con tipos de referencia y no comprueban todos los requisitos, tramos o bases fiscales de cada operación. Consulta la <a href="/metodologia">metodología</a> para conocer sus límites.</p>
    <Revision />
  </Article>;
}
