// Versiones largas de guías que antes eran muy breves (unas 300 palabras). Mismo identificador: sustituyen a la original.
import { eur } from "@/lib/hipoteca/calculo";
import { EJ_EDAD, EJ_PLAZOS } from "./ejemplos";
import { F_BDE_CONTRATACION, F_BDE_CUOTA, F_BDE_GASTOS, F_BDE_GUIA, F_CEE, F_ITPAJD, F_LCCI, F_LH, F_LPH, F_NOTARIOS, F_REGISTRADORES } from "./fuentes";
import type { GuiaLarga } from "./tipos";

const p15 = EJ_PLAZOS.find((p) => p.anos === 15)!;
const p20 = EJ_PLAZOS.find((p) => p.anos === 20)!;
const p25 = EJ_PLAZOS.find((p) => p.anos === 25)!;
const e60 = EJ_EDAD.find((e) => e.edad === 60)!;
const e50 = EJ_EDAD.find((e) => e.edad === 50)!;
const e40 = EJ_EDAD.find((e) => e.edad === 40)!;

export const GUIAS_ANTIGUAS: GuiaLarga[] = [
  {
    fecha: "2026-10-11",
    actualizada: "2026-11-14",
    slug: "cancelar-hipoteca-registro-propiedad",
    title: "Cómo cancelar una hipoteca y borrarla del Registro, paso a paso",
    short: "Cancelar la hipoteca",
    description: "Pagar la última cuota no basta: la hipoteca sigue inscrita hasta que se cancela. Qué documentos necesitas, quién paga qué, cuánto tarda y cómo comprobar que ha desaparecido.",
    categoria: "despues",
    icono: "llave",
    resumen: [
      "Pagar la última cuota extingue tu deuda, pero la hipoteca **sigue inscrita en el Registro de la Propiedad** hasta que se cancela formalmente.",
      "Hacen falta tres cosas: el certificado de saldo cero del banco, una escritura de cancelación ante notario y su inscripción en el Registro.",
      "La primera copia de la escritura de cancelación está exenta de AJD (Actos Jurídicos Documentados). Los gastos de notaría y registro suelen correr a cargo de quien pide la cancelación.",
      "Si vendes la vivienda o cambias de banco, la cancelación se coordina dentro de esa operación. Para comprobar que todo ha salido bien, pide una nota simple.",
    ],
    secciones: [
      {
        title: "Pagar la hipoteca no la borra del Registro",
        bloques: [
          { p: "Cuando terminas de pagar el préstamo, el banco ya no te reclama nada, pero la hipoteca sigue apareciendo como **carga** sobre tu vivienda en el Registro de la Propiedad. Es así porque la hipoteca se constituyó en una escritura pública inscrita, y la Ley Hipotecaria establece que esas inscripciones solo se cancelan por sentencia firme o por otra escritura o documento auténtico en el que preste su consentimiento la persona a cuyo favor se hizo la inscripción, es decir, el banco." },
          { p: "Mientras no se cancele, cualquiera que consulte una [nota simple](/guias/nota-simple-registro-propiedad) verá una hipoteca vigente. Para ti no cambia nada en el día a día, pero puede dar problemas el día que quieras vender, pedir otro préstamo o repartir una herencia." },
          { nota: "Cancelar el asiento no es automático. Si quieres tener la finca limpia de cargas, tienes que pedirlo tú o asegurarte de que se hace dentro de la operación que corresponda (una venta o un cambio de banco).", titulo: "Una confusión muy habitual" },
        ],
      },
      {
        title: "Los cinco pasos de la cancelación",
        bloques: [
          { fig: "pasos-cancelacion" },
        ],
      },
      {
        title: "Paso a paso, con los detalles",
        bloques: [
          { h3: "1. El certificado de saldo cero" },
          { p: "Solicita a tu entidad un certificado de que el préstamo está totalmente pagado. Puedes pedirlo en la oficina o por los canales del banco. Es la base de todo el trámite. Comprueba que los datos de la finca y del préstamo son correctos y que figura la fecha del pago final. Si llevas años con el préstamo cerrado, puede que el banco con el que lo contrataste se haya fusionado o haya cambiado de nombre: la entidad sucesora es la que debe atenderte." },
          { h3: "2. La escritura de cancelación" },
          { p: "Se formaliza ante notario. La entidad declara extinguida la hipoteca y consiente su cancelación, normalmente a través de un apoderado. Pregunta al banco si se encarga él de gestionarla o si debes pedir tú cita en una notaría. Llévate una copia." },
          { h3: "3. La presentación en el Registro" },
          { p: "La escritura se presenta en el Registro de la Propiedad donde esté inscrita la finca. Puedes encargarlo a una gestoría o hacerlo tú mismo. La primera copia de la escritura que documenta la cancelación de una hipoteca está **exenta de AJD**, según el texto refundido del impuesto, de modo que el coste fiscal es nulo." },
          { h3: "4. La inscripción" },
          { p: "El registrador revisa el documento y cancela el asiento. El tiempo depende del Registro: lo habitual son días o pocas semanas." },
          { h3: "5. La comprobación final" },
          { p: "Pide una nota simple actualizada para confirmar que la hipoteca ya no figura entre las cargas. Guarda el certificado, la escritura y la nota: son tu prueba de que la finca está libre." },
        ],
      },
      {
        title: "Quién paga qué",
        bloques: [
          { p: "La cancelación no tiene el mismo reparto de gastos que la firma de la hipoteca, donde la ley atribuye al banco varios de ellos (lo explica [gastos al comprar una vivienda](/guias/gastos-comprar-vivienda)). En la cancelación, los costes de notaría y registro suelen correr a cargo de quien la solicita, es decir, del propietario, salvo pacto distinto. Pregunta a tu banco antes de iniciar el trámite si asume alguno." },
          { ul: [
            "**AJD:** primera copia exenta.",
            "**Notaría y Registro:** aranceles regulados; el importe depende de la cuantía y de la finca. Pide un presupuesto.",
            "**Gestoría:** opcional, pero muy habitual. Si la contratas, compara precios.",
            "**Comisión de amortización anticipada:** solo si pagas todo antes de tiempo, no al terminar el plazo. Mira [comisión de amortización anticipada](/guias/comision-amortizacion-anticipada-hipoteca).",
          ] },
        ],
      },
      {
        title: "Casos especiales",
        bloques: [
          { h3: "Si vendes la vivienda" },
          { p: "La cancelación se hace normalmente **en la propia firma de la compraventa**: el comprador entrega el dinero, una parte se destina a pagar la deuda pendiente al banco y la entidad firma la cancelación. Es el escenario habitual cuando [vendes para comprar otra vivienda](/guias/vender-para-comprar-otra-vivienda)." },
          { h3: "Si cambias de banco" },
          { p: "En una subrogación, el banco nuevo se coloca en el lugar del anterior y suele encargarse de la cancelación o modificación del asiento dentro del proceso. Revisa que figure así en los documentos. Más en [subrogación y novación](/guias/subrogacion-novacion-hipoteca)." },
          { h3: "Si heredas una vivienda con la hipoteca ya pagada" },
          { p: "La cancelación sigue siendo necesaria. Es útil dejarla resuelta para poder disponer de la vivienda sin sorpresas." },
          { h3: "Hipotecas muy antiguas o bancos que ya no existen" },
          { p: "La ley contempla vías de cancelación por el transcurso del tiempo en determinados casos, y el registrador o un abogado pueden orientarte. No intentes resolverlo solo si el banco ha desaparecido o no localizas a nadie que pueda consentir." },
        ],
      },
      {
        title: "Cuándo hacerlo",
        bloques: [
          { p: "No hay una prisa legal, pero conviene hacerlo pronto, sobre todo si piensas vender, pedir otro préstamo o repartir una herencia. Una carga antigua dificulta cualquier operación y, con el paso de los años, localizar los papeles o a la entidad se complica." },
        ],
      },
    ],
    faq: [
      { p: "¿Se cancela sola la hipoteca cuando termino de pagarla?", r: "No. La deuda se extingue, pero la inscripción en el Registro permanece hasta que se cancela con una escritura y su inscripción. Si no lo haces, la hipoteca seguirá figurando como carga." },
      { p: "¿Cuánto cuesta cancelar la hipoteca?", r: "La primera copia de la escritura está exenta de AJD. Quedan los aranceles de notaría y registro y, si la contratas, la gestoría. Los importes dependen de tu caso: pide un presupuesto antes de empezar." },
      { p: "¿Cuánto tarda el trámite?", r: "Entre la solicitud del certificado y la inscripción suelen pasar desde unos días hasta pocas semanas, según la entidad, la notaría y el Registro. Si vendes, se coordina con la firma de la venta." },
      { p: "¿Necesito ir yo al notario?", r: "Normalmente firma el apoderado del banco y tu presencia no es imprescindible en muchos casos, pero pregunta a la notaría y a tu entidad cómo lo tienen organizado." },
      { p: "¿Qué pasa si no la cancelo nunca?", r: "La carga seguirá en el Registro y te lo pedirán al vender o hipotecar de nuevo. Con el tiempo, además, puede ser más difícil localizar a la entidad o al apoderado." },
    ],
    sources: [F_LH, F_ITPAJD, F_LCCI, F_REGISTRADORES, F_NOTARIOS, F_BDE_CONTRATACION],
  },

  {
    fecha: "2026-10-11",
    actualizada: "2026-11-14",
    slug: "checklist-visita-vivienda-antes-comprar",
    title: "Checklist para visitar una vivienda antes de comprarla: qué mirar y qué preguntar",
    short: "Checklist de visita",
    description: "Lista completa para visitar una vivienda: documentos previos, estado interior, edificio, entorno, preguntas al vendedor y señales de alarma, con un modelo para imprimir.",
    categoria: "empezar",
    icono: "lupa",
    resumen: [
      "Una visita bien preparada ahorra dinero: la mayoría de los problemas de una vivienda se detectan **antes** de firmar, con ojos atentos y las preguntas adecuadas.",
      "Pide los documentos antes de ir, visita con luz natural y repite la visita a otra hora para comprobar ruido, luz y tráfico.",
      "Convierte lo que ves en dinero: suma al precio lo que costaría arreglarlo y compara las viviendas con la misma lista.",
      "Si algo te preocupa, un técnico puede inspeccionar la vivienda. Su coste es pequeño frente a una reforma inesperada.",
    ],
    secciones: [
      {
        title: "Antes de la visita",
        bloques: [
          { p: "Con una buena preparación ahorras visitas inútiles. Antes de ir, pide al vendedor o a la inmobiliaria la **nota simple**, el último recibo del **IBI**, el **certificado energético** y los datos de la **comunidad**. Con ellos puedes detectar diferencias con el anuncio sin gastar tiempo. La lista completa está en [documentos que debes pedir al vendedor](/guias/documentos-vendedor-antes-de-firmar)." },
          { p: "Calcula también tu límite de precio ([qué casa me puedo permitir](/guias/que-casa-me-puedo-permitir)): visitar viviendas por encima de tu presupuesto solo genera frustración." },
          { ul: [
            "**Lleva:** una linterna, un metro, el móvil para fotos y vídeos, esta lista y, si puedes, a alguien que te acompañe con ojos frescos.",
            "**Elige el momento:** con luz natural y, si puedes, una segunda visita a otra hora u otro día. Así compruebas el ruido, el tráfico, el sol y los vecinos.",
            "**Usa la misma lista en todas las visitas:** es la única forma de comparar viviendas con criterio una semana después.",
          ] },
        ],
      },
      {
        title: "La lista para imprimir",
        bloques: [
          { fig: "checklist-visita" },
        ],
      },
      {
        title: "El estado de la vivienda",
        bloques: [
          { p: "Recorre cada estancia con calma y fíjate en lo que no se ve en las fotos del anuncio." },
          { ul: [
            "**Humedades y grietas:** busca manchas en techos y esquinas, pintura abombada, olor a cerrado y moho detrás de los muebles. Las grietas finas pueden ser superficiales; las que atraviesan el muro o se abren en diagonal merecen una revisión técnica.",
            "**Ventanas y persianas:** ábrelas y ciérralas todas. Comprueba el aislamiento, los cierres y si entran corrientes de aire o ruido de la calle.",
            "**Agua:** abre grifos, pruébalos juntos, tira de las cisternas y mira los desagües. Revisa la presión y si el agua tarda en salir caliente.",
            "**Electricidad:** mira el cuadro eléctrico (si es antiguo, puede necesitar actualización), y prueba los enchufes con un cargador y los interruptores.",
            "**Calefacción y agua caliente:** pregunta por la caldera, su antigüedad y la última revisión. Mira el estado de los radiadores.",
            "**Suelos, puertas y acabados:** su conservación te dice cuánto mantenimiento ha recibido la vivienda.",
          ] },
          { p: "En viviendas antiguas, la vida útil orientativa de cada elemento te ayuda a anticipar gastos. La tienes en [cuánto cuesta mantener una vivienda](/guias/gastos-mantenimiento-propietario)." },
        ],
      },
      {
        title: "El edificio y la comunidad",
        bloques: [
          { p: "Comprar una vivienda en un edificio es comprar también una parte de las zonas comunes. Un piso impecable en un edificio con problemas es una mala compra." },
          { ul: [
            "Mira la **fachada, el tejado, el portal y el ascensor**. Pregunta por obras recientes y por las previstas.",
            "Pregunta por la **ITE** (Inspección Técnica de Edificios): si el edificio la ha pasado y con qué resultado.",
            "Pide las **actas** de las últimas juntas: ahí aparecen conflictos, derramas aprobadas y obras pendientes.",
            "Solicita el **certificado de deudas** con la comunidad. Por ley, el comprador responde con la vivienda de las deudas del año en curso y de los tres años anteriores; el vendedor debe aportar la certificación, que se emite en un máximo de siete días naturales.",
          ] },
        ],
      },
      {
        title: "El entorno",
        bloques: [
          { p: "Camina por el barrio. Mira el transporte, los colegios, los comercios, el aparcamiento, las zonas verdes y el ruido nocturno. Si puedes, habla con algún vecino: es la mejor fuente sobre cómo se vive realmente. Un buen piso en un mal entorno puede no encajar con tu vida diaria." },
          { p: "Mira también los proyectos urbanísticos próximos: pueden revalorizar la zona o generar obras y molestias durante años. Tu ayuntamiento tiene información pública sobre ellos." },
        ],
      },
      {
        title: "Las preguntas que debes hacer",
        bloques: [
          { ul: [
            "¿Por qué vende y cuánto tiempo lleva en el mercado?",
            "¿Cuál es el importe real del IBI, la comunidad y los suministros?",
            "¿Qué incluye la venta: muebles, electrodomésticos, trastero, garaje?",
            "¿Hay inquilinos u ocupantes? ¿Cuándo quedaría libre?",
            "¿Hay hipoteca u otras cargas? ¿Cómo se cancelarían?",
            "¿Se han hecho reformas? ¿Tienen licencia y facturas?",
            "¿Hay derramas aprobadas o previstas?",
          ] },
        ],
      },
      {
        title: "Señales de alarma",
        bloques: [
          { nota: "Presión para firmar rápido, un precio muy por debajo del mercado sin explicación, reticencia a enseñar documentos, humedades que «se arreglan con una mano de pintura», metros que no coinciden con la escritura o un vendedor que no sabe decirte por qué vende. Ninguna implica por sí sola un problema, pero todas justifican parar y comprobar.", titulo: "Pide más información si ves esto" },
        ],
      },
      {
        title: "De la visita a la decisión",
        bloques: [
          { p: "Cuando una vivienda te interesa, haz tres cosas antes de dar ningún paso." },
          { ol: [
            "**Pon un precio a lo que has visto:** suma al precio de venta el coste de lo que habría que arreglar y compáralo con otras viviendas con la misma lista.",
            "**Comprueba que la cuenta sale:** introduce el precio real en la [calculadora](/#calculadora) y revisa el [presupuesto mensual con hipoteca](/guias/presupuesto-mensual-con-hipoteca) con los gastos reales de la vivienda.",
            "**Confirma la viabilidad de tu hipoteca y el valor de tasación** antes de firmar arras. Lee [arras y contrato de reserva](/guias/arras-contrato-reserva-compra) y los [errores más comunes al pedir una hipoteca](/guias/errores-al-pedir-hipoteca).",
          ] },
        ],
      },
    ],
    faq: [
      { p: "¿Cuántas veces debo visitar una vivienda antes de comprarla?", r: "Al menos dos, a horas distintas: la primera para ver el conjunto y la segunda para comprobar ruido, luz, tráfico y los detalles que se te pasaron. Si te interesa de verdad, una tercera con un técnico o un familiar de confianza." },
      { p: "¿Merece la pena pagar una inspección técnica antes de comprar?", r: "Si la vivienda es antigua o tienes dudas sobre humedades, estructura o instalaciones, sí. El coste es reducido frente a una reforma inesperada y te da argumentos para negociar el precio." },
      { p: "¿Puedo pedir los documentos antes de visitar la vivienda?", r: "Sí, y conviene hacerlo. La nota simple, el recibo del IBI, el certificado energético y los datos de la comunidad son documentos que cualquier vendedor serio puede facilitarte." },
      { p: "¿Qué hago si detecto un problema?", r: "Anótalo, pide un presupuesto de arreglo y úsalo para negociar el precio o para pedir que el vendedor lo solucione antes de la firma. Si el problema es grave, plantéate desistir." },
    ],
    sources: [F_BDE_GUIA, F_BDE_GASTOS, F_LPH, F_CEE, F_REGISTRADORES],
  },

  {
    fecha: "2026-10-11",
    actualizada: "2026-11-15",
    slug: "hipoteca-mayores-de-45-anos",
    title: "Hipoteca a partir de los 45 o 50 años: plazos, cuotas y estrategias",
    short: "Hipoteca con más edad",
    description: "Cómo influye la edad en el plazo, la cuota y la aprobación de una hipoteca, con una tabla calculada por edades y las estrategias que más ayudan si compras más tarde.",
    categoria: "perfil",
    icono: "calendario",
    resumen: [
      "La ley no fija una edad máxima para pedir una hipoteca, pero **cada entidad exige terminar de pagarla antes de una edad límite**, que muchas sitúan alrededor de los 70-75 años.",
      "Cuanta más edad tienes al firmar, menos años de plazo te quedan y más sube la cuota para el mismo importe.",
      `En el ejemplo de esta guía (${eur(150000)} al 3 %), con 40 años la cuota puede ser de ${eur(e40.l75.cuota, 2)} y con 60 años, de ${eur(e60.l75.cuota, 2)}: un ${Math.round((e60.l75.cuota / e40.l75.cuota - 1) * 100)} % más.`,
      "Una entrada mayor, un precio menor y un plazo realista reducen el préstamo necesario. Un cotitular exige estudiar la capacidad de pago de ambos, sin garantizar más plazo.",
    ],
    secciones: [
      {
        title: "Por qué importa la edad",
        bloques: [
          { p: "No hay en España una edad máxima legal para pedir una hipoteca. Lo que existe es la política de riesgo de cada entidad: calculan el plazo de modo que el préstamo termine antes de una **edad límite**, que muchos bancos sitúan alrededor de los 70-75 años, aunque varía de una entidad a otra. Cuanto más mayor eres al contratar, menos años tienes para devolver el préstamo." },
          { p: "Con un plazo más corto, la cuota mensual sube para el mismo importe y eso afecta a tu capacidad de endeudamiento. Por eso la edad condiciona tanto el importe que te prestan, incluso con ingresos buenos." },
          { nota: "Si tu plazo se extiende más allá de tu jubilación, la entidad suele calcular tu capacidad de pago con la pensión que se prevé que cobrarás, no con tu salario actual. Es una de las razones por las que a partir de cierta edad el análisis es más exigente.", titulo: "Y la jubilación" },
        ],
      },
      {
        title: "Un ejemplo con números",
        bloques: [
          { p: `Un préstamo de ${eur(150000)} al 3 % cuesta unos ${eur(p25.cuota)} al mes a 25 años, ${eur(p20.cuota)} a 20 años y ${eur(p15.cuota)} a 15. La diferencia es muy notable.` },
          { tabla: "plazo-por-edad" },
          { p: `Con 40 años y una edad límite de 75, el plazo máximo sería de 30 años y la cuota, de ${eur(e40.l75.cuota, 2)}. Con 50 años, el plazo baja a 25 y la cuota sube a ${eur(e50.l75.cuota, 2)}. Con 60 años, solo quedan 15 años y la cuota es de ${eur(e60.l75.cuota, 2)}, lo que exige unos ingresos netos de al menos ${eur(e60.l75.ingresos)} al mes para no pasar del 35 % de endeudamiento.` },
          { p: "Si tu entidad tiene una edad límite menor, el efecto es todavía mayor. Por eso, antes de enamorarte de una vivienda, conviene preguntar a las entidades cuál es su criterio y simular con el plazo realista, no con el máximo teórico." },
        ],
      },
      {
        title: "El seguro de vida y la edad",
        bloques: [
          { p: "Muchas hipotecas se bonifican si contratas un seguro de vida vinculado al préstamo. A mayor edad, el seguro de vida es más caro y, en algunos casos, exige reconocimiento médico. Antes de aceptar una bonificación, compara lo que ahorras en el tipo con lo que cuesta la prima durante todo el plazo." },
          { p: "Puedes aportar un seguro de otra compañía con coberturas equivalentes, que a veces sale más barato. Lo explicamos en [seguros de la hipoteca](/guias/seguros-hipoteca-vida-hogar) y en [productos vinculados y bonificaciones](/guias/productos-vinculados-bonificaciones-hipoteca). Compara siempre con la [calculadora de TAE](/herramientas/calculadora-tae-hipoteca)." },
        ],
      },
      {
        title: "Estrategias que ayudan",
        bloques: [
          { ul: [
            "**Aportar más entrada.** Reduce el importe a financiar y, con él, la cuota. Mira [financiar el 80, el 90 o el 100 %](/guias/hipoteca-80-90-100-financiacion).",
            "**Una solicitud conjunta.** La entidad estudia las edades, ingresos presentes y previsibles y responsabilidad de ambos. No presupongas que añadir a alguien más joven amplía automáticamente el plazo. Lee [hipoteca en pareja](/guias/hipoteca-en-pareja).",
            "**Vender para comprar.** Si ya tienes una vivienda, el dinero de la venta puede reducir mucho lo que necesitas financiar. Mira [vender para comprar otra vivienda](/guias/vender-para-comprar-otra-vivienda).",
            "**Una vivienda más económica o con menos gastos.** Ajustarla al plazo disponible reduce el riesgo y la cuota.",
            "**Ingresos estables, historial limpio y poca deuda.** Es lo que más pesa cuando el plazo es corto. Revisa [cómo mejorar tu perfil](/guias/mejorar-perfil-antes-hipoteca) y tu [informe de la CIRBE](/guias/historial-credito-cirbe-asnef-hipoteca).",
            "**Un avalista.** Puede reforzar la solicitud, pero asume un riesgo importante. Lee [ayuda de la familia para la entrada](/guias/ayuda-familiar-entrada-hipoteca) antes de plantearlo.",
          ] },
        ],
      },
      {
        title: "Cómo comprobar tu caso",
        bloques: [
          { ol: [
            "Pregunta a dos o tres entidades cuál es su **edad límite** al terminar de pagar.",
            "Calcula el plazo máximo que te correspondería y simula la cuota con la [calculadora](/#calculadora) y el [cuadro de amortización](/herramientas/cuadro-amortizacion-hipoteca).",
            "Comprueba que esa cuota, sumada a tus otras deudas, **no supera con holgura** el 35 % de tus ingresos y que te queda margen real ([presupuesto mensual](/guias/presupuesto-mensual-con-hipoteca)).",
            "Valora con un [broker hipotecario](/guias/broker-hipotecario-como-funciona) qué entidades son más flexibles con la edad: conoce las políticas de cada banco.",
          ] },
        ],
      },
    ],
    faq: [
      { p: "¿Hay una edad máxima para pedir una hipoteca?", r: "No existe un límite legal. Cada entidad fija una edad máxima al terminar de pagar según su política de riesgo, y por eso el plazo posible depende de la edad que tengas al firmar." },
      { p: "¿Pueden darme una hipoteca a 30 años si tengo 55?", r: "Depende de la entidad y del expediente. Si el modelo exige terminar a los 75, el plazo sería de 20 años. En una solicitud conjunta deben estudiarse las edades e ingresos de todos: un cotitular más joven no garantiza más plazo." },
      { p: "¿Cuenta mi pensión como ingreso?", r: "Sí, una pensión es un ingreso estable y fácil de acreditar. Si tu plazo se extiende más allá de la jubilación, las entidades suelen calcular con la pensión prevista." },
      { p: "¿Es obligatorio contratar un seguro de vida?", r: "No es obligatorio por ley, pero puede ser una condición para obtener una bonificación del tipo. Compara su coste con el ahorro que te da y recuerda que puedes aportar uno de otra compañía." },
      { p: "¿Compensa alquilar si ya tengo más de 50 años?", r: "Depende de tus números. Compáralo en [comprar o alquilar con números](/guias/comprar-o-alquilar-con-numeros): un horizonte corto y una cuota elevada pueden inclinar la balanza hacia el alquiler." },
    ],
    sources: [F_BDE_CUOTA, F_BDE_GUIA, F_LCCI],
  },
];
