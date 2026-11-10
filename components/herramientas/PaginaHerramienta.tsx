import type { ReactNode } from "react";
import Article from "@/components/editorial/Article";
import Revision from "@/components/editorial/Revision";
import { GUIAS } from "@/lib/guias";
import { HERRAMIENTAS, REVISION_DATOS } from "@/lib/herramientas";
import { ORG_ID, SITE_NAME, SITE_URL } from "@/lib/site";

export interface Pregunta { p: string; r: string }
export interface Fuente { label: string; url: string }

/** Plantilla común de las herramientas: la herramienta, su explicación, preguntas frecuentes, fuentes y guías. */
export default function PaginaHerramienta({ slug, titulo, intro, herramienta, explicacion, preguntas, fuentes, guias }: {
  slug: string;
  titulo: string;
  intro: string;
  herramienta: ReactNode;
  explicacion: ReactNode;
  preguntas: Pregunta[];
  fuentes: Fuente[];
  guias: string[];
}) {
  const path = `/herramientas/${slug}`;
  const url = SITE_URL + path;
  const info = HERRAMIENTAS.find((h) => h.slug === slug)!;
  const app = {
    "@type": "WebApplication", "@id": `${url}#app`, name: info.titulo, url, description: info.descripcion, inLanguage: "es-ES",
    applicationCategory: "FinanceApplication", operatingSystem: "Web", isAccessibleForFree: true, dateModified: REVISION_DATOS,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, publisher: { "@id": ORG_ID, "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  const faq = { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: preguntas.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })) };
  const relacionadas = guias.map((s) => GUIAS.find((g) => g.slug === s)).filter((g): g is (typeof GUIAS)[number] => Boolean(g));
  const otras = HERRAMIENTAS.filter((h) => h.slug !== slug);
  return <Article title={titulo} intro={intro} path={path} crumb={info.corto} parents={[{ name: "Herramientas", path: "/herramientas" }]} schema={[app, faq]} category="Herramienta gratuita">
    <div className="tools-page">
      {herramienta}
      <div className="tools-text">
        {explicacion}
        <h2>Preguntas frecuentes</h2>
        <section className="home-faq tools-faq" aria-label="Preguntas frecuentes">{preguntas.map((q) => <details key={q.p}><summary>{q.p}</summary><p>{q.r}</p></details>)}</section>
        <h2>Fuentes oficiales</h2>
        <ul>{fuentes.map((f) => <li key={f.url}><a href={f.url} rel="noopener">{f.label}</a></li>)}</ul>
        {relacionadas.length > 0 && <><h2>Guías relacionadas</h2><ul>{relacionadas.map((g) => <li key={g.slug}><a href={`/guias/${g.slug}`}>{g.title}</a></li>)}</ul></>}
        <h2>Otras herramientas</h2>
        <ul>{otras.map((h) => <li key={h.slug}><a href={`/herramientas/${h.slug}`}>{h.titulo}</a></li>)}<li><a href="/#calculadora">Calculadora de presupuesto: qué casa te puedes permitir</a></li></ul>
        <Revision />
        <aside className="editorial-broker" aria-label="Estudio gratuito con un broker">
          <p className="editorial-broker-kicker">100 % gratuito</p>
          <h2>¿Quieres que un broker estudie tu caso?</h2>
          <p>Un broker hipotecario titulado revisa tu situación real y te dice si la hipoteca es viable o no, sin coste.</p>
          <a className="editorial-cta" href="/simulacion-gratuita">Pedir mi simulación gratis</a>
        </aside>
      </div>
    </div>
  </Article>;
}
