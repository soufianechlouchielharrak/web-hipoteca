import { notFound } from "next/navigation";
import Article from "@/components/editorial/Article";
import GuiaExtra from "@/components/editorial/GuiaExtra";
import Revision from "@/components/editorial/Revision";
import { HERRAMIENTAS, HERRAMIENTA_DE_GUIA, REVISION_DATOS } from "@/lib/herramientas";
import { GUIAS } from "@/lib/guias";
import { OG_IMAGE, ORG_ID, SITE_NAME, SITE_URL, WEBSITE_ID, pageMetadata } from "@/lib/site";
const fechaLarga = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return GUIAS.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const g = GUIAS.find(g => g.slug === slug);
  if (!g) notFound();
  return pageMetadata(g.title, g.description, `/guias/${g.slug}`, "article");
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const g = GUIAS.find(g => g.slug === slug);
  if (!g) notFound();
  const url = `${SITE_URL}/guias/${g.slug}`;
  const herramienta = HERRAMIENTAS.find((h) => h.slug === HERRAMIENTA_DE_GUIA[g.slug]);
  const org = { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-web.png` } };
  const articulo = {
    "@type": "Article", "@id": `${url}#articulo`, headline: g.title, description: g.description, inLanguage: "es-ES",
    datePublished: g.fecha, dateModified: REVISION_DATOS, mainEntityOfPage: url, image: SITE_URL + OG_IMAGE.url,
    author: org, publisher: org, isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: SITE_URL },
  };
  return <Article title={g.title} intro={g.description} path={`/guias/${g.slug}`} crumb={g.title.split(":")[0]} parents={[{ name: "Guías", path: "/guias" }]} schema={[articulo]} ads>
    <p className="editorial-meta">Contenido del proyecto TuHipotecaFácil.es · Publicado el {fechaLarga(g.fecha)} · Actualizado el {fechaLarga(REVISION_DATOS)} · Uso educativo</p>
    <nav aria-label="En esta guía" className="editorial-toc">{g.sections.map((s,i)=><a key={s.title} href={`#apartado-${i}`}>{s.title}</a>)}</nav>
    {g.sections.map((s,i)=><section id={`apartado-${i}`} key={s.title}><h2>{s.title}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}
    <GuiaExtra slug={g.slug} />
    {herramienta && <aside className="editorial-tool-link" aria-label="Herramienta relacionada"><h2>Pruébalo con tus datos</h2><p>{herramienta.descripcion}</p><a className="editorial-cta" href={`/herramientas/${herramienta.slug}`}>{herramienta.titulo}</a></aside>}
    <h2>Fuentes y límites</h2><ul>{g.sources.map(s=><li key={s.url}><a href={s.url}>{s.label}</a></li>)}</ul>
    <p>Los ejemplos son hipotéticos. Consulta también nuestra <a href="/metodologia">metodología y criterios de actualización</a>.</p>
    <a className="editorial-cta" href="/#calculadora">Probar con mis datos</a>
    <Revision />
    <aside className="editorial-broker" aria-label="Estudio gratuito con un broker">
      <p className="editorial-broker-kicker">100 % gratuito</p>
      <h2>¿Quieres que un broker estudie tu caso?</h2>
      <p>Un broker hipotecario titulado revisa tu situación real y te dice si la hipoteca es viable o no, sin coste.</p>
      <a className="editorial-cta" href="/simulacion-gratuita">Pedir mi simulación gratis</a>
    </aside>
    <h2>Sigue preparando tu compra</h2><ul>{GUIAS.filter(other=>other.slug!==g.slug).map(other=><li key={other.slug}><a href={`/guias/${other.slug}`}>{other.short}</a></li>)}</ul>
  </Article>;
}
