// Recibe la solicitud de simulación gratuita y la reenvía por correo al destinatario (solo servidor).
// El envío usa FormSubmit (formsubmit.co): sin registro ni claves. La primera vez hay que activar el
// destino pulsando el enlace que llega al correo. Se puede cambiar con LEAD_EMAIL.
import { SITE_URL } from "@/lib/site";
import { limitar } from "@/lib/hipoteca/ia";

const DESTINO = process.env.LEAD_EMAIL || "dauriainmobiliaria@gmail.com";

const HORARIO: Record<string, string> = { cualquiera: "Cualquier momento", manana: "Por la mañana", tarde: "Por la tarde" };
const VIVIENDA: Record<string, string> = { usada: "Segunda mano", nueva: "Obra nueva", "sin-decidir": "Todavía no lo sabe" };
const CONTRATO: Record<string, string> = { indefinido: "Indefinido", funcionario: "Funcionario", temporal: "Temporal", autonomo: "Autónomo" };
const USO: Record<string, string> = { habitual: "Vivienda habitual", segunda: "Segunda vivienda o inversión" };
const PRIMERA: Record<string, string> = { si: "Sí", no: "No, ya tiene vivienda" };

const texto = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\r\n\t]+/g, " ").trim().slice(0, max) : "");
const importe = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 1e9 ? Math.round(v) : null);
const eur = (n: number | null) => (n === null ? "No indicado" : `${n.toLocaleString("es-ES")} €`);
const opcion = (m: Record<string, string>, v: unknown) => (typeof v === "string" && m[v] ? m[v] : "No indicado");

export async function POST(req: Request) {
  if (!limitar(req, 5, 10 * 60_000)) {
    return Response.json({ error: "Demasiadas solicitudes seguidas. Inténtalo en unos minutos." }, { status: 429 });
  }

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return Response.json({ error: "Petición no válida." }, { status: 400 });
  }

  const nombre = texto(b.nombre, 80);
  const telefono = texto(b.telefono, 24);
  const email = texto(b.email, 120);
  const provincia = texto(b.provincia, 60);
  const ciudad = texto(b.ciudad, 80);
  const otros = texto(b.otrosDetalles, 500);

  if (b.consentimiento !== true) {
    return Response.json({ error: "Tienes que aceptar el tratamiento de tus datos para poder enviar la solicitud." }, { status: 400 });
  }
  if (nombre.length < 2) return Response.json({ error: "Indica tu nombre." }, { status: 400 });
  if (telefono.replace(/\D/g, "").length < 9) return Response.json({ error: "Indica un teléfono válido." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "El email no es válido." }, { status: 400 });
  if (!provincia || !ciudad) return Response.json({ error: "Indica la provincia y la ciudad." }, { status: 400 });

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
  if (email) datos.email = email; // FormSubmit lo usa como dirección de respuesta

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(DESTINO)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Origin: SITE_URL, Referer: `${SITE_URL}/` },
      body: JSON.stringify(datos),
      signal: AbortSignal.timeout(15_000),
    });
    const r = await res.json().catch(() => null);
    if (!res.ok || r?.success === "false" || r?.success === false) {
      console.error("[lead] el servicio de correo rechazó la solicitud", res.status, r?.message);
      return Response.json({ error: "No hemos podido enviar tu solicitud. Inténtalo de nuevo en unos minutos." }, { status: 502 });
    }
  } catch (e) {
    console.error("[lead] fallo al enviar", e instanceof Error ? e.message : e);
    return Response.json({ error: "No hemos podido enviar tu solicitud. Inténtalo de nuevo en unos minutos." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
