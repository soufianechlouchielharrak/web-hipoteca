import { eur, pct } from "@/lib/hipoteca/calculo";
import { EJ_AYUDA, EJ_ESTRES, EJ_OFERTAS, EJ_PLAZOS, dif } from "./ejemplos";
import { F_BDE_CIRBE, F_BDE_CONTRATACION, F_BDE_GASTOS, F_BDE_GUIA, F_LCCI, F_NOTARIOS, F_REGISTRADORES } from "./fuentes";
import type { GuiaLarga } from "./tipos";

const gastos = EJ_AYUDA.gastos;
const pctGastos = (gastos / EJ_AYUDA.precio) * 100;
const e3 = EJ_ESTRES.find((e) => e.tin === 3)!;
const e4 = EJ_ESTRES.find((e) => e.tin === 4)!;
const e5 = EJ_ESTRES.find((e) => e.tin === 5)!;
const p25 = EJ_PLAZOS.find((p) => p.anos === 25)!;
const p30 = EJ_PLAZOS.find((p) => p.anos === 30)!;
const oA = EJ_OFERTAS[0];
const oB = EJ_OFERTAS[1];

export const GUIAS_COMPLETAS: GuiaLarga[] = [
  {
    fecha: "2026-11-14",
    slug: "errores-al-pedir-hipoteca",
    title: "Los 12 errores más comunes al pedir una hipoteca (y cómo evitarlos)",
    short: "12 errores al pedir una hipoteca",
    description: "Los errores que más cuestan al pedir una hipoteca, ordenados y explicados: por qué ocurren, cuánto pueden costar con ejemplos calculados y qué hacer en su lugar.",
    categoria: "tramites",
    icono: "balanza",
    resumen: [
      "La mayoría de los problemas con una hipoteca se pueden prever: aparecen casi siempre en los mismos doce puntos.",
      "Cuatro tienen que ver con el dinero (cuota, gastos, ahorros y endeudamiento), cuatro con la información (comparar, leer, revisar tu historial y la tasación), tres con el calendario (vinculaciones, arras y deudas nuevas) y uno con lo que viene después de la compra.",
      "Casi todos se evitan con una hora de preparación antes de presentar la solicitud.",
      "Al final tienes una lista de comprobación para imprimir.",
    ],
    secciones: [
      {
        title: "Los doce errores, de un vistazo",
        bloques: [
          { p: "No es una lista de reproches: son los errores que se repiten porque la compra de una casa es una decisión poco frecuente y llena de información nueva. Reconocerlos antes de cometerlos es la mejor forma de ahorrar dinero." },
          { fig: "errores-resumen" },
        ],
      },
      {
        title: "Errores con el dinero",
        bloques: [
          { h3: "1. Mirar solo la cuota" },
          { p: `Una cuota baja parece una buena noticia, pero puede esconder un plazo muy largo. En el ejemplo de 150.000 € al 3 %, pasar de 25 a 30 años reduce la cuota en ${eur(p25.cuota - p30.cuota, 2)} al mes, pero añade ${eur(dif(p30.intereses, p25.intereses))} de intereses. **Qué hacer:** decide primero el plazo que quieres y compara después las cuotas; mira siempre el coste total, no solo la mensualidad.` },
          { tabla: "plazos" },
          { h3: "2. No contar los gastos de la compra" },
          { p: `El precio de la casa no incluye los impuestos y gastos. En una vivienda de segunda mano de ${eur(EJ_AYUDA.precio)} en ${EJ_AYUDA.nombreCcaa}, la calculadora estima unos ${eur(gastos)} (un ${pct(pctGastos, 0)} del precio) entre impuesto, notaría, registro, gestoría y tasación. Se pagan además de la entrada. **Qué hacer:** suma gastos y entrada al calcular cuánto ahorro necesitas ([gastos al comprar](/guias/gastos-comprar-vivienda)).` },
          { h3: "3. Gastar todos los ahorros" },
          { p: "Entregar hasta el último euro a la entrada deja sin fondos para la mudanza, los muebles, las pequeñas obras y los imprevistos del primer año. **Qué hacer:** reserva un colchón de emergencia que no toques para la compra. Una pauta frecuente es de tres a seis meses de gastos fijos (consulta [presupuesto mensual con hipoteca](/guias/presupuesto-mensual-con-hipoteca))." },
          { h3: "4. Comprar al límite del endeudamiento" },
          { p: `Que el banco te conceda una cuota no significa que sea cómoda. Si tu hipoteca es variable, la cuota puede subir: con un préstamo de ${eur(160000)} a 25 años, pasar del 3 % al 4 % añade ${eur(e4.cuota - e3.cuota, 2)} al mes, y al 5 %, ${eur(e5.cuota - e3.cuota, 2)}. **Qué hacer:** haz tu cuenta con la cuota subida y deja margen.` },
          { tabla: "estres-euribor" },
        ],
      },
      {
        title: "Errores con la información",
        bloques: [
          { h3: "5. Pedir la hipoteca en un solo banco" },
          { p: "Una única oferta no tiene con qué compararse. Las condiciones de una entidad dependen de su momento y de cómo valora tu perfil: lo que en una es muy bueno, en otra no lo es. **Qué hacer:** pide la FEIN a tres entidades o a un broker y compáralas con el mismo importe y plazo. Tienes el método en [cómo comparar ofertas](/guias/comparar-ofertas-hipoteca-preguntas-al-banco)." },
          { h3: "6. No leer la FEIN ni la FiAE" },
          { p: "Son los documentos donde figuran las condiciones reales y las advertencias más importantes, y la ley te da al menos diez días naturales antes de la firma precisamente para leerlos y consultar al notario. **Qué hacer:** léelos con calma, subraya lo que no entiendas y pregunta. Mira [FEIN y FiAE](/guias/fein-fiae-oferta-vinculante)." },
          { h3: "7. No revisar tu historial en la CIRBE" },
          { p: "Es lo primero que consulta el banco, y puede contener datos antiguos o erróneos que te perjudiquen. El informe del Banco de España es gratuito. **Qué hacer:** pídelo antes de solicitar la hipoteca y corrige lo que no sea correcto ([historial de crédito](/guias/historial-credito-cirbe-asnef-hipoteca))." },
          { h3: "8. Fiarte de que la tasación coincidirá con el precio" },
          { p: "El banco presta sobre el menor valor entre el de tasación y el de compra. Si la tasación sale por debajo del precio, tendrás que aportar la diferencia o renegociar. **Qué hacer:** deja un margen de ahorro por si ocurre, y no pagues por adelantado nada que no puedas recuperar. Lee [la tasación](/guias/tasacion-vivienda-hipoteca)." },
        ],
      },
      {
        title: "Errores con el calendario",
        bloques: [
          { h3: "9. Firmar vinculaciones sin calcular su coste" },
          { p: `Una bonificación de tipo puede salir cara si te obliga a contratar productos que cuestan más de lo que ahorras. En el ejemplo de nuestra [guía para comparar ofertas](/guias/comparar-ofertas-hipoteca-preguntas-al-banco), la oferta con el tipo más bajo (${pct(oB.tin, 2)}) resulta ${eur(dif(oB.r.costeTotal, oA.r.costeTotal))} más cara en total que la oferta sin vinculaciones. **Qué hacer:** calcula la TAE y el coste total con la [calculadora de TAE](/herramientas/calculadora-tae-hipoteca).` },
          { h3: "10. Firmar las arras sin cláusula de financiación" },
          { p: "Si firmas arras penitenciales y después no obtienes la hipoteca, puedes perder la cantidad entregada. **Qué hacer:** incluye una cláusula que condicione la compra a que te concedan la financiación, y consulta [arras y contrato de reserva](/guias/arras-contrato-reserva-compra) antes de firmar." },
          { h3: "11. Endeudarte o cambiar de situación durante el proceso" },
          { p: "Entre la solicitud y la firma, el banco puede volver a comprobar tu situación. Un coche financiado, una tarjeta nueva o un cambio de trabajo pueden alterar el análisis. **Qué hacer:** mantén tu situación estable hasta la firma y avisa de cualquier cambio." },
        ],
      },
      {
        title: "El error de después",
        bloques: [
          { h3: "12. Olvidar los costes de ser propietario" },
          { p: "Comunidad, IBI, seguros, mantenimiento y reparaciones forman parte del precio real de vivir en tu casa. Muchos compradores los descubren cuando ya han firmado. **Qué hacer:** pregunta por ellos antes de comprar y suma una reserva anual a tu presupuesto ([gastos de mantenimiento del propietario](/guias/gastos-mantenimiento-propietario))." },
        ],
      },
      {
        title: "Lista de comprobación antes de pedirla",
        bloques: [
          { ul: [
            "He calculado mi presupuesto y mi cuota máxima con margen, no solo la que concede el banco.",
            "Sé cuánto necesito entre entrada, impuestos y gastos, y mantendré un colchón aparte.",
            "He pedido mi informe de la CIRBE y he revisado que no haya errores.",
            "He decidido importe y plazo, y voy a comparar al menos tres ofertas.",
            "Calcularé la TAE y el coste total de cada una, no solo el tipo.",
            "Voy a leer la FEIN y la FiAE con tiempo y a ir al notario.",
            "Las arras incluirán la condición de obtener la hipoteca.",
            "Mantendré mi situación laboral y de deudas estable hasta la firma.",
          ] },
        ],
      },
    ],
    faq: [
      { p: "¿Cuál es el error más caro?", r: "Depende del caso, pero suelen ser dos: firmar arras sin cláusula de financiación (puedes perder lo entregado, un porcentaje del precio) y aceptar vinculaciones sin calcular su coste, que se acumulan durante años." },
      { p: "¿Se puede rectificar si ya he cometido alguno?", r: "A menudo sí. Una hipoteca firmada puede cambiarse de banco o amortizarse parcialmente, y los datos erróneos de un fichero pueden corregirse. Las arras y los plazos son más difíciles de rectificar: por eso conviene prevenirlos." },
      { p: "¿Necesito un abogado para evitar estos errores?", r: "No es obligatorio, pero ayuda en puntos concretos como las arras o la revisión del contrato. El notario, además, está obligado a explicarte el contrato y levantar un acta antes de la firma, de forma gratuita." },
    ],
    sources: [F_BDE_GUIA, F_BDE_GASTOS, F_BDE_CIRBE, F_LCCI, F_NOTARIOS],
  },

  {
    fecha: "2026-10-11",
    actualizada: "2026-11-15",
    slug: "pasos-comprar-vivienda-con-hipoteca",
    title: "Pasos para comprar una vivienda con hipoteca: de la primera simulación a las llaves",
    short: "Pasos de la compra",
    description: "La hoja de ruta completa de una compra con hipoteca en once etapas: presupuesto, historial, ofertas, búsqueda, arras, tasación, FEIN, notaría, impuestos y llaves, con plazos orientativos.",
    categoria: "empezar",
    icono: "calendario",
    resumen: [
      "Una compra con hipoteca tiene **once etapas**, desde calcular tu presupuesto hasta recibir las llaves. Conocer el orden evita pagar de más y firmar a ciegas.",
      "Entre la oferta vinculante y la firma, la ley exige que tengas la documentación con un mínimo de **diez días naturales** de antelación.",
      "De la reserva a la firma suele pasar entre uno y tres meses, según el banco, la vivienda y la documentación.",
      "El orden que más dinero ahorra: presupuesto primero, comparar ofertas antes de las arras y arras con cláusula de financiación.",
    ],
    secciones: [
      {
        title: "La hoja de ruta de un vistazo",
        bloques: [
          { p: "Comprar una casa con hipoteca es un proceso largo con muchos actores: tú, el vendedor, el banco, el tasador, el notario, el registro y la hacienda. Lo que lo hace difícil no es cada paso, sino el orden: hay decisiones que, tomadas en el momento equivocado, te cuestan dinero. Esta es la secuencia completa." },
          { fig: "calendario-compra" },
        ],
      },
      {
        title: "Antes de buscar casa (etapas 1 a 3)",
        bloques: [
          { h3: "1. Calcula tu presupuesto" },
          { p: "Antes de mirar anuncios, calcula cuánto puedes pagar de cuota y cuánto tienes ahorrado para la entrada y los gastos. Así sabrás qué rango de precios es realista y evitarás enamorarte de lo imposible. Usa la [calculadora](/#calculadora) y lee [qué casa me puedo permitir](/guias/que-casa-me-puedo-permitir) y [presupuesto mensual con hipoteca](/guias/presupuesto-mensual-con-hipoteca)." },
          { h3: "2. Ordena tus papeles y revisa tu historial" },
          { p: "Reúne la documentación que pedirán (nóminas, vida laboral, declaración de la renta, extractos) y pide tu informe de la CIRBE, que es gratuito. Si algo no está claro, es el momento de corregirlo, no cuando el banco ya te ha dicho que no. Tienes la lista en [documentación para pedir una hipoteca](/guias/documentacion-pedir-hipoteca) y consejos en [cómo mejorar tu perfil](/guias/mejorar-perfil-antes-hipoteca)." },
          { h3: "3. Simula con varias entidades o con un broker" },
          { p: "Una simulación previa te dice si tu perfil encaja y con qué condiciones, antes de que firmes nada. Pide condiciones comparables, con el mismo importe y plazo en todas ([cómo comparar ofertas](/guias/comparar-ofertas-hipoteca-preguntas-al-banco)). Esto te da fuerza de negociación y te ahorra sorpresas. Si prefieres ayuda, [un broker hipotecario](/guias/broker-hipotecario-como-funciona) hace ese trabajo de comparación." },
        ],
      },
      {
        title: "Buscar y reservar (etapas 4 y 5)",
        bloques: [
          { h3: "4. Busca y negocia" },
          { p: "Visita varias viviendas con una lista de comprobación ([qué revisar en una visita](/guias/checklist-visita-vivienda-antes-comprar)), compara precios de la zona y negocia. Pide siempre la nota simple y los [documentos del vendedor](/guias/documentos-vendedor-antes-de-firmar). No hay prisa: una compra apresurada suele salir cara." },
          { h3: "5. Reserva o firma arras" },
          { p: "Cuando encuentres la vivienda, acuerda el precio y las condiciones de la reserva. Firma el contrato de arras incluyendo la condición de obtener la hipoteca; sin esa cláusula, si el banco te la deniega puedes perder lo entregado. Lee [arras y contrato de reserva](/guias/arras-contrato-reserva-compra) antes de firmar." },
        ],
      },
      {
        title: "El banco decide (etapas 6 y 7)",
        bloques: [
          { h3: "6. Tasación y estudio del banco" },
          { p: "El banco encarga la tasación (la paga el comprador) y estudia tu solicitud con ella y con tu documentación. Si la tasación sale por debajo del precio, renegocia o ajusta tu aportación. Si te deniegan, tienes derecho a conocer el motivo y a replantear tu caso ([qué hacer si te deniegan la hipoteca](/guias/hipoteca-denegada-que-hacer))." },
          { h3: "7. Oferta vinculante: FEIN y FiAE" },
          { p: "Si todo es correcto, te entregan la FEIN, la FiAE y el proyecto de contrato. Desde que dispones de esa documentación debe transcurrir un mínimo de diez días naturales antes de la firma. Es el momento de comparar con otras entidades antes de aceptar. Mira [FEIN y FiAE](/guias/fein-fiae-oferta-vinculante)." },
        ],
      },
      {
        title: "La firma (etapas 8 y 9)",
        bloques: [
          { h3: "8. Visita al notario" },
          { p: "Dentro de ese plazo debes acudir al notario que elijas para que te explique el contrato y resuelva tus dudas. Es gratuito y el notario deja constancia en un acta. Llévate todas las preguntas." },
          { h3: "9. Firma de la hipoteca y la compraventa" },
          { p: "Normalmente se firman en la misma notaría el mismo día. Se paga el precio, se cancela la hipoteca del vendedor si la hay y se entregan las llaves o la escritura. Revisa el contrato final contra la FEIN: tiene que coincidir. Más en [firma de la hipoteca en la notaría](/guias/proceso-firma-hipoteca-notaria)." },
        ],
      },
      {
        title: "Después de firmar (etapas 10 y 11)",
        bloques: [
          { h3: "10. Impuestos y registro" },
          { p: "El impuesto de la compra debe liquidarse en un plazo de treinta días hábiles desde la firma y la escritura debe inscribirse en el Registro de la Propiedad. La gestoría, si hay, se encarga de ambos trámites. Los detalles de los impuestos están en [ITP, IVA y AJD](/guias/impuestos-compra-vivienda-itp-iva-ajd)." },
          { h3: "11. Llaves, suministros y comunidad" },
          { p: "Cambia la titularidad de la luz, el agua y el gas, avisa al administrador de la comunidad y contrata el seguro de hogar. Con las llaves en la mano, el compromiso es mensual: mantén un fondo de emergencia y revisa tus gastos para pagar la cuota con tranquilidad ([gastos de mantenimiento](/guias/gastos-mantenimiento-propietario))." },
        ],
      },
      {
        title: "Cuándo pagas cada cosa",
        bloques: [
          { ul: [
            "**En la reserva o las arras:** una cantidad a cuenta del precio, que se pacta entre las partes.",
            "**En la tasación:** su coste, a cargo del comprador, al solicitarla.",
            "**En la firma:** el resto de la entrada y los gastos de la compraventa (notaría, impuestos y gastos propios de esa operación).",
            "**Después de la firma:** la liquidación del impuesto, si la gestoría la presenta al cabo de unos días, y los primeros recibos de comunidad y suministros.",
          ] },
          { p: "Con esto en mente es más fácil calcular de cuánto dinero tienes que disponer y cuándo. Para ver cifras por precios y comunidades, usa la [calculadora de impuestos y gastos de la compra](/herramientas/impuestos-compra-vivienda)." },
        ],
      },
    ],
    faq: [
      { p: "¿Cuánto tarda en total comprar una vivienda con hipoteca?", r: "Desde la reserva hasta la firma suele pasar entre uno y tres meses, pero depende del banco, de la documentación y de la vivienda. Antes de la reserva, la búsqueda puede durar semanas o meses. Y la ley impone un mínimo de diez días naturales entre la entrega de la documentación y la firma." },
      { p: "¿Puedo cambiar de banco después de recibir la oferta?", r: "Sí. Hasta que no firmes la escritura no estás obligado a contratar. Es el momento de comparar con otras entidades antes de aceptar, siempre dentro del plazo de la propia compraventa." },
      { p: "¿Qué pasa si la tasación sale por debajo del precio?", r: "El banco presta sobre el menor de los dos valores, así que tendrás que aportar la diferencia o renegociar con el vendedor. Por eso conviene dejar margen de ahorro. Hay más en la guía de [tasación](/guias/tasacion-vivienda-hipoteca)." },
      { p: "¿Necesito abogado para comprar una vivienda?", r: "No es obligatorio. El notario te explica el contrato y el registrador revisa la inscripción, pero un abogado puede ayudarte a revisar las arras, la documentación del vendedor y las condiciones de la compra en casos complejos." },
    ],
    sources: [F_BDE_GUIA, F_BDE_CONTRATACION, F_BDE_GASTOS, F_LCCI, F_NOTARIOS, F_REGISTRADORES,
      { label: "Agencia Tributaria de Cataluña: compraventa y plazo de presentación", url: "https://atc.gencat.cat/es/tributs/itpajd/tpo/tramit-compravenda-immobles/" },
      { label: "Comunidad de Madrid: TPO y plazo de presentación", url: "https://www.comunidad.madrid/atencion-contribuyente/transmisiones-patrimoniales-onerosas" },
    ],
  },
];
