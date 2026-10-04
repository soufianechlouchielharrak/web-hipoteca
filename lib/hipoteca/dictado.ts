export type ResultadoVoz = { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> };
export type Reconocedor = {
  lang: string; interimResults: boolean; continuous: boolean;
  onstart: (() => void) | null;
  onresult: ((event: ResultadoVoz) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  start(): void; stop(): void; abort(): void;
};
export function claseDictado() {
  const w = window as unknown as { SpeechRecognition?: new () => Reconocedor; webkitSpeechRecognition?: new () => Reconocedor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}
export function mensajeErrorVoz(error: string) {
  switch (error) {
    case "not-allowed": case "service-not-allowed":
      return "El micrófono está bloqueado. Permite el acceso desde el icono junto a la dirección de la web y vuelve a pulsar Dictar.";
    case "audio-capture": return "No se detecta un micrófono. Comprueba que esté conectado y disponible en los ajustes de tu dispositivo.";
    case "network": return "El servicio de dictado del navegador no responde. Revisa tu conexión y prueba de nuevo. También puedes dictar con el micrófono del teclado de tu móvil.";
    case "no-speech": return "No se ha detectado voz. Pulsa Dictar y habla cerca del micrófono.";
    case "language-not-supported": return "Este navegador no dispone de dictado en español. Puedes usar el micrófono del teclado de tu dispositivo.";
    default: return "No se ha podido iniciar el dictado. Prueba de nuevo o escribe tu situación.";
  }
}
