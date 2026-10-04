// Datos de referencia de la calculadora. Todo lo que cambia con el mercado está aquí para
// poder actualizarlo sin tocar la lógica. Revisar antes de publicar y cada pocos meses.

/** Euríbor utilizado como hipótesis de simulación; no es una cotización actual verificada. */
export const EURIBOR = 2.91;

/** Tipos de ejemplo (TIN %), editables; no representan ofertas comerciales verificadas. */
export const TIPOS = {
  fijo: 2.5,
  diferencialVariable: 0.55,
  mixtoInicial: 1.74,
  aniosFijosMixta: 5,
  diferencialMixta: 0.61,
};

/** Criterios habituales de los bancos españoles. */
export const CRITERIOS = {
  /** Porcentaje máximo del precio que financia el banco. */
  ltv: { habitual: 0.8, segunda: 0.7 },
  /** Cuota máxima sobre los ingresos netos (incluidas otras deudas). */
  esfuerzoMax: { indefinido: 0.35, funcionario: 0.35, temporal: 0.3, autonomo: 0.3 },
  /** Por debajo de este esfuerzo la operación se considera muy sólida. */
  esfuerzoComodo: 0.3,
  /** Edad máxima al terminar de pagar. */
  edadFin: 75,
  plazoMax: 40,
  plazoMin: 5,
};

/** Gastos de compraventa aproximados (notaría y registro de la compra, gestoría y tasación). */
export const GASTOS = {
  notaria: { pct: 0.003, min: 700 },
  registro: { pct: 0.0015, min: 400 },
  gestoria: 400,
  tasacion: 400,
};

export type Ccaa =
  | "andalucia" | "aragon" | "asturias" | "baleares" | "canarias" | "cantabria"
  | "castilla-la-mancha" | "castilla-y-leon" | "cataluna" | "valenciana" | "extremadura"
  | "galicia" | "madrid" | "murcia" | "navarra" | "pais-vasco" | "rioja" | "ceuta" | "melilla";

interface DatosCcaa {
  nombre: string;
  /** ITP general de vivienda usada (%). En varias comunidades sube por tramos en importes altos. */
  itp: number;
  /** ITP reducido para jóvenes (%), con requisitos de edad, ingresos y precio según la comunidad. */
  itpJoven: number;
  /** AJD de la escritura de compra en obra nueva (%). */
  ajd: number;
  /** Impuesto indirecto de la obra nueva (%): IVA 10 %, IGIC en Canarias, IPSI en Ceuta y Melilla. */
  ivaNueva: number;
}

/** Referencias fiscales orientativas: verificar con cada administración antes de publicar actualizaciones. */
export const CCAA: Record<Ccaa, DatosCcaa> = {
  andalucia: { nombre: "Andalucía", itp: 7, itpJoven: 3.5, ajd: 1.2, ivaNueva: 10 },
  aragon: { nombre: "Aragón", itp: 8, itpJoven: 7, ajd: 1.5, ivaNueva: 10 },
  asturias: { nombre: "Asturias", itp: 8, itpJoven: 4, ajd: 1.2, ivaNueva: 10 },
  baleares: { nombre: "Illes Balears", itp: 8, itpJoven: 2, ajd: 1.2, ivaNueva: 10 },
  canarias: { nombre: "Canarias", itp: 6.5, itpJoven: 4, ajd: 0.75, ivaNueva: 6.5 },
  cantabria: { nombre: "Cantabria", itp: 7, itpJoven: 5, ajd: 1.5, ivaNueva: 10 },
  "castilla-la-mancha": { nombre: "Castilla-La Mancha", itp: 9, itpJoven: 3, ajd: 1.25, ivaNueva: 10 },
  "castilla-y-leon": { nombre: "Castilla y León", itp: 8, itpJoven: 4, ajd: 1.5, ivaNueva: 10 },
  cataluna: { nombre: "Cataluña", itp: 10, itpJoven: 5, ajd: 1.5, ivaNueva: 10 },
  valenciana: { nombre: "Comunitat Valenciana", itp: 9, itpJoven: 6, ajd: 1.4, ivaNueva: 10 },
  extremadura: { nombre: "Extremadura", itp: 8, itpJoven: 4, ajd: 1.5, ivaNueva: 10 },
  galicia: { nombre: "Galicia", itp: 8, itpJoven: 3, ajd: 1.5, ivaNueva: 10 },
  madrid: { nombre: "Comunidad de Madrid", itp: 6, itpJoven: 4, ajd: 0.75, ivaNueva: 10 },
  murcia: { nombre: "Región de Murcia", itp: 7.75, itpJoven: 3, ajd: 1.5, ivaNueva: 10 },
  navarra: { nombre: "Navarra", itp: 6, itpJoven: 5, ajd: 0.5, ivaNueva: 10 },
  "pais-vasco": { nombre: "País Vasco", itp: 4, itpJoven: 2.5, ajd: 0.5, ivaNueva: 10 },
  rioja: { nombre: "La Rioja", itp: 7, itpJoven: 4, ajd: 1, ivaNueva: 10 },
  ceuta: { nombre: "Ceuta", itp: 3, itpJoven: 3, ajd: 0.5, ivaNueva: 4 },
  melilla: { nombre: "Melilla", itp: 3, itpJoven: 3, ajd: 0.5, ivaNueva: 4 },
};

export interface Provincia {
  nombre: string;
  ccaa: Ccaa;
  /**
   * Precio medio aproximado de la vivienda usada (€/m², 2026). Es una estimación orientativa
   * para traducir el presupuesto a metros: sustituir por el informe mensual de idealista o del
   * Notariado antes de publicar.
   */
  m2: number;
}

export const PROVINCIAS: Provincia[] = [
  { nombre: "A Coruña", ccaa: "galicia", m2: 2050 },
  { nombre: "Albacete", ccaa: "castilla-la-mancha", m2: 1350 },
  { nombre: "Alicante", ccaa: "valenciana", m2: 2950 },
  { nombre: "Almería", ccaa: "andalucia", m2: 1750 },
  { nombre: "Álava", ccaa: "pais-vasco", m2: 3100 },
  { nombre: "Asturias", ccaa: "asturias", m2: 2000 },
  { nombre: "Ávila", ccaa: "castilla-y-leon", m2: 1250 },
  { nombre: "Badajoz", ccaa: "extremadura", m2: 1050 },
  { nombre: "Barcelona", ccaa: "cataluna", m2: 4100 },
  { nombre: "Bizkaia", ccaa: "pais-vasco", m2: 3600 },
  { nombre: "Burgos", ccaa: "castilla-y-leon", m2: 1650 },
  { nombre: "Cáceres", ccaa: "extremadura", m2: 1050 },
  { nombre: "Cádiz", ccaa: "andalucia", m2: 2500 },
  { nombre: "Cantabria", ccaa: "cantabria", m2: 2350 },
  { nombre: "Castellón", ccaa: "valenciana", m2: 1750 },
  { nombre: "Ceuta", ccaa: "ceuta", m2: 2300 },
  { nombre: "Ciudad Real", ccaa: "castilla-la-mancha", m2: 800 },
  { nombre: "Córdoba", ccaa: "andalucia", m2: 1550 },
  { nombre: "Cuenca", ccaa: "castilla-la-mancha", m2: 910 },
  { nombre: "Gipuzkoa", ccaa: "pais-vasco", m2: 4600 },
  { nombre: "Girona", ccaa: "cataluna", m2: 2800 },
  { nombre: "Granada", ccaa: "andalucia", m2: 2050 },
  { nombre: "Guadalajara", ccaa: "castilla-la-mancha", m2: 1750 },
  { nombre: "Huelva", ccaa: "andalucia", m2: 1750 },
  { nombre: "Huesca", ccaa: "aragon", m2: 1600 },
  { nombre: "Illes Balears", ccaa: "baleares", m2: 5600 },
  { nombre: "Jaén", ccaa: "andalucia", m2: 880 },
  { nombre: "La Rioja", ccaa: "rioja", m2: 1750 },
  { nombre: "Las Palmas", ccaa: "canarias", m2: 3000 },
  { nombre: "León", ccaa: "castilla-y-leon", m2: 1300 },
  { nombre: "Lleida", ccaa: "cataluna", m2: 1500 },
  { nombre: "Lugo", ccaa: "galicia", m2: 1150 },
  { nombre: "Madrid", ccaa: "madrid", m2: 5050 },
  { nombre: "Málaga", ccaa: "andalucia", m2: 4300 },
  { nombre: "Melilla", ccaa: "melilla", m2: 2100 },
  { nombre: "Murcia", ccaa: "murcia", m2: 1650 },
  { nombre: "Navarra", ccaa: "navarra", m2: 2150 },
  { nombre: "Ourense", ccaa: "galicia", m2: 1250 },
  { nombre: "Palencia", ccaa: "castilla-y-leon", m2: 1300 },
  { nombre: "Pontevedra", ccaa: "galicia", m2: 2150 },
  { nombre: "Salamanca", ccaa: "castilla-y-leon", m2: 1850 },
  { nombre: "Santa Cruz de Tenerife", ccaa: "canarias", m2: 3200 },
  { nombre: "Segovia", ccaa: "castilla-y-leon", m2: 1750 },
  { nombre: "Sevilla", ccaa: "andalucia", m2: 2100 },
  { nombre: "Soria", ccaa: "castilla-y-leon", m2: 1350 },
  { nombre: "Tarragona", ccaa: "cataluna", m2: 2100 },
  { nombre: "Teruel", ccaa: "aragon", m2: 1050 },
  { nombre: "Toledo", ccaa: "castilla-la-mancha", m2: 1250 },
  { nombre: "Valencia", ccaa: "valenciana", m2: 2450 },
  { nombre: "Valladolid", ccaa: "castilla-y-leon", m2: 1850 },
  { nombre: "Zamora", ccaa: "castilla-y-leon", m2: 1150 },
  { nombre: "Zaragoza", ccaa: "aragon", m2: 2050 },
];

export function provincia(nombre: string): Provincia {
  return PROVINCIAS.find((p) => p.nombre === nombre) ?? PROVINCIAS.find((p) => p.nombre === "Madrid")!;
}
