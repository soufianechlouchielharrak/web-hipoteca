// Datos de la profesional que atiende las solicitudes.
// Completar cuando estén confirmados. Cada campo vacío se oculta en la web.
export const CONTACTO = {
  nombre: "", // Nombre de la broker
  titulo: "", // Por ejemplo: "Broker hipotecaria titulada"
  registro: "", // Número de inscripción como intermediaria, si aplica
  foto: "", // Ruta en /public, por ejemplo /brand/broker.jpg
  tiempoRespuesta: "", // Solo si es cierto, por ejemplo "en menos de 24 horas laborables"
  telefono: "643 51 07 44",
  email: "", // El correo que recibe las solicitudes está solo en el servidor (app/api/lead/route.ts)
  privacidad: "/privacidad",
};
