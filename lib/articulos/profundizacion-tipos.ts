import type { Fuente, GuiaLarga } from "../guias-largas/tipos";

/** Contenido adicional que se añade a un artículo existente sin tocar su texto original. */
export interface Ampliacion {
  secciones: GuiaLarga["secciones"];
  faq: GuiaLarga["faq"];
  fuentes?: Fuente[];
}
export type Ampliaciones = Record<string, Ampliacion>;
