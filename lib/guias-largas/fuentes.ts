// Fuentes oficiales reutilizadas por las guías largas. Todas verificadas (HTTP 200) el 14 de noviembre de 2026.
import type { Fuente } from "./tipos";
import { BDE_CUOTA, BDE_GASTOS, BDE_GUIA } from "@/lib/guias";

export const F_BDE_GUIA: Fuente = { label: "Banco de España: guía de acceso al préstamo hipotecario", url: BDE_GUIA };
export const F_BDE_CUOTA: Fuente = { label: "Banco de España: cálculo de la TAE de un préstamo hipotecario", url: BDE_CUOTA };
export const F_BDE_GASTOS: Fuente = { label: "Banco de España: gastos asociados a la hipoteca", url: BDE_GASTOS };
export const F_BDE_CIRBE: Fuente = { label: "Banco de España: solicitud de tu informe de la CIRBE (gratuito)", url: "https://sedeelectronica.bde.es/sede/es/tramites/solicitud-informes-riesgos-cirbe-p58.html" };
export const F_LCCI: Fuente = { label: "BOE: Ley 5/2019 reguladora de los contratos de crédito inmobiliario", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814" };
export const F_LPH: Fuente = { label: "BOE: Ley de Propiedad Horizontal (artículo 9)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1960-10906" };
export const F_LIRPF: Fuente = { label: "BOE: Ley 35/2006 del IRPF (artículos 33 y 38)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764" };
export const F_RIRPF: Fuente = { label: "BOE: Reglamento del IRPF (artículo 41, reinversión en vivienda habitual)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820" };
export const F_TRLRHL: Fuente = { label: "BOE: Ley reguladora de las Haciendas Locales (IBI y plusvalía municipal)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214" };
export const F_ISD: Fuente = { label: "BOE: Ley 29/1987 del Impuesto sobre Sucesiones y Donaciones", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1987-28141" };
export const F_CEE: Fuente = { label: "BOE: Real Decreto 390/2021, certificación de la eficiencia energética de los edificios", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-9176" };
export const F_AEAT: Fuente = { label: "Agencia Tributaria: sede electrónica", url: "https://sede.agenciatributaria.gob.es/" };
export const F_NOTARIOS: Fuente = { label: "Consejo General del Notariado", url: "https://www.notariado.org/" };
export const F_REGISTRADORES: Fuente = { label: "Colegio de Registradores de España", url: "https://www.registradores.org/" };
export const F_CATASTRO: Fuente = { label: "Sede Electrónica del Catastro", url: "https://www.sedecatastro.gob.es/" };
export const F_IDAE: Fuente = { label: "IDAE: Instituto para la Diversificación y Ahorro de la Energía", url: "https://www.idae.es/" };
export const F_FINANZAS: Fuente = { label: "Finanzas para todos: educación financiera (CNMV y Banco de España)", url: "https://www.finanzasparatodos.es/" };
export const F_LPBC: Fuente = { label: "BOE: Ley 10/2010 de prevención del blanqueo de capitales", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2010-6737" };
export const F_EPBD: Fuente = { label: "EUR-Lex: Directiva (UE) 2024/1275 sobre eficiencia energética de los edificios", url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024L1275" };
export const F_BDE_CONTRATACION: Fuente = { label: "Banco de España: contratación de la hipoteca", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Contratacion_de_la_hipoteca.html" };
export const F_LH: Fuente = { label: "BOE: Ley Hipotecaria (artículo 82, cancelación de inscripciones)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453" };
export const F_ITPAJD: Fuente = { label: "BOE: texto refundido del ITP y AJD (artículo 45, exenciones)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1993-25359" };
export const F_BDE_DEUDORES: Fuente = { label: "Banco de España: deudores hipotecarios sin recursos", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/deudores-hipotecarios-sin-recursos/" };
export const F_RDL_6_2012: Fuente = { label: "BOE: Real Decreto-ley 6/2012 de protección de deudores hipotecarios sin recursos", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2012-3394" };
