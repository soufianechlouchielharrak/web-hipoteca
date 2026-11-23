// Datos de la profesional que atiende las solicitudes.
// Cada campo vacío se oculta en la web.
export const CONTACTO = {
  nombre: "Maribel Molero", // Nombre del broker
  titulo: "Broker hipotecaria", // Cargo tal y como se muestra en la web. «Licenciada» se retiró el 23-nov-2026: no hay registro ni licencia verificados. Restituir solo con el número de inscripción.
  // Poner a true SOLO si Maribel revisa de verdad las guías antes de publicarlas: añade «revisado por» a cada una.
  revisaContenidos: false,
  registro: "", // Número de inscripción como intermediaria, si aplica. PENDIENTE: pedírselo a Maribel
  foto: "/brand/maribel-molero-avatar.webp", // Avatar cuadrado (cabeza y hombros) para formularios y chips
  retrato: "/brand/maribel-molero.webp", // Busto con fondo transparente (800 × 919) para las tarjetas grandes
  tiempoRespuesta: "", // Solo si es cierto, por ejemplo "en menos de 24 horas laborables"
  telefono: "643 51 07 44",
  // Número de WhatsApp en formato internacional sin «+». Dejar vacío para ocultar el botón.
  // CONFIRMAR que el 643 51 07 44 tiene WhatsApp activo antes de dejarlo publicado.
  whatsapp: "34643510744",
  email: "", // El correo que recibe las solicitudes está solo en el servidor (app/api/lead/route.ts)
  privacidad: "/privacidad",
};

/** Primer nombre, para frases como «¿Quieres que Maribel estudie tu caso?». */
export const PRIMER_NOMBRE = CONTACTO.nombre.split(" ")[0];

/** Enlace de WhatsApp con un mensaje inicial; null si no hay número configurado. */
export function whatsappUrl(mensaje = `Hola ${PRIMER_NOMBRE}, he visto TuHipotecaFácil.es y me gustaría que estudiaras mi caso de hipoteca.`) {
  return CONTACTO.whatsapp ? `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje)}` : null;
}
