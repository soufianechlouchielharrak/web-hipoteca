import PaginaHerramienta from "@/components/herramientas/PaginaHerramienta";
import { ComparadorTipos } from "@/components/herramientas/Herramientas";
import { compararTipos } from "@/lib/herramientas";
import { eur } from "@/lib/hipoteca/calculo";
import { EURIBOR, TIPOS } from "@/lib/hipoteca/datos";
import { pageMetadata } from "@/lib/site";

const TITULO = "Comparador de hipoteca fija, variable y mixta";
const DESC = "Compara cuota, intereses totales y riesgo de las hipotecas fija, variable y mixta con tus datos, y comprueba qué pasaría con la cuota si el euríbor sube.";
export const metadata = pageMetadata(TITULO, DESC, "/herramientas/comparador-tipos-hipoteca");

const preguntas = [
  { p: "¿Qué hipoteca es mejor, fija o variable?", r: "No hay una mejor en abstracto. La fija da certeza de cuota a cambio de un tipo inicial que puede ser distinto; la variable puede ser más barata si el euríbor baja, pero te expone a subidas. Depende de tu margen de ahorro mensual, de tu tolerancia al riesgo y del tiempo que prevés mantener el préstamo." },
  { p: "¿Qué es el diferencial?", r: "Es el porcentaje que el banco suma al euríbor en una hipoteca variable. Se pacta al firmar y no cambia durante la vida del préstamo, así que es la cifra más importante para comparar ofertas de hipotecas variables." },
  { p: "¿Cómo funciona una hipoteca mixta?", r: "Durante los primeros años (por ejemplo, cinco) tiene un tipo fijo y después pasa a ser variable, con el euríbor más un diferencial. Al terminar el tramo fijo se recalcula la cuota sobre el capital que queda, por eso conviene mirar la cuota del segundo periodo y no solo la inicial." },
  { p: "¿Este comparador muestra ofertas reales de bancos?", r: "No. Los valores precargados son hipótesis editables, no condiciones disponibles ni una recomendación. Sustitúyelos por los de las ofertas que tengas (la FEIN te los indica) para comparar propuestas reales." },
  { p: "¿Por qué la cuota más baja no siempre es la mejor?", r: "Porque ignora el coste total y el riesgo. Una cuota inicial menor puede acabar costando más si el tipo sube, y una hipoteca con vinculaciones puede encarecerse si dejas de cumplirlas. Compara siempre la TAE y las condiciones de bonificación." },
];

export default function Page() {
  const e = compararTipos({ capital: 180000, anos: 25, tinFijo: TIPOS.fijo, euribor: EURIBOR, diferencial: TIPOS.diferencialVariable, tinMixtaInicial: TIPOS.mixtoInicial, anosFijosMixta: TIPOS.aniosFijosMixta, diferencialMixta: TIPOS.diferencialMixta });
  const [fija, variable] = e;
  return <PaginaHerramienta slug="comparador-tipos-hipoteca" titulo={TITULO} intro="Pon el mismo préstamo y plazo en las tres modalidades y compara la cuota, los intereses totales y el efecto de una subida del euríbor."
    herramienta={<ComparadorTipos />}
    explicacion={<>
      <h2>Las tres modalidades, en una frase</h2>
      <p>En la hipoteca <b>fija</b>, el tipo de interés no cambia en todo el plazo. En la <b>variable</b>, el tipo es el euríbor más un diferencial y se revisa cada seis o doce meses. En la <b>mixta</b>, el tipo es fijo durante los primeros años y variable después.</p>
      <h2>Cómo leer la comparación</h2>
      <p>Con los valores de ejemplo (un préstamo de {eur(180000)} a 25 años, euríbor al {EURIBOR.toString().replace(".", ",")} %), la cuota inicial sería de {eur(fija.cuotaInicial, 2)} en la fija y de {eur(variable.cuotaInicial, 2)} en la variable. La diferencia entre ambas, a lo largo de todo el plazo, son {eur(Math.abs(fija.intereses - variable.intereses))} de intereses. Pero ese cálculo supone que el euríbor no se mueve, y esa es justo la incógnita que separa las dos opciones.</p>
      <h2>La prueba de esfuerzo</h2>
      <p>Por eso la segunda tabla pregunta qué pasaría si el euríbor subiera uno o dos puntos cuando empieza el periodo variable. Si con esos números tu presupuesto aguantaría con holgura, el riesgo de una variable o mixta es asumible; si no, la fija te protege de esa incertidumbre. Es un ejercicio de escenarios, no una previsión: nadie sabe cómo evolucionará el índice.</p>
      <h2>Mira más allá del tipo de interés</h2>
      <p>Las ofertas reales suelen incluir bonificaciones por contratar otros productos, comisiones y seguros. Eso cambia el coste efectivo, que se mide con la TAE. Usa este comparador para entender las diferencias entre modalidades, y la ficha europea de información normalizada (FEIN) de cada banco para comparar ofertas concretas.</p>
    </>}
    preguntas={preguntas}
    fuentes={[
      { label: "Banco de España: hipoteca a tipo fijo o variable", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Hipoteca_a_tipo_2ada24e53ab1d51.html" },
      { label: "Banco de España: cálculo de la TAE de un préstamo hipotecario", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/calculo-de-la-tae-de-un-prestamo-hipotecario.html" },
      { label: "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814" },
    ]}
    guias={["hipoteca-fija-variable-mixta", "que-es-el-euribor", "tin-tae-diferencias", "fein-fiae-oferta-vinculante", "productos-vinculados-bonificaciones-hipoteca"]}
  />;
}
