import { AMPLIACIONES_1 } from "./profundizacion-1";
import { AMPLIACIONES_2 } from "./profundizacion-2";
import { AMPLIACIONES_3 } from "./profundizacion-3";
import { AMPLIACIONES_4 } from "./profundizacion-4";
import { AMPLIACIONES_5 } from "./profundizacion-5";
import type { Ampliaciones } from "./profundizacion-tipos";

/** Artículos ampliados a fondo (23-nov-2026): casos calculados, errores frecuentes y preguntas adicionales. */
export const FECHA_PROFUNDIZACION = "2026-11-23";
export const AMPLIACIONES: Ampliaciones = { ...AMPLIACIONES_1, ...AMPLIACIONES_2, ...AMPLIACIONES_3, ...AMPLIACIONES_4, ...AMPLIACIONES_5 };
