// Segunda tanda de guías antiguas ampliadas: gastos de propietario y qué hacer si no puedes pagar.
import { eur } from "@/lib/hipoteca/calculo";
import { EJ_MANT, EJ_REESTR } from "./ejemplos";
import { F_BDE_CONTRATACION, F_BDE_DEUDORES, F_BDE_GASTOS, F_BDE_GUIA, F_CEE, F_LCCI, F_LPH, F_RDL_6_2012, F_TRLRHL } from "./fuentes";
import type { GuiaLarga } from "./tipos";

const R = EJ_REESTR;

export const GUIAS_ANTIGUAS_2: GuiaLarga[] = [
  {
    fecha: "2026-10-11",
    actualizada: "2026-11-14",
    slug: "gastos-mantenimiento-propietario",
    title: "Cuánto cuesta mantener una vivienda en propiedad cada año",
    short: "Gastos de ser propietario",
    description: "IBI, comunidad, seguros, suministros y mantenimiento: los costes recurrentes de tener casa que no salen en la hipoteca, con un ejemplo calculado y la vida útil de cada elemento.",
    categoria: "despues",
    icono: "cartera",
    resumen: [
      "La cuota de la hipoteca es solo una parte del coste de tener una vivienda: se suman IBI, comunidad, seguros, suministros y mantenimiento.",
      `En el ejemplo de esta guía, una vivienda de ${eur(EJ_MANT.valor)} supone unos ${eur(EJ_MANT.total)} al año (${eur(EJ_MANT.mensual)} al mes) de gastos recurrentes, sin contar la cuota.`,
      "Como referencia, reserva cada año en torno al 1 % del valor de la vivienda para mantenimiento y reparaciones; más si es antigua.",
      "Pregunta por los importes reales antes de comprar: el IBI, la comunidad y las derramas se pueden conocer.",
    ],
    secciones: [
      {
        title: "La hipoteca no es el único pago",
        bloques: [
          { p: "Al calcular lo que puedes permitirte, muchos compradores se centran en la cuota. Pero ser propietario implica gastos recurrentes que no aparecen en el cuadro de amortización y que deben entrar en tu presupuesto desde el principio. Ignorarlos es una de las razones por las que una hipoteca aparentemente asumible acaba generando tensión financiera." },
          { p: "Esta guía te ayuda a estimarlos. Para ver el conjunto de tu presupuesto mensual, completa la cuenta con [presupuesto mensual con hipoteca](/guias/presupuesto-mensual-con-hipoteca)." },
        ],
      },
      {
        title: "Un ejemplo con números",
        bloques: [
          { tabla: "gastos-propietario" },
          { p: `En el ejemplo, los gastos recurrentes de una vivienda de ${eur(EJ_MANT.valor)} suman ${eur(EJ_MANT.total)} al año, unos ${eur(EJ_MANT.mensual)} al mes. Es una cifra que se suma a la cuota: si tu cuota es de ${eur(720)}, el coste mensual de vivir en tu casa ronda los ${eur(720 + EJ_MANT.mensual)}, no los ${eur(720)} que muestra el cuadro de amortización.` },
          { nota: "Los importes son supuestos para ilustrar. Los reales dependen del municipio, el edificio, el tamaño y la eficiencia de la vivienda. Pídelos antes de comprar.", titulo: "Haz la cuenta con tus cifras" },
        ],
      },
      {
        title: "Impuestos y tasas",
        bloques: [
          { p: "El **Impuesto sobre Bienes Inmuebles (IBI)** se paga cada año al ayuntamiento y varía mucho entre municipios. Se suman las tasas de basuras u otras, según la ciudad. Lo paga el propietario, y algunos ayuntamientos permiten fraccionarlo." },
          { p: "Ten en cuenta también que, ante un cambio de titularidad, la ley hace que el inmueble quede afecto al pago de la cuota del IBI en régimen de responsabilidad subsidiaria. Por eso conviene pedir al vendedor el último recibo y comprobar que no hay deudas pendientes. Lo explicamos en [documentos que debes pedir al vendedor](/guias/documentos-vendedor-antes-de-firmar)." },
        ],
      },
      {
        title: "La comunidad de propietarios",
        bloques: [
          { p: "La cuota de comunidad cubre limpieza, ascensor, jardines, portería y administración. Puede ir de unos pocos euros a cientos al mes según los servicios y las dimensiones del edificio. Además de la cuota ordinaria hay que tener en cuenta las **derramas**: cuotas extraordinarias que aprueba la junta para obras o gastos no cubiertos, como una fachada o un ascensor." },
          { ul: [
            "Pide las **últimas actas** y comprueba si hay derramas aprobadas o previstas. Las obras pendientes pueden suponer un gasto importante que se repartirá entre los propietarios, incluido tú si compras.",
            "Pregunta por el **fondo de reserva**: una comunidad con poco fondo y obras pendientes suele acabar en derramas.",
            "Recuerda que, por ley, el comprador responde con la vivienda de las deudas de la comunidad del año en curso y de los tres años anteriores. Por eso se exige al vendedor el certificado de deudas.",
          ] },
        ],
      },
      {
        title: "Seguros y suministros",
        bloques: [
          { p: "El **seguro de hogar** es casi imprescindible y suele exigirlo el banco si vinculas la hipoteca a él. Cubre daños en el edificio y el contenido, y la responsabilidad civil. Compara coberturas, no solo precio. Más en [seguros de la hipoteca](/guias/seguros-hipoteca-vida-hogar)." },
          { p: "A esto se suman electricidad, agua, gas, internet y calefacción, cuyo importe depende del tamaño y de la eficiencia energética de la casa. Un certificado energético desfavorable anticipa facturas altas o una reforma pendiente. Lee [certificado energético, hipotecas verdes y reformas](/guias/certificado-energetico-hipoteca-verde-reforma) y pide las facturas del último año al vendedor." },
        ],
      },
      {
        title: "Mantenimiento y reparaciones",
        bloques: [
          { p: "Es el gasto que más se subestima, porque no ocurre cada mes: ocurre cada cierto tiempo y de golpe. Una referencia orientativa es reservar cada año en torno al **1 % del valor de la vivienda**, aunque varía con la antigüedad y el estado. En una vivienda antigua, el porcentaje puede ser mayor." },
          { tabla: "vida-util-elementos" },
          { p: "Esta tabla te ayuda a anticipar cuándo llegará cada gasto. Si compras una vivienda antigua, valora una inspección previa y negocia el precio con lo que detectes (ver [checklist para visitar una vivienda](/guias/checklist-visita-vivienda-antes-comprar))." },
        ],
      },
      {
        title: "Cómo incluirlo en tu presupuesto",
        bloques: [
          { ol: [
            "Suma la cuota, el IBI, la comunidad, los seguros, los suministros y una reserva de mantenimiento.",
            "Compara el total con tus ingresos: el banco calcula tu endeudamiento solo con las cuotas de deuda, pero tú debes mirar el coste completo.",
            "Comprueba que, tras todo, te queda un margen para ahorrar y reponer el colchón de emergencia.",
            "Pide a la comunidad y al vendedor los importes reales de la vivienda concreta que te interesa, y repite la cuenta.",
          ] },
        ],
      },
    ],
    faq: [
      { p: "¿Cuánto debo reservar cada año para mantenimiento?", r: "Como referencia, en torno al 1 % del valor de la vivienda al año, aunque varía con la antigüedad y el estado. Si compras una vivienda antigua, es prudente reservar más y pedir una inspección antes de comprar." },
      { p: "¿Quién paga una derrama aprobada antes de la compra?", r: "Depende de lo que se pacte en la compraventa y de cuándo se haya devengado. Pregunta siempre por las derramas aprobadas o previstas y deja por escrito en el contrato quién las asume." },
      { p: "¿El IBI es el mismo en todos los municipios?", r: "No. Lo fija cada ayuntamiento dentro de los márgenes de la ley y varía mucho. Pide al vendedor el último recibo para conocer el importe real." },
      { p: "¿Es obligatorio el seguro de hogar?", r: "No lo es por ley, pero el banco suele exigirlo si vinculas la hipoteca y es muy recomendable para proteger tanto la vivienda como la responsabilidad civil." },
    ],
    sources: [F_LPH, F_TRLRHL, F_BDE_GASTOS, F_BDE_GUIA, F_CEE],
  },

  {
    fecha: "2026-10-11",
    actualizada: "2026-11-14",
    slug: "que-hacer-si-no-puedes-pagar-hipoteca",
    title: "Qué hacer si no puedes pagar la hipoteca: opciones, derechos y plazos",
    short: "Si no puedes pagar",
    description: "Pasos prácticos ante dificultades de pago: hablar con el banco, qué medidas puedes pedir, cuánto cuestan, qué garantías da la ley antes de una reclamación y dónde pedir ayuda.",
    categoria: "despues",
    icono: "escudo",
    resumen: [
      "Lo peor que puedes hacer es esperar: **cuanto antes hables con el banco, más opciones tendrás** y menos intereses de demora se acumularán.",
      "La ley protege al deudor: el banco no puede reclamar toda la deuda por un impago aislado. Exige un impago mínimo (el 3 % del capital en la primera mitad del plazo y el 7 % en la segunda) y un requerimiento previo con plazo de al menos un mes.",
      `Las medidas habituales (ampliar plazo, carencia, reestructuración) alivian la cuota, pero cuestan más intereses: en el ejemplo, ampliar el plazo suma ${eur(R.mas.intereses - R.actual.intereses)}.`,
      "Existen medidas públicas de protección para hogares vulnerables cuya vigencia ha cambiado varias veces: consulta su situación actual en el Banco de España.",
    ],
    secciones: [
      {
        title: "Actúa pronto",
        bloques: [
          { p: "Si prevés que no vas a poder pagar una cuota, lo peor es esperar. El miedo a hablar con el banco es comprensible, pero cuanto antes lo hagas, más opciones tendrás y menos intereses de demora se acumularán. A los bancos también les interesa llegar a un acuerdo: una deuda reestructurada suele salirles mejor que un procedimiento judicial." },
          { p: "Antes de llamar, reúne tus datos: ingresos actuales, gastos esenciales, otras deudas y el motivo de la dificultad (pérdida de empleo, enfermedad, subida del tipo en una variable). Con esa información puedes negociar con criterio." },
        ],
      },
      {
        title: "Qué ocurre cuando dejas de pagar",
        bloques: [
          { fig: "impago-proceso" },
          { p: "La Ley 5/2019 de contratos de crédito inmobiliario establece varias garantías para el deudor cuando el préstamo está garantizado con una hipoteca sobre vivienda y el deudor es una persona física:" },
          { ul: [
            "**Intereses de demora limitados.** El interés de demora es el interés remuneratorio más tres puntos porcentuales, solo se aplica sobre el principal vencido y no pagado, y no admite pacto en contrario.",
            "**Vencimiento anticipado con requisitos.** El banco solo puede reclamar toda la deuda si hay un impago mínimo: el equivalente al 3 % del capital concedido (que se considera cumplido con doce cuotas) si la mora se produce en la primera mitad del plazo, y al 7 % en la segunda mitad.",
            "**Requerimiento previo.** Además, el banco debe haberte requerido el pago, concediéndote un plazo de al menos un mes y advirtiéndote de que, si no lo atiendes, reclamará la deuda completa.",
          ] },
          { nota: "Estas son las reglas generales, no una consulta sobre tu caso. Si ya has recibido un requerimiento o una demanda, acude cuanto antes a un abogado o a un servicio de asesoramiento gratuito: los plazos para actuar son cortos.", titulo: "Si ya hay una reclamación" },
        ],
      },
      {
        title: "Opciones que puedes pedir al banco",
        bloques: [
          { p: "Según tu caso, puedes solicitar una **carencia** (un periodo en el que solo pagas intereses), una **ampliación del plazo** para reducir la cuota o una **reestructuración** de la deuda. Cada medida da un respiro hoy, pero cuesta más intereses en total." },
          { tabla: "reestructurar-opciones" },
          { p: `En el ejemplo, ampliar el plazo de ${R.restantes} a 30 años baja la cuota de ${eur(R.actual.cuota, 2)} a ${eur(R.mas.cuota, 2)}, pero añade ${eur(R.mas.intereses - R.actual.intereses)} de intereses. Una carencia de ${R.carenciaMeses} meses reduce el pago durante ese periodo a ${eur(R.carencia.cuotaCarencia, 2)}, pero la cuota posterior sube a ${eur(R.carencia.cuota, 2)} y los intereses totales aumentan en ${eur(R.carencia.intereses - R.actual.intereses)}.` },
          { ul: [
            "Pide siempre que la propuesta conste **por escrito** y que te informen de cómo cambia el coste total.",
            "No aceptes nada que no entiendas ni firmes bajo presión.",
            "Si la dificultad es temporal, una carencia puede bastar. Si es duradera, una reestructuración más profunda será más honesta.",
          ] },
        ],
      },
      {
        title: "Otras salidas",
        bloques: [
          { ul: [
            "**Cambiar de hipoteca.** Si el problema es el tipo, una [subrogación](/guias/subrogacion-novacion-hipoteca) o una novación pueden bajar la cuota. Comprueba con la [calculadora de cambio de hipoteca](/herramientas/cambiar-hipoteca-compensa) si compensa.",
            "**Amortizar parte de la deuda** con ahorros o con la venta de otro bien ([cuota o plazo](/guias/amortizar-hipoteca-cuota-o-plazo)).",
            "**Vender la vivienda** antes de que la situación se agrave. Una venta ordenada suele dejar mejor posición que una ejecución. Mira [vender para comprar otra vivienda](/guias/vender-para-comprar-otra-vivienda) y, después, [cancelar la hipoteca](/guias/cancelar-hipoteca-registro-propiedad).",
            "**Aumentar ingresos o reducir gastos** durante el periodo de ajuste y revisar tu [presupuesto mensual](/guias/presupuesto-mensual-con-hipoteca).",
          ] },
        ],
      },
      {
        title: "Protecciones para situaciones de vulnerabilidad",
        bloques: [
          { p: "Existen medidas de protección para hogares en situación de especial vulnerabilidad, como los códigos de buenas prácticas bancarias, que pueden incluir reestructuraciones, quitas o la dación en pago. El primero se aprobó en el Real Decreto-ley 6/2012 y se ha modificado y ampliado varias veces; los requisitos y los plazos para solicitarlos han cambiado con el tiempo y no están abiertos en todos los casos." },
          { p: "Por eso, en lugar de fiarte de lo que hayas leído, consulta la situación actual en la sección dedicada a deudores hipotecarios del Banco de España y en los servicios de vivienda de tu ayuntamiento o comunidad autónoma. Muchos ofrecen asesoramiento gratuito." },
        ],
      },
      {
        title: "Dónde pedir ayuda",
        bloques: [
          { ul: [
            "**Servicio de atención al cliente de tu banco:** la primera vía para reclamar. Si no responde o no estás conforme, puedes acudir al Banco de España.",
            "**Banco de España:** informa sobre derechos y tramita reclamaciones sobre prácticas bancarias.",
            "**Asociaciones de consumidores y abogados especializados:** para estudiar tu caso concreto.",
            "**Asistencia jurídica gratuita:** algunas personas pueden acceder a ella según sus ingresos.",
            "**Servicios municipales de vivienda y consumo:** a menudo ofrecen orientación sin coste.",
          ] },
          { nota: "Desconfía de quien te garantice «cancelar» o «borrar» tu deuda a cambio de dinero por adelantado. No existe un atajo legal así ni nadie puede asegurar un resultado. Las vías legítimas pasan por negociar con el banco, la justicia o los organismos públicos.", titulo: "Cuidado con las promesas fáciles" },
        ],
      },
      {
        title: "Prevenir: la mejor opción",
        bloques: [
          { p: "Muchos problemas de pago empiezan en la compra: una cuota ajustada al límite, sin colchón y sin margen ante una subida de tipos. Antes de contratar, usa la [calculadora](/#calculadora), haz una prueba de estrés ([presupuesto mensual con hipoteca](/guias/presupuesto-mensual-con-hipoteca)) y mantén un fondo de emergencia. Revisa también los [errores más comunes al pedir una hipoteca](/guias/errores-al-pedir-hipoteca)." },
        ],
      },
    ],
    faq: [
      { p: "¿Qué pasa si me retraso en una sola cuota?", r: "Se devengan intereses de demora sobre esa cuota (el interés del préstamo más tres puntos porcentuales) y el banco te contactará. Un retraso aislado no permite reclamar toda la deuda: hace falta un impago mínimo y un requerimiento previo." },
      { p: "¿Puede el banco quedarse mi casa si dejo de pagar un mes?", r: "No. La ley exige un impago equivalente al 3 % del capital en la primera mitad del plazo (el 7 % en la segunda) y un requerimiento previo con plazo de al menos un mes. Y si se llega a una reclamación, es un procedimiento judicial con garantías." },
      { p: "¿Qué es la dación en pago?", r: "Es la entrega de la vivienda al banco para saldar la deuda. Solo se produce si se pacta o en los supuestos que contempla la ley, por ejemplo en algunos códigos de buenas prácticas para hogares vulnerables." },
      { p: "¿Estoy en un fichero de morosos si me retraso?", r: "Depende de la deuda y del procedimiento. Los ficheros de morosidad tienen requisitos legales de inclusión (deuda cierta, vencida y exigible, y aviso previo). Si crees que se te ha incluido indebidamente, puedes ejercer tus derechos de acceso y rectificación." },
      { p: "¿Merece la pena ampliar el plazo?", r: "Depende de si el problema es temporal o duradero. Baja la cuota, pero encarece el total. Compáralo con otras medidas y con el coste de no hacer nada." },
    ],
    sources: [F_LCCI, F_RDL_6_2012, F_BDE_DEUDORES, F_BDE_GUIA, F_BDE_CONTRATACION],
  },
];
