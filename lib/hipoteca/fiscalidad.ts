import { CCAA, type Ccaa } from "./datos";

/** Revisión fiscal; independiente del euríbor, precios por m² y otros datos del proyecto. */
export const REVISION_FISCAL = "2026-11-15";
export interface FuenteFiscal { label: string; url: string }
interface ReferenciaFiscal {
  itp: string;
  ajd: string;
  nota: string;
  fuentes: FuenteFiscal[];
}
const fuente = (label: string, url: string): FuenteFiscal => ({ label, url });
export const F_IVA = fuente("AEAT: compra de vivienda, IVA o ITP", "https://sede.agenciatributaria.gob.es/Sede/iva/iva-operaciones-inmobiliarias/compro-vivienda-tengo-que-pagar-itp.html");
export const F_ITP_ESTATAL = fuente("BOE: ITP y AJD, bases y bonificación de Ceuta y Melilla (arts. 10, 30, 31 y 57 bis)", "https://www.boe.es/buscar/act.php?id=BOE-A-1993-25359");

/** Se revisan tarifas del escenario indicado; no se certifica el derecho a beneficios personales. */
export const FISCALIDAD: Record<Ccaa, ReferenciaFiscal> = {
  andalucia: { itp: "7 %", ajd: "1,2 %", nota: "Sin reducciones por vivienda habitual, edad, discapacidad o municipio.", fuentes: [fuente("Junta de Andalucía: tipos de ITP y AJD", "https://www.juntadeandalucia.es/organismos/economiahaciendayfondoseuropeos/areas/tributos-juego/tributos/paginas/impuestos-cedidos-transmisiones.html")] },
  aragon: { itp: "Por tramos: 8–10 %", ajd: "1,5 %", nota: "ITP marginal: 8 % hasta 400.000 €; 8,5 % hasta 450.000 €; 9 % hasta 500.000 €; 9,5 % hasta 750.000 €; 10 % sobre el resto.", fuentes: [fuente("Gobierno de Aragón: tarifa TPO", "https://www.aragon.es/-/transmisiones-patrimoniales-onerosas"), fuente("Gobierno de Aragón: AJD", "https://www.aragon.es/-/actos-juridicos-documentados-documentos-notariales-y-judiciales-")] },
  asturias: { itp: "8, 9 o 10 % sobre toda la base", ajd: "1,2 %", nota: "ITP: 8 % hasta 300.000 €; 9 % si supera 300.000 € y no supera 500.000 €; 10 % si supera 500.000 €. Cada tipo se aplica a toda la base, no solo al exceso.", fuentes: [fuente("BOE: tributos cedidos de Asturias, arts. 26 y 34", "https://www.boe.es/buscar/act.php?id=BOE-A-2015-945")] },
  baleares: { itp: "Por tramos: 8–13 %", ajd: "1,5 %; 2 % desde 1.000.000 €", nota: "ITP marginal: 8 % hasta 400.000 €; 9 % hasta 600.000 €; 10 % hasta 1.000.000 €; 12 % hasta 2.000.000 €; 13 % sobre el resto. El AJD del 2 % se aplica a toda la base desde un millón, incluido ese importe. No incluye reglas de garajes separados ni beneficios personales.", fuentes: [fuente("ATIB: tarifa de inmuebles", "https://atib.es/TA/contenido.aspx?Id=9854&lang=es"), fuente("BOE: tributos cedidos de Baleares, arts. 10, 15 y 17 bis", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-6925")] },
  canarias: { itp: "6,5 %", ajd: "1 % en compra sujeta a IGIC", nota: "Obra nueva estándar: IGIC 7 % y AJD 1 %. El 0,75 % de AJD de otros documentos no es la referencia para esta compra sujeta a IGIC. Existen tipos inferiores con requisitos que no se conceden aquí automáticamente.", fuentes: [fuente("Gobierno de Canarias: tributos cedidos, arts. 31 y 36", "https://www3.gobiernodecanarias.org/libroazul/pdf/61101.pdf"), fuente("BOC: texto refundido del IGIC, art. 32", "https://www.gobiernodecanarias.org/boc/2025/207/3598.html")] },
  cantabria: { itp: "9 % general", ajd: "1,5 %", nota: "El 7 % hasta 300.000 € y el 9 % sobre el exceso corresponden al beneficio para vivienda habitual; no son la tarifa general. Confirma requisitos antes de introducir un tipo efectivo personalizado.", fuentes: [fuente("BOE: tributos cedidos de Cantabria, arts. 9 y 13", "https://www.boe.es/buscar/act.php?id=BOCT-c-2008-90028")] },
  "castilla-la-mancha": { itp: "9 %", ajd: "1,5 %", nota: "Se excluyen los tipos reducidos por primera vivienda habitual y otras condiciones.", fuentes: [fuente("BOE: Ley 8/2013 de Castilla-La Mancha, arts. 19 y 21", "https://www.boe.es/buscar/act.php?id=BOE-A-2014-1368")] },
  "castilla-y-leon": { itp: "8 % hasta 250.000 €; 10 % sobre el exceso", ajd: "1,5 %", nota: "Tarifa marginal: superar 250.000 € no convierte toda la compra en una operación al 10 %.", fuentes: [fuente("BOE: tributos de Castilla y León, arts. 24–26", "https://www.boe.es/buscar/act.php?id=BOCL-h-2013-90254")] },
  cataluna: { itp: "Por tramos: 10–13 %", ajd: "1,5 %", nota: "ITP marginal desde el 27/06/2025: 10 % hasta 600.000 €; 11 % hasta 900.000 €; 12 % hasta 1.500.000 €; 13 % sobre el resto. Se excluyen grandes tenedores, edificios enteros, renuncia a la exención de IVA y beneficios personales o rurales.", fuentes: [fuente("ATC: tarifas y tipos de TPO", "https://atc.gencat.cat/ca/tributs/itpajd/tpo/tarifes-tipus/"), fuente("ATC: compraventa y AJD", "https://atc.gencat.cat/ca/tributs/itpajd/operacions/immobles/compravenda-immobles/")] },
  valenciana: { itp: "9 %; 11 % si supera 1.000.000 €", ajd: "1,4 % general", nota: "Referencia vigente desde el 01/06/2026. El 11 % se aplica a toda la base si el valor supera un millón; no solo al exceso. No se aplica automáticamente el AJD reducido por vivienda habitual ni otros beneficios.", fuentes: [fuente("BOE: Ley 13/1997 valenciana, arts. 13 y 14", "https://www.boe.es/buscar/act.php?id=BOE-A-1998-8202")] },
  extremadura: { itp: "Por tramos: 8, 10 y 11 %", ajd: "1,5 %", nota: "ITP marginal: 8 % hasta 360.000 €; 10 % hasta 600.000 €; 11 % sobre el resto.", fuentes: [fuente("Junta de Extremadura: TPO", "https://portaltributario.juntaex.es/PortalTributario/web/guest/transmisiones-patrimoniales-onerosas"), fuente("Junta de Extremadura: AJD", "https://portaltributario.juntaex.es/PortalTributario/web/guest/actos-juridicos-documentados")] },
  galicia: { itp: "8 %", ajd: "1,5 %", nota: "Sin beneficios personales, patrimoniales o por vivienda habitual.", fuentes: [fuente("Atriga: compra de vivienda e impuestos", "https://www.atriga.gal/es/preguntas-frecuentes/imposto-sobre-transmisions-patrimoniais-e-actos-xuridicos-documentados")] },
  madrid: { itp: "6 %", ajd: "0,4 %, 0,5 % o 0,75 %", nota: "Compra por persona física: AJD 0,4 % hasta 120.000 €; 0,5 % si supera 120.000 € y no supera 180.000 €; 0,75 % por encima. Se aplica el tipo a toda la base. No se aplican bonificaciones personales o por vivienda habitual.", fuentes: [fuente("BOE: tributos cedidos de Madrid, arts. 28 y 32", "https://www.boe.es/buscar/act.php?id=BOCM-m-2010-90068")] },
  murcia: { itp: "7,75 %", ajd: "1,5 % en compra sujeta a IVA", nota: "Tipos para transmisión estándar; no confundir el AJD de comprar con el de constituir el préstamo.", fuentes: [fuente("BOE: tributos cedidos de Murcia, arts. 6 y 7", "https://www.boe.es/buscar/act.php?id=BOE-A-2011-10542")] },
  navarra: { itp: "6 %", ajd: "0,5 %", nota: "Normativa foral; no se aplican tipos reducidos ni operaciones con renuncia a exención de IVA.", fuentes: [fuente("Lexnavarra: texto refundido ITP y AJD, arts. 7 y 22", "https://www.lexnavarra.navarra.es/detalle.asp?r=28044")] },
  "pais-vasco": { itp: "4 % para vivienda estándar", ajd: "Exención de primera transmisión de vivienda", nota: "Las tres haciendas forales tienen normativa propia. Referencia para vivienda, no locales, grandes propietarios ni supuestos especiales. La primera transmisión de vivienda está exenta de AJD variable; los anexos tienen límites. Verifica la hacienda del territorio histórico y sus valores fiscales.", fuentes: [fuente("Bizkaia: vivienda nueva y exención AJD", "https://www.bizkaia.eus/ogasuna/guregida/noticia.asp?IdNoticia=900007733&Idioma=CA&Tem_Codigo=7884&bnetmobile=0&codpath_biz=5%7C3405%7C7884&dpto_biz=5"), fuente("Álava: tipos de vivienda y exención AJD", "https://web.araba.eus/es/hacienda/impuestos/preguntas-frecuentes-impuesto-transmisiones-y-actos-juridicos-documentados"), fuente("Gipuzkoa: Norma Foral 18/1987", "https://www.gipuzkoa.eus/documents/2456431/2854433/NF%2B18-1987%2B%282023-1%29.pdf/fd85880e-c8c0-641d-eead-3869889f88ad?t=1672833796029")] },
  rioja: { itp: "7 %", ajd: "1 %", nota: "Sin beneficios por vivienda habitual, edad, discapacidad, familia o medio rural.", fuentes: [fuente("La Rioja: TPO", "https://www.larioja.org/larioja-client/cm/tributos/tkContent?idContent=856933&locale=es"), fuente("La Rioja: AJD", "https://www.larioja.org/tributos/es/enlaces-interes/tributos-cedidos/impuesto-transmisiones-patrimoniales-actos-juridicos/informacion/actos-juridicos-documentados-documentos-notariales-judicial")] },
  ceuta: { itp: "3 % efectivo", ajd: "0,25 % efectivo", nota: "ITP 6 % y AJD 0,5 %, con bonificación territorial del 50 % en el supuesto del art. 57 bis. Primera entrega estándar: IPSI 4 %; no IVA.", fuentes: [F_ITP_ESTATAL, fuente("Servicios Tributarios de Ceuta: primera entrega, IPSI", "https://oac.tributosceuta.org/3webc/fichaAsunto.do?asunto_ide=1046&op=26&simular=1")] },
  melilla: { itp: "3 % efectivo", ajd: "0,25 % efectivo", nota: "ITP 6 % y AJD 0,5 %, con bonificación territorial del 50 % en el supuesto del art. 57 bis. Primera entrega estándar: IPSI 4 %; no IVA. Comprueba excepciones de la ordenanza local.", fuentes: [F_ITP_ESTATAL, fuente("Melilla: criterio publicado sobre IPSI de inmuebles", "https://www.melilla.es/melillaportal/RecursosWeb/DOCUMENTOS/1/0_17197_1.pdf")] },
};

type TramoFiscal = readonly [hasta: number, tipo: number];
const ESCALAS: Partial<Record<Ccaa, readonly TramoFiscal[]>> = {
  aragon: [[400000, 8], [450000, 8.5], [500000, 9], [750000, 9.5], [Infinity, 10]],
  baleares: [[400000, 8], [600000, 9], [1000000, 10], [2000000, 12], [Infinity, 13]],
  "castilla-y-leon": [[250000, 8], [Infinity, 10]],
  cataluna: [[600000, 10], [900000, 11], [1500000, 12], [Infinity, 13]],
  extremadura: [[360000, 8], [600000, 10], [Infinity, 11]],
};
export interface TramoAplicado { desde: number; hasta: number; base: number; tipo: number; cuota: number }
export interface EntradaFiscal {
  precio: number;
  ccaa: Ccaa;
  vivienda: "usada" | "nueva";
  /** Solo ITP: valor fiscal indicado por la persona, nunca inferior al precio en esta simulación. */
  valorFiscal?: number;
  tipoConfirmado?: number;
  tipoIndirectoConfirmado?: number;
  tipoAjdConfirmado?: number;
}
const numeroPositivo = (n: number) => Number.isFinite(n) ? Math.max(0, n) : 0;
const tipoValido = (n: number | undefined) => n !== undefined && Number.isFinite(n) && n >= 0 && n <= 25;

/** Compra del 100 % de una vivienda libre por persona física; sin beneficios personales.
 * La integración por tramos no reproduce los redondeos del tipo medio de cada autoliquidación.
 */
export function tributosVivienda(e: EntradaFiscal) {
  const c = CCAA[e.ccaa];
  const precio = numeroPositivo(e.precio);
  const base = e.vivienda === "usada" ? Math.max(precio, numeroPositivo(e.valorFiscal ?? 0)) : precio;
  const tramos: TramoAplicado[] = [];
  let impuesto = 0, ajd = 0;
  let nombre = "ITP";
  if (e.vivienda === "usada") {
    const confirmado = tipoValido(e.tipoConfirmado);
    const escala = confirmado ? undefined : ESCALAS[e.ccaa];
    if (escala) {
      let desde = 0;
      for (const [hasta, tipo] of escala) {
        const porcion = Math.max(0, Math.min(base, hasta) - desde);
        if (porcion > 0) tramos.push({ desde, hasta: Math.min(base, hasta), base: porcion, tipo, cuota: porcion * tipo / 100 });
        desde = hasta;
      }
      impuesto = tramos.reduce((s, t) => s + t.cuota, 0);
    } else {
      let tipo = confirmado ? e.tipoConfirmado! : c.itp;
      if (!confirmado && e.ccaa === "asturias") tipo = base > 500000 ? 10 : base > 300000 ? 9 : 8;
      if (!confirmado && e.ccaa === "valenciana") tipo = base > 1000000 ? 11 : 9;
      impuesto = base * tipo / 100;
      if (base > 0) tramos.push({ desde: 0, hasta: base, base, tipo, cuota: impuesto });
    }
    if (confirmado) nombre = "ITP con tipo confirmado";
  } else {
    nombre = e.ccaa === "canarias" ? "IGIC" : e.ccaa === "ceuta" || e.ccaa === "melilla" ? "IPSI" : "IVA";
    impuesto = precio * (tipoValido(e.tipoIndirectoConfirmado) ? e.tipoIndirectoConfirmado! : c.ivaNueva) / 100;
    let tipoAjd = c.ajd;
    if (e.ccaa === "baleares" && base >= 1000000) tipoAjd = 2;
    if (e.ccaa === "madrid") tipoAjd = base <= 120000 ? 0.4 : base <= 180000 ? 0.5 : 0.75;
    if (tipoValido(e.tipoAjdConfirmado)) tipoAjd = e.tipoAjdConfirmado!;
    ajd = base * tipoAjd / 100;
  }
  const tipo = base > 0 ? (impuesto + ajd) / base * 100 : 0;
  return { impuesto, ajd, base, tipo, etiqueta: e.vivienda === "nueva" ? `${nombre} + AJD` : nombre, nombreIndirecto: nombre, tramos };
}
