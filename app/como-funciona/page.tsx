import Article from "@/components/editorial/Article";
import FeaturesTwo from "@/components/sections/FeaturesTwo";
import { pageMetadata } from "@/lib/site";
import { cuotaMensual } from "@/lib/herramientas";
const fmt = (n: number) => Math.round(n).toLocaleString("es-ES") + " €";
const capital = 1050 / cuotaMensual(1, 3, 360);
export const metadata = pageMetadata("Cómo funciona la calculadora hipotecaria con IA", "Introduce tus datos, interpreta el presupuesto y explora escenarios. Conoce cómo combinamos cálculo financiero y explicación con IA.", "/como-funciona");
export default function Page() { return <><Article title="Cómo funciona la calculadora hipotecaria" intro="Calcula, entiende y decide tu próximo paso: qué datos necesitas, cómo se obtiene tu presupuesto y qué significa cada cifra." path="/como-funciona" crumb="Cómo funciona" ads>
  <h2>1. Cuenta tu situación</h2><p>Rellena seis datos esenciales o escribe tu situación con tus propias palabras. Si tu navegador admite dictado, el botón Dictar convierte tu voz en texto. Revisa la transcripción antes de pulsar Rellenar con IA. Nunca hace falta introducir tu DNI, número de cuenta o contraseña.</p>
  <h2>2. Ajusta las condiciones</h2><p>El presupuesto se actualiza al modificar los campos. En Personalizar hipoteca puedes cambiar el plazo, tipo de vivienda, finalidad y tipo de interés. Los valores iniciales son ejemplos para que puedas empezar; no son datos sobre ti ni una oferta comercial.</p>
  <h2>3. Entiende el resultado</h2><p>Compara el precio máximo estimado, la cuota y el esfuerzo mensual. Abre el desglose para consultar entrada, gastos e intereses, y el detalle de amortización si necesitas ver cómo evoluciona el préstamo.</p>
  <h2>4. Explora alternativas</h2><p>Abre el análisis con IA para entender qué limita tu presupuesto o para plantear preguntas. El motor financiero hace las cuentas y el asistente explica los resultados. Si el servicio de IA no está configurado, la herramienta utiliza su interpretación y explicación locales e indica ese modo.</p>
  <p>Las estimaciones de superficie por provincia sirven solo como referencia inicial: no son valoraciones de inmuebles ni un catálogo de viviendas disponibles.</p>
  <h2>Un ejemplo completo, paso a paso</h2>
  <p>Imagina un hogar con 3.000 euros netos al mes, sin otras deudas, 50.000 euros ahorrados y una hipoteca a 30 años con un interés hipotético del 3 %. Si fijamos como referencia que la cuota no supere el 35 % de los ingresos, el tope es de 1.050 euros al mes. Con esos datos, el préstamo máximo ronda los {fmt(capital)}.</p>
  <p>Con una financiación del 80 % del precio, el precio de compra compatible sería de unos {fmt(capital / 0.8)}, y la entrada, de unos {fmt(capital / 0.8 * 0.2)}. Pero el ahorro tiene que cubrir también la entrada y los impuestos y gastos de la compra, que dependen de la comunidad autónoma y del tipo de vivienda. Por eso la calculadora calcula dos límites, el que permiten tus ingresos y el que permite tu ahorro, y el precio máximo estimado es el menor de los dos. Conviene, además, conservar una reserva después de la compra.</p>
  <h2>Qué hace cada pieza</h2>
  <ul>
    <li><strong>El motor de cálculo</strong> aplica fórmulas financieras y los datos fiscales de cada territorio. Es determinista: con los mismos datos da siempre el mismo resultado.</li>
    <li><strong>El asistente con IA</strong> ayuda a rellenar los campos y a interpretar el resultado. No hace las cuentas ni decide nada.</li>
    <li><strong>Las herramientas</strong> (<a href="/herramientas">cuota, TAE, amortización, impuestos, cambio de hipoteca y comparación de tipos</a>) profundizan en una decisión concreta.</li>
    <li><strong>Las guías</strong> explican los conceptos con ejemplos y enlazan a fuentes oficiales.</li>
  </ul>
  <h2>Qué no puede hacer</h2>
  <p>La calculadora no conoce tu historial crediticio, la valoración de una vivienda concreta ni la política de riesgos de cada banco, y tampoco aplica automáticamente reducciones fiscales personales. Su resultado es una orientación para preparar la conversación con la entidad, no una aprobación ni un compromiso. Para un estudio con tus datos reales existe la <a href="/simulacion-gratuita">simulación gratuita</a>.</p>
  <a className="editorial-cta" href="/#calculadora">Calcular mi presupuesto</a>
  <p><a href="/metodologia">Consulta las hipótesis y fuentes de la simulación</a>.</p>
  <h2>Sigue aprendiendo o pide ayuda</h2><p>Si quieres profundizar, lee cómo <a href="/guias/que-casa-me-puedo-permitir">calcular qué casa te puedes permitir</a>, qué <a href="/guias/gastos-comprar-vivienda">gastos tiene comprar una vivienda</a> y las diferencias entre una <a href="/guias/hipoteca-fija-variable-mixta">hipoteca fija, variable o mixta</a>. Y si prefieres que una profesional revise tu caso real, <a href="/simulacion-gratuita">pide tu simulación gratuita con un broker hipotecario</a>.</p>
  <div className="editorial-feature"><FeaturesTwo /></div>
  </Article></>; }
