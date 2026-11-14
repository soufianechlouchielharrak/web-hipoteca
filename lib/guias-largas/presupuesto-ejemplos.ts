// Supuestos educativos explícitos: el 7 % de impuesto NO representa el tipo de una comunidad.
// Texto, figuras y tablas comparten estos cálculos y el motor de la calculadora.
import { DATOS_INICIALES, gastosCompra, precioMaximo } from "@/lib/hipoteca/calculo";
import { cuotaMensual } from "@/lib/herramientas";

export const SUPUESTOS_COMPRA = { financiacion: 0.8, impuesto: 0.07, reserva: 8000, tin: 3, plazo: 30 };

export function ahorroCompra(precio: number) {
  const entrada = precio * (1 - SUPUESTOS_COMPRA.financiacion);
  const impuestos = precio * SUPUESTOS_COMPRA.impuesto;
  const gastos = gastosCompra(precio);
  const firma = entrada + impuestos + gastos;
  return { precio, entrada, impuestos, gastos, firma, objetivo: firma + SUPUESTOS_COMPRA.reserva };
}

export const EJ_AHORRO_COMPRA = ahorroCompra(200000);
export const EJ_AHORRO_PRECIOS = [150000, 200000, 250000, 300000].map(ahorroCompra);
export const EJ_PLAN_AHORRO = [300, 500, 800, 1000].map((mensual) => ({
  mensual, inicial: 30000, falta: EJ_AHORRO_COMPRA.objetivo - 30000,
  meses: Math.ceil((EJ_AHORRO_COMPRA.objetivo - 30000) / mensual),
}));

const base = { ...DATOS_INICIALES, ingresos: 3000, ahorros: 70000 - SUPUESTOS_COMPRA.reserva, deudas: 200, edad: 34, plazo: SUPUESTOS_COMPRA.plazo, tinFijo: SUPUESTOS_COMPRA.tin };
const ajustes = { impuesto: SUPUESTOS_COMPRA.impuesto, ltv: SUPUESTOS_COMPRA.financiacion };
export const EJ_CAPACIDAD = [
  { nombre: "Caso base", datos: base },
  { nombre: "500 € más de ingresos al mes", datos: { ...base, ingresos: 3500 } },
  { nombre: "30.000 € más de ahorro", datos: { ...base, ahorros: base.ahorros + 30000 } },
  { nombre: "Sin la cuota de 200 € de otras deudas", datos: { ...base, deudas: 0 } },
].map((caso) => ({ ...caso, resultado: precioMaximo(caso.datos, ajustes) }));

export const EJ_CUOTA_COMPRA = {
  prestamo: EJ_AHORRO_COMPRA.precio * SUPUESTOS_COMPRA.financiacion,
  cuota: cuotaMensual(EJ_AHORRO_COMPRA.precio * SUPUESTOS_COMPRA.financiacion, SUPUESTOS_COMPRA.tin, SUPUESTOS_COMPRA.plazo * 12),
  cuotaEstres: cuotaMensual(EJ_AHORRO_COMPRA.precio * SUPUESTOS_COMPRA.financiacion, 4.5, SUPUESTOS_COMPRA.plazo * 12),
  margen: base.ingresos * 0.35 - base.deudas,
};

export function duracionAhorro(meses: number) {
  const anos = Math.floor(meses / 12), resto = meses % 12;
  return [anos ? `${anos} ${anos === 1 ? "año" : "años"}` : "", resto ? `${resto} ${resto === 1 ? "mes" : "meses"}` : ""].filter(Boolean).join(" y ") || "0 meses";
}
