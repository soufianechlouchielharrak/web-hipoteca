import type { ReactNode } from "react";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";
import { SITE_URL } from "@/lib/site";

export default function Article({ title, intro, path, children, category = "Aprende antes de comprar" }: { title: string; intro: string; path: string; children: ReactNode; category?: string }) {
  const schema = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: title, item: SITE_URL + path },
  ] };
  return <>
    <Nav />
    <main id="contenido" className="editorial-main">
      <nav className="breadcrumbs" aria-label="Ruta de navegación"><a href="/">Inicio</a><span aria-hidden> / </span><span>{title}</span></nav>
      <header className="editorial-head"><p className="editorial-kicker">{category}</p><h1>{title}</h1><p>{intro}</p></header>
      <article className="editorial-body">{children}</article>
    </main>
    <Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
  </>;
}
