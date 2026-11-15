import { RECORRIDOS } from "@/lib/recorridos";

export default function RecorridosCompra({ compacto = false }: { compacto?: boolean }) {
  return <section className={`recorridos-compra${compacto ? " recorridos-inicio" : ""}`} aria-labelledby={compacto ? "recorridos-inicio" : "recorridos-guias"}>
    <h2 id={compacto ? "recorridos-inicio" : "recorridos-guias"}>¿En qué punto estás?</h2>
    <p>Elige tu situación y sigue los pasos con las cuentas y los documentos a mano.</p>
    <div className="recorridos-tarjetas">{RECORRIDOS.map((r, i) => <article className="recorrido-compra" id={compacto ? undefined : `ruta-${r.id}`} key={r.id}>
      <span className="recorrido-numero" aria-hidden="true">0{i + 1}</span><h3>{r.titulo}</h3><p>{r.descripcion}</p>
      {compacto ? <a href={`/guias#ruta-${r.id}`}>Ver mis siguientes pasos →</a> : <ol>{r.pasos.map(paso => <li key={paso.href}><a href={paso.href}>{paso.texto}</a><small>{paso.ayuda}</small></li>)}</ol>}
    </article>)}</div>
  </section>;
}
