// Validación y formato de la solicitud de simulación gratuita. Lo usan el servidor (app/api/lead) y, como vía de
// respaldo, el navegador: FormSubmit rechaza (403) las peticiones que salen de los servidores de Vercel, pero
// admite las que hacen los navegadores de las personas que rellenan el formulario.

const HORARIO: Record<string, string> = { cualquiera: "Cualquier momento", manana: "Por la mañana", tarde: "Por la tarde" };
const VIVIENDA: Record<string, string> = { usada: "Segunda mano", nueva: "Obra nueva", "sin-decidir": "Todavía no lo sabe" };
const CONTRATO: Record<string, string> = { indefinido: "Indefinido", funcionario: "Funcionario", temporal: "Temporal", autonomo: "Autónomo" };
const USO: Record<string, string> = { habitual: "Vivienda habitual", segunda: "Segunda vivienda o inversión" };
const PRIMERA: Record<string, string> = { si: "Sí", no: "No, ya tiene vivienda" };

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "");
const importe = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 1e9 ? Math.round(v) : null);
const eur = (n: number | null) => (n === null ? "No indicado" : `${n.toLocaleString("es-ES")} €`);
const opcion = (m: Record<string, string>, v: unknown) => (typeof v === "string" && m[v] ? m[v] : "No indicado");

export type ResultadoLead = { error: string } | { error?: undefined; datos: Record<string, string>; email: string };

/** Valida el cuerpo de la solicitud y lo convierte en los campos que se envían por correo. */
export function construirLead(b: Record<string, unknown>): ResultadoLead {
  const nombre = texto(b.nombre, 80);
  const telefono = texto(b.telefono, 24);
  const email = texto(b.email, 120);
  const provincia = texto(b.provincia, 60);
  const ciudad = texto(b.ciudad, 80);
  const otros = texto(b.otrosDetalles, 500);

  if (b.consentimiento !== true) return { error: "Tienes que aceptar el tratamiento de tus datos para poder enviar la solicitud." };
  if (nombre.length < 2) return { error: "Indica tu nombre." };
  if (telefono.replace(/\D/g, "").length < 9) return { error: "Indica un teléfono válido." };
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "El email no es válido." };
  if (!provincia || !ciudad) return { error: "Indica la provincia y la ciudad." };

  const datos: Record<string, string> = {
    _subject: `Nueva solicitud de simulación gratuita · ${nombre} (${ciudad})`,
    _template: "table",
    _captcha: "false",
    Nombre: nombre,
    "Teléfono": telefono,
    "Mejor momento para llamar": opcion(HORARIO, b.horario),
    Provincia: provincia,
    "Ciudad o municipio": ciudad,
    "Precio de la vivienda": eur(importe(b.precioVivienda)),
    "Vivienda": opcion(VIVIENDA, b.viviendaNueva),
    "Ingresos netos mensuales": eur(importe(b.ingresosNetosMensuales)),
    "Ahorros disponibles": eur(importe(b.ahorros)),
    "Situación laboral": opcion(CONTRATO, b.situacionLaboral),
    "¿Primera vivienda?": opcion(PRIMERA, b.primeraVivienda),
    "Destino": opcion(USO, b.uso),
    "Otros detalles": otros || "Ninguno",
    "Consentimiento": "Aceptado en el formulario",
  };
  // Contexto anónimo de la visita (solo si la persona envía el formulario): qué contenido la trajo hasta aquí.
  const c = (typeof b.contenidoPrevio === "object" && b.contenidoPrevio ? b.contenidoPrevio : {}) as Record<string, unknown>;
  const en = (typeof b.entrada === "object" && b.entrada ? b.entrada : {}) as Record<string, unknown>;
  const pagina = texto(b.paginaFormulario, 120);
  const guia = texto(c.titulo, 140) ? `${texto(c.titulo, 140)} (${texto(c.ruta, 120)})` : "Ninguna";
  const origen = texto(en.ref, 80) ? `${texto(en.ref, 80)} · primera página: ${texto(en.ruta, 120) || "/"}` : "No disponible";
  datos["Página del formulario"] = pagina || "No disponible";
  datos["Última guía o herramienta que leyó"] = guia;
  datos["Cómo llegó a la web"] = origen;
  if (email) datos.email = email; // FormSubmit lo usa como dirección de respuesta
  return { datos, email };
}

/**
 * Vía de respaldo desde el navegador. Se usa solo cuando el servidor no ha podido enviar la solicitud
 * (FormSubmit bloquea a los servidores de Vercel pero no a los navegadores). Devuelve true si FormSubmit la acepta.
 */
export async function enviarDesdeNavegador(cuerpo: Record<string, unknown>, destino: string): Promise<boolean> {
  const lead = construirLead(cuerpo);
  if (lead.error !== undefined) return false;
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(destino)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(lead.datos),
    });
    const r = await res.json().catch(() => null);
    return res.ok && r?.success !== "false" && r?.success !== false;
  } catch {
    return false;
  }
}
