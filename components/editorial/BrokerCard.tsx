import { CONTACTO, PRIMER_NOMBRE, whatsappUrl } from "@/lib/contacto";

const telHref = `tel:+34${CONTACTO.telefono.replace(/\s/g, "")}`;

const PUNTOS = [
  "Estudia tu situación con tus datos reales, no solo con la estimación de la calculadora.",
  "Te explica las condiciones y los gastos antes de que aportes ningún documento.",
  "Si aún no tienes vivienda, la búsqueda se hace en cualquier provincia a través de una inmobiliaria colaboradora.",
];

/**
 * Cierre de guías y herramientas: invita a pedir la simulación gratuita y pone cara a quien la atiende.
 * Sin nombre en lib/contacto.ts vuelve al texto genérico.
 */
export function BrokerAside() {
  const { nombre, titulo, foto } = CONTACTO;
  return (
    <aside className="editorial-broker" aria-label="Estudio gratuito con un broker">
      <p className="editorial-broker-kicker">100 % gratuito</p>
      {nombre && (
        <div className="editorial-broker-persona">
          {foto && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={foto} alt={`${nombre}, ${titulo || "broker hipotecaria"}`} width={56} height={56} loading="lazy" />
          )}
          <div>
            <b>{nombre}</b>
            {titulo && <span>{titulo}</span>}
          </div>
        </div>
      )}
      <h2>{nombre ? `¿Quieres que ${PRIMER_NOMBRE} estudie tu caso?` : "¿Quieres que un broker estudie tu caso?"}</h2>
      <p>
        {nombre
          ? `${nombre} revisa tu situación real y te dice si la hipoteca es viable o no, sin coste.`
          : "Un broker hipotecario titulado revisa tu situación real y te dice si la hipoteca es viable o no, sin coste."}
      </p>
      <a className="editorial-cta" href="/simulacion-gratuita">Pedir mi simulación gratis</a>
      {whatsappUrl() && <a className="editorial-broker-wa" href={whatsappUrl()!} target="_blank" rel="noopener">o escríbele por WhatsApp</a>}
    </aside>
  );
}

/**
 * Tarjeta de presentación de la broker (foto grande, cargo y qué hace). Se usa en la portada, en la simulación
 * gratuita, en «Sobre nosotros» y en «Contacto». No afirma experiencia, cifras ni plazos que no estén confirmados.
 */
export function BrokerPerfil({ cta = { href: "/simulacion-gratuita", texto: "Pedir mi simulación gratis" }, compacta = false, centrada = false, id }: {
  cta?: { href: string; texto: string } | null;
  /** Sin la lista de puntos, para páginas donde ya se explica el servicio. */
  compacta?: boolean;
  /** Foto arriba y texto centrado, para páginas con la composición centrada. */
  centrada?: boolean;
  id?: string;
}) {
  const { nombre, titulo, retrato, registro, telefono } = CONTACTO;
  if (!nombre) return null;
  return (
    <section className={`broker-card${compacta ? " is-compact" : ""}${centrada ? " is-centered" : ""}`} id={id} aria-labelledby={`${id ?? "broker"}-nombre`}>
      {retrato && (
        <div className="broker-card-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={retrato} alt={`${nombre}, ${titulo || "broker hipotecaria"}`} width={800} height={919} loading="lazy" />
        </div>
      )}
      <div className="broker-card-body">
        <p className="broker-card-kicker">Tu broker</p>
        <h2 id={`${id ?? "broker"}-nombre`}>{nombre}</h2>
        {titulo && <p className="broker-card-title">{titulo}{registro ? ` · Registro ${registro}` : ""}</p>}
        <p className="broker-card-lead">
          Si quieres pasar de la estimación a un estudio real, {PRIMER_NOMBRE} revisa tu caso y te dice, sin coste, si tu hipoteca es viable antes de que pierdas tiempo en visitas.
        </p>
        {!compacta && <ul className="broker-card-list">{PUNTOS.map((p) => <li key={p}>{p}</li>)}</ul>}
        {(cta || telefono) && (
          <div className="broker-card-actions">
            {cta && <a className="editorial-cta" href={cta.href}>{cta.texto}</a>}
            {telefono && <a className="broker-card-tel" href={telHref}>o llama al {telefono}</a>}
            {whatsappUrl() && <a className="broker-card-tel wa-link" href={whatsappUrl()!} target="_blank" rel="noopener">o escríbele por WhatsApp</a>}
          </div>
        )}
        <p className="broker-card-note">La simulación es orientativa: la decisión final la toma la entidad financiera según tu caso.</p>
      </div>
    </section>
  );
}

/** Datos estructurados de la persona, para «Sobre nosotros». Solo incluye lo que la web ya muestra. */
export function brokerPersonaLd(siteUrl: string) {
  const { nombre, titulo, retrato } = CONTACTO;
  if (!nombre) return null;
  return {
    "@type": "Person",
    "@id": `${siteUrl}/sobre-nosotros#broker`,
    name: nombre,
    ...(titulo ? { jobTitle: titulo } : {}),
    ...(retrato ? { image: `${siteUrl}${retrato}` } : {}),
    url: `${siteUrl}/sobre-nosotros`,
  };
}
