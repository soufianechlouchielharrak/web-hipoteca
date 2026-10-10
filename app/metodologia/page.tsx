import Article from "@/components/editorial/Article";
import { CRITERIOS, EURIBOR, TIPOS } from "@/lib/hipoteca/datos";
import { BDE_CUOTA, BDE_GASTOS } from "@/lib/guias";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("Metodología, fuentes y límites de la calculadora", "Consulta las hipótesis de financiación, el cálculo de cuotas y los límites de los datos fiscales, de mercado y de la inteligencia artificial.", "/metodologia");
export default function Page() { return <Article title="Metodología y fuentes de la calculadora" intro="Qué hay detrás de tus números: una simulación es útil cuando puedes ver sus supuestos. Aquí explicamos qué calcula la herramienta y qué debes contrastar." path="/metodologia" crumb="Metodología" ads>
  <h2>Cálculo financiero, separado de la IA</h2><p>Las cuotas se calculan mediante un motor determinista con amortización francesa. Para un capital P, interés mensual i y n cuotas, la fórmula es P × i / (1 − (1 + i) elevado a −n). Con interés cero, la cuota es P / n. La IA interpreta el texto y explica las cifras; no decide la aprobación de un préstamo.</p>
  <h2>Hipótesis visibles y editables</h2><table><caption>Valores del simulador, no ofertas ni límites universales</caption><tbody>
    <tr><th>Financiación simulada</th><td>{CRITERIOS.ltv.habitual * 100} % para vivienda habitual; {CRITERIOS.ltv.segunda * 100} % para segunda vivienda</td></tr>
    <tr><th>Esfuerzo máximo simulado</th><td>30 % o 35 % de ingresos según el perfil, contando otras cuotas</td></tr>
    <tr><th>Edad al terminar</th><td>{CRITERIOS.edadFin} años como límite del modelo</td></tr>
    <tr><th>TIN fijo inicial</th><td>{TIPOS.fijo.toString().replace('.', ',')} %, modificable</td></tr>
    <tr><th>Euríbor de referencia</th><td>{EURIBOR.toString().replace('.', ',')} %, hipótesis sin actualización automática</td></tr>
  </tbody></table>
  <p>El presupuesto cruza la restricción de ingresos y la de ahorros. El escenario mixto recalcula la cuota del segundo tramo sobre el capital pendiente. Los escenarios variables mantienen el índice de referencia: no predicen su evolución futura.</p>
  <h2>Impuestos, gastos y precios por metro cuadrado</h2><p>Las tablas del proyecto contienen referencias generales por territorio. No contemplan todos los tramos, bonificaciones, bases fiscales ni excepciones de una operación concreta. Los importes de notaría, registro, gestoría y tasación son estimaciones, no presupuestos profesionales.</p><p>Los precios por m² no proceden de un catálogo actualizado en tiempo real. La superficie resultante es orientativa y no sustituye una tasación. Los datos fiscales y de mercado deben verificarse antes de utilizarlos para tomar decisiones.</p>
  <h2>Qué no incluye el resultado</h2><p>No calculamos una TAE personalizada ni garantizamos disponibilidad de ayudas, financiación o viviendas. No se evalúa documentación, historial crediticio, tasación ni criterios particulares de cada entidad. Tampoco se incorporan automáticamente reformas, mudanza, mantenimiento o todos los productos vinculados.</p>
  <h2>Fuentes para contrastar</h2><ul><li><a href={BDE_CUOTA}>Banco de España: simulador de TAE y amortización</a></li><li><a href={BDE_GASTOS}>Banco de España: reparto de gastos hipotecarios</a></li><li><a href="https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814">BOE: Ley 5/2019 de contratos de crédito inmobiliario</a></li></ul>
  <h2>Actualizaciones y correcciones</h2><p>Esta metodología describe la versión del 4 de octubre de 2026. No existe una actualización automática de tipos, impuestos o precios. Cuando se revise una referencia, debe registrarse su fuente y fecha. Puedes comunicar errores por los medios publicados en <a href="/contacto">Contacto</a>.</p>
  <a href="/#calculadora" className="editorial-cta">Volver a la calculadora</a>
  </Article>; }
