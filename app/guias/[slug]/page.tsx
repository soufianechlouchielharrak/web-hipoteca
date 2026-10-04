import { notFound } from "next/navigation";
import Article from "@/components/editorial/Article";
import { GUIAS } from "@/lib/guias";
import { pageMetadata } from "@/lib/site";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return GUIAS.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const g = GUIAS.find(g => g.slug === slug);
  if (!g) notFound();
  return pageMetadata(g.title, g.description, `/guias/${g.slug}`);
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const g = GUIAS.find(g => g.slug === slug);
  if (!g) notFound();
  return <Article title={g.title} intro={g.description} path={`/guias/${g.slug}`}>
    <p className="editorial-meta">Contenido del proyecto TuHipotecaFácil.es · Publicado el 4 de octubre de 2026 · Uso educativo</p>
    <nav aria-label="En esta guía" className="editorial-toc">{g.sections.map((s,i)=><a key={s.title} href={`#apartado-${i}`}>{s.title}</a>)}</nav>
    {g.sections.map((s,i)=><section id={`apartado-${i}`} key={s.title}><h2>{s.title}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}
    <h2>Fuentes y límites</h2><ul>{g.sources.map(s=><li key={s.url}><a href={s.url}>{s.label}</a></li>)}</ul>
    <p>Los ejemplos son hipotéticos. Consulta también nuestra <a href="/metodologia">metodología y criterios de actualización</a>.</p>
    <a className="editorial-cta" href="/#calculadora">Probar con mis datos</a>
    <aside className="editorial-broker" aria-label="Estudio gratuito con una broker">
      <p className="editorial-broker-kicker">100 % gratuito</p>
      <h2>¿Quieres que una broker estudie tu caso?</h2>
      <p>Una broker hipotecaria titulada revisa tu situación real y te dice si la hipoteca es viable o no, sin coste.</p>
      <a className="editorial-cta" href="/simulacion-gratuita">Pedir mi simulación gratis</a>
    </aside>
    <h2>Sigue preparando tu compra</h2><ul>{GUIAS.filter(other=>other.slug!==g.slug).map(other=><li key={other.slug}><a href={`/guias/${other.slug}`}>{other.short}</a></li>)}</ul>
  </Article>;
}
