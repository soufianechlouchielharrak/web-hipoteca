import { GUIAS } from "@/lib/guias";
import type { GuiaLarga } from "./tipos";
import { F_LCCI, F_BDE_CONTRATACION, F_REGISTRADORES } from "./fuentes";

const fechaOriginal = (slug: string) => GUIAS.find(g => g.slug === slug)!.fecha;

export const GUIAS_ARRAS_NOTARIA: GuiaLarga[] = [
  {
    slug: "arras-contrato-reserva-compra", fecha: fechaOriginal("arras-contrato-reserva-compra"), actualizada: "2026-11-14",
    title: "Arras y contrato de reserva: cómo proteger tu dinero al comprar", short: "Arras y reserva",
    description: "Qué revisar antes de pagar una reserva o firmar arras, cómo pactar la financiación y un ejemplo de entrada sin contar dos veces la señal.",
    categoria: "tramites", icono: "documento",
    resumen: [
      "El nombre del documento no decide por sí solo si puedes recuperar la señal. Importan sus obligaciones, sus condiciones y el derecho aplicable.",
      "Las arras penitenciales deben pactarse con claridad. No presupongas que toda señal permite retirarte perdiendo únicamente lo entregado.",
      "Si dependes de una hipoteca, concreta por escrito qué sucede si la financiación no sale y cómo debes acreditarlo.",
      "La señal que se descuenta del precio forma parte de tu aportación: no la sumes otra vez a la entrada.",
    ],
    secciones: [
      { title: "Antes del contrato: identifica qué estás pagando", bloques: [
        { p: "Una vivienda encaja en tu presupuesto y la agencia te pide una transferencia para retirarla del mercado. Antes de pagar, solicita el documento completo y léelo sin limitarte al importe. Un texto llamado reserva puede contener obligaciones de compra, fechas y consecuencias económicas importantes. No existe una devolución automática solo porque la cantidad sea pequeña o porque el documento ocupe una página." },
        { p: "Haz tres preguntas: ¿quién recibe el dinero?, ¿en nombre de quién lo recibe? y ¿en qué supuestos debe devolverlo? Si cobra una agencia, identifica su intervención, la autorización que tiene y si el pago se entrega al vendedor, queda en depósito o remunera un servicio distinto. Una explicación verbal no sustituye estas condiciones." },
        { ul: ["Identifica a compradores, vendedores y representantes, y verifica que quien firma puede comprometer la venta.", "Describe la vivienda y sus anexos: garaje, trastero, referencia registral y lo que se incluye en el precio.", "Distingue el precio total, la cantidad anticipada y cualquier honorario separado.", "Exige un justificante del pago y conserva el contrato firmado por todas las partes."] },
      ] },
      { title: "Reserva, arras confirmatorias y penitenciales", bloques: [
        { p: "Una reserva suele organizar un periodo para preparar la operación, pero sus efectos dependen del texto. Las arras confirmatorias acreditan un compromiso y una entrega a cuenta; no ofrecen por sí mismas una salida libre a cambio de perder la señal. Las penales incorporan una consecuencia pactada para el incumplimiento. La relación entre penalización, cumplimiento y daños requiere revisar la cláusula concreta." },
        { p: "Las penitenciales permiten el desistimiento en los términos pactados: el comprador pierde la cantidad y el vendedor la devuelve duplicada. Esta previsión del artículo 1454 del Código Civil no convierte automáticamente cualquier reserva en arras penitenciales. Si se pretende ese régimen, debe quedar inequívocamente acordado." },
        { nota: "No hay un porcentaje único que debas aceptar como señal. La cantidad y el plazo se negocian. Valora cuánto dinero arriesgas antes de comprometerlo y consulta a un abogado o notario si el alcance de la cláusula no está claro.", titulo: "El título del documento no basta" },
      ] },
      { title: "Si necesitas hipoteca, concreta la condición de financiación", bloques: [
        { p: "Una simulación o un estudio inicial favorable no aseguran que el banco apruebe el préstamo necesario. Pueden quedar pendientes la tasación, la revisión documental o las condiciones definitivas. No firmes confiando únicamente en una conversación comercial y en que habrá tiempo para resolverlo después." },
        { p: "Pide asesoramiento para acordar una condición adaptada a tu compra. No sirve igual necesitar 120.000 € que 200.000 €, ni aceptar cualquier préstamo que uno compatible con tu presupuesto. Estas son las cuestiones que el contrato debería resolver; no son un modelo de cláusula para copiar sin revisión:" },
        { ol: ["Qué financiación se necesita: importe mínimo y condiciones relevantes, expresadas de forma comprobable.", "Hasta qué fecha debe solicitarse o conseguirse y qué actuación se exige al comprador.", "Qué documentación acredita una denegación, insuficiencia de importe u otra circunstancia prevista.", "Cómo y a quién se comunica el resultado, con un medio que deje constancia y un plazo definido.", "Qué cantidades se devuelven, quién las devuelve y en qué fecha; y qué sucede si las partes acuerdan ampliar el plazo."] },
        { p: "Una denegación no debe tratarse como una garantía general de devolución. Revisa lo firmado y la legislación aplicable: hay reglas civiles territoriales que pueden introducir particularidades. La protección de tu caso no se puede deducir solo de que hayas pedido una hipoteca." },
      ] },
      { title: "Ejemplo: una señal de 10.000 € no se suma dos veces", bloques: [
        { p: "Imagina una compraventa de 200.000 €, un préstamo finalmente aprobado de 160.000 € y una señal de 10.000 € que el contrato descuenta del precio. Tu aportación total al precio es de 40.000 €. Como ya has anticipado 10.000 €, quedarían 30.000 € propios por aportar al precio en la escritura, además de los 160.000 € del préstamo." },
        { ul: ["Precio total: 200.000 €.", "Señal ya entregada y descontable: 10.000 €.", "Precio pendiente para el vendedor: 190.000 €.", "Financiación del ejemplo: 160.000 €.", "Dinero propio restante para el precio: 30.000 €, más los impuestos y gastos que correspondan."] },
        { p: "La cuenta cambia si parte del pago remunera una intermediación y no se descuenta del precio. También cambia si el banco termina prestando menos de lo previsto: con 150.000 € de financiación necesitarías otros 10.000 € propios. Calcula los [impuestos y gastos de compra](/herramientas/impuestos-compra-vivienda) por separado y conserva una reserva para imprevistos." },
        { p: "Antes de comprometer la señal, prepara tu objetivo completo con la guía de [cuánto ahorrar para comprar](/guias/cuanto-ahorrar-entrada-hipoteca). Que la cuota parezca asumible no resuelve la falta de entrada." },
      ] },
      { title: "Qué comprobar de la vivienda y del calendario", bloques: [
        { p: "Solicita información registral actualizada y contrástala con lo que vas a comprar. Si existe una hipoteca del vendedor, pregunta cómo se coordinarán su pago y cancelación. Comprueba también qué documentación falta de la vivienda y qué parte se compromete a aportarla antes de la escritura." },
        { ul: ["Propiedad, representación y cargas: evita basarte únicamente en el anuncio o en una nota antigua.", "Ocupación y entrega: quién vive allí, cuándo se entregará la posesión y qué muebles o elementos permanecen.", "Comunidad y pagos pendientes: solicita los documentos correspondientes y aclara cómo se regularizan.", "Fecha límite realista: deja margen para tasación, estudio bancario y trámites notariales.", "Incidencias previstas: documentación incompleta, cargas sin resolver o financiación pendiente, con su procedimiento de aviso."] },
        { p: "Crea una carpeta con contrato, justificante bancario, anuncios relevantes y comunicaciones. Si cambia una fecha o condición, deja constancia firmada antes de que venza. Un mensaje que diga «ya lo arreglaremos» no permite saber si ambas partes han aceptado la misma prórroga." },
      ] },
      { title: "Si se acerca el vencimiento y falta la hipoteca", bloques: [
        { p: "Anota qué falta y pide al banco una situación concreta del expediente. Comunícalo al vendedor por el medio previsto en el contrato. Propón una ampliación con una fecha definida si ambas partes quieren continuar; no des por hecho que el plazo se suspende porque el banco siga estudiándolo." },
        { p: "Si la operación se bloquea, conserva las pruebas y consulta antes de firmar una renuncia, aceptar una penalización o enviar una comunicación que pueda interpretarse como desistimiento. Distingue entre negociar una solución y admitir una responsabilidad que todavía no se ha revisado." },
        { p: "Una vez encauzada la financiación, prepara los [documentos de la hipoteca](/guias/documentacion-pedir-hipoteca) y el [proceso de firma en notaría](/guias/proceso-firma-hipoteca-notaria). El contrato de arras y el calendario del préstamo deben permitir completar ambos sin prisas de última hora." },
      ] },
    ],
    faq: [
      { p: "¿Recupero las arras si el banco deniega la hipoteca?", r: "Depende de las condiciones del contrato, su cumplimiento y el derecho aplicable. Pacta expresamente la financiación y cómo se acredita su resultado; no presupongas una devolución automática." },
      { p: "¿Las arras son siempre el 10 %?", r: "No. El importe se negocia. Debes entender qué cantidad entregas, si se descuenta del precio y qué consecuencias tiene cada supuesto previsto." },
      { p: "¿Toda reserva permite retirarse perdiendo solo la señal?", r: "No. La posibilidad de desistir y sus consecuencias dependen del régimen acordado. Revisa el contenido completo aunque el documento se titule reserva." },
      { p: "¿La señal se añade a la entrada?", r: "Si es una entrega a cuenta que se descuenta del precio, forma parte de tu aportación y reduce lo que queda por pagar en la escritura. Los honorarios separados deben identificarse aparte." },
    ],
    sources: [
      { label: "BOE: Código Civil, artículos 1454 y 1455", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#art1454" },
      { label: "Consejo General del Notariado: qué es un contrato de arras penitenciales", url: "https://www.notariado.org/portal/en/-/%C2%BFqu%C3%A9-es-un-contrato-de-arras-penitenciales-" },
      F_REGISTRADORES,
    ],
  },
  {
    slug: "proceso-firma-hipoteca-notaria", fecha: fechaOriginal("proceso-firma-hipoteca-notaria"), actualizada: "2026-11-14",
    title: "Firma de la hipoteca en notaría: antes, durante y después", short: "Firma en notaría",
    description: "Organiza la FEIN, el acta previa, los pagos y las dos escrituras. Lista de comprobaciones para la firma y documentos que debes guardar después.",
    categoria: "tramites", icono: "llave",
    resumen: [
      "Hay dos citas distintas: el asesoramiento del acta previa y la firma de la escritura. No las confundas al reservar fecha.",
      "Coordina la documentación del banco, el dinero propio y los pagos al vendedor antes de cerrar el calendario.",
      "Comprueba que la escritura coincide con lo acordado: capital, plazo, tipo, productos, comisiones y personas obligadas.",
      "Después de firmar quedan impuestos, inscripción y liquidación de provisiones. Pide justificantes y un responsable para cada trámite.",
    ],
    secciones: [
      { title: "Tres documentos y dos momentos diferentes", bloques: [
        { p: "El banco te comunica que la operación está aprobada. Antes de fijar la mudanza, organiza el recorrido que queda: recibir y revisar la oferta, completar el asesoramiento notarial previo y coordinar la compraventa con el préstamo. Una aprobación comercial no significa que puedas firmar cualquier día a partir de ese momento." },
        { ul: ["FEIN: recoge las condiciones personalizadas de la financiación. Es el documento de referencia para comparar la oferta con la escritura.", "FiAE y documentación complementaria: advierten de condiciones relevantes y permiten revisar riesgos y gastos.", "Proyecto de contrato: permite conocer el texto del préstamo antes de la firma."] },
        { p: "La normativa estatal de crédito inmobiliario exige entregar la documentación con al menos diez días naturales de antelación. Confirma con la notaría el plazo aplicable a tu operación y territorio, la recepción completa y la fecha posible de firma. La comparecencia para el acta debe producirse, como tarde, el día anterior a la escritura del préstamo." },
        { p: "Pide a la entidad y a la notaría que te confirmen las fechas concretas. No utilices un cálculo genérico de días para comprometer una fecha de arras o pagar una mudanza. Si cambia la oferta, consulta cómo afecta al calendario antes de dar por válida la cita anterior." },
      ] },
      { title: "Cómo preparar el acta previa", bloques: [
        { p: "Puedes elegir notario. Comunica tu elección al banco y pregunta a la notaría qué datos necesita para localizar y revisar el expediente. En el asesoramiento previo se comprueba la documentación y se resuelven dudas antes de comprometerte en la escritura. El acta es gratuita; no es la compraventa ni una entrega de llaves." },
        { p: "Lleva una lista de preguntas por escrito. Resulta más útil preguntar «¿cuánto subiría mi TIN si dejo este seguro?» que pedir una explicación general de todas las bonificaciones. Si intervienen fiadores o garantes, confirma sus comparecencias y qué obligaciones asumirán." },
        { ol: ["Capital y vencimiento: cuánto recibes, cuándo empieza el pago y cuándo termina.", "Tipo: si es fijo, variable o mixto, cómo se revisa y qué ocurre después del tramo inicial.", "Bonificaciones: coste, duración y consecuencias de dejar de cumplir cada condición.", "Amortización: cómo solicitarla, compensación aplicable y opciones de cuota o plazo.", "Riesgos: qué bienes y personas responden y cuáles son las consecuencias del impago."] },
        { p: "Haz una simulación con el [cuadro de amortización](/herramientas/cuadro-amortizacion-hipoteca) para reconocer cuota, capital e intereses. Si hay productos, usa también la [comparadora de TAE](/herramientas/calculadora-tae-hipoteca). Son apoyos para preparar preguntas; la escritura y la FEIN definen las condiciones reales." },
      ] },
      { title: "Un calendario práctico para coordinar la operación", bloques: [
        { p: "Trabaja con hitos confirmados, no con una fecha prometida de palabra. Un esquema útil es el siguiente; no sustituye los plazos legales ni garantiza cuánto tardará cada expediente:" },
        { ol: ["Oferta completa recibida: guarda los archivos y comprueba los titulares y condiciones.", "Notaría elegida: confirma que dispone de la documentación y pregunta por el asesoramiento previo.", "Dudas y acta resueltas: verifica que no quedan incidencias que impidan la escritura.", "Pagos preparados: acuerda importes, destinatarios, medio y costes bancarios con suficiente antelación.", "Cita definitiva: confirma la disponibilidad de todas las partes, documentos y fondos.", "Seguimiento posterior: identifica quién liquidará cada impuesto, presentará las escrituras y justificará los gastos."] },
        { p: "Si el contrato de [arras](/guias/arras-contrato-reserva-compra) vence antes de completar estos hitos, habla con el vendedor y consulta una ampliación por escrito. La notaría no puede resolver una falta de plazo contractual haciendo desaparecer las comprobaciones previas." },
      ] },
      { title: "Prepara el dinero: precio, préstamo y provisiones", bloques: [
        { p: "Supón una compra por 200.000 €, con 10.000 € ya anticipados y un préstamo de 160.000 €. Quedan 190.000 € de precio por satisfacer: 160.000 € financiados y 30.000 € propios. Los impuestos y gastos que te correspondan requieren fondos adicionales. La señal no se paga otra vez." },
        { p: "Solicita una relación escrita de cada pago: importe, beneficiario y medio. Si el vendedor tiene una hipoteca, habrá que coordinar la cantidad destinada a su entidad con el resto del precio y los trámites de cancelación. No deduzcas por tu cuenta cuánto recibe cada parte." },
        { ul: ["Verifica los datos de pago por un canal conocido, especialmente si recibes un cambio de cuenta a última hora.", "Consulta límites, disponibilidad y comisiones de cheques o transferencias con el banco antes del día de firma.", "Distingue provisión de fondos de factura definitiva y pide el desglose por operación.", "Conserva los justificantes de la señal y de tus aportaciones para explicar el origen y el destino de los fondos."] },
        { p: "La compra y el préstamo tienen un reparto de gastos diferente. Revisa la [guía de gastos de compra](/guias/gastos-comprar-vivienda) y pregunta qué importes debes aportar tú. Que la entidad asuma la formalización hipotecaria no significa que financie automáticamente los impuestos de adquirir la casa." },
      ] },
      { title: "El día de la firma: una lista corta para leer con calma", bloques: [
        { p: "Habitualmente se coordinan la compraventa y el préstamo en la misma cita, con escrituras distintas. Confirma quién debe acudir y lleva el documento de identidad vigente y lo que la notaría haya solicitado. La intervención de representantes, cónyuges o garantes debe quedar preparada antes." },
        { ul: ["Datos personales y vivienda: nombres, identificaciones, finca, anexos y porcentajes de adquisición.", "Precio y pagos: señal reconocida, cantidades pendientes y justificantes o medios de pago.", "Préstamo: capital, plazo, TIN, revisión, diferencial y condiciones de bonificación.", "Comisiones y gastos: comprueba conceptos y condiciones, no solo el importe de la primera cuota.", "Posesión: cuándo recibes llaves, estado de ocupación y lo que se entrega con la vivienda."] },
        { p: "Si aparece una diferencia con lo pactado, pide que se explique y resuelva antes de firmar. No aceptes una condición que no entiendes confiando en corregirla más tarde. Anota también desde qué fecha se devenga el interés y cuándo se cargará la primera cuota; puede no coincidir con una mensualidad ordinaria completa." },
      ] },
      { title: "Después: inscripción, impuestos y cierre de gastos", bloques: [
        { p: "La firma no cierra por sí sola todos los trámites. Pregunta quién presenta la documentación en el Registro y quién liquida cada tributo. El plazo y el procedimiento del impuesto de compra dependen del territorio: solicita una fecha concreta, un responsable y el justificante, en lugar de asumir un plazo genérico." },
        { p: "Cuando termine la tramitación, reúne las copias de las escrituras, justificantes fiscales, facturas y liquidación de las provisiones. Si adelantaste más de lo gastado, pide la devolución del sobrante; si hay una diferencia, solicita su explicación. Comprueba también que tienes acceso a la documentación registral final correspondiente." },
        { p: "Guarda la FEIN, el contrato y el cuadro bancario con las pólizas o condiciones de bonificación. Revisa el primer recibo y configura un recordatorio de las revisiones de tipo y de productos. Un documento conservado de forma ordenada facilita comparar una mejora futura o aclarar un cargo que no reconoces." },
      ] },
    ],
    faq: [
      { p: "¿Se firma el acta previa el mismo día que la hipoteca?", r: "No. La comparecencia debe realizarse, como tarde, el día anterior a la escritura del préstamo. Confirma el calendario y los plazos con tu notaría." },
      { p: "¿Puedo elegir notario?", r: "Sí. Comunica tu elección a la entidad y coordina con la notaría la recepción de la documentación y las citas necesarias." },
      { p: "¿Cuánto cuesta el acta previa?", r: "El acta previa de transparencia material es gratuita. No debe confundirse con las escrituras y demás trámites de la operación." },
      { p: "¿Qué documentos debo conservar después de firmar?", r: "Guarda las escrituras, la FEIN, el cuadro de amortización del banco, los justificantes de pago e impuestos y las facturas y liquidaciones de provisiones, además de las condiciones de los productos contratados." },
    ],
    sources: [F_LCCI, F_BDE_CONTRATACION, { label: "Consejo General del Notariado: comprar una vivienda", url: "https://www.notariado.org/comprar-una-vivienda/" }],
  },
];
