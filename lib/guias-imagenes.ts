// Ilustraciones de las guías, generadas con IA y guardadas en /public/guias (1200 × 750 y miniatura de 480 × 300).
// Cada una lleva su texto alternativo, que describe lo que se ve. Las guías sin entrada usan el mosaico de la marca.
export interface ImagenGuia { src: string; mini: string; alt: string }

const alt: Record<string, string> = {
  "como-se-reparte-la-cuota-hipoteca": "Ilustración de una casa junto a un gráfico de barras en el que, año tras año, crece la parte dorada del capital amortizado frente a la azul de los intereses.",
  "presupuesto-mensual-con-hipoteca": "Ilustración de una mesa vista desde arriba con una libreta, una calculadora, una hucha y una casa en miniatura rodeadas de monedas.",
  "hipoteca-segun-tu-situacion-laboral": "Ilustración de cuatro profesionales de distintos oficios frente a una casa.",
  "hipoteca-denegada-que-hacer": "Ilustración de un camino de piedras que lleva de una puerta cerrada a otra abierta y luminosa, con una llave, un documento y una lupa por el camino.",
  "ayuda-familiar-entrada-hipoteca": "Ilustración de dos manos que se pasan una llave con forma de casa, junto a una moneda y una casita.",
  "documentos-vendedor-antes-de-firmar": "Ilustración de una carpeta de documentos, una lista de comprobación, un sello, una lupa y una casa.",
  "vender-para-comprar-otra-vivienda": "Ilustración de dos casas unidas por una flecha: la primera con un cartel de venta y la segunda con una llave en la puerta abierta.",
  "comparar-ofertas-hipoteca-preguntas-al-banco": "Ilustración de tres documentos junto a una balanza y una lupa, que simboliza comparar ofertas.",
  "certificado-energetico-hipoteca-verde-reforma": "Ilustración de una casa con paneles solares, una hoja y una escala de colores de eficiencia energética.",
  "errores-al-pedir-hipoteca": "Ilustración de un camino sinuoso hacia una casa con tres señales de advertencia y una lupa.",
  "pasos-comprar-vivienda-con-hipoteca": "Ilustración de un sendero cuesta arriba con once hitos, desde un punto en el mapa hasta una casa con su llave.",
  "cancelar-hipoteca-registro-propiedad": "Ilustración de una casa de la que se rompen una cadena y un candado, junto a un documento con un gran sello dorado y una llave antigua.",
  "checklist-visita-vivienda-antes-comprar": "Ilustración de una lista de comprobación con marcas doradas, una lupa que revisa la pared de una casa, un metro y una linterna.",
  "hipoteca-mayores-de-45-anos": "Ilustración de una casa junto a un calendario, un reloj de arena, monedas y una escalera de peldaños crecientes hasta la puerta.",
  "gastos-mantenimiento-propietario": "Ilustración de una casa rodeada de iconos de una llave inglesa, una bombilla, una gota de agua, una hoja y monedas, que representan los gastos de tener vivienda.",
  "que-hacer-si-no-puedes-pagar-hipoteca": "Ilustración de una casa protegida bajo un paraguas mientras llueven monedas, con un apretón de manos delante.",
  glosario: "Ilustración de un libro abierto del que salen una casa, una llave, un símbolo de porcentaje, un documento y una lupa.",
};

export function imagenDe(slug: string): ImagenGuia | null {
  const a = alt[slug];
  return a ? { src: `/guias/${slug}.webp`, mini: `/guias/${slug}-mini.webp`, alt: a } : null;
}

export const PIE_IMAGEN = "Ilustración generada con inteligencia artificial para esta página.";
