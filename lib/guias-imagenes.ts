// Ilustraciones de las guías, generadas con IA y guardadas en /public/guias (1200 × 750 y miniatura de 480 × 300).
// Cada una lleva su texto alternativo, que describe lo que se ve. Las guías sin entrada usan el mosaico de la marca.
import { ARTICULOS } from "@/lib/articulos";
export interface ImagenGuia { src: string; mini: string; alt: string; pie?: string }
const esquemas = new Map(ARTICULOS.map(g => [g.slug, g]));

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
  "que-casa-me-puedo-permitir": "Ilustración de una balanza en equilibrio: una casa en un platillo y monedas con una cartera en el otro.",
  "gastos-comprar-vivienda": "Ilustración de una casa rodeada de un sello, una pluma, documentos, una llave y monedas, que representan los gastos de la compra.",
  "hipoteca-fija-variable-mixta": "Ilustración de tres casas con una línea encima de cada una: recta, ondulada y recta que pasa a ondulada, para hipoteca fija, variable y mixta.",
  "documentacion-pedir-hipoteca": "Ilustración de una carpeta con documentos, una nómina, un carnet de identidad y un clip junto a una casa.",
  "hipoteca-para-autonomos": "Ilustración de una mesa de trabajo con portátil, calculadora, libreta y taza de café junto a una casa.",
  "fein-fiae-oferta-vinculante": "Ilustración de dos documentos, uno con un escudo y una marca de verificación y otro con una señal de advertencia, y una lupa delante.",
  "tin-tae-diferencias": "Ilustración de dos gráficos de barras de distinta altura con una lupa entre ellos y dos símbolos de porcentaje.",
  "amortizar-hipoteca-cuota-o-plazo": "Ilustración de una casa ante una línea de tiempo que acorta una pila de monedas, que representa amortizar antes de tiempo.",
  "subrogacion-novacion-hipoteca": "Ilustración de una casa que pasa de un edificio de banco a otro mediante una flecha dorada.",
  "hipoteca-en-pareja": "Ilustración de dos llaves doradas en un mismo llavero ante una casa, con dos tazas de café sobre la mesa.",
  "mejorar-perfil-antes-hipoteca": "Ilustración de un indicador cuya aguja pasa de la zona baja a la alta, con escalones ascendentes y un escudo con una marca de verificación ante una casa.",
  "que-es-el-euribor": "Ilustración de una casa que flota como un barco sobre una línea de gráfico ondulante que sube y baja, con monedas.",
  "productos-vinculados-bonificaciones-hipoteca": "Ilustración de una cesta con un paraguas, un escudo, una tarjeta y una etiqueta de porcentaje junto a una casa.",
  "tasacion-vivienda-hipoteca": "Ilustración de una tablilla con el plano de una casa, un metro, una lupa y una etiqueta de precio dorada.",
  "nota-simple-registro-propiedad": "Ilustración de un documento con el icono de una casa y un sello de registro ante estanterías de archivo.",
  "arras-contrato-reserva-compra": "Ilustración de un apretón de manos sobre un contrato, con monedas y una casa con un lazo en la puerta.",
  "impuestos-compra-vivienda-itp-iva-ajd": "Ilustración de una casa con un sello fiscal, una calculadora, monedas y etiquetas de porcentaje.",
  "hipoteca-obra-nueva": "Ilustración de un edificio en construcción con grúa y andamios, un rollo de planos y un casco.",
  "hipoteca-segunda-residencia": "Ilustración de una casa de vacaciones con palmera, sol y piscina, con un edificio de ciudad al fondo.",
  "hipoteca-no-residentes-extranjeros": "Ilustración de una casa con un globo terráqueo, un pasaporte y un avión que da la vuelta alrededor.",
  "hipoteca-jovenes-ayudas-aval": "Ilustración de un brote que crece de una llave con forma de casa, con un escudo y monedas sostenidos por dos manos.",
  "comision-amortizacion-anticipada-hipoteca": "Ilustración de monedas que pagan una casa, con una etiqueta de porcentaje y unas tijeras que cortan una cinta.",
  "clausulas-hipoteca-revisar-antes-de-firmar": "Ilustración de una lupa sobre un contrato con líneas resaltadas y una señal de advertencia.",
  "seguros-hipoteca-vida-hogar": "Ilustración de una casa protegida por un escudo dorado, con un corazón y un paraguas.",
  "proceso-firma-hipoteca-notaria": "Ilustración de una mesa de notaría con una pluma, documentos firmados, un sello de lacre y una llave.",
  "cuanto-ahorrar-entrada-hipoteca": "Ilustración de un tarro que se llena de monedas con una casa dibujada, una barra de progreso y una hucha.",
  "broker-hipotecario-como-funciona": "Ilustración de un poste con tres flechas hacia tres bancos y una casa en el centro del camino.",
  "historial-credito-cirbe-asnef-hipoteca": "Ilustración de una carpeta con un escudo con marca de verificación, un indicador y una lupa que revisa una lista.",
  "cuota-hipoteca-ejemplos-importe-plazo": "Ilustración de un calendario junto a columnas de monedas de distinta altura y una casa.",
  "hipoteca-80-90-100-financiacion": "Ilustración de tres casas rellenas de monedas hasta distinta altura, como indicadores de porcentaje financiado.",
  "comprar-o-alquilar-con-numeros": "Ilustración de una balanza con una casa en un platillo y una llave con un calendario en el otro.",
  glosario: "Ilustración de un libro abierto del que salen una casa, una llave, un símbolo de porcentaje, un documento y una lupa.",
};

export function imagenDe(slug: string): ImagenGuia | null {
  const articulo = esquemas.get(slug);
  if (articulo) return { src: `/articulos/${slug}.webp`, mini: `/articulos/${slug}-mini.webp`, alt: `Esquema sobre ${articulo.short.toLowerCase()}: ${articulo.clavesVisuales.join(" → ")}.`, pie: "Esquema de los puntos que se desarrollan en esta guía." };
  const a = alt[slug];
  return a ? { src: `/guias/${slug}.webp`, mini: `/guias/${slug}-mini.webp`, alt: a } : null;
}

export const PIE_IMAGEN = "Ilustración generada con inteligencia artificial para esta página.";
