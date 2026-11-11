import PaginaHerramienta from "@/components/herramientas/PaginaHerramienta";
import { SimuladorCambio } from "@/components/herramientas/HerramientasNuevas";
import { cambioHipoteca } from "@/lib/herramientas";
import { eur } from "@/lib/hipoteca/calculo";
import { pageMetadata } from "@/lib/site";

const TITULO = "¿Compensa cambiar de hipoteca? Simulador de subrogación";
const DESC = "Calcula cuánto ahorrarías al mes y en total al pasar tu hipoteca a un tipo más bajo, qué costes tiene el cambio y en cuántos meses los recuperas.";
export const metadata = pageMetadata(TITULO, DESC, "/herramientas/cambiar-hipoteca-compensa");

const preguntas = [
  { p: "¿Cuándo compensa cambiar de hipoteca?", r: "Cuando la bajada de tipo es clara, queda mucho capital pendiente y mucho plazo, y los costes del cambio se recuperan pronto con el ahorro de cuota. Si queda poco plazo o el tipo nuevo apenas mejora el actual, es habitual que no compense." },
  { p: "¿Qué diferencia hay entre subrogación y novación?", r: "En la novación negocias nuevas condiciones con tu propio banco. En la subrogación otra entidad asume tu préstamo y lo paga a la actual. Esta herramienta sirve para valorar el ahorro en ambos casos: solo cambia quién ofrece el tipo y los costes que asumes." },
  { p: "¿Puede mi banco actual impedir el cambio?", r: "La ley permite que cambies de entidad sin que el banco actual tenga que autorizarlo, aunque dispone de un plazo breve para mejorar su oferta y retenerte. Por eso suele valer la pena pedir también una propuesta a tu banco." },
  { p: "¿Qué costes tiene cambiar de hipoteca?", r: "Pueden darse la comisión o compensación que permita tu contrato, una nueva tasación y los gastos de notaría, registro y gestoría. Quién asume cada uno depende de la entidad y de la operación, así que pídelo por escrito en la oferta antes de aceptar." },
  { p: "¿Qué pasa si la nueva hipoteca exige más productos?", r: "Entonces el ahorro de cuota puede ser menor de lo que parece. Compara las dos hipotecas con la calculadora de TAE, incluyendo el coste anual de los seguros y otros productos que exija la nueva oferta." },
];

export default function Page() {
  const r = cambioHipoteca({ capitalPendiente: 150000, tinActual: 3.5, anosRestantes: 25, tinNuevo: 2.6, comision: 0, otrosCostes: 800 });
  const f = cambioHipoteca({ capitalPendiente: 50000, tinActual: 3.5, anosRestantes: 5, tinNuevo: 2.6, comision: 0, otrosCostes: 800 });
  return <PaginaHerramienta slug="cambiar-hipoteca-compensa" titulo={TITULO} intro="Indica lo que debes, lo que pagas ahora y la oferta que te han hecho: el simulador calcula tu ahorro, los costes del cambio y cuándo los recuperas."
    herramienta={<SimuladorCambio />}
    explicacion={<>
      <h2>Qué compara el simulador</h2>
      <p>La herramienta calcula la cuota y los intereses que te quedan por pagar con tu hipoteca actual y con la nueva oferta, manteniendo el mismo plazo. A la diferencia le resta los costes del cambio (la comisión del banco actual y los gastos de tasación, notaría o registro). El resultado es el ahorro neto y los meses que tardas en recuperar lo que cuesta cambiar.</p>
      <h2>Un ejemplo con números</h2>
      <p>Imagina que te quedan {eur(150000)} por pagar a 25 años con un TIN del 3,5 % y recibes una oferta al 2,6 %. La cuota pasaría de {eur(r.cuotaActual, 2)} a {eur(r.cuotaNueva, 2)}: {eur(r.ahorroMensual, 2)} menos al mes y unos {eur(r.ahorroIntereses)} menos de intereses. Si el cambio te cuesta {eur(r.costes)} en gastos, el ahorro neto es de {eur(r.ahorroNeto)} y recuperas ese dinero en {r.mesesRecuperar} meses.</p>
      <h2>Cuanto menos plazo queda, menos compensa</h2>
      <p>Con el mismo cambio de tipo (del 3,5 % al 2,6 %) y los mismos {eur(800)} de gastos, pero con solo {eur(50000)} pendientes y 5 años por delante, el ahorro de intereses baja a {eur(f.ahorroIntereses)} y el ahorro neto a {eur(f.ahorroNeto)}. Los intereses se concentran en los primeros años del préstamo, así que cambiar pronto rinde más que cambiar cuando ya queda poco.</p>
      <h2>Antes de decidir</h2>
      <p>Compara la TAE de las dos hipotecas, no solo el TIN, y comprueba si la nueva exige seguros u otros productos. Revisa la comisión de tu contrato y pide a tu banco una contraoferta: a veces mejora las condiciones sin necesidad de cambiar de entidad. Si la nueva hipoteca es variable, ten en cuenta que el ahorro dependerá del euríbor.</p>
    </>}
    preguntas={preguntas}
    fuentes={[
      { label: "Banco de España: subrogación o cambio de banco", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/vidahipoteca/Subrogacion_o_cambio_de_banco.html" },
      { label: "BOE: Ley 2/1994, sobre subrogación y modificación de préstamos hipotecarios", url: "https://boe.es/buscar/act.php?id=BOE-A-1994-7556" },
      { label: "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814" },
    ]}
    guias={["subrogacion-novacion-hipoteca", "tin-tae-diferencias", "comision-amortizacion-anticipada-hipoteca", "amortizar-hipoteca-cuota-o-plazo"]}
  />;
}
