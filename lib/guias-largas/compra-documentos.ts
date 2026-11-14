import { GUIAS } from "@/lib/guias";
import { eur } from "@/lib/hipoteca/calculo";
import { F_BDE_CIRBE, F_LCCI } from "./fuentes";
import { EJ_AHORRO_COMPRA as A, SUPUESTOS_COMPRA as S } from "./presupuesto-ejemplos";
import type { GuiaLarga } from "./tipos";

const fechaOriginal = (slug: string) => GUIAS.find((g) => g.slug === slug)!.fecha;
const F_NOTARIOS_COMPRA = { label: "Consejo General del Notariado: comprar una vivienda", url: "https://www.notariado.org/comprar-una-vivienda/" };
const F_REPARTO = { label: "Banco de España: qué gastos pagas al contratar una hipoteca", url: "https://clientebancario.bde.es/pcb/es/blog/que-gastos-te-toca-pagar-cuando-contratas-una-hipoteca-.html" };
const F_IVA_ITP = { label: "Agencia Tributaria: compro una vivienda, ¿IVA o ITP?", url: "https://sede.agenciatributaria.gob.es/Sede/iva/iva-operaciones-inmobiliarias/compro-vivienda-tengo-que-pagar-itp.html" };
const F_CONSUMO = { label: "Ministerio de Consumo: impuestos al comprar una vivienda", url: "https://www.dsca.gob.es/es/consumo/preguntas-frecuentes/que-impuestos-tengo-que-pagar-si-compro-vivienda" };
const F_DOCUMENTOS = { label: "Bankinter: documentación habitual para solicitar una hipoteca (ejemplo de entidad)", url: "https://www.bankinter.com/banca/preguntas-frecuentes/hipotecas/que-documentacion-necesito-para-solicitar-una-hipoteca" };
const F_RENTA = { label: "Agencia Tributaria: consulta y copia de declaraciones ya presentadas", url: "https://sede.agenciatributaria.gob.es/Sede/irpf/declaraciones-presentadas/consulta-declaraciones-presentadas.html" };
const F_VIDA = { label: "Seguridad Social: informe de tu vida laboral", url: "https://portal.seg-social.gob.es/wps/portal/importass/importass/Categorias/Vida+laboral+e+informes/Informes+sobre+tu+situacion+laboral/Informe+de+tu+vida+laboral" };

export const GUIAS_COMPRA_DOCUMENTOS: GuiaLarga[] = [
  {
    fecha: fechaOriginal("gastos-comprar-vivienda"), actualizada: "2026-11-14",
    slug: "gastos-comprar-vivienda",
    title: "Gastos al comprar una vivienda: quién paga qué y ejemplo completo",
    short: "Prepara la entrada y los gastos",
    description: "Separa entrada, impuestos y gastos de compra de los del préstamo. Ejemplo de una vivienda de 200.000 €, reparto de costes y pagos antes de la firma.",
    categoria: "cuenta", icono: "cartera",
    resumen: [
      "El precio anunciado no es el presupuesto completo. Además de la parte que no financies, necesitas prever **impuestos y los trámites que te correspondan**.",
      "La compraventa y la hipoteca son operaciones distintas. Que el banco pague la formalización del préstamo no significa que asuma los costes de adquirir la vivienda.",
      `En nuestro ejemplo de ${eur(A.precio)}, financiando el 80 %, el dinero propio necesario es ${eur(A.firma)}: entrada más un impuesto hipotético del 7 % y gastos estimados. La reserva se calcula aparte.`,
      "Antes de firmar arras, pide un presupuesto desglosado y comprueba cuándo debes tener disponible cada cantidad.",
    ],
    secciones: [
      { title: "Tres conceptos que conviene separar desde el principio", bloques: [
        { p: "Para preparar tu presupuesto, abre tres columnas: precio de compra, impuestos y otros gastos. Después indica qué parte del precio cubriría el préstamo y qué parte saldrá de tu ahorro. Así podrás comparar viviendas sin confundir el coste de adquirirlas con la cantidad que necesitas tener disponible." },
        { ul: [
          "**Entrada:** parte del precio que aportas tú. No es un gasto adicional al precio de la casa.",
          "**Impuestos:** pagos asociados a la adquisición. Dependen de la operación y del territorio; no se calculan sobre el dinero que te presta el banco.",
          "**Trámites y servicios:** notaría, registro, gestiones, tasación u otros servicios, con su presupuesto y su reparto correspondiente.",
        ] },
        { p: "La reserva para imprevistos es una cuarta cantidad que decides conservar, no un pago obligatorio al comprar. Si necesitas calcular el objetivo de ahorro completo, continúa con [cuánto ahorrar para la entrada y los gastos](/guias/cuanto-ahorrar-entrada-hipoteca)." },
      ] },
      { title: "Quién paga: distingue la compra del préstamo", bloques: [
        { tabla: "gastos-reparto" },
        { p: "Pide que cualquier provisión identifique a qué escritura y servicio corresponde cada partida. Una línea que diga simplemente «notaría» o «gestoría» puede ocultar que se están mezclando operaciones diferentes. Pregunta también quién solicita y paga las copias." },
        { p: "En la compraventa, revisa los pactos del contrato y su validez con la notaría antes de dar por hecho que un concepto corresponde enteramente al comprador o al vendedor. El reparto del préstamo tiene sus propias reglas y no sustituye esa comprobación." },
      ] },
      { title: "Impuestos: vivienda usada y primera entrega no se presupuestan igual", bloques: [
        { p: "Con carácter general, una vivienda usada tributa por ITP. En la primera entrega por el promotor, en Península y Baleares, corresponde IVA y normalmente AJD de la compraventa. Canarias, Ceuta y Melilla tienen particularidades. La calificación fiscal de la operación importa más que la etiqueta del anuncio." },
        { p: "No sumes automáticamente IVA e ITP como si ambos se aplicaran a cualquier vivienda. Tampoco confundas el AJD de una compra sujeta a ese impuesto con el AJD del préstamo hipotecario. Para resolver qué tributo corresponde, la AEAT ofrece un calificador de operaciones inmobiliarias en la página enlazada entre las fuentes." },
        { p: "Anota la administración competente, la base imponible, el tipo y los requisitos de posibles reducciones. No presupongas que la base siempre coincide con el precio ni que un beneficio se aplica solo por tu edad. Confirma estos datos antes de cerrar el presupuesto; un pequeño cambio porcentual puede mover miles de euros." },
        { p: "La [calculadora de impuestos de compra](/herramientas/impuestos-compra-vivienda) sirve para una primera estimación por comunidad y tipo de vivienda. Contrasta el resultado y los beneficios aplicables con la administración tributaria de tu operación. Los valores orientativos de una herramienta no sustituyen esa comprobación." },
      ] },
      { title: "Ejemplo: comprar por 200.000 € con un préstamo del 80 %", bloques: [
        { p: `Usamos la misma vivienda de ${eur(A.precio)} de la guía de ahorro. Suponemos un préstamo de ${eur(A.precio - A.entrada)}, un impuesto inventado del 7 % sobre el precio y ${eur(A.gastos)} de otros gastos. No representa un presupuesto de una entidad ni el impuesto vigente de una comunidad.` },
        { tabla: "gastos-ejemplo" },
        { p: `El coste inicial de adquirir la vivienda en este ejercicio es ${eur(A.precio + A.impuestos + A.gastos)}. De ese importe, ${eur(A.precio - A.entrada)} se cubrirían con deuda y ${eur(A.firma)} con dinero propio. Esta cuenta no incluye los intereses y costes futuros de devolver el préstamo.` },
        { p: `Los ${eur(A.gastos)} proceden de las estimaciones del motor para notaría y registro de la compra, gestión y tasación. Presuponen que el comprador reserva esas cantidades; no fijan quién debe pagarlas por ley. Sustituye cada estimación por el importe que te corresponda y evita volver a añadir los gastos de formalización hipotecaria que asume el banco.` },
        { p: `Si quieres conservar ${eur(S.reserva)} después de comprar, el objetivo de ahorro pasa a ${eur(A.objetivo)}. Esa reserva permanece a tu disposición. No la mezcles con una provisión que tienes que transferir para gestionar la operación.` },
      ] },
      { title: "Si ya has pagado arras, no las cuentes dos veces", bloques: [
        { p: `Imagina que, dentro del ejemplo, ya entregaste 10.000 € a cuenta del precio. Tu aportación propia al precio sigue siendo ${eur(A.entrada)}; quedarían ${eur(A.entrada - 10000)} de esa aportación. Si aún no has pagado impuestos ni otros gastos, el dinero propio pendiente sería ${eur(A.firma - 10000)}.` },
        { nota: `10.000 € ya entregados + ${eur(A.firma - 10000)} pendientes = ${eur(A.firma)} de aportación total. La señal cambia el calendario del dinero, no añade otros 10.000 € al precio.`, titulo: "La comprobación que evita duplicar la señal" },
        { p: "Esto supone que lo entregado se descuenta efectivamente del precio y que la compra llega a completarse. Revisa las condiciones de la reserva y las arras antes de firmar, especialmente qué ocurre si no obtienes financiación. Puedes preparar esa revisión con [la guía de arras y reserva](/guias/arras-contrato-reserva-compra)." },
      ] },
      { title: "Cuándo necesitas el dinero: organiza un calendario", bloques: [
        { ol: [
          "**Antes de comprometerte:** identifica el impuesto y pide presupuestos. Comprueba el ahorro disponible y la financiación prevista.",
          "**Reserva o arras, si las hay:** anota importe, fecha y condiciones. Guarda el contrato y el justificante del pago.",
          "**Durante el estudio:** pregunta cuándo se paga la tasación y qué gestiones has autorizado. No confundas el pago de un estudio con la concesión del préstamo.",
          "**Preparación de la firma:** solicita el detalle de fondos y provisiones, separando lo ya pagado, lo pendiente y la reserva que conservarás.",
          "**Después:** conserva facturas, justificantes fiscales y liquidación de la provisión. Comprueba que el saldo y los conceptos coinciden con tu presupuesto.",
        ] },
        { p: "No existe una fecha única de pago para todos los conceptos y territorios. Confirma con quien gestiona la operación los plazos concretos y el medio de pago. Saber que tienes suficiente ahorro total no basta si una parte no estará disponible el día que la necesitas." },
      ] },
      { title: "Partidas que debes añadir si existen en tu compra", bloques: [
        { ul: [
          "Honorarios de agencia o intermediación que te correspondan: solicita importe, impuestos, servicio y momento de cobro por escrito.",
          "Comisiones y productos de la oferta hipotecaria: separa pagos iniciales de seguros y otros costes periódicos al comparar propuestas.",
          "Revisión técnica, asesoramiento, reforma, muebles, mudanza o altas de suministros: usa presupuestos para tu vivienda.",
          "Costes de tu vivienda actual o de una venta simultánea, si dependes de ese dinero para comprar.",
        ] },
        { p: "Después de las llaves siguen la cuota y los gastos de vivir en la casa. Revisa [el presupuesto mensual con hipoteca](/guias/presupuesto-mensual-con-hipoteca). Si el ahorro inicial encaja pero el mes a mes queda demasiado justo, vuelve al precio objetivo antes de asumir compromisos." },
        { p: "Para adaptar los números a tu caso puedes [solicitar una simulación gratuita](/simulacion-gratuita). Ten a mano precio orientativo, ahorro que dedicarías y datos básicos de tus ingresos; el presupuesto definitivo dependerá de la vivienda, de los profesionales y de la oferta concreta." },
      ] },
    ],
    faq: [
      { p: "¿La entrada es un gasto que se suma al precio?", r: "Es parte del precio que pagas con dinero propio. Para calcular el coste inicial suma precio, impuestos y gastos. Para calcular el ahorro necesario resta además el préstamo previsto. Son dos cuentas diferentes." },
      { p: "¿El banco paga todos los gastos al darme una hipoteca?", r: "No. El reparto legal de la formalización del préstamo no cubre automáticamente los impuestos ni los gastos de la compraventa. Pide un desglose de ambas operaciones." },
      { p: "¿El impuesto del ejemplo es el que pagaré?", r: "No. El 7 % y la base igual al precio son hipótesis educativas. Confirma el tributo, la base y el tipo de tu operación, junto con los requisitos de cualquier reducción." },
      { p: "¿Una provisión de fondos es el coste definitivo?", r: "Es dinero anticipado para atender conceptos previstos. Solicita su detalle y después la liquidación y los justificantes; comprueba cualquier diferencia con quien gestione la provisión." },
      { p: "¿Las arras reducen el dinero que necesito después?", r: "Si se entregaron a cuenta del precio, reducen el pago pendiente. Guarda su justificante y descuéntalas una sola vez. Los impuestos y otros gastos siguen teniendo su propio cálculo y calendario." },
    ],
    sources: [F_REPARTO, F_LCCI, F_NOTARIOS_COMPRA, F_IVA_ITP, F_CONSUMO],
  },
  {
    fecha: fechaOriginal("documentacion-pedir-hipoteca"), actualizada: "2026-11-14",
    slug: "documentacion-pedir-hipoteca",
    title: "Documentación para pedir una hipoteca: lista por perfil y titular",
    short: "Prepara tu documentación",
    description: "Organiza los documentos de tu hipoteca si eres asalariado, autónomo o compras con otra persona. Lista personalizable para marcar e imprimir y errores que evitar.",
    categoria: "tramites", icono: "documento",
    resumen: [
      "Prepara dos carpetas: **personas que solicitan el préstamo** y **vivienda que se compra**. Si hay dos titulares, cada uno necesita justificar su situación.",
      "La documentación habitual incluye identidad, ingresos, ahorro y deudas; cambia según el perfil y la entidad. Pide su lista con los periodos exactos antes de reunirla.",
      "Más abajo puedes elegir uno o dos titulares, marcar documentos preparados e imprimir tu lista. Las marcas son temporales y no se envían documentos desde esta herramienta.",
      "Un expediente completo facilita la revisión, pero no equivale a una aprobación. Si cambian tus ingresos o la vivienda, actualiza la información que corresponda.",
    ],
    secciones: [
      { title: "Empieza pidiendo una lista concreta a la entidad", bloques: [
        { p: "Antes de descargar papeles, pregunta qué documento necesitan, de qué periodo y por qué canal debes entregarlo. «Extractos recientes» puede significar una petición diferente en cada entidad. Tener la lista por escrito permite saber qué está completo y qué debes actualizar, sin enviar varias veces versiones incompletas." },
        { p: "Distingue una primera orientación de un estudio de la operación. Para calcular un presupuesto inicial quizá todavía no tengas una vivienda elegida. Para revisar la garantía y preparar una oferta, la entidad necesitará información de la vivienda concreta. Indica claramente en qué fase estás." },
        { nota: "Documento solicitado · titular · periodo · fecha de descarga · estado. Con esas cinco columnas puedes organizar tu carpeta sin incluir contraseñas ni información innecesaria en su nombre.", titulo: "Un índice sencillo para tu expediente" },
      ] },
      { title: "Lista para marcar: adapta el perfil de cada titular", bloques: [
        { checklist: "documentacion" },
        { p: "Marca un elemento cuando hayas reunido lo que te han pedido, no cuando simplemente sepas dónde buscarlo. Si una partida no corresponde, consúltalo con la entidad y anótalo en tu copia impresa. El contador refleja preparación de tu lista; no valida la documentación ni mide la probabilidad de concesión." },
      ] },
      { title: "La carpeta común: identidad, ahorro y deudas", bloques: [
        { p: "Reúne la identificación vigente de cada solicitante, los documentos fiscales solicitados y los extractos del periodo indicado. Comprueba que se leen el titular, las fechas y las páginas completas. Si el banco pide información de tu residencia actual, añade el contrato y justificantes que especifique." },
        { p: "Separa el saldo disponible de los fondos que realmente puedes dedicar a comprar. Si tienes varias cuentas, prepara un pequeño índice para que pueda seguirse el recorrido del ahorro. Para una aportación familiar reciente, pregunta qué justificación necesitan de su origen y de su naturaleza: no presentes una deuda como si fuera ahorro acumulado." },
        { p: "Incluye los préstamos y avales existentes aunque no aparezcan en la cuenta donde cobras. Anota cuota, saldo pendiente y vencimiento, y aporta los justificantes pedidos. Si has cancelado una deuda recientemente, conserva el documento que lo acredita para explicar por qué difiere de información anterior." },
        { p: "Puedes consultar tus riesgos en la CIRBE a través de la sede del Banco de España enlazada en las fuentes. Úsala para revisar tu información junto con tus contratos y recibos. Si detectas una diferencia, aclárala antes del estudio en lugar de modificar u ocultar documentos." },
      ] },
      { title: "Si trabajas por cuenta ajena", bloques: [
        { p: "La entidad suele pedir contrato laboral, nóminas y vida laboral, además de la documentación común. Como ejemplo, Bankinter publica una petición de las tres últimas nóminas; confirma el número y los periodos con tu banco. Una lista de otra entidad sirve de referencia, no de requisito universal." },
        { ul: [
          "**Contrato y cambios:** reúne el contrato vigente y los anexos que expliquen cambios de jornada, categoría o situación.",
          "**Nóminas:** comprueba que los meses se suceden y que puedes explicar las diferencias, como pagas extra, variables o una baja.",
          "**Continuidad de los ingresos:** si hay periodos sin actividad o varios pagadores, prepara una explicación breve y los justificantes que te soliciten.",
          "**Otros ingresos:** no los incorpores como una cifra mensual fija sin poder documentar su origen y frecuencia.",
        ] },
        { p: "Si acabas de cambiar de empleo, entrega la situación actual e informa del cambio. Una nómina antigua puede explicar tu trayectoria, pero no sustituye al documento que describe lo que cobras ahora. Para entender cómo influye la estabilidad laboral, consulta [los perfiles laborales y la hipoteca](/guias/hipoteca-segun-tu-situacion-laboral)." },
      ] },
      { title: "Si eres autónomo: ordena la actividad, no solo los cobros", bloques: [
        { p: "El expediente tiene que permitir entender de dónde salen los ingresos y qué gastos tiene la actividad. Prepara la documentación de alta, las declaraciones fiscales y los justificantes de Seguridad Social que te pidan. La entidad concretará ejercicios y trimestres, y puede necesitar información adicional del negocio." },
        { p: "Los modelos dependen de tu régimen y de tus obligaciones. Pueden pedir declaraciones de IVA, pagos fraccionados de IRPF y resúmenes anuales cuando correspondan; no todos los autónomos presentan los mismos modelos. Si una actividad está exenta o no tienes obligación de presentar alguno, explica la situación con tu asesor y pregunta por la alternativa aceptada." },
        { ul: [
          "Agrupa las declaraciones por ejercicio y comprueba que incluyes el justificante de presentación, no un borrador.",
          "Separa facturación, gastos, impuestos e ingreso disponible para tu hogar. Un cobro elevado no equivale a beneficio neto.",
          "Si usas una cuenta para negocio y otra para gastos personales, prepara un índice que explique los traspasos.",
          "Si un trimestre fue excepcional, acompaña el dato de su contexto y documentación, sin sustituirlo por una previsión comercial.",
        ] },
        { p: "La [guía de hipotecas para autónomos](/guias/hipoteca-para-autonomos) desarrolla cómo preparar la parte económica. Si la actividad se realiza a través de una sociedad, confirma la documentación personal y la de la empresa por separado; no des por hecho que presentar las cuentas sociales sustituye tu expediente individual." },
      ] },
      { title: "Si solicitáis la hipoteca dos personas", bloques: [
        { p: "Organizad una subcarpeta por titular y una carpeta compartida para la vivienda. Cada persona aporta lo que acredita su identidad, ingresos, ahorro y deudas, con independencia de quién haga la mayoría de las gestiones. Si una trabaja por cuenta ajena y otra es autónoma, aplicad la lista de su perfil a cada una." },
        { p: "Un ejemplo práctico: el titular 1 reúne contrato y nóminas; el titular 2, información fiscal de su actividad. Ambos preparan sus extractos y obligaciones. La nota simple y las arras de la misma vivienda van en la carpeta común. Para una cuenta compartida, identifica a ambos titulares y evita contabilizar dos veces el mismo saldo." },
        { p: "Antes de entregar la solicitud, revisad que el importe de ahorro total y las cuotas coincidan con los documentos de los dos. Si una aportación procede de un familiar o de vender otra vivienda, dejad ese origen señalado para aportar los justificantes que correspondan." },
      ] },
      { title: "Qué documentos corresponden a la vivienda", bloques: [
        { p: "Cuando tengas una vivienda identificada, prepara dirección, precio acordado y la información registral solicitada. Si ya firmaste reserva o arras, incorpora el contrato y los justificantes de lo entregado. Si todavía no existe ese acuerdo, indícalo: no necesitas inventar un documento para completar una carpeta de orientación." },
        { p: "Pregunta qué otros documentos de la vivienda necesita la entidad y quién los aporta: vendedor, promotor, gestoría o tú. Anota qué sigue pendiente y si impide avanzar al siguiente paso. Antes de pagar una tasación, confirma que la entidad conoce la operación y qué requisitos exige al informe." },
        { p: "Reunir documentos para el banco no sustituye revisar la compra. Las cargas, la situación de comunidad y otros aspectos de la vivienda requieren sus propias comprobaciones. La [guía de arras y reserva](/guias/arras-contrato-reserva-compra) te ayuda a preparar las preguntas antes de comprometer dinero." },
      ] },
      { title: "Dónde obtenerlos y cómo evitar que te los pidan de nuevo", bloques: [
        { p: "La Seguridad Social permite consultar y obtener en PDF el informe de vida laboral en Import@ss. Si detectas errores, dispone de una opción para solicitar su corrección. La AEAT permite recuperar la declaración presentada y el justificante; una copia de la declaración y un certificado tributario no son el mismo documento. Confirma cuál te piden." },
        { ol: [
          "Descarga los archivos completos desde su fuente y comprueba que se abren y son legibles.",
          "Pon nombres claros: «titular-1_nomina_2026-10.pdf» o «actividad_IVA_periodo.pdf», sin números de cuenta ni identificadores en el nombre.",
          "Revisa la lista del banco y marca lo reunido, lo pendiente y lo que has consultado porque no corresponde a tu perfil.",
          "Entrega por el canal indicado por la entidad y conserva la confirmación. No compartas tus claves de acceso para que descarguen documentos por ti.",
          "Si cambia el empleo, el saldo disponible o la vivienda, informa y pregunta qué debes actualizar antes de seguir.",
        ] },
        { p: "Para una primera [simulación gratuita](/simulacion-gratuita) puedes empezar con tus datos básicos. El formulario de esta web no sirve para subir nóminas o documentos de identidad. Cuando avances al estudio, confirma con el profesional o la entidad el canal de documentación de tu caso." },
      ] },
    ],
    faq: [
      { p: "¿Tengo que tener todos los documentos para usar la calculadora?", r: "No. Puedes obtener una orientación con tus datos de ingresos, ahorro y deudas. Un estudio bancario posterior requiere justificar la información y conocer la operación concreta." },
      { p: "¿Cuántas nóminas o declaraciones me pedirán?", r: "Depende de la entidad y del perfil. Solicita la lista con los periodos exactos. Los ejemplos de una entidad no son una obligación idéntica para todos los bancos." },
      { p: "¿Todos los autónomos deben presentar modelos de IVA?", r: "No todos tienen las mismas obligaciones fiscales. Entrega los modelos de tu régimen y consulta cómo justificar los que no te corresponda presentar." },
      { p: "¿Sirven las capturas de pantalla de mi cuenta?", r: "Pregunta por el formato aceptado. Un extracto completo permite identificar periodo y titular; una captura recortada puede omitir información que la entidad necesita." },
      { p: "¿La lista guarda mis documentos o mis marcas?", r: "No admite archivos ni guarda las marcas al cerrar o recargar. Puedes imprimirla o usar Guardar como PDF en el cuadro de impresión para conservar tu lista." },
      { p: "¿Entregar todo garantiza la concesión?", r: "No. El banco estudia la solvencia y la operación. Preparar el expediente ayuda a revisar información, pero no obliga a conceder el préstamo ni a ofrecer unas condiciones concretas." },
    ],
    sources: [F_DOCUMENTOS, F_VIDA, F_RENTA, F_BDE_CIRBE, F_LCCI, F_NOTARIOS_COMPRA],
  },
];
