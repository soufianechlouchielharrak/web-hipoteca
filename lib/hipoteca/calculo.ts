// Cálculo de la hipoteca: funciones puras que usan tanto la interfaz como las rutas de IA.
// La IA nunca calcula cifras: recibe las que salen de aquí y las explica.
import { CCAA, CRITERIOS, EURIBOR, GASTOS, TIPOS, provincia } from "./datos";

export type Contrato = "indefinido" | "funcionario" | "temporal" | "autonomo";
export type Uso = "habitual" | "segunda";
export type Vivienda = "usada" | "nueva";
export type TipoHipoteca = "fija" | "variable" | "mixta";

export interface Datos {
  provincia: string;
  ahorros: number;
  /** Suma de ingresos netos mensuales de los titulares. */
  ingresos: number;
  /** Cuotas mensuales de otros préstamos. */
  deudas: number;
  /** Edad del titular más joven. */
  edad: number;
  contrato: Contrato;
  uso: Uso;
  vivienda: Vivienda;
  plazo: number;
  tipo: TipoHipoteca;
  tinFijo: number;
  diferencial: number;
  tinMixto: number;
  aniosFijos: number;
  diferencialMixta: number;
}

export const DATOS_INICIALES: Datos = {
  provincia: "Madrid",
  ahorros: 80000,
  ingresos: 4200,
  deudas: 0,
  edad: 34,
  contrato: "indefinido",
  uso: "habitual",
  vivienda: "usada",
  plazo: 30,
  tipo: "fija",
  tinFijo: TIPOS.fijo,
  diferencial: TIPOS.diferencialVariable,
  tinMixto: TIPOS.mixtoInicial,
  aniosFijos: TIPOS.aniosFijosMixta,
  diferencialMixta: TIPOS.diferencialMixta,
};

/** Ajustes para simular escenarios sin tocar los datos del usuario. */
export interface Ajustes {
  ltv?: number;
  impuesto?: number;
}

export const LIMITES = {
  ahorros: [0, 2_000_000],
  ingresos: [0, 60_000],
  deudas: [0, 20_000],
  edad: [18, 80],
  plazo: [CRITERIOS.plazoMin, CRITERIOS.plazoMax],
  tin: [0, 15],
  aniosFijos: [1, 20],
} as const;

const clamp = (v: number, [a, b]: readonly [number, number]) => Math.min(b, Math.max(a, v));

/** Normaliza datos que llegan de un formulario, de la IA o de una petición. */
export function sanear(d: Partial<Datos>): Datos {
  const base = { ...DATOS_INICIALES, ...d };
  const num = (v: unknown, def: number) => (typeof v === "number" && Number.isFinite(v) ? v : def);
  const de = <T extends string>(v: unknown, ok: readonly T[], def: T): T => (ok.includes(v as T) ? (v as T) : def);
  return {
    provincia: provincia(String(base.provincia)).nombre,
    ahorros: Math.round(clamp(num(base.ahorros, DATOS_INICIALES.ahorros), LIMITES.ahorros)),
    ingresos: Math.round(clamp(num(base.ingresos, DATOS_INICIALES.ingresos), LIMITES.ingresos)),
    deudas: Math.round(clamp(num(base.deudas, 0), LIMITES.deudas)),
    edad: Math.round(clamp(num(base.edad, DATOS_INICIALES.edad), LIMITES.edad)),
    contrato: de(base.contrato, ["indefinido", "funcionario", "temporal", "autonomo"] as const, "indefinido"),
    uso: de(base.uso, ["habitual", "segunda"] as const, "habitual"),
    vivienda: de(base.vivienda, ["usada", "nueva"] as const, "usada"),
    plazo: Math.round(clamp(num(base.plazo, 30), LIMITES.plazo)),
    tipo: de(base.tipo, ["fija", "variable", "mixta"] as const, "fija"),
    tinFijo: clamp(num(base.tinFijo, TIPOS.fijo), LIMITES.tin),
    diferencial: clamp(num(base.diferencial, TIPOS.diferencialVariable), LIMITES.tin),
    tinMixto: clamp(num(base.tinMixto, TIPOS.mixtoInicial), LIMITES.tin),
    aniosFijos: Math.round(clamp(num(base.aniosFijos, TIPOS.aniosFijosMixta), LIMITES.aniosFijos)),
    diferencialMixta: clamp(num(base.diferencialMixta, TIPOS.diferencialMixta), LIMITES.tin),
  };
}

// ---------------------------------------------------------------------------------------------
// Piezas del cálculo

export function ccaaDe(d: Datos) {
  return CCAA[provincia(d.provincia).ccaa];
}

/** Plazo real: el que pide el usuario, recortado para terminar de pagar antes de los 75. */
export function plazoEfectivo(d: Datos) {
  return Math.min(d.plazo, CRITERIOS.edadFin - d.edad, CRITERIOS.plazoMax);
}

export function ltvMax(d: Datos) {
  return CRITERIOS.ltv[d.uso];
}

export function esfuerzoMax(d: Datos) {
  return CRITERIOS.esfuerzoMax[d.contrato];
}

/** Impuesto de la compra en tanto por uno (ITP, o IVA + AJD en obra nueva). */
export function impuestoCompra(d: Datos): { pct: number; nombre: string } {
  const c = ccaaDe(d);
  if (d.vivienda === "nueva") {
    const iva = d.provincia === "Ceuta" || d.provincia === "Melilla" ? "IPSI" : c.nombre === "Canarias" ? "IGIC" : "IVA";
    return { pct: (c.ivaNueva + c.ajd) / 100, nombre: `${iva} ${pct(c.ivaNueva)} + AJD ${pct(c.ajd)}` };
  }
  return { pct: c.itp / 100, nombre: `ITP ${pct(c.itp)}` };
}

/** Gastos de compraventa sin impuestos, separados en parte proporcional y fija. */
function gastosPartes(precio: number) {
  const notaria = Math.max(GASTOS.notaria.min, precio * GASTOS.notaria.pct);
  const registro = Math.max(GASTOS.registro.min, precio * GASTOS.registro.pct);
  return { notaria, registro, gestoria: GASTOS.gestoria, tasacion: GASTOS.tasacion };
}

export function gastosCompra(precio: number) {
  const g = gastosPartes(precio);
  return g.notaria + g.registro + g.gestoria + g.tasacion;
}

const mensual = (tinAnual: number) => tinAnual / 100 / 12;
const anualidad = (r: number, n: number) => (n <= 0 ? Infinity : r === 0 ? 1 / n : r / (1 - Math.pow(1 + r, -n)));

export interface Tramo {
  meses: number;
  tin: number;
  /** Cuota por cada euro prestado. */
  coef: number;
}

/** Tramos de cuota por euro prestado. La variable y la mixta suponen el euríbor actual constante. */
export function tramos(d: Datos, plazoAnios = plazoEfectivo(d)): Tramo[] {
  const n = Math.max(0, plazoAnios * 12);
  if (d.tipo === "fija") return [{ meses: n, tin: d.tinFijo, coef: anualidad(mensual(d.tinFijo), n) }];
  const tinVar = EURIBOR + (d.tipo === "variable" ? d.diferencial : d.diferencialMixta);
  if (d.tipo === "variable") return [{ meses: n, tin: tinVar, coef: anualidad(mensual(tinVar), n) }];
  const m1 = Math.min(n, d.aniosFijos * 12);
  const r1 = mensual(d.tinMixto);
  const c1 = anualidad(r1, n);
  if (m1 >= n) return [{ meses: n, tin: d.tinMixto, coef: c1 }];
  // Capital pendiente por euro al acabar el tramo fijo.
  const f = Math.pow(1 + r1, m1);
  const pendiente = r1 === 0 ? 1 - c1 * m1 : f - (c1 * (f - 1)) / r1;
  const c2 = pendiente * anualidad(mensual(tinVar), n - m1);
  return [
    { meses: m1, tin: d.tinMixto, coef: c1 },
    { meses: n - m1, tin: tinVar, coef: c2 },
  ];
}

// ---------------------------------------------------------------------------------------------
// Precio máximo

export interface Maximo {
  precio: number;
  /** Límite que marcan los ahorros (entrada + impuestos + gastos). */
  porAhorros: number;
  /** Límite que marcan los ingresos (cuota máxima). */
  porIngresos: number;
  limitadoPor: "ahorros" | "ingresos" | "plazo";
  prestamoMax: number;
}

/**
 * Precio máximo de compra. El préstamo es lo que falta tras aportar los ahorros:
 *   P = precio, t = impuesto, G(P) = gastos, S = ahorros, L = P·(1+t) + G(P) − S
 * y debe cumplir L ≤ LTV·P (ahorros) y cuota(L) ≤ esfuerzo·ingresos − deudas (ingresos).
 * Los gastos tienen mínimos, así que se resuelve por bisección.
 */
export function precioMaximo(d: Datos, a: Ajustes = {}): Maximo {
  const plazo = plazoEfectivo(d);
  if (plazo < CRITERIOS.plazoMin) return { precio: 0, porAhorros: 0, porIngresos: 0, limitadoPor: "plazo", prestamoMax: 0 };
  const t = a.impuesto ?? impuestoCompra(d).pct;
  const ltv = a.ltv ?? ltvMax(d);
  const coefMax = Math.max(...tramos(d, plazo).map((x) => x.coef));
  const cuotaDisponible = Math.max(0, esfuerzoMax(d) * d.ingresos - d.deudas);
  const prestamoMax = cuotaDisponible / coefMax;
  const necesita = (p: number) => p * (1 + t) + gastosCompra(p) - d.ahorros;
  const buscar = (ok: (p: number) => boolean) => {
    if (!ok(0)) return 0;
    let lo = 0;
    let hi = 1_000_000;
    while (ok(hi) && hi < 1e9) hi *= 2;
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2;
      if (ok(mid)) lo = mid;
      else hi = mid;
    }
    return lo;
  };
  const porAhorros = buscar((p) => necesita(p) <= ltv * p + 1e-6);
  const porIngresos = buscar((p) => necesita(p) <= prestamoMax + 1e-6);
  const precio = Math.min(porAhorros, porIngresos);
  return {
    precio: Math.floor(precio / 100) * 100,
    porAhorros,
    porIngresos,
    limitadoPor: porAhorros <= porIngresos ? "ahorros" : "ingresos",
    prestamoMax,
  };
}

// ---------------------------------------------------------------------------------------------
// Desglose de una compra concreta

export type Veredicto = "solida" | "ajustada" | "dificil" | "inviable";

export interface Desglose {
  precio: number;
  impuesto: number;
  impuestoNombre: string;
  gastos: number;
  gastosDetalle: { notaria: number; registro: number; gestoria: number; tasacion: number };
  /** Lo que cuesta la compra en total: precio + impuestos + gastos. */
  total: number;
  prestamo: number;
  /** Parte de los ahorros que va al precio. */
  entrada: number;
  /** Ahorros que sobran si la compra no los necesita todos. */
  sobrante: number;
  ltv: number;
  plazo: number;
  tramos: Tramo[];
  cuota: number;
  cuotaMax: number;
  intereses: number;
  esfuerzo: number;
  faltaAhorro: number;
  faltaIngresos: number;
  veredicto: Veredicto;
  motivo: string;
}

export function desglose(d: Datos, precio: number): Desglose {
  const imp = impuestoCompra(d);
  const plazo = plazoEfectivo(d);
  const impuesto = precio * imp.pct;
  const gd = gastosPartes(precio);
  const gastos = gd.notaria + gd.registro + gd.gestoria + gd.tasacion;
  const total = precio + impuesto + gastos;
  const prestamo = Math.max(0, total - d.ahorros);
  const sobrante = Math.max(0, d.ahorros - total);
  const entrada = precio - prestamo;
  const ts = plazo >= CRITERIOS.plazoMin ? tramos(d, plazo) : [];
  const cuotas = ts.map((x) => x.coef * prestamo);
  const cuota = cuotas[0] ?? 0;
  const cuotaMax = cuotas.length ? Math.max(...cuotas) : 0;
  const pagado = ts.reduce((s, x, i) => s + cuotas[i] * x.meses, 0);
  const intereses = Math.max(0, pagado - prestamo);
  const ltv = precio > 0 ? prestamo / precio : 0;
  const esfuerzo = d.ingresos > 0 ? (cuotaMax + d.deudas) / d.ingresos : Infinity;
  const ltvTope = ltvMax(d);
  const esfTope = esfuerzoMax(d);
  const faltaAhorro = Math.max(0, prestamo - ltvTope * precio);
  const faltaIngresos = Math.max(0, (cuotaMax + d.deudas) / esfTope - d.ingresos);

  let veredicto: Veredicto;
  let motivo: string;
  if (plazo < CRITERIOS.plazoMin) {
    veredicto = "inviable";
    motivo = `Este modelo supone terminar de pagar antes de los ${CRITERIOS.edadFin} años, y con ${d.edad} el plazo no llega al mínimo.`;
  } else if (d.ahorros < impuesto + gastos) {
    veredicto = "inviable";
    motivo = `Tus ahorros no cubren los impuestos y gastos de la compra (${eur(impuesto + gastos)}), que el banco no financia.`;
  } else if (precio < 50000 && d.ahorros < 15000) {
    veredicto = "dificil";
    motivo = `Con ${eur(d.ahorros)} de ahorro el precio queda muy por debajo del mercado: la entrada, los impuestos y los gastos suelen suponer cerca del 30 % del precio.`;
  } else if (faltaAhorro > 0 && faltaIngresos > 0) {
    veredicto = "dificil";
    motivo = `Te faltan ${eur(faltaAhorro)} de ahorro y la cuota pasaría del ${pct(esfTope * 100, 0)} de tus ingresos.`;
  } else if (faltaAhorro > 0) {
    veredicto = "dificil";
    motivo = `Con una financiación simulada de hasta el ${pct(ltvTope * 100, 0)} del precio: te faltarían ${eur(faltaAhorro)} de ahorro.`;
  } else if (faltaIngresos > 0) {
    veredicto = "dificil";
    motivo = `La cuota supondría el ${pct(esfuerzo * 100, 0)} de tus ingresos; el límite de este modelo es el ${pct(esfTope * 100, 0)}.`;
  } else if (esfuerzo <= CRITERIOS.esfuerzoComodo && (d.contrato === "indefinido" || d.contrato === "funcionario")) {
    veredicto = "solida";
    motivo = `Destinas el ${pct(esfuerzo * 100, 0)} de tus ingresos a la cuota y aportas al menos el ${pct((1 - ltvTope) * 100, 0)} del precio: encaja en los criterios de esfuerzo de esta simulación.`;
  } else {
    veredicto = "ajustada";
    motivo =
      d.contrato === "temporal" || d.contrato === "autonomo"
        ? `Las cifras cuadran, pero con contrato ${d.contrato === "temporal" ? "temporal" : "de autónomo"} los bancos piden más garantías (antigüedad, avales o más ahorro).`
        : `Las cifras cuadran, pero la cuota se lleva el ${pct(esfuerzo * 100, 0)} de tus ingresos: deja poco margen para imprevistos.`;
  }

  return {
    precio, impuesto, impuestoNombre: imp.nombre, gastos, gastosDetalle: gd, total, prestamo, entrada, sobrante,
    ltv, plazo, tramos: ts, cuota, cuotaMax, intereses, esfuerzo, faltaAhorro, faltaIngresos, veredicto, motivo,
  };
}

// ---------------------------------------------------------------------------------------------
// Escenarios para subir el presupuesto

export interface Escenario {
  id: string;
  titulo: string;
  detalle: string;
  precio: number;
  delta: number;
}

export function escenarios(d: Datos, base = precioMaximo(d)): Escenario[] {
  const c = ccaaDe(d);
  const out: Escenario[] = [];
  const add = (id: string, titulo: string, detalle: string, m: Maximo) => {
    const delta = m.precio - base.precio;
    if (delta >= 1000) out.push({ id, titulo, detalle, precio: m.precio, delta });
  };
  add("ahorro", "Ahorrando 10.000 € más", "Más entrada y más margen para impuestos y gastos.",
    precioMaximo({ ...d, ahorros: d.ahorros + 10000 }));
  add("ingresos", "Con 500 €/mes más de ingresos", "Por ejemplo, sumando a otro titular o una subida de sueldo.",
    precioMaximo({ ...d, ingresos: d.ingresos + 500 }));
  const plazoMas = Math.min(d.plazo + 5, CRITERIOS.plazoMax, CRITERIOS.edadFin - d.edad);
  if (plazoMas > plazoEfectivo(d))
    add("plazo", `Alargando el plazo a ${plazoMas} años`, "Cuota más baja a cambio de pagar más intereses.",
      precioMaximo({ ...d, plazo: plazoMas }));
  if (d.deudas > 0)
    add("deudas", "Cancelando tus otros préstamos", `Liberarías ${eur(d.deudas)} al mes para la hipoteca.`,
      precioMaximo({ ...d, deudas: 0 }));
  if (d.uso === "habitual" && d.edad <= 35)
    add("ico", "Si accedes a una garantía pública", "Escenario hipotético con financiación ampliada. No verifica elegibilidad ni disponibilidad de avales; consulta los requisitos oficiales.",
      precioMaximo(d, { ltv: 1 }));
  if (d.uso === "habitual" && (d.contrato === "indefinido" || d.contrato === "funcionario"))
    add("ltv90", "Con un banco que financie el 90 %", "Algunas entidades lo hacen con buen perfil y estabilidad laboral.",
      precioMaximo(d, { ltv: 0.9 }));
  if (d.uso === "habitual" && d.edad <= 35 && d.vivienda === "usada" && c.itpJoven < c.itp)
    add("itpjoven", `Con el ITP joven de ${c.nombre} (${pct(c.itpJoven)})`, "Tipo reducido para menores de 35 con requisitos de ingresos y precio.",
      precioMaximo(d, { impuesto: c.itpJoven / 100 }));
  // Orden estable: ante el mismo precio se queda el primero (el aval ICO antes que el 90 %).
  return out.sort((a, b) => b.delta - a.delta).filter((e, i, arr) => arr.findIndex((x) => x.precio === e.precio) === i);
}

// ---------------------------------------------------------------------------------------------
// Amortización anual

export interface AnioAmortizacion {
  anio: number;
  intereses: number;
  capital: number;
  pendiente: number;
}

export function amortizacion(d: Datos, prestamo: number): AnioAmortizacion[] {
  const ts = tramos(d);
  const out: AnioAmortizacion[] = [];
  let pendiente = prestamo;
  let mes = 0;
  let acc = { intereses: 0, capital: 0 };
  for (const t of ts) {
    const r = mensual(t.tin);
    // La cuota de cada tramo se recalcula sobre el capital pendiente al empezarlo.
    const cuota = pendiente * anualidad(r, ts.reduce((s, x) => s + x.meses, 0) - mes);
    for (let i = 0; i < t.meses; i++) {
      const int = pendiente * r;
      const cap = Math.min(pendiente, cuota - int);
      pendiente -= cap;
      acc.intereses += int;
      acc.capital += cap;
      mes++;
      if (mes % 12 === 0) {
        out.push({ anio: mes / 12, ...acc, pendiente: Math.max(0, pendiente) });
        acc = { intereses: 0, capital: 0 };
      }
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Formato

export function eur(n: number, dec = 0) {
  return `${num(n, dec)} €`;
}

export function num(n: number, dec = 0) {
  if (!Number.isFinite(n)) return "—";
  const neg = n < 0;
  const fixed = Math.abs(n).toFixed(dec);
  const [ent, frac] = fixed.split(".");
  const miles = ent.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${neg ? "-" : ""}${miles}${frac ? `,${frac}` : ""}`;
}

/** Porcentaje en formato español; sin decimales fijos quita los ceros sobrantes (6,5 %, 7,75 %). */
export function pct(n: number, dec?: number) {
  const s = dec === undefined ? num(n, 2).replace(/,?0+$/, "") : num(n, dec);
  return `${s} %`;
}

/** Resumen compacto para la IA y para el análisis local. */
export function resumen(d: Datos, precioObjetivo?: number | null) {
  const max = precioMaximo(d);
  const precio = precioObjetivo && precioObjetivo > 0 ? precioObjetivo : max.precio;
  const des = desglose(d, precio);
  const prov = provincia(d.provincia);
  return { max, des, escenarios: escenarios(d, max), m2: precio > 0 ? precio / prov.m2 : 0, precioM2: prov.m2, ccaa: ccaaDe(d) };
}
