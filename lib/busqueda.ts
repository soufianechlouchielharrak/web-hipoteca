// Datos y utilidades del buscador de /guias. Las palabras clave unen el lenguaje cotidiano de quien busca
// («me han rechazado la hipoteca», «cuánto me prestan») con la guía que responde a esa duda.

export interface EntradaBusqueda {
  /** Dirección de destino. */
  u: string;
  /** Título que se muestra. */
  t: string;
  /** Título corto o nombre alternativo. */
  c: string;
  /** Descripción que se muestra. */
  d: string;
  /** Texto adicional en el que también se busca (apartados, preguntas, definición…). */
  h: string;
  /** Palabras clave y expresiones que usa la gente. */
  k: string;
  tipo: "Guía" | "Herramienta" | "Glosario" | "Servicio";
  /** Categoría, para mostrarla junto al resultado. */
  cat: string;
  /** Miniatura, si la hay. */
  img?: string;
  /** Peso extra de las guías completas. */
  peso?: number;
}

export const PALABRAS_CLAVE: Record<string, string> = {
  "que-casa-me-puedo-permitir": "cuanto me prestan, presupuesto, capacidad de endeudamiento, ingresos, sueldo, cuanto puedo pagar, precio maximo, cuanto puedo comprar",
  "gastos-comprar-vivienda": "cuanto cuesta comprar, notaria, registro, gestoria, impuestos, costes ocultos, entrada, cuanto dinero necesito",
  "hipoteca-fija-variable-mixta": "tipo fijo, tipo variable, mixta, que hipoteca elegir, cual es mejor, euribor, fija o variable",
  "documentacion-pedir-hipoteca": "papeles, nominas, que me piden, requisitos, vida laboral, declaracion de la renta, que documentos llevar",
  "hipoteca-para-autonomos": "autonomo, freelance, cuenta propia, emprendedor, sin nomina, trabajo por cuenta propia",
  "fein-fiae-oferta-vinculante": "oferta, ficha europea, advertencias, notario, diez dias, firma, contrato, oferta vinculante",
  "tin-tae-diferencias": "interes, comparar ofertas, coste total, tipo de interes, tasa anual equivalente, tipo nominal",
  "amortizar-hipoteca-cuota-o-plazo": "pagar antes, adelantar, amortizacion parcial, reducir cuota, reducir plazo, adelantar pagos",
  "subrogacion-novacion-hipoteca": "cambiar de banco, mejorar hipoteca, bajar cuota, renegociar, portabilidad, cambiar mi hipoteca",
  "hipoteca-en-pareja": "pareja, dos titulares, casados, divorcio, cotitular, matrimonio, comprar con mi pareja",
  "mejorar-perfil-antes-hipoteca": "scoring, historial, deudas, ahorrar, conseguir hipoteca, aprobar, que me la concedan",
  "que-es-el-euribor": "indice, variable, subida de tipos, cuota sube, bce, por que sube mi hipoteca",
  "productos-vinculados-bonificaciones-hipoteca": "seguros, nomina, bonificacion, descuento, vinculaciones, tarjeta, plan de pensiones",
  "tasacion-vivienda-hipoteca": "valoracion, tasador, valor de tasacion, cuanto prestan, ltv, tasacion baja",
  "nota-simple-registro-propiedad": "registro, cargas, propietario, embargos, verificar vivienda, quien es el dueño",
  "arras-contrato-reserva-compra": "señal, reserva, perder dinero, desistir, contrato privado, dar una señal",
  "impuestos-compra-vivienda-itp-iva-ajd": "itp, iva, ajd, impuesto, comunidad autonoma, obra nueva, segunda mano, transmisiones patrimoniales",
  "hipoteca-obra-nueva": "promotor, sobre plano, vivienda nueva, aval, licencia, constructora, entrega, comprar sobre plano",
  "hipoteca-segunda-residencia": "inversion, alquilar, segunda vivienda, vacaciones, casa de playa, comprar para alquilar",
  "hipoteca-no-residentes-extranjeros": "extranjero, no residente, nie, fuera de españa, emigrante, vivo fuera",
  "hipoteca-jovenes-ayudas-aval": "joven, menor de 35, aval ico, ayudas, primera vivienda, subvencion, ayuda para jovenes",
  "comision-amortizacion-anticipada-hipoteca": "penalizacion, cancelar antes, compensacion por desistimiento, pagar antes, cuanto cobra el banco",
  "clausulas-hipoteca-revisar-antes-de-firmar": "letra pequeña, abusivas, suelo, vencimiento anticipado, irph, demora, que mirar en el contrato",
  "seguros-hipoteca-vida-hogar": "seguro de vida, seguro de hogar, obligatorio, bonificacion, aseguradora, tengo que contratar seguros",
  "proceso-firma-hipoteca-notaria": "firma, notario, escritura, como es, que llevar, cuanto dura, dia de la firma",
  "cuanto-ahorrar-entrada-hipoteca": "entrada, ahorros, 20 por ciento, cuanto ahorrar, ahorrar para comprar casa, cuanto necesito ahorrado",
  "broker-hipotecario-como-funciona": "intermediario, asesor, gestor hipotecario, comparar bancos, comision, cuanto cobra, ayuda con la hipoteca",
  "historial-credito-cirbe-asnef-hipoteca": "moroso, asnef, rai, cirbe, deudas, informe de riesgos, lista de morosos, estoy en un fichero",
  "cuota-hipoteca-ejemplos-importe-plazo": "cuanto pagare al mes, cuota mensual, ejemplos, calcular cuota, 100000, 150000, 200000, cuanto es la cuota",
  "hipoteca-80-90-100-financiacion": "cuanto financia el banco, 100 por cien, sin entrada, loan to value, ltv, hipoteca al 100",
  "comprar-o-alquilar-con-numeros": "alquiler, merece la pena, comparar, comprar o alquilar, rentabilidad, mejor alquilar o comprar",
  "hipoteca-mayores-de-45-anos": "edad, mayor de 50, jubilado, plazo maximo, pension, mayores, tengo 55 años",
  "gastos-mantenimiento-propietario": "ibi, comunidad, derrama, reparaciones, gastos de la casa, mantener vivienda, cuanto cuesta tener casa",
  "que-hacer-si-no-puedes-pagar-hipoteca": "impago, no llego a fin de mes, desahucio, ejecucion, dacion en pago, carencia, moroso, no puedo pagar la hipoteca",
  "cancelar-hipoteca-registro-propiedad": "saldo cero, hipoteca pagada, borrar cargas, escritura de cancelacion, terminar de pagar, ya he pagado mi hipoteca",
  "checklist-visita-vivienda-antes-comprar": "visitar piso, que mirar, humedades, ver casa, lista, inspeccion, visita a un piso",
  "pasos-comprar-vivienda-con-hipoteca": "proceso, paso a paso, calendario, como comprar casa, primeros pasos, cuanto tarda, por donde empiezo",
  "como-se-reparte-la-cuota-hipoteca": "intereses y capital, amortizacion, sistema frances, por que pago tantos intereses, que pago cada mes",
  "presupuesto-mensual-con-hipoteca": "gastos mensuales, cuanto me queda, 35 por ciento, ahorro, colchon, endeudamiento, llegare a fin de mes",
  "hipoteca-segun-tu-situacion-laboral": "contrato temporal, indefinido, funcionario, periodo de prueba, fijo discontinuo, pensionista, trabajo temporal",
  "hipoteca-denegada-que-hacer": "me han denegado, rechazada, el banco dice que no, me han rechazado la hipoteca, no me la dan, denegacion",
  "ayuda-familiar-entrada-hipoteca": "padres, donacion, prestamo familiar, avalista, fiador, copropiedad, herencia, mis padres me ayudan",
  "documentos-vendedor-antes-de-firmar": "vendedor, certificado de deudas de la comunidad, ibi, cedula de habitabilidad, ite, papeles del piso, que pedir al vendedor",
  "vender-para-comprar-otra-vivienda": "vender mi casa, plusvalia, hipoteca puente, irpf, reinversion, cambiar de casa, vendo y compro",
  "comparar-ofertas-hipoteca-preguntas-al-banco": "comparar bancos, mejor hipoteca, preguntas, tae, ofertas, negociar, que preguntar al banco",
  "certificado-energetico-hipoteca-verde-reforma": "eficiencia energetica, letra, hipoteca verde, reforma, paneles solares, cee, etiqueta energetica",
  "errores-al-pedir-hipoteca": "errores, trampas, que evitar, consejos, equivocaciones, que no hacer",
};

/** Resultados que no son guías pero que alguien puede estar buscando. */
export const ENTRADAS_EXTRA: EntradaBusqueda[] = [
  { u: "/#calculadora", t: "Calculadora de hipoteca: qué casa puedes permitirte", c: "Calculadora", d: "Calcula gratis tu presupuesto, cuota y gastos con seis datos y sin registro.", h: "", k: "calcular, simulador, cuanto me prestan, presupuesto, simulacion, cuota, cuanto puedo pagar", tipo: "Herramienta", cat: "Herramientas" },
  { u: "/simulacion-gratuita", t: "Simulación gratuita con Maribel", c: "Hablar con un broker", d: "Maribel, broker hipotecaria, estudia tu caso con tus datos reales y te dice si tu hipoteca es viable, sin coste.", h: "", k: "broker, hablar con alguien, estudiar mi caso, ayuda, contactar, asesoramiento, me ayudais, llamadme, es viable mi hipoteca", tipo: "Servicio", cat: "Ayuda personal" },
];

export const CLAVES_HERRAMIENTA: Record<string, string> = {
  "impuestos-compra-vivienda": "itp, iva, ajd, gastos, impuestos, cuanto cuesta comprar, notaria, registro",
  "amortizacion-anticipada": "pagar antes, adelantar pagos, reducir cuota, reducir plazo, comision",
  "comparador-tipos-hipoteca": "fija, variable, mixta, euribor, subida de tipos, comparar tipos",
  "cuadro-amortizacion-hipoteca": "tabla, csv, descargar, cuota mensual, intereses, capital, cuadro",
  "calculadora-tae-hipoteca": "tae, comparar ofertas, coste total, tin, productos vinculados",
  "cambiar-hipoteca-compensa": "subrogacion, cambiar de banco, mejorar hipoteca, bajar cuota, renegociar",
};

/** Minúsculas y sin tildes, conservando la longitud (cada carácter se transforma por separado). */
export function plano(s: string) {
  let out = "";
  for (const ch of s) out += ch.normalize("NFD")[0];
  return out.toLowerCase();
}

const VACIAS = new Set(["de", "la", "el", "en", "un", "una", "que", "para", "mi", "me", "como", "y", "a", "los", "las", "del", "al", "es", "por", "con", "se", "lo", "o", "su", "mis", "han", "he", "ha", "te", "tu", "si", "no"]);

/** Palabras tan comunes en el sitio que no bastan, por sí solas, para que algo sea un resultado. */
const DEBILES = new Set(["hipoteca", "hipotecas", "casa", "vivienda", "piso", "banco", "bancos", "comprar", "compra", "quiero", "necesito", "saber", "puedo", "hacer", "tengo", "cuanto", "cuando"]);

export interface Palabra { p: string; debil: boolean }

/** Palabras de la consulta, sin tildes ni palabras vacías, reducidas a su raíz («gastos» → «gasto», «rechazaron» → «rechaza»). */
export function palabrasDe(consulta: string): Palabra[] {
  const todas = plano(consulta).split(/[^a-z0-9]+/).filter(Boolean);
  const utiles = todas.filter((p) => !VACIAS.has(p));
  return (utiles.length > 0 ? utiles : todas).map((orig) => {
    let p = orig.length > 4 && orig.endsWith("s") ? orig.replace(/(es|s)$/, "") : orig;
    if (p.length > 6) p = p.slice(0, Math.max(5, p.length - 3));
    return { p, debil: DEBILES.has(orig) };
  });
}

export interface Preparada { e: EntradaBusqueda; t: string; c: string; k: string; h: string; d: string }
export const preparar = (e: EntradaBusqueda): Preparada => ({ e, t: plano(e.t), c: plano(e.c), k: plano(e.k), h: plano(e.h), d: plano(e.d) });

function coincide(campo: string, p: string): 0 | 1 | 2 {
  if (!campo) return 0;
  if (new RegExp(`(^|[^a-z0-9])${p}`).test(campo)) return 2;
  return p.length >= 4 && campo.includes(p) ? 1 : 0;
}

const BONUS_TIPO = { "Guía": 3, Servicio: 2, Herramienta: 1, Glosario: 0 } as const;

/** Puntuación de una entrada para una consulta; null si no encaja lo suficiente. `frase` es la consulta completa, sin tildes. */
export function puntuar(x: Preparada, palabras: Palabra[], frase = ""): number | null {
  if (palabras.length === 0) return null;
  let total = 0, acertadas = 0, fuertesAcertadas = 0;
  for (const { p, debil } of palabras) {
    const mejor = Math.max(
      coincide(x.t, p) * 5, coincide(x.c, p) * 4, coincide(x.k, p) * 3, coincide(x.h, p) * 2, coincide(x.d, p) * 1.5,
    );
    if (mejor > 0) { acertadas++; if (!debil) fuertesAcertadas++; total += mejor; }
  }
  const fuertes = palabras.filter((w) => !w.debil).length;
  if (fuertes > 0 ? fuertesAcertadas < Math.ceil(fuertes / 2) : acertadas < 1) return null;
  // Una frase completa que aparece tal cual (en el título o en las expresiones clave) pesa más que palabras sueltas.
  let bonusFrase = 0;
  if (frase.length >= 5) {
    if (x.t.includes(frase)) bonusFrase = 8; else if (x.k.includes(frase)) bonusFrase = 6; else if (x.h.includes(frase)) bonusFrase = 3;
  }
  return total + acertadas * 3 + bonusFrase + BONUS_TIPO[x.e.tipo] + (x.e.peso ?? 0);
}

/** Trozos de `texto` marcando las palabras buscadas (la búsqueda ignora mayúsculas y tildes). */
export function resaltar(texto: string, palabras: string[]): { s: string; m: boolean }[] {
  if (palabras.length === 0) return [{ s: texto, m: false }];
  const base = plano(texto);
  const marca = new Array(texto.length).fill(false);
  for (const p of palabras) {
    const re = new RegExp(`(^|[^a-z0-9])(${p}[a-z0-9]*)`, "g");
    let m: RegExpExecArray | null;
    while ((m = re.exec(base))) {
      const ini = m.index + m[1].length;
      for (let i = ini; i < ini + p.length && i < marca.length; i++) marca[i] = true;
    }
  }
  const out: { s: string; m: boolean }[] = [];
  for (let i = 0; i < texto.length; i++) {
    const ult = out[out.length - 1];
    if (ult && ult.m === marca[i]) ult.s += texto[i]; else out.push({ s: texto[i], m: marca[i] });
  }
  return out;
}
