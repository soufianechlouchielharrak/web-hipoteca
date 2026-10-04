import { GUIAS } from "@/lib/guias";
export default function GuideLinks() {
  return <div className="guide-links">{GUIAS.map((g) => <a className="guide-link" href={`/guias/${g.slug}`} key={g.slug}><h3>{g.short}</h3><p>{g.description}</p><span>Leer la guía →</span></a>)}</div>;
}
