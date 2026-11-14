import { GUIAS_COMPLETAS } from "./completas";
import { GUIAS_CUENTA } from "./cuenta";
import { GUIAS_PERFIL } from "./perfil";
import { GUIAS_TRAMITES } from "./tramites";
import type { GuiaLarga } from "./tipos";

/** Guías largas, con figuras y tablas calculadas. Las de "completas" sustituyen a la versión breve del mismo slug. */
export const GUIAS_LARGAS: GuiaLarga[] = [...GUIAS_COMPLETAS, ...GUIAS_PERFIL, ...GUIAS_TRAMITES, ...GUIAS_CUENTA];
