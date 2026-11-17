import { ARTICULOS_PRESUPUESTO } from "./presupuesto";
import { ARTICULOS_PERFILES } from "./perfiles";
import { ARTICULOS_OFERTAS } from "./ofertas";
import { ARTICULOS_VIVIENDA } from "./vivienda";
import { ARTICULOS_TRAMITES } from "./tramites";
import { ARTICULOS_IMPUESTOS } from "./impuestos";
import { ARTICULOS_CUOTAS } from "./cuotas";
import { ARTICULOS_DESPUES } from "./despues";
import { ARTICULOS_17_NOVIEMBRE } from "./ampliacion-2026-11-17";

/** Cien artículos originales que amplían el catálogo, sin sustituir las URL anteriores. */
export const ARTICULOS = [...ARTICULOS_PRESUPUESTO, ...ARTICULOS_PERFILES, ...ARTICULOS_OFERTAS, ...ARTICULOS_VIVIENDA, ...ARTICULOS_TRAMITES, ...ARTICULOS_IMPUESTOS, ...ARTICULOS_CUOTAS, ...ARTICULOS_DESPUES, ...ARTICULOS_17_NOVIEMBRE];
export const PUBLICACION_ARTICULOS = "2026-11-17";
export const ARTICULOS_RECIENTES = ARTICULOS.filter(g => g.fecha === PUBLICACION_ARTICULOS);
