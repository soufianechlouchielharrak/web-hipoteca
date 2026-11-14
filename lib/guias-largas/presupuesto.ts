import { eur, pct } from "@/lib/hipoteca/calculo";
import { GUIAS } from "@/lib/guias";
import { F_BDE_CONTRATACION, F_BDE_CUOTA, F_BDE_GASTOS, F_BDE_GUIA } from "./fuentes";
import { duracionAhorro, EJ_AHORRO_COMPRA as A, EJ_CAPACIDAD, EJ_CUOTA_COMPRA as C, EJ_PLAN_AHORRO, SUPUESTOS_COMPRA as S } from "./presupuesto-ejemplos";
import type { GuiaLarga } from "./tipos";

const fechaOriginal = (slug: string) => GUIAS.find((g) => g.slug === slug)!.fecha;
const F_PRIMERA = { label: "Banco de España: consejos para firmar tu primera hipoteca", url: "https://clientebancario.bde.es/pcb/es/blog/consejos-para-firmar-tu-primera-hipoteca.html" };
const base = EJ_CAPACIDAD[0];

export const GUIAS_PRESUPUESTO: GuiaLarga[] = [
  {
    fecha: fechaOriginal("cuanto-ahorrar-entrada-hipoteca"), actualizada: "2026-11-14",
    slug: "cuanto-ahorrar-entrada-hipoteca",
    title: "Cuánto ahorrar para comprar casa: entrada, gastos y colchón",
    short: "Cuánto necesito ahorrar",
    description: "Calcula el ahorro para la entrada, impuestos y trámites sin quedarte sin reserva. Ejemplos por precio de vivienda y un plan mensual con números.",
    categoria: "empezar", icono: "cartera",
    resumen: [
      "El ahorro necesario suma **la parte del precio que no financias, los impuestos y los gastos de la compra**. Conviene separar además una reserva para después de las llaves.",
      `En nuestro ejemplo de ${eur(A.precio)}, con financiación del 80 % e impuesto hipotético del 7 %, necesitas ${eur(A.firma)} para comprar. Si conservas ${eur(S.reserva)} de reserva, el objetivo es ${eur(A.objetivo)}.`,
      "El porcentaje que presta un banco depende de tu perfil y de la vivienda. Un 80 % de financiación es una hipótesis de cálculo, no una aprobación.",
      "Separa lo que necesitas el día de la firma de lo que quieres conservar después. Revisa el objetivo cuando cambien el precio, los impuestos o tus ingresos.",
    ],
    secciones: [
      { title: "La cuenta que necesitas antes de buscar vivienda", bloques: [
        { p: "Empieza con una pregunta concreta: cuánto dinero tienes que aportar tú y cuánto quieres conservar después de comprar. El saldo de tu cuenta no es automáticamente la cantidad disponible para una entrada. Parte puede estar destinada a una emergencia, al pago de impuestos de tu actividad o a un gasto que ya conoces." },
        { nota: "Ahorro objetivo = precio de compra − préstamo previsto + impuestos + gastos + reserva que decides conservar.", titulo: "La fórmula de partida" },
        { p: "La entrada ya forma parte del precio: no la sumes de nuevo al coste de la vivienda. Los impuestos y trámites sí son partidas adicionales. Si quieres el desglose completo de cada concepto, consulta [los gastos de comprar una vivienda](/guias/gastos-comprar-vivienda)." },
      ] },
      { title: "Ejemplo completo: una vivienda de 200.000 €", bloques: [
        { p: `Imagina una vivienda usada de ${eur(A.precio)} y un préstamo de ${eur(C.prestamo)}, equivalente al 80 % del precio. El supuesto fiscal es un 7 %: lo usamos para que puedas seguir la cuenta, **no porque sea el impuesto de todas las comunidades**. Los trámites son estimaciones del motor de nuestra calculadora.` },
        { fig: "ahorro-compra" },
        { p: `La compra exigiría ${eur(A.entrada)} de entrada, ${eur(A.impuestos)} de impuestos y ${eur(A.gastos)} de otros gastos estimados. Eso suma ${eur(A.firma)}. La reserva de ${eur(S.reserva)} se añade al objetivo de ahorro, pero no se entrega al vendedor ni al banco: debería seguir en tu cuenta después de la operación.` },
        { p: "No están incluidos una reforma, los muebles, la mudanza ni posibles honorarios de intermediación. Si existen en tu caso, añade sus presupuestos. Los importes estimados tampoco sustituyen las provisiones y facturas reales de tu compra." },
      ] },
      { title: "Cuánto cambia el ahorro según el precio de la casa", bloques: [
        { tabla: "ahorro-por-precio" },
        { p: "La tabla mantiene el mismo porcentaje de financiación, el mismo impuesto hipotético y la misma reserva para que compares únicamente el efecto del precio. Los gastos estimados no suben de forma exactamente proporcional porque el motor aplica mínimos a algunas partidas." },
        { p: "Para adaptar el cálculo, comprueba la comunidad autónoma, el tipo de vivienda y las posibles condiciones de un beneficio fiscal. Puedes empezar con la [calculadora de impuestos de compra](/herramientas/impuestos-compra-vivienda). Antes de comprometer dinero, contrasta el impuesto aplicable con la administración tributaria competente." },
      ] },
      { title: "Un plan mensual: cuánto tardarías en reunirlo", bloques: [
        { p: `Supongamos que ya tienes 30.000 € y buscas el objetivo de ${eur(A.objetivo)} del ejemplo. La diferencia es ${eur(EJ_PLAN_AHORRO[0].falta)}. Dividirla entre tu aportación mensual permite convertir una intención en un plazo, siempre que puedas mantener ese ritmo de ahorro.` },
        { tabla: "plan-ahorro" },
        { p: `Con ${eur(EJ_PLAN_AHORRO[1].mensual)} al mes tardarías ${duracionAhorro(EJ_PLAN_AHORRO[1].meses)}. Eso no predice cuándo podrás comprar: durante ese tiempo pueden cambiar los precios, los gastos y tus circunstancias. La utilidad de la cuenta es detectar si necesitas ajustar el precio objetivo o el ahorro mensual.` },
        { p: "Revisa tus movimientos de varios meses y separa los gastos anuales de los mensuales. Una prima de seguro o un impuesto que pagas una vez al año también consume capacidad de ahorro. No bases el plan entero en horas extra, una comisión todavía no cobrada o una ayuda que aún no te han concedido." },
      ] },
      { title: "Cómo decidir qué reserva conservar", bloques: [
        { p: `Los ${eur(S.reserva)} de este ejemplo sirven para mostrar la diferencia entre poder firmar y quedarse con margen después. No son una recomendación universal. El importe razonable depende de los gastos esenciales del hogar, la estabilidad de los ingresos y las necesidades inmediatas de la vivienda.` },
        { ul: [
          "Anota tus gastos esenciales mensuales y prueba cuánto margen tendrías ante una bajada temporal de ingresos.",
          "Separa las reparaciones o compras que ya sabes que llegarán al entrar en la vivienda.",
          "Evita contar dos veces el mismo dinero: una reserva destinada a una reforma no cubre también una emergencia.",
          "Si compras en pareja, acordad cuánto aporta cada persona y qué cantidad queda disponible para cada necesidad.",
        ] },
        { p: "En la calculadora introduce como ahorros solo la cantidad que estás dispuesto a dedicar a la compra. Si descuentas antes tu reserva, el presupuesto resultante ya tiene ese margen separado. Puedes revisar los costes posteriores en [el presupuesto mensual con hipoteca](/guias/presupuesto-mensual-con-hipoteca)." },
      ] },
      { title: "Qué pasa si el banco financia más o la tasación es baja", bloques: [
        { p: "Una financiación superior reduce la entrada, pero aumenta la deuda y la cuota. No elimina automáticamente los impuestos ni el resto de los gastos. Antes de contar con ella, confirma que la entidad ha estudiado tu perfil y entiende sobre qué valor calcula el porcentaje que te ofrece." },
        { p: "El precio acordado y el valor de tasación pueden ser distintos. Si la base de financiación que usa el banco es inferior a la prevista, tendrás que aportar más dinero o replantear la operación. Pide una simulación con el importe concreto del préstamo; no te quedes solo con la frase «te financiamos el 80 %»." },
        { p: "Consulta [las diferencias entre financiar el 80, 90 o 100 %](/guias/hipoteca-80-90-100-financiacion). Si recurres a ayuda familiar, documenta su origen y aclara si es una donación o una deuda que tendrás que devolver: ambas situaciones afectan de manera distinta a tu presupuesto." },
      ] },
      { title: "La señal y las arras salen del mismo bolsillo", bloques: [
        { p: "Una cantidad entregada a cuenta del precio reduce lo que queda por pagar al vendedor. No es una entrada adicional que debas sumar dos veces. Sí cambia el momento en que necesitas tener el dinero disponible: una parte puede salir de tu cuenta antes de firmar la hipoteca." },
        { p: "Prepara un pequeño calendario: reserva, arras, tasación, provisiones y firma. En cada momento apunta cuánto debes pagar y cuánto saldo te quedaría. Antes de firmar compromisos, revisa las condiciones del contrato y qué ocurre si la financiación no llega. La [guía de arras y reserva](/guias/arras-contrato-reserva-compra) explica las preguntas que conviene llevar a una revisión profesional." },
      ] },
      { title: "Tu lista de comprobación antes de dar el siguiente paso", bloques: [
        { ol: [
          "Fija un precio de compra orientativo y un préstamo previsto, con hipótesis que puedas explicar.",
          "Calcula entrada, impuestos y gastos por separado; sustituye las estimaciones cuando tengas datos reales.",
          "Añade los costes particulares de tu operación y decide qué reserva conservar.",
          "Descuenta lo ya pagado a cuenta y comprueba cuándo necesitarás el resto.",
          "Comprueba también la cuota mensual: reunir la entrada no basta para asumir el préstamo.",
        ] },
        { p: "Puedes continuar con [qué casa te puedes permitir](/guias/que-casa-me-puedo-permitir) y probar tus datos en la [calculadora gratuita](/#calculadora). Si prefieres revisar tu situación con Maribel, [solicita una simulación gratuita](/simulacion-gratuita). La viabilidad final dependerá de la entidad, de tu situación y de la vivienda concreta." },
      ] },
    ],
    faq: [
      { p: "¿Basta con tener el 20 % del precio ahorrado?", r: "No necesariamente. Ese porcentaje cubriría la parte del precio no financiada en un supuesto del 80 %, pero todavía debes prever impuestos, gastos y los costes particulares de tu operación. Además conviene separar el dinero que quieras conservar después." },
      { p: "¿Necesito exactamente el 30 % del precio?", r: "No hay un porcentaje único que resuelva todas las compras. Cambian la financiación, los impuestos y los gastos. Haz el desglose de tu operación y evita usar una regla rápida como si fuera un presupuesto cerrado." },
      { p: "¿La reserva de 8.000 € es obligatoria?", r: "No. Es una hipótesis del ejemplo para mostrar cómo cambia el objetivo si conservas dinero después de comprar. Decide tu reserva a partir de tus gastos y circunstancias; no la confundas con una exigencia bancaria." },
      { p: "¿Las arras se suman a la entrada?", r: "Si se entregan a cuenta del precio, forman parte de tu aportación y reducen lo pendiente de pago. Evita contarlas dos veces y revisa el contrato para conocer las condiciones y consecuencias de cada entrega." },
      { p: "¿Puedo cubrir la entrada con un préstamo personal?", r: "Ese préstamo incorpora una deuda y una cuota nuevas. La entidad hipotecaria puede tenerlas en cuenta al estudiar tu solvencia. No lo trates como ahorro propio ni des por hecho que facilitará la aprobación." },
      { p: "¿El cálculo incluye el impuesto reducido para jóvenes?", r: "Los ejemplos de esta guía utilizan un impuesto hipotético del 7 %, sin beneficios fiscales. Para tu caso verifica la normativa y todos los requisitos de tu comunidad: la edad por sí sola puede no ser suficiente." },
    ],
    sources: [F_BDE_GUIA, F_BDE_GASTOS, F_PRIMERA],
  },
  {
    fecha: fechaOriginal("que-casa-me-puedo-permitir"), actualizada: "2026-11-14",
    slug: "que-casa-me-puedo-permitir",
    title: "Qué casa me puedo permitir: cruza tus ingresos, ahorros y gastos",
    short: "Encuentra tu presupuesto",
    description: "Calcula tu presupuesto de vivienda cruzando entrada, impuestos, cuota y deudas. Cuatro escenarios con números y una prueba para revisar el margen mensual.",
    categoria: "empezar", icono: "casa",
    resumen: [
      "Tu presupuesto depende de **dos límites simultáneos: el ahorro para la compra y la capacidad de pagar cada mes**. Una mejora en uno no resuelve automáticamente el otro.",
      `En el caso base usamos 3.000 € netos mensuales, 70.000 € ahorrados y 200 € de otras cuotas. Tras separar ${eur(S.reserva)} de reserva, el modelo estima un precio máximo de ${eur(base.resultado.precio)}.`,
      "Un máximo calculado sirve para orientar la búsqueda. Tu presupuesto personal puede ser menor si quieres conservar más margen para vivir, ahorrar o hacer reformas.",
      "Los tipos, porcentajes y gastos de los ejemplos son hipótesis. Una simulación no es una oferta bancaria ni una aprobación de la hipoteca.",
    ],
    secciones: [
      { title: "El precio de una casa no se decide solo por el sueldo", bloques: [
        { p: "Dos hogares con el mismo sueldo pueden tener presupuestos muy distintos. Uno puede disponer de la entrada y carecer de otras deudas; el otro, necesitar casi todos sus ahorros para comprar y estar pagando un coche. Multiplicar el salario por una cifra fija deja fuera buena parte de la decisión." },
        { p: "Por eso conviene separar tres preguntas: qué compra permite tu ahorro, qué préstamo puedes atender mensualmente y qué vivienda encaja con el gasto que tú quieres asumir. La calculadora ayuda con las dos primeras; la tercera requiere revisar tus prioridades y los costes de vivir en esa casa." },
        { fig: "dos-limites" },
      ] },
      { title: "Primero: cuánto dinero puedes dedicar a la compra", bloques: [
        { p: `En el ejemplo partimos de 70.000 € ahorrados y separamos ${eur(S.reserva)} de reserva. Quedan ${eur(base.datos.ahorros)} para entrada, impuestos y gastos. El banco financiaría como máximo el 80 % del precio dentro de este modelo; el impuesto es un 7 % hipotético y los otros gastos salen del motor.` },
        { p: "El límite de ahorro es el precio más alto para el que todavía puedes cubrir tu aportación y esos costes. No equivale al importe del préstamo. Si necesitas una reforma, una mudanza o pagar otros servicios, descuenta también ese dinero antes de calcular cuánto queda para comprar." },
        { p: "Repite la cuenta con la vivienda concreta: precio, financiación prevista, impuesto aplicable y presupuestos de los trámites. La [guía de cuánto ahorrar](/guias/cuanto-ahorrar-entrada-hipoteca) muestra el desglose y un plan mensual. Para estimar la parte fiscal, utiliza también la [herramienta de impuestos](/herramientas/impuestos-compra-vivienda)." },
      ] },
      { title: "Segundo: qué cuota cabe junto a tus otras deudas", bloques: [
        { p: `Como supuesto del caso base, el motor limita las cuotas de deuda al 35 % del ingreso neto. Con 3.000 € mensuales y 200 € de otras cuotas, el margen hipotecario sería 3.000 × 0,35 − 200 = **${eur(C.margen)} al mes**. Es una condición del ejemplo; las entidades valoran más información y no comparten un único umbral.` },
        { p: "Usa ingresos netos que puedas justificar. Si cobras catorce pagas, calcula el neto anual y divídelo entre doce, pero comprueba también que puedes pagar en los meses sin extra. Si tus ingresos varían, prueba una media prudente y un periodo menos favorable, en lugar de quedarte con tu mejor mes." },
        { p: "Incluye las cuotas de préstamos y financiación que sigan vigentes. Además revisa cómo afectan tus obligaciones habituales a lo que puedes gastar, aunque no sean deudas bancarias. Un ratio bajo no garantiza que el dinero restante alcance para el tamaño y las necesidades de tu hogar." },
      ] },
      { title: "Cuatro escenarios: por qué ganar más no siempre sube el máximo", bloques: [
        { tabla: "capacidad-escenarios" },
        { p: `En el caso base pesa más el ahorro para entrada y gastos. Por eso subir los ingresos de 3.000 a 3.500 € no aumenta automáticamente el precio máximo: la entrada sigue siendo la misma. En cambio, al añadir 30.000 € de ahorro, el máximo pasa a ${eur(EJ_CAPACIDAD[2].resultado.precio)} y el límite que pesa más puede cambiar.` },
        { p: "La comparación cambia una variable cada vez para que puedas entender qué mueve el resultado. No significa que debas agotar tu ahorro, endeudarte más ni esperar una aprobación. Si una alternativa te deja sin reserva o exige una cuota incómoda, revisa un precio inferior aunque el modelo admita más." },
      ] },
      { title: "Del precio máximo a una mensualidad que puedes mantener", bloques: [
        { p: `Para comprar por ${eur(A.precio)} con un préstamo de ${eur(C.prestamo)}, un tipo fijo hipotético del ${pct(S.tin)} y ${S.plazo} años, la cuota del ejemplo es ${eur(C.cuota, 2)}. Al sumar los 200 € de otras deudas, el esfuerzo sobre 3.000 € netos sería del ${pct(((C.cuota + 200) / 3000) * 100, 1)}.` },
        { p: "Todavía faltaría pagar alimentación, transporte, suministros, comunidad, seguros, impuestos de la vivienda y mantenimiento. Construye una cuenta mensual con esas partidas y deja espacio para gastos anuales e imprevistos. El precio que permite la fórmula no debe confundirse con una recomendación de gastar ese importe." },
        { p: "Para decidir un presupuesto de búsqueda, compara al menos una vivienda por debajo del máximo. Mira cuánto ahorro conservas y qué margen mensual recuperas. Puedes completar el ejercicio con [los gastos de ser propietario](/guias/gastos-mantenimiento-propietario) y con [un presupuesto mensual con hipoteca](/guias/presupuesto-mensual-con-hipoteca)." },
      ] },
      { title: "Prueba una situación menos favorable antes de decidir", bloques: [
        { p: `Como ejercicio, el mismo préstamo de ${eur(C.prestamo)} a ${S.plazo} años costaría ${eur(C.cuotaEstres, 2)} al mes con un tipo constante del 4,5 %, frente a ${eur(C.cuota, 2)} al 3 %. La diferencia es ${eur(C.cuotaEstres - C.cuota, 2)} mensuales. Es una sensibilidad matemática, no una previsión de tipos.` },
        { p: "En una hipoteca variable real, la revisión se aplica sobre el capital pendiente y el plazo que quede. En una fija, ese cambio de tipo no modifica la cuota pactada; la prueba sirve para comparar condiciones antes de contratar. También puedes ensayar una bajada de ingresos o un gasto nuevo para entender cuánto margen necesitas." },
        { p: "Alargar el plazo puede bajar la cuota, pero supone pagar durante más tiempo y puede elevar los intereses totales. No lo uses como único argumento para encajar una vivienda. La [comparación de tipos](/herramientas/comparador-tipos-hipoteca) permite estudiar alternativas con hipótesis comunes." },
      ] },
      { title: "Cómo preparar tu simulación sin duplicar ni olvidar datos", bloques: [
        { ol: [
          "Elige la provincia y distingue vivienda nueva de usada para revisar las hipótesis fiscales.",
          "Indica el ahorro que realmente dedicarías a comprar, después de separar tu reserva y otros costes conocidos.",
          "Suma los ingresos netos justificables de los titulares y las cuotas de las otras deudas.",
          "Revisa la edad, el plazo, el uso de la vivienda y el tipo de interés del escenario.",
          "Cambia una variable cada vez y observa si el límite principal es el ahorro o la capacidad de pago.",
          "Cuando tengas una casa concreta, introduce ese precio y sustituye los supuestos por la información que te faciliten.",
        ] },
        { p: "La calculadora interpreta tus datos y explica el resultado; no consulta tu expediente bancario ni puede saber qué oferta te aprobará una entidad. Utiliza la cifra para filtrar anuncios y preparar preguntas. Si necesitas una revisión personal, [puedes solicitar tu simulación gratuita con Maribel](/simulacion-gratuita)." },
      ] },
      { title: "Qué comprobar antes de pasar de la simulación a la compra", bloques: [
        { p: "Lleva a la entidad la información económica que te solicite y pide que identifique claramente el importe del préstamo, el plazo y sus condiciones. Cuando compares propuestas, observa también los productos asociados, las comisiones y el coste completo; no te quedes únicamente con la cuota inicial." },
        { p: "Comprueba la documentación de la vivienda y revisa con ayuda profesional cualquier compromiso de reserva o arras antes de firmarlo. Guarda la versión de tus números que estés usando: precio, dinero disponible, gastos previstos y cuota. Si cambia una de esas piezas, vuelve a hacer la cuenta antes de comprometer más dinero." },
        { p: "Puedes empezar ahora por la [calculadora de presupuesto](/#calculadora), revisar [los pasos para comprar con hipoteca](/guias/pasos-comprar-vivienda-con-hipoteca) o preparar una lista de dudas para tu llamada. El objetivo es llegar a la operación con un presupuesto comprensible y contrastado." },
      ] },
    ],
    faq: [
      { p: "¿Con mi sueldo se puede saber exactamente qué casa puedo comprar?", r: "No. También hacen falta ahorros disponibles, deudas, condiciones del préstamo, gastos y datos de la vivienda. Incluso con todo ello, el resultado de una calculadora sigue siendo una estimación y no la decisión de la entidad." },
      { p: "¿El 35 % de endeudamiento es un límite legal?", r: "Aquí es una hipótesis del modelo para relacionar ingresos y cuotas. No constituye un derecho a financiación ni un umbral que todas las entidades deban aplicar de la misma manera." },
      { p: "¿Por qué subo mi sueldo y el resultado no mejora?", r: "Puede que el límite principal sea la entrada y los gastos que permiten tus ahorros. Ganar más amplía la capacidad de pago, pero no crea automáticamente el dinero inicial necesario para comprar." },
      { p: "¿Los ahorros que introduzco deben incluir mi colchón?", r: "Introduce la cantidad que realmente destinarías a la operación. Si quieres conservar una reserva, sepárala antes. También descuenta los gastos conocidos que el cálculo no incluya, como una reforma o una mudanza." },
      { p: "¿Comprar en pareja duplica el presupuesto?", r: "No necesariamente. Puedes sumar los ingresos y el ahorro disponibles, pero también las deudas y los gastos de ambos. La financiación y las condiciones siguen dependiendo de una evaluación del conjunto de la operación." },
      { p: "¿El precio máximo calculado significa que me concederán la hipoteca?", r: "No. El banco necesita estudiar tu solvencia y la vivienda, y confirmar el importe y las condiciones. La cifra ayuda a orientar la búsqueda; no es una preaprobación ni una oferta." },
    ],
    sources: [F_BDE_GUIA, F_PRIMERA, F_BDE_CONTRATACION, F_BDE_CUOTA],
  },
];
