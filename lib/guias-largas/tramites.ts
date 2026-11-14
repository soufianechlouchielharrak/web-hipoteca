import { eur, pct } from "@/lib/hipoteca/calculo";
import { EJ_OFERTAS, EJ_OFERTAS_BASE, EJ_VENDER, dif } from "./ejemplos";
import { F_AEAT, F_BDE_GASTOS, F_BDE_GUIA, F_CATASTRO, F_CEE, F_EPBD, F_IDAE, F_LCCI, F_LIRPF, F_LPH, F_NOTARIOS, F_REGISTRADORES, F_RIRPF, F_TRLRHL, F_BDE_CUOTA } from "./fuentes";
import type { GuiaLarga } from "./tipos";

const [oA, oB, oC] = EJ_OFERTAS;
const barata = [oA, oB, oC].reduce((m, o) => (o.r.costeTotal < m.r.costeTotal ? o : m));
const tinMenor = [oA, oB, oC].reduce((m, o) => (o.tin < m.tin ? o : m));
const V = EJ_VENDER;
const difVender = V.liquido - V.necesarioSinPuente;

export const GUIAS_TRAMITES: GuiaLarga[] = [
  {
    fecha: "2026-11-14",
    slug: "documentos-vendedor-antes-de-firmar",
    title: "Documentos que debes pedir al vendedor antes de comprar una vivienda",
    short: "Documentos del vendedor",
    description: "Lista de comprobaciones antes de firmar: nota simple, deudas de comunidad, IBI, certificado energético, cédula, cargas y ocupación, con lo que establece la ley en cada caso.",
    categoria: "tramites",
    icono: "documento",
    resumen: [
      "Una vivienda puede arrastrar problemas que no se ven en la visita: cargas, deudas, falta de papeles u ocupantes. Se detectan **antes** de firmar, con documentos.",
      "Tres cosas pueden acabar siendo tu responsabilidad como comprador: las deudas de la comunidad (año en curso y tres años anteriores), las deudas de IBI pendientes y las cargas inscritas en el Registro.",
      "El vendedor debe aportar el certificado de deudas con la comunidad, que se emite en un máximo de siete días naturales, y el certificado de eficiencia energética en vigor.",
      "Pídelo todo con tiempo y por escrito. Algunos documentos tardan días y no conviene firmar sin ellos.",
    ],
    secciones: [
      {
        title: "Por qué revisar los papeles antes de firmar",
        bloques: [
          { p: "Cuando compras una vivienda, la recibes tal como está: con sus ventajas, pero también con sus deudas y sus problemas legales. Por eso la ley y la práctica notarial incluyen varios mecanismos de protección: la nota simple del Registro, el certificado de deudas de la comunidad, la advertencia del notario sobre el IBI. Pero ninguno sustituye a que tú pidas y leas los documentos." },
          { p: "El mejor momento es **antes de firmar las arras** o, si ya las firmaste, antes de la escritura. Si detectas un problema a tiempo, puedes renegociar el precio, pedir que el vendedor lo resuelva o, si lo has previsto en el contrato de reserva, retirarte. Lee [arras y contrato de reserva](/guias/arras-contrato-reserva-compra) para saber qué cláusulas conviene incluir." },
        ],
      },
      {
        title: "La lista completa, de un vistazo",
        bloques: [
          { fig: "checklist-vendedor" },
        ],
      },
      {
        title: "Propiedad y cargas",
        bloques: [
          { p: "Empieza por comprobar que quien vende es realmente el propietario y que la vivienda está libre de problemas jurídicos." },
          { ul: [
            "**Nota simple del Registro de la Propiedad.** Informa del titular, la descripción de la finca y las cargas inscritas (hipotecas, embargos, servidumbres). Explicamos cómo leerla en [nota simple del Registro](/guias/nota-simple-registro-propiedad). Pídela tú mismo: no te fíes de una copia antigua del vendedor.",
            "**Escritura de propiedad.** Comprueba que los datos coinciden con la nota simple y con el Catastro (superficie, referencia catastral).",
            "**Hipoteca previa.** Si el vendedor tiene una, debe cancelarse en el momento de la venta, normalmente con parte del precio. Pregunta cómo se va a hacer y consulta [cancelar la hipoteca en el Registro](/guias/cancelar-hipoteca-registro-propiedad).",
            "**Consentimiento del cónyuge.** Si la vivienda es la vivienda familiar de un matrimonio, el Código Civil exige el consentimiento de ambos cónyuges para venderla, aunque pertenezca solo a uno. El notario lo comprobará, pero conviene saberlo.",
          ] },
        ],
      },
      {
        title: "Comunidad de propietarios",
        bloques: [
          { p: "La Ley de Propiedad Horizontal protege a la comunidad frente a los cambios de propietario. Según su texto consolidado, el comprador de una vivienda en régimen de propiedad horizontal **responde con el propio inmueble** de las cantidades que los anteriores titulares deban a la comunidad para gastos generales, hasta el límite de lo imputable a la parte vencida de la anualidad en la que se produce la compra y a **los tres años naturales anteriores**." },
          { p: "Para protegerte, el transmitente debe declarar en la escritura que está al corriente de pago o indicar lo que debe, y aportar una **certificación del estado de deudas** coincidente con esa declaración. Sin ella, no puede autorizarse la escritura, salvo que el comprador exonere expresamente al vendedor de aportarla. La comunidad debe emitirla en un máximo de **siete días naturales** desde que se solicita, firmada por quien ejerza de secretario con el visto bueno del presidente." },
          { nota: "No renuncies al certificado por prisa. La exoneración es posible, pero si después aparece una deuda comunitaria dentro de ese plazo, responderá la vivienda que acabas de comprar y tendrás que reclamarlo tú al vendedor.", titulo: "Mejor no exonerar" },
          { ul: [
            "Pide también los **estatutos**, las **actas** de las últimas juntas y el importe de la cuota mensual.",
            "Pregunta por **derramas** aprobadas o previstas (fachada, ascensor, ITE) y quién las paga: la regla general es que quien es propietario cuando se devenga la derrama la asume, pero puede pactarse otra cosa.",
            "Consulta el estado del **fondo de reserva**: una comunidad con poco fondo y obras pendientes suele acabar en derramas.",
          ] },
        ],
      },
      {
        title: "Impuestos: IBI y tasas",
        bloques: [
          { p: "La Ley reguladora de las Haciendas Locales establece que, ante un cambio de titularidad, el inmueble queda **afecto al pago de la totalidad de la cuota del IBI** en régimen de responsabilidad subsidiaria, en los términos de la Ley General Tributaria. Además, los notarios deben solicitar información y advertir expresamente a quienes comparecen sobre las deudas pendientes del IBI asociadas al inmueble." },
          { p: "En la práctica, pide el **último recibo del IBI y el justificante de que está pagado**, y pregunta por tasas municipales como basuras o vado. Si hay una deuda, que quede saldada antes de la firma o descontada del precio." },
        ],
      },
      {
        title: "Estado y legalidad de la vivienda",
        bloques: [
          { ul: [
            "**Certificado de eficiencia energética.** Para vender o alquilar, el propietario debe disponer del certificado en vigor y ponerlo a disposición del comprador. Tiene una validez máxima de diez años (cinco si la calificación es G). Más en [certificado energético, hipotecas verdes y reformas](/guias/certificado-energetico-hipoteca-verde-reforma).",
            "**Cédula de habitabilidad o licencia de primera ocupación.** Según la comunidad, es obligatoria para transmitir la vivienda o para contratar los suministros. Pregunta qué exige la tuya.",
            "**ITE (Inspección Técnica de Edificios).** Obligatoria en edificios de cierta antigüedad, con las condiciones y la periodicidad que fijan las comunidades y los ayuntamientos. Pregunta si el edificio la ha pasado y con qué resultado.",
            "**Superficie real y licencias.** Compara los metros que anuncian con los de la escritura y el Catastro. Una ampliación o una reforma sin licencia o sin inscribir puede generar problemas urbanísticos, y también complicar la tasación y la hipoteca (ver [tasación de la vivienda](/guias/tasacion-vivienda-hipoteca)).",
          ] },
        ],
      },
      {
        title: "Ocupación y suministros",
        bloques: [
          { ul: [
            "**Quién vive en la casa.** Asegúrate de que se entregará libre de ocupantes sin título y de pertenencias, y deja por escrito la fecha de entrega en el contrato.",
            "**Si hay inquilino.** El contrato de alquiler y su situación afectan a lo que compras: pregunta si continúa, cuánto le queda y qué derechos tiene. No des por hecho que la venta lo extingue: consúltalo antes de comprometerte.",
            "**Facturas de luz, agua y gas.** Pide las de los últimos doce meses. Sirven para estimar tus gastos y para detectar consumos anómalos.",
            "**Garantías y manuales** de instalaciones y electrodomésticos incluidos en la venta, y todas las llaves y mandos.",
          ] },
        ],
      },
      {
        title: "Cómo organizar la petición",
        bloques: [
          { ol: [
            "Imprime la lista de arriba y marca lo que se aplica a tu vivienda.",
            "Pide por escrito al vendedor o a la agencia los documentos que dependen de ellos (certificado de deudas, IBI, certificado energético, actas, cédula).",
            "Solicita tú mismo la nota simple y consulta los datos de la finca en la sede del Catastro.",
            "Lleva los documentos a un notario o abogado antes de firmar las arras si tienes dudas.",
            "Incorpora al contrato las condiciones que protejan lo que has descubierto: plazos para cancelar cargas, entrega libre, saldo de deudas.",
          ] },
        ],
      },
    ],
    faq: [
      { p: "¿Quién paga la nota simple?", r: "Quien la solicita. Cualquiera con un interés legítimo puede pedirla y su coste es reducido. Es recomendable que la pida el comprador y no confiar en una copia anterior." },
      { p: "¿Puedo renunciar al certificado de deudas de la comunidad?", r: "La ley permite que el comprador exonere expresamente al vendedor de aportarlo, pero no es recomendable: si hay deudas dentro del límite legal, responde la vivienda que has comprado." },
      { p: "¿Qué pasa si después de comprar aparece una deuda de la comunidad?", r: "Dentro del límite temporal que fija la ley, la vivienda responde de las deudas anteriores. Puedes pagarlas y reclamar después la cantidad al antiguo propietario, pero es mejor evitarlo con el certificado previo." },
      { p: "¿Es obligatoria la cédula de habitabilidad?", r: "Depende de la comunidad autónoma. En algunas es necesaria para vender o para dar de alta los suministros; en otras no es exigible en todos los casos. Pregunta en tu ayuntamiento o a tu notario." },
      { p: "¿Debo pedir todo esto si compro a una agencia o a un promotor?", r: "Sí, adaptado al caso. En obra nueva hay otros documentos (licencia de primera ocupación, seguro decenal, libro del edificio), que explicamos en [hipoteca para obra nueva](/guias/hipoteca-obra-nueva)." },
    ],
    sources: [F_LPH, F_TRLRHL, F_CEE, F_REGISTRADORES, F_CATASTRO, F_NOTARIOS],
  },

  {
    fecha: "2026-11-14",
    slug: "vender-para-comprar-otra-vivienda",
    title: "Vender tu casa para comprar otra: cómo coordinar la venta, la hipoteca y los impuestos",
    short: "Vender para comprar otra casa",
    description: "Tres formas de coordinar la venta de tu vivienda con la compra de otra, cuánto dinero te quedará de verdad, qué costes e impuestos entran y cuándo puede quedar exenta la ganancia.",
    categoria: "tramites",
    icono: "llave",
    resumen: [
      "El problema no es matemático, es de calendario: casi nunca coinciden la venta y la compra. Hay tres formas de resolverlo, cada una con un riesgo distinto.",
      "Lo que te queda al vender es el precio menos la hipoteca pendiente, la comisión de la agencia, la plusvalía municipal, los gastos de cancelar la hipoteca y, en su caso, el IRPF.",
      "Si vendes tu vivienda habitual y reinviertes en otra vivienda habitual en un máximo de dos años, la ganancia puede quedar exenta de IRPF. Los mayores de 65 años están exentos al vender su vivienda habitual.",
      "Antes de firmar las arras de la compra, comprueba que tu venta está encarrilada o que la compra queda condicionada a ella.",
    ],
    secciones: [
      {
        title: "El problema real: el calendario",
        bloques: [
          { p: "Quien vende para comprar se enfrenta a un dilema práctico: necesita el dinero de la venta para pagar la entrada de la nueva vivienda, pero no quiere quedarse sin casa ni pagar dos hipotecas a la vez. Hay tres maneras de resolverlo." },
          { fig: "vender-comprar" },
          { h3: "1. Vender primero y comprar después" },
          { p: "Es la más segura para tus finanzas: sin doble hipoteca y con el dinero de la venta ya en tu cuenta cuando buscas. El inconveniente es el alojamiento: si vendes antes de tener la nueva casa, necesitarás un sitio donde vivir entre medias. Una solución es pactar con quien compra tu vivienda una entrega diferida, de modo que te quedes viviendo en ella unas semanas tras la firma." },
          { h3: "2. Comprar primero y vender después" },
          { p: "Te permite mudarte con calma, pero durante un tiempo pagarás las dos viviendas. Además, el banco que financie la nueva calculará tu endeudamiento incluyendo la hipoteca de la actual mientras no esté cancelada. Algunas entidades tienen en cuenta que la vivienda está en venta, sobre todo si ya has firmado las arras de venta, y algunas ofrecen una financiación temporal («puente») para cubrir el desfase, pero no todas." },
          { h3: "3. Firmar las dos operaciones a la vez" },
          { p: "Lo más ordenado: el dinero de la venta sirve para la compra y no hay doble hipoteca. Requiere coordinar fechas y notarías, y funciona mejor con un contrato de arras que **condicione** una operación a la otra. El riesgo es que, si una se retrasa, la otra también lo hace." },
        ],
      },
      {
        title: "Cuánto dinero te quedará de verdad",
        bloques: [
          { p: `Imagina que vendes por ${eur(V.precioVenta)} una vivienda comprada hace ocho años con una hipoteca de ${eur(V.capitalInicial)} a ${V.anos} años y quieres comprar otra de ${eur(V.precioCompra)} financiando el 80 %. Esta es la cuenta:` },
          { tabla: "vender-comprar-caja" },
          { p: difVender >= 0
            ? `Después de cancelar la hipoteca te quedan ${eur(V.liquido)}, más de los ${eur(V.necesarioSinPuente)} que necesitas como entrada y gastos de la nueva compra. Pero ese margen de ${eur(difVender)} tiene que absorber la comisión de la agencia, la plusvalía, los gastos de cancelación y el posible IRPF: antes de contar con él, réstalos.`
            : `Después de cancelar la hipoteca te quedan ${eur(V.liquido)}, menos de los ${eur(V.necesarioSinPuente)} que necesitas como entrada y gastos de la nueva compra: te faltarían ${eur(-difVender)} antes incluso de contar los costes de la venta. Habría que aportar ahorros o reducir el precio de la nueva vivienda.` },
          { p: `La cuota también cambia: la hipoteca de la vivienda que vendes era de ${eur(V.cuotaVieja, 2)} al mes; la de la nueva, de ${eur(V.prestamoCompra)} al 3 % a 25 años, sería de ${eur(V.cuotaNueva, 2)}. Comprueba que ese salto entra en tu presupuesto con [presupuesto mensual con hipoteca](/guias/presupuesto-mensual-con-hipoteca).` },
          { h3: "Los costes de la venta" },
          { ul: [
            "**Comisión de la agencia,** si la hay: se pacta libremente y suele ser un porcentaje del precio.",
            "**Plusvalía municipal** (Impuesto sobre el Incremento de Valor de los Terrenos de Naturaleza Urbana).",
            "**Cancelación de la hipoteca:** notaría y registro, más la comisión por amortización anticipada que fije tu contrato. Mira [comisión de amortización anticipada](/guias/comision-amortizacion-anticipada-hipoteca).",
            "**Certificado de eficiencia energética** en vigor y, en su caso, el certificado de deudas con la comunidad.",
            "**IRPF**, si la venta genera una ganancia que no queda exenta.",
          ] },
        ],
      },
      {
        title: "La plusvalía municipal",
        bloques: [
          { p: "En una venta, el obligado a pagarla es, por ley, el vendedor. Tras la reforma de 2021, la base se calcula con dos métodos posibles: el **objetivo**, que aplica unos coeficientes al valor catastral del suelo según los años de tenencia, y el **real**, que parte de la ganancia efectiva entre lo que pagaste y lo que recibes. Si la operación no genera una ganancia real, no hay incremento de valor y no se paga. El tipo lo fija cada ayuntamiento, con un máximo del 30 %." },
          { nota: "Los coeficientes y tipos cambian con la normativa y dependen de la ordenanza de tu municipio. Consulta tu ayuntamiento o tu gestoría antes de calcularla: es la partida que más varía de una ciudad a otra.", titulo: "Confirma el dato con tu ayuntamiento" },
        ],
      },
      {
        title: "IRPF: ganancia y exenciones",
        bloques: [
          { p: "Si vendes por más de lo que te costó, la diferencia (ajustada por los gastos de compra y venta) es una **ganancia patrimonial** que se declara en el IRPF. Hay dos exenciones importantes cuando se trata de tu vivienda habitual:" },
          { ul: [
            "**Reinversión en vivienda habitual.** Si reinviertes el importe obtenido en comprar una nueva vivienda habitual, la ganancia puede excluirse de gravamen. La reinversión debe hacerse en un período no superior a dos años desde la fecha de la venta. Si lo reinviertes solo en parte, la exención es proporcional.",
            "**Mayores de 65 años.** No tributa la ganancia obtenida al transmitir la vivienda habitual si el vendedor es mayor de 65 años o está en situación de dependencia severa o gran dependencia, con independencia de lo que haga con el dinero.",
          ] },
          { p: "Un detalle útil: cuando compraste con hipoteca, a efectos de la reinversión el «importe total obtenido» se calcula restando al valor de venta el **principal del préstamo que te quede pendiente de amortizar**. Es decir, solo tienes que reinvertir lo que realmente te queda en mano, no el precio completo." },
          { nota: "Estas reglas tienen requisitos (vivienda habitual, plazos, formas de acreditación) y excepciones. Antes de vender, consulta con un asesor fiscal o con la Agencia Tributaria si tu caso cumple las condiciones. Una venta mal planteada puede costarte un impuesto que habrías evitado.", titulo: "Una consulta que compensa" },
        ],
      },
      {
        title: "Cómo proteger la operación con las arras",
        bloques: [
          { p: "Si compras antes de haber vendido, el riesgo es quedarte con dos compromisos. Hay maneras de reducirlo en el contrato de arras de la compra, que explicamos en [arras y contrato de reserva](/guias/arras-contrato-reserva-compra):" },
          { ul: [
            "Condicionar la compra a que se **formalice la venta** de tu vivienda actual, o a que obtengas la hipoteca.",
            "Pactar un **plazo de firma** realista, que dé margen a que se cierre la venta.",
            "Acordar con quien te compra una **fecha de entrega** compatible con la de tu nueva vivienda.",
          ] },
        ],
      },
      {
        title: "Orden de trabajo recomendado",
        bloques: [
          { ol: [
            "Estima el valor real de tu vivienda y cuánto te quedaría tras cancelar la hipoteca y pagar los costes de la venta.",
            "Calcula con eso cuánto podrías aportar a la nueva compra y qué precio puedes buscar.",
            "Pide a un banco o a un broker un estudio previo que incluya la venta de tu vivienda actual.",
            "Pon la vivienda a la venta con un precio realista y los [documentos](/guias/documentos-vendedor-antes-de-firmar) preparados.",
            "Reserva la nueva vivienda con una cláusula que ligue ambas operaciones.",
            "Coordina las firmas y solicita a tu banco el certificado de deuda para cancelar la hipoteca antigua.",
            "Presenta el IRPF del ejercicio con la venta y, si procede, la reinversión.",
          ] },
        ],
      },
    ],
    faq: [
      { p: "¿Puedo comprar una vivienda sin haber vendido la mía?", r: "Sí, si el banco te concede la financiación estudiando tu endeudamiento con las dos hipotecas o teniendo en cuenta que la actual se cancelará. Algunas entidades aceptan unas arras de venta firmadas como justificante. Es más fácil si aportas mucho ahorro propio." },
      { p: "¿Pago plusvalía municipal si vendo con pérdidas?", r: "Si puedes acreditar que no ha habido un incremento real de valor entre lo que pagaste y lo que recibes, la operación no está sujeta. Debes demostrarlo con las escrituras y justificar los valores." },
      { p: "¿Tengo que pagar IRPF si vendo mi vivienda habitual?", r: "Solo si hay ganancia patrimonial y no se aplica una exención (reinversión en otra vivienda habitual o edad superior a 65 años). Con pérdida o sin ganancia, no hay que pagar." },
      { p: "¿Qué es una hipoteca puente?", r: "Una financiación temporal que algunas entidades conceden para cubrir el periodo entre la compra de la nueva vivienda y la venta de la actual. Suele tener condiciones específicas y no la ofrecen todas, por lo que conviene preguntarlo." },
      { p: "¿Cuánto tarda en venderse una vivienda?", r: "Depende de la zona, el precio y el estado de la casa. Por eso es arriesgado comprar contando con una venta rápida: negocia plazos y condiciones que te protejan." },
    ],
    sources: [F_LIRPF, F_RIRPF, F_TRLRHL, F_AEAT, F_NOTARIOS, F_BDE_GUIA],
  },

  {
    fecha: "2026-11-14",
    slug: "comparar-ofertas-hipoteca-preguntas-al-banco",
    title: "Cómo comparar ofertas de hipoteca: método en cinco pasos y 15 preguntas al banco",
    short: "Comparar ofertas de hipoteca",
    description: "Cómo comparar con rigor las ofertas de varias entidades: qué pedir, qué mirar más allá del tipo, un ejemplo calculado con tres ofertas y las 15 preguntas que conviene hacer.",
    categoria: "tramites",
    icono: "lupa",
    resumen: [
      "Compara con la **misma base**: mismo importe, mismo plazo y la FEIN personalizada de cada entidad.",
      `El tipo más bajo no es la oferta más barata. En el ejemplo, la oferta con el TIN más bajo (${pct(tinMenor.tin, 2)}) cuesta ${eur(tinMenor.r.costeTotal)} en total, y la más barata (${barata.nombre.split("·")[0].trim()}) ${eur(barata.r.costeTotal)}.`,
      "Mira la TAE, el coste total y qué pasa con el tipo si dejas de cumplir las bonificaciones.",
      "Haz las 15 preguntas de esta guía por escrito y guarda las respuestas: te servirán si algo cambia.",
    ],
    secciones: [
      {
        title: "Compara lo mismo con lo mismo",
        bloques: [
          { p: "La primera trampa al comparar hipotecas es comparar cosas distintas: una oferta a 25 años contra otra a 30, o un préstamo de un importe contra otro mayor. Antes de hablar con ninguna entidad, decide el importe y el plazo que vas a pedir y pídelos **iguales** en todas." },
          { p: "Después solicita a cada entidad su **FEIN** (Ficha Europea de Información Normalizada), el documento personalizado donde figuran tipo, TAE, cuota, comisiones, gastos y productos vinculados. Es lo que permite comparar con rigor y es la oferta vinculante de la entidad durante el plazo que ella indique. Cómo leerla: [FEIN y FiAE](/guias/fein-fiae-oferta-vinculante)." },
        ],
      },
      {
        title: "Método en cinco pasos",
        bloques: [
          { ol: [
            "**Fija la base:** importe, plazo y tipo de hipoteca (fija, variable o mixta) que quieres comparar.",
            "**Pide la FEIN a tres entidades** o a un broker que reúna varias. Tres suelen bastar para tener perspectiva sin saturarte.",
            "**Vuelca los datos en una tabla:** TIN, TAE, cuota, comisiones, gastos iniciales y coste anual de los productos que exigen.",
            "**Calcula el coste total** de cada oferta durante todo el plazo, no solo la cuota. La [calculadora de TAE](/herramientas/calculadora-tae-hipoteca) lo hace por ti.",
            "**Valora lo que no es dinero:** flexibilidad para amortizar, claridad del contrato, atención y qué ocurre si tu situación cambia.",
          ] },
        ],
      },
      {
        title: "Un ejemplo con tres ofertas",
        bloques: [
          { p: `Tres ofertas para ${eur(EJ_OFERTAS_BASE.capital)} a ${EJ_OFERTAS_BASE.anos} años. Todas están calculadas con el mismo método; las condiciones son inventadas para ilustrar.` },
          { tabla: "ofertas" },
          { fig: "ofertas-coste" },
          { p: `La oferta B tiene el **tipo más bajo** (${pct(oB.tin, 2)}) y la cuota de préstamo más baja (${eur(oB.r.cuota, 2)}). Pero exige productos por ${eur(oB.costeAnual)} al año: durante ${EJ_OFERTAS_BASE.anos} años suman ${eur(oB.r.otrosCostes)}. Ahorra ${eur(dif(oA.r.intereses, oB.r.intereses))} en intereses frente a la A, pero paga ${eur(oB.r.otrosCostes)} en productos: resulta ${eur(dif(oB.r.costeTotal, oA.r.costeTotal))} más cara en total, y su TAE (${pct(oB.r.tae, 2)}) lo delata.` },
          { p: `La más barata es la C, con un tipo intermedio (${pct(oC.tin, 2)}) y una comisión de apertura y unos gastos iniciales que suman ${eur(oC.r.otrosCostes)}, mucho menos que los productos de la B. Cuesta ${eur(oC.r.costeTotal)} en total, ${eur(dif(oA.r.costeTotal, oC.r.costeTotal))} menos que la A.` },
          { nota: "Si ya ibas a contratar el seguro de hogar y el de vida por tu cuenta, no todo el coste de los productos es «extra»: resta lo que habrías pagado de todos modos. Y calcula la oferta también sin bonificaciones, porque si en un futuro dejas de cumplirlas, el tipo sube.", titulo: "Matiz importante" },
        ],
      },
      {
        title: "Las 15 preguntas que conviene hacer",
        bloques: [
          { p: "Haz las preguntas por escrito (un correo basta) y guarda las respuestas. Si algo cambia después, tendrás constancia." },
          { h3: "Sobre el coste" },
          { ol: [
            "¿Cuál es la TAE de la oferta y con qué hipótesis se ha calculado?",
            "¿Qué productos son obligatorios y cuáles voluntarios, y cuánto cuesta cada uno al año?",
            "¿Qué ocurre con el tipo si dejo de contratar o cancelo un producto bonificado?",
            "¿Hay comisión de apertura, de estudio u otras comisiones?",
            "¿Qué gastos paga la entidad y cuáles tengo que pagar yo? (La tasación, por ejemplo, la paga el prestatario; mira [gastos de la hipoteca](/guias/gastos-comprar-vivienda).)",
          ] },
          { h3: "Sobre la flexibilidad" },
          { ol: [
            "¿Qué comisión se aplica si amortizo parte o todo el préstamo antes de tiempo, y hasta cuándo?",
            "¿Puedo elegir entre reducir cuota o reducir plazo al amortizar?",
            "¿Puedo cambiar de modalidad (de variable a fija, por ejemplo) más adelante, y con qué coste?",
            "¿Qué costes tendría cambiar de banco en el futuro con una subrogación?",
          ], inicio: 6 },
          { h3: "Sobre el riesgo" },
          { ol: [
            "En una hipoteca variable o mixta: ¿qué índice se aplica, con qué diferencial y cada cuánto se revisa?",
            "¿Existe un tipo mínimo o máximo (suelo o techo)?",
            "¿En qué condiciones podría el banco dar por vencido el préstamo? La ley fija un mínimo de impago: el 3 % del capital concedido, que se entiende cumplido con doce cuotas, si ocurre en la primera mitad del plazo, y el 7 % si ocurre en la segunda.",
          ], inicio: 10 },
          { h3: "Sobre el trámite" },
          { ol: [
            "¿Durante cuánto tiempo es válida la oferta que me entregan?",
            "¿Qué documentación falta y cuándo recibiré una decisión?",
            "¿Puedo ver el borrador del contrato con antelación suficiente y quién es mi contacto si surge algún problema?",
          ], inicio: 13 },
        ],
      },
      {
        title: "Lo que la TAE no recoge",
        bloques: [
          { p: "La TAE es la mejor herramienta para comparar el coste, pero no lo dice todo. No refleja cuánto tardas en recibir respuesta, la claridad de los documentos ni la actitud de la entidad si surge un problema. Tampoco puede anticipar tus cambios futuros: un préstamo con comisiones bajas de amortización te da libertad para cambiar de planes." },
          { p: "Puedes complementar este análisis con el [comparador de hipoteca fija, variable o mixta](/herramientas/comparador-tipos-hipoteca), que muestra cómo cambia la cuota si sube el índice, y con la guía de [productos vinculados y bonificaciones](/guias/productos-vinculados-bonificaciones-hipoteca)." },
        ],
      },
    ],
    faq: [
      { p: "¿Qué es mejor para comparar, el TIN o la TAE?", r: "La TAE, porque incluye el tipo y también las comisiones, gastos y productos vinculados que se incorporan a su cálculo. El TIN solo recoge el interés nominal. Pero compara siempre el coste total además de la TAE." },
      { p: "¿Se pueden negociar las condiciones?", r: "Sí. Tener ofertas de otras entidades es tu mejor argumento. Las condiciones que más suelen negociarse son los productos vinculados, el diferencial y las comisiones." },
      { p: "¿Cuántas ofertas conviene comparar?", r: "Con tres ofertas comparables ya tienes una buena perspectiva. Más pueden ser útiles, pero cada una exige tiempo y documentación." },
      { p: "¿Pedir una FEIN me obliga a firmar?", r: "No. La FEIN es la información personalizada de la oferta. Mientras no firmes la escritura, no estás obligado a contratar. Compara con calma y respeta el plazo mínimo previo a la firma que fija la ley." },
      { p: "¿Merece la pena un broker para comparar?", r: "Puede ahorrarte tiempo porque reúne ofertas de varias entidades y conoce sus políticas. Pregunta siempre cómo cobra y qué entidades compara. Lo explicamos en [broker hipotecario: cómo funciona](/guias/broker-hipotecario-como-funciona)." },
    ],
    sources: [F_LCCI, F_BDE_CUOTA, F_BDE_GUIA, F_BDE_GASTOS],
  },

  {
    fecha: "2026-11-14",
    slug: "certificado-energetico-hipoteca-verde-reforma",
    title: "Certificado energético, hipotecas verdes y reformas: lo que debes saber antes de comprar",
    short: "Certificado energético y hipoteca verde",
    description: "Qué es el certificado de eficiencia energética, cómo leer la letra de una vivienda, qué son las hipotecas verdes y cómo plantear una reforma de mejora al comprar.",
    categoria: "despues",
    icono: "hoja",
    resumen: [
      "El certificado de eficiencia energética es obligatorio para vender o alquilar una vivienda. Tiene una validez máxima de **diez años** (cinco si la calificación es G).",
      "La letra, de la **A** (más eficiente) a la **G** (menos), indica cuánta energía necesita la vivienda y cuántas emisiones genera: influye en tu factura y en el valor de la casa.",
      "Algunas entidades ofrecen condiciones preferentes a viviendas eficientes o a reformas de mejora (las llamadas hipotecas verdes). No todas lo hacen, ni en las mismas condiciones.",
      "Si compras con letra baja, calcula antes cuánto cuesta mejorarla y cómo se financiaría.",
    ],
    secciones: [
      {
        title: "Qué es el certificado de eficiencia energética",
        bloques: [
          { p: "El certificado de eficiencia energética (CEE) es un documento oficial, elaborado por un técnico competente, que califica la vivienda según la energía que necesita para mantener unas condiciones de confort (calefacción, refrigeración y agua caliente) y las emisiones de CO₂ que genera. Se rige por el Real Decreto 390/2021 y se registra en el órgano competente de cada comunidad autónoma." },
          { p: "Además de la letra, el certificado incluye datos de la vivienda (superficie, año, instalaciones) y recomendaciones de mejora. Es la fotografía energética de la casa: te dice qué esperar de la factura y en qué podrías invertir para mejorarla." },
        ],
      },
      {
        title: "Cómo leer la letra",
        bloques: [
          { fig: "escala-energetica" },
          { p: "La escala va de la A, la más eficiente, a la G, la menos eficiente. Dos viviendas del mismo tamaño pueden diferenciarse mucho: la que tiene buen aislamiento, ventanas eficientes y una instalación moderna necesita mucha menos energía que otra con paredes sin aislar y calefacción antigua. Esa diferencia se traduce en euros cada mes." },
          { nota: "Pide al vendedor las facturas de luz y gas de los últimos doce meses. Son la mejor comprobación de lo que dice la etiqueta, porque dependen de cómo se usa la casa, pero te dan una idea real de lo que costará.", titulo: "Comprueba la etiqueta con las facturas" },
        ],
      },
      {
        title: "Obligaciones: qué debe hacer el vendedor y qué debes comprobar tú",
        bloques: [
          { ul: [
            "**Para vender o alquilar,** el propietario debe disponer de un certificado en vigor y ponerlo a disposición del comprador. La falta del certificado puede dar lugar a sanciones, que fija cada comunidad.",
            "**Validez.** El certificado tiene una validez máxima de diez años, salvo en la calificación G, en la que es de cinco. La renovación corresponde al propietario, en las condiciones que establezca la comunidad autónoma.",
            "**Qué comprobar:** que está en vigor, que consta su número de registro, que lo firma un técnico competente y que la vivienda descrita es la que compras.",
            "**Cuándo pedirlo:** antes de firmar. Forma parte de la [documentación que debes exigir al vendedor](/guias/documentos-vendedor-antes-de-firmar).",
          ] },
        ],
      },
      {
        title: "Qué significa para tu bolsillo y para el valor de la casa",
        bloques: [
          { p: "La letra influye de dos maneras. A corto plazo, en tus gastos: una vivienda ineficiente gasta más en calefacción y refrigeración. A medio plazo, en su valor: las exigencias de eficiencia de los edificios van aumentando y el mercado empieza a valorar la diferencia. La normativa europea de eficiencia energética de edificios (Directiva (UE) 2024/1275) empuja en esa dirección, y conviene seguir cómo se traspone a la normativa española." },
          { p: "No hay una regla fija que diga cuánto sube o baja el precio por letra: depende de la zona, del tipo de vivienda y del momento. Lo prudente es tratarla como un dato más de la compra, al lado del precio, del estado y de la ubicación, y reservar un margen si necesitará obras." },
        ],
      },
      {
        title: "Hipotecas verdes",
        bloques: [
          { p: "No existe una definición legal única. Se llama «hipoteca verde» a la que algunas entidades ofrecen en condiciones preferentes (por ejemplo, un diferencial menor) cuando la vivienda tiene una calificación energética alta, o cuando el préstamo se destina a financiar mejoras de eficiencia. Los requisitos, la letra mínima y la mejora de las condiciones cambian de un banco a otro." },
          { ul: [
            "Pregunta qué calificación se exige y si se acredita con el certificado vigente.",
            "Compara con una hipoteca normal usando la **TAE y el coste total**, no solo el tipo: una bonificación puede venir con productos vinculados.",
            "Pregunta qué ocurre si la calificación cambia, por ejemplo si el certificado caduca o se renueva con otra letra.",
          ] },
          { p: "Puedes comparar con las herramientas de la web: la [calculadora de TAE](/herramientas/calculadora-tae-hipoteca) y la guía de [productos vinculados y bonificaciones](/guias/productos-vinculados-bonificaciones-hipoteca)." },
        ],
      },
      {
        title: "Reformar para mejorar la letra",
        bloques: [
          { tabla: "mejoras-energeticas" },
          { p: "Las mejoras con más efecto suelen ser las que reducen la demanda de calefacción y refrigeración (aislamiento y ventanas), porque cuanto menos energía necesita la casa, menos tienes que producir. Después vienen los sistemas eficientes, como la aerotermia, y la producción propia, como el autoconsumo solar." },
          { h3: "Cómo se financia una reforma" },
          { ul: [
            "**Incluirla en la hipoteca:** algunas entidades financian la compra y la reforma en una misma operación, con la reforma justificada con presupuesto y, a veces, con una tasación que contemple el valor tras la obra.",
            "**Préstamo específico para reformas:** suele ser más sencillo, pero con tipos habitualmente superiores a los de una hipoteca.",
            "**Ahorros propios:** lo más sencillo y barato si el calendario lo permite.",
            "**Ayudas públicas:** existen en algunas etapas y comunidades para rehabilitación energética, pero cambian con frecuencia y muchas se solicitan **antes** de empezar la obra. Consulta en tu comunidad autónoma, tu ayuntamiento y el IDAE.",
          ] },
        ],
      },
      {
        title: "Antes de comprar una vivienda con letra baja",
        bloques: [
          { ol: [
            "Pide el certificado y las recomendaciones de mejora que incluye.",
            "Pide un presupuesto orientativo de las mejoras que te interesan.",
            "Suma ese coste al precio de compra para saber cuánto cuesta realmente la vivienda.",
            "Comprueba cómo podrías financiarlo y si te interesa una hipoteca verde.",
            "Si comunidad y vecinos deben participar (fachada, cubierta), pregunta qué está previsto y aprobado.",
          ] },
        ],
      },
    ],
    faq: [
      { p: "¿Quién paga el certificado energético?", r: "Lo encarga y lo paga el propietario que vende o alquila. Si te lo piden como comprador, pregunta por qué: la obligación es del vendedor." },
      { p: "¿Cuánto cuesta un certificado de eficiencia energética?", r: "Depende del tamaño de la vivienda, la zona y el técnico. Lo prudente es pedir varios presupuestos y comprobar que el técnico es competente y que el certificado se registrará en la comunidad autónoma." },
      { p: "¿Caduca el certificado?", r: "Sí. Su validez máxima es de diez años, salvo en la calificación G, en la que es de cinco. Si caduca antes de vender, el propietario debe renovarlo." },
      { p: "¿Afecta la letra al precio de la vivienda?", r: "Cada vez más, pero no hay una regla fija. Influye según la zona, el tipo de vivienda y el momento. Es un dato más que debes tener en cuenta al valorar el precio y las obras que pueda necesitar." },
      { p: "¿Una hipoteca verde siempre es más barata?", r: "No necesariamente. Mejora el tipo en algunos casos, pero puede incluir condiciones o productos vinculados. Compara siempre por TAE y coste total antes de decidir." },
    ],
    sources: [F_CEE, F_EPBD, F_IDAE, F_BDE_GUIA],
  },
];
