// Modelo de las guías largas: texto enriquecido con listas, notas, figuras y tablas calculadas.
// Los textos admiten **negrita** y enlaces [texto](/ruta) o [texto](https://...).

export type FiguraId =
  | "cuota-anual"
  | "calendario-compra"
  | "plan-90-dias"
  | "ofertas-coste"
  | "escala-energetica"
  | "vender-comprar"
  | "checklist-vendedor"
  | "errores-resumen"
  | "presupuesto-mensual"
  | "perfiles-laborales"
  | "pasos-cancelacion"
  | "impago-proceso"
  | "checklist-visita"
  | "ahorro-compra"
  | "dos-limites";

export type TablaId =
  | "cuota-hitos"
  | "plazos"
  | "estres-euribor"
  | "denegada-escenarios"
  | "ayuda-familiar-formulas"
  | "ayuda-familiar-numeros"
  | "ofertas"
  | "vender-comprar-caja"
  | "perfiles-docs"
  | "mejoras-energeticas"
  | "plazo-por-edad"
  | "gastos-propietario"
  | "vida-util-elementos"
  | "reestructurar-opciones"
  | "ahorro-por-precio"
  | "plan-ahorro"
  | "capacidad-escenarios"
  | "gastos-reparto"
  | "gastos-ejemplo";

export type Bloque =
  | { p: string }
  | { h3: string }
  | { ul: string[] }
  | { ol: string[]; inicio?: number }
  | { nota: string; titulo?: string }
  | { fig: FiguraId }
  | { checklist: "documentacion" }
  | { tabla: TablaId }
  | { datos: { titulo: string; columnas: string[]; filas: string[][]; nota: string } };

export type IconoId = "casa" | "documento" | "calculadora" | "escudo" | "calendario" | "personas" | "hoja" | "balanza" | "llave" | "lupa" | "grafico" | "cartera";

export type CategoriaId = "empezar" | "cuenta" | "perfil" | "tramites" | "despues" | "ofertas" | "vivienda" | "impuestos";

export interface Fuente { label: string; url: string }

export interface GuiaLarga {
  fecha: string;
  /** Fecha de la última revisión de fondo, si es posterior a la de publicación. */
  actualizada?: string;
  slug: string;
  title: string;
  short: string;
  description: string;
  categoria: CategoriaId;
  icono: IconoId;
  /** Ideas clave que se muestran al principio. */
  resumen: string[];
  secciones: { title: string; bloques: Bloque[] }[];
  faq: { p: string; r: string }[];
  sources: Fuente[];
}
