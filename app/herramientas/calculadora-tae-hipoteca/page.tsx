import PaginaHerramienta from "@/components/herramientas/PaginaHerramienta";
import { CalculadoraTae } from "@/components/herramientas/HerramientasNuevas";
import { calcularOferta } from "@/lib/herramientas";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { pageMetadata } from "@/lib/site";

const TITULO = "Calculadora de TAE de hipoteca: compara dos ofertas";
const DESC = "Calcula la TAE de una hipoteca con sus comisiones y productos vinculados y compara dos ofertas para saber cuál sale más barata en todo el plazo.";
export const metadata = pageMetadata(TITULO, DESC, "/herramientas/calculadora-tae-hipoteca");

const preguntas = [
  { p: "¿Qué incluye la TAE de una hipoteca?", r: "Además de los intereses, incluye los costes que el banco conoce y que debes pagar para obtener el préstamo en esas condiciones: comisiones, tasación y los seguros u otros productos que la oferta exija. No incluye los gastos de notaría. Por eso la TAE es un mejor dato de comparación que el TIN, aunque no lo recoge todo." },
  { p: "¿Por qué la TAE es más alta que el TIN?", r: "Aunque no haya comisiones, la TAE ya es algo superior porque expresa el interés como si se pagara una vez al año, mientras que las cuotas se pagan cada mes. Y cuando hay comisión de apertura, gastos iniciales o productos vinculados obligatorios, la diferencia entre TAE y TIN aumenta." },
  { p: "¿Qué TAE es una buena TAE?", r: "No existe una cifra buena en abstracto: depende del momento del mercado, del tipo de hipoteca, del plazo y de tu perfil. Compara siempre ofertas del mismo tipo (fija con fija, variable con variable) y del mismo plazo, y fíjate también en lo que la TAE no refleja, como la comisión por amortizar antes." },
  { p: "¿Cómo comparo una oferta con productos vinculados y otra sin ellos?", r: "Introduce en cada oferta su TIN y el coste anual de los productos exigidos. La herramienta suma intereses, comisiones y productos a todo el plazo. Comprueba por escrito las condiciones de bonificación y el régimen de los seguros exigidos: no presupongas que presentar una póliza alternativa equivalente permite al banco empeorar las condiciones del préstamo." },
  { p: "¿Coincide esta TAE con la de mi FEIN?", r: "Puede haber diferencias relevantes: el modelo reparte los productos en doce pagos y mantiene su coste constante. La FEIN aplica los supuestos y reglas legales a las condiciones de la oferta. Usa esta estimación para entender el efecto de los costes, sin sustituir la TAE oficial de la FEIN." },
];

export default function Page() {
  const base = calcularOferta(200000, 30, { tin: 2.5, apertura: 0, gastosIniciales: 0, costeAnual: 0 });
  const con = calcularOferta(200000, 30, { tin: 2.5, apertura: 0, gastosIniciales: 400, costeAnual: 300 });
  const a = calcularOferta(180000, 25, { tin: 2.4, apertura: 0, gastosIniciales: 0, costeAnual: 450 });
  const b = calcularOferta(180000, 25, { tin: 2.95, apertura: 0, gastosIniciales: 0, costeAnual: 0 });
  return <PaginaHerramienta slug="calculadora-tae-hipoteca" titulo={TITULO} intro="Introduce el importe, el plazo y las condiciones de dos ofertas: verás la TAE de cada una, lo que pagarás de más por comisiones y productos vinculados y cuál sale más barata en total."
    herramienta={<CalculadoraTae />}
    explicacion={<>
      <h2>Qué mide la TAE y qué se queda fuera</h2>
      <p>La TAE (tasa anual equivalente) resume en un único porcentaje el coste del préstamo: los intereses más los gastos que el banco exige para concederlo, repartidos en el tiempo. Se calcula por equivalencia financiera: es el tipo que iguala lo que recibes, descontando los gastos iniciales, con el valor actual de todo lo que pagarás. Se deja fuera lo que no depende del préstamo, como la notaría, y lo que no se puede conocer de antemano, como la evolución futura del euríbor.</p>
      <h2>Un ejemplo con números</h2>
      <p>Un préstamo de {eur(200000)} a 30 años con un TIN del 2,5 %, sin ningún gasto, tiene una TAE de {pct(base.tae, 2)}: la diferencia con el TIN se debe solo a que se paga cada mes. Si la oferta exige una tasación de {eur(400)} y un seguro de hogar de {eur(300)} al año, la cuota del préstamo no cambia ({eur(base.cuota, 2)}), pero la TAE sube hasta {pct(con.tae, 2)} y el coste total del crédito pasa de {eur(base.costeTotal)} a {eur(con.costeTotal)}.</p>
      <h2>Por qué el TIN más bajo no siempre gana</h2>
      <p>Muchas ofertas rebajan el TIN a cambio de que contrates seguros, domicilies la nómina o abras un plan. Con los valores de ejemplo de la calculadora, la oferta A tiene un TIN del 2,4 % y exige {eur(450)} anuales de productos; la B tiene un 2,95 % y no exige nada. A tiene una TAE de {pct(a.tae, 2)} y B de {pct(b.tae, 2)}, y el coste total es de {eur(a.costeTotal)} frente a {eur(b.costeTotal)}. En este caso compensa la A, aunque con productos más caros o un diferencial menor el resultado se invertiría. Por eso conviene calcularlo con tus cifras.</p>
      <h2>Qué mirar además de la TAE</h2>
      <p>La TAE no refleja la comisión por amortizar antes de tiempo, la facilidad para cancelar los productos vinculados ni qué ocurre con el tipo si dejas de cumplir las bonificaciones. Pide siempre la oferta por escrito (FEIN y oferta vinculante) y comprueba que las condiciones coinciden con lo que te han explicado.</p>
    </>}
    preguntas={preguntas}
    fuentes={[
      { label: "Banco de España: cálculo de la TAE de un préstamo hipotecario", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/calculo-de-la-tae-de-un-prestamo-hipotecario.html" },
      { label: "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814" },
      { label: "Banco de España: seguros hipotecarios y pólizas alternativas", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Seguros_hipotecarios.html" },
      { label: "Banco de España: guía de acceso al préstamo hipotecario", url: "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html" },
    ]}
    guias={["tin-tae-diferencias", "productos-vinculados-bonificaciones-hipoteca", "fein-fiae-oferta-vinculante", "hipoteca-fija-variable-mixta"]}
  />;
}
