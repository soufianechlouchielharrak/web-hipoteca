export const BDE_GASTOS = "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html";
export const BDE_CUOTA = "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/calculo-de-la-tae-de-un-prestamo-hipotecario.html";
export const BDE_GUIA = "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html";

export const GUIAS = [
  {
    fecha: "2026-10-04", slug: "que-casa-me-puedo-permitir", title: "Qué casa me puedo permitir: de tus ingresos a tu presupuesto",
    short: "Encuentra tu presupuesto", description: "Cómo combinar ingresos, ahorros, deudas y gastos para estimar el precio de tu vivienda sin confundir presupuesto con aprobación bancaria.",
    sections: [
      { title: "Hay dos límites, no uno", paragraphs: ["Un sueldo suficiente para pagar una cuota no implica que tengas la entrada necesaria. Y disponer de muchos ahorros tampoco garantiza que puedas asumir cualquier pago mensual. Por eso conviene estudiar por separado la capacidad de pago y el dinero disponible para comprar.", "La calculadora cruza ambos límites. El resultado es una referencia para filtrar viviendas y preparar preguntas para el banco. No incluye una evaluación completa de solvencia, la tasación de una vivienda concreta ni una oferta de financiación."] },
      { title: "Prepara seis datos", paragraphs: ["Introduce la provincia, la situación laboral, los ahorros que puedes aportar, los ingresos netos mensuales del hogar, la edad del titular más joven y las cuotas de otros préstamos. Si cobras catorce pagas, reparte tu neto anual entre doce para trabajar con una media mensual coherente.", "En los ahorros incluye solo lo que realmente destinarías a la operación. Si tienes 50.000 euros y quieres conservar 10.000 para emergencias y mudanza, simula con 40.000. Evita contar ingresos extraordinarios como si fueran permanentes."] },
      { title: "Un ejemplo de esfuerzo mensual", paragraphs: ["Supongamos unos ingresos netos de 3.000 euros y otras cuotas de 200 euros al mes. Con un límite hipotético del 35 %, el margen de cuota hipotecaria sería 3.000 × 0,35 − 200 = 850 euros. Ese porcentaje es un supuesto del ejemplo, no un derecho a obtener financiación.", "Después hay que comprobar si los ahorros cubren la entrada y los gastos. Si no los cubren, ese segundo límite reducirá el presupuesto aunque la cuota mensual parezca asumible. Nuestro resultado indica cuál de los dos límites pesa más en la simulación."] },
      { title: "Personaliza las condiciones y compara", paragraphs: ["Abre Personalizar hipoteca para ajustar el plazo, el uso de la vivienda, si es nueva o usada y el tipo de interés. Cambia una variable cada vez: así sabrás qué ha provocado la diferencia. Una cuota más baja por ampliar el plazo puede implicar más intereses totales.", "Cuando tengas una vivienda concreta, mueve el precio objetivo y revisa el desglose. Conserva margen para mantenimiento, comunidad, seguros y cambios en tus ingresos. Estos gastos cotidianos no quedan resueltos por el importe máximo que muestra una calculadora."] },
      { title: "Del resultado a una decisión", paragraphs: ["Lleva tu simulación a las entidades con las que quieras estudiar la operación y pide condiciones comparables. Contrasta el tipo, el plazo, las comisiones y los productos vinculados. Revisa también las hipótesis fiscales de tu comunidad y el importe de tasación.", "La IA puede ayudarte a localizar qué dato está limitando el presupuesto o explicar términos, pero no sustituye la información contractual ni la revisión de tu situación por un profesional."] },
    ], sources: [{ label: "Banco de España: guía de acceso al préstamo hipotecario", url: BDE_GUIA }],
  },
  {
    fecha: "2026-10-04", slug: "gastos-comprar-vivienda", title: "Gastos al comprar una vivienda: qué debes presupuestar",
    short: "Prepara la entrada y los gastos", description: "Distingue entrada, impuestos, gastos de compraventa y gastos hipotecarios para preparar tu presupuesto y comprobar la simulación.",
    sections: [
      { title: "El precio del anuncio no es todo el presupuesto", paragraphs: ["Antes de fijar el precio máximo de una casa, separa cuatro partidas: la parte del precio que pagarás con tus ahorros, los impuestos de la compra, los trámites asociados y una reserva para después de las llaves. Mezclarlas puede hacer que una operación aparentemente asequible se quede sin liquidez.", "La entrada no es un gasto añadido al precio: es la parte de ese precio que no cubre el préstamo. En cambio, impuestos y determinados trámites se suman a la operación. La calculadora diferencia estos conceptos en el desglose del resultado."] },
      { title: "Un ejemplo para ordenar los ahorros", paragraphs: ["Para una vivienda hipotética de 200.000 euros, si simulas una financiación del 80 %, el préstamo sería de 160.000 euros y la entrada de 40.000. A esa aportación tendrás que añadir los impuestos y gastos que correspondan. El 80 % es una hipótesis del ejemplo y puede no coincidir con lo que ofrezca una entidad.", "Si además reservas dinero para una reforma, muebles o la mudanza, descuéntalo de los ahorros que introduces. Comparar el máximo que puedes financiar con el máximo que quieres gastar son ejercicios diferentes."] },
      { title: "Los impuestos dependen de la operación", paragraphs: ["La ubicación y si compras obra nueva o segunda mano cambian el cálculo. También pueden influir el precio, el uso de la vivienda y circunstancias personales. No conviene aplicar un único porcentaje a todas las compras de España.", "Las tablas de esta herramienta son orientativas y no incorporan todos los tramos, bonificaciones o requisitos. Antes de tomar una decisión, consulta la administración tributaria competente para la vivienda concreta. No des por hecho que una reducción para jóvenes se aplica únicamente por tu edad."] },
      { title: "Compraventa e hipoteca son operaciones distintas", paragraphs: ["Revisa por separado las facturas relacionadas con adquirir la vivienda y las relacionadas con formalizar el préstamo. Que un coste del préstamo lo asuma el banco no significa que también pague el trámite equivalente de la compraventa.", "El Banco de España explica el reparto de gastos hipotecarios: la tasación corresponde al cliente y, bajo la normativa aplicable a los contratos indicados en su guía, la entidad asume notaría, registro, impuestos y gestoría del préstamo. Consulta los detalles y excepciones en la fuente enlazada al final."] },
      { title: "Cómo usar el desglose de la calculadora", paragraphs: ["Introduce provincia y ahorros, abre Personalizar hipoteca y selecciona el tipo de vivienda. En el resultado, despliega Entrada, gastos e intereses. Comprueba el impuesto utilizado y las estimaciones de notaría, registro, gestoría y tasación.", "Sustituye las estimaciones por presupuestos reales cuando los tengas. No se incluyen automáticamente honorarios de intermediación, reformas, mudanza ni todos los costes recurrentes. Anótalos aparte para conservar una visión completa de tu compra."] },
    ], sources: [{ label: "Banco de España: gastos asociados a la hipoteca", url: BDE_GASTOS }],
  },
  {
    fecha: "2026-10-04", slug: "hipoteca-fija-variable-mixta", title: "Hipoteca fija, variable o mixta: cómo comparar escenarios",
    short: "Compara tipos de hipoteca", description: "Entiende cómo se simulan las hipotecas fijas, variables y mixtas, qué significa el TIN y por qué debes revisar más que la cuota inicial.",
    sections: [
      { title: "Empieza comparando lo mismo", paragraphs: ["Usa el mismo importe de préstamo y plazo para comparar escenarios. Si cambias simultáneamente precio, entrada y años, no sabrás qué explica la diferencia entre cuotas. Guarda primero una referencia y modifica después el tipo de hipoteca.", "La calculadora no muestra ofertas de bancos. Los tipos precargados son ejemplos editables, no condiciones disponibles ni una recomendación de contratación. Puedes sustituirlos por el TIN de una propuesta concreta."] },
      { title: "Tipo fijo: una referencia estable", paragraphs: ["En el escenario fijo, el motor aplica el mismo interés durante el plazo simulado. La cuota de capital e intereses se calcula por amortización francesa. Esto facilita comparar qué ocurre cuando cambia el importe o la duración manteniendo el tipo.", "Una cuota estable no implica que todos los costes de ser propietario sean constantes. Seguros, comunidad y mantenimiento siguen formando parte de tu presupuesto, y las condiciones de una oferta pueden depender de productos contratados con la entidad."] },
      { title: "Tipo variable: el índice no es una predicción", paragraphs: ["El escenario variable suma el diferencial que indicas a un valor de euríbor de referencia. Para proyectar las cuotas, la herramienta mantiene esa hipótesis. La trayectoria futura del índice es desconocida; la cifra que ves no es una previsión.", "Prueba un escenario más exigente aumentando el diferencial simulado, como aproximación a un incremento equivalente del tipo total. Observa la cuota y el porcentaje de ingresos comprometido. Esta prueba no reproduce revisiones contractuales ni posibles límites de un préstamo real."] },
      { title: "Tipo mixto: mira los dos tramos", paragraphs: ["En una hipoteca mixta hay un periodo inicial a tipo fijo y otro posterior sujeto a las condiciones variables. El simulador calcula el capital pendiente tras el tramo inicial y estima la nueva cuota con el índice de referencia y el diferencial que has indicado.", "No compares solo los primeros años. Revisa la duración del periodo fijo y la cuota posterior. Si necesitas más certeza sobre el comportamiento de tu contrato, pide a la entidad escenarios y documentación precontractual."] },
      { title: "El TIN no sustituye a la TAE", paragraphs: ["El TIN interviene en el cálculo de intereses. Para comparar el coste de ofertas reales debes mirar también la TAE y sus hipótesis, además de comisiones y condiciones. Esta calculadora estima capital e intereses, pero no proporciona una TAE personalizada.", "El Banco de España dispone de un simulador específico de TAE que contempla gastos y comisiones bajo sus propias hipótesis. Úsalo como complemento y contrasta la información de la oferta. La opción adecuada depende de tu presupuesto y de los riesgos que puedas asumir, no solo de la cuota más pequeña."] },
    ], sources: [{ label: "Banco de España: cálculo de la TAE de un préstamo hipotecario", url: BDE_CUOTA }, { label: "Banco de España: guía de acceso al préstamo hipotecario", url: BDE_GUIA }],
  },
  {
    "fecha": "2026-10-11",
    "slug": "documentacion-pedir-hipoteca",
    "title": "Documentación para pedir una hipoteca: lista completa",
    "short": "Prepara tu documentación",
    "description": "Qué documentos suele pedir el banco para estudiar una hipoteca, por qué los necesita y cómo tenerlos listos para no retrasar la operación.",
    "sections": [
      {
        "title": "Por qué el banco pide tantos papeles",
        "paragraphs": [
          "Antes de conceder una hipoteca, la entidad está obligada a evaluar tu solvencia: comprobar que podrás pagar la cuota durante años sin poner en riesgo tu economía. Esa evaluación no se basa en lo que declaras en una conversación, sino en documentos que acrediten tus ingresos, tus gastos fijos y tu situación laboral.",
          "Tener la documentación preparada desde el principio acelera el estudio, evita idas y venidas y te permite comparar ofertas de varias entidades con la misma información. También te ayuda a detectar a tiempo un dato que pueda frenar la operación, como un préstamo olvidado o una deuda pendiente."
        ]
      },
      {
        "title": "Documentación personal",
        "paragraphs": [
          "Lo primero es tu identificación: DNI o NIE en vigor de cada titular. Si hay avalistas, también necesitarán aportar la suya. Algunas entidades piden además el libro de familia o el certificado de matrimonio, sobre todo para conocer el régimen económico del matrimonio, porque afecta a quién debe firmar.",
          "Si eres extranjero residente, prepárate para aportar también tu permiso de residencia y, en algunos casos, documentación de tu país de origen. Cada entidad tiene sus criterios, por lo que conviene preguntar al inicio qué te van a exigir."
        ]
      },
      {
        "title": "Ingresos si trabajas por cuenta ajena",
        "paragraphs": [
          "Lo habitual es que pidan las últimas nóminas (normalmente tres), el contrato de trabajo y el informe de vida laboral, que puedes descargar gratis desde la sede electrónica de la Seguridad Social. La vida laboral muestra tu antigüedad y la estabilidad de tu empleo, dos factores que pesan mucho en la decisión.",
          "También suelen solicitar la última declaración de la renta. Si cobras pagas extra, variables o comisiones, la renta permite ver tus ingresos reales del año completo. Si tu contrato es temporal o llevas poco tiempo en la empresa, explícalo desde el principio: hay entidades más flexibles que otras con estos perfiles."
        ]
      },
      {
        "title": "Deudas, ahorros y movimientos bancarios",
        "paragraphs": [
          "El banco querrá conocer tus compromisos actuales: préstamos personales, financiación del coche, tarjetas de crédito con saldo aplazado o cualquier otra deuda. Prepara los recibos o el cuadro de amortización de cada uno. Esas cuotas se restan de tu capacidad de pago, por lo que ocultarlas no sirve: aparecen en los registros que consultan las entidades.",
          "Para acreditar tus ahorros, aporta extractos de tus cuentas de los últimos meses. Los bancos se fijan en que el dinero de la entrada sea tuyo y estable, no un ingreso puntual sin justificar. Si una parte procede de una donación familiar, conviene documentarla correctamente y consultar sus implicaciones fiscales."
        ]
      },
      {
        "title": "Documentación de la vivienda",
        "paragraphs": [
          "Cuando ya tengas una vivienda concreta, el banco pedirá la nota simple del Registro de la Propiedad, que indica quién es el propietario y si el inmueble tiene cargas, y el contrato de arras o de reserva si ya lo has firmado. Con esos datos encargará la tasación, que determina el valor que el banco tendrá en cuenta para calcular cuánto financia.",
          "Revisa la nota simple antes de comprometerte: una hipoteca anterior sin cancelar, un embargo o una limitación de uso pueden complicar la compra. Si tienes dudas, pide ayuda a un profesional antes de firmar las arras."
        ]
      },
      {
        "title": "Cómo usar esta lista con la calculadora",
        "paragraphs": [
          "Con tus nóminas o tu renta, tus ahorros y las cuotas de otros préstamos ya puedes introducir datos fiables en la calculadora y obtener un presupuesto orientativo coherente con lo que verá el banco. Cuanto más precisos sean los datos, más útil será la estimación.",
          "Recuerda que la simulación no es una aprobación: es una forma de preparar la conversación con la entidad y de saber hasta dónde puedes llegar antes de empezar a visitar viviendas."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: contratación de la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Contratacion_de_la_hipoteca.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "hipoteca-para-autonomos",
    "title": "Hipoteca para autónomos: qué miran los bancos y cómo prepararte",
    "short": "Hipoteca siendo autónomo",
    "description": "Cómo calculan los bancos los ingresos de un autónomo, qué documentación fiscal suelen pedir y qué puedes hacer para presentar un perfil más sólido.",
    "sections": [
      {
        "title": "Ser autónomo no impide tener hipoteca",
        "paragraphs": [
          "Los autónomos pueden obtener hipoteca, pero el banco estudia su caso con más detalle que el de un asalariado. La razón es que sus ingresos varían de un mes a otro y no existe una nómina que los acredite. Por eso la entidad se apoya en la información fiscal y en la trayectoria de la actividad.",
          "La clave está en demostrar que tus ingresos son estables y suficientes, y en que tus cifras declaradas cuenten la misma historia que tus movimientos bancarios."
        ]
      },
      {
        "title": "Qué ingresos tiene en cuenta el banco",
        "paragraphs": [
          "Para un autónomo, el banco suele fijarse en el rendimiento neto declarado, no en la facturación. Si facturas mucho pero tus gastos deducibles son altos, el ingreso que computará será menor. Es un punto que conviene tener presente antes de pedir financiación, porque una declaración muy optimizada fiscalmente puede reducir tu capacidad de endeudamiento.",
          "Muchas entidades calculan una media de los últimos ejercicios para suavizar los años buenos y malos. Una tendencia estable o creciente transmite más confianza que una cifra alta aislada."
        ]
      },
      {
        "title": "Documentación fiscal habitual",
        "paragraphs": [
          "Prepárate para aportar las declaraciones de la renta de los últimos años, los modelos trimestrales de IVA y de pagos fraccionados del IRPF, el resumen anual de IVA y los certificados de estar al corriente de pago con Hacienda y con la Seguridad Social. A esto se suman el informe de vida laboral, los extractos bancarios y la documentación personal común a cualquier solicitante.",
          "Los requisitos concretos cambian según la entidad. Lo más práctico es tener esta documentación ordenada en formato digital antes de empezar, para poder enviarla a varios bancos y comparar sus respuestas."
        ]
      },
      {
        "title": "Antigüedad y estabilidad de la actividad",
        "paragraphs": [
          "La mayoría de entidades prefieren que el autónomo lleve al menos un par de años de actividad. Con menos tiempo es más difícil, aunque no imposible, sobre todo si vienes de un empleo por cuenta ajena en el mismo sector o si aportas un ahorro elevado.",
          "También ayuda que tus ingresos procedan de varios clientes en lugar de uno solo, y que tus cuentas personales y profesionales estén ordenadas. Mezclar gastos personales y del negocio en la misma cuenta dificulta el análisis."
        ]
      },
      {
        "title": "Cómo reforzar tu solicitud",
        "paragraphs": [
          "Aportar una entrada mayor reduce el importe que pides y el riesgo para el banco. Reducir o cancelar deudas antes de solicitar la hipoteca mejora tu ratio de endeudamiento. Y solicitar una cuota cómoda, alargando el plazo dentro de lo razonable, hace que tu esfuerzo mensual sea más bajo.",
          "Un intermediario de crédito inmobiliario puede ayudarte a identificar las entidades que trabajan mejor con autónomos y a presentar tu expediente de forma completa. Comprueba siempre que esté inscrito en el registro correspondiente."
        ]
      },
      {
        "title": "Haz la prueba con tus números",
        "paragraphs": [
          "En la calculadora, introduce como ingresos tu rendimiento neto mensual medio, no tu facturación, y elige el tipo de contrato «Autónomo». La herramienta aplica un criterio de esfuerzo más prudente para este perfil, como suelen hacer los bancos.",
          "El resultado es orientativo. Si quieres saber si tu caso concreto es viable, puedes pedir una simulación gratuita con una broker hipotecaria que revisará tu documentación real."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: contratación de la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Contratacion_de_la_hipoteca.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "fein-fiae-oferta-vinculante",
    "title": "FEIN y FiAE: cómo leer la oferta de tu hipoteca antes de firmar",
    "short": "Entiende la FEIN",
    "description": "Qué son la FEIN y la FiAE, qué plazos fija la ley antes de la firma, qué revisar en cada documento y para qué sirve la visita previa al notario.",
    "sections": [
      {
        "title": "Qué cambió con la ley de crédito inmobiliario",
        "paragraphs": [
          "La Ley 5/2019, reguladora de los contratos de crédito inmobiliario, reforzó la información que debes recibir antes de firmar una hipoteca. Su objetivo es que conozcas las condiciones con tiempo suficiente para entenderlas, compararlas y resolver dudas, en lugar de descubrirlas el día de la firma.",
          "Para ello establece una serie de documentos obligatorios y un periodo mínimo entre la entrega de la documentación y la firma de la escritura."
        ]
      },
      {
        "title": "La FEIN: la oferta personalizada",
        "paragraphs": [
          "La Ficha Europea de Información Normalizada (FEIN) recoge las condiciones personalizadas de tu préstamo: importe, plazo, tipo de interés, TAE, cuota, comisiones, gastos y productos que el banco te ofrece combinar con la hipoteca. Tiene carácter de oferta vinculante para la entidad durante el plazo que se indique en ella.",
          "Al revisarla, comprueba que el importe y el plazo coinciden con lo que hablaste, que el tipo de interés y la TAE son los que esperabas y qué ocurre si dejas de cumplir alguna bonificación, por ejemplo si cancelas un seguro."
        ]
      },
      {
        "title": "La FiAE: las advertencias",
        "paragraphs": [
          "La Ficha de Advertencias Estandarizadas (FiAE) destaca las cláusulas más relevantes del contrato: el índice de referencia en las hipotecas variables y sus límites, la posibilidad de vencimiento anticipado por impago, el reparto de gastos y, en su caso, si la hipoteca se concede en una divisa distinta del euro.",
          "Léela con atención: está pensada precisamente para que las cláusulas que más pueden afectarte no pasen desapercibidas entre las páginas del contrato."
        ]
      },
      {
        "title": "El plazo antes de la firma y el notario",
        "paragraphs": [
          "La ley exige que recibas esta documentación, junto con el proyecto de contrato, con al menos diez días naturales de antelación a la firma. En ese periodo debes acudir al notario que elijas para que te explique el contrato y resuelva tus dudas, de forma gratuita. El notario levanta un acta que deja constancia de ese asesoramiento.",
          "Aprovecha esa visita para preguntar todo lo que no entiendas. No es un trámite para cumplir: es tu oportunidad de asegurarte de que sabes lo que vas a firmar."
        ]
      },
      {
        "title": "Gastos: quién paga qué",
        "paragraphs": [
          "Con la normativa actual, el banco asume la mayoría de los gastos de formalización de la hipoteca, como los aranceles notariales de la escritura del préstamo, la inscripción en el registro y la gestoría, mientras que la tasación corresponde al cliente. Las copias de la escritura las paga quien las solicita.",
          "Ten en cuenta que estos gastos se refieren al préstamo. La compraventa de la vivienda tiene sus propios impuestos y gastos, que corren a cargo del comprador y que debes incluir en tu presupuesto."
        ]
      },
      {
        "title": "Compara antes de aceptar",
        "paragraphs": [
          "Pedir la FEIN a varias entidades te permite comparar ofertas reales, no estimaciones. Fíjate en la TAE, en el coste de los productos combinados y en las comisiones por amortizar anticipadamente. Una cuota algo más alta puede compensar si las condiciones a largo plazo son mejores.",
          "Si comparas varias ofertas, la calculadora te ayuda a ver cómo cambia la cuota y el esfuerzo mensual con distintos tipos de interés y plazos."
        ]
      }
    ],
    "sources": [
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      },
      {
        "label": "Banco de España: contratación de la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Contratacion_de_la_hipoteca.html"
      },
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "tin-tae-diferencias",
    "title": "TIN y TAE: qué significan y cuál mirar al comparar hipotecas",
    "short": "Diferencia entre TIN y TAE",
    "description": "Diferencias entre el TIN y la TAE de una hipoteca, por qué la TAE suele ser más alta y cómo usar ambos datos para comparar ofertas con criterio.",
    "sections": [
      {
        "title": "Dos porcentajes con funciones distintas",
        "paragraphs": [
          "El TIN (tipo de interés nominal) es el precio del dinero que te prestan: el porcentaje que se aplica sobre el capital pendiente para calcular los intereses. Es el dato que determina tu cuota mensual.",
          "La TAE (tasa anual equivalente) incluye además los gastos y comisiones que la ley obliga a computar, como determinados productos que el banco exige para darte ese tipo de interés. Sirve para comparar el coste total de distintas ofertas en un mismo formato."
        ]
      },
      {
        "title": "Un ejemplo con números",
        "paragraphs": [
          "Imagina un préstamo de 200.000 euros a 30 años con un TIN del 2,5 %. La cuota mensual sería de unos 790 euros. Solo por el efecto de pagar mensualmente, la TAE de esa operación sin gastos sería de alrededor del 2,53 %.",
          "Si la misma oferta exigiera pagar una tasación de 400 euros y contratar un seguro de hogar de 300 euros al año con la entidad, la TAE subiría hasta aproximadamente el 2,79 %, aunque la cuota del préstamo siga siendo la misma. Es un ejemplo ilustrativo: cada oferta incluye costes distintos."
        ]
      },
      {
        "title": "Por qué una oferta con menor TIN puede salir más cara",
        "paragraphs": [
          "Muchas hipotecas bonifican el tipo de interés si contratas otros productos: domiciliar la nómina, seguros o planes de pensiones. El TIN baja, pero esos productos tienen un coste. Comparar solo el TIN puede llevarte a elegir una oferta que, en conjunto, es más cara.",
          "Calcula cuánto pagarás al año por los productos vinculados y compáralo con el ahorro en intereses. A veces compensa; otras, no."
        ]
      },
      {
        "title": "La TAE en hipotecas variables y mixtas",
        "paragraphs": [
          "En las hipotecas variables, la TAE se calcula suponiendo que el índice de referencia, normalmente el euríbor, se mantiene constante durante toda la vida del préstamo. Como no será así, esa TAE es una referencia para comparar, no una predicción de lo que pagarás.",
          "En las mixtas ocurre algo parecido: hay un tramo fijo conocido y un tramo variable que dependerá del índice en el futuro. Revisa siempre el diferencial que se sumará al índice, porque es lo que se mantendrá fijo durante el tramo variable."
        ]
      },
      {
        "title": "Cómo comparar ofertas paso a paso",
        "paragraphs": [
          "Primero, compara la cuota con el TIN para saber cuánto pagarás cada mes. Después, compara la TAE para conocer el coste total. Por último, revisa las condiciones que no aparecen en ninguno de los dos porcentajes: comisiones por amortizar anticipadamente, flexibilidad para cambiar de producto vinculado y qué pasa si dejas de cumplir las bonificaciones.",
          "Con la FEIN de cada entidad tendrás todos estos datos en un formato homogéneo."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: cálculo de la TAE de un préstamo hipotecario",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/podemosayudarte/simuladores/calculo-de-la-tae-de-un-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: productos vinculados al préstamo",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Productos_vincu_68ea24e53ab1d51.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "amortizar-hipoteca-cuota-o-plazo",
    "title": "Amortizar la hipoteca anticipadamente: ¿reducir cuota o plazo?",
    "short": "Amortizar: cuota o plazo",
    "description": "Qué significa amortizar anticipadamente, qué comisiones puede cobrar el banco según la ley y un ejemplo numérico para comparar reducir cuota o reducir plazo.",
    "sections": [
      {
        "title": "Qué es amortizar anticipadamente",
        "paragraphs": [
          "Amortizar anticipadamente es devolver al banco una parte del capital pendiente antes de lo previsto. Al reducir la deuda, pagas menos intereses en el futuro. Después de la amortización tienes dos opciones: mantener el plazo y bajar la cuota, o mantener la cuota y acortar el plazo.",
          "La elección depende de tus prioridades: liberar dinero cada mes o terminar antes de pagar la hipoteca y ahorrar más intereses."
        ]
      },
      {
        "title": "Un ejemplo con números",
        "paragraphs": [
          "Supongamos una hipoteca de 200.000 euros a 30 años al 2,5 % fijo, con una cuota de unos 790 euros. Pasados cinco años, la deuda pendiente ronda los 176.000 euros, y decides amortizar 20.000 euros.",
          "Si reduces la cuota, pasaría a unos 700 euros al mes durante los 25 años restantes, y te ahorrarías alrededor de 6.900 euros de intereses. Si reduces el plazo, mantendrías la cuota de 790 euros y terminarías de pagar casi cuatro años antes, con un ahorro aproximado de 15.600 euros en intereses. Son cifras calculadas con el sistema de amortización francés y sin comisiones."
        ]
      },
      {
        "title": "Cuándo conviene cada opción",
        "paragraphs": [
          "Reducir plazo suele ahorrar más intereses, porque dejas de pagar cuotas antes. Es la opción natural si tu cuota actual es cómoda y quieres terminar cuanto antes.",
          "Reducir cuota tiene sentido si tu presupuesto mensual está ajustado, si esperas gastos importantes o si quieres ganar margen ante una posible subida del tipo de interés en una hipoteca variable. La seguridad de tener una cuota más baja también tiene valor."
        ]
      },
      {
        "title": "Las comisiones que puede cobrar el banco",
        "paragraphs": [
          "La Ley 5/2019 limita la compensación por amortización anticipada. En las hipotecas variables, la ley fija un máximo del 0,25 % del capital amortizado durante los tres primeros años, o del 0,15 % durante los cinco primeros, según lo que se pacte, y a partir de ese periodo no se puede cobrar. En las hipotecas a tipo fijo, el límite es del 2 % durante los diez primeros años y del 1,5 % a partir de entonces.",
          "En todos los casos, la compensación no puede superar la pérdida financiera que la amortización cause al banco, y tu contrato puede fijar porcentajes menores. Revisa tu escritura o la FEIN para conocer las condiciones exactas."
        ]
      },
      {
        "title": "Antes de amortizar, piensa en tu colchón",
        "paragraphs": [
          "Amortizar reduce la deuda, pero también reduce tu liquidez. Antes de destinar tus ahorros a la hipoteca, asegúrate de mantener un fondo de emergencia suficiente para imprevistos. Recuperar ese dinero después no es posible sin pedir un nuevo préstamo.",
          "Compara también el ahorro en intereses con otras opciones para ese dinero, como cancelar deudas más caras, que suelen tener intereses más altos que la hipoteca."
        ]
      }
    ],
    "sources": [
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      },
      {
        "label": "Banco de España: amortización parcial anticipada",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/vidahipoteca/Amortizacion_pa_b3dc24e53ab1d51.html"
      },
      {
        "label": "Banco de España: reembolso anticipado",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/vidahipoteca/Reembolso_anticipado.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "subrogacion-novacion-hipoteca",
    "title": "Cambiar la hipoteca de banco o renegociarla: subrogación y novación",
    "short": "Subrogación y novación",
    "description": "Diferencias entre subrogación y novación de una hipoteca, cuándo tiene sentido cada una y qué revisar antes de cambiar las condiciones de tu préstamo.",
    "sections": [
      {
        "title": "Mejorar tu hipoteca sin empezar de cero",
        "paragraphs": [
          "Si tus condiciones han quedado desfasadas o tu situación ha cambiado, no siempre hace falta cancelar la hipoteca y firmar otra. Existen dos vías principales: renegociar con tu banco actual (novación) o trasladar el préstamo a otra entidad que te ofrezca mejores condiciones (subrogación).",
          "Ambas permiten modificar aspectos como el tipo de interés, el plazo o el paso de variable a fijo, pero funcionan de forma distinta."
        ]
      },
      {
        "title": "La novación: cambiar condiciones con tu banco",
        "paragraphs": [
          "La novación es un acuerdo con tu entidad actual para modificar las condiciones del préstamo. Puede servir para ampliar el plazo y bajar la cuota, cambiar el tipo de interés o eliminar o añadir productos vinculados. Se formaliza ante notario y se inscribe en el registro.",
          "Su ventaja es que no necesitas buscar otra entidad. Su límite es que depende de la voluntad de tu banco: si no acepta tus propuestas, tendrás que valorar otras opciones."
        ]
      },
      {
        "title": "La subrogación: llevarte la hipoteca a otro banco",
        "paragraphs": [
          "En la subrogación, otra entidad asume tu préstamo y lo paga a tu banco actual, a cambio de ofrecerte nuevas condiciones. Tu banco tiene la posibilidad de mejorar la oferta para retenerte antes de que se complete el cambio.",
          "Es útil cuando otra entidad te ofrece un tipo de interés claramente mejor o condiciones más flexibles. Antes de decidir, compara el ahorro total con los costes de la operación."
        ]
      },
      {
        "title": "Costes y comisiones a tener en cuenta",
        "paragraphs": [
          "Cambiar las condiciones puede tener costes: la compensación por amortización o subrogación que permita tu contrato, una nueva tasación si la nueva entidad la exige y los gastos de notaría y registro de la modificación. La Ley 5/2019 limita estas compensaciones, y su importe depende del tipo de hipoteca y del tiempo transcurrido desde la firma.",
          "Pide por escrito la oferta de la nueva entidad y calcula cuánto ahorrarás en el tiempo que te queda de préstamo. Si el ahorro es pequeño, puede no compensar el esfuerzo y los gastos."
        ]
      },
      {
        "title": "Cuándo merece la pena",
        "paragraphs": [
          "Suele tener sentido cuando la diferencia de tipo de interés es relevante y todavía queda mucho capital pendiente, porque es entonces cuando más intereses se ahorran. Cerca del final del préstamo, el impacto es menor.",
          "También puede convenir si quieres pasar de variable a fijo para tener una cuota estable, aunque el tipo fijo inicial sea algo más alto. Valora qué te da más tranquilidad."
        ]
      }
    ],
    "sources": [
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      },
      {
        "label": "Banco de España: subrogación o cambio de banco",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/vidahipoteca/Subrogacion_o_cambio_de_banco.html"
      },
      {
        "label": "Banco de España: novación o cambio en las condiciones",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/vidahipoteca/Novacion_o_camb_d1cc24e53ab1d51.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "hipoteca-en-pareja",
    "title": "Comprar casa en pareja: cómo funciona una hipoteca con dos titulares",
    "short": "Hipoteca en pareja",
    "description": "Cómo calcula el banco la capacidad de una pareja, qué implica ser cotitular de una hipoteca y qué conviene acordar antes de comprar juntos.",
    "sections": [
      {
        "title": "Dos ingresos, una capacidad mayor",
        "paragraphs": [
          "Cuando dos personas piden juntas una hipoteca, el banco suma sus ingresos y resta las deudas de ambas. Con dos sueldos, la cuota asumible suele ser mayor que con uno, lo que permite acceder a un presupuesto más alto o tener una cuota más holgada.",
          "Por ejemplo, con unos ingresos netos de 1.800 y 1.500 euros al mes, un esfuerzo del 35 % daría para una cuota de unos 1.155 euros. Si uno de los dos paga 200 euros al mes por el coche, la cuota máxima bajaría a unos 955 euros. Son cifras ilustrativas: cada entidad aplica sus propios criterios."
        ]
      },
      {
        "title": "Qué significa ser cotitular",
        "paragraphs": [
          "En la mayoría de hipotecas, los titulares responden de forma solidaria: cada uno es responsable frente al banco de la totalidad de la deuda, no solo de su mitad. Si uno deja de pagar, el banco puede reclamar la cuota completa al otro.",
          "Es importante entenderlo antes de firmar, porque la responsabilidad se mantiene aunque la relación termine. El préstamo no se divide automáticamente si la pareja se separa."
        ]
      },
      {
        "title": "Propiedad de la vivienda y aportaciones",
        "paragraphs": [
          "La escritura de compraventa indica en qué porcentaje es propietario cada uno. Si las aportaciones a la entrada no son iguales, conviene reflejarlo o dejarlo documentado, sobre todo si no estáis casados en régimen de gananciales.",
          "El régimen económico del matrimonio o la situación de pareja de hecho afectan a quién es propietario y a cómo se reparte la vivienda en el futuro. Si tenéis dudas, es recomendable consultar con un notario o un abogado antes de comprar."
        ]
      },
      {
        "title": "Si la relación cambia",
        "paragraphs": [
          "Si la pareja se separa, las opciones habituales son vender la vivienda y cancelar la hipoteca, que uno compre la parte del otro asumiendo el préstamo en solitario, o mantener la copropiedad. Para que uno salga del préstamo, el banco tiene que aceptarlo y comprobar que el otro puede pagar solo.",
          "Hablar de estas situaciones antes de comprar no es pesimismo: es planificación. Un acuerdo claro evita conflictos y decisiones precipitadas."
        ]
      },
      {
        "title": "Calcula vuestro presupuesto conjunto",
        "paragraphs": [
          "En la calculadora, introduce la suma de los ingresos netos de los dos y las cuotas de los préstamos que tengáis cada uno. Usad la edad del titular más joven, porque es la que suele limitar el plazo máximo.",
          "Si queréis contrastar vuestro caso real, podéis pedir una simulación gratuita con una broker hipotecaria, que revisará la documentación de ambos."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: contratación de la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Contratacion_de_la_hipoteca.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "mejorar-perfil-antes-hipoteca",
    "title": "Cómo mejorar tu perfil antes de pedir una hipoteca",
    "short": "Mejora tu perfil",
    "description": "Pasos prácticos para llegar en mejores condiciones al banco: ratio de endeudamiento, ahorro, deudas, estabilidad laboral y revisión de tu historial de riesgos.",
    "sections": [
      {
        "title": "El banco evalúa riesgo, no solo ingresos",
        "paragraphs": [
          "Dos personas con el mismo sueldo pueden recibir respuestas muy distintas. El banco valora la estabilidad de los ingresos, las deudas que ya tienes, el ahorro disponible y tu historial de pagos. Mejorar cualquiera de esos factores aumenta tus posibilidades y puede darte mejores condiciones.",
          "Conviene empezar a prepararse unos meses antes de buscar vivienda, porque algunas mejoras requieren tiempo."
        ]
      },
      {
        "title": "Reduce tu ratio de endeudamiento",
        "paragraphs": [
          "El ratio de endeudamiento es el porcentaje de tus ingresos que destinas a pagar deudas. Muchas entidades consideran prudente que la cuota de la hipoteca, sumada a otras cuotas, no supere una parte de tus ingresos netos, a menudo en torno a un tercio. Cada euro que pagas por otros préstamos reduce lo que puedes destinar a la hipoteca.",
          "Si puedes, cancela o reduce préstamos pequeños y evita financiar compras a plazos en los meses previos a la solicitud. Una tarjeta de crédito con pago aplazado también cuenta como deuda."
        ]
      },
      {
        "title": "Aumenta tu ahorro",
        "paragraphs": [
          "Los bancos suelen financiar como máximo un porcentaje del valor de la vivienda, habitualmente el 80 % para vivienda habitual. El resto, junto con los impuestos y gastos de compra, debe salir de tus ahorros. Cuanto más aportes, menos pedirás y menor será el riesgo para la entidad.",
          "Un ahorro constante y documentado también transmite capacidad de gestión. Los extractos bancarios de los últimos meses son una de las primeras cosas que revisará el banco."
        ]
      },
      {
        "title": "Revisa tu historial de riesgos",
        "paragraphs": [
          "Las entidades consultan la Central de Información de Riesgos del Banco de España (CIR), donde figuran los préstamos y avales que tienes contratados, y ficheros de morosidad. Puedes pedir gratis tu informe de la CIR al Banco de España para comprobar que la información es correcta y que no aparece ninguna deuda que no reconozcas.",
          "Si figuras por error en un fichero de morosidad, solicita la rectificación antes de pedir la hipoteca. Un dato erróneo puede bloquear la operación."
        ]
      },
      {
        "title": "Estabilidad laboral y momento de la solicitud",
        "paragraphs": [
          "Un contrato indefinido y cierta antigüedad facilitan la aprobación. Si estás a punto de cambiar de trabajo o de terminar un periodo de prueba, puede ser mejor esperar a tener una situación consolidada antes de solicitar la hipoteca.",
          "Si eres autónomo, presentar las cuentas ordenadas y una actividad estable durante al menos un par de años marca la diferencia."
        ]
      },
      {
        "title": "Mide tu punto de partida",
        "paragraphs": [
          "La calculadora te muestra qué limita tu presupuesto, si tus ahorros o tus ingresos, y cómo cambia el resultado si reduces deudas o aportas más. Es una forma rápida de saber en qué te conviene trabajar.",
          "Cuando tengas tu perfil preparado, una broker hipotecaria puede estudiar tu caso real y decirte si la operación es viable."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: contratación de la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Contratacion_de_la_hipoteca.html"
      },
      {
        "label": "Banco de España: seguros hipotecarios",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Seguros_hipotecarios.html"
      }
    ]
  },
] as const;
