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
          "El resultado es orientativo. Si quieres saber si tu caso concreto es viable, puedes pedir una simulación gratuita con un broker hipotecario que revisará tu documentación real."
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
    "title": "Cambiar la hipoteca de banco: subrogación y novación",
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
    "title": "Comprar casa en pareja: hipoteca con dos titulares",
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
          "Si queréis contrastar vuestro caso real, podéis pedir una simulación gratuita con un broker hipotecario, que revisará la documentación de ambos."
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
          "Cuando tengas tu perfil preparado, un broker hipotecario puede estudiar tu caso real y decirte si la operación es viable."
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
  {
    "fecha": "2026-10-11",
    "slug": "que-es-el-euribor",
    "title": "Qué es el euríbor y cómo afecta a tu hipoteca variable",
    "short": "Entiende el euríbor",
    "description": "Qué es el euríbor, cómo se revisa una hipoteca variable, qué papel tiene el diferencial y cómo prepararte para subidas o bajadas del índice.",
    "sections": [
      {
        "title": "Un índice de referencia, no un precio del banco",
        "paragraphs": [
          "El euríbor es un índice que refleja a qué tipo de interés se prestan dinero entre sí los bancos de la zona euro. Lo publica un organismo europeo, no tu banco, y se calcula a distintos plazos. En las hipotecas españolas el más habitual es el euríbor a doce meses.",
          "Que el índice sea público tiene una consecuencia práctica: dos entidades distintas parten del mismo valor de referencia. Lo que cambia entre ofertas es el diferencial que añade cada una, las comisiones y las condiciones que acompañan al préstamo."
        ]
      },
      {
        "title": "Cómo se forma el tipo de una hipoteca variable",
        "paragraphs": [
          "El tipo de interés de una hipoteca variable se compone de dos partes: el índice de referencia y un diferencial fijo que pactas al firmar. Si el euríbor está en el 2,5 % y tu diferencial es del 0,9 %, el tipo aplicado en esa revisión sería del 3,4 %.",
          "El diferencial no cambia durante la vida del préstamo salvo que lo renegocies, y por eso es la cifra que más conviene comparar entre entidades. A igualdad de índice, medio punto de diferencial supone una diferencia notable de intereses a lo largo de veinte o treinta años."
        ]
      },
      {
        "title": "Cada cuánto se revisa y qué ocurre con la cuota",
        "paragraphs": [
          "El contrato fija cada cuánto tiempo se recalcula el tipo, normalmente cada seis o doce meses. Entre revisiones, la cuota se mantiene. En la revisión se toma el valor del euríbor que indique el contrato y se recalcula la cuota con el capital pendiente y los años que quedan.",
          "Si el índice sube, la cuota sube en la siguiente revisión; si baja, se reduce. Por eso quien tiene una hipoteca variable debería conocer su fecha de revisión y mantener un margen en su presupuesto mensual para absorber variaciones."
        ]
      },
      {
        "title": "Un ejemplo para medir el riesgo",
        "paragraphs": [
          "Imagina un préstamo de 150.000 euros a 25 años con un tipo total del 3 %: la cuota es de unos 711 euros. Si el tipo total sube al 4 % sobre el mismo capital y plazo, la cuota pasaría a rondar los 792 euros, unos 80 euros más al mes. Son cifras ilustrativas con un caso simplificado, no una previsión.",
          "Haz siempre esta prueba de estrés antes de contratar: simula tu cuota con uno o dos puntos más de tipo y comprueba si tu presupuesto lo soportaría. La calculadora te permite cambiar el diferencial para ver ese escenario."
        ]
      },
      {
        "title": "Variable, fija o mixta: qué te conviene",
        "paragraphs": [
          "No existe una opción mejor en abstracto. Una hipoteca fija da certeza a cambio de un tipo inicial que suele ser distinto; una variable puede abaratar la cuota si el índice baja, pero te expone a subidas. La mixta combina un periodo fijo y otro variable.",
          "La decisión depende de tu margen de ahorro mensual, de tu tolerancia al riesgo y de cuánto tiempo prevés mantener el préstamo. Compáralas con el mismo importe y plazo y revisa también la TAE y las condiciones de bonificación."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: hipoteca a tipo fijo o variable",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Hipoteca_a_tipo_2ada24e53ab1d51.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "productos-vinculados-bonificaciones-hipoteca",
    "title": "Productos vinculados y bonificaciones: cuándo compensan",
    "short": "Vinculación y bonificaciones",
    "description": "Qué son los productos vinculados a una hipoteca, cuánto bonifican realmente el tipo y cómo calcular si te compensa contratarlos.",
    "sections": [
      {
        "title": "Qué es una bonificación",
        "paragraphs": [
          "Muchas entidades ofrecen un tipo de interés más bajo a cambio de que contrates otros productos con ellas: domiciliar la nómina, un seguro de hogar o de vida, un plan de pensiones o el uso de tarjetas. Esa rebaja se llama bonificación y los productos exigidos se llaman productos vinculados.",
          "La clave es que la bonificación es una ventaja condicionada. Si dejas de cumplir los requisitos, el tipo puede subir en la siguiente revisión y tu cuota con él. Por eso hay que leer el detalle de cada condición, no solo el titular de la oferta."
        ]
      },
      {
        "title": "Lo que dice la normativa",
        "paragraphs": [
          "La ley de contratos de crédito inmobiliario distingue entre ofrecer un producto a cambio de una mejora en las condiciones y obligar a contratarlo. Las bonificaciones están permitidas siempre que se informe de forma clara y conste en los documentos precontractuales. En el caso de los seguros, la entidad debe aceptar una póliza alternativa que ofrezca prestaciones equivalentes.",
          "Esto significa que puedes comparar el seguro que te propone el banco con el de otra aseguradora. Si el tuyo es equivalente, la entidad no debería rechazarlo para aplicarte la bonificación. Consulta la ficha de información precontractual para ver qué se exige exactamente."
        ]
      },
      {
        "title": "Cómo calcular si compensa",
        "paragraphs": [
          "Suma el coste anual de cada producto vinculado: primas de seguros, comisiones de mantenimiento o de tarjeta que se evitan o se pagan, aportaciones a un plan. Después calcula cuánto ahorras en intereses con el tipo bonificado frente al no bonificado.",
          "Por ejemplo, en un préstamo de 200.000 euros, una bonificación de 0,5 puntos reduce los intereses del primer año en unos 1.000 euros. Si los productos que te piden cuestan 700 euros al año y no los necesitarías, el ahorro real es de 300 euros. Si cuestan 1.200 euros, la bonificación te sale cara."
        ]
      },
      {
        "title": "Riesgos a vigilar",
        "paragraphs": [
          "Revisa durante cuánto tiempo debes mantener los productos, qué ocurre si cambias de banco para cobrar la nómina y quién puede modificar las primas. Un seguro con una prima que sube cada año puede acabar anulando la ventaja.",
          "Desconfía de las ofertas que presentan el tipo bonificado como si fuera el único. Pide siempre el tipo sin bonificaciones y la TAE en ambos escenarios para comparar con honestidad."
        ]
      },
      {
        "title": "Cómo comparar ofertas con distinta vinculación",
        "paragraphs": [
          "Pon las ofertas en una tabla con el mismo importe y plazo: tipo sin bonificar, tipo bonificado, coste anual de los productos y TAE. Así verás cuál es mejor sin que el nombre comercial te distraiga.",
          "Una hipoteca algo más cara pero sin vinculaciones puede ser preferible si no quieres depender de una sola entidad. Si dudas, un broker puede ayudarte a ordenar las ofertas y entender sus condiciones."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: productos vinculados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Productos_vincu_68ea24e53ab1d51.html"
      },
      {
        "label": "Banco de España: seguros hipotecarios",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Seguros_hipotecarios.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "tasacion-vivienda-hipoteca",
    "title": "La tasación de la vivienda: qué es y cuánto te prestan",
    "short": "Entiende la tasación",
    "description": "Cómo funciona la tasación de una vivienda para una hipoteca, quién la paga, cuánto tiempo vale y qué hacer si sale por debajo del precio.",
    "sections": [
      {
        "title": "Para qué sirve la tasación",
        "paragraphs": [
          "La tasación es la valoración oficial de la vivienda que encarga el banco para decidir cuánto dinero te presta. El préstamo no se calcula sobre el precio que pactas con el vendedor, sino sobre el menor entre ese precio y el valor tasado.",
          "Esto tiene una consecuencia importante: si la tasación sale por debajo del precio de compra, tendrás que cubrir la diferencia con ahorros propios, además de la entrada que ya tenías prevista."
        ]
      },
      {
        "title": "Quién la hace y quién la paga",
        "paragraphs": [
          "La realiza una sociedad de tasación homologada y supervisada por el Banco de España, mediante una visita al inmueble. La tasación es un gasto que corresponde al cliente, a diferencia de otros gastos del préstamo que asume la entidad. Su importe depende del tipo de vivienda y de la sociedad.",
          "Pregunta al banco si acepta la tasación de otra sociedad homologada, o una que ya tengas hecha, porque la normativa prevé que las entidades reconozcan las tasaciones de sociedades homologadas en condiciones normales. Pide siempre el informe completo: tienes derecho a conocerlo."
        ]
      },
      {
        "title": "Cuánto tiempo es válida",
        "paragraphs": [
          "El certificado de tasación tiene una validez limitada, de seis meses desde su fecha. Si el trámite se retrasa más allá de ese plazo, habrá que renovarla. Conviene coordinar los tiempos de arras, notaría y firma para evitar costes repetidos.",
          "Tampoco conviene encargar la tasación antes de tener claro el resto del estudio. Primero confirma con el banco o con un broker que tu perfil es viable; después se tasa."
        ]
      },
      {
        "title": "Qué hacer si sale por debajo del precio",
        "paragraphs": [
          "Si el valor tasado es inferior al precio, tienes tres caminos: negociar con el vendedor una rebaja, aportar la diferencia con tus ahorros o buscar otra entidad que trabaje con otra sociedad de tasación. Las valoraciones pueden variar entre sociedades, aunque no siempre.",
          "Un ejemplo: compras por 200.000 euros y la tasación es 185.000. Con una financiación máxima del 80 %, el banco prestaría 148.000 euros, no 160.000. Tu aportación sube de 40.000 a 52.000 euros, sin contar los gastos."
        ]
      },
      {
        "title": "Cómo prepararte",
        "paragraphs": [
          "Ten a mano la nota simple, la referencia catastral y el certificado de eficiencia energética, y facilita el acceso al técnico. Una vivienda ordenada y con la documentación al día evita incidencias.",
          "Antes de firmar las arras, incluye una cláusula que condicione la compra a la concesión de la hipoteca por el importe que necesitas. Así, si la tasación no acompaña, no pierdes lo entregado."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      },
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "nota-simple-registro-propiedad",
    "title": "La nota simple: cómo leerla antes de comprar",
    "short": "Lee la nota simple",
    "description": "Qué es la nota simple del Registro de la Propiedad, qué datos debes revisar antes de comprar y qué cargas pueden complicar la operación.",
    "sections": [
      {
        "title": "Qué es y dónde se pide",
        "paragraphs": [
          "La nota simple es un documento informativo del Registro de la Propiedad que resume la situación jurídica de un inmueble: quién es el propietario, cómo se describe la finca y qué cargas tiene. Puede solicitarla cualquier persona con un interés legítimo y se puede pedir por internet o en las oficinas del Registro.",
          "No es una certificación con valor de garantía, pero sirve para tomar decisiones con información. Es imprescindible antes de firmar arras o comprometer dinero, y el banco también la pedirá para estudiar la operación."
        ]
      },
      {
        "title": "Qué debes comprobar primero",
        "paragraphs": [
          "Verifica que quien vende figura como titular y en qué porcentaje. Si hay varios propietarios, todos deben firmar. Comprueba que la descripción coincide con la vivienda real: superficie, planta, anejos como garaje o trastero y referencia catastral.",
          "Si faltan anejos que el anuncio incluye, o la superficie registrada es muy distinta, pide explicaciones antes de seguir. Una discrepancia puede afectar al valor de tasación y a la propia inscripción de tu compra."
        ]
      },
      {
        "title": "Las cargas: lo que más importa",
        "paragraphs": [
          "En el apartado de cargas aparecen las hipotecas vigentes, los embargos, las servidumbres y otras limitaciones. Una hipoteca anterior no es un obstáculo si el vendedor la cancela en la firma con parte del precio, pero debe quedar organizado y por escrito.",
          "Un embargo o una anotación preventiva sí exigen cautela: pueden impedir la venta o dejarla condicionada. En esos casos, consulta con un abogado o un gestor antes de entregar ninguna cantidad."
        ]
      },
      {
        "title": "Lo que la nota simple no te cuenta",
        "paragraphs": [
          "No informa de deudas con la comunidad de propietarios, del estado real de la vivienda ni de recibos pendientes como el IBI. Para eso debes pedir un certificado de la comunidad y los últimos recibos, y revisar el estado en la visita.",
          "Tampoco sustituye a la comprobación de la situación urbanística o de la cédula de habitabilidad. Cada comunidad tiene sus requisitos, por lo que conviene preguntar en tu municipio."
        ]
      },
      {
        "title": "Cuándo actualizarla",
        "paragraphs": [
          "La información del Registro cambia, así que una nota simple vieja puede quedar desfasada. Pide una actualizada poco antes de firmar la escritura para confirmar que no han aparecido cargas nuevas.",
          "Con la nota simple en la mano y tu presupuesto claro, el siguiente paso es comprobar con una calculadora o con un broker que la operación es viable para tu perfil."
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
        "label": "BOE: Código Civil",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "arras-contrato-reserva-compra",
    "title": "Arras y contrato de reserva: cómo no perder dinero al comprar",
    "short": "Arras y reserva",
    "description": "Diferencia entre reserva, arras penitenciales y confirmatorias, qué pasa si desistes y qué cláusulas conviene incluir antes de firmar.",
    "sections": [
      {
        "title": "Reserva y arras no son lo mismo",
        "paragraphs": [
          "Una reserva es una cantidad pequeña que se entrega para que el vendedor retire la vivienda del mercado durante unos días mientras se estudia la operación. Las arras son un compromiso más serio, con un importe mayor, que se firma en un contrato de arras antes de la escritura.",
          "Conviene tener claro qué firmas y cuánto entregas, porque de esa diferencia depende lo que puedes perder si la operación no llega a buen puerto."
        ]
      },
      {
        "title": "Arras penitenciales: el supuesto más habitual",
        "paragraphs": [
          "Según el Código Civil, si no se pacta otra cosa, las arras se consideran penitenciales: permiten desistir del contrato perdiendo lo entregado si desiste el comprador, o devolviendo el doble si desiste el vendedor. Es una forma de salida pactada y con coste.",
          "Es habitual fijar un importe en torno al diez por ciento del precio, pero no hay una cifra legal. Cuanto mayor sea, más pierdes si te echas atrás. Por eso no deberías firmar unas arras sin tener claro el estudio de tu hipoteca."
        ]
      },
      {
        "title": "Otros tipos de arras",
        "paragraphs": [
          "Las arras confirmatorias son una señal que se descuenta del precio y confirman el contrato: no permiten desistir sin consecuencias, y el incumplimiento puede llevar a exigir el cumplimiento o a reclamar daños. Las arras penales fijan una indemnización concreta si alguien incumple.",
          "El contrato debe decir expresamente de qué tipo son. Si el texto es ambiguo, se interpreta con las reglas generales, y eso genera discusiones. Pide que se redacte con claridad."
        ]
      },
      {
        "title": "La cláusula que debes pedir: condición hipotecaria",
        "paragraphs": [
          "Si necesitas financiación, solicita que el contrato incluya una cláusula que supedite la compra a la concesión de la hipoteca por un importe y condiciones razonables. Si el banco la deniega en un plazo pactado, recuperas lo entregado.",
          "Sin esa cláusula, una denegación no te exime de las consecuencias del contrato. Por eso conviene saber, antes de las arras, si tu perfil es viable, con una pre-simulación realista."
        ]
      },
      {
        "title": "Qué revisar antes de firmar",
        "paragraphs": [
          "Comprueba la nota simple, la identidad del vendedor, el estado de cargas y el plazo hasta la escritura. Verifica quién asume cada gasto y qué ocurre si el vendedor no puede cancelar su hipoteca anterior.",
          "Si tienes dudas, consulta con un abogado o un profesional inmobiliario antes de entregar dinero. Un contrato de arras bien redactado cuesta poco frente al coste de un error."
        ]
      }
    ],
    "sources": [
      {
        "label": "BOE: Código Civil",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763"
      },
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "impuestos-compra-vivienda-itp-iva-ajd",
    "title": "Impuestos al comprar vivienda: ITP, IVA y AJD",
    "short": "Impuestos de la compra",
    "description": "Qué impuestos pagas al comprar una vivienda nueva o de segunda mano, cómo varían por comunidad y cuándo hay que pagarlos.",
    "sections": [
      {
        "title": "Segunda mano y obra nueva se gravan distinto",
        "paragraphs": [
          "Si compras una vivienda usada a un particular, pagas el Impuesto de Transmisiones Patrimoniales (ITP), que gestionan las comunidades autónomas. Si compras una vivienda nueva a un promotor, pagas IVA y el Impuesto de Actos Jurídicos Documentados (AJD).",
          "No son acumulables entre sí: el ITP sustituye al IVA en la segunda mano. Por eso la primera pregunta para calcular tu presupuesto es qué tipo de vivienda quieres comprar."
        ]
      },
      {
        "title": "ITP: un porcentaje que depende del territorio",
        "paragraphs": [
          "El tipo del ITP lo fija cada comunidad autónoma y suele moverse entre cifras cercanas al 4 % y el 10 %, con tipos reducidos para determinados colectivos, como jóvenes, familias numerosas o personas con discapacidad, según el territorio. Canarias aplica su propio impuesto.",
          "Sobre una vivienda de 200.000 euros, la diferencia entre un 6 % y un 10 % son 8.000 euros. Comprueba el tipo vigente y los requisitos de bonificación en la web de la Agencia Tributaria de tu comunidad antes de dar nada por hecho."
        ]
      },
      {
        "title": "IVA y AJD en obra nueva",
        "paragraphs": [
          "En la compra de una vivienda nueva, el IVA aplicable es en general del 10 % sobre el precio, y el AJD lo fija también cada comunidad, normalmente entre el 0,5 % y el 1,5 %. En Canarias, Ceuta y Melilla rigen otros impuestos indirectos.",
          "Los garajes y trasteros pueden tener un tratamiento distinto según estén o no vinculados a la vivienda. Pide al promotor el desglose y confirma qué tipo se aplica a cada elemento."
        ]
      },
      {
        "title": "Qué impuestos paga el banco y cuáles tú",
        "paragraphs": [
          "El AJD de la escritura de la hipoteca lo asume el banco desde la ley de contratos de crédito inmobiliario, igual que la notaría, el registro y la gestoría del préstamo. El impuesto de la compraventa, en cambio, lo pagas tú, el comprador.",
          "La plusvalía municipal, por su parte, corresponde por defecto al vendedor, aunque puede pactarse otra cosa. Revisa quién la asume en el contrato."
        ]
      },
      {
        "title": "Plazos y cómo prepararlo",
        "paragraphs": [
          "El impuesto de la compra suele liquidarse en los treinta días hábiles siguientes a la firma, y la gestoría o notaría suele encargarse del trámite. Ten ese dinero disponible desde el principio, porque no lo cubre la hipoteca.",
          "Las cifras de esta guía son de referencia. Confirma tipos y requisitos en la administración tributaria correspondiente, ya que cambian con frecuencia."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      },
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "hipoteca-obra-nueva",
    "title": "Comprar vivienda de obra nueva con hipoteca: qué comprobar",
    "short": "Hipoteca en obra nueva",
    "description": "Cómo funciona comprar sobre plano o recién construido: pagos a cuenta, garantías, subrogación de la hipoteca del promotor y documentos clave.",
    "sections": [
      {
        "title": "Sobre plano o terminada",
        "paragraphs": [
          "Puedes comprar una vivienda ya construida o sobre plano, cuando todavía no existe. En el segundo caso pagas cantidades a cuenta durante la obra y la escritura se firma al entregar las llaves. Entre la reserva y la entrega pueden pasar uno o dos años.",
          "Ese plazo es un factor clave para la hipoteca: la oferta que consigas hoy puede caducar y tu situación laboral o los tipos pueden cambiar antes de la firma. Planifícalo y pregunta a tu banco o a tu broker por los plazos."
        ]
      },
      {
        "title": "Las cantidades que adelantas deben estar garantizadas",
        "paragraphs": [
          "La normativa de edificación obliga al promotor a garantizar las cantidades que recibes a cuenta del precio mediante un aval o un seguro, para que las recuperes si la obra no se termina. Pide una copia de la póliza o del aval y comprueba que cubre tus pagos.",
          "No entregues dinero sin recibo y sin esa garantía. Verifica también que el pago se hace en una cuenta especial del promotor, tal y como exige la ley."
        ]
      },
      {
        "title": "La hipoteca del promotor y la subrogación",
        "paragraphs": [
          "Es frecuente que el promotor tenga una hipoteca sobre la promoción para financiar la obra. Al comprar, puedes subrogarte en ella si las condiciones te convienen, o conseguir tu propia hipoteca y que el promotor cancele la suya en la firma.",
          "Compara siempre las condiciones de la hipoteca ofrecida por el promotor con las que obtendrías en el mercado. Que sea cómoda no significa que sea la más barata."
        ]
      },
      {
        "title": "Documentos que debes exigir",
        "paragraphs": [
          "Antes de la escritura, pide la licencia de primera ocupación o el equivalente en tu comunidad (en Cataluña, la cédula de habitabilidad), el certificado de final de obra, el libro del edificio y el certificado de eficiencia energética, además del seguro decenal.",
          "Estos documentos acreditan que la vivienda es habitable y legal. Sin ellos, el banco puede no formalizar la hipoteca y tampoco podrás contratar los suministros."
        ]
      },
      {
        "title": "Costes específicos de la obra nueva",
        "paragraphs": [
          "Recuerda que pagarás IVA y AJD, en lugar de ITP, y que pueden aparecer gastos como la conexión de suministros, el mobiliario de cocina o los extras que hayas elegido. Presupuéstalos aparte.",
          "Y deja siempre un margen de liquidez para los meses de retraso: si la entrega se aplaza, puede que sigas pagando un alquiler al mismo tiempo."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      },
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "hipoteca-segunda-residencia",
    "title": "Hipoteca para segunda residencia o inversión: qué cambia",
    "short": "Segunda vivienda",
    "description": "Cuánto suelen financiar los bancos en una segunda vivienda, qué exigen y qué costes y riesgos conviene valorar antes de comprar.",
    "sections": [
      {
        "title": "Se financia menos que una vivienda habitual",
        "paragraphs": [
          "Las entidades consideran que una segunda vivienda es una operación de mayor riesgo y, por eso, suelen financiar un porcentaje menor del valor, frecuentemente en torno al 60-70 %. Esto exige más ahorro propio para la entrada.",
          "Los tipos de interés también pueden ser algo más altos que en una vivienda habitual y las bonificaciones, menos generosas. Cada entidad decide su política, así que merece la pena comparar."
        ]
      },
      {
        "title": "Cómo calcula el banco tu capacidad",
        "paragraphs": [
          "Al estudiar tu solvencia tendrá en cuenta todas tus cuotas, incluida la hipoteca de tu vivienda actual si la tienes. Si el nuevo inmueble va a generar alquiler, algunas entidades computan una parte de esos ingresos, pero de forma prudente.",
          "No cuentes con el alquiler como seguro: puede haber meses sin inquilino, impagos o gastos de reparación. Un presupuesto sano aguanta las cuotas aunque la casa esté vacía una temporada."
        ]
      },
      {
        "title": "Costes de tener una segunda casa",
        "paragraphs": [
          "Además de la cuota, hay que pagar IBI, comunidad, seguros, suministros, mantenimiento y, en su caso, impuestos sobre los ingresos del alquiler. Calcula el coste anual y compáralo con lo que esperas ganar o con el uso que le darás.",
          "Si el destino es el alquiler turístico, comprueba la normativa de tu municipio y comunidad: algunas zonas restringen o prohíben este uso y los estatutos de la comunidad pueden limitarlo."
        ]
      },
      {
        "title": "Fiscalidad",
        "paragraphs": [
          "Al comprar, los impuestos se calculan igual que en una vivienda habitual, sin las ventajas fiscales específicas que algunas comunidades reservan a la vivienda habitual. Si alquilas, tributarás por esos rendimientos, con las reducciones que contemple la normativa vigente.",
          "Consulta a un asesor fiscal antes de comprar, sobre todo si prevés destinar la vivienda a alquiler o si tienes ya varias propiedades."
        ]
      },
      {
        "title": "Antes de decidirte",
        "paragraphs": [
          "Valora la liquidez que te queda después de la compra, la posibilidad de vender sin pérdidas y el riesgo de concentrar demasiado patrimonio en un solo inmueble.",
          "Si quieres saber qué financiación podrías conseguir para una segunda vivienda en tu caso, un broker puede estudiarlo sin compromiso con todas las entidades."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "hipoteca-no-residentes-extranjeros",
    "title": "Hipoteca para extranjeros y no residentes en España",
    "short": "Extranjeros y no residentes",
    "description": "Requisitos, documentación y porcentaje de financiación para extranjeros residentes y no residentes que quieren comprar en España.",
    "sections": [
      {
        "title": "Residente o no residente: dos situaciones distintas",
        "paragraphs": [
          "Un extranjero residente en España, con permiso de residencia y vida laboral aquí, se estudia con criterios muy parecidos a los de un español. Un no residente, en cambio, vive y cobra en otro país, y el banco debe valorar ingresos y garantías en el extranjero.",
          "Las condiciones para ambos grupos varían mucho entre entidades. Algunas tienen un departamento especializado y otras no estudian el caso, por lo que conviene comparar."
        ]
      },
      {
        "title": "Documentación habitual",
        "paragraphs": [
          "Además de la documentación ordinaria (identificación, nóminas, vida laboral o equivalente, extractos), se suele pedir el NIE, el pasaporte y justificantes de ingresos del país de origen, a veces con traducción. Los no residentes necesitan además una cuenta en España.",
          "Pide siempre el listado exacto de documentos al principio, para evitar retrasos. El NIE se tramita en España o a través de un consulado y es imprescindible para comprar."
        ]
      },
      {
        "title": "Cuánto financian",
        "paragraphs": [
          "El porcentaje de financiación para no residentes suele ser menor que para residentes, a menudo en torno al 60-70 % del valor. Los residentes con contrato estable y antigüedad pueden acercarse a las condiciones de cualquier comprador.",
          "Cuanta más relación tengas con España (empleo, cuentas, historial), mejores serán las condiciones. Un historial de crédito sólido en tu país también ayuda."
        ]
      },
      {
        "title": "Impuestos y obligaciones posteriores",
        "paragraphs": [
          "Los impuestos de la compra se calculan igual para residentes y no residentes. Pero un no residente propietario de un inmueble en España puede tener obligaciones fiscales anuales, incluso si no lo alquila, derivadas de la tributación de no residentes.",
          "Por eso es recomendable consultar a un asesor fiscal antes de comprar y planificar quién presentará las declaraciones cada año."
        ]
      },
      {
        "title": "Cómo empezar",
        "paragraphs": [
          "Reúne la documentación, calcula tu presupuesto realista incluyendo el cambio de divisa y los gastos de la compra, y habla con un intermediario que conozca perfiles internacionales. Comparar varias entidades marca una diferencia importante.",
          "Una simulación gratuita de viabilidad te permitirá saber cuánto podrías pedir antes de empezar a visitar viviendas."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "hipoteca-jovenes-ayudas-aval",
    "title": "Hipoteca para jóvenes: avales y ayudas para la entrada",
    "short": "Ayudas para jóvenes",
    "description": "Qué son los avales públicos y las ayudas autonómicas para jóvenes que compran su primera vivienda, y cómo comprobar si cumples los requisitos.",
    "sections": [
      {
        "title": "El problema de la entrada",
        "paragraphs": [
          "Para muchos jóvenes la dificultad no es pagar la cuota, sino reunir la entrada y los gastos. Con ingresos suficientes para una cuota, pero con pocos ahorros, la financiación habitual del 80 % se queda corta.",
          "Existen programas pensados precisamente para ese caso, tanto estatales como autonómicos, aunque sus condiciones cambian con frecuencia. Esta guía te explica cómo funcionan y qué verificar."
        ]
      },
      {
        "title": "Los avales públicos",
        "paragraphs": [
          "Un aval público es una garantía que el sector público ofrece al banco sobre una parte del préstamo. No te regala dinero, pero permite que la entidad financie un porcentaje mayor del precio, con menos entrada propia.",
          "El Instituto de Crédito Oficial (ICO) gestiona una línea de avales para primera vivienda destinada a determinados colectivos, como jóvenes y familias con menores. Los requisitos de edad, ingresos, patrimonio, precio máximo y plazo de vigencia están en la web del ICO y se han modificado y prorrogado en varias ocasiones, por lo que debes consultarlos siempre en la fuente oficial."
        ]
      },
      {
        "title": "Ayudas y ventajas autonómicas",
        "paragraphs": [
          "Muchas comunidades autónomas tienen ayudas propias: tipos reducidos en el impuesto de la compra para jóvenes, subvenciones, avales autonómicos o programas de acceso a la vivienda protegida. Cada territorio fija sus requisitos y su presupuesto, que puede agotarse.",
          "Consulta la web de vivienda de tu comunidad y del ayuntamiento donde quieres comprar. En Cataluña, por ejemplo, la Agencia de la Vivienda publica sus programas vigentes."
        ]
      },
      {
        "title": "Cómo comprobar si cumples",
        "paragraphs": [
          "Reúne tus datos: edad, ingresos del último ejercicio, patrimonio, si has tenido otra vivienda, y el precio de la vivienda que buscas. Compáralos con los requisitos de cada ayuda.",
          "Pregunta además si la entidad con la que quieres operar está adherida al programa. No todos los bancos participan en las líneas de aval, así que es otro motivo para comparar."
        ]
      },
      {
        "title": "Cuidado con el sobreendeudamiento",
        "paragraphs": [
          "Financiar más del 80 % supone cuotas mayores y menos margen ante imprevistos. No basta con conseguir la hipoteca: debes poder asumirla con comodidad, incluso con una subida de tipos.",
          "Usa la calculadora para ver tu cuota y el porcentaje de ingresos que representa, y pide a un broker que estudie tu caso para confirmar qué ayudas te corresponden."
        ]
      }
    ],
    "sources": [
      {
        "label": "ICO: línea de avales",
        "url": "https://www.ico.es/web/ico/linea-de-avales"
      },
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "comision-amortizacion-anticipada-hipoteca",
    "title": "Comisión por amortización anticipada: cuánto cobra el banco",
    "short": "Comisión por amortizar",
    "description": "Límites legales de la comisión por reembolso anticipado en hipotecas fijas y variables, cuándo se aplica y cómo calcular si te conviene amortizar.",
    "sections": [
      {
        "title": "Qué es la comisión",
        "paragraphs": [
          "Cuando devuelves antes de tiempo parte o todo el préstamo, el banco deja de ingresar los intereses que esperaba. Para compensar esa pérdida, la ley permite cobrar una comisión por amortización anticipada, pero con límites.",
          "Debe figurar en la ficha de información precontractual y en la oferta. Si ya tienes la hipoteca, localízala en tu contrato, porque las condiciones dependen de la fecha y de la escritura."
        ]
      },
      {
        "title": "En hipotecas variables",
        "paragraphs": [
          "La ley de contratos de crédito inmobiliario establece topes bajos para las hipotecas a tipo variable: la comisión máxima puede ser del 0,25 % del capital amortizado durante los tres primeros años, o del 0,15 % durante los cinco primeros, según lo pactado. Pasado ese periodo, no se puede cobrar.",
          "Sobre 20.000 euros amortizados, un 0,25 % supone 50 euros. Una cifra pequeña, pero que conviene conocer antes de decidir."
        ]
      },
      {
        "title": "En hipotecas fijas",
        "paragraphs": [
          "En las hipotecas a tipo fijo el límite es mayor: la compensación puede llegar al 2 % del capital amortizado durante los diez primeros años y al 1,5 % a partir de entonces, y solo si el banco acredita una pérdida financiera real.",
          "Sobre 20.000 euros, un 2 % serían 400 euros. Eso puede modificar tu decisión de amortizar o hacerlo más adelante. Pregunta a tu entidad el importe exacto para tu contrato."
        ]
      },
      {
        "title": "Contratos anteriores a la ley",
        "paragraphs": [
          "Las hipotecas firmadas antes de la entrada en vigor de esta normativa se rigen, en lo esencial, por lo que pactaron en su momento. Las condiciones pueden ser distintas, incluso si después se ha modificado el préstamo.",
          "Por eso es útil pedir a la entidad un certificado de las condiciones vigentes. No des por hecho que se aplican los límites actuales sin comprobarlo."
        ]
      },
      {
        "title": "Cuándo compensa amortizar",
        "paragraphs": [
          "Compara el ahorro de intereses con la comisión y con el uso alternativo que darías a ese dinero. Si tu hipoteca cuesta un 3 % y puedes obtener una rentabilidad segura superior, o necesitas mantener liquidez, amortizar no siempre es lo mejor.",
          "Antes de decidir, revisa nuestra guía sobre amortizar la cuota o el plazo, y usa un simulador para ver el efecto real en tu caso."
        ]
      }
    ],
    "sources": [
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      },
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
    "slug": "clausulas-hipoteca-revisar-antes-de-firmar",
    "title": "Cláusulas de la hipoteca que debes revisar antes de firmar",
    "short": "Cláusulas clave",
    "description": "Las cláusulas más importantes de un contrato hipotecario: vencimiento anticipado, intereses de demora, suelo, índice y gastos.",
    "sections": [
      {
        "title": "Por qué leer el contrato",
        "paragraphs": [
          "La escritura es un documento largo y técnico, pero contiene los compromisos que asumirás durante décadas. Conviene leerla con calma, con la ficha de información precontractual al lado, y preguntar todo lo que no entiendas al notario o al banco.",
          "La ley te garantiza que recibirás la documentación con antelación y que el notario te explicará el contenido. Aprovecha esa oportunidad."
        ]
      },
      {
        "title": "El tipo de interés y el índice",
        "paragraphs": [
          "Comprueba si el tipo es fijo, variable o mixto, cuál es el índice de referencia, cuál es el diferencial y cada cuánto se revisa. Si el contrato incluye un límite al tipo mínimo (suelo) o máximo (techo), debe estar claro y explicado de forma destacada.",
          "Una cláusula suelo impide que tu tipo baje de un cierto nivel aunque el índice caiga. Si aparece, valora si te compensa el diferencial que te ofrecen a cambio."
        ]
      },
      {
        "title": "Vencimiento anticipado",
        "paragraphs": [
          "Es la cláusula que permite al banco reclamar toda la deuda si dejas de pagar. La ley limita su uso: en la primera mitad del plazo exige un impago equivalente al 3 % del capital o a doce cuotas, y en la segunda mitad, al 7 % o a quince cuotas, además de un requerimiento previo de pago.",
          "Esto no significa que un único impago sea inocuo, pero sí que existen garantías antes de que el banco pueda ejecutar. Aun así, si prevés dificultades, contacta pronto con la entidad."
        ]
      },
      {
        "title": "Intereses de demora",
        "paragraphs": [
          "Si te retrasas en el pago, se aplican intereses de demora. La ley los limita a tres veces el interés legal del dinero y solo pueden aplicarse sobre el capital vencido y no pagado.",
          "Fíjate en este porcentaje, sobre todo si tu situación laboral es incierta. Una demora prolongada puede encarecer mucho la deuda."
        ]
      },
      {
        "title": "Gastos, comisiones y vinculaciones",
        "paragraphs": [
          "Comprueba qué gastos asumes tú y cuáles el banco, la comisión de apertura, la de amortización anticipada y los productos vinculados con su bonificación. Todo debe coincidir con la oferta que recibiste.",
          "Si encuentras diferencias entre la oferta y la escritura, plantéalas antes de firmar. Una vez firmado, es mucho más difícil cambiar nada."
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
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "seguros-hipoteca-vida-hogar",
    "title": "Seguros de la hipoteca: hogar, vida y cómo no pagar de más",
    "short": "Seguros de la hipoteca",
    "description": "Qué seguros te pueden pedir al contratar una hipoteca, cuáles son obligatorios, cómo comparar pólizas y qué ocurre si cambias de aseguradora.",
    "sections": [
      {
        "title": "Qué seguros aparecen en una hipoteca",
        "paragraphs": [
          "Al contratar una hipoteca es habitual que el banco te ofrezca un seguro de hogar (o de daños), un seguro de vida o ambos. También pueden sugerirte otros, como un seguro de protección de pagos. No todos son obligatorios ni tienen el mismo papel.",
          "El seguro de daños sobre el inmueble suele exigirse porque la vivienda es la garantía del préstamo y debe estar protegida frente a incendio y otros riesgos. El de vida, en cambio, suele plantearse como condición para una bonificación del tipo."
        ]
      },
      {
        "title": "Puedes elegir tu propia aseguradora",
        "paragraphs": [
          "La normativa permite que aportes una póliza contratada con otra compañía, siempre que ofrezca prestaciones equivalentes a las que exige la entidad. Un banco no debería obligarte a contratar con su aseguradora, aunque sí puede bonificarte si lo haces.",
          "Pide por escrito qué coberturas y capitales mínimos exige. Con esa información puedes pedir presupuestos a varias aseguradoras y comparar con el de la oferta."
        ]
      },
      {
        "title": "Cómo comparar",
        "paragraphs": [
          "Compara tres cosas: las coberturas, el capital asegurado y la prima. En vida, el capital debe cubrir al menos lo que debes, y suele decrecer con la deuda. En hogar, fíjate en la diferencia entre continente (el edificio) y contenido (tus bienes).",
          "Una prima muy baja puede esconder exclusiones importantes. Lee las condiciones particulares, no solo el resumen comercial."
        ]
      },
      {
        "title": "Prima anual o prima única",
        "paragraphs": [
          "Algunas entidades ofrecen pagar el seguro de vida en una prima única al inicio, a veces financiada con el préstamo. Esto aumenta el importe que debes y los intereses que pagas por él.",
          "Si cancelas el préstamo o cambias de póliza, tienes derecho a que se te devuelva la parte de la prima no consumida. Solicítalo por escrito."
        ]
      },
      {
        "title": "Revísalos cada año",
        "paragraphs": [
          "Las primas se revisan y las coberturas cambian. Compara cada año o cada dos, porque la competencia entre aseguradoras puede ahorrarte dinero. Si tu hipoteca está bonificada, comprueba antes que la nueva póliza sigue cumpliendo las condiciones.",
          "Un broker puede ayudarte a valorar si te conviene mantener los seguros del banco o llevar los tuyos sin perder bonificación."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: seguros hipotecarios",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Seguros_hipotecarios.html"
      },
      {
        "label": "Banco de España: productos vinculados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Productos_vincu_68ea24e53ab1d51.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "proceso-firma-hipoteca-notaria",
    "title": "Cómo es la firma de la hipoteca en la notaría, paso a paso",
    "short": "Firma en notaría",
    "description": "Qué ocurre desde la oferta vinculante hasta la inscripción: documentación previa, acta notarial, firma, copia de la escritura y registro.",
    "sections": [
      {
        "title": "Antes de ir a la notaría",
        "paragraphs": [
          "Cuando el banco aprueba tu operación, te entrega la oferta vinculante y la ficha de información personalizada. A partir de ahí, comprueba la tasación, la nota simple y los gastos de la compra, y reserva dinero para la parte que te corresponde.",
          "Cuentas con la opción de elegir notario, tanto para la hipoteca como para la compraventa. Pregunta si el mismo notario puede hacer las dos escrituras el mismo día."
        ]
      },
      {
        "title": "La documentación con antelación y el acta previa",
        "paragraphs": [
          "La ley exige que recibas la documentación con al menos diez días naturales de antelación a la firma. Después debes acudir al notario, que comprobará que la has recibido y revisará contigo las cláusulas, y dejará constancia en un acta.",
          "Este paso es gratuito y su finalidad es protegerte. Aprovéchalo para preguntar cualquier duda, sin prisa y sin presión."
        ]
      },
      {
        "title": "El día de la firma",
        "paragraphs": [
          "Se firma primero la compraventa y después la hipoteca, normalmente el mismo día. Recibirás el justificante de pago del vendedor y entregarás el cheque bancario si se paga así. El notario leerá o explicará los puntos principales.",
          "Lleva tu documento de identidad en vigor y, si procede, el de tu cónyuge o pareja. Antes de firmar, comprueba que los datos coinciden con la oferta recibida."
        ]
      },
      {
        "title": "Después de firmar: impuestos y registro",
        "paragraphs": [
          "La escritura se envía al Registro de la Propiedad para su inscripción, que es lo que otorga plena seguridad a tu compra. La gestoría o el banco se suele encargar del trámite, y el banco asume los gastos de la hipoteca.",
          "La liquidación del impuesto de la compra se presenta en el plazo establecido, que suele ser de treinta días hábiles. No lo dejes pasar: los retrasos conllevan recargos."
        ]
      },
      {
        "title": "Qué debes guardar",
        "paragraphs": [
          "Pide una copia de la escritura de compraventa y otra de la de hipoteca, además del cuadro de amortización y de los justificantes de pago de impuestos y gastos. Guárdalos mientras seas propietario.",
          "Con las llaves y los suministros a tu nombre, solo queda planificar la cuota mensual. Domicilia el pago y revisa tus gastos para evitar impagos."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: contratación de la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Contratacion_de_la_hipoteca.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      },
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "cuanto-ahorrar-entrada-hipoteca",
    "title": "Cuánto ahorrar para comprar casa con hipoteca",
    "short": "Cuánto ahorrar",
    "description": "Cómo calcular la entrada y los gastos que debes tener ahorrados, con un ejemplo y consejos para llegar a la cifra sin comprometer tu economía.",
    "sections": [
      {
        "title": "La entrada: lo que no cubre la hipoteca",
        "paragraphs": [
          "Por regla general, los bancos financian hasta un porcentaje del valor de la vivienda, a menudo el 80 % para una vivienda habitual, aunque depende de la entidad y de tu perfil. El resto lo debes aportar tú: es la entrada.",
          "Para una vivienda de 200.000 euros, la entrada de referencia sería de 40.000 euros. Algunas operaciones permiten más financiación y otras menos, por eso conviene confirmarlo con el banco."
        ]
      },
      {
        "title": "Los gastos que se suman",
        "paragraphs": [
          "A la entrada hay que añadir los gastos de la compra: el impuesto que corresponda, la notaría y el registro de la compraventa, la gestoría y la tasación. En conjunto, suelen ser del orden del 8 al 12 % del precio, según la comunidad y el tipo de vivienda.",
          "Sobre 200.000 euros, eso son entre 16.000 y 24.000 euros. Sumados a la entrada, el ahorro necesario ronda los 56.000-64.000 euros. Estas cifras son orientativas, no un presupuesto."
        ]
      },
      {
        "title": "Reserva para después",
        "paragraphs": [
          "No gastes todo en la compra. Necesitas liquidez para la mudanza, el mobiliario, posibles reformas y un fondo de emergencia de varios meses de gastos. Una casa sin dinero para imprevistos es una fuente de estrés.",
          "Una referencia habitual es mantener entre tres y seis meses de gastos fijos en una cuenta accesible. Si trabajas por cuenta propia, conviene tener más."
        ]
      },
      {
        "title": "Cómo llegar a la cifra",
        "paragraphs": [
          "Calcula cuánto puedes ahorrar al mes sin renunciar a lo esencial, fija una fecha objetivo y abre una cuenta separada para ese fin. Reducir gastos hormiga y aportar las pagas extra acelera el proceso.",
          "Si recibes ayuda familiar, documéntala bien: las donaciones deben justificarse y tienen implicaciones fiscales. El banco querrá conocer el origen de los fondos."
        ]
      },
      {
        "title": "Comprueba tu caso",
        "paragraphs": [
          "Introduce tus ahorros en la calculadora para saber qué precio podrías alcanzar y si tu límite está en la cuota o en el dinero disponible. Si falta ahorro, a veces es más eficaz ajustar el precio objetivo que alargar la búsqueda.",
          "Una simulación con un broker te dirá si necesitas ahorrar más antes de empezar o si ya estás en condiciones de buscar vivienda."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "broker-hipotecario-como-funciona",
    "title": "Qué es un broker hipotecario y cómo te ayuda a conseguir hipoteca",
    "short": "El broker hipotecario",
    "description": "Qué hace un intermediario de crédito inmobiliario, qué ventajas tiene frente a ir banco por banco y cómo comprobar que es fiable.",
    "sections": [
      {
        "title": "Qué es un broker hipotecario",
        "paragraphs": [
          "Un broker hipotecario, o intermediario de crédito inmobiliario, es un profesional que estudia tu caso y busca la financiación más adecuada entre distintas entidades. En lugar de que recorras banco por banco, él presenta tu perfil donde mejor encaja y te ayuda con los trámites.",
          "Es una figura regulada: la ley de contratos de crédito inmobiliario establece requisitos de formación, registro y transparencia para quienes se dedican a esta actividad."
        ]
      },
      {
        "title": "Qué puede hacer por ti",
        "paragraphs": [
          "Estudia tu viabilidad, calcula tu capacidad de endeudamiento, te explica las ofertas, negocia condiciones y te acompaña hasta la firma. En casos complicados, como autónomos, contratos recientes o perfiles internacionales, su conocimiento de la política de cada entidad marca la diferencia.",
          "También puede ayudarte a ordenar la documentación y a anticipar problemas antes de que lleguen al banco, lo que ahorra tiempo y evita negativas innecesarias."
        ]
      },
      {
        "title": "Cómo se paga",
        "paragraphs": [
          "Hay brokers que cobran honorarios al cliente, otros que perciben comisiones de las entidades y otros que combinan ambas fórmulas. La normativa exige que te informen de cómo cobran antes de comprometerte, y no pueden cobrarte sin avisarte.",
          "Pregunta desde el primer momento: ¿tiene algún coste para mí? ¿Cuándo se devenga? ¿Trabajáis con varias entidades? Una respuesta clara y por escrito es una buena señal."
        ]
      },
      {
        "title": "Cómo comprobar que es fiable",
        "paragraphs": [
          "Pide su número de inscripción en el registro de intermediarios de crédito inmobiliario y verifícalo en el registro correspondiente. Comprueba también sus datos de contacto, su seguro de responsabilidad civil y si actúa como independiente o vinculado a una entidad.",
          "Desconfía de quien garantiza la aprobación sin estudiar tu caso, pide dinero por adelantado sin explicación o presiona para firmar rápido."
        ]
      },
      {
        "title": "Cómo empezar con una simulación gratuita",
        "paragraphs": [
          "Esta web te permite solicitar una simulación gratuita de viabilidad: un broker certificado estudia tu caso y te llama para decirte si tu hipoteca es viable y en qué condiciones, sin compromiso.",
          "Antes, usa la calculadora para tener una referencia. Cuanto más claros sean tus datos, más útil será la conversación."
        ]
      }
    ],
    "sources": [
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      },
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
    "slug": "historial-credito-cirbe-asnef-hipoteca",
    "title": "CIRBE, ASNEF y tu historial de crédito",
    "short": "Historial de crédito",
    "description": "Qué son la CIRBE y los ficheros de morosidad, cómo consultar tus datos gratis y qué hacer si aparece una deuda o un error.",
    "sections": [
      {
        "title": "Qué miran los bancos de tu historial",
        "paragraphs": [
          "Antes de aprobar una hipoteca, la entidad consulta tu historial de crédito: qué deudas tienes, si las pagas puntualmente y si has tenido impagos. Para ello usa su información interna, el Banco de España y los ficheros de solvencia.",
          "Una mala nota en ese historial es una de las causas más frecuentes de denegación, incluso con buenos ingresos. Por eso conviene revisarlo antes de pedir nada."
        ]
      },
      {
        "title": "La CIRBE del Banco de España",
        "paragraphs": [
          "La Central de Información de Riesgos del Banco de España recoge los préstamos, tarjetas y otros riesgos que tienes con las entidades financieras. Puedes pedir tu informe gratis a través de la web del Banco de España con tu identificación electrónica.",
          "Revisa que no haya deudas que ya hayas pagado, límites de tarjetas que no usas pero que computan, o riesgos que no reconoces. Los límites de crédito concedidos pesan en tu capacidad de endeudamiento aunque no los utilices."
        ]
      },
      {
        "title": "Los ficheros de morosidad",
        "paragraphs": [
          "Los ficheros de solvencia, como Asnef o Badexcug, recogen deudas impagadas que se han comunicado de forma válida. Estar inscrito por una deuda reciente suele bloquear la hipoteca hasta que se regulariza.",
          "Tienes derecho a conocer qué datos tuyos constan, a rectificarlos si son erróneos y a pedir su cancelación cuando pagas. Hazlo por escrito al responsable del fichero."
        ]
      },
      {
        "title": "Cómo limpiar tu perfil",
        "paragraphs": [
          "Si hay una deuda real, lo mejor es pagarla o negociarla y conservar el justificante. Si es errónea, reclama a la entidad que la comunicó y al fichero. Reducir tarjetas y límites innecesarios mejora tu ratio de endeudamiento.",
          "Tarda unas semanas en reflejarse, así que haz estas gestiones con antelación a la solicitud."
        ]
      },
      {
        "title": "Qué hacer si ya has tenido problemas",
        "paragraphs": [
          "No siempre es un final. Algunas entidades valoran la situación actual y el tiempo transcurrido, y el estudio de un broker puede orientar el caso hacia quien lo valore mejor.",
          "Sé transparente en la solicitud: ocultar una deuda se detecta y daña tu credibilidad. Con un plan claro de regularización, tu caso puede ser viable."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      },
      {
        "label": "Banco de España: contratación de la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Contratacion_de_la_hipoteca.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "gastos-mantenimiento-propietario",
    "title": "Cuánto cuesta mantener una vivienda en propiedad cada año",
    "short": "Gastos de ser propietario",
    "description": "IBI, comunidad, seguros, suministros y mantenimiento: los costes recurrentes de tener casa que no incluye la cuota de la hipoteca.",
    "sections": [
      {
        "title": "La hipoteca no es el único pago",
        "paragraphs": [
          "Al calcular lo que puedes permitirte, muchos compradores se centran en la cuota. Pero ser propietario implica una serie de gastos recurrentes que no aparecen en el cuadro de amortización y que deben entrar en tu presupuesto desde el principio.",
          "Ignorarlos es una de las razones por las que una hipoteca aparentemente asumible acaba generando tensión financiera."
        ]
      },
      {
        "title": "Impuestos y comunidad",
        "paragraphs": [
          "El Impuesto sobre Bienes Inmuebles (IBI) se paga cada año a tu ayuntamiento y varía mucho entre municipios. A él se suman las tasas de basuras u otras y, en algunas ciudades, un impuesto de circulación que no depende de la vivienda.",
          "La cuota de comunidad cubre limpieza, ascensor, jardines y administración. Puede ir de unos pocos euros a cientos al mes según los servicios. Pide a la comunidad las últimas actas y comprueba si hay derramas aprobadas o previstas."
        ]
      },
      {
        "title": "Seguros y suministros",
        "paragraphs": [
          "El seguro de hogar es casi imprescindible y suele exigirlo el banco. Añade electricidad, agua, gas, internet y calefacción: sus importes dependen del tamaño y de la eficiencia energética de la casa.",
          "Un certificado energético desfavorable anticipa facturas altas o una reforma pendiente. Mira la letra del certificado al comparar viviendas."
        ]
      },
      {
        "title": "Mantenimiento y reparaciones",
        "paragraphs": [
          "Una referencia orientativa es reservar cada año un porcentaje del valor de la vivienda, en torno al uno por ciento, para mantenimiento y reparaciones, aunque varía con la antigüedad y el estado. Una caldera, una fachada o una humedad pueden costar mucho.",
          "Si compras una vivienda antigua, valora una inspección previa y negocia el precio con lo que detectes."
        ]
      },
      {
        "title": "Cómo incluirlo en tu presupuesto",
        "paragraphs": [
          "Suma cuota, IBI, comunidad, seguros, suministros y mantenimiento, y comprueba que el total no supera lo que puedes pagar con holgura. Mejor que quede margen que ir justo.",
          "La calculadora te ayuda a ver la cuota; lo demás conviene estimarlo con datos reales de la vivienda concreta que te interesa."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      },
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "que-hacer-si-no-puedes-pagar-hipoteca",
    "title": "Qué hacer si no puedes pagar la hipoteca",
    "short": "Si no puedes pagar",
    "description": "Pasos prácticos ante dificultades de pago: hablar con el banco, renegociar plazos, derechos del deudor y dónde pedir ayuda.",
    "sections": [
      {
        "title": "Actúa pronto",
        "paragraphs": [
          "Si prevés que no vas a poder pagar una cuota, lo peor que puedes hacer es esperar. Cuanto antes hables con tu entidad, más opciones tendrás y menos intereses de demora se acumularán.",
          "Reúne tus datos: ingresos actuales, gastos esenciales, deudas y el motivo de la dificultad. Con esa información podrás negociar con criterio."
        ]
      },
      {
        "title": "Opciones que puedes pedir al banco",
        "paragraphs": [
          "Según tu caso, puedes solicitar un periodo de carencia en el que solo pagas intereses, una ampliación del plazo para reducir la cuota, o una reestructuración de la deuda. Cada medida tiene un coste, normalmente más intereses totales.",
          "Pide siempre que la propuesta conste por escrito y que te informen de cómo cambia el coste total. No aceptes nada que no entiendas."
        ]
      },
      {
        "title": "Protecciones para situaciones de vulnerabilidad",
        "paragraphs": [
          "Existen medidas de protección para hogares en situación de especial vulnerabilidad, como los códigos de buenas prácticas bancarias, que pueden incluir reestructuraciones o la dación en pago. Sus requisitos y su vigencia se han modificado en el tiempo.",
          "Consulta su situación actual en el Banco de España o en servicios municipales de vivienda y atención al consumidor. Muchos ayuntamientos y comunidades ofrecen asesoramiento gratuito."
        ]
      },
      {
        "title": "Lo que ocurre si el impago continúa",
        "paragraphs": [
          "El banco no puede reclamar toda la deuda por un impago aislado: la ley exige un nivel de mora determinado y un requerimiento previo. Si se llega a una ejecución, hay un procedimiento judicial con garantías para el deudor.",
          "Las consecuencias de ser inscrito en un fichero de morosos o de perder la vivienda son graves, por lo que conviene buscar asesoramiento jurídico en cuanto aparezcan los primeros problemas."
        ]
      },
      {
        "title": "Dónde pedir ayuda",
        "paragraphs": [
          "Puedes reclamar ante el servicio de atención al cliente del banco, luego ante el Banco de España, y consultar a asociaciones de consumidores o abogados especializados. Algunas personas pueden acceder a asistencia jurídica gratuita.",
          "Y prevenir es mejor: antes de contratar, usa la calculadora para comprobar que tu cuota deja margen, incluso ante una subida de tipos."
        ]
      }
    ],
    "sources": [
      {
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      },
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
    "slug": "cancelar-hipoteca-registro-propiedad",
    "title": "Cómo cancelar una hipoteca y borrarla del Registro",
    "short": "Cancelar la hipoteca",
    "description": "Pasos para cancelar una hipoteca ya pagada: certificado de deuda cero, escritura de cancelación y cancelación registral.",
    "sections": [
      {
        "title": "Pagar la hipoteca no la borra del Registro",
        "paragraphs": [
          "Cuando terminas de pagar el préstamo, el banco ya no te reclama nada, pero la hipoteca sigue inscrita en el Registro de la Propiedad hasta que se cancela formalmente. Si no lo haces, la carga seguirá apareciendo y puede complicar una venta futura.",
          "Por eso conviene tramitar la cancelación registral una vez saldada la deuda."
        ]
      },
      {
        "title": "Paso 1: certificado de deuda cero",
        "paragraphs": [
          "Solicita a tu entidad un certificado de saldo cero, que acredita que el préstamo está totalmente pagado. Puede pedirse en la oficina o por los canales del banco. Es la base de todo el trámite.",
          "Comprueba que los datos de la finca y del préstamo son correctos y que el certificado incluye la fecha de pago final."
        ]
      },
      {
        "title": "Paso 2: escritura de cancelación",
        "paragraphs": [
          "A continuación se formaliza ante notario la escritura de cancelación, en la que la entidad declara extinguida la hipoteca. Normalmente se firma con un apoderado del banco. Llévate una copia.",
          "Los gastos de este trámite suelen correr a cargo de quien lo solicita, es decir, del propietario, salvo pacto distinto. Pregunta a tu banco antes."
        ]
      },
      {
        "title": "Paso 3: inscripción en el Registro",
        "paragraphs": [
          "La escritura se presenta en el Registro de la Propiedad para cancelar la inscripción. Puedes encargarlo a una gestoría o hacerlo tú mismo. Tras la presentación, el Registro emite la inscripción y la carga desaparece de la nota simple.",
          "Pide una nota simple actualizada para comprobar que ya no figura la hipoteca."
        ]
      },
      {
        "title": "Cuándo hacerlo",
        "paragraphs": [
          "No hay prisa legal, pero es aconsejable hacerlo pronto, sobre todo si piensas vender, pedir otro préstamo o heredar. Una carga antigua dificulta cualquier operación.",
          "Si cambias de hipoteca (subrogación o novación), el banco nuevo suele encargarse de la cancelación de la anterior dentro del proceso."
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
        "label": "BOE: Ley 5/2019, reguladora de los contratos de crédito inmobiliario",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "checklist-visita-vivienda-antes-comprar",
    "title": "Checklist para visitar una vivienda antes de comprarla",
    "short": "Checklist de visita",
    "description": "Lista práctica de lo que debes mirar y preguntar al visitar una vivienda: estado, documentos, comunidad, entorno y costes ocultos.",
    "sections": [
      {
        "title": "Antes de la visita",
        "paragraphs": [
          "Pide al vendedor o a la inmobiliaria la nota simple, el último recibo del IBI, el certificado energético y los datos de la comunidad. Con ellos puedes detectar diferencias respecto al anuncio sin gastar tiempo.",
          "Programa la visita con buena luz y, si puedes, repítela a otra hora para ver el ruido, la luz y el tráfico."
        ]
      },
      {
        "title": "El estado de la vivienda",
        "paragraphs": [
          "Observa paredes y techos en busca de humedades, grietas o manchas; abre ventanas y grifos; prueba cisternas y persianas; revisa la instalación eléctrica y los enchufes. Comprueba la presión de agua y el estado de la caldera y los radiadores.",
          "Si algo te preocupa, un técnico puede hacer una inspección. El coste es pequeño frente a una reforma inesperada."
        ]
      },
      {
        "title": "El edificio y la comunidad",
        "paragraphs": [
          "Pregunta por la inspección técnica del edificio, el estado de la fachada, el tejado y el ascensor, y si hay derramas aprobadas o previstas. Solicita un certificado de que el vendedor está al corriente de los pagos a la comunidad.",
          "Las obras pendientes pueden suponer un gasto importante que se repartirá entre los propietarios, incluido tú si compras."
        ]
      },
      {
        "title": "El entorno",
        "paragraphs": [
          "Camina por el barrio: transporte, colegios, comercios, aparcamiento, zonas verdes y ruido nocturno. Conversa con vecinos si puedes. Un buen piso en un mal entorno puede no encajar con tu vida diaria.",
          "Mira también proyectos urbanísticos próximos, que pueden revalorizar la zona o generar obras y molestias."
        ]
      },
      {
        "title": "Los números y las preguntas finales",
        "paragraphs": [
          "Pregunta por qué vende, cuánto tiempo lleva en el mercado, el importe del IBI y la comunidad, y si hay inquilinos u ocupantes. Calcula la cuota con el precio real y el coste total de la operación.",
          "Si te gusta la vivienda, no tengas prisa por firmar. Primero confirma la viabilidad de tu hipoteca y el valor de tasación, y después da el paso."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      },
      {
        "label": "BOE: Código Civil",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "pasos-comprar-vivienda-con-hipoteca",
    "title": "Pasos para comprar una vivienda con hipoteca",
    "short": "Pasos de la compra",
    "description": "La hoja de ruta completa para comprar una casa con hipoteca: presupuesto, estudio, búsqueda, arras, tasación, firma y trámites posteriores.",
    "sections": [
      {
        "title": "1. Calcula tu presupuesto",
        "paragraphs": [
          "Antes de mirar anuncios, calcula cuánto puedes pagar de cuota y cuánto tienes ahorrado para la entrada y los gastos. Así sabrás qué rango de precios es realista y evitarás enamorarte de lo imposible.",
          "Usa la calculadora para ver tu límite de cuota, tu límite de ahorro y qué dato pesa más."
        ]
      },
      {
        "title": "2. Comprueba tu viabilidad",
        "paragraphs": [
          "Revisa tu historial de crédito, reúne la documentación y pide un estudio previo. Una simulación con un profesional te dirá si tu perfil encaja y con qué condiciones, antes de que firmes nada.",
          "Esto te da fuerza de negociación y te ahorra sorpresas con el banco."
        ]
      },
      {
        "title": "3. Busca y negocia",
        "paragraphs": [
          "Visita varias viviendas con un checklist, compara precios de la zona y negocia. Pide siempre la nota simple y los documentos del inmueble. No hay prisa: una compra apresurada suele salir cara.",
          "Cuando encuentres la vivienda, acuerda el precio y las condiciones de la reserva."
        ]
      },
      {
        "title": "4. Arras, tasación y oferta",
        "paragraphs": [
          "Firma el contrato de arras incluyendo la condición de obtención de la hipoteca. El banco encarga la tasación y, si todo es correcto, te entrega la oferta vinculante. Compara con otras entidades antes de aceptar.",
          "Si la tasación sale por debajo del precio, renegocia o ajusta tu aportación."
        ]
      },
      {
        "title": "5. Notaría, impuestos y registro",
        "paragraphs": [
          "Recibes la documentación con diez días de antelación, vas al notario, firmas la compraventa y la hipoteca, pagas el impuesto en plazo y se inscribe todo en el Registro. Después, contrata los suministros y organiza la mudanza.",
          "Con las llaves en la mano, el compromiso es mensual. Mantén un fondo de emergencia y revisa tus gastos para pagar la cuota con tranquilidad."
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
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "hipoteca-mayores-de-45-anos",
    "title": "Hipoteca a partir de los 45 o 50 años: plazos y condiciones",
    "short": "Hipoteca con más edad",
    "description": "Cómo influye la edad en el plazo, el seguro y la aprobación de una hipoteca, y qué estrategias ayudan si empiezas a comprar más tarde.",
    "sections": [
      {
        "title": "Por qué importa la edad",
        "paragraphs": [
          "Los bancos calculan el plazo de la hipoteca de modo que termine antes de una edad límite, que muchas entidades sitúan alrededor de los 70-75 años, aunque depende de cada política. Cuanto más mayor eres al contratar, menos años tienes para devolver el préstamo.",
          "Con un plazo más corto, la cuota mensual sube para el mismo importe, y eso afecta a tu capacidad de endeudamiento."
        ]
      },
      {
        "title": "Un ejemplo con números",
        "paragraphs": [
          "Un préstamo de 150.000 euros al 3 % cuesta unos 711 euros al mes a 25 años, pero unos 832 euros a 20 años y unos 1.036 euros a 15 años. Si el plazo disponible es corto, la cuota crece de forma notable.",
          "Estas cifras son un ejemplo simplificado, pero ilustran por qué la edad condiciona tanto el importe que te prestan."
        ]
      },
      {
        "title": "El seguro de vida",
        "paragraphs": [
          "A mayor edad, el seguro de vida es más caro. Si la hipoteca está bonificada con ese seguro, compara la prima con el ahorro que obtienes: puede que no compense.",
          "Recuerda que puedes aportar un seguro de otra compañía equivalente, que a veces sale más barato."
        ]
      },
      {
        "title": "Estrategias que ayudan",
        "paragraphs": [
          "Aportar una entrada mayor reduce el importe a financiar y, con él, la cuota. Tener ingresos estables, un historial limpio y poca deuda mejora la aprobación. Un avalista o un cotitular más joven pueden ampliar el plazo posible, aunque implican compromisos importantes.",
          "También puedes valorar una vivienda algo más económica o con menos gastos, que se ajuste mejor al plazo disponible."
        ]
      },
      {
        "title": "Comprueba tu caso",
        "paragraphs": [
          "Cada entidad aplica criterios distintos de edad y plazo, y un broker sabe cuáles son más flexibles. Una simulación te dirá qué plazo y qué importe son viables para tu perfil.",
          "Antes de comprometerte, ajusta la calculadora al plazo realista y comprueba que la cuota resultante cabe con holgura en tu presupuesto."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: plazo de amortización",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Plazo_de_amortizacion.html"
      },
      {
        "label": "Banco de España: cuota hipotecaria",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Cuota_hipotecaria.html"
      },
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      }
    ]
  },
  {
    "fecha": "2026-10-11",
    "slug": "cuota-hipoteca-ejemplos-importe-plazo",
    "title": "Cuánto se paga al mes de hipoteca: ejemplos por importe y plazo",
    "short": "Ejemplos de cuota",
    "description": "Tabla de ejemplos de cuota mensual e intereses totales para hipotecas de 100.000 a 250.000 euros a 20, 25 y 30 años.",
    "sections": [
      {
        "title": "Cómo se calcula la cuota",
        "paragraphs": [
          "La cuota mensual de una hipoteca de tipo fijo depende de tres datos: el capital prestado, el tipo de interés y el plazo. Se calcula con el sistema de amortización francés, en el que la cuota es constante y al principio paga más intereses que capital.",
          "Los ejemplos de esta guía usan un tipo fijo del 3 % y no incluyen seguros, comisiones ni gastos. Son cifras de referencia para hacerte una idea, no una oferta."
        ]
      },
      {
        "title": "Ejemplos a 25 años",
        "paragraphs": [
          "Con un préstamo de 100.000 euros a 25 años y un 3 %, la cuota es de unos 474 euros y los intereses totales rondan los 42.300. Con 150.000 euros, la cuota sube a unos 711 euros y los intereses a unos 63.400.",
          "Con 200.000 euros, la cuota es de unos 948 euros con unos 84.500 de intereses; y con 250.000 euros, unos 1.186 euros al mes y unos 105.700 en intereses."
        ]
      },
      {
        "title": "Qué pasa si cambias el plazo",
        "paragraphs": [
          "Alargar el plazo reduce la cuota pero encarece el total. En un préstamo de 200.000 euros al 3 %, la cuota a 20 años es de unos 1.109 euros y los intereses suman unos 66.200; a 25 años son 948 euros y 84.500; a 30 años, 843 euros y 103.600.",
          "Pasar de 20 a 30 años ahorra unos 266 euros al mes, pero cuesta unos 37.000 euros más en intereses. La decisión depende de tu margen mensual y de tus planes."
        ]
      },
      {
        "title": "Qué pasa si cambia el tipo",
        "paragraphs": [
          "El tipo tiene un efecto parecido. En un préstamo de 150.000 euros a 25 años, la cuota es de unos 673 euros con un 2,5 %, de unos 711 con un 3 % y de unos 751 con un 3,5 %. Medio punto supone unos 40 euros más cada mes.",
          "En una hipoteca variable, ese cambio puede ocurrir en una revisión. Conviene probar un escenario con más tipo para ver si tu presupuesto lo aguanta."
        ]
      },
      {
        "title": "Cómo usarlo con tus datos",
        "paragraphs": [
          "Estas tablas son solo una guía. Para saber tu cuota real necesitas tu importe, tu plazo y el tipo de una oferta concreta, y después añadir seguros y gastos.",
          "Introduce tus datos en la calculadora para ver tu resultado personalizado, y si quieres saber qué banco puede darte la mejor oferta, solicita la simulación gratuita con un broker."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: cuota hipotecaria",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Cuota_hipotecaria.html"
      },
      {
        "label": "Banco de España: plazo de amortización",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Plazo_de_amortizacion.html"
      },
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      }
    ]
  },
  {
    "fecha": "2026-11-11",
    "slug": "hipoteca-80-90-100-financiacion",
    "title": "Hipoteca al 80, 90 o 100 %: cuánto financia el banco y qué cambia",
    "short": "Porcentaje de financiación",
    "description": "Qué significa que un banco financie el 80, el 90 o el 100 % de la vivienda, cómo cambian la entrada, la cuota y los intereses, y por qué los gastos de compra hay que pagarlos igualmente.",
    "sections": [
      {
        "title": "Qué es el porcentaje de financiación",
        "paragraphs": [
          "El porcentaje de financiación es la parte del valor de la vivienda que te presta el banco. Si compras un piso de 200.000 euros y te conceden 160.000, la financiación es del 80 % y la diferencia, 40.000 euros, es la entrada que aportas con tus ahorros.",
          "Para calcularlo, la entidad suele tomar el menor de dos valores: el precio de compraventa o el valor de tasación. Si la tasación sale por debajo del precio, el préstamo máximo baja con ella y la parte que falta tienes que cubrirla tú."
        ]
      },
      {
        "title": "Por qué el 80 % es la referencia habitual",
        "paragraphs": [
          "No existe una cifra única que obligue a todos los bancos, pero lo más habitual es que financien como máximo alrededor del 80 % para una vivienda habitual, y menos para una segunda vivienda o para una inversión. Es una política de riesgo: cuanto más pequeña es la entrada, menos margen tiene la entidad si el valor de la vivienda baja y la hipoteca llega a impagarse.",
          "Por eso, aunque tengas ingresos suficientes para pagar la cuota, una entrada baja puede dejarte fuera de algunas ofertas o encarecer las condiciones. Una financiación más alta puede venir con un tipo más caro, con más productos vinculados o con exigencias de garantías adicionales."
        ]
      },
      {
        "title": "Cómo cambian la cuota y los intereses",
        "paragraphs": [
          "Cada punto de financiación que añades aumenta el capital prestado y, con él, la cuota y los intereses totales. La tabla del final de esta guía lo cuantifica para una vivienda de 200.000 euros con las mismas condiciones en todos los casos, para que veas solo el efecto del porcentaje.",
          "Fíjate también en el ingreso mensual neto que haría falta para que esa cuota no supere el 35 % de los ingresos, un umbral de esfuerzo que se usa como referencia habitual. Financiar más no solo cuesta más: exige ingresos más altos para que el banco lo vea viable."
        ]
      },
      {
        "title": "Aunque financies el 100 %, los gastos hay que pagarlos",
        "paragraphs": [
          "Un error frecuente es pensar que con una financiación del 100 % no necesitas ahorros. La hipoteca cubre, como máximo, el valor de la vivienda; los impuestos de la compra, la notaría, el registro y la gestoría son aparte y se pagan al comprar. En la tabla verás cuánto ahorro mínimo necesitas en cada caso con los gastos de ejemplo de una vivienda de segunda mano.",
          "Esos gastos varían según la comunidad autónoma y el tipo de vivienda. Puedes calcularlos con tu precio en la calculadora de impuestos y gastos de la compra."
        ]
      },
      {
        "title": "Cómo se consiguen porcentajes más altos",
        "paragraphs": [
          "Algunas entidades financian más del 80 % si aportas garantías adicionales, como un avalista o una segunda propiedad en garantía, o en viviendas de su propia cartera de inmuebles. También existen líneas públicas de aval para jóvenes que permiten acceder a financiaciones altas con menos entrada; sus requisitos y plazos cambian, así que conviene consultarlos en las fuentes oficiales antes de contar con ellos.",
          "Si tu entrada es limitada, un broker hipotecario puede comparar qué entidades financian el porcentaje que necesitas y con qué condiciones, sin coste para ti."
        ]
      },
      {
        "title": "Cómo decidir tu porcentaje",
        "paragraphs": [
          "Aportar más entrada reduce la cuota y los intereses, pero no conviene vaciar tus ahorros: después de comprar necesitas un colchón para imprevistos, reformas y los gastos de mantenimiento. Entrar con poca entrada te deja con una cuota más alta y menos margen si suben los tipos o bajan tus ingresos.",
          "Una forma práctica de decidir es probar varias combinaciones: calcula la cuota con cada porcentaje, comprueba que te deja un margen cómodo sobre tus ingresos y decide cuánto ahorro quieres conservar. Tu situación concreta y la valoración del banco son las que mandan."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      }
    ]
  },
  {
    "fecha": "2026-11-11",
    "slug": "comprar-o-alquilar-con-numeros",
    "title": "Comprar o alquilar: cómo compararlo con números",
    "short": "Comprar o alquilar",
    "description": "Cómo comparar comprar una vivienda con hipoteca frente a alquilar teniendo en cuenta gastos de compra, intereses, mantenimiento, evolución del precio y el coste de oportunidad de la entrada.",
    "sections": [
      {
        "title": "Comparar la cuota con el alquiler no basta",
        "paragraphs": [
          "Es habitual comparar lo que cuesta la cuota de una hipoteca con lo que cuesta un alquiler parecido. Es un buen primer vistazo, pero deja fuera casi todo lo importante: la cuota incluye capital que no pierdes, pero comprar también implica impuestos y gastos iniciales, mantenimiento, y dinero inmovilizado en la entrada que de otro modo podrías tener ahorrado o invertido.",
          "Para comparar de verdad hay que mirar un periodo concreto, por ejemplo los años que piensas vivir allí, y contar todo lo que sale y todo lo que recuperas."
        ]
      },
      {
        "title": "Qué cuesta comprar",
        "paragraphs": [
          "Al comprar sale dinero por cuatro vías: la entrada y los gastos de la compra (impuestos, notaría, registro, gestoría), las cuotas de la hipoteca, los gastos de propietario (IBI, comunidad, seguro y mantenimiento) y los gastos de una futura venta. A cambio, al final tienes una vivienda cuyo valor puede haber subido o bajado, y de ese valor se descuenta la deuda que quede por pagar.",
          "Por eso el coste neto de comprar es todo el dinero que has puesto menos lo que recuperas al vender. Si la vivienda se revaloriza, el coste neto baja; si pierde valor, sube."
        ]
      },
      {
        "title": "Qué cuesta alquilar",
        "paragraphs": [
          "Alquilar cuesta los alquileres que pagas, que suelen subir cada año, pero te deja libre el dinero de la entrada y de los gastos de compra. Ese dinero, si lo mantienes ahorrado o invertido, genera una rentabilidad que reduce el coste real del alquiler.",
          "A cambio, no acumulas patrimonio en una vivienda, y a la vez no asumes los gastos de propietario ni el riesgo de que el precio baje."
        ]
      },
      {
        "title": "Las hipótesis del ejemplo",
        "paragraphs": [
          "La tabla del final de esta guía compara los dos caminos con un ejemplo concreto: una vivienda de segunda mano de 200.000 euros en Madrid, con una entrada del 20 %, una hipoteca al 3 % a 25 años, un alquiler equivalente de 850 euros al mes con una subida anual del 2 %, unos gastos de propietario del 1 % anual del precio, una rentabilidad neta del 2 % sobre el dinero que no inviertes en la vivienda y unos gastos de venta del 3 %.",
          "Son hipótesis para ilustrar el método, no una previsión. Cambia cualquiera de ellas y el resultado se mueve: eso es precisamente lo que enseña el ejemplo."
        ]
      },
      {
        "title": "Lo que enseña la tabla",
        "paragraphs": [
          "El resultado depende sobre todo de dos cosas: cuántos años te vas a quedar y qué hace el precio de la vivienda. En plazos cortos, los gastos de comprar y de vender pesan mucho y alquilar suele salir más barato. Con el paso de los años, esos costes se diluyen y, si el precio se mantiene o sube, comprar tiende a salir mejor. Si los precios bajan, el punto de equilibrio se aleja mucho.",
          "Esto no significa que una opción sea mejor en general: significa que la decisión depende de tu horizonte y de la seguridad con la que puedas mantenerlo."
        ]
      },
      {
        "title": "Lo que la tabla no mide",
        "paragraphs": [
          "No incluye ayudas ni deducciones fiscales que puedan existir en tu caso, ni el efecto de invertir cada mes la diferencia entre la cuota y el alquiler, ni una hipoteca variable que suba. Tampoco mide lo que no se puede poner en euros: la estabilidad de no depender de un contrato de alquiler, la libertad de mudarte con facilidad o la posibilidad de reformar a tu gusto.",
          "Usa la tabla como punto de partida y reemplaza las hipótesis por las tuyas. Si compras, la calculadora de presupuesto te dice qué precio puedes permitirte y las herramientas te ayudan a calcular impuestos, cuota y cuadro de amortización."
        ]
      }
    ],
    "sources": [
      {
        "label": "Banco de España: guía de acceso al préstamo hipotecario",
        "url": "https://www.bde.es/wbe/es/publicaciones/miscelanea/guia-de-acceso-al-prestamo-hipotecario.html"
      },
      {
        "label": "Banco de España: gastos asociados a la hipoteca",
        "url": "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/primerospasoscon/Gastos_asociados_a_la_hipoteca.html"
      }
    ]
  },
] as const;
