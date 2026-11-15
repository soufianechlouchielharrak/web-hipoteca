import { calcularOferta, cuotaMensual, cuadro, impuestosCompra, sumaIntereses } from "@/lib/herramientas";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { F_BDE_CONTRATACION, F_LCCI, F_LPBC } from "./fuentes";
import { revisar, p, ul, ol, s, faq, tabla, nota } from "./revision-helpers";

const F_RESIDENCIA = {
  label: "Agencia Tributaria: residencia fiscal de las personas físicas y convenios",
  url: "https://sede.agenciatributaria.gob.es/Sede/no-residentes/residencia-personas-fisicas-juridicas/persona-fisica-residente-espana.html",
};
const F_NIE = {
  label: "Agencia Tributaria: identificación fiscal de personas físicas y alcance del NIE",
  url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/guia-practica-cumplimentacion-modelo-censal-036/anexos/anexo-01-solicitud-nif-documentacion-aportar/informacion-sobre-numero-identificacion-fiscal/composicion-nif/personas-fisicas.html",
};
const F_IRNR = {
  label: "Agencia Tributaria: rentas imputadas de inmuebles urbanos de no residentes",
  url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-tributacion-no-residentes/capitulo-03-tributacion-rentas-comunes-nr/rentas-imputadas-bienes-inmuebles-urbanos.html",
};
const F_DIVISA = {
  label: "Banco de España: riesgos y derechos en las hipotecas en moneda extranjera",
  url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/hipotecasespecia/Hipoteca_multidivisa.html",
};
const F_ICO = {
  label: "ICO: línea de avales para primera vivienda, condiciones, límites y documentación",
  url: "https://www.ico.es/linea-avales-hipoteca-primera-vivienda",
};
const F_ICO_CONVENIO = {
  label: "BOE: convenio de la línea de avales ICO para primera vivienda (2024)",
  url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2024-9128",
};
const F_ICO_ADENDA = {
  label: "BOE: adenda de 2026, nuevo plazo y modificación de requisitos de los avales ICO",
  url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-14404",
};
const F_REGISTRO = {
  label: "Banco de España: registros públicos de entidades y acceso a los registros autonómicos",
  url: "https://www.bde.es/wbe/es/punto-informacion/contenidos/registros/registros-entidades/",
};
const F_INTERMEDIARIOS = {
  label: "Banco de España: registro de intermediarios de crédito inmobiliario y prestamistas",
  url: "https://sedeelectronica.bde.es/sede/es/tramites/registro-intermediarios-credito-inmobiliario-p218.html",
};

// Supuestos para comparar, sin tipos ofertados, cotizaciones de divisas ni concesión garantizada.
const precio = 200000;
const gastosCompra = impuestosCompra({ precio, ccaa: "madrid", vivienda: "usada" });
const cuotaExterior = cuotaMensual(140000, 3, 300);
const ahorroExterior = precio - 140000 + gastosCompra.total;
const libras = (importe: number) => `${importe.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} £`;
const ofertasBroker = [
  { nombre: "Oferta directa", tin: 3, honorarios: 0, productos: 300 },
  { nombre: "Intermediación, mismos productos", tin: 2.8, honorarios: 2500, productos: 300 },
  { nombre: "Intermediación, productos más caros", tin: 2.8, honorarios: 2500, productos: 600 },
].map(o => {
  const oferta = calcularOferta(180000, 25, { tin: o.tin, apertura: 0, gastosIniciales: o.honorarios, costeAnual: o.productos });
  const costeCincoAnos = sumaIntereses(cuadro(180000, o.tin, 300).slice(0, 60)) + o.honorarios + o.productos * 5;
  return { ...o, ...oferta, costeCincoAnos };
});

export const GUIAS_REVISION_ACCESO = [
  revisar("hipoteca-no-residentes-extranjeros", "perfil", [
    "Nacionalidad, residencia fiscal y documentación de extranjería son cuestiones diferentes: explica las tres al banco.",
    "El banco necesita comprobar ingresos, deudas y origen del ahorro del país donde vives; no existe un porcentaje universal para no residentes.",
    "Si cobras en otra moneda, prueba cómo pagarías la entrada y las cuotas con un cambio menos favorable.",
  ], [
    s("Ser extranjero y ser no residente no significan lo mismo",
      p("Una persona de nacionalidad española puede ser no residente fiscal en España y una persona extranjera puede tributar aquí como residente. Además, el derecho a residir legalmente y la residencia fiscal responden a reglas diferentes. Al presentar tu caso, indica dónde vives, dónde declaras impuestos, dónde trabajas y en qué moneda recibes tus ingresos."),
      p("La AEAT explica que la residencia fiscal no se decide únicamente contando días: también intervienen el centro de intereses económicos y, cuando corresponde, los convenios entre países. Un NIE identifica a una persona extranjera; tenerlo no acredita por sí solo un permiso de residencia ni resuelve dónde debes tributar. Si vas a mudarte durante la compra, explica al banco las fechas y los cambios previstos."),
      nota("Un mismo pasaporte puede dar lugar a expedientes distintos", "El banco estudia tu capacidad de pago y la posibilidad de verificar los documentos y fondos. No deduzcas de la nacionalidad que tendrás automáticamente las mismas condiciones o un porcentaje concreto de financiación.")),
    s("Cómo preparar un expediente que se pueda comprobar",
      tabla("Documentación que conviene preparar y confirmar con la entidad", ["Bloque", "Ejemplos", "Qué preguntar"], [
        ["Identidad y residencia", "Documento de identidad o pasaporte, identificación fiscal y certificado de residencia fiscal", "Qué documentos exige para tu país y cuánto tiempo admite desde su expedición"],
        ["Ingresos", "Contrato, nóminas y declaración fiscal; cuentas e impuestos si trabajas por tu cuenta", "Qué ingreso neto utiliza y cómo convierte la moneda"],
        ["Deudas", "Saldos, cuotas y documentos de préstamos del país donde vives", "Qué información crediticia necesita y cómo acreditar una cancelación"],
        ["Ahorro", "Extractos y justificantes del origen de los fondos", "Cómo documentar ahorro, venta, herencia o ayuda familiar"],
        ["Vivienda", "Reserva o contrato, datos registrales y tasación cuando proceda", "Qué necesita antes de estudiar la operación y antes de la firma"],
      ], "Lista preparatoria: cada entidad concreta los documentos según el país, la actividad y la operación. No se presenta como un expediente obligatorio e idéntico para todos."),
      p("Pregunta antes de encargar traducciones, legalizaciones o apostillas. Confirma qué documentos las necesitan, el idioma aceptado y si basta una copia en la fase inicial. Preparar versiones costosas sin conocer la exigencia real puede duplicar trabajo. Envía documentación sensible por el canal que te identifiquen y conserva una relación de lo entregado."),
      p("La verificación del origen del dinero forma parte de las obligaciones de prevención del blanqueo. Si parte de la entrada procede de una venta o de familiares, reúne el soporte de esa operación y revisa su tratamiento fiscal. No basta con que el saldo aparezca en la cuenta el día de la firma.")),
    s("Financiación y dinero propio: un ejemplo completo",
      p(`Supongamos una compra usada en Madrid de ${eur(precio)}, con base fiscal igual al precio, y una oferta hipotética de ${eur(140000)}: el 70 % del precio. Necesitarías ${eur(precio - 140000)} para completar el precio y ${eur(gastosCompra.total)} de impuestos y servicios estimados. Ahorro de compra: ${eur(ahorroExterior)}, sin incluir traducciones, transferencias, viajes, muebles ni reserva.`),
      p(`A un TIN fijo hipotético del 3 % durante 25 años, la cuota de ese préstamo sería ${eur(cuotaExterior, 2)} mensuales. El ejemplo no describe una oferta para un país concreto. Si la entidad financia menos, la tasación es insuficiente o la base fiscal resulta mayor, cambia el dinero que tendrás que aportar.`),
      ul("Pide que la oferta especifique sobre qué valor aplica el porcentaje y qué capital máximo concede.", "Añade comisiones y margen de cambio de las transferencias internacionales al presupuesto.", "Pregunta por las condiciones de la cuenta y del medio de pago de la firma, incluidos sus costes.", "Asegura que el dinero llegará a tiempo: revisiones documentales y transferencias tienen plazos propios."),
      p("Compara con el mismo importe y plazo y utiliza la [calculadora de impuestos](/herramientas/impuestos-compra-vivienda) para la ubicación real. El tipo de compra depende de la operación, el territorio y los beneficios que cumplan sus requisitos; no hay un recargo de ITP o IVA universal por tener nacionalidad extranjera.")),
    s("Qué ocurre si cobras en libras y pagas en euros",
      p("Supongamos ingresos netos de 3.000 £ mensuales y una hipoteca en euros. Usaremos dos cambios inventados, sin relación con la cotización actual. La cuota en euros se mantiene; lo que cambia es cuántas libras necesitas para comprar esos euros."),
      tabla("La misma cuota con dos cambios hipotéticos", ["Cambio supuesto", "Cuota en libras", "Parte de un ingreso de 3.000 £"], [1.2, 1].map(cambio => [
        `1 £ = ${eur(cambio, 2)}`, libras(cuotaExterior / cambio), pct(cuotaExterior / cambio / 3000 * 100, 1),
      ]), `La cuota es ${eur(cuotaExterior, 2)} en ambas filas. Se omiten comisiones y margen de cambio. Al pasar de 1,20 € a 1,00 € por libra, su coste en libras aumenta un 20 %, aunque el TIN no cambie.`),
      p(`El cambio también afecta a la entrada: los ${eur(ahorroExterior)} del ejemplo equivalen a ${libras(ahorroExterior / 1.2)} al primer cambio y a ${libras(ahorroExterior)} al segundo. Si tu ahorro está en libras, comprueba cuánto puedes aportar con un escenario menos favorable antes de comprometer una fecha de pago.`),
      p("Pide que la entidad identifique si la operación se considera un préstamo en moneda extranjera conforme a la Ley 5/2019, las advertencias y los derechos que recoge la FEIN. El Banco de España explica las reglas de conversión para los préstamos incluidos en ese régimen. La aplicación depende del contrato y de tus circunstancias; no presupongas una conversión automática ni protección frente a toda pérdida de cambio.")),
    s("Fiscalidad después de comprar y organización de la firma",
      p("Si eres no residente fiscal y conservas una vivienda urbana para uso propio o vacía, puede existir renta imputada sujeta al IRNR aunque no cobres alquiler. Si la alquilas, cambia el tratamiento de los periodos y rentas. La AEAT dispone de instrucciones del modelo 210; la residencia, el convenio y el uso determinan cómo estudiar el caso. Tener hipoteca no elimina por sí solo estas obligaciones."),
      p("Comprueba también IBI, comunidad, seguros y una persona o servicio que gestione incidencias cuando estés fuera. Si compras entre varias personas, documenta las aportaciones, porcentajes de propiedad y responsabilidad de la deuda. La residencia de cada titular puede ser distinta."),
      ol("Reúne identificación y documentos del país de origen aceptados por la entidad y por la notaría.", "Revisa la reserva o las arras y qué sucede si no se obtiene financiación a tiempo.", "Coordina tasación, oferta, transferencias y cita notarial antes de contratar viajes definitivos.", "Si necesitas representación, consulta con la notaría el poder y los requisitos para usarlo en España.", "Deja organizadas las notificaciones, los pagos periódicos y el seguimiento fiscal después de recibir las llaves."),
      p("Una simulación orienta sobre cuota y ahorro; la aprobación requiere estudiar el expediente completo. Puedes preparar una [solicitud de simulación gratuita](/#calculadora) indicando tu residencia y la moneda de tus ingresos para que el primer contacto parta de tu situación real.")),
  ], [
    faq("¿Puedo ser español y pedir una hipoteca como no residente?", "Sí, la nacionalidad y la residencia fiscal son conceptos distintos. Explica dónde vives y tributas y acredita ingresos y fondos del país correspondiente."),
    faq("¿El NIE demuestra que soy residente fiscal?", "No. El NIE es un identificador y no prueba por sí solo residencia fiscal ni autorización de residencia. Cada cuestión tiene documentos y reglas propios."),
    faq("¿Siempre se financia el 70 % a no residentes?", "No. En esta guía es un supuesto para hacer números. El porcentaje y la base sobre la que se aplica dependen de la oferta y de la operación."),
    faq("¿Tengo que traducir y apostillar todos los documentos?", "Confirma primero cuáles necesita la entidad o la notaría, el idioma aceptado y las formalidades de cada documento. No existe una lista universal igual para todos los países."),
    faq("¿Una vivienda vacía en España puede tener obligaciones fiscales?", "Sí. Para personas físicas no residentes puede generar renta imputada en el IRNR, además de gastos y tributos de propiedad. Revisa el uso, los periodos y las instrucciones de la AEAT."),
  ], [F_RESIDENCIA, F_NIE, F_IRNR, F_DIVISA, F_LCCI, F_LPBC],
  "Prepara una hipoteca desde otro país: residencia fiscal, documentos, ahorro y transferencias. Ejemplo de cuota y entrada si tus ingresos están en otra moneda."),

  revisar("hipoteca-jovenes-ayudas-aval", "perfil", [
    "Un aval público facilita una financiación mayor si cumples las condiciones; sigues debiendo todo el préstamo.",
    "La línea ICO de primera vivienda tiene plazo de formalización hasta el 31 de diciembre de 2027 y requisitos modificados en 2026.",
    "No mezcles avales, subvenciones y beneficios fiscales. Comprueba requisitos y compatibilidad de cada programa antes de contar con él.",
  ], [
    s("Aval, ayuda y tipo reducido: qué resuelve cada uno",
      tabla("Tres apoyos que cambian partes diferentes del presupuesto", ["Medida", "Qué puede aportar", "Qué debes comprobar"], [
        ["Aval público", "Una garantía para facilitar más financiación bancaria", "Elegibilidad, entidad adherida y cuota de la deuda completa"],
        ["Subvención", "Un importe para la finalidad que establezca la convocatoria", "Plazo, presupuesto, concesión y cuándo se cobra"],
        ["Beneficio fiscal", "Una reducción del impuesto si cumples sus requisitos", "Norma vigente, base, límites y obligación de mantener las condiciones"],
      ], "No son intercambiables ni necesariamente compatibles. Una subvención solicitada y pendiente no es dinero disponible para pagar unas arras."),
      p("Si tienes ingresos para una cuota, pero te falta entrada, un aval puede ser útil. Si la cuota ya resulta excesiva, financiar más capital aumenta el problema. Los impuestos, los servicios de compra y una reserva siguen necesitando un presupuesto propio. La edad por sí sola no garantiza un aval ni un impuesto reducido.")),
    s("Avales ICO: plazo y cambios comprobados en 2026",
      p("Información revisada el 15 de noviembre de 2026. La adenda publicada en el BOE el 2 de julio de 2026 prorroga la formalización de préstamos hasta el **31 de diciembre de 2027**. No es solo una posible ampliación del plazo original. La solicitud se tramita a través de una entidad financiera adherida: el ICO no te ingresa la entrada en una cuenta."),
      p("La línea distingue jóvenes de hasta 35 años en la firma y familias con menores a cargo. En la vía de jóvenes, si hay dos adquirentes ambos deben cumplir la edad; haber cumplido 36 años al formalizar impide cumplir ese requisito. La vía de familias tiene condiciones propias. En ambos casos se estudia la primera vivienda habitual y permanente y la solvencia del préstamo."),
      p("Desde el 19 de junio de 2026, el ICO remite los límites de ingresos a la provincia donde se adquiere la vivienda. La adenda permite modularlos hasta un máximo de 7,5 veces el IPREM, con las reglas adicionales previstas para dos adquirentes y familias. **Ese máximo no es el límite que se aplica automáticamente a cualquier solicitante.** Comprueba la tabla provincial vigente enlazada por el ICO en la fecha de firma."),
      ul("Residencia legal en España continuada durante los dos años anteriores a la solicitud, según las condiciones del programa.", "Patrimonio neto máximo de 150.000 € por solicitante y acreditación de ingresos dentro del límite aplicable.", "Primera vivienda y ausencia de otra vivienda previa, revisando las excepciones expresas del programa.", "Precio dentro del máximo de la comunidad autónoma y vivienda destinada al uso exigido.", "Resto de requisitos de elegibilidad y documentación de la línea, además del estudio de riesgos del banco."),
      nota("Dónde mirar antes de reservar", "La página oficial del ICO enlaza los límites IPREM provinciales, precios máximos por comunidad y documentación. Esta guía no certifica que una persona cumpla el programa ni que una entidad tenga una operación aprobada o disponibilidad para su expediente.")),
    s("Qué cubre el aval y qué deuda sigues asumiendo",
      p("Las condiciones de la línea permiten que el préstamo llegue hasta el 100 % del menor entre tasación y precio de adquisición, sin impuestos ni gastos. El aval cubre la parte prevista por el programa, con el límite general del 20 % y hasta el 25 % para viviendas con calificación energética D o superior, en los términos del convenio. No significa que todo préstamo tenga una cobertura fija idéntica."),
      p("El aval se extiende durante los primeros diez años del préstamo, aunque la hipoteca dure más. Protege al prestamista en los términos del programa; no te regala una parte del inmueble, no reduce el capital que debes y no extingue tu responsabilidad si dejas de pagar. También debes cumplir las obligaciones de destino y conservación de documentación."),
      p("La entidad puede denegar el préstamo aunque encajes en los requisitos del programa. También puede conceder menos que el máximo. Por ejemplo, si compras por 200.000 € y la tasación es 190.000 €, financiar el 100 % del menor valor deja 10.000 € de precio por aportar, además de impuestos y gastos. El aval no corrige por sí solo esa diferencia.")),
    s("Del 80 al 100 %: menos entrada, más cuota",
      p(`Comparemos una vivienda usada de ${eur(precio)} en Madrid, con base fiscal igual al precio, tasación no inferior y sin beneficios fiscales. Los impuestos y servicios estimados suman ${eur(gastosCompra.total)}. Las tres filas usan un TIN fijo hipotético del 3 % y 30 años: no son ofertas de una entidad ni acreditan que puedas acceder a esos porcentajes.`),
      tabla("Ahorro y cuota para una misma compra", ["Financiación supuesta", "Préstamo", "Entrada y gastos", "Cuota mensual"], [.8, .9, 1].map(ltv => [
        pct(ltv * 100), eur(precio * ltv), eur(precio * (1 - ltv) + gastosCompra.total), eur(cuotaMensual(precio * ltv, 3, 360), 2),
      ]), "El 100 % se refiere aquí al precio, sin impuestos y gastos. No se incluyen muebles, reforma ni colchón de emergencia. Se mantiene el mismo tipo y plazo para aislar el efecto de pedir más capital."),
      p(`Pasar del 80 al 100 % reduce el dinero inicial en ${eur(precio * .2)}, pero aumenta la cuota en ${eur(cuotaMensual(precio, 3, 360) - cuotaMensual(precio * .8, 3, 360), 2)} mensuales y los intereses totales. Antes de elegir, comprueba qué queda de tus ingresos después de la cuota, las demás deudas y los gastos de vida.`),
      p("La [herramienta de cuota](/herramientas/cuadro-amortizacion-hipoteca) permite probar el capital real de la oferta. El presupuesto principal de la web utiliza sus criterios orientativos habituales; no concede un escenario ICO ni aplica automáticamente ayudas por tu edad.")),
    s("Ayudas autonómicas y beneficios: cómo comprobarlos sin anticipar el resultado",
      ol("Entra en la web oficial de vivienda o hacienda de tu comunidad y localiza las bases y la convocatoria de tu programa, no solo una noticia.", "Anota fecha de solicitud y de compra exigida, edad en el momento relevante, residencia, límites de renta y patrimonio y precio máximo.", "Comprueba si el plazo está abierto, el presupuesto disponible y si se trata de concesión por orden, concurrencia u otro procedimiento.", "Revisa compatibilidad con otros apoyos. La línea ICO no admite otro aval público sobre el mismo préstamo; no confundas esa regla con la compatibilidad de toda subvención o deducción.", "Calcula el pago sin contar con una ayuda todavía pendiente y pregunta cuándo y cómo se cobra si se concede."),
      p("Los beneficios fiscales también pueden exigir un precio máximo, una renta concreta o mantener el uso habitual. Usa el campo de tipo confirmado de la [calculadora de impuestos](/herramientas/impuestos-compra-vivienda) solo después de verificar la norma aplicable a tu operación. Una tabla general de edades no sustituye esos requisitos.")),
    s("Qué preparar para el banco y qué dejar por escrito",
      ul("Identidad, prueba de residencia, ingresos y patrimonio; documentación familiar si utilizas esa vía.", "Comprobación de vivienda previa y, si existe una excepción, su justificación.", "Precio, tasación y certificado energético del inmueble, cuando corresponda al expediente.", "Ahorro separado para gastos y reserva, con origen de fondos acreditable.", "Confirmación de la entidad adherida sobre los requisitos y documentos de tu operación."),
      p("Antes de firmar arras, revisa qué ocurre si el aval no se admite o el préstamo no se concede. Procura que el calendario de compra permita completar el estudio y que el contrato refleje la condición de financiación que hayas negociado. Presentar una solicitud de ayuda no equivale a tener un derecho automático a la hipoteca.")),
  ], [
    faq("¿El aval ICO paga un 20 % de mi casa?", "No. Es una garantía vinculada al préstamo. Debes devolver todo el capital prestado y pagar los intereses y costes de tu contrato."),
    faq("¿El plazo terminó en 2025?", "La adenda publicada en el BOE en julio de 2026 prorroga la formalización hasta el 31 de diciembre de 2027. Comprueba además la tramitación y las condiciones vigentes de tu expediente con una entidad adherida."),
    faq("¿El límite de ingresos es igual en toda España?", "No debe utilizarse una cifra única sin comprobarla. Desde el 19 de junio de 2026 el ICO remite a los límites IPREM provinciales vigentes, con reglas específicas para familias y compras por dos personas."),
    faq("¿Puedo comprar sin ningún ahorro?", "Incluso con el 100 % del menor entre tasación y precio quedan impuestos y gastos, y puede haber diferencia de precio sin financiar. Además conviene conservar una reserva para imprevistos."),
    faq("¿Puedo sumar el aval ICO a otro aval público?", "La línea ICO no permite otro aval o garantía pública sobre el mismo préstamo. La compatibilidad de otras ayudas o beneficios se comprueba en sus propias bases."),
  ], [F_ICO, F_ICO_CONVENIO, F_ICO_ADENDA, F_LCCI],
  "Avales ICO y ayudas para primera vivienda: plazo hasta 2027, requisitos revisados en 2026 y ejemplo de ahorro y cuota al financiar el 80, 90 o 100 %."),

  revisar("broker-hipotecario-como-funciona", "tramites", [
    "Un intermediario prepara y presenta tu operación; quien decide conceder el préstamo es la entidad financiera.",
    "Comprueba identidad, registro y alcance del servicio, además de quién paga sus honorarios o comisiones.",
    "Compara ofertas con el mismo capital y plazo, sumando productos y honorarios. Una bajada de TIN puede no compensar todos los costes.",
  ], [
    s("Qué trabajo puede hacer un intermediario",
      p("Un broker hipotecario puede ayudarte a organizar documentos, presentar el expediente a las entidades con las que trabaja, comparar las respuestas y coordinar trámites. Antes de contratar, aclara qué parte incluye el servicio y qué tendrás que hacer tú: conseguir la documentación, revisar las ofertas o coordinar tasación y notaría."),
      p("El intermediario no aprueba el préstamo ni sustituye el estudio de solvencia de la entidad. Tampoco puede garantizar que cualquier perfil obtendrá el 100 % o el mejor tipo de todo el mercado. Si tu operación depende de una entrada inexistente, de ingresos que no puedes acreditar o de una tasación extraordinaria, presentar más solicitudes no elimina esos límites."),
      p("Ir directamente a varios bancos es otra opción. La intermediación puede aportar organización y acceso a ofertas, especialmente cuando tu caso requiere más explicación, pero debes valorar ese servicio junto con su coste y las alternativas. Pide comparaciones concretas; trabajar con varias entidades no significa revisar todas las hipotecas disponibles.")),
    s("Cómo comprobar el registro y quién firma contigo",
      p("Para la actividad regulada por la Ley 5/2019 se exige inscripción en el registro correspondiente. El Banco de España gestiona el de intermediarios que trabajan con prestatarios domiciliados en más de una comunidad autónoma; si el ámbito es una sola, puede corresponder a la autoridad autonómica. El Banco de España da acceso a sus registros y a la información de los órganos competentes."),
      ol("Pide el nombre o razón social y la identificación de la persona o empresa que prestará el servicio y firmará el contrato.", "Solicita el número y el registro donde figura inscrita. Accede desde la página oficial y comprueba que los datos coinciden con quien contratas.", "Si actúa como representante de otro intermediario, pide que identifique esa condición y a la entidad a la que representa.", "Confirma domicilio de contacto, canal de reclamaciones y alcance de la responsabilidad profesional."),
      nota("Una etiqueta comercial no sustituye el registro", "Presentarse como asesor, licenciado, experto o certificado no acredita por sí solo una inscripción ni permite afirmar que se presta asesoramiento independiente. Comprueba la actividad y los datos concretos. La inscripción tampoco garantiza que una oferta sea la más barata o que el préstamo vaya a aprobarse.")),
    s("Qué información debes recibir sobre honorarios y comisiones",
      p("El artículo 35 exige informar con antelación y en soporte duradero sobre identidad, registro, vinculación con prestamistas, servicios de asesoramiento, remuneración del cliente, incentivos de terceros y reclamaciones. Si el importe de tus honorarios no se conoce de antemano, debe explicarse el método para calcularlo. La remuneración que pagas al intermediario debe comunicarse al prestamista para incluirla en el cálculo de la TAE."),
      tabla("Preguntas que conviene resolver antes de encargar la búsqueda", ["Tema", "Pregunta concreta", "Por qué importa"], [
        ["Precio", "¿Cuánto pago en total y qué conceptos incluye?", "Permite presupuestar el servicio y comparar"],
        ["Devengo", "¿Qué hecho genera el cobro: estudio, oferta aceptada o firma?", "Evita confundir una búsqueda iniciada con un servicio cobrado solo al firmar"],
        ["Pago de terceros", "¿Recibes una comisión del banco y afecta a lo que pago?", "Aclara incentivos y si se descuentan importes"],
        ["Alcance", "¿Con qué entidades trabajas y qué alternativas compararás?", "Define la búsqueda y sus límites"],
        ["Exclusividad y fin del encargo", "¿Qué pasa si elijo otra oferta o decido no comprar?", "Permite conocer obligaciones, plazos y posibles costes"],
      ], "No hay una tarifa universal ni se presume que todo servicio se cobre solo a éxito. Estas preguntas deben resolverse con las condiciones reales del contrato."),
      p("La ley distingue intermediación y servicios de asesoramiento. Si te recomiendan una opción como asesoramiento, pregunta por el alcance y por la recomendación documentada. El uso de la denominación «independiente» exige condiciones específicas; no se deduce simplemente de que el profesional no sea empleado de un banco.")),
    s("Cuándo una mejora de tipo compensa los honorarios",
      p("Comparemos un préstamo hipotético de 180.000 € a 25 años. Las tres opciones son fijas, sin comisión de apertura. La oferta directa tiene un TIN del 3 %; las otras dos, del 2,8 % y 2.500 € de honorarios iniciales. En las dos primeras se suponen 300 € anuales de productos y en la tercera 600 €. Son ejemplos inventados, no tarifas de esta web ni de una profesional."),
      tabla("El TIN baja, pero el resultado depende de todos los costes", ["Escenario", "Cuota del préstamo", "Honorarios iniciales", "Coste a 5 años", "Coste a 25 años"], ofertasBroker.map(o => [
        o.nombre, eur(o.cuota, 2), eur(o.honorarios), eur(o.costeCincoAnos), eur(o.costeTotal),
      ]), "Coste = intereses del periodo más honorarios y productos. No incluye devolución de capital, impuestos de compra ni otros gastos comunes. Se suponen productos de coste constante. Los honorarios se pagan al inicio, sin financiarlos. Los costes se redondean al euro y las diferencias se calculan antes de redondear. Las cifras no descuentan el valor temporal del dinero."),
      p(`Con los mismos productos, la oferta del 2,8 % cuesta ${eur(ofertasBroker[1].costeCincoAnos - ofertasBroker[0].costeCincoAnos)} más a cinco años al sumar los honorarios, pero ${eur(ofertasBroker[0].costeTotal - ofertasBroker[1].costeTotal)} menos si mantienes los supuestos durante los 25 años. El horizonte de la comparación cambia la decisión.`),
      p("El cálculo a cinco años suma los intereses realmente devengados durante las primeras sesenta cuotas, no toda la cuota. Al terminar ese periodo queda capital pendiente, distinto según el tipo. Si prevés vender o cambiar de préstamo, revisa ese saldo y las posibles compensaciones de salida: no basta con multiplicar una pequeña bajada de cuota hasta recuperar los honorarios."),
      p("En el horizonte de 25 años, un coste anual de productos más alto puede absorber la mejora de intereses. Si sus precios cambian, si pierdes una bonificación o si cancelas antes, cambia el resultado. Usa el [comparador de ofertas](/herramientas/calculadora-tae-hipoteca) con los datos de la FEIN y pide que te aclaren cada coste que no aparezca en ella.")),
    s("Cómo organizar el encargo y proteger tus documentos",
      ul("Define el préstamo buscado, el precio de compra, el plazo y tus límites de ahorro y cuota con datos acreditables.", "Pide una copia del contrato de servicio y de la información precontractual antes de comprometerte.", "Identifica a quién se comunicarán tus documentos, para qué finalidad y por qué canal; revisa la información de privacidad.", "Anota qué entidades han recibido tu expediente para poder seguir cada solicitud y evitar gestiones duplicadas.", "Conserva las ofertas y las explicaciones. Si una condición cambia, pide la nueva versión por escrito."),
      p("Desconfía de promesas de aprobación segura o instrucciones para ocultar deudas o alterar documentos. El artículo 35 exige transmitir fielmente la información del prestatario. Una oferta conseguida con datos incompletos no te proporciona una compra sostenible y puede fracasar cuando la entidad haga sus comprobaciones.")),
    s("Del estudio inicial a una decisión informada",
      ol("Obtén un estudio inicial de viabilidad y un presupuesto completo del servicio, si se propone un encargo.", "Compara las ofertas personalizadas por capital, plazo, TAE, productos, gastos iniciales y flexibilidad.", "Revisa la FEIN, la FiAE y la documentación de la vivienda. Separa estudio favorable de oferta vinculante.", "Confirma pagos, tasación y calendario notarial sin dar por garantizada una fecha hasta coordinar a las partes.", "Guarda contrato, facturas y datos de contacto para consultas o reclamaciones posteriores."),
      p("En TuHipotecaFácil.es puedes solicitar una simulación inicial gratuita. Ese contacto no sustituye la documentación de un eventual servicio de intermediación: antes de contratarlo, pide identidad, inscripción, alcance y condiciones económicas por escrito. La información educativa de esta guía no acredita registros ni presenta sus ejemplos como una oferta comercial.")),
  ], [
    faq("¿Un broker puede garantizar la aprobación?", "No. La entidad decide tras evaluar solvencia y garantía. El intermediario puede preparar y presentar el expediente, pero no sustituye esa decisión."),
    faq("¿Todos figuran en el registro del Banco de España?", "El registro competente depende del ámbito previsto por la Ley 5/2019. Puede corresponder al Banco de España o a una comunidad autónoma. Comprueba la identidad y la inscripción en el registro indicado."),
    faq("¿Si cobra del banco ya es gratis para mí?", "No lo presupongas. Debe explicar si también te cobra, cuánto, cuándo y cómo afecta la comisión del banco a tu remuneración. Solicita esa información por escrito."),
    faq("¿Los honorarios se incluyen en la TAE?", "El artículo 35.3 exige comunicar al prestamista la remuneración que paga el prestatario al intermediario para incluirla en el cálculo de la TAE. Comprueba que se han informado los importes reales."),
    faq("¿Trabajar con varios bancos significa ser asesor independiente?", "No por sí solo. La denominación tiene requisitos específicos y el alcance del servicio debe explicarse. Pregunta qué entidades y productos se han considerado y cómo se remunera el servicio."),
  ], [F_LCCI, F_REGISTRO, F_INTERMEDIARIOS, F_BDE_CONTRATACION],
  "Qué hace un broker hipotecario, cómo comprobar su registro y qué preguntar sobre honorarios. Compara costes a cinco y veinticinco años con ejemplos calculados."),
].map(guia => ({ ...guia, actualizada: "2026-11-15" }));
