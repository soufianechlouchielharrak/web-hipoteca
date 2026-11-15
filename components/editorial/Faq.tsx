const questions = [
  ["¿La simulación significa que me concederán la hipoteca?", "No. Es una estimación a partir de los datos que introduces y de las hipótesis del simulador. La entidad evalúa tu solvencia, la documentación y la vivienda antes de decidir."],
  ["¿Necesito registrarme o conectar mi banco?", "No. Puedes ajustar los campos directamente. Si usas el asistente, el texto y los datos necesarios se procesan para responder a tu consulta; evita incluir nombres, documentos o datos bancarios."],
  ["¿Los tipos de interés son ofertas actuales?", "No. Son hipótesis editables. Puedes introducir el TIN de una propuesta concreta. Los escenarios variables no predicen el euríbor futuro."],
  ["¿Por qué cambian los gastos según la provincia?", "Los impuestos varían por territorio y clase de compra. La herramienta aplica las tarifas estándar y sus tramos al precio, sin comprobar beneficios personales ni un valor fiscal superior. Puedes revisar esos supuestos en la herramienta de impuestos y en la administración competente."],
  ["¿Qué hago si no puedo dictar?", "Permite el acceso al micrófono y comprueba que usas una conexión segura. La disponibilidad del dictado depende del navegador y de su servicio de voz. También puedes usar el micrófono del teclado del móvil o escribir."],
];
export default function Faq() { return <section className="home-faq" id="dudas" aria-labelledby="faq-title"><h2 id="faq-title">Antes de dar el siguiente paso</h2>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>; }
