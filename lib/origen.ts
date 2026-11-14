// Contexto anónimo de la visita, guardado solo en la sesión de la pestaña (sessionStorage, no cookies): la última
// página de contenido que se ha leído y de dónde llegó el visitante. No se envía a ningún sitio por sí solo; solo
// acompaña a la solicitud cuando la persona rellena el formulario o pulsa el botón de WhatsApp.
export interface Contenido { ruta: string; titulo: string }
export interface Entrada { ruta: string; ref: string }

const K_CONTENIDO = "thf_contenido";
const K_ENTRADA = "thf_entrada";
const ES_CONTENIDO = /^\/(guias\/|herramientas\/|glosario|como-funciona|metodologia)/;

function leer<T>(clave: string): T | null {
  try { const v = sessionStorage.getItem(clave); return v ? (JSON.parse(v) as T) : null; } catch { return null; }
}

export function registrarPagina(ruta: string, titulo: string) {
  try {
    if (!sessionStorage.getItem(K_ENTRADA)) {
      let ref = "directo";
      if (document.referrer) {
        const h = new URL(document.referrer).hostname.replace(/^www\./, "");
        if (h && h !== location.hostname.replace(/^www\./, "")) ref = h;
      }
      sessionStorage.setItem(K_ENTRADA, JSON.stringify({ ruta, ref } satisfies Entrada));
    }
    if (ES_CONTENIDO.test(ruta)) {
      const limpio = titulo.replace(/\s*\|\s*TuHipotecaF[aá]cil\.es\s*$/i, "").trim();
      sessionStorage.setItem(K_CONTENIDO, JSON.stringify({ ruta, titulo: limpio } satisfies Contenido));
    }
  } catch { /* sin almacenamiento: no pasa nada */ }
}

export function leerOrigen() {
  return { contenido: leer<Contenido>(K_CONTENIDO), entrada: leer<Entrada>(K_ENTRADA) };
}
