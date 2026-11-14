// Cálculos de las herramientas independientes (impuestos, amortización anticipada, comparador y cuadro
// de amortización). Funciones puras: se usan tanto en el navegador como en las tablas de las guías,
// de modo que los ejemplos publicados salen del mismo código que las calculadoras.
import { CCAA, type Ccaa } from "@/lib/hipoteca/datos";
import { gastosCompra } from "@/lib/hipoteca/calculo";

/** Fecha de la última revisión de los datos de referencia de las herramientas. */
export const REVISION_DATOS = "2026-11-11";
/** Revisión de contenido y funcionamiento, independiente de los tipos fiscales de referencia. */
export const REVISION_HERRAMIENTAS = "2026-11-14";

// ---------------------------------------------------------------------------------------------
// Cuota y cuadro de amortización (sistema francés, tipo constante)

export function cuotaMensual(capital: number, tinAnual: number, meses: number): number {
  if (capital <= 0 || meses <= 0) return 0;
  const r = tinAnual / 1200;
  return r === 0 ? capital / meses : (capital * r) / (1 - Math.pow(1 + r, -meses));
}

export interface Cuota {
  mes: number;
  cuota: number;
  intereses: number;
  capital: number;
  pendiente: number;
}

export function cuadro(capital: number, tinAnual: number, meses: number): Cuota[] {
  const r = tinAnual / 1200;
  const c = cuotaMensual(capital, tinAnual, meses);
  const out: Cuota[] = [];
  let pendiente = capital;
  for (let mes = 1; mes <= meses && pendiente > 0.005; mes++) {
    const intereses = pendiente * r;
    const cap = Math.min(pendiente, c - intereses);
    pendiente = Math.max(0, pendiente - cap);
    out.push({ mes, cuota: intereses + cap, intereses, capital: cap, pendiente });
  }
  return out;
}

export interface Anual {
  anio: number;
  cuotas: number;
  intereses: number;
  capital: number;
  pendiente: number;
}

export function cuadroAnual(filas: Cuota[]): Anual[] {
  const out: Anual[] = [];
  for (const f of filas) {
    const anio = Math.ceil(f.mes / 12);
    let a = out[out.length - 1];
    if (!a || a.anio !== anio) out.push((a = { anio, cuotas: 0, intereses: 0, capital: 0, pendiente: 0 }));
    a.cuotas += f.cuota;
    a.intereses += f.intereses;
    a.capital += f.capital;
    a.pendiente = f.pendiente;
  }
  return out;
}

export const sumaIntereses = (filas: Cuota[]) => filas.reduce((s, f) => s + f.intereses, 0);

/** Capital pendiente tras `pagadas` cuotas a un tipo constante. */
export function pendienteTras(capital: number, tinAnual: number, meses: number, pagadas: number): number {
  const f = cuadro(capital, tinAnual, meses);
  if (pagadas <= 0) return capital;
  return f[Math.min(pagadas, f.length) - 1]?.pendiente ?? 0;
}

// ---------------------------------------------------------------------------------------------
// Impuestos y gastos de la compra

export type TipoVivienda = "usada" | "nueva";

export interface EntradaImpuestos {
  precio: number;
  ccaa: Ccaa;
  vivienda: TipoVivienda;
  /** Tipo de ITP (%) confirmado por el usuario en su administración tributaria para su caso (solo vivienda usada). */
  tipoConfirmado?: number;
}

export interface ResultadoImpuestos {
  /** Importe del impuesto principal (ITP, o IVA/IGIC/IPSI en obra nueva). */
  impuesto: number;
  /** AJD de la escritura de compra (solo obra nueva). */
  ajd: number;
  etiqueta: string;
  tipo: number;
  otrosGastos: number;
  total: number;
  /** Total como porcentaje del precio. */
  porcentaje: number;
}

export function impuestosCompra(e: EntradaImpuestos): ResultadoImpuestos {
  const c = CCAA[e.ccaa];
  const otrosGastos = gastosCompra(e.precio);
  if (e.vivienda === "nueva") {
    const nombre = e.ccaa === "canarias" ? "IGIC" : e.ccaa === "ceuta" || e.ccaa === "melilla" ? "IPSI" : "IVA";
    const impuesto = (e.precio * c.ivaNueva) / 100;
    const ajd = (e.precio * c.ajd) / 100;
    const total = impuesto + ajd + otrosGastos;
    return { impuesto, ajd, etiqueta: `${nombre} + AJD`, tipo: c.ivaNueva + c.ajd, otrosGastos, total, porcentaje: e.precio > 0 ? (total / e.precio) * 100 : 0 };
  }
  const confirmado = e.tipoConfirmado !== undefined && Number.isFinite(e.tipoConfirmado) && e.tipoConfirmado >= 0 && e.tipoConfirmado <= 25;
  const tipo = confirmado ? (e.tipoConfirmado as number) : c.itp;
  const impuesto = (e.precio * tipo) / 100;
  const total = impuesto + otrosGastos;
  return { impuesto, ajd: 0, etiqueta: confirmado ? "ITP con tipo confirmado" : "ITP", tipo, otrosGastos, total, porcentaje: e.precio > 0 ? (total / e.precio) * 100 : 0 };
}

// ---------------------------------------------------------------------------------------------
// Amortización anticipada

export interface EntradaAmortizacion {
  capitalPendiente: number;
  tin: number;
  anosRestantes: number;
  importe: number;
  /** Comisión sobre el importe amortizado, en %. */
  comision: number;
}

export interface Opcion {
  cuota: number;
  meses: number;
  intereses: number;
  /** Intereses que te ahorras frente a no amortizar. */
  ahorroBruto: number;
  comision: number;
  /** Ahorro de intereses menos la comisión. */
  ahorroNeto: number;
}

export interface ResultadoAmortizacion {
  valido: boolean;
  cuotaActual: number;
  mesesActuales: number;
  interesesActuales: number;
  reducirPlazo: Opcion;
  reducirCuota: Opcion;
}

export function amortizacionAnticipada(e: EntradaAmortizacion): ResultadoAmortizacion {
  const meses = Math.max(1, Math.round(e.anosRestantes * 12));
  const cuotaActual = cuotaMensual(e.capitalPendiente, e.tin, meses);
  const interesesActuales = sumaIntereses(cuadro(e.capitalPendiente, e.tin, meses));
  const importe = Math.min(Math.max(e.importe, 0), e.capitalPendiente);
  const nuevoCapital = e.capitalPendiente - importe;
  const comision = (importe * e.comision) / 100;
  const vacio: Opcion = { cuota: cuotaActual, meses, intereses: interesesActuales, ahorroBruto: 0, comision: 0, ahorroNeto: 0 };
  if (e.capitalPendiente <= 0 || importe <= 0) return { valido: false, cuotaActual, mesesActuales: meses, interesesActuales, reducirPlazo: vacio, reducirCuota: vacio };

  // Mantener la cuota y acortar el plazo: se simula mes a mes hasta liquidar el capital.
  const r = e.tin / 1200;
  let saldo = nuevoCapital;
  let mesesPlazo = 0;
  let interesesPlazo = 0;
  while (saldo > 0.005 && mesesPlazo < meses + 1) {
    const int = saldo * r;
    saldo -= Math.min(saldo, cuotaActual - int);
    interesesPlazo += int;
    mesesPlazo++;
  }
  // Mantener el plazo y bajar la cuota.
  const cuotaNueva = cuotaMensual(nuevoCapital, e.tin, meses);
  const interesesCuota = sumaIntereses(cuadro(nuevoCapital, e.tin, meses));

  return {
    valido: true,
    cuotaActual,
    mesesActuales: meses,
    interesesActuales,
    reducirPlazo: { cuota: cuotaActual, meses: mesesPlazo, intereses: interesesPlazo, ahorroBruto: interesesActuales - interesesPlazo, comision, ahorroNeto: interesesActuales - interesesPlazo - comision },
    reducirCuota: { cuota: cuotaNueva, meses, intereses: interesesCuota, ahorroBruto: interesesActuales - interesesCuota, comision, ahorroNeto: interesesActuales - interesesCuota - comision },
  };
}

/** Límites legales de la comisión por amortización anticipada (Ley 5/2019), orientativos. */
export const COMISIONES = [
  { id: "0", etiqueta: "Sin comisión (variable pasados 5 años, o pactada sin comisión)", valor: 0 },
  { id: "015", etiqueta: "0,15 % (variable, si el contrato la fija a 5 años)", valor: 0.15 },
  { id: "025", etiqueta: "0,25 % (variable, primeros 3 años)", valor: 0.25 },
  { id: "15", etiqueta: "1,5 % (fija, a partir del año 11)", valor: 1.5 },
  { id: "2", etiqueta: "2 % (fija, primeros 10 años)", valor: 2 },
] as const;

// ---------------------------------------------------------------------------------------------
// Comparador fija / variable / mixta

export interface EntradaComparador {
  capital: number;
  anos: number;
  tinFijo: number;
  euribor: number;
  diferencial: number;
  tinMixtaInicial: number;
  anosFijosMixta: number;
  diferencialMixta: number;
}

export interface Escenario {
  id: "fija" | "variable" | "mixta";
  nombre: string;
  descripcion: string;
  cuotaInicial: number;
  intereses: number;
  total: number;
  /** Cuota a partir del año 6 con el euríbor sin cambios, +1 y +2 puntos (solo variable y mixta). */
  stress: { sube: number; cuota: number }[] | null;
  anioStress: number;
}

function tramosMixtos(e: EntradaComparador) {
  const meses = Math.round(e.anos * 12);
  const mesesFijos = Math.min(Math.round(e.anosFijosMixta * 12), meses);
  const tinDespues = e.euribor + e.diferencialMixta;
  const filas1 = cuadro(e.capital, e.tinMixtaInicial, meses).slice(0, mesesFijos);
  const pendiente = filas1.length ? filas1[filas1.length - 1].pendiente : e.capital;
  return { meses, mesesFijos, tinDespues, filas1, pendiente };
}

export function compararTipos(e: EntradaComparador): Escenario[] {
  const meses = Math.round(e.anos * 12);
  const tinVar = e.euribor + e.diferencial;

  const filasFija = cuadro(e.capital, e.tinFijo, meses);
  const filasVar = cuadro(e.capital, tinVar, meses);

  const tm = tramosMixtos(e);
  const interesesMixta = sumaIntereses(tm.filas1) + (tm.mesesFijos < meses ? sumaIntereses(cuadro(tm.pendiente, tm.tinDespues, meses - tm.mesesFijos)) : 0);

  // Estrés de la variable: tras 5 años pagando al tipo inicial, el euríbor sube y se recalcula la cuota.
  const anioStress = 6;
  const mesesAntes = 60;
  const pendienteVar = pendienteTras(e.capital, tinVar, meses, mesesAntes);
  const stressVar = [0, 1, 2].map((sube) => ({ sube, cuota: cuotaMensual(pendienteVar, tinVar + sube, Math.max(1, meses - mesesAntes)) }));
  const stressMixta = [0, 1, 2].map((sube) => ({ sube, cuota: cuotaMensual(tm.pendiente, tm.tinDespues + sube, Math.max(1, meses - tm.mesesFijos)) }));

  return [
    {
      id: "fija", nombre: "Tipo fijo", descripcion: `El mismo TIN (${e.tinFijo.toString().replace(".", ",")} %) durante todo el plazo.`,
      cuotaInicial: cuotaMensual(e.capital, e.tinFijo, meses), intereses: sumaIntereses(filasFija), total: e.capital + sumaIntereses(filasFija), stress: null, anioStress,
    },
    {
      id: "variable", nombre: "Tipo variable", descripcion: `Euríbor (${e.euribor.toString().replace(".", ",")} %) más un diferencial del ${e.diferencial.toString().replace(".", ",")} %, con el euríbor constante en el cálculo base.`,
      cuotaInicial: cuotaMensual(e.capital, tinVar, meses), intereses: sumaIntereses(filasVar), total: e.capital + sumaIntereses(filasVar), stress: meses > mesesAntes ? stressVar : null, anioStress,
    },
    {
      id: "mixta", nombre: "Tipo mixto", descripcion: `${e.tinMixtaInicial.toString().replace(".", ",")} % los primeros ${e.anosFijosMixta} años y después euríbor más ${e.diferencialMixta.toString().replace(".", ",")} %.`,
      cuotaInicial: cuotaMensual(e.capital, e.tinMixtaInicial, meses), intereses: interesesMixta, total: e.capital + interesesMixta,
      stress: tm.mesesFijos < meses ? stressMixta : null, anioStress: e.anosFijosMixta + 1,
    },
  ];
}

// ---------------------------------------------------------------------------------------------
// TAE y comparación de ofertas

export interface EntradaOferta {
  /** Tipo de interés nominal anual, en %. */
  tin: number;
  /** Comisión de apertura, en % del capital. */
  apertura: number;
  /** Otros gastos iniciales que entran en la TAE (tasación, estudio...), en euros. */
  gastosIniciales: number;
  /** Coste anual de los productos que exige la oferta (seguros, plan, cuenta...), en euros. */
  costeAnual: number;
}

export interface ResultadoOferta {
  cuota: number;
  /** Cuota del préstamo más la parte mensual de los productos vinculados. */
  cuotaConProductos: number;
  tae: number;
  intereses: number;
  /** Comisión, gastos iniciales y productos vinculados durante todo el plazo. */
  otrosCostes: number;
  /** Intereses más otros costes. */
  costeTotal: number;
}

/** TAE por equivalencia financiera: lo recibido menos los gastos iniciales iguala el valor actual de los pagos mensuales. */
export function calcularOferta(capital: number, anos: number, o: EntradaOferta): ResultadoOferta {
  const meses = Math.max(1, Math.round(anos * 12));
  const cuota = cuotaMensual(capital, o.tin, meses);
  const mensualProductos = o.costeAnual / 12;
  const inicial = (capital * o.apertura) / 100 + o.gastosIniciales;
  const pago = cuota + mensualProductos;
  const recibido = capital - inicial;
  const intereses = sumaIntereses(cuadro(capital, o.tin, meses));
  const otrosCostes = inicial + mensualProductos * meses;
  let tae = 0;
  if (capital > 0 && recibido > 0 && pago > 0) {
    const valorActual = (r: number) => (r === 0 ? pago * meses : (pago * (1 - Math.pow(1 + r, -meses))) / r);
    let lo = 0, hi = 0.05;
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      if (valorActual(mid) > recibido) lo = mid; else hi = mid;
    }
    tae = (Math.pow(1 + (lo + hi) / 2, 12) - 1) * 100;
  }
  return { cuota, cuotaConProductos: pago, tae, intereses, otrosCostes, costeTotal: intereses + otrosCostes };
}

// ---------------------------------------------------------------------------------------------
// ¿Compensa cambiar de hipoteca?

export interface EntradaCambio {
  capitalPendiente: number;
  tinActual: number;
  anosRestantes: number;
  tinNuevo: number;
  /** Comisión o compensación que cobra el banco actual, en % del capital pendiente. */
  comision: number;
  /** Otros costes del cambio (tasación, notaría, registro, gestoría), en euros. */
  otrosCostes: number;
}

export interface ResultadoCambio {
  valido: boolean;
  cuotaActual: number;
  cuotaNueva: number;
  ahorroMensual: number;
  interesesActuales: number;
  interesesNuevos: number;
  ahorroIntereses: number;
  costes: number;
  ahorroNeto: number;
  /** Meses de cuota ahorrada necesarios para cubrir los costes; null si no hay ahorro mensual. */
  mesesRecuperar: number | null;
  meses: number;
}

export function cambioHipoteca(e: EntradaCambio): ResultadoCambio {
  const meses = Math.max(1, Math.round(e.anosRestantes * 12));
  const cuotaActual = cuotaMensual(e.capitalPendiente, e.tinActual, meses);
  const cuotaNueva = cuotaMensual(e.capitalPendiente, e.tinNuevo, meses);
  const interesesActuales = sumaIntereses(cuadro(e.capitalPendiente, e.tinActual, meses));
  const interesesNuevos = sumaIntereses(cuadro(e.capitalPendiente, e.tinNuevo, meses));
  const costes = (e.capitalPendiente * e.comision) / 100 + Math.max(0, e.otrosCostes);
  const ahorroMensual = cuotaActual - cuotaNueva;
  const ahorroIntereses = interesesActuales - interesesNuevos;
  return {
    valido: e.capitalPendiente > 0,
    cuotaActual, cuotaNueva, ahorroMensual, interesesActuales, interesesNuevos, ahorroIntereses, costes,
    ahorroNeto: ahorroIntereses - costes,
    mesesRecuperar: ahorroMensual > 0.005 ? Math.ceil(costes / ahorroMensual) : null,
    meses,
  };
}

// ---------------------------------------------------------------------------------------------
// Comprar o alquilar (comparación con hipótesis explícitas)

export interface EntradaCompraAlquiler {
  precio: number;
  /** % del precio que aportas de entrada. */
  entradaPct: number;
  tin: number;
  anosHipoteca: number;
  ccaa: Ccaa;
  alquilerMensual: number;
  /** Subida anual del alquiler, en %. */
  subidaAlquiler: number;
  /** IBI, comunidad, seguro y mantenimiento, en % anual del precio. */
  gastosPropietario: number;
  /** Variación anual del precio de la vivienda, en %. */
  variacionPrecio: number;
  /** Rentabilidad anual neta del dinero que no inviertes en la vivienda, en %. */
  rentabilidadAhorro: number;
  /** Gastos de venta (agencia, plusvalía...), en % del precio de venta. */
  gastosVenta: number;
  horizonteAnos: number;
}

export interface ResultadoCompraAlquiler {
  /** Dinero que sale menos lo que se recupera al vender, a lo largo del horizonte. */
  costeComprar: number;
  /** Alquileres pagados menos lo que rinde el dinero de la entrada y los gastos de compra. */
  costeAlquilar: number;
  valorFinal: number;
  deudaPendiente: number;
}

export function compraVsAlquiler(e: EntradaCompraAlquiler): ResultadoCompraAlquiler {
  const meses = Math.round(e.horizonteAnos * 12);
  const plazo = Math.round(e.anosHipoteca * 12);
  const entrada = (e.precio * e.entradaPct) / 100;
  const prestamo = e.precio - entrada;
  const gastos = impuestosCompra({ precio: e.precio, ccaa: e.ccaa, vivienda: "usada" }).total;
  const cuota = cuotaMensual(prestamo, e.tin, plazo);
  const pagadas = Math.min(meses, plazo);
  const deudaPendiente = pendienteTras(prestamo, e.tin, plazo, pagadas);
  const valorFinal = e.precio * Math.pow(1 + e.variacionPrecio / 100, e.horizonteAnos);
  const mantener = (e.precio * e.gastosPropietario) / 100 * e.horizonteAnos;
  const recuperado = valorFinal * (1 - e.gastosVenta / 100) - deudaPendiente;
  const costeComprar = entrada + gastos + cuota * pagadas + mantener - recuperado;

  let alquileres = 0;
  for (let m = 0; m < meses; m++) alquileres += e.alquilerMensual * Math.pow(1 + e.subidaAlquiler / 100, Math.floor(m / 12));
  const ahorrado = entrada + gastos;
  const rendimiento = ahorrado * (Math.pow(1 + e.rentabilidadAhorro / 100, e.horizonteAnos) - 1);
  return { costeComprar, costeAlquilar: alquileres - rendimiento, valorFinal, deudaPendiente };
}

// ---------------------------------------------------------------------------------------------
// Catálogo de herramientas (para el índice, la navegación y los enlaces entre páginas)

export interface Herramienta {
  slug: string;
  titulo: string;
  corto: string;
  descripcion: string;
}

export const HERRAMIENTAS: Herramienta[] = [
  { slug: "impuestos-compra-vivienda", titulo: "Calculadora de impuestos y gastos de la compra", corto: "Impuestos de la compra", descripcion: "ITP, IVA y AJD según tu comunidad, más notaría, registro y tasación, y en qué comunidad pagarías menos con tu precio." },
  { slug: "amortizacion-anticipada", titulo: "Calculadora de amortización anticipada", corto: "Amortizar la hipoteca", descripcion: "Compara reducir la cuota o el plazo, cuánto interés te ahorras y si compensa la comisión." },
  { slug: "comparador-tipos-hipoteca", titulo: "Comparador de hipoteca fija, variable y mixta", corto: "Fija, variable o mixta", descripcion: "Cuota, intereses totales y qué pasaría con tu cuota si el euríbor sube uno o dos puntos." },
  { slug: "cuadro-amortizacion-hipoteca", titulo: "Calculadora de cuota y cuadro de amortización", corto: "Calcular cuota hipotecaria", descripcion: "Calcula la cuota con importe, TIN y plazo. Compara plazos, consulta capital e intereses y descarga el cuadro completo en CSV." },
  { slug: "calculadora-tae-hipoteca", titulo: "Calculadora de TAE y comparador de dos ofertas", corto: "TAE y comparar ofertas", descripcion: "Calcula la TAE de una oferta con sus comisiones y productos vinculados y compara cuál sale más barata en total." },
  { slug: "cambiar-hipoteca-compensa", titulo: "¿Compensa cambiar de hipoteca? Simulador de subrogación", corto: "¿Compensa cambiar de hipoteca?", descripcion: "Ahorro mensual y total al pasar a un tipo más bajo, costes del cambio y en cuántos meses los recuperas." },
];

/** Guía → herramienta que más ayuda a ponerla en práctica. */
export const HERRAMIENTA_DE_GUIA: Record<string, string> = {
  "impuestos-compra-vivienda-itp-iva-ajd": "impuestos-compra-vivienda",
  "gastos-comprar-vivienda": "impuestos-compra-vivienda",
  "cuanto-ahorrar-entrada-hipoteca": "impuestos-compra-vivienda",
  "hipoteca-obra-nueva": "impuestos-compra-vivienda",
  "hipoteca-jovenes-ayudas-aval": "impuestos-compra-vivienda",
  "amortizar-hipoteca-cuota-o-plazo": "amortizacion-anticipada",
  "comision-amortizacion-anticipada-hipoteca": "amortizacion-anticipada",
  "hipoteca-fija-variable-mixta": "comparador-tipos-hipoteca",
  "que-es-el-euribor": "comparador-tipos-hipoteca",
  "tin-tae-diferencias": "calculadora-tae-hipoteca",
  "productos-vinculados-bonificaciones-hipoteca": "calculadora-tae-hipoteca",
  "fein-fiae-oferta-vinculante": "calculadora-tae-hipoteca",
  "cuota-hipoteca-ejemplos-importe-plazo": "cuadro-amortizacion-hipoteca",
  "hipoteca-mayores-de-45-anos": "cuadro-amortizacion-hipoteca",
  "subrogacion-novacion-hipoteca": "cambiar-hipoteca-compensa",
  "hipoteca-80-90-100-financiacion": "impuestos-compra-vivienda",
  "comprar-o-alquilar-con-numeros": "cuadro-amortizacion-hipoteca",
  "que-casa-me-puedo-permitir": "cuadro-amortizacion-hipoteca",
  "proceso-firma-hipoteca-notaria": "cuadro-amortizacion-hipoteca",
  "arras-contrato-reserva-compra": "impuestos-compra-vivienda",
  "documentacion-pedir-hipoteca": "calculadora-tae-hipoteca",
};
