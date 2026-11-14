// Cifras de los ejemplos de las guías largas. Salen del mismo motor que las herramientas,
// de modo que el texto, las tablas y las figuras de una guía nunca discrepan.
import { calcularOferta, cuadro, cuadroAnual, cuotaMensual, impuestosCompra, pendienteTras, sumaIntereses } from "@/lib/herramientas";
import { CCAA } from "@/lib/hipoteca/datos";

// --- Cómo se reparte la cuota ------------------------------------------------------------------
const C = { capital: 150000, tin: 3, anos: 25 };
const filasC = cuadro(C.capital, C.tin, C.anos * 12);
const anualC = cuadroAnual(filasC);
export const EJ_CUOTA = {
  ...C,
  cuota: filasC[0].cuota,
  intereses1: filasC[0].intereses,
  capital1: filasC[0].capital,
  pctIntereses1: (filasC[0].intereses / filasC[0].cuota) * 100,
  interesesTotales: sumaIntereses(filasC),
  anual: anualC,
  /** Primer mes en que la parte de capital supera a la de intereses. */
  mesCruce: filasC.find((f) => f.capital > f.intereses)!.mes,
  /** Mes en el que el capital pendiente baja de la mitad. */
  mesMitad: filasC.find((f) => f.pendiente <= C.capital / 2)!.mes,
};

export const EJ_PLAZOS = [15, 20, 25, 30].map((anos) => {
  const cuota = cuotaMensual(C.capital, C.tin, anos * 12);
  return { anos, cuota, intereses: cuota * anos * 12 - C.capital };
});

export const EJ_ESTRES = [2.5, 3, 3.5, 4, 5].map((tin) => ({ tin, cuota: cuotaMensual(160000, tin, 300) }));

// --- Hipoteca denegada: el ratio de endeudamiento ---------------------------------------------------
const D = { ingresos: 2600, deudas: 250, capital: 160000, tin: 3, anos: 25 };
const cD = (cap: number, anos: number) => cuotaMensual(cap, D.tin, anos * 12);
export const EJ_DENEGADA = {
  ...D,
  cuotaBase: cD(D.capital, D.anos),
  escenarios: [
    { nombre: "Situación de partida", detalle: "160.000 € a 25 años y 250 € al mes de otras deudas", cuota: cD(160000, 25), deudas: 250, ingresos: 2600 },
    { nombre: "Cancelas las otras deudas", detalle: "Mismo préstamo, sin la cuota de 250 €", cuota: cD(160000, 25), deudas: 0, ingresos: 2600 },
    { nombre: "Alargas el plazo a 30 años", detalle: "Cuota más baja, más intereses en total", cuota: cD(160000, 30), deudas: 250, ingresos: 2600 },
    { nombre: "Entra un segundo titular", detalle: "Sumas 1.200 € netos al mes de ingresos", cuota: cD(160000, 25), deudas: 250, ingresos: 3800 },
    { nombre: "Pides 20.000 € menos", detalle: "Aportas más entrada: préstamo de 140.000 €", cuota: cD(140000, 25), deudas: 250, ingresos: 2600 },
  ].map((e) => ({ ...e, ratio: ((e.cuota + e.deudas) / e.ingresos) * 100 })),
};

// --- Comparar ofertas ----------------------------------------------------------------------------------
export const EJ_OFERTAS_BASE = { capital: 160000, anos: 25 };
export const EJ_OFERTAS = [
  { id: "A", nombre: "Oferta A · sin vinculaciones", tin: 3.1, apertura: 0, gastosIniciales: 0, costeAnual: 0, nota: "Tipo más alto, sin seguros ni comisiones" },
  { id: "B", nombre: "Oferta B · muy bonificada", tin: 2.45, apertura: 0, gastosIniciales: 0, costeAnual: 780, nota: "Tipo más bajo, con 780 € al año de productos" },
  { id: "C", nombre: "Oferta C · fija con comisión", tin: 2.85, apertura: 0.5, gastosIniciales: 400, costeAnual: 0, nota: "Comisión de apertura del 0,5 % y 400 € de gastos" },
].map((o) => ({ ...o, r: calcularOferta(EJ_OFERTAS_BASE.capital, EJ_OFERTAS_BASE.anos, o) }));

// --- Vender para comprar ---------------------------------------------------------------------------------
const V = { precioVenta: 220000, capitalInicial: 150000, tin: 3, anos: 25, anosPagados: 8, precioCompra: 280000 };
const pendiente = pendienteTras(V.capitalInicial, V.tin, V.anos * 12, V.anosPagados * 12);
const gastosCompra = impuestosCompra({ precio: V.precioCompra, ccaa: "madrid", vivienda: "usada", joven: false });
export const EJ_VENDER = {
  ...V,
  pendiente,
  /** Dinero que queda en el bolsillo al vender y cancelar la hipoteca, antes de comisiones e impuestos de la venta. */
  liquido: V.precioVenta - pendiente,
  gastosCompra: gastosCompra.total,
  itp: gastosCompra.impuesto,
  entradaMinima: V.precioCompra * 0.2,
  necesarioSinPuente: V.precioCompra * 0.2 + gastosCompra.total,
  prestamoCompra: V.precioCompra * 0.8,
  cuotaNueva: cuotaMensual(V.precioCompra * 0.8, 3, 300),
  cuotaVieja: cuotaMensual(V.capitalInicial, V.tin, V.anos * 12),
};

// --- Ayuda familiar para la entrada -------------------------------------------------------------------------
const AF = { precio: 200000, ahorros: 25000, ayuda: 20000 };
const gastosAF = impuestosCompra({ precio: AF.precio, ccaa: "madrid", vivienda: "usada", joven: false });
export const EJ_AYUDA = {
  ...AF,
  entrada20: AF.precio * 0.2,
  gastos: gastosAF.total,
  necesario: AF.precio * 0.2 + gastosAF.total,
  faltaSinAyuda: AF.precio * 0.2 + gastosAF.total - AF.ahorros,
  nombreCcaa: CCAA.madrid.nombre,
  cuota80: cuotaMensual(AF.precio * 0.8, 3, 300),
  cuota90: cuotaMensual(AF.precio * 0.9, 3, 300),
};

// --- Presupuesto mensual con hipoteca -------------------------------------------------------------------------
const P = { ingresos: 2800, prestamo: 152000 };
const cuotaP = cuotaMensual(P.prestamo, 3, 300);
export const EJ_PRESUPUESTO = {
  ...P,
  cuota: cuotaP,
  partidas: [
    { id: "hipoteca", nombre: "Cuota de la hipoteca", importe: cuotaP, nota: "152.000 € al 3 % a 25 años" },
    { id: "vivienda", nombre: "Comunidad, IBI y seguro de hogar", importe: 130, nota: "Supuesto: 60 € + 45 € + 25 € al mes" },
    { id: "suministros", nombre: "Luz, agua, gas e internet", importe: 160, nota: "Supuesto de un hogar de dos personas" },
    { id: "comida", nombre: "Comida y hogar", importe: 480, nota: "Supuesto" },
    { id: "transporte", nombre: "Transporte", importe: 180, nota: "Supuesto: un coche pequeño o transporte público" },
    { id: "ocio", nombre: "Ocio, ropa y otros gastos", importe: 380, nota: "Supuesto" },
    { id: "imprevistos", nombre: "Imprevistos y mantenimiento", importe: 150, nota: "Reparaciones, derramas, dentista…" },
  ].map((p) => ({ ...p })),
};
export const EJ_PRESUPUESTO_SOBRA = EJ_PRESUPUESTO.ingresos - EJ_PRESUPUESTO.partidas.reduce((s, p) => s + p.importe, 0);

/** Diferencia entre dos importes tal como se muestran (redondeados), para que el texto coincida con las tablas. */
export const dif = (a: number, b: number) => Math.round(a) - Math.round(b);
