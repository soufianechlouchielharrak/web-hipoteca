import { DATOS_INICIALES, type Datos, LIMITES, sanear } from "./calculo";

export const CLAVE_BORRADOR = "thf-presupuesto-v1";
export interface Simulacion { datos: Datos; reserva: number; precioObjetivo: number | null }
export interface Comparacion extends Simulacion { id: string; nombre: string }
export interface Borrador { version: 1; actual: Simulacion; comparaciones: Comparacion[] }

/** El ahorro del motor es únicamente el que la persona quiere destinar a comprar. */
export function datosDeCompra({ datos, reserva }: Simulacion): Datos {
  return { ...datos, ahorros: Math.max(0, datos.ahorros - Math.min(datos.ahorros, Math.max(0, reserva))) };
}

function simulacion(valor: unknown): Simulacion | null {
  if (!valor || typeof valor !== "object") return null;
  const v = valor as Record<string, unknown>;
  if (!v.datos || typeof v.datos !== "object") return null;
  const raw = v.datos as Record<string, unknown>;
  for (const [key, initial] of Object.entries(DATOS_INICIALES)) {
    if (typeof raw[key] !== typeof initial || (typeof raw[key] === "number" && !Number.isFinite(raw[key]))) return null;
  }
  const datos = sanear(raw);
  if (Object.keys(DATOS_INICIALES).some(key => datos[key as keyof Datos] !== raw[key])) return null;
  if (typeof v.reserva !== "number" || !Number.isInteger(v.reserva) || v.reserva < 0 || v.reserva > Math.min(datos.ahorros, LIMITES.ahorros[1])) return null;
  if (v.precioObjetivo !== null && (typeof v.precioObjetivo !== "number" || !Number.isFinite(v.precioObjetivo) || v.precioObjetivo <= 0 || v.precioObjetivo >= 1e8)) return null;
  return { datos, reserva: v.reserva, precioObjetivo: v.precioObjetivo as number | null };
}

/** Se reconstruyen solo campos de simulación: nunca contacto, texto libre ni resultados antiguos. */
export function leerBorrador(texto: string): Borrador | null {
  if (texto.length > 40000) return null;
  try {
    const v = JSON.parse(texto);
    if (!v || v.version !== 1 || !Array.isArray(v.comparaciones) || v.comparaciones.length > 3) return null;
    const actual = simulacion(v.actual);
    if (!actual) return null;
    const comparaciones: Comparacion[] = [];
    for (const item of v.comparaciones) {
      const data = simulacion(item);
      if (!data || typeof item.id !== "string" || !/^[a-zA-Z0-9-]{1,60}$/.test(item.id) || typeof item.nombre !== "string" || item.nombre.length > 40 || !item.nombre.trim() || comparaciones.some(c => c.id === item.id)) return null;
      comparaciones.push({ ...data, id: item.id, nombre: item.nombre.trim() });
    }
    return { version: 1, actual, comparaciones };
  } catch { return null; }
}
