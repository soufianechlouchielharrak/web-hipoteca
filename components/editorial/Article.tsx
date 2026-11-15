import type { ReactNode } from "react";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import { SITE_URL, jsonLd } from "@/lib/site";
import AdsenseScripts from "@/components/AdsenseScripts";

type Miga = { name: string; path: string };

export default function Article({ title, intro, path, children, hero, category = "Aprende antes de comprar", crumb, parents = [], schema = [], ads = false }: {
  title: string;
  intro: string;
  path: string;
  children: ReactNode;
  hero?: ReactNode;
  category?: string;
  /** Nombre corto para la ruta de navegación (por defecto, el título). */
  crumb?: string;
  /** Niveles intermedios entre Inicio y esta página, p. ej. Guías. */
  parents?: Miga[];
  /** Entidades JSON-LD adicionales de la página. */
  schema?: Record<string, unknown>[];
  /** Permite anuncios de AdSense: solo en páginas de contenido, nunca en formularios ni páginas legales. */
  ads?: boolean;
}) {
  const migas: Miga[] = [{ name: "Inicio", path: "/" }, ...parents, { name: crumb ?? title, path }];
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: migas.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.name, item: SITE_URL + (m.path === "/" ? "" : m.path) })),
  };
  return <>
    <Nav />
    <main id="contenido" className={`editorial-main${hero ? " editorial-main-guide" : ""}`}>
      <nav className="breadcrumbs" aria-label="Ruta de navegación">
        {migas.slice(0, -1).map((m) => <span key={m.path}><a href={m.path}>{m.name}</a><span aria-hidden> / </span></span>)}
        <span aria-current="page">{migas[migas.length - 1].name}</span>
      </nav>
      <header className={`editorial-head${hero ? " editorial-head-illustrated" : ""}`}>
        {hero ? <><div className="editorial-heading"><p className="editorial-kicker">{category}</p><h1>{title}</h1><p className="editorial-intro">{intro}</p></div><div className="editorial-illustration">{hero}</div></> : <><p className="editorial-kicker">{category}</p><h1>{title}</h1><p>{intro}</p></>}
      </header>
      <article className="editorial-body">{children}</article>
    </main>
    <Footer />
    {ads && <AdsenseScripts />}
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd({ "@context": "https://schema.org", "@graph": [breadcrumb, ...schema] })} />
  </>;
}
