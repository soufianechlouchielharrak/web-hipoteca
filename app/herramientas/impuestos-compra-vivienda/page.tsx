import PaginaHerramienta from "@/components/herramientas/PaginaHerramienta";
import { CalculadoraImpuestos } from "@/components/herramientas/Herramientas";
import { impuestosCompra } from "@/lib/herramientas";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { CCAA } from "@/lib/hipoteca/datos";
import { pageMetadata } from "@/lib/site";

const TITULO = "Calculadora de impuestos de compra de vivienda (ITP, IVA)";
const DESC = "Calcula el ITP, el IVA y el AJD de comprar una vivienda en tu comunidad, los gastos de notaría y registro, y compara en qué comunidad pagarías menos.";
export const metadata = pageMetadata(TITULO, DESC, "/herramientas/impuestos-compra-vivienda");

const preguntas = [
  { p: "¿Se paga ITP o IVA al comprar una vivienda?", r: "Depende de quién vende. Si compras una vivienda de segunda mano a un particular, pagas el Impuesto de Transmisiones Patrimoniales (ITP), que fija cada comunidad autónoma. Si compras una vivienda nueva a un promotor, pagas IVA (o el impuesto equivalente en Canarias, Ceuta y Melilla) más el Impuesto de Actos Jurídicos Documentados (AJD). No se pagan los dos a la vez sobre la misma compra." },
  { p: "¿Cuándo hay que pagar el impuesto de la compra?", r: "El plazo y el procedimiento dependen del territorio y del impuesto. Confirma la fecha de liquidación con la administración competente y quién realizará el trámite. Prepara esos fondos por separado: no presupongas que el préstamo cubre los impuestos de la compra." },
  { p: "¿Los jóvenes pagan menos impuestos al comprar?", r: "Algunas comunidades prevén reducciones para jóvenes, con edades máximas y requisitos distintos de uso, valor, renta u otras circunstancias. La calculadora muestra un tipo de referencia: confirma todas las condiciones en la administración tributaria competente antes de aplicarlo." },
  { p: "¿Quién paga la plusvalía municipal?", r: "Por defecto, el vendedor. Es un impuesto municipal sobre el incremento de valor del suelo y no forma parte de los gastos del comprador, salvo que se pacte otra cosa en el contrato." },
  { p: "¿Qué gastos de la hipoteca paga el banco?", r: "En operaciones sujetas a la Ley 5/2019, la entidad asume la formalización del préstamo en los términos legales; la tasación corresponde al cliente y las copias a quien las solicite. La compraventa tiene un reparto distinto, que debes comprobar en el contrato y la normativa aplicable. La herramienta estima una provisión de compra; no determina quién debe pagar cada factura." },
];

export default function Page() {
  const m = impuestosCompra({ precio: 200000, ccaa: "madrid", vivienda: "usada", joven: false });
  const c = impuestosCompra({ precio: 200000, ccaa: "cataluna", vivienda: "usada", joven: false });
  const n = impuestosCompra({ precio: 200000, ccaa: "madrid", vivienda: "nueva", joven: false });
  return <PaginaHerramienta slug="impuestos-compra-vivienda" titulo={TITULO} intro="Introduce el precio y tu comunidad: la herramienta suma el impuesto, los gastos de notaría, registro, gestoría y tasación, y te dice cuánto dinero necesitas además de la hipoteca."
    herramienta={<CalculadoraImpuestos />}
    explicacion={<>
      <h2>Cómo se calculan los impuestos de la compra</h2>
      <p>La herramienta estima el impuesto aplicando al precio un tipo de referencia. La base fiscal real puede ser distinta, como se explica más abajo. El tipo depende, entre otras cosas, de la comunidad donde está la vivienda y de la transmisión. En segunda mano se estima el ITP; en obra nueva se suman IVA y AJD, o los impuestos equivalentes de los territorios con régimen distinto. Esta estimación no sustituye la liquidación.</p>
      <p>La diferencia entre comunidades es grande. Para una vivienda de segunda mano de {eur(200000)}, con los tipos de referencia de esta herramienta, el ITP sería de {eur(m.impuesto)} en {CCAA.madrid.nombre} ({pct(CCAA.madrid.itp)}) y de {eur(c.impuesto)} en {CCAA.cataluna.nombre} ({pct(CCAA.cataluna.itp)}): {eur(c.impuesto - m.impuesto)} de diferencia por la misma casa. Si fuera obra nueva en {CCAA.madrid.nombre}, el IVA y el AJD sumarían {eur(n.impuesto + n.ajd)}.</p>
      <h2>Los gastos que se suman al impuesto</h2>
      <p>Además del impuesto hay que pagar la notaría y el registro de la compraventa, la gestoría y la tasación que exige el banco. Son estimaciones que dependen del precio y del profesional; la herramienta usa un porcentaje del precio con un mínimo, y en una vivienda de {eur(200000)} suman unos {eur(m.otrosGastos)}. Pide presupuestos reales antes de firmar.</p>
      <h2>Cuánto ahorro necesitas de verdad</h2>
      <p>La hipoteca financia, como mucho, una parte del precio (a menudo el 80 % en vivienda habitual). El resto es la entrada, y sobre ella hay que sumar los impuestos y gastos de esta página. En el ejemplo de {CCAA.madrid.nombre}, con una entrada del 20 % ({eur(40000)}), el ahorro necesario es de {eur(40000 + m.total)}, que es un {pct(((40000 + m.total) / 200000) * 100, 0)} del precio. Por eso conviene calcularlo antes de empezar a visitar viviendas.</p>
      <h2>Qué no incluye esta calculadora</h2>
      <p>Usa tipos generales de referencia. No recoge los tramos por importe que existen en algunas comunidades, las bonificaciones de municipios pequeños, las ventajas para familias numerosas o personas con discapacidad, ni los cambios de normativa posteriores a la fecha de revisión. Los garajes y trasteros pueden tributar de forma distinta. Verifica siempre el tipo vigente en la administración tributaria de tu comunidad y, si tienes dudas, consulta a un gestor.</p>
    </>}
    preguntas={preguntas}
    fuentes={[
      { label: "BOE: ITP y AJD, artículo 10 (base imponible)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1993-25359#a10" },
      { label: "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814" },
      { label: "Banco de España: gastos asociados a la hipoteca", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html" },
      { label: "Agencia Tributaria (Hacienda): información sobre impuestos", url: "https://sede.agenciatributaria.gob.es/" },
      { label: "Agència Tributària de Catalunya", url: "https://atc.gencat.cat" },
      { label: "Agència Tributària Valenciana", url: "https://atv.gva.es" },
      { label: "Axencia Tributaria de Galicia", url: "https://www.atriga.gal" },
      { label: "Gobierno de Canarias: tributos", url: "https://www.gobiernodecanarias.org/tributos" },
    ]}
    guias={["impuestos-compra-vivienda-itp-iva-ajd", "gastos-comprar-vivienda", "cuanto-ahorrar-entrada-hipoteca", "hipoteca-obra-nueva", "hipoteca-jovenes-ayudas-aval"]}
  />;
}
