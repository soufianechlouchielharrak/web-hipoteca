"use client";
import { type FormEvent, useEffect, useRef, useState } from "react";
import type { Datos } from "@/lib/hipoteca/calculo";
import { eur } from "@/lib/hipoteca/calculo";
import { PROVINCIAS } from "@/lib/hipoteca/datos";
import { CONTACTO, PRIMER_NOMBRE } from "@/lib/contacto";
import { leerOrigen } from "@/lib/origen";
import WhatsAppLink from "@/components/WhatsAppLink";
import { enviarDesdeNavegador } from "@/lib/lead";
import { RESPONSABLE } from "@/lib/site";

const PASOS = [
  "Rellenas tu solicitud en menos de dos minutos.",
  "Un broker hipotecario titulado estudia tu caso con tu situación real.",
  "Te dice si la hipoteca es viable o no, sin coste.",
];

const VENTAJAS = [
  "Revisión de tu caso con tus datos y documentos reales, no solo con la estimación.",
  "Explicación de las condiciones y los gastos antes de que aportes nada.",
  "Búsqueda de vivienda en cualquier provincia de España a través de una inmobiliaria colaboradora.",
];

const CONTRATOS = [
  { valor: "indefinido", texto: "Indefinido" },
  { valor: "funcionario", texto: "Funcionario" },
  { valor: "temporal", texto: "Temporal" },
  { valor: "autonomo", texto: "Autónomo" },
];

// Convierte un campo numérico del formulario; vacío significa "no lo sé".
function numero(v: FormDataEntryValue | null): number | null {
  const n = Number(String(v ?? "").replace(",", "."));
  return String(v ?? "").trim() === "" || Number.isNaN(n) ? null : n;
}

// Sin datos de calculadora (página de simulación), los campos empiezan vacíos.
export function Contacto({ datos, precio }: { datos?: Datos; precio?: number }) {
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState("");
  const tieneDatos = datos !== undefined && precio !== undefined;
  const formulario = useRef<HTMLFormElement>(null);
  const editados = useRef(new Set<string>());
  useEffect(() => {
    if (!datos || precio === undefined || !formulario.current) return;
    const valores = { provincia: datos.provincia, precioVivienda: precio, vivienda: datos.vivienda, ingresos: datos.ingresos, ahorros: datos.ahorros, contrato: datos.contrato, uso: datos.uso };
    for (const [name, value] of Object.entries(valores)) {
      const campo = formulario.current.elements.namedItem(name);
      if (!editados.current.has(name) && (campo instanceof HTMLInputElement || campo instanceof HTMLSelectElement)) campo.value = String(value);
    }
  }, [datos, precio]);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setEnviando(true);
    setError("");
    try {
      const cuerpo = {
        nombre: String(f.get("nombre") ?? "").trim(),
        telefono: String(f.get("telefono") ?? "").trim(),
        email: String(f.get("email") ?? "").trim() || null,
        horario: f.get("horario"),
        provincia: f.get("provincia"),
        ciudad: String(f.get("ciudad") ?? "").trim(),
        precioVivienda: numero(f.get("precioVivienda")),
        viviendaNueva: f.get("vivienda"),
        ingresosNetosMensuales: numero(f.get("ingresos")),
        ahorros: numero(f.get("ahorros")),
        situacionLaboral: f.get("contrato") || null,
        primeraVivienda: f.get("primera") || null,
        uso: f.get("uso"),
        otrosDetalles: String(f.get("otros") ?? "").trim() || null,
        consentimiento: f.get("consentimiento") === "on",
        // Contexto anónimo: qué página tenía delante y qué contenido leyó antes (solo se envía con la solicitud).
        paginaFormulario: window.location.pathname,
        contenidoPrevio: leerOrigen().contenido,
        entrada: leerOrigen().entrada,
      };
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cuerpo),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => null);
        // Si el servidor no ha podido enviarla (error 5xx), se reintenta desde el navegador antes de dar el error.
        if (res.status >= 500 && (await enviarDesdeNavegador(cuerpo, RESPONSABLE.email))) {
          setEnviado(true);
          return;
        }
        throw new Error(d?.error ?? "No hemos podido enviar tu solicitud. Inténtalo más tarde.");
      }
      setEnviado(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "No hemos podido enviar tu solicitud.");
    } finally {
      setEnviando(false);
    }
  }

  // Con nombre y foto, la broker ya aparece en la cabecera del formulario; la ficha inferior solo cubre datos parciales.
  const brokerEnCabecera = Boolean(CONTACTO.nombre && CONTACTO.foto);
  const hayBroker = !brokerEnCabecera && (CONTACTO.nombre || CONTACTO.titulo || CONTACTO.foto || CONTACTO.registro);

  return (
    <>
      {tieneDatos && (
        <section className="hc-card hc-next-step" aria-labelledby="hc-paso-t">
          <h3 className="hc-h3" id="hc-paso-t">Tu siguiente paso</h3>
          <p>Guarda tu presupuesto como referencia y revisa los gastos antes de empezar a visitar viviendas.</p>
          <a href="/guias/gastos-comprar-vivienda" className="hc-link">Preparar la compra →</a>
        </section>
      )}

      <section className="hc-card hc-lead" id="hc-contacto" aria-labelledby="hc-lead-t">
        <div className="hc-lead-oferta">
          <span className="hc-lead-badge">100 % gratuito</span>
          <div className="hc-lead-quien">
            {CONTACTO.nombre && CONTACTO.foto && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={CONTACTO.foto} alt={`${CONTACTO.nombre}, ${CONTACTO.titulo || "broker hipotecaria"}`} width={64} height={64} />
            )}
            <div>
              <h3 className="hc-h3" id="hc-lead-t">
                {CONTACTO.nombre ? `¿Es viable tu hipoteca? ${PRIMER_NOMBRE} te llama y lo confirma` : "¿Es viable tu hipoteca? Un broker te llama y lo confirma"}
              </h3>
              {CONTACTO.nombre && <p>{[CONTACTO.nombre, CONTACTO.titulo, CONTACTO.registro && `Registro ${CONTACTO.registro}`].filter(Boolean).join(" · ")}</p>}
            </div>
          </div>
        </div>

        {enviado ? (
          <div className="hc-lead-ok" role="status">
            <p>Gracias. Hemos recibido tu solicitud y te contactaremos lo antes posible.</p>
            {CONTACTO.whatsapp && <p>Si te viene mejor, también puedes escribirnos por <WhatsAppLink className="wa-link">WhatsApp</WhatsAppLink>.</p>}
          </div>
        ) : (
          <form ref={formulario} className="hc-lead-form" onChange={e => { const campo = e.target; if (campo instanceof HTMLInputElement || campo instanceof HTMLSelectElement) editados.current.add(campo.name); }} onSubmit={enviar} onInvalidCapture={(e) => {
            // Un campo opcional puede conservar un valor inválido aunque su apartado esté cerrado.
            const apartado = (e.target as HTMLElement).closest("details");
            if (apartado) apartado.open = true;
          }}>
            <p className="hc-lead-instruccion">Déjanos estos cuatro datos para que podamos llamarte. El resto es opcional.</p>
            <div className="hc-grid-2">
              <div className="hc-field">
                <label className="hc-label" htmlFor="hc-lead-nombre">Nombre</label>
                <div className="hc-input">
                  <input id="hc-lead-nombre" name="nombre" type="text" autoComplete="name" required />
                </div>
              </div>
              <div className="hc-field">
                <label className="hc-label" htmlFor="hc-lead-telefono">Teléfono</label>
                <div className="hc-input">
                  <input id="hc-lead-telefono" name="telefono" type="tel" autoComplete="tel" required />
                </div>
              </div>
            </div>

            <div className="hc-grid-2">
              <div className="hc-field">
                <label className="hc-label" htmlFor="hc-lead-provincia">Provincia</label>
                <div className="hc-select">
                  <select id="hc-lead-provincia" name="provincia" defaultValue={datos?.provincia ?? ""} required>
                    <option value="" disabled>Elige una provincia</option>
                    {PROVINCIAS.map((p) => <option key={p.nombre} value={p.nombre}>{p.nombre}</option>)}
                  </select>
                </div>
              </div>
              <div className="hc-field">
                <label className="hc-label" htmlFor="hc-lead-ciudad">Ciudad o municipio</label>
                <div className="hc-input">
                  <input id="hc-lead-ciudad" name="ciudad" type="text" autoComplete="address-level2" required />
                </div>
              </div>
            </div>

            <details className="hc-lead-mas hc-lead-economicos" open={tieneDatos}>
              <summary>{tieneDatos ? "Revisar los datos de mi simulación" : "Añadir datos de mi compra (opcional)"}</summary>
              <p className="hc-help hc-lead-datos-ayuda">{tieneDatos ? "Hemos incluido los datos de tu calculadora. Puedes revisarlos o cambiarlos antes de enviar." : "Si ya conoces tu presupuesto, estos datos ayudan a preparar la llamada. También puedes contárnoslos después."}</p>
              <div className="hc-grid-2">
                <div className="hc-field">
                  <label className="hc-label" htmlFor="hc-lead-precio">Precio de la vivienda que quieres comprar (€) <span className="hc-help">(opcional)</span></label>
                  <div className="hc-input">
                    <input id="hc-lead-precio" name="precioVivienda" type="number" inputMode="numeric" min="0" step="any" defaultValue={precio ?? ""} />
                  </div>
                </div>
                <div className="hc-field">
                  <label className="hc-label" htmlFor="hc-lead-vivienda">Vivienda nueva o de segunda mano</label>
                  <div className="hc-select">
                    <select id="hc-lead-vivienda" name="vivienda" defaultValue={datos?.vivienda ?? "usada"}>
                      <option value="usada">De segunda mano</option>
                      <option value="nueva">Obra nueva</option>
                      <option value="sin-decidir">Todavía no lo sé</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="hc-grid-2">
                <div className="hc-field">
                  <label className="hc-label" htmlFor="hc-lead-ingresos">Ingresos netos mensuales del hogar (€) <span className="hc-help">(opcional)</span></label>
                  <div className="hc-input">
                    <input id="hc-lead-ingresos" name="ingresos" type="number" inputMode="numeric" min="0" step="any" defaultValue={datos?.ingresos ?? ""} />
                  </div>
                </div>
                <div className="hc-field">
                  <label className="hc-label" htmlFor="hc-lead-ahorros">Ahorros disponibles para la compra (€) <span className="hc-help">(opcional)</span></label>
                  <div className="hc-input">
                    <input id="hc-lead-ahorros" name="ahorros" type="number" inputMode="numeric" min="0" step="any" defaultValue={datos?.ahorros ?? ""} />
                  </div>
                </div>
              </div>

              <div className="hc-grid-2">
                <div className="hc-field">
                  <label className="hc-label" htmlFor="hc-lead-contrato">Situación laboral <span className="hc-help">(opcional)</span></label>
                  <div className="hc-select">
                    <select id="hc-lead-contrato" name="contrato" defaultValue={datos?.contrato ?? ""}>
                      <option value="">Sin indicar</option>
                      {CONTRATOS.map((c) => <option key={c.valor} value={c.valor}>{c.texto}</option>)}
                    </select>
                  </div>
                </div>
                <div className="hc-field">
                  <label className="hc-label" htmlFor="hc-lead-primera">¿Es tu primera vivienda? <span className="hc-help">(opcional)</span></label>
                  <div className="hc-select">
                    <select id="hc-lead-primera" name="primera" defaultValue="">
                      <option value="">Sin indicar</option>
                      <option value="si">Sí</option>
                      <option value="no">No, ya tengo vivienda</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="hc-field">
                <label className="hc-label" htmlFor="hc-lead-uso">Destino de la vivienda</label>
                <div className="hc-select">
                  <select id="hc-lead-uso" name="uso" defaultValue={datos?.uso === "segunda" ? "segunda" : "habitual"}>
                    <option value="habitual">Vivienda habitual</option>
                    <option value="segunda">Segunda vivienda o inversión</option>
                  </select>
                </div>
              </div>
            </details>

            <details className="hc-lead-mas">
              <summary>Email, horario y otros detalles (opcional)</summary>
              <div className="hc-grid-2">
                <div className="hc-field">
                  <label className="hc-label" htmlFor="hc-lead-email">Email</label>
                  <div className="hc-input">
                    <input id="hc-lead-email" name="email" type="email" autoComplete="email" />
                  </div>
                </div>
                <div className="hc-field">
                  <label className="hc-label" htmlFor="hc-lead-horario">Mejor momento para llamarte</label>
                  <div className="hc-select">
                    <select id="hc-lead-horario" name="horario" defaultValue="cualquiera">
                      <option value="cualquiera">Cualquier momento</option>
                      <option value="manana">Por la mañana</option>
                      <option value="tarde">Por la tarde</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="hc-field">
                <label className="hc-label" htmlFor="hc-lead-otros">Algo más que debamos saber</label>
                <textarea id="hc-lead-otros" name="otros" rows={3} maxLength={500} placeholder="Por ejemplo: plazo que te gustaría, si tienes otros préstamos o si buscas una zona concreta." />
              </div>
            </details>

            <p className="hc-help hc-lead-envio">
              Usamos tus datos para atender tu solicitud. Incluimos también la última guía que has leído y el origen de la visita para saber qué contenidos te han ayudado.
            </p>

            <label className="hc-consent">
              <input type="checkbox" name="consentimiento" required />
              <span>
                Acepto que mis datos, incluidos los datos económicos que indique, se traten para que una profesional de hipotecas se ponga en contacto conmigo sobre mi caso. Puedo ejercer mis derechos en la{" "}
                <a href={CONTACTO.privacidad}>política de privacidad</a>.
              </span>
            </label>

            {error && <p className="hc-lead-error" role="alert">{error}{CONTACTO.telefono && <> Puedes llamar al <a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, "")}`}>{CONTACTO.telefono}</a>.</>}</p>}

            <button type="submit" className="hc-btn hc-btn-ai hc-btn-block" disabled={enviando}>
              {enviando ? "Enviando…" : "Quiero que me hagan la simulación gratis"}
            </button>
          </form>
        )}

        {CONTACTO.telefono && (
          <p className="hc-lead-tel">
            ¿Prefieres llamar?{" "}
            <a href={`tel:+34${CONTACTO.telefono.replace(/\s/g, "")}`}>{CONTACTO.telefono}</a>
            {CONTACTO.nombre && <> · {CONTACTO.nombre}</>}
            {CONTACTO.whatsapp && <> · <WhatsAppLink className="wa-link">Escríbele por WhatsApp</WhatsAppLink></>}
          </p>
        )}

        <div className="hc-lead-info">
          <p className="hc-lead-intro">Un broker hipotecario titulado te llama para decirte si la hipoteca es viable o no, con tus datos reales.</p>
          <h4 className="hc-lead-subt">Cómo funciona</h4>
          <ol className="hc-steps" aria-label="Cómo funciona">
            {PASOS.map((paso, i) => (
              <li key={paso}><span aria-hidden>{i + 1}</span>{paso}</li>
            ))}
          </ol>

          {hayBroker && (
            <div className="hc-broker">
              {CONTACTO.foto && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={CONTACTO.foto} alt={CONTACTO.nombre ? `Foto de ${CONTACTO.nombre}` : "Foto del broker"} width={64} height={64} loading="lazy" />
              )}
              <div>
                {CONTACTO.nombre && <b>{CONTACTO.nombre}</b>}
                {CONTACTO.titulo && <span>{CONTACTO.titulo}</span>}
                {CONTACTO.registro && <small>Registro: {CONTACTO.registro}</small>}
              </div>
            </div>
          )}

          {CONTACTO.tiempoRespuesta && <p className="hc-lead-tiempo">Te responderemos {CONTACTO.tiempoRespuesta}.</p>}

          <ul className="hc-lead-list">
            {VENTAJAS.map((v) => <li key={v}>{v}</li>)}
          </ul>

          <p className="hc-help">La simulación es orientativa: la decisión final la toma la entidad financiera según tu caso.</p>
        </div>
      </section>
    </>
  );
}
