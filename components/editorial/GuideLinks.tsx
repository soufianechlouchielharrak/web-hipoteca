import { CATEGORIAS, guiasDe } from "@/lib/guias-todas";
import { imagenDe } from "@/lib/guias-imagenes";

/** Índice de guías agrupado por categorías. */
export default function GuideLinks() {
  return <div className="guias-indice">{CATEGORIAS.map((c) => {
    const guias = guiasDe(c.id);
    if (guias.length === 0) return null;
    return <section key={c.id} className="guias-cat" aria-labelledby={`cat-${c.id}`}>
      <h2 id={`cat-${c.id}`}>{c.titulo}</h2>
      <p className="guias-cat-desc">{c.descripcion}</p>
      <div className="guide-links">{guias.map((g) => { const img = imagenDe(g.slug); return <a className="guide-link" href={`/guias/${g.slug}`} key={g.slug}>{img && /* eslint-disable-next-line @next/next/no-img-element */ <img className="guide-link-img" src={img.mini} alt="" width={480} height={300} loading="lazy" decoding="async" />}{g.larga && <i className="guide-link-tag">Guía completa</i>}<h3>{g.short}</h3><p>{g.description}</p><span>Leer la guía →</span></a>; })}</div>
    </section>;
  })}</div>;
}
