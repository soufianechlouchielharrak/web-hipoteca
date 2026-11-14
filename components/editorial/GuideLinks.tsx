import { CATEGORIAS, guiasDe } from "@/lib/guias-todas";

/** Índice de guías agrupado por categorías. */
export default function GuideLinks() {
  return <div className="guias-indice">{CATEGORIAS.map((c) => {
    const guias = guiasDe(c.id);
    if (guias.length === 0) return null;
    return <section key={c.id} className="guias-cat" aria-labelledby={`cat-${c.id}`}>
      <h2 id={`cat-${c.id}`}>{c.titulo}</h2>
      <p className="guias-cat-desc">{c.descripcion}</p>
      <div className="guide-links">{guias.map((g) => <a className="guide-link" href={`/guias/${g.slug}`} key={g.slug}>{g.larga && <i className="guide-link-tag">Guía completa</i>}<h3>{g.short}</h3><p>{g.description}</p><span>Leer la guía →</span></a>)}</div>
    </section>;
  })}</div>;
}
