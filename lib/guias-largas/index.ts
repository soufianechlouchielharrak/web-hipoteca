import { GUIAS_ANTIGUAS } from "./antiguas";
import { GUIAS_ANTIGUAS_2 } from "./antiguas2";
import { GUIAS_COMPLETAS } from "./completas";
import { GUIAS_CUENTA } from "./cuenta";
import { GUIAS_PERFIL } from "./perfil";
import { GUIAS_TRAMITES } from "./tramites";
import { GUIAS_PRESUPUESTO } from "./presupuesto";
import { GUIAS_COMPRA_DOCUMENTOS } from "./compra-documentos";
import { GUIAS_ARRAS_NOTARIA } from "./arras-notaria";
import { GUIAS_REVISION_OFERTAS } from "./revision-ofertas";
import { GUIAS_REVISION_DEUDA } from "./revision-deuda";
import { GUIAS_REVISION_TRAMITES } from "./revision-tramites";
import { GUIAS_REVISION_PERFIL } from "./revision-perfil";
import { GUIAS_REVISION_SOLICITUD } from "./revision-solicitud";
import { GUIAS_REVISION_FISCAL } from "./revision-fiscal";
import { GUIAS_REVISION_VIVIENDAS } from "./revision-viviendas";
import { GUIAS_REVISION_ACCESO } from "./revision-acceso";
import type { GuiaLarga } from "./tipos";

/** Guías largas, con figuras y tablas calculadas. Las de "completas" sustituyen a la versión breve del mismo slug. */
export const GUIAS_LARGAS: GuiaLarga[] = [...GUIAS_ARRAS_NOTARIA, ...GUIAS_REVISION_OFERTAS, ...GUIAS_REVISION_DEUDA, ...GUIAS_REVISION_TRAMITES, ...GUIAS_REVISION_PERFIL, ...GUIAS_REVISION_SOLICITUD, ...GUIAS_REVISION_FISCAL, ...GUIAS_REVISION_VIVIENDAS, ...GUIAS_REVISION_ACCESO, ...GUIAS_COMPRA_DOCUMENTOS, ...GUIAS_PRESUPUESTO, ...GUIAS_ANTIGUAS, ...GUIAS_ANTIGUAS_2, ...GUIAS_COMPLETAS, ...GUIAS_PERFIL, ...GUIAS_TRAMITES, ...GUIAS_CUENTA];
