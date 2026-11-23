import { p, s, tabla, ul, ol, faq, F_LPH, F_CIVIL, F_CATASTRO_LEY, F_MERCADO, F_TASACION, F_LCCI, euros } from "./base";
import { cuotaMensual } from "../herramientas";
import type { Ampliaciones } from "./profundizacion-tipos";

const cuota = (capital: number, tin: number, anos: number) => cuotaMensual(capital, tin, anos * 12);

/** Tercer lote: vivienda, tasación, arras y ayuda familiar. */
export const AMPLIACIONES_3: Ampliaciones = {
  "comprar-piso-derramas-pendientes": {
    secciones: [
      s("Derrama acordada, derrama pendiente y derrama futura",
        p("Una derrama es una cuota extraordinaria que la comunidad reparte entre los propietarios para financiar una obra o un gasto que no cubre el presupuesto ordinario. Antes de comprar, conviene separar tres situaciones: las derramas ya pagadas, las acordadas y aún pendientes de pago, y las que se prevén aunque no se hayan votado. Cada una afecta de forma distinta a tu bolsillo."),
        tabla("Qué mirar en cada situación", ["Situación", "Dónde comprobarlo", "Cómo afecta a la compra"],
          [["Derrama ya pagada por el vendedor", "Certificado de deudas y recibos", "No debería afectarte; confirma que no queda saldo"],
           ["Derrama acordada con cuotas pendientes", "Actas de la junta y certificado de la comunidad", "Debe pactarse en el contrato quién paga cada cuota según su fecha de vencimiento"],
           ["Obra prevista pero no votada", "Actas anteriores, ITE o informes técnicos", "No existe aún deuda, pero puede aparecer tras la compra"]],
          "El reparto entre comprador y vendedor depende de lo pactado y de la normativa aplicable; no des por hecho una regla general sin consultarlo con el notario."),
        p("La Ley de Propiedad Horizontal establece que el adquirente responde con el propio inmueble de las cantidades adeudadas a la comunidad por la parte vencida de la anualidad en la que compra y los tres años naturales anteriores. Por eso, una derrama impagada puede acabar afectando a quien compra aunque no la haya generado.")),
      s("Documentos que conviene pedir antes de entregar dinero",
        ol("Certificado de estado de deudas con la comunidad, firmado por el secretario con el visto bueno del presidente.", "Las actas de las últimas juntas, para ver acuerdos de obras, derramas y reclamaciones pendientes.", "Presupuesto y estado de cuentas de la comunidad, con su fondo de reserva.", "Informe de inspección técnica del edificio (ITE o IEE) si existe: puede anticipar obras. La guía de [ITE e IEE antes de comprar](/guias/ite-iee-antes-comprar-piso) explica cómo leerlo.", "Recibos de las cuotas ordinarias y extraordinarias de los últimos años.")),
      s("Cómo reflejarlo en el contrato",
        p("Si hay una derrama acordada, puede pactarse que el vendedor pague las cuotas vencidas hasta la firma y el comprador las posteriores, o que se descuente su importe del precio. Lo importante es que quede por escrito, con importes y fechas. Si existe una obra aprobada pero sin ejecutar, la cuantía puede ser incierta: pide una previsión o un presupuesto de la comunidad antes de decidir."),
        p("Si el vendedor se niega a aportar documentación, es una señal que debes valorar. La guía de [deudas de comunidad](/guias/comprar-vivienda-deudas-comunidad) detalla qué hacer cuando aparece una deuda.")),
      s("Cuánto puede suponer en tu presupuesto",
        p("No hay una cifra típica, porque depende del edificio. Para planificar, imagina una obra de fachada de 60.000 euros repartida entre 20 viviendas: 3.000 euros de media por vivienda, repartidos por coeficiente de participación. Si compras sin saberlo, esos 3.000 euros pueden pesar más que la rebaja que negociaste en el precio. Incluir una partida de contingencia en tu presupuesto evita sorpresas; la guía de [gastos de mantenimiento del propietario](/guias/gastos-mantenimiento-propietario) te ayuda a estimarla.")),
    ],
    faq: [
      faq("¿Puedo exigir que el vendedor pague la derrama?", "Depende de lo pactado y de las fechas de vencimiento. Si la derrama ya está acordada, lo habitual es negociar quién paga qué cuotas y reflejarlo en el contrato."),
      faq("¿Quién emite el certificado de deudas?", "El secretario de la comunidad, con el visto bueno del presidente, por petición del propietario que vende. Pídelo antes de la firma, no después."),
    ],
    fuentes: [F_LPH],
  },

  "catastro-registro-no-coinciden": {
    secciones: [
      s("Dos registros con funciones distintas",
        p("El Registro de la Propiedad da publicidad a los derechos sobre un inmueble: quién es el titular y qué cargas tiene. El Catastro es un registro administrativo con fines fiscales y de descripción física: superficie, uso, referencia catastral y valor. Las dos descripciones pueden diferir porque se elaboran con criterios y en momentos distintos, aunque la ley prevé mecanismos de coordinación entre ambos."),
        p("Una discrepancia no siempre es un problema grave, pero sí una señal de que algo no se ha actualizado: una ampliación sin declarar, una reforma, una división o simplemente una medición antigua. Para el comprador, la clave es saber si la diferencia afecta al valor, a la tasación o a la validez de la compra.")),
      s("Qué comparar entre ambos documentos",
        tabla("Datos que conviene cruzar", ["Dato", "Nota simple del Registro", "Certificación catastral"],
          [["Titular", "Propietario inscrito y cargas", "Titular catastral (puede estar desactualizado)"],
           ["Superficie", "Superficie inscrita, a veces antigua", "Superficie construida según el Catastro"],
           ["Identificación", "Finca registral y descripción", "Referencia catastral y croquis"],
           ["Uso y elementos", "Vivienda, anexos, cargas", "Uso, año de construcción, valor catastral"]],
          "Pide ambos documentos recientes. La nota simple no se debe usar con una antigüedad grande."),
        p("La diferencia de metros cuadrados importa por varios motivos: el precio por metro, la tasación del banco, la posible existencia de superficies sin declarar y el impuesto. Si el Catastro muestra más metros que el Registro, quizá haya una ampliación no inscrita; si muestra menos, el valor catastral puede estar infravalorado.")),
      s("Cómo actuar si no coinciden",
        ol("Identifica con exactitud qué difiere: superficie, titular, referencia o descripción.", "Pide explicaciones al vendedor y su documentación: escrituras, planos, licencias de obra, certificados técnicos.", "Consulta con el notario cómo debe reflejarse en la escritura; puede exigirse la referencia catastral y, en su caso, una rectificación previa.", "Valora si hace falta regularizar antes de la firma o pactar una condición suspensiva; la guía de [arras condicionadas](/guias/arras-condicionadas-concesion-hipoteca) muestra cómo proteger la operación.", "Avisa al banco: el tasador y el analista pueden usar una u otra superficie, y una discrepancia puede retrasar o reducir la financiación.")),
      s("Qué fuentes oficiales consultar",
        p("La certificación catastral descriptiva y gráfica puede obtenerse en la sede electrónica del Catastro, y la nota simple, a través del Registro de la Propiedad. El valor de referencia, que sirve de base para algunos impuestos, también se consulta en el Catastro; la guía de [valor de referencia superior al precio](/guias/valor-referencia-superior-precio-itp) explica cómo afecta al ITP.")),
    ],
    faq: [
      faq("¿Puedo comprar si Catastro y Registro no coinciden?", "Es posible, pero conviene aclarar el origen de la diferencia y reflejarla en la escritura. Si afecta a la superficie o a la titularidad, pide asesoramiento notarial o jurídico antes de firmar."),
      faq("¿Qué superficie usa el banco para tasar?", "Depende de la tasadora y de la documentación disponible. Una discrepancia puede llevar a una tasación más baja o a pedir aclaraciones."),
    ],
    fuentes: [F_CATASTRO_LEY],
  },

  "hipoteca-preaprobada-aprobada-diferencias": {
    secciones: [
      s("Una escalera de cinco peldaños, no una respuesta única",
        p("Los bancos no emplean los mismos términos, y «preaprobada» no tiene una definición legal. Lo importante es identificar en qué peldaño estás y qué te comprometen las dos partes en cada uno. Un correo con un importe y unas condiciones puede ser una simulación; un documento firmado y entregado con plazo de vigencia, una oferta vinculante."),
        tabla("Qué significa cada fase", ["Fase", "Qué ha revisado el banco", "Qué te garantiza"],
          [["Simulación o estudio previo", "Datos que tú declaras", "Nada: es una orientación"],
           ["Preaprobación", "Documentación básica de ingresos y deudas", "Una expectativa favorable, sujeta a tasación y verificación"],
           ["Aprobación de riesgos", "Estudio completo y tasación del inmueble", "Que el banco está dispuesto a conceder, con condiciones"],
           ["FEIN y FiAE", "Condiciones personalizadas", "Una oferta con vigencia que debes comparar y leer"],
           ["Firma ante notario", "Cumplimiento de todos los requisitos", "La hipoteca existe y se desembolsa"]],
          "Los nombres internos varían entre entidades; fíjate en qué documento recibes y qué dice."),
        p("Entre la oferta vinculante y la firma, la ley exige que tengas la documentación con diez días naturales de antelación y que visites al notario como tarde el día anterior. Ninguna respuesta previa sustituye ese proceso.")),
      s("Qué sigue pendiente después de una preaprobación",
        ul("**La tasación:** el valor que fije limita la financiación (el banco toma el menor entre precio y tasación, según su política).", "**La verificación de documentos:** nóminas, contrato, vida laboral y declaraciones pueden contrastarse.", "**La situación de la vivienda:** nota simple, cargas, situación urbanística.", "**Los cambios en tu situación:** una nueva deuda o un cambio de trabajo pueden alterar la respuesta."),
        p("Una preaprobación no garantiza que el banco conceda el importe solicitado. Por eso, no pagues arras ni te comprometas con una fecha de firma sin una respuesta condicionada de forma clara. La guía de [arras condicionadas](/guias/arras-condicionadas-concesion-hipoteca) explica qué hacer.")),
      s("Preguntas útiles para saber en qué punto estás",
        ol("¿Qué documentación habéis revisado y cuál falta?", "¿La aprobación depende de la tasación o de alguna condición?", "¿Hasta qué fecha es válida esta respuesta?", "¿Cuándo recibiré la FEIN y la FiAE por escrito?", "¿Qué importe, plazo y tipo figuran, y qué productos vinculados se asocian?")),
    ],
    faq: [
      faq("¿Una preaprobación es vinculante para el banco?", "Normalmente no. Depende del documento: la oferta vinculante tiene el alcance que prevé la ley, pero una preaprobación suele ser una respuesta condicionada."),
      faq("¿Puede cambiar el banco las condiciones después?", "Si cambia tu situación, la tasación o la documentación, puede variar la respuesta. Solicita siempre las condiciones por escrito y comprueba su vigencia."),
    ],
    fuentes: [F_LCCI],
  },

  "tasacion-inferior-precio-compra": {
    secciones: [
      s("El efecto aritmético de una tasación baja",
        p("El banco calcula la financiación sobre el menor valor entre el precio de compra y la tasación, según su política de riesgos. Si la tasación queda por debajo del precio, el préstamo se reduce y tienes que aportar la diferencia, además de la entrada que ya esperabas."),
        tabla("Vivienda de 200.000 euros con financiación máxima del 80 %", ["Tasación", "Préstamo máximo", "Tú aportas", "Diferencia frente a lo previsto"],
          [200000, 190000, 180000, 170000].map(t => [euros(t), euros(t * 0.8), euros(200000 - t * 0.8), t === 200000 ? "—" : "+" + euros(200000 - t * 0.8 - 40000)]),
          "Sin impuestos ni gastos. Algunas entidades pueden aplicar otro porcentaje; esta cifra es solo para ilustrar el mecanismo."),
        p(`Con una tasación de 180.000 euros, el préstamo baja de 160.000 a 144.000 y debes aportar 16.000 euros más. La cuota también cambia: pasa de unos ${euros(cuota(160000, 3, 30), 0)} a unos ${euros(cuota(144000, 3, 30), 0)} al mes con un tipo hipotético del 3 % a 30 años.`)),
      s("Qué puedes hacer cuando ocurre",
        ol("**Negociar el precio** con el vendedor usando la tasación como argumento, aportando el informe y no solo el resultado.", "**Pedir explicaciones a la tasadora:** comprueba superficie, estado y comparables utilizados, por si hay un error.", "**Solicitar otra tasación** a una sociedad homologada: la ley regula la aceptación de una tasación aportada por el cliente, siempre que cumpla los requisitos. Mira la guía de [usar una tasación en varios bancos](/guias/tasacion-hipoteca-varios-bancos).", "**Aportar más ahorro** si el precio sigue siendo razonable para ti, sin comprometer la reserva.", "**Desistir** si el contrato lo permite y la operación deja de ser viable.")),
      s("Cuidado con las arras ya entregadas",
        p("Si ya has firmado arras sin condicionarlas a la financiación y la tasación es baja, tu margen de maniobra puede ser pequeño: renunciar puede implicar perder la señal. Por eso conviene que el contrato diga qué ocurre si el banco concede menos de lo previsto; la guía de [arras condicionadas](/guias/arras-condicionadas-concesion-hipoteca) y la de [hipoteca denegada tras las arras](/guias/hipoteca-denegada-despues-arras) explican las situaciones posibles.")),
      s("Cómo anticiparte",
        ul("Prepara el presupuesto con un colchón para una tasación algo inferior al precio.", "Antes de pagar arras, pregunta al banco cómo trata la diferencia entre precio y tasación.", "Evita ofrecer por encima de lo que razonablemente puede valer, especialmente si no tienes margen de ahorro.")),
    ],
    faq: [
      faq("¿Puedo reclamar la tasación?", "Puedes pedir explicaciones a la tasadora y aportar documentos que demuestren un error. El valor final es una opinión técnica sujeta a normativa; no suele poder imponerse otro valor."),
      faq("¿Tengo que pagar la tasación aunque no firme la hipoteca?", "La tasación suele pagarla quien la solicita, en la práctica el prestatario, aunque finalmente no firmes. Aclara con la entidad cómo funciona antes de encargarla."),
    ],
    fuentes: [F_MERCADO, F_TASACION],
  },

  "arras-condicionadas-concesion-hipoteca": {
    secciones: [
      s("Qué pasa con las arras si no hay condición",
        p("Las arras son una cantidad que se entrega al firmar un contrato de compraventa como señal. El Código Civil dispone que, salvo pacto en contrario, quien las dio puede desistir perdiéndolas, y quien las recibió puede desistir devolviéndolas duplicadas. Si no hay una condición que te proteja, una denegación de la hipoteca puede acabar siendo una pérdida económica para el comprador."),
        p("Por eso muchas personas incorporan una condición suspensiva: el contrato solo se consolida si el banco concede la financiación en unos términos acordados. Es una fórmula frecuente, pero su eficacia depende de cómo esté redactada.")),
      s("Los cinco elementos que debe concretar la cláusula",
        ol("**Importe y condiciones mínimas** de la financiación: capital, plazo y tipo máximo aceptable, no un genérico «si me conceden la hipoteca».", "**Entidades a las que se pedirá:** una o varias, y qué esfuerzo razonable debe hacer el comprador para obtenerla.", "**Plazo para obtener la respuesta** y para comunicarla por escrito al vendedor.", "**Prueba de la denegación:** una carta de la entidad o un documento equivalente, no una declaración verbal.", "**Consecuencia:** devolución íntegra de las arras y, en su caso, de otras cantidades entregadas, sin penalización.")),
      s("Un ejemplo de redacción orientativa",
        p("«La eficacia de este contrato queda condicionada a que, antes del [fecha], al menos una entidad financiera conceda al comprador un préstamo hipotecario de al menos [importe] a un plazo no inferior a [años] y un tipo nominal no superior a [tipo]. Si no se cumple, el comprador lo comunicará por escrito con la documentación de la denegación y el vendedor devolverá las cantidades entregadas en un plazo de [días]»."),
        p("Es un ejemplo que debe revisarse por un profesional con tus datos concretos. No sustituye asesoramiento jurídico ni notarial, pero muestra qué elementos conviene que consten.")),
      s("Qué evitar",
        ul("Condiciones vagas como «salvo que no me concedan la hipoteca», sin definir cantidades ni plazo.", "Plazos tan cortos que el banco no pueda responder realmente.", "Depender de una única entidad si hay otras opciones razonables.", "Entregar dinero adicional sin recibo y sin que conste su naturaleza."),
        p("Antes de firmar, lee la guía de [reserva o arras](/guias/reserva-inmobiliaria-arras-diferencias) para distinguir entre un documento de reserva y un contrato de arras con consecuencias distintas.")),
    ],
    faq: [
      faq("¿Es obligatorio incluir una condición de financiación?", "No. Es una cláusula que se pacta entre las partes. Si el vendedor no la acepta, valora si puedes asumir el riesgo de perder la señal."),
      faq("¿Quién debe probar que el banco ha denegado?", "Normalmente el comprador, con un documento de la entidad. Por eso conviene pactar qué documento sirve como prueba."),
    ],
    fuentes: [F_CIVIL],
  },

  "hipoteca-denegada-despues-arras": {
    secciones: [
      s("Los primeros pasos, por orden",
        ol("**No entres en pánico ni respondas con prisa:** revisa el contrato de arras y los plazos que impone.", "**Pide la denegación por escrito** y, si puedes, el motivo: ingresos, deuda, tasación o documentación.", "**Revisa si hay cláusula de financiación:** si existe, comprueba si se cumple y qué documento exige.", "**Comunica al vendedor** lo ocurrido dentro del plazo que el contrato establezca, por un medio que deje constancia.", "**Valora alternativas:** otras entidades, un segundo titular, más entrada o una vivienda de menor precio.")),
      s("Según tu contrato, tres escenarios distintos",
        tabla("Posibles consecuencias de una denegación", ["Si el contrato…", "Efecto habitual", "Qué hacer"],
          [["Condiciona la compra a la hipoteca y se cumple la condición", "Se resuelve y se devuelven las arras", "Reclamar la devolución con el documento de denegación"],
           ["No incluye condición de financiación", "Desistir puede suponer perder las arras", "Buscar financiación alternativa o negociar con el vendedor"],
           ["Incluye condición ambigua", "Puede haber discusión", "Reunir pruebas y consultar a un profesional antes de decidir"]],
          "Las consecuencias dependen del texto concreto. Esta tabla describe lógicas generales, no una solución para tu caso."),
        p("Si no hay condición, el Código Civil prevé para las arras penitenciales que quien las dio puede desistir perdiéndolas. No todos los contratos de arras tienen ese carácter: el texto manda. Si dudas, consulta antes de dejar pasar los plazos.")),
      s("Cómo mejorar la solicitud en una segunda ronda",
        ul("Pregunta cuál fue la causa principal y corrígela si es posible: una deuda por cancelar, un justificante pendiente o un segundo titular.", "Pide a otra entidad un estudio con la documentación completa y explica el contexto. Una denegación anterior no debería impedir que otra entidad estudie tu caso, aunque algunas pueden pedir información adicional.", "Si el problema es la tasación, vuelve a la guía de [tasación inferior al precio](/guias/tasacion-inferior-precio-compra).", "Si el motivo es el historial crediticio, consulta cómo revisarlo en la guía de [CIRBE y ASNEF](/guias/historial-credito-cirbe-asnef-hipoteca).")),
      s("Negociar con el vendedor",
        p("Un vendedor que ve que la operación puede caerse a veces acepta ampliar el plazo, bajar el precio o devolver parte de la señal, sobre todo si tienes una segunda opción de financiación. Documenta cualquier acuerdo por escrito y no entregues más dinero sin condiciones claras. Para entender cómo se llega a esta situación y evitarla, consulta [qué significa preaprobada o aprobada](/guias/hipoteca-preaprobada-aprobada-diferencias).")),
    ],
    faq: [
      faq("¿Pierdo las arras si no me dan la hipoteca?", "Depende de lo firmado: con una condición de financiación bien redactada, normalmente no; sin ella, puede ocurrir. Lee tu contrato y consulta antes de renunciar."),
      faq("¿Cuánto tiempo tengo para avisar al vendedor?", "El que establezca el contrato. Si no hay plazo concreto, hazlo cuanto antes y por escrito."),
    ],
    fuentes: [F_CIVIL],
  },

  "donacion-prestamo-familiar-entrada": {
    secciones: [
      s("Dos fórmulas con consecuencias muy diferentes",
        p("Cuando la familia ayuda con la entrada, el dinero puede llegar como donación o como préstamo. A simple vista parece un matiz, pero cambia lo que el banco ve en tu estudio, lo que debes devolver, los impuestos y lo que ocurre con la herencia familiar."),
        tabla("Comparación", ["Aspecto", "Donación", "Préstamo familiar"],
          [["Hay que devolverlo", "No", "Sí, según lo pactado"],
           ["Efecto en tu capacidad de pago", "No añade cuota", "Si tiene cuotas, resta capacidad"],
           ["Qué suele pedir el banco", "Justificación del origen y de la transferencia", "Contrato y condiciones de devolución"],
           ["Impuestos", "Impuesto de Sucesiones y Donaciones, de gestión autonómica", "Revisar si procede tributar o presentar documento; consulta la administración tributaria de tu comunidad"],
           ["Efecto en la herencia", "Puede tenerse en cuenta al repartir la herencia", "La deuda existe hasta su devolución"]],
          "Esta tabla es una síntesis informativa. Las reglas fiscales y sucesorias dependen de la comunidad y de cada caso."),
        p("Una tercera fórmula consiste en prestar el dinero sin intereses y sin plazo de devolución. Eso puede generar dudas sobre si es un préstamo o una donación encubierta, tanto para el banco como para la administración tributaria. Por eso conviene documentarla con claridad.")),
      s("Qué documentación pide normalmente el banco",
        ul("Justificación de que el dinero existe y su origen: extracto del donante y transferencia a tu cuenta.", "En una donación, un documento donde conste la voluntad de donar y, a menudo, la presentación del impuesto o su justificación de exención.", "En un préstamo, el contrato con importe, plazo, intereses (si los hay) y cuotas; el banco puede contarlo como deuda.", "No pagues en efectivo grandes cantidades: dificulta acreditar el origen del dinero."),
        p("La normativa de prevención del blanqueo obliga a las entidades a conocer el origen de los fondos, por lo que la documentación clara facilita la operación. Si el dinero se ingresa con poca antelación respecto a la firma, es posible que te pidan explicaciones.")),
      s("Preguntas que conviene resolver en familia",
        ol("¿Es una ayuda que no debe devolverse o un adelanto que se descontará de la herencia?", "¿Qué pasa si el donante necesita el dinero en el futuro o si hay otros hermanos?", "¿Qué ocurre si la pareja del que recibe la ayuda se separa? Una donación hecha solo a uno de los miembros puede tratarse de forma distinta a una hecha a ambos.", "¿Se pondrá por escrito y se presentará el impuesto en el plazo que corresponda?"),
        p("La guía de [aval de los padres](/guias/hipoteca-aval-padres-riesgos) explica por qué un aval es una ayuda distinta que compromete a quien la presta, y la de [mejorar el perfil antes de pedir hipoteca](/guias/mejorar-perfil-antes-hipoteca) te da más ideas para reforzar tu solicitud.")),
    ],
    faq: [
      faq("¿Tengo que declarar una donación de mis padres?", "Normalmente existe una obligación tributaria vinculada a las donaciones, con reglas y plazos autonómicos y posibles bonificaciones. Consulta a tu administración tributaria o a un asesor antes de recibir el dinero."),
      faq("¿El banco puede negarse si la entrada viene de un préstamo?", "Puede valorarlo de otra forma, porque implica una deuda adicional. Algunas entidades exigen que la entrada provenga de ahorros propios o donaciones. Pregunta antes de comprometerte."),
    ],
    fuentes: [F_CIVIL],
  },
};
