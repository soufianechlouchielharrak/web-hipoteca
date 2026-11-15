import { eur, pct } from "@/lib/hipoteca/calculo";
import { EJ_AYUDA, EJ_DENEGADA } from "./ejemplos";
import { F_BDE_CIRBE, F_BDE_GUIA, F_ISD, F_LCCI, F_LPBC, F_NOTARIOS } from "./fuentes";
import type { GuiaLarga } from "./tipos";

const D = EJ_DENEGADA;
const base = D.escenarios[0];
const sinDeuda = D.escenarios[1];
const plazo30 = D.escenarios[2];
const cotitular = D.escenarios[3];
const menos = D.escenarios[4];
const dentro = D.escenarios.filter((e) => e.ratio <= 35).length;

const AY = EJ_AYUDA;
const hueco = AY.faltaSinAyuda - AY.ayuda;

export const GUIAS_PERFIL: GuiaLarga[] = [
  {
    fecha: "2026-11-14",
    slug: "hipoteca-segun-tu-situacion-laboral",
    actualizada: "2026-11-15",
    title: "Hipoteca según tu situación laboral: qué mira el banco en cada caso",
    short: "Hipoteca según tu trabajo",
    description: "Indefinido, funcionario, temporal, periodo de prueba, autónomo o pensionista: qué valora cada entidad, qué documentos suelen pedir y cómo reforzar tu solicitud.",
    categoria: "perfil",
    icono: "personas",
    resumen: [
      "El banco no decide solo por el tipo de contrato: mira **estabilidad, ingresos demostrables, antigüedad y endeudamiento** en conjunto.",
      "Un contrato indefinido o una plaza de funcionario suelen ser los casos más sencillos de estudiar. Los temporales, el periodo de prueba y los autónomos también pueden financiarse, con más análisis y, a menudo, más entrada o un segundo titular.",
      "Cada entidad tiene su propia política de riesgo: lo que un banco rechaza, otro puede aceptarlo.",
      "Prepara siempre la misma base documental: vida laboral, nóminas o declaraciones, extractos y tu informe CIRBE.",
    ],
    secciones: [
      {
        title: "Qué busca realmente el banco",
        bloques: [
          { p: "Detrás de toda la documentación hay una única pregunta: **¿mantendrás tus ingresos durante todo el plazo de la hipoteca?** Como nadie puede garantizarlo, la entidad busca señales de que es probable. El tipo de contrato es una de esas señales, pero no la única." },
          { p: "Los factores que suelen pesar, en conjunto, son: el tipo de contrato y tu antigüedad, el sector y la empresa, el nivel de ingresos, tu endeudamiento actual, la entrada que aportas, tu edad (que limita el plazo) y el historial de pagos. Ningún factor decide por sí solo: un contrato temporal con mucha entrada y buen historial puede estudiarse mejor que un indefinido recién estrenado con muchas deudas." },
          { nota: "La ley obliga al prestamista a evaluar tu capacidad de pago antes de concederte el préstamo, con información suficiente y verificable (Ley 5/2019, artículo 11). Por eso te piden tanta documentación: no es una formalidad.", titulo: "Por qué piden tantos papeles" },
        ],
      },
      {
        title: "Tu perfil de un vistazo",
        bloques: [
          { fig: "perfiles-laborales" },
          { tabla: "perfiles-docs" },
        ],
      },
      {
        title: "Cada situación, con sus matices",
        bloques: [
          { h3: "Contrato indefinido" },
          { p: "Es el caso de referencia. Muchas entidades piden haber superado el periodo de prueba y algunas valoran más antigüedad en la empresa, aunque no hay un mínimo legal: cada banco fija el suyo. También influye el tamaño de la empresa y la estabilidad del sector. Lleva las últimas nóminas, el contrato y tu vida laboral actualizada." },
          { h3: "Funcionario" },
          { p: "Una plaza en propiedad suele considerarse un ingreso muy estable. Los funcionarios interinos se estudian de otra manera, más cercana a la de un contrato temporal. Algunas entidades tienen condiciones específicas para determinados colectivos: pregunta si existe alguna que te afecte, pero compara siempre el coste total y no solo el tipo." },
          { h3: "Contrato temporal, por obra o fijo discontinuo" },
          { p: "No es un obstáculo automático, pero exige explicar tu trayectoria. Lo que se valora es la **continuidad**: si llevas años encadenando contratos con la misma empresa o en el mismo sector, el panorama es distinto al de alguien que cambia de actividad cada pocos meses. En un fijo discontinuo, el banco mirará tus ingresos anuales y no solo los de un mes activo." },
          { p: "Para reforzar el caso, ayudan un segundo titular con ingresos más estables, una entrada mayor o, en ciertos casos, un avalista (lee [ayuda de la familia para la entrada](/guias/ayuda-familiar-entrada-hipoteca) antes de plantearlo)." },
          { h3: "Periodo de prueba" },
          { p: "Lo más habitual es esperar a superarlo antes de presentar la solicitud. Si no puedes esperar, el banco puede considerar tu situación anterior, sobre todo si venías de un contrato estable en el mismo sector. Un cotitular con ingresos consolidados y una entrada holgada ayudan." },
          { h3: "Autónomo" },
          { p: "Se estudia con tus declaraciones de la renta de los últimos años y los modelos trimestrales. Lo que cuenta es el **rendimiento neto que has declarado**, no lo que facturas: los ingresos que no figuran en tus declaraciones, para el banco, no existen. Muchas entidades piden también una antigüedad mínima de alta. Tienes todos los detalles en la [guía de hipoteca para autónomos](/guias/hipoteca-para-autonomos)." },
          { h3: "Administrador o socio de una sociedad" },
          { p: "Si cobras nómina de tu propia sociedad o parte de tu renta son dividendos, el análisis se extiende a la empresa: cuentas anuales, impuesto de sociedades y solidez financiera. Es un estudio más largo que el de un asalariado, así que empieza antes y reúne la documentación completa." },
          { h3: "Pensionista o jubilado" },
          { p: "Una pensión es un ingreso acreditable. La entidad valora edad, plazo e ingresos durante el préstamo. Más entrada reduce el capital necesario. Si hay un cotitular, deben estudiarse ambos perfiles: que sea más joven no garantiza un plazo mayor. Mira la [guía para mayores de 45 años](/guias/hipoteca-mayores-de-45-anos)." },
          { h3: "Sin ingresos propios o con ingresos poco documentables" },
          { p: "Sin ingresos demostrables es muy difícil obtener una hipoteca en solitario. Las vías habituales pasan por un cotitular con ingresos o, en su caso, un avalista. Los ingresos en efectivo no declarados no pueden contar: sin documentos que los acrediten, la entidad no puede tenerlos en cuenta." },
        ],
      },
      {
        title: "Cómo reforzar tu solicitud, sea cual sea tu perfil",
        bloques: [
          { ul: [
            "**Aportar más entrada:** un menor porcentaje de financiación reduce el riesgo de la entidad. Compara en [financiar el 80, el 90 o el 100 %](/guias/hipoteca-80-90-100-financiacion).",
            "**Reducir otras deudas:** cancelar un préstamo pequeño o cerrar tarjetas que no usas baja tu endeudamiento.",
            "**Ahorro regular y visible:** un patrón de ahorro mensual en tus extractos es una señal de solvencia.",
            "**Historial limpio:** revisa tu [informe CIRBE y los ficheros de morosidad](/guias/historial-credito-cirbe-asnef-hipoteca) antes de empezar.",
            "**Un segundo titular o un buen comparador de entidades:** un [broker hipotecario](/guias/broker-hipotecario-como-funciona) conoce las políticas de cada banco y orienta tu solicitud hacia las más afines a tu perfil.",
          ] },
          { nota: "Para el resto de requisitos, consulta la [lista de documentación para pedir una hipoteca](/guias/documentacion-pedir-hipoteca) y la guía sobre cómo [mejorar tu perfil antes de pedirla](/guias/mejorar-perfil-antes-hipoteca)." },
        ],
      },
    ],
    faq: [
      { p: "¿Se puede pedir una hipoteca con contrato temporal?", r: "Sí. No es una limitación legal y algunas entidades financian a trabajadores temporales, pero el estudio es más exigente: se valora la continuidad de tu trayectoria y suele ayudar más entrada, un segundo titular o un perfil de ahorro sólido." },
      { p: "¿Cuánto tiempo hay que llevar en el trabajo para pedir una hipoteca?", r: "No hay un mínimo legal: lo fija cada entidad. Muchas piden haber superado el periodo de prueba y valoran más la antigüedad. Pregunta a cada banco cuál es su criterio antes de presentar la solicitud." },
      { p: "¿Un contrato indefinido garantiza la hipoteca?", r: "No. Es un factor favorable, pero el banco también mira tu endeudamiento, tu entrada, el valor de la vivienda y tu historial. Un indefinido con muchas deudas o poca entrada puede recibir un no." },
      { p: "¿Cuentan los ingresos en efectivo o sin declarar?", r: "No. Para que un ingreso computa debe poder acreditarse con documentos: nóminas, declaraciones de la renta o certificados. Lo que no está documentado no puede utilizarse en el estudio." },
      { p: "¿Y si estoy en un ERTE o con reducción de jornada?", r: "Es una situación más difícil de financiar. La entidad tendrá en cuenta tus ingresos actuales y si se espera que se recuperen. Valora esperar a normalizar tu situación o presentar la solicitud con un cotitular." },
    ],
    sources: [F_LCCI, F_BDE_GUIA, F_BDE_CIRBE],
  },

  {
    fecha: "2026-11-14",
    slug: "hipoteca-denegada-que-hacer",
    title: "Te han denegado la hipoteca: por qué pasa y qué hacer en los próximos 90 días",
    short: "Si te deniegan la hipoteca",
    description: "Las causas más frecuentes de una denegación, tu derecho a conocer el motivo, cómo consultar tus ficheros y un plan de 90 días para volver a presentar una solicitud más sólida.",
    categoria: "perfil",
    icono: "escudo",
    resumen: [
      "Una denegación no es un veredicto definitivo: es la decisión de **una entidad, con su política de riesgo, sobre tu caso en un momento concreto**.",
      "La ley obliga al banco a comunicarte la denegación por escrito y de forma motivada (Ley 5/2019, artículo 11.6). Pide el motivo: es lo primero.",
      "Las causas más habituales son un endeudamiento alto, ingresos poco estables, problemas en el historial de pagos, poca entrada o una tasación inferior al precio.",
      `En el ejemplo de esta guía, de cinco cambios posibles solo ${dentro} llevan por sí solos el endeudamiento por debajo del 35 %: lo útil es saber cuál se aplica a tu caso.`,
    ],
    secciones: [
      {
        title: "Qué significa realmente una denegación",
        bloques: [
          { p: "Cada entidad estudia las solicitudes con su propio modelo de riesgo, sus límites y su apetito en cada momento. Una solicitud denegada en un banco puede ser aceptable en otro, o en el mismo dentro de unos meses con otra situación. No es una deuda ni una marca permanente: las operaciones que figuran en la CIRBE son las concedidas, no las solicitudes rechazadas." },
          { p: "Lo importante es transformar un «no» en información. Casi siempre hay una causa concreta y casi siempre hay algo que puedes hacer al respecto: reducir un endeudamiento, esperar a superar un periodo de prueba, corregir un dato erróneo o replantear el importe. Esta guía te ayuda a ordenar esas decisiones." },
        ],
      },
      {
        title: "Tu derecho a conocer el motivo",
        bloques: [
          { p: "La Ley 5/2019 de contratos de crédito inmobiliario establece que, cuando se deniega una solicitud, el prestamista **informará por escrito y sin demora** al solicitante (y, en su caso, al fiador o avalista) del resultado, **advirtiéndole de forma motivada de la denegación**. Si la decisión se basa en un tratamiento automático de datos, también debe decírtelo." },
          { p: "Además, cuando la denegación se basa en el resultado de una consulta a una base de datos, el banco debe entregarte una copia del resultado e informarte de los pormenores de esa base: su nombre, su responsable y tu derecho a acceder a ella. Es la información que necesitas para actuar." },
          { nota: "Pide el motivo por escrito, aunque te lo hayan adelantado de palabra. Un correo a tu gestor con la pregunta «¿cuál ha sido el motivo concreto de la denegación?» basta para tener constancia y para saber qué corregir.", titulo: "Qué hacer hoy mismo" },
        ],
      },
      {
        title: "Las causas más frecuentes",
        bloques: [
          { ul: [
            "**Endeudamiento alto.** La cuota de la nueva hipoteca más tus otras cuotas supera el porcentaje de tus ingresos que la entidad tolera, que suele rondar el 35 % como referencia.",
            "**Ingresos poco estables o poco documentables.** Contratos temporales, periodo de prueba, ingresos irregulares o no declarados. Repasa [tu situación laboral](/guias/hipoteca-segun-tu-situacion-laboral).",
            "**Historial de pagos.** Impagos o deudas vencidas en ficheros como la CIRBE o los de morosidad (ASNEF, RAI). Hay más en [historial de crédito: CIRBE, ASNEF](/guias/historial-credito-cirbe-asnef-hipoteca).",
            "**Entrada insuficiente.** La entidad financia un porcentaje del valor y necesita que aportes el resto más los gastos. Mira [financiar el 80, el 90 o el 100 %](/guias/hipoteca-80-90-100-financiacion).",
            "**Tasación inferior al precio.** El banco presta sobre el menor de los dos valores, el de la tasación o el del precio de compra. Más en [tasación de la vivienda](/guias/tasacion-vivienda-hipoteca).",
            "**Edad y plazo.** Una edad avanzada acorta el plazo posible, lo que sube la cuota y el endeudamiento.",
            "**Documentación incompleta o incoherente.** Datos que no cuadran entre nóminas, extractos y declaración, o que faltan.",
            "**Características de la vivienda o política de la entidad.** Algunas viviendas (cargas, ocupación, zonas con poca demanda, estado de conservación) o algunos perfiles quedan fuera del apetito de un banco concreto.",
          ] },
        ],
      },
      {
        title: "Un ejemplo con números: el endeudamiento",
        bloques: [
          { p: `Supón unos ingresos de ${eur(D.ingresos)} netos al mes, ${eur(D.deudas)} al mes de otras deudas y una solicitud de ${eur(D.capital)} al 3 % a 25 años. La cuota de la hipoteca sería de ${eur(base.cuota, 2)}. Sumada a las otras deudas, el endeudamiento total es del **${pct(base.ratio, 1)}** de los ingresos, por encima del 35 % de referencia: motivo probable de denegación.` },
          { tabla: "denegada-escenarios" },
          { p: `Cinco cambios distintos, con efectos distintos: cancelar la deuda de ${eur(D.deudas)} al mes lleva el endeudamiento al ${pct(sinDeuda.ratio, 1)}; alargar el plazo a 30 años lo deja en el ${pct(plazo30.ratio, 1)} (con más intereses en total); un segundo titular con ${eur(1200)} de ingresos lo baja al ${pct(cotitular.ratio, 1)}; y pedir ${eur(20000)} menos lo deja en el ${pct(menos.ratio, 1)}. Cuál te conviene depende de tu caso: por eso necesitas saber el motivo exacto.` },
        ],
      },
      {
        title: "Plan de 90 días para volver a intentarlo",
        bloques: [
          { fig: "plan-90-dias" },
          { p: "El orden importa. Primero entiendes el motivo, después compruebas que los datos que maneja el banco son correctos, luego corriges lo que dependa de ti, rehaces las cuentas y solo entonces vuelves a presentar el caso. Presentar de nuevo la misma solicitud sin cambiar nada rara vez da un resultado distinto." },
        ],
      },
      {
        title: "Cómo consultar tus ficheros",
        bloques: [
          { h3: "CIRBE: el informe del Banco de España" },
          { p: "La CIRBE registra los préstamos, créditos y avales que tienes con las entidades financieras. Tu informe es **gratuito** y puedes pedirlo por la sede electrónica del Banco de España. Es útil porque es lo primero que consulta un banco y porque puede contener datos que no recordabas o que no son correctos; si es así, pídele a la entidad que los corrija." },
          { h3: "Ficheros de morosidad" },
          { p: "ASNEF, RAI y otros son ficheros privados que recogen deudas impagadas. Tienes derecho a saber si figuras en ellos y a pedir la corrección o la cancelación de datos inexactos. Para ello, dirígete por escrito al responsable del fichero. Si la deuda es real, la solución es pagarla o negociarla y pedir la baja del fichero." },
          { nota: "Desconfía de cualquiera que te garantice «limpiar tu nombre» o aprobarte la hipoteca a cambio de dinero por adelantado. Ni se puede garantizar una aprobación ni existen atajos legales para borrar una deuda real.", titulo: "Ojo con las promesas fáciles" },
        ],
      },
      {
        title: "Cuándo volver a intentarlo y con quién",
        bloques: [
          { p: "No existe un plazo legal que tengas que esperar entre una solicitud y la siguiente. La clave es volver **cuando el motivo esté resuelto**. Evita presentar solicitudes a ciegas en muchas entidades: lo más práctico es elegir dos o tres cuyo perfil de cliente encaje con el tuyo, o apoyarte en un [broker hipotecario](/guias/broker-hipotecario-como-funciona) que ya sabe qué política aplica cada banco." },
          { p: "Mientras tanto, mantén tus finanzas estables: no cambies de trabajo si puedes evitarlo, no contrates nuevas deudas y sigue ahorrando. Y recuerda que puedes [simular de nuevo tu presupuesto](/#calculadora) con la información corregida." },
        ],
      },
    ],
    faq: [
      { p: "¿Pueden denegarme la hipoteca sin explicarme el motivo?", r: "No. La Ley 5/2019 obliga al prestamista a informarte por escrito y de forma motivada cuando deniega la solicitud. Si solo te lo han comentado de palabra, pide la comunicación por escrito." },
      { p: "¿Aparece una hipoteca denegada en mi historial?", r: "Una solicitud denegada no es una deuda y no figura como riesgo en la CIRBE, que recoge las operaciones concedidas. Otra cosa son los ficheros de morosidad, que registran deudas impagadas, no solicitudes." },
      { p: "¿Cuántas solicitudes puedo presentar?", r: "No hay un límite legal. Pero presentar solicitudes sin haber resuelto el motivo de la primera denegación suele llevar al mismo resultado. Es mejor corregir y después presentar a un número reducido de entidades." },
      { p: "¿Un avalista garantiza que me concedan la hipoteca?", r: "No. Puede reforzar tu solicitud, pero el banco también estudiará su situación y quien avala asume un riesgo importante. Lee [ayuda de la familia para la entrada](/guias/ayuda-familiar-entrada-hipoteca) antes de pedirlo." },
      { p: "¿Cuánto tarda en actualizarse un dato corregido en un fichero?", r: "Depende del fichero y de la entidad que lo comunicó. Pide siempre una confirmación por escrito de la corrección y comprueba después que el dato ha cambiado antes de volver a presentar la solicitud." },
    ],
    sources: [F_LCCI, F_BDE_CIRBE, F_BDE_GUIA],
  },

  {
    fecha: "2026-11-14",
    slug: "ayuda-familiar-entrada-hipoteca",
    title: "Ayuda de la familia para la entrada: donación, préstamo, aval o copropiedad",
    short: "Ayuda familiar para la entrada",
    description: "Cuatro formas de recibir ayuda de tu familia para comprar casa, qué piden los bancos, cómo justificar el origen del dinero y qué conviene consultar antes sobre impuestos.",
    categoria: "perfil",
    icono: "personas",
    resumen: [
      "Hay cuatro fórmulas: **donación, préstamo, aval y copropiedad**. Cada una cambia quién asume el riesgo y cómo la valora el banco.",
      "Documenta todo: transferencias bancarias, un documento que acredite la donación o el préstamo y el origen del dinero. Evita el efectivo.",
      "La donación tributa en el Impuesto de Donaciones, que gestiona cada comunidad autónoma, con plazos y bonificaciones propios. Consulta el tuyo antes de recibir el dinero.",
      "El aval es la fórmula más delicada: quien avala responde de tu deuda con todo su patrimonio.",
    ],
    secciones: [
      {
        title: "Por qué la entrada es el principal obstáculo",
        bloques: [
          { p: "Las entidades financian, en general, una parte del valor de la vivienda (con frecuencia hasta el 80 %) y esperan que aportes el resto con tus ahorros, además de los impuestos y gastos de la compra. Es el escollo más común para quien tiene ingresos suficientes para pagar la cuota pero no ha podido ahorrar tanto." },
          { tabla: "ayuda-familiar-numeros" },
          { p: hueco > 0
            ? `En el ejemplo, para una vivienda de ${eur(AY.precio)} hacen falta ${eur(AY.necesario)} de ahorro y se dispone de ${eur(AY.ahorros)}: faltan ${eur(AY.faltaSinAyuda)}. Con ${eur(AY.ayuda)} de ayuda familiar, la diferencia baja a ${eur(hueco)}, que se podría cubrir con un poco más de ahorro o negociando el precio.`
            : `En el ejemplo, para una vivienda de ${eur(AY.precio)} hacen falta ${eur(AY.necesario)} de ahorro y se dispone de ${eur(AY.ahorros)}: faltan ${eur(AY.faltaSinAyuda)}. Con ${eur(AY.ayuda)} de ayuda familiar, la compra sale: incluso sobrarían ${eur(-hueco)}.` },
          { p: "Antes de decidir cómo se recibe esa ayuda, entiende que no todas las fórmulas son equivalentes: cambian los impuestos, el riesgo familiar y la manera en que el banco las computa." },
        ],
      },
      {
        title: "Las cuatro fórmulas, comparadas",
        bloques: [
          { tabla: "ayuda-familiar-formulas" },
        ],
      },
      {
        title: "Donación de dinero",
        bloques: [
          { p: "Es la fórmula más sencilla para el banco: el dinero pasa a ser tuyo y no hay deuda que devolver. Por eso suele ser la mejor valorada, siempre que quede **documentada** y el dinero esté ya en tu cuenta cuando se estudie la operación." },
          { ul: [
            "**Transferencia bancaria** desde la cuenta del donante a la tuya, con un concepto claro («donación de [nombre] para compra de vivienda»). Evita el efectivo.",
            "**Documento de donación.** Puede ser un documento privado o una escritura pública. Algunas comunidades condicionan sus beneficios fiscales a que la donación se formalice ante notario: pregunta antes.",
            "**Impuesto de Donaciones.** Es un impuesto estatal gestionado por las comunidades autónomas (Ley 29/1987), con tipos, reducciones y bonificaciones propios. Con carácter general el plazo para presentarlo es corto (suele ser de 30 días hábiles), pero compruébalo en tu comunidad.",
            "**Efectos en la herencia.** Una donación puede computarse como adelanto de lo que corresponderá al donatario en la herencia. Conviene hablarlo en familia y, si hay más hijos, con un notario.",
          ] },
        ],
      },
      {
        title: "Préstamo familiar",
        bloques: [
          { p: "El familiar te presta el dinero y tú lo devuelves, con o sin intereses. Es más flexible para la familia, pero el banco lo mira con más cautela: si hay obligación de devolver, puede contarlo como una deuda más al calcular tu endeudamiento y algunas entidades no aceptan como entrada dinero que procede de otro préstamo." },
          { p: "Si optas por esta vía, formalízalo en un **contrato por escrito** con el importe, el plazo y el calendario de devolución. Si se pactan intereses, quien presta tiene un rendimiento que debe declarar en su IRPF. Según el caso, el contrato puede tener que presentarse en la hacienda de tu comunidad, aunque resulte exento: consúltalo con un asesor." },
        ],
      },
      {
        title: "Aval o fiador",
        bloques: [
          { p: "Aquí el familiar no aporta dinero: **garantiza la hipoteca** con su patrimonio e ingresos. El banco estudia su solvencia como si fuera otro solicitante y suele pedir que firme el contrato. Quien avala responde de la deuda con todos sus bienes presentes y futuros si tú dejas de pagar, y es habitual que renuncie a los llamados beneficios de excusión, orden y división, lo que permite al banco reclamarle directamente." },
          { nota: "Quien avala debe leer los mismos documentos que tú —la FEIN, la FiAE y el contrato— antes de firmar y entender hasta dónde llega su responsabilidad. Si no puedes asumir con seguridad esa cuota, no pidas un aval: es una decisión que puede afectar a toda una familia.", titulo: "Una decisión grave" },
        ],
      },
      {
        title: "Compra en copropiedad",
        bloques: [
          { p: "El familiar compra contigo una parte de la vivienda: figura en la escritura y, normalmente, en la hipoteca como cotitular. Sus ingresos y ahorros se suman a los tuyos, lo que mejora la solicitud, pero os liga legalmente: ambos sois deudores y propietarios." },
          { p: "El Código Civil reconoce que ningún copropietario está obligado a permanecer en la comunidad, de modo que cualquiera puede pedir la división del bien. Por eso conviene regular por escrito, antes de comprar, qué ocurre si uno quiere vender, si alguien deja de pagar o si hay un conflicto. Es el tipo de acuerdo que un notario o un abogado ayudan a redactar." },
        ],
      },
      {
        title: "Cómo justificar el origen del dinero",
        bloques: [
          { p: "Los bancos y los notarios están sujetos a la normativa de prevención del blanqueo de capitales (Ley 10/2010) y pueden pedirte que acredites de dónde viene el dinero de tu entrada. No es una sospecha: es un trámite habitual. Cuanto antes lo prepares, menos retrasos tendrás." },
          { ul: [
            "**Ahorros propios:** extractos de los últimos meses y, si procede, nóminas.",
            "**Dinero de una venta o una herencia:** contrato o escritura y justificante del cobro.",
            "**Dinero de un familiar:** transferencia y documento de donación o de préstamo, y, si te lo piden, justificantes de dónde lo obtuvo el familiar.",
            "**Evita ingresos en efectivo** en tu cuenta justo antes de pedir la hipoteca: pueden exigirte explicaciones adicionales.",
          ] },
        ],
      },
      {
        title: "Antes de formalizar la ayuda",
        bloques: [
          { ol: [
            "Habla con la familia: cómo afecta a la herencia futura y qué ocurriría si hay cambios (un divorcio, un fallecimiento, una pérdida de empleo).",
            "Consulta la fiscalidad de tu comunidad autónoma o pregunta a un asesor o notario.",
            "Elige la fórmula y documéntala por escrito antes de mover el dinero.",
            "Usa siempre transferencias bancarias y conserva los justificantes.",
            "Cuéntaselo a la entidad desde el principio: no esperes a que te lo pregunten.",
          ] },
          { p: "Y si aun así no llega, hay alternativas: más tiempo de ahorro ([cuánto ahorrar para la entrada](/guias/cuanto-ahorrar-entrada-hipoteca)), financiación superior al 80 % ([cuándo es posible](/guias/hipoteca-80-90-100-financiacion)) o ayudas públicas para jóvenes ([ayudas y aval](/guias/hipoteca-jovenes-ayudas-aval))." },
        ],
      },
    ],
    faq: [
      { p: "¿Pueden mis padres darme dinero para la entrada sin pagar impuestos?", r: "Las donaciones tributan en el Impuesto de Donaciones. En muchas comunidades hay reducciones o bonificaciones importantes entre padres e hijos, pero normalmente hay que presentar la declaración en el plazo previsto. Consulta la normativa de tu comunidad o a un asesor." },
      { p: "¿Puede el banco negarse a aceptar una donación como parte de la entrada?", r: "Cada entidad aplica sus criterios. Lo habitual es que acepte una donación bien documentada y ya ingresada en tu cuenta, pero conviene confirmarlo antes de comprometer la operación." },
      { p: "¿Un préstamo familiar cuenta como deuda para el banco?", r: "Si hay obligación de devolver el dinero, la entidad puede incluir la cuota en tu endeudamiento, lo que puede reducir el importe que te concedan. Pregunta cómo lo tratan antes de formalizarlo." },
      { p: "Si mis padres avalan mi hipoteca, ¿qué arriesgan?", r: "Responden de la deuda con todo su patrimonio si tú dejas de pagar y el banco les reclama. Por eso es una decisión que debe tomarse con información completa y sin presión." },
      { p: "¿Es mejor una donación o un préstamo?", r: "Para el banco suele ser más sencilla la donación. Para la familia, la elección depende de la fiscalidad de la comunidad, de si hay más herederos y de si la ayuda se plantea como definitiva o como adelanto. No hay una respuesta única: conviene consultarlo." },
    ],
    sources: [F_ISD, F_LPBC, F_LCCI, F_NOTARIOS, F_BDE_GUIA],
  },
];
