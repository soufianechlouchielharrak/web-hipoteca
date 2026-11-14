"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { gruposDocumentales, PERFILES_DOCUMENTALES, type PerfilDocumental } from "@/lib/guias-largas/documentacion-lista";

export default function DocumentacionChecklist() {
  const [perfiles, setPerfiles] = useState<PerfilDocumental[]>(["asalariado", "asalariado"]);
  const [dos, setDos] = useState(false);
  const [marcados, setMarcados] = useState<Set<string>>(new Set());
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);
  const grupos = gruposDocumentales(dos ? perfiles : perfiles.slice(0, 1));
  const documentos = grupos.flatMap((g) => g.documentos);
  const listos = documentos.filter((d) => marcados.has(d.id)).length;
  const alternar = (id: string) => setMarcados((prev) => {
    const siguiente = new Set(prev);
    if (siguiente.has(id)) siguiente.delete(id); else siguiente.add(id);
    return siguiente;
  });

  return <>
    <div className="guia-docs" aria-label="Lista de documentación personalizable">
      <p className="guia-docs-titulo">Tu carpeta, paso a paso</p>
      <p>Elige el perfil de cada titular y marca lo que ya tienes. Es una lista orientativa: confirma siempre la petición de tu banco.</p>
      <div className="guia-docs-controles">
        <label><input type="checkbox" checked={dos} onChange={(e) => setDos(e.target.checked)} /> Solicitaré la hipoteca con otro titular</label>
        {(dos ? perfiles : perfiles.slice(0, 1)).map((perfil, i) => <div key={i}>
          <label htmlFor={`docs-perfil-${i}`}>Perfil del titular {i + 1}</label>
          <select id={`docs-perfil-${i}`} value={perfil} onChange={(e) => setPerfiles((prev) => prev.map((p, j) => j === i ? e.target.value as PerfilDocumental : p))}>
            {PERFILES_DOCUMENTALES.map((p) => <option key={p.valor} value={p.valor}>{p.nombre}</option>)}
          </select>
        </div>)}
      </div>
      <p className="guia-docs-progreso" role="status">{listos} de {documentos.length} elementos preparados</p>
      {grupos.map((g) => <fieldset key={g.titulo}><legend>{g.titulo}</legend>
        {g.documentos.map((d) => <label key={d.id} className={marcados.has(d.id) ? "guia-docs-listo" : undefined}>
          <input type="checkbox" checked={marcados.has(d.id)} onChange={() => alternar(d.id)} />
          <span>{d.texto}</span>
        </label>)}
      </fieldset>)}
      <div className="guia-docs-acciones">
        <button type="button" onClick={() => window.print()}>Imprimir mi lista</button>
        <button type="button" disabled={marcados.size === 0} onClick={() => setMarcados(new Set())}>Desmarcar todo</button>
      </div>
      <p className="guia-docs-privacidad">Las marcas duran mientras mantengas esta página abierta. No se guardan ni se envían documentos. Puedes conservar la lista con «Imprimir» → «Guardar como PDF».</p>
    </div>
    {montado && createPortal(<div className="guia-docs-impresion">
      <h1>Mi documentación para pedir una hipoteca</h1>
      <p>TuHipotecaFacil.es · Lista orientativa. Confirma con tu entidad los documentos y periodos de tu caso.</p>
      <p>{listos} de {documentos.length} elementos preparados. Una marca indica preparación, no validación bancaria.</p>
      {grupos.map((g) => <section key={g.titulo}><h2>{g.titulo}</h2><ul>{g.documentos.map((d) => <li key={d.id}>
        {marcados.has(d.id) ? "[✓]" : "[  ]"} {d.texto}
      </li>)}</ul></section>)}
      <p>Guía y fuentes: https://tuhipotecafacil.es/guias/documentacion-pedir-hipoteca</p>
    </div>, document.body)}
  </>;
}
