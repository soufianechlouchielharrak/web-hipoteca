import type { ReactNode } from "react";
import Article from "@/components/editorial/Article";
import Revision from "@/components/editorial/Revision";
import { BrokerAside } from "@/components/editorial/BrokerCard";
import { GUIAS_TODAS } from "@/lib/guias-todas";
import { HERRAMIENTAS, REVISION_HERRAMIENTAS } from "@/lib/herramientas";
import EjemplosHerramienta from "./EjemplosHerramienta";
import { ORG_ID, SITE_NAME, SITE_URL } from "@/lib/site";

export interface Pregunta { p: string; r: string }
export interface Fuente { label: string; url: string }

/** Plantilla común de las herramientas: la herramienta, su explicación, preguntas frecuentes, fuentes y guías. */
export default function PaginaHerramienta({ slug, titulo, intro, herramienta, explicacion, preguntas, fuentes, guias, revision = REVISION_HERRAMIENTAS }: {
  slug: string;
  titulo: string;
  intro: string;
  herramienta: ReactNode;
  explicacion: ReactNode;
  preguntas: Pregunta[];
  fuentes: Fuente[];
  guias: string[];
  revision?: string;
}) {
  const path = `/herramientas/${slug}`;
  const url = SITE_URL + path;
  const info = HERRAMIENTAS.find((h) => h.slug === slug)!;
  const app = {
    "@type": "WebApplication", "@id": `${url}#app`, name: info.titulo, url, description: info.descripcion, inLanguage: "es-ES",
    applicationCategory: "FinanceApplication", operatingSystem: "Web", isAccessibleForFree: true, dateModified: revision,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, publisher: { "@id": ORG_ID, "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
  const faq = { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: preguntas.map((q) => ({ "@type": "Question", name: q.p, acceptedAnswer: { "@type": "Answer", text: q.r } })) };
  const relacionadas = guias.map((s) => GUIAS_TODAS.find((g) => g.slug === s)).filter((g): g is (typeof GUIAS_TODAS)[number] => Boolean(g));
  const otras = HERRAMIENTAS.filter((h) => h.slug !== slug);
  return <Article title={titulo} intro={intro} path={path} crumb={info.corto} parents={[{ name: "Herramientas", path: "/herramientas" }]} schema={[app, faq]} category="Herramienta gratuita">
    <div className="tools-page">
      {herramienta}
      <div className="tools-text">
        {explicacion}
        <EjemplosHerramienta slug={slug} />
        <p className="tool-note">Contenido y ejemplos revisados el {new Date(`${revision}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}. Los supuestos de las tablas son educativos y no cambian al editar la calculadora.</p>
        <h2>Preguntas frecuentes</h2>
        <section className="home-faq tools-faq" aria-label="Preguntas frecuentes">{preguntas.map((q) => <details key={q.p}><summary>{q.p}</summary><p>{q.r}</p></details>)}</section>
        <h2>Fuentes oficiales</h2>
        <ul>{fuentes.map((f) => <li key={f.url}><a href={f.url} rel="noopener">{f.label}</a></li>)}</ul>
        {relacionadas.length > 0 && <><h2>Guías relacionadas</h2><ul>{relacionadas.map((g) => <li key={g.slug}><a href={`/guias/${g.slug}`}>{g.title}</a></li>)}</ul></>}
        <h2>Otras herramientas</h2>
        <ul>{otras.map((h) => <li key={h.slug}><a href={`/herramientas/${h.slug}`}>{h.titulo}</a></li>)}<li><a href="/#calculadora">Calculadora de presupuesto: qué casa te puedes permitir</a></li></ul>
        <Revision fecha={revision} />
        <BrokerAside />
      </div>
    </div>
  </Article>;
}
