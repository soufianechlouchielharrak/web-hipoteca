import Article from "@/components/editorial/Article";
import BuscadorGuias from "@/components/editorial/BuscadorGuias";
import GuideLinks from "@/components/editorial/GuideLinks";
import RecorridosCompra from "@/components/editorial/RecorridosCompra";
import { CLAVES_HERRAMIENTA, ENTRADAS_EXTRA, PALABRAS_CLAVE, type EntradaBusqueda } from "@/lib/busqueda";
import { GLOSARIO, slugTermino } from "@/lib/glosario";
import { imagenDe } from "@/lib/guias-imagenes";
import { CATEGORIAS, GUIAS_TODAS } from "@/lib/guias-todas";
import { HERRAMIENTAS } from "@/lib/herramientas";
import { pageMetadata } from "@/lib/site";
import { PUBLICACION_ARTICULOS, ARTICULOS_RECIENTES } from "@/lib/articulos";

const TOTAL = GUIAS_TODAS.length;

export const metadata = pageMetadata("Guías de hipotecas y compra de vivienda", `${TOTAL} guías prácticas para comprar vivienda con hipoteca: presupuesto, gastos, documentación, ofertas, FEIN, TIN y TAE, amortización, ayuda familiar y más, con ejemplos calculados y fuentes oficiales.`, "/guias");

const limpio = (t: string) => t.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const recorta = (t: string, n: number) => (t.length <= n ? t : `${t.slice(0, n).replace(/\s+\S*$/, "")}…`);

/** Índice del buscador: guías, herramientas, glosario y accesos directos. Solo texto corto, para que pese poco. */
function construirIndice(): EntradaBusqueda[] {
  const guias = GUIAS_TODAS.map((g): EntradaBusqueda => ({
    u: `/guias/${g.slug}`,
    t: g.title,
    c: g.short,
    d: g.description,
    h: [...g.secciones.map((s) => s.title), ...g.faq.map((f) => f.p), ...g.resumen.map(limpio)].join(". "),
    k: PALABRAS_CLAVE[g.slug] ?? "",
    tipo: "Guía",
    cat: CATEGORIAS.find((c) => c.id === g.categoria)?.titulo ?? "Guías",
    img: imagenDe(g.slug)?.mini,
    peso: g.larga ? 1.5 : 0,
  }));
  const herramientas = HERRAMIENTAS.map((h): EntradaBusqueda => ({
    u: `/herramientas/${h.slug}`, t: h.titulo, c: h.corto, d: h.descripcion, h: "", k: CLAVES_HERRAMIENTA[h.slug] ?? "", tipo: "Herramienta", cat: "Herramientas gratuitas",
  }));
  const glosario = GLOSARIO.map((x): EntradaBusqueda => ({
    u: `/glosario#${slugTermino(x.t)}`, t: x.t, c: x.t, d: recorta(limpio(x.d), 150), h: limpio(x.d), k: "", tipo: "Glosario", cat: "Glosario hipotecario",
  }));
  return [...guias, ...herramientas, ...ENTRADAS_EXTRA, ...glosario];
}

export default function Page() {
  const indice = construirIndice();
  return <Article title="Guías para comprar vivienda con hipoteca" intro={`Tu compra, con las cuentas claras: ${TOTAL} guías con ejemplos, tablas, listas prácticas y preguntas frecuentes para preparar la compra y entender tu hipoteca.`} path="/guias" crumb="Guías" ads>
    <BuscadorGuias indice={indice}>
      <nav className="guias-categorias" aria-label="Categorías de guías">{CATEGORIAS.map(c => <a key={c.id} href={`#cat-${c.id}`}>{c.titulo}<span>{GUIAS_TODAS.filter(g => g.categoria === c.id).length}</span></a>)}</nav>
      <p className="editorial-meta">{ARTICULOS_RECIENTES.length} artículos nuevos publicados el {new Date(`${PUBLICACION_ARTICULOS}T12:00:00Z`).toLocaleDateString("es-ES", {day:"numeric",month:"long",year:"numeric",timeZone:"UTC"})}.</p>
      <RecorridosCompra />
      <GuideLinks />
    </BuscadorGuias>
    <h2>Del cálculo a la conversación con tu banco</h2>
    <p>Estas guías resuelven dudas de presupuesto, financiación y trámites. Los ejemplos de cuotas y amortización utilizan el mismo motor que las herramientas; los demás casos indican sus supuestos. Las fuentes oficiales y los límites se incluyen en cada artículo. No son recomendaciones individuales ni ofertas de financiación.</p>
    <p>Empieza por tu presupuesto, revisa la entrada y los gastos, y después compara escenarios con las mismas condiciones. Consulta la <a href="/metodologia">metodología</a> para saber qué incluye cada resultado y el <a href="/glosario">glosario hipotecario</a> si algún término te resulta nuevo.</p>
    <p>¿Prefieres calcular? Prueba las <a href="/herramientas">herramientas gratuitas</a>: impuestos de la compra, amortización anticipada, comparador de tipos, cuadro de amortización, TAE y cambio de hipoteca.</p>
  </Article>;
}
