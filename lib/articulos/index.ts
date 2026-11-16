import { ARTICULOS_PRESUPUESTO } from "./presupuesto";
import { ARTICULOS_PERFILES } from "./perfiles";
import { ARTICULOS_OFERTAS } from "./ofertas";
import { ARTICULOS_VIVIENDA } from "./vivienda";
import { ARTICULOS_TRAMITES } from "./tramites";
import { ARTICULOS_IMPUESTOS } from "./impuestos";
import { ARTICULOS_CUOTAS } from "./cuotas";
import { ARTICULOS_DESPUES } from "./despues";

/** Ochenta artículos originales que amplían el catálogo, sin sustituir las URL anteriores. */
export const ARTICULOS = [...ARTICULOS_PRESUPUESTO, ...ARTICULOS_PERFILES, ...ARTICULOS_OFERTAS, ...ARTICULOS_VIVIENDA, ...ARTICULOS_TRAMITES, ...ARTICULOS_IMPUESTOS, ...ARTICULOS_CUOTAS, ...ARTICULOS_DESPUES];
export const PUBLICACION_ARTICULOS = "2026-11-16";
