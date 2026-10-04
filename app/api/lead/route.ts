// No recibir datos personales hasta tener responsable, destinatario y entrega real configurados.
export async function POST() {
  return Response.json({ error: "El servicio de contacto inmobiliario todavía no está disponible." }, { status: 503 });
}
