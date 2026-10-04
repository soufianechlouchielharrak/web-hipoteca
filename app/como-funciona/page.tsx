import Article from "@/components/editorial/Article";
import FeaturesTwo from "@/components/sections/FeaturesTwo";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("Cómo funciona la calculadora hipotecaria con IA", "Introduce tus datos, interpreta el presupuesto y explora escenarios. Conoce cómo combinamos cálculo financiero y explicación con IA.", "/como-funciona");
export default function Page() { return <><Article title="Calcula. Entiende. Decide tu próximo paso." intro="La explicación completa tiene su propio espacio. En la calculadora puedes ir directamente a tus números." path="/como-funciona">
  <h2>1. Cuenta tu situación</h2><p>Rellena seis datos esenciales o escribe tu situación con tus propias palabras. Si tu navegador admite dictado, el botón Dictar convierte tu voz en texto. Revisa la transcripción antes de pulsar Rellenar con IA. Nunca hace falta introducir tu DNI, número de cuenta o contraseña.</p>
  <h2>2. Ajusta las condiciones</h2><p>El presupuesto se actualiza al modificar los campos. En Personalizar hipoteca puedes cambiar el plazo, tipo de vivienda, finalidad y tipo de interés. Los valores iniciales son ejemplos para que puedas empezar; no son datos sobre ti ni una oferta comercial.</p>
  <h2>3. Entiende el resultado</h2><p>Compara el precio máximo estimado, la cuota y el esfuerzo mensual. Abre el desglose para consultar entrada, gastos e intereses, y el detalle de amortización si necesitas ver cómo evoluciona el préstamo.</p>
  <h2>4. Explora alternativas</h2><p>Abre el análisis con IA para entender qué limita tu presupuesto o para plantear preguntas. El motor financiero hace las cuentas y el asistente explica los resultados. Si el servicio de IA no está configurado, la herramienta utiliza su interpretación y explicación locales e indica ese modo.</p>
  <p>Las estimaciones de superficie por provincia sirven solo como referencia inicial: no son valoraciones de inmuebles ni un catálogo de viviendas disponibles.</p>
  <a className="editorial-cta" href="/#calculadora">Calcular mi presupuesto</a>
  <p><a href="/metodologia">Consulta las hipótesis y fuentes de la simulación</a>.</p>
  <div className="editorial-feature"><FeaturesTwo /></div>
  </Article></>; }
