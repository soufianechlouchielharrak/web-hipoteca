import PaginaHerramienta from "@/components/herramientas/PaginaHerramienta";
import { CalculadoraImpuestos } from "@/components/herramientas/Herramientas";
import { impuestosCompra } from "@/lib/herramientas";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { CCAA } from "@/lib/hipoteca/datos";
import { F_IVA, F_ITP_ESTATAL, REVISION_FISCAL } from "@/lib/hipoteca/fiscalidad";
import { pageMetadata } from "@/lib/site";

const TITULO = "Calculadora de impuestos de compra de vivienda (ITP, IVA)";
const DESC = "Estima ITP por tramos, IVA, IGIC, IPSI y AJD con fuentes por territorio. Comprueba la base fiscal y el ahorro para entrada y gastos de compra.";
export const metadata = pageMetadata(TITULO, DESC, "/herramientas/impuestos-compra-vivienda");

const preguntas = [
  { p: "¿Se paga ITP o IVA al comprar una vivienda?", r: "Depende de la transmisión. Una segunda transmisión sujeta a TPO paga ITP. Una primera entrega del promotor sujeta y no exenta paga IVA, o IGIC/IPSI en los territorios correspondientes, y puede pagar AJD de compra salvo exención. Un anuncio de piso a estrenar no basta para clasificar el caso." },
  { p: "¿Cuándo hay que pagar el impuesto de la compra?", r: "El plazo y el procedimiento dependen del territorio y del impuesto. Confirma la fecha de liquidación con la administración competente y quién realizará el trámite. Prepara esos fondos por separado: no presupongas que el préstamo cubre los impuestos de la compra." },
  { p: "¿Los jóvenes pagan menos impuestos al comprar?", r: "Algunas comunidades prevén reducciones para jóvenes, con edades máximas y requisitos distintos de uso, valor, renta u otras circunstancias. La calculadora muestra un tipo de referencia: confirma todas las condiciones en la administración tributaria competente antes de aplicarlo." },
  { p: "¿Incluye los tramos por importe?", r: "Sí: se calculan las escalas marginales generales y los cambios de tipo sobre toda la base. Se supone una compra completa de vivienda libre por persona física; quedan fuera los beneficios personales, los supuestos especiales y los redondeos propios de la autoliquidación." },
  { p: "¿Qué gastos de la hipoteca paga el banco?", r: "En operaciones sujetas a la Ley 5/2019, la entidad asume la formalización del préstamo en los términos legales; la tasación corresponde al cliente y las copias a quien las solicite. La compraventa tiene un reparto distinto, que debes comprobar en el contrato y la normativa aplicable. La herramienta estima una provisión de compra; no determina quién debe pagar cada factura." },
];

export default function Page() {
  const m = impuestosCompra({ precio: 200000, ccaa: "madrid", vivienda: "usada" });
  const c = impuestosCompra({ precio: 200000, ccaa: "cataluna", vivienda: "usada" });
  const n = impuestosCompra({ precio: 200000, ccaa: "madrid", vivienda: "nueva" });
  return <PaginaHerramienta slug="impuestos-compra-vivienda" titulo={TITULO} intro="Estima los impuestos y gastos de una compra estándar. Consulta las fuentes de tu territorio, comprueba la base fiscal y separa la entrada, los gastos y tu reserva." revision={REVISION_FISCAL}
    herramienta={<CalculadoraImpuestos />}
    explicacion={<>
      <h2>Cómo se calculan los impuestos de la compra</h2>
      <p>En segunda mano se aplica la tarifa estándar de ITP, incluidos sus tramos generales. Puedes indicar un valor fiscal comprobado: se usa el mayor entre ese dato y el precio. En primera entrega se estiman IVA, IGIC o IPSI y el AJD de compra, con la exención de vivienda que corresponda al escenario foral. Los tipos personales confirmados son opcionales y sustituyen la tarifa; no se verifica el derecho a un beneficio. En IVA y AJD se supone base igual al precio sin impuestos. Esta estimación no sustituye la liquidación oficial.</p>
      <p>La diferencia entre comunidades es grande. Para una vivienda de segunda mano de {eur(200000)}, con los tipos de referencia de esta herramienta, el ITP sería de {eur(m.impuesto)} en {CCAA.madrid.nombre} ({pct(CCAA.madrid.itp)}) y de {eur(c.impuesto)} en {CCAA.cataluna.nombre} ({pct(CCAA.cataluna.itp)}): {eur(c.impuesto - m.impuesto)} de diferencia por la misma casa. Si fuera obra nueva en {CCAA.madrid.nombre}, el IVA y el AJD sumarían {eur(n.impuesto + n.ajd)}.</p>
      <h2>Los gastos que se suman al impuesto</h2>
      <p>Además del impuesto hay que pagar la notaría y el registro de la compraventa, la gestoría y la tasación que exige el banco. Son estimaciones que dependen del precio y del profesional; la herramienta usa un porcentaje del precio con un mínimo, y en una vivienda de {eur(200000)} suman unos {eur(m.otrosGastos)}. Pide presupuestos reales antes de firmar.</p>
      <h2>Cuánto ahorro necesitas de verdad</h2>
      <p>La hipoteca financia, como mucho, una parte del precio (a menudo el 80 % en vivienda habitual). El resto es la entrada, y sobre ella hay que sumar los impuestos y gastos de esta página. En el ejemplo de {CCAA.madrid.nombre}, con una entrada del 20 % ({eur(40000)}), el ahorro necesario es de {eur(40000 + m.total)}, que es un {pct(((40000 + m.total) / 200000) * 100, 0)} del precio. Por eso conviene calcularlo antes de empezar a visitar viviendas.</p>
      <h2>Qué no incluye esta calculadora</h2>
      <p>Incluye las tarifas estándar por tramos y los cambios de tipo por importe, con fuentes y alcance territorial. No acredita beneficios personales ni contempla grandes tenedores, edificios completos, renuncia a la exención de IVA, todos los anexos o cambios posteriores a la revisión. Los tipos medios y redondeos de la liquidación oficial pueden producir diferencias. Verifica la base, el tipo y los requisitos en la administración competente.</p>
    </>}
    preguntas={preguntas}
    fuentes={[
      F_ITP_ESTATAL,
      F_IVA,
      { label: "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814" },
      { label: "Banco de España: gastos asociados a la hipoteca", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html" },
    ]}
    guias={["impuestos-compra-vivienda-itp-iva-ajd", "gastos-comprar-vivienda", "cuanto-ahorrar-entrada-hipoteca", "hipoteca-obra-nueva", "hipoteca-jovenes-ayudas-aval"]}
  />;
}
