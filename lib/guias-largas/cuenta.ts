import { eur, pct } from "@/lib/hipoteca/calculo";
import { EJ_CUOTA, EJ_ESTRES, EJ_PLAZOS, EJ_PRESUPUESTO, EJ_PRESUPUESTO_SOBRA, dif } from "./ejemplos";
import { F_BDE_CUOTA, F_BDE_GASTOS, F_BDE_GUIA, F_FINANZAS } from "./fuentes";
import type { GuiaLarga } from "./tipos";

const E = EJ_CUOTA;
const a1 = E.anual[0];
const a5 = E.anual[4];
const aUlt = E.anual[E.anual.length - 1];
const p25 = EJ_PLAZOS.find((p) => p.anos === 25)!;
const p30 = EJ_PLAZOS.find((p) => p.anos === 30)!;
const p15 = EJ_PLAZOS.find((p) => p.anos === 15)!;
const e3 = EJ_ESTRES.find((e) => e.tin === 3)!;
const e4 = EJ_ESTRES.find((e) => e.tin === 4)!;

const gastosFijosMes = EJ_PRESUPUESTO.ingresos - EJ_PRESUPUESTO_SOBRA;
const ratioCuota = (EJ_PRESUPUESTO.cuota / EJ_PRESUPUESTO.ingresos) * 100;

export const GUIAS_CUENTA: GuiaLarga[] = [
  {
    fecha: "2026-11-14",
    slug: "como-se-reparte-la-cuota-hipoteca",
    title: "Cómo se reparte tu cuota de hipoteca: intereses y capital, año a año",
    short: "Intereses y capital en tu cuota",
    description: "Qué parte de cada cuota son intereses y cuál amortiza deuda, por qué al principio pagas sobre todo intereses y qué decisiones cambia saberlo, con un ejemplo calculado.",
    categoria: "cuenta",
    icono: "grafico",
    resumen: [
      "En una hipoteca a tipo constante la cuota es siempre la misma, pero **por dentro cambia**: al principio casi todo son intereses y al final casi todo es capital.",
      `En el ejemplo de esta guía (${eur(E.capital)} al ${pct(E.tin)} a ${E.anos} años), el primer mes pagas ${eur(E.intereses1, 2)} de intereses y solo ${eur(E.capital1, 2)} de capital: ${Math.round(E.pctIntereses1)} € de cada 100 € de cuota se van en intereses.`,
      `El capital pendiente no baja a la mitad hasta el mes ${E.mesMitad} (casi ${Math.round(E.mesMitad / 12)} años de ${E.anos}), aunque la parte de capital supera a la de intereses mucho antes.`,
      "Saber cómo se reparte la cuota te ayuda a decidir cuándo amortizar, si compensa cambiar de hipoteca y qué dinero te quedará si vendes pronto.",
    ],
    secciones: [
      {
        title: "Una cuota constante con dos ingredientes",
        bloques: [
          { p: "Cuando firmas una hipoteca a tipo fijo con el sistema de amortización más habitual en España, el llamado sistema francés, pagas la misma cuota todos los meses. Esa cuota es siempre la suma de dos partes: los **intereses** del mes, que son el precio que pagas al banco por tener su dinero prestado, y la **amortización de capital**, que es la parte que reduce de verdad lo que debes." },
          { p: "La clave está en cómo se calcula cada parte. Los intereses de un mes se calculan sobre el capital que **todavía debes** ese mes: capital pendiente × tipo de interés anual ÷ 12. Como al principio debes casi todo el préstamo, los intereses son altos. Y como la cuota es fija, lo que sobra después de pagarlos es lo que amortiza deuda." },
          { nota: "El tipo que se aplica mes a mes al capital es el TIN (tipo de interés nominal). La TAE, que incorpora comisiones y otros costes, sirve para comparar ofertas, pero no es la que se aplica al capital pendiente. Lo explicamos en [TIN y TAE: diferencias](/guias/tin-tae-diferencias).", titulo: "No confundas TIN y TAE" },
        ],
      },
      {
        title: "El primer mes, con números",
        bloques: [
          { p: `Imagina una hipoteca de ${eur(E.capital)} al ${pct(E.tin)} a ${E.anos} años. La cuota mensual es de **${eur(E.cuota, 2)}**. El primer mes, los intereses son ${eur(E.capital)} × ${pct(E.tin)} ÷ 12 = **${eur(E.intereses1, 2)}**. Lo que queda de la cuota, **${eur(E.capital1, 2)}**, es lo único que reduce tu deuda.` },
          { p: `Dicho de otro modo: de cada 100 € que pagas el primer mes, unos ${Math.round(E.pctIntereses1)} € son intereses y ${100 - Math.round(E.pctIntereses1)} € amortizan capital. El segundo mes la deuda es algo menor, así que los intereses bajan unos céntimos y la parte de capital sube en la misma cantidad. Cada mes el reparto se desplaza un poco hacia el capital: un cambio lento, pero acumulativo.` },
          { h3: "Un mito frecuente: «primero pagas todos los intereses»" },
          { p: "A veces se dice que el banco cobra primero todos los intereses y después el capital. No es cierto: cada mes pagas los intereses de ese mes y una parte de capital. Lo que ocurre es que, como la cuota es fija y los intereses son mayores al principio, el capital avanza despacio al comienzo. Entenderlo evita decisiones basadas en una idea equivocada, como pensar que no compensa amortizar «porque ya he pagado casi todos los intereses»." },
        ],
      },
      {
        title: "Año a año: dónde va tu dinero",
        bloques: [
          { fig: "cuota-anual" },
          { p: `En el gráfico, cada barra es un año de la hipoteca. La parte oscura son los intereses y la dorada, el capital. El total que pagas cada año es el mismo (${eur(E.cuota * 12)}), pero la proporción cambia: en el primer año, ${eur(a1.intereses)} son intereses; en el último, solo ${eur(aUlt.intereses)}.` },
          { tabla: "cuota-hitos" },
          { p: `Hay dos momentos que conviene distinguir. El primero llega pronto: a partir del mes ${E.mesCruce}, la parte de capital de cada cuota ya supera a la de intereses. El segundo llega mucho más tarde: el capital pendiente solo baja a la mitad en el mes ${E.mesMitad}, casi ${Math.round(E.mesMitad / 12)} años después de firmar. Mientras tanto, los intereses suman en total ${eur(E.interesesTotales)}, un ${pct((E.interesesTotales / E.capital) * 100, 0)} del importe prestado.` },
        ],
      },
      {
        title: "Qué decisiones cambia saberlo",
        bloques: [
          { h3: "Amortizar pronto ahorra más intereses" },
          { p: "Un euro que amortizas en los primeros años evita intereses durante todo el plazo restante; uno que amortizas al final apenas evita nada. Por eso, si vas a destinar ahorros a amortizar, cuanto antes lo hagas, más efecto tiene. Compara las dos opciones en [cuota o plazo: qué conviene reducir](/guias/amortizar-hipoteca-cuota-o-plazo) y calcula tu caso con la [calculadora de amortización anticipada](/herramientas/amortizacion-anticipada)." },
          { h3: "Cambiar de hipoteca compensa más al principio" },
          { p: "Si estás pensando en [cambiar de hipoteca](/guias/subrogacion-novacion-hipoteca) por otra con mejor tipo, el ahorro depende del capital que te quede y de los años restantes. Cuanto antes lo hagas, más intereses futuros afecta, pero también debes descontar los costes del cambio. La [calculadora de cambio de hipoteca](/herramientas/cambiar-hipoteca-compensa) lo calcula con tus datos." },
          { h3: "Si vendes pronto, habrás devuelto poco capital" },
          { p: `Tras cinco años en el ejemplo has pagado ${eur(E.cuota * 60)} en total, pero solo has reducido la deuda en ${eur(E.capital - a5.pendiente)}: te quedan ${eur(a5.pendiente)} por devolver. Tenlo presente al calcular cuánto dinero te quedará si vendes, sobre todo si vas a [vender para comprar otra vivienda](/guias/vender-para-comprar-otra-vivienda).` },
        ],
      },
      {
        title: "El plazo cambia el reparto y el coste total",
        bloques: [
          { tabla: "plazos" },
          { p: `Alargar el plazo baja la cuota porque reparte la deuda en más meses. Pero como la deuda se amortiza más despacio, pagas intereses sobre un capital mayor durante más tiempo. En el ejemplo, pasar de 25 a 30 años baja la cuota en ${eur(p25.cuota - p30.cuota, 2)} al mes, pero añade ${eur(dif(p30.intereses, p25.intereses))} de intereses en total. Acortar a 15 años sube la cuota hasta ${eur(p15.cuota, 2)}, pero reduce los intereses a ${eur(p15.intereses)}.` },
          { nota: "El plazo máximo que te concederán depende de tu edad, tus ingresos y la entidad. Si te interesa cómo cambia con los años, lee [hipoteca para mayores de 45 años](/guias/hipoteca-mayores-de-45-anos).", titulo: "El plazo no es solo tuyo" },
        ],
      },
      {
        title: "¿Y si la hipoteca es variable?",
        bloques: [
          { p: "En una hipoteca variable la mecánica es la misma, pero la cuota se recalcula en cada revisión (normalmente cada seis o doce meses) con el nuevo tipo —el índice de referencia más el diferencial— y con el capital que te quede en ese momento. Si el índice sube, la cuota sube; si baja, baja. En cada revisión, el banco vuelve a repartir la nueva cuota entre intereses y capital con la misma lógica." },
          { p: "Para estimar el riesgo antes de firmar, mira [qué es el euríbor](/guias/que-es-el-euribor) y prueba el [comparador de hipoteca fija, variable y mixta](/herramientas/comparador-tipos-hipoteca)." },
        ],
      },
      {
        title: "Cómo ver el reparto de tu propia hipoteca",
        bloques: [
          { ol: [
            "Localiza en tu contrato el capital inicial, el tipo de interés y el plazo.",
            "Pide a tu entidad el cuadro de amortización o genéralo tú con la herramienta de [cuadro de amortización](/herramientas/cuadro-amortizacion-hipoteca), introduciendo esos tres datos.",
            "Busca el mes actual: verás cuánto capital te queda y cuánto pagas de intereses ahora.",
            "Suma los intereses de los próximos doce meses: es lo que te costará seguir como estás.",
            "Compáralo con el ahorro que obtendrías amortizando una parte o cambiando de hipoteca.",
          ] },
        ],
      },
    ],
    faq: [
      { p: "¿Por qué pago tantos intereses al principio?", r: "Porque los intereses se calculan sobre la deuda pendiente y al principio es máxima. Con una cuota fija, lo que no son intereses es capital, así que el capital se amortiza poco a poco y cada vez más deprisa." },
      { p: "¿Amortizar siempre compensa?", r: "Depende de la comisión de tu contrato y de otros usos que puedas dar al dinero. Cuanto antes amortizas, más intereses evitas, pero no conviene quedarte sin ahorro para imprevistos. Revisa la [comisión de amortización anticipada](/guias/comision-amortizacion-anticipada-hipoteca) antes de decidir." },
      { p: "¿La cuota cambia en una hipoteca fija?", r: "La parte de capital e intereses no cambia durante el periodo a tipo fijo. Lo que sí puede variar son los seguros o los productos vinculados que hayas contratado." },
      { p: "¿Qué es el sistema francés?", r: "Es el método de amortización con cuota constante, el más habitual en las hipotecas en España. El nombre es histórico y no significa que la hipoteca sea francesa." },
    ],
    sources: [F_BDE_CUOTA, F_BDE_GUIA],
  },

  {
    fecha: "2026-11-14",
    slug: "presupuesto-mensual-con-hipoteca",
    title: "Presupuesto mensual con hipoteca: cuánto te queda después de pagar la casa",
    short: "Tu presupuesto mensual con hipoteca",
    description: "Más allá del límite del banco: cómo calcular lo que cuesta realmente vivir en tu casa cada mes, qué margen te queda y cómo probar tu presupuesto ante una subida de tipos.",
    categoria: "empezar",
    icono: "cartera",
    resumen: [
      "La cuota de la hipoteca es solo una parte del coste mensual de tu casa: se suman comunidad, IBI, seguros, suministros y mantenimiento.",
      `El banco mira tu endeudamiento (en torno al 35 % de tus ingresos como referencia). Tú tienes que mirar **lo que te queda cada mes** después de pagarlo todo.`,
      `En el ejemplo de esta guía, con ${eur(EJ_PRESUPUESTO.ingresos)} netos al mes la cuota pesa un ${pct(ratioCuota, 0)} de los ingresos y, aun así, tras el resto de gastos solo quedan ${eur(EJ_PRESUPUESTO_SOBRA)} para ahorrar.`,
      "Prueba tu presupuesto con dos escenarios incómodos: una subida de tipos y un mes sin uno de los ingresos.",
    ],
    secciones: [
      {
        title: "Dos límites distintos: el del banco y el tuyo",
        bloques: [
          { p: "Cuando una entidad estudia tu hipoteca calcula tu nivel de endeudamiento: qué parte de tus ingresos netos se iría en cuotas de deuda, incluida la nueva. Como referencia habitual se maneja un 35 %, aunque no es un límite legal y cada entidad aplica sus propios criterios. Puedes ver cómo se aplica en [qué casa me puedo permitir](/guias/que-casa-me-puedo-permitir)." },
          { p: "Ese cálculo responde a una pregunta del banco: ¿puedes pagar la deuda? Pero tú tienes otra pregunta distinta: ¿puedes **vivir bien** pagándola? El primer límite se calcula con una fórmula; el segundo depende de tus gastos, de tus hábitos y de cuánta tranquilidad necesitas. Muchas compras salen mal no porque el banco se equivoque, sino porque el segundo límite era más bajo que el primero." },
          { nota: "Un endeudamiento del 35 % deja el 65 % de tus ingresos para todo lo demás, incluidos los gastos de la casa que no son cuota. Si ya vivías ajustado antes de comprar, ese 65 % puede ser insuficiente.", titulo: "Lo que el 35 % no cuenta" },
        ],
      },
      {
        title: "Los costes de la casa que no salen en la hipoteca",
        bloques: [
          { p: "Al calcular lo que te puedes permitir es fácil olvidar que ser propietario añade gastos recurrentes. Los principales:" },
          { ul: [
            "**Comunidad de propietarios:** la cuota mensual, más las derramas puntuales que apruebe la junta.",
            "**IBI:** se paga una vez al año (algunos ayuntamientos permiten fraccionarlo). Conviene reservar cada mes la parte proporcional.",
            "**Seguro de hogar:** casi siempre exigido por el banco si lo vinculas, y recomendable en cualquier caso. Mira [seguros de la hipoteca](/guias/seguros-hipoteca-vida-hogar).",
            "**Suministros:** luz, agua, gas e internet, que tu vivienda anterior pudo repartirse de otra manera.",
            "**Mantenimiento y reparaciones:** una caldera, una gotera o la pintura. No ocurren cada mes, pero ocurren. Hay más detalle en [gastos de mantenimiento del propietario](/guias/gastos-mantenimiento-propietario).",
          ] },
        ],
      },
      {
        title: "Un ejemplo para un hogar de dos personas",
        bloques: [
          { p: `Supón que dos personas ingresan **${eur(EJ_PRESUPUESTO.ingresos)} netos al mes** y compran con un préstamo de ${eur(EJ_PRESUPUESTO.prestamo)} al 3 % a 25 años. La cuota es de ${eur(EJ_PRESUPUESTO.cuota, 2)}, un ${pct(ratioCuota, 0)} de los ingresos: por debajo del 35 % de referencia.` },
          { fig: "presupuesto-mensual" },
          { p: `Después de la cuota y del resto de gastos del ejemplo, quedan **${eur(EJ_PRESUPUESTO_SOBRA)} al mes**. Es un margen razonable para ahorrar y reponer el colchón, pero estrecho si surge una reparación grande o se pierde un ingreso. Esa es la diferencia entre «el banco me lo concede» y «yo estoy cómodo»: esta cuota queda por debajo del límite habitual del banco, pero el margen real es de ${pct((EJ_PRESUPUESTO_SOBRA / EJ_PRESUPUESTO.ingresos) * 100, 0)} de los ingresos.` },
          { nota: "Todos los gastos distintos de la cuota son supuestos para ilustrar. Los tuyos serán otros: lo importante es que hagas esta cuenta con tus cifras reales, no con las de un ejemplo.", titulo: "Haz esta cuenta con tus datos" },
        ],
      },
      {
        title: "Cómo hacer tu presupuesto en media hora",
        bloques: [
          { ol: [
            "**Ingresos netos reales:** suma lo que cobras de verdad cada mes. Si tienes pagas extra, prorrátalas entre doce meses.",
            "**Gastos actuales:** revisa tres meses de extractos bancarios. Lo que gastas es casi siempre más de lo que crees.",
            "**Gastos nuevos de vivienda:** añade cuota, comunidad, IBI, seguros y suministros de la casa que quieres comprar. Pregunta al vendedor por el importe real de la comunidad y del IBI.",
            "**Resta:** lo que queda es tu margen mensual. Decide cuánto de ese margen irá a ahorro y cuánto a imprevistos.",
            "**Prueba de estrés:** repite la cuenta con la cuota más alta y con un ingreso menos. Si en cualquiera de los dos casos no sale, ajusta el precio o la entrada.",
          ] },
        ],
      },
      {
        title: "Prueba de estrés: ¿y si la cuota sube?",
        bloques: [
          { p: `Si tu hipoteca es variable o mixta, la cuota puede cambiar. Una forma sencilla de prepararte es calcular cuánto subiría con uno o dos puntos más de tipo. Con un préstamo de ${eur(160000)} a 25 años, pasar del ${pct(3)} al ${pct(4)} supone pagar ${eur(e4.cuota - e3.cuota, 2)} más al mes, ${eur((e4.cuota - e3.cuota) * 12)} al año.` },
          { tabla: "estres-euribor" },
          { p: "Si con la cuota más alta tu presupuesto sigue en pie, tienes margen. Si no, la tranquilidad se compra con un tipo fijo, algo más de entrada o un precio menor. Compara las modalidades en [hipoteca fija, variable o mixta](/guias/hipoteca-fija-variable-mixta)." },
        ],
      },
      {
        title: "El colchón de emergencia",
        bloques: [
          { p: `Una pauta frecuente es disponer de entre tres y seis meses de gastos fijos en una cuenta accesible. En el ejemplo, los gastos mensuales suman ${eur(gastosFijosMes)}: tres meses serían ${eur(gastosFijosMes * 3)} y seis meses, ${eur(gastosFijosMes * 6)}.` },
          { p: "El error habitual es dedicar **todos** los ahorros a la entrada y los gastos de la compra, y llegar a la casa nueva sin reservas justo cuando aparecen los gastos de mudanza, reformas pequeñas y reposición de muebles. Planifica la entrada pensando en lo que debe quedarte después. Hay una guía específica sobre [cuánto ahorrar para la entrada](/guias/cuanto-ahorrar-entrada-hipoteca)." },
        ],
      },
      {
        title: "Si la cuenta no sale",
        bloques: [
          { p: "No es un fracaso: es información que te llega antes de firmar. Las palancas habituales son:" },
          { ul: [
            "Bajar el **precio objetivo** y buscar en otra zona o con otras características.",
            "Aumentar la **entrada**, retrasando la compra unos meses para ahorrar más.",
            "Sumar un **segundo titular** con ingresos estables, si es tu caso ([hipoteca en pareja](/guias/hipoteca-en-pareja)).",
            "Ajustar el **plazo**, sabiendo que alargarlo reduce la cuota pero encarece el total.",
            "Comparar con **seguir alquilando** a medio plazo ([comprar o alquilar con números](/guias/comprar-o-alquilar-con-numeros)).",
          ] },
        ],
      },
    ],
    faq: [
      { p: "¿Qué porcentaje de mis ingresos debería dedicar a la hipoteca?", r: "Como referencia, los bancos suelen mirar un endeudamiento total en torno al 35 %. Pero lo prudente es calcular tu margen real después de todos los gastos: para algunos hogares, un 25 % ya es incómodo; para otros, un 35 % es llevadero." },
      { p: "¿Cuentan las pagas extra en el cálculo?", r: "Las entidades suelen computar tus ingresos netos anuales divididos entre doce, incluidas las pagas extra si forman parte de tu salario fijo. Para tu propio presupuesto, hazlo igual: prorratea entre doce meses." },
      { p: "¿El banco tiene en cuenta mis gastos de comida o de ocio?", r: "Normalmente no: calcula tu endeudamiento con las cuotas de tus deudas, no con tu coste de vida. Por eso tu presupuesto personal es una comprobación adicional que no debes saltarte." },
      { p: "¿Qué hago si tengo hijos o espero tenerlos?", r: "Incluye en tu presupuesto los gastos previsibles de los próximos años (guardería, educación, cambio de ingresos por una excedencia). Es mejor calcular con la situación futura que con la actual." },
    ],
    sources: [F_BDE_GUIA, F_BDE_GASTOS, F_FINANZAS],
  },
];
