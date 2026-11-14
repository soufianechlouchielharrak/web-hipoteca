import Article from "@/components/editorial/Article";
import { Texto } from "@/components/editorial/Bloques";
import { Portada } from "@/components/editorial/GuiaHero";
import { GLOSARIO, inicial, slugTermino } from "@/lib/glosario";
import { imagenDe } from "@/lib/guias-imagenes";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/site";

const TITULO = "Glosario hipotecario: los términos de tu hipoteca explicados en lenguaje claro";
const INTRO = "TIN, TAE, FEIN, LTV, ITP, nota simple, subrogación… Los conceptos que aparecen al comprar vivienda con hipoteca, definidos de forma breve y con enlaces a las guías que los explican en profundidad.";

export const metadata = pageMetadata("Glosario hipotecario: términos explicados", `Glosario con ${GLOSARIO.length} términos de hipotecas y compra de vivienda en España: TIN, TAE, FEIN, LTV, ITP, nota simple y más, con definiciones claras y enlaces a las guías.`, "/glosario");

export default function Page() {
  const ordenados = [...GLOSARIO].sort((a, b) => a.t.localeCompare(b.t, "es"));
  const letras = Array.from(new Set(ordenados.map((x) => inicial(x.t)))).sort((a, b) => a.localeCompare(b, "es"));
  const conjunto = {
    "@type": "DefinedTermSet", "@id": `${SITE_URL}/glosario#glosario`, name: "Glosario hipotecario de TuHipotecaFácil.es", url: `${SITE_URL}/glosario`, inLanguage: "es-ES",
    hasDefinedTerm: ordenados.map((x) => ({ "@type": "DefinedTerm", name: x.t, description: x.d.replace(/\*\*|\[([^\]]+)\]\([^)]+\)/g, "$1"), url: `${SITE_URL}/glosario#${slugTermino(x.t)}`, inDefinedTermSet: `${SITE_URL}/glosario#glosario` })),
  };
  return <Article title={TITULO} intro={INTRO} path="/glosario" crumb="Glosario" category="Referencia" schema={[conjunto]} ads>
    {imagenDe("glosario") && <Portada src={imagenDe("glosario")!.src} alt={imagenDe("glosario")!.alt} />}
    <nav className="glosario-letras" aria-label="Ir a la letra">{letras.map((l) => <a key={l} href={`#letra-${l}`}>{l}</a>)}</nav>
    {letras.map((l) => <section key={l} id={`letra-${l}`} className="glosario-grupo" aria-label={`Términos con la letra ${l}`}>
      <h2>{l}</h2>
      <dl>{ordenados.filter((x) => inicial(x.t) === l).map((x) => <div key={x.t} id={slugTermino(x.t)} className="glosario-termino"><dt>{x.t}</dt><dd><Texto>{x.d}</Texto></dd></div>)}</dl>
    </section>)}
    <h2>¿Echas en falta un término?</h2>
    <p>Si al leer {SITE_NAME} encuentras una palabra que no entiendes, escríbenos desde <a href="/contacto">Contacto</a> y la añadiremos. También puedes empezar por las <a href="/guias">guías</a>, que explican los conceptos con ejemplos calculados, o probar las <a href="/herramientas">herramientas gratuitas</a>.</p>
  </Article>;
}
