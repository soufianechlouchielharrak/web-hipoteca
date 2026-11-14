// Recibe la solicitud de simulación gratuita y la reenvía por correo al destinatario (solo servidor).
// Envío por Resend si existe RESEND_API_KEY; si no, por FormSubmit (formsubmit.co), que exige activar el destino
// una vez desde el correo que envía. El destinatario se puede cambiar con LEAD_EMAIL.
import { SITE_URL } from "@/lib/site";
import { limitar } from "@/lib/hipoteca/ia";
import { construirLead } from "@/lib/lead";

const DESTINO = process.env.LEAD_EMAIL || "dauriainmobiliaria@gmail.com";

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Vía recomendada: Resend (RESEND_API_KEY). Con el remitente de pruebas onboarding@resend.dev solo se puede
// escribir al correo con el que se creó la cuenta de Resend; con un dominio verificado, a cualquiera (RESEND_FROM).
type Resultado = { ok: boolean; motivo: string };

async function enviarConResend(asunto: string, campos: [string, string][], respuesta: string): Promise<Resultado> {
  const filas = campos.map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#555"><b>${esc(k)}</b></td><td style="padding:6px 0">${esc(v)}</td></tr>`).join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || "TuHipotecaFácil <onboarding@resend.dev>",
      to: [DESTINO],
      ...(respuesta ? { reply_to: respuesta } : {}),
      subject: asunto,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px"><h2 style="margin:0 0 12px">Nueva solicitud de simulación gratuita</h2><table>${filas}</table></div>`,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    const cuerpo = (await res.text().catch(() => "")).slice(0, 300);
    console.error("[lead] Resend rechazó el envío", res.status, cuerpo);
    return { ok: false, motivo: `resend:${res.status}` };
  }
  return { ok: true, motivo: "resend" };
}

// Vía de respaldo sin claves: FormSubmit (el destino debe activarse una vez desde el correo que envía).
async function enviarConFormSubmit(datos: Record<string, string>): Promise<Resultado> {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(DESTINO)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Origin: SITE_URL, Referer: `${SITE_URL}/` },
    body: JSON.stringify(datos),
    signal: AbortSignal.timeout(15_000),
  });
  const r = await res.json().catch(() => null);
  if (!res.ok || r?.success === "false" || r?.success === false) {
    console.error("[lead] FormSubmit rechazó la solicitud", res.status, r?.message);
    return { ok: false, motivo: `formsubmit:${res.status}:${String(r?.message ?? "sin-respuesta-json").replace(/[^\w .:-]/g, "").slice(0, 80)}` };
  }
  return { ok: true, motivo: "formsubmit" };
}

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

  const lead = construirLead(b);
  if (lead.error !== undefined) return Response.json({ error: lead.error }, { status: 400 });
  const { datos, email } = lead;

  const asunto = String(datos._subject);
  const campos = Object.entries(datos).filter(([k]) => !k.startsWith("_") && k !== "email");
  // Cadena de alternativas: si una vía falla, se prueba la siguiente antes de dar el error al usuario.
  const intentos: string[] = [];
  let enviada = false;
  const vias: (() => Promise<Resultado>)[] = [];
  if (process.env.RESEND_API_KEY) vias.push(() => enviarConResend(asunto, campos, email));
  vias.push(() => enviarConFormSubmit(datos));
  for (const via of vias) {
    try {
      const r = await via();
      intentos.push(r.motivo);
      if (r.ok) { enviada = true; break; }
    } catch (e) {
      intentos.push(`excepcion:${e instanceof Error ? e.name : "desconocida"}`);
      console.error("[lead] fallo al enviar", e instanceof Error ? e.message : e);
    }
  }
  if (!enviada) {
    console.error("[lead] solicitud NO enviada", intentos.join(" | "));
    // El motivo técnico va solo en una cabecera, nunca en el cuerpo que ve el usuario.
    return Response.json({ error: "No hemos podido enviar tu solicitud. Inténtalo de nuevo en unos minutos o llámanos." }, { status: 502, headers: { "x-lead-diag": intentos.join(" | ").slice(0, 240) } });
  }

  return Response.json({ ok: true });
}
