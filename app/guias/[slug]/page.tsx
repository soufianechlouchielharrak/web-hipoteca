import { notFound } from "next/navigation";
import Article from "@/components/editorial/Article";
import GuiaExtra from "@/components/editorial/GuiaExtra";
import GuiaHero from "@/components/editorial/GuiaHero";
import Revision from "@/components/editorial/Revision";
import { Bloques, Texto } from "@/components/editorial/Bloques";
import { BrokerAside, BrokerPerfil } from "@/components/editorial/BrokerCard";
import { HERRAMIENTAS, HERRAMIENTA_DE_GUIA, REVISION_DATOS } from "@/lib/herramientas";
import { CATEGORIAS, GUIAS_TODAS, contarPalabras, minutosLectura, relacionadas } from "@/lib/guias-todas";
import { OG_IMAGE, ORG_ID, SITE_NAME, SITE_URL, WEBSITE_ID, pageMetadata } from "@/lib/site";
import { imagenDe } from "@/lib/guias-imagenes";
const fechaLarga = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return GUIAS_TODAS.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const g = GUIAS_TODAS.find(g => g.slug === slug);
  if (!g) notFound();
  const base = pageMetadata(g.title, g.description, `/guias/${g.slug}`, "article");
  const meta = g.indexable === false ? { ...base, robots: { index: false, follow: true } } : base;
  const img = imagenDe(g.slug);
  if (!img) return meta;
  const imagen = { url: img.src, width: 1200, height: 750, alt: img.alt };
  return { ...meta, openGraph: { ...meta.openGraph, images: [imagen] }, twitter: { ...meta.twitter, images: [img.src] } };
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const g = GUIAS_TODAS.find(g => g.slug === slug);
  if (!g) notFound();
  const url = `${SITE_URL}/guias/${g.slug}`;
  const herramienta = HERRAMIENTAS.find((h) => h.slug === HERRAMIENTA_DE_GUIA[g.slug]);
  const categoria = CATEGORIAS.find((c) => c.id === g.categoria);
  const actualizado = g.actualizada ?? (g.fecha > REVISION_DATOS ? g.fecha : REVISION_DATOS);
  const org = { "@type": "Organization", "@id": ORG_ID, name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-web.png` } };
  const articulo = {
    "@type": "Article", "@id": `${url}#articulo`, headline: g.title, description: g.description, inLanguage: "es-ES",
    datePublished: g.fecha, dateModified: actualizado, mainEntityOfPage: url, image: SITE_URL + (imagenDe(g.slug)?.src ?? OG_IMAGE.url),
    wordCount: contarPalabras(g), articleSection: categoria?.titulo,
    author: org, publisher: org, isPartOf: { "@type": "WebSite", "@id": WEBSITE_ID, name: SITE_NAME, url: SITE_URL },
  };
  const seguir = relacionadas(g.slug);
  return <Article title={g.title} intro={g.description} path={`/guias/${g.slug}`} category={categoria?.titulo ?? "Aprende antes de comprar"} crumb={g.title.split(":")[0]} parents={[{ name: "Guías", path: "/guias" }]} schema={[articulo]} hero={<GuiaHero slug={g.slug} icono={g.icono} />} ads>
    <p className="editorial-meta">Contenido del proyecto TuHipotecaFácil.es · Publicado el {fechaLarga(g.fecha)} · {actualizado !== g.fecha ? `Actualizado el ${fechaLarga(actualizado)} · ` : ""} {minutosLectura(g)} min de lectura · Uso educativo</p>
    {g.resumen.length > 0 && <aside className="guia-resumen" aria-label="Ideas clave de la guía"><h2>Lo esencial en un minuto</h2><ul>{g.resumen.map((r, i) => <li key={i}><Texto>{r}</Texto></li>)}</ul></aside>}
    <nav aria-label="En esta guía" className="editorial-toc">{g.secciones.map((s,i)=><a key={s.title} href={`#apartado-${i}`}>{s.title}</a>)}{g.faq.length > 0 && <a href="#preguntas">Preguntas frecuentes</a>}</nav>
    {g.secciones.map((s,i)=><section id={`apartado-${i}`} key={s.title}><h2>{s.title}</h2><Bloques bloques={s.bloques} /></section>)}
    {!g.larga && <GuiaExtra slug={g.slug} />}
    {g.slug === "broker-hipotecario-como-funciona" && <BrokerPerfil id="broker-guia" compacta />}
    {g.faq.length > 0 && <section id="preguntas" className="guia-faq" aria-label="Preguntas frecuentes"><h2>Preguntas frecuentes</h2>{g.faq.map((f) => <details key={f.p}><summary>{f.p}</summary><p><Texto>{f.r}</Texto></p></details>)}</section>}
    {herramienta && <aside className="editorial-tool-link" aria-label="Herramienta relacionada"><h2>Pruébalo con tus datos</h2><p>{herramienta.descripcion}</p><a className="editorial-cta" href={`/herramientas/${herramienta.slug}`}>{herramienta.titulo}</a></aside>}
    <h2>Fuentes y límites</h2><ul>{g.sources.map(s=><li key={s.url}><a href={s.url} rel="noopener">{s.label}</a></li>)}</ul>
    <p>Los ejemplos son hipotéticos y la información es de carácter general: no sustituye el asesoramiento sobre tu caso. Consulta también nuestra <a href="/metodologia">metodología y criterios de actualización</a>.</p>
    <a className="editorial-cta" href="/#calculadora">Probar con mis datos</a>
    <Revision fecha={actualizado} />
    <BrokerAside />
    <h2>Sigue leyendo</h2>
    <ul className="guia-seguir">{seguir.map(o => <li key={o.slug}><a href={`/guias/${o.slug}`}>{o.short}</a></li>)}</ul>
    <p><a href="/guias">Ver todas las guías →</a></p>
  </Article>;
}
