import PaginaHerramienta from "@/components/herramientas/PaginaHerramienta";
import { CuadroAmortizacion } from "@/components/herramientas/Herramientas";
import { cuadro, cuotaMensual, sumaIntereses } from "@/lib/herramientas";
import { eur } from "@/lib/hipoteca/calculo";
import { pageMetadata } from "@/lib/site";

const TITULO = "Calculadora de cuota hipotecaria y cuadro de amortización";
const DESC = "Calcula tu cuota mensual y obtén el cuadro de amortización de la hipoteca año a año, con el reparto entre capital e intereses, y descárgalo en CSV.";
export const metadata = pageMetadata(TITULO, DESC, "/herramientas/cuadro-amortizacion-hipoteca");

const preguntas = [
  { p: "¿Qué es un cuadro de amortización?", r: "Es la tabla que muestra, cuota a cuota, cuánto pagas, qué parte son intereses, qué parte es capital y cuánto te queda por devolver. Tu banco debe entregártelo, y esta herramienta te permite simularlo antes de contratar." },
  { p: "¿Por qué al principio pago tantos intereses?", r: "Porque los intereses se calculan sobre el capital pendiente, que al empezar es el máximo. Con una cuota constante, la parte de intereses es mayor al principio y va bajando, mientras que la parte de capital va subiendo." },
  { p: "¿Qué es el sistema de amortización francés?", r: "Es el más habitual en España: la cuota es constante y se calcula con la fórmula P × i / (1 − (1 + i)^−n), donde P es el capital, i el tipo mensual y n el número de cuotas." },
  { p: "¿Sirve para una hipoteca variable?", r: "Para una variable o mixta, el cuadro es una aproximación: en cada revisión se recalcula la cuota con el tipo nuevo y el capital pendiente. Úsalo como referencia del reparto entre capital e intereses y consulta el cuadro real de tu banco." },
  { p: "¿Qué hago con el archivo CSV?", r: "Puedes abrirlo con Excel o con una hoja de cálculo de Google para añadir tus propias columnas, probar amortizaciones extra o guardar la simulación. Está en formato con punto y coma y comas decimales, para abrirse correctamente en España." },
];

export default function Page() {
  const c = 150000, t = 3, meses = 300;
  const filas = cuadro(c, t, meses);
  const cuota = cuotaMensual(c, t, meses);
  const primero = filas[0];
  const intereses = sumaIntereses(filas);
  const mitad = filas[Math.floor(meses / 2) - 1];
  return <PaginaHerramienta slug="cuadro-amortizacion-hipoteca" titulo={TITULO} intro="Escribe el importe, el interés y el plazo: verás tu cuota, cuánto pagarás en intereses en total y cómo se reparte cada año entre capital e intereses."
    herramienta={<CuadroAmortizacion />}
    explicacion={<>
      <h2>Cómo se construye el cuadro</h2>
      <p>Cada mes, el banco calcula los intereses multiplicando el capital que debes por el tipo de interés mensual (el TIN anual dividido entre doce). La cuota es fija, así que lo que no se va en intereses se destina a devolver capital. Al mes siguiente, el capital pendiente es algo menor, por lo que los intereses bajan un poco y entra algo más de capital. Así sucesivamente hasta llegar a cero.</p>
      <h2>Un ejemplo paso a paso</h2>
      <p>Con un préstamo de {eur(c)} a 25 años y un 3 %, la cuota es de {eur(cuota, 2)} al mes. En la primera cuota, los intereses son {eur(primero.intereses, 2)} y solo {eur(primero.capital, 2)} se destinan a capital. A mitad de plazo, esa cuota se reparte en {eur(mitad.intereses, 2)} de intereses y {eur(mitad.capital, 2)} de capital. Al terminar, habrás pagado {eur(intereses)} en intereses sobre {eur(c)} prestados.</p>
      <h2>Por qué importa verlo en una tabla</h2>
      <p>Entender este reparto te ayuda a tomar decisiones. Amortizar capital pronto reduce los intereses más que hacerlo al final, porque evitas los intereses de los años siguientes. También explica por qué, si vendes la vivienda en los primeros años, has devuelto relativamente poco capital pese a haber pagado muchas cuotas.</p>
      <h2>Qué incluye y qué no</h2>
      <p>El cuadro usa un tipo constante y no incluye comisiones, seguros ni gastos vinculados. Para una hipoteca real, tu banco te entregará su propio cuadro con la fecha de cada cuota; este sirve para anticipar el orden de magnitud y para comparar plazos e importes antes de decidirte.</p>
    </>}
    preguntas={preguntas}
    fuentes={[
      { label: "Banco de España: cuota hipotecaria", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Cuota_hipotecaria.html" },
      { label: "Banco de España: plazo de amortización", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Plazo_de_amortizacion.html" },
      { label: "Banco de España: guía de acceso al préstamo hipotecario", url: "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html" },
    ]}
    guias={["cuota-hipoteca-ejemplos-importe-plazo", "hipoteca-mayores-de-45-anos", "amortizar-hipoteca-cuota-o-plazo", "tin-tae-diferencias"]}
  />;
}
