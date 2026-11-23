import { p, s, tabla, ul, ol, faq, F_BDE_GUIA, F_LCCI, euros } from "./base";
import { cuotaMensual, cuadro, sumaIntereses } from "../herramientas";
import type { Ampliaciones } from "./profundizacion-tipos";

const cuota = (capital: number, tin: number, anos: number) => cuotaMensual(capital, tin, anos * 12);
const capitalPara = (c: number, tin: number, anos: number) => c / cuotaMensual(1, tin, anos * 12);
const intereses = (capital: number, tin: number, anos: number) => sumaIntereses(cuadro(capital, tin, anos * 12));
const r = (n: number) => Math.round(n / 1000) * 1000;

const F_FGD = { label: "Fondo de Garantía de Depósitos: qué depósitos están cubiertos", url: "https://www.fgd.es/es/index.html" };
const F_CONSUMO = { label: "BOE: Ley 16/2011 de contratos de crédito al consumo (reembolso anticipado)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2011-10970" };

/** Primer lote de ampliaciones: presupuesto, ahorro y entrada. */
export const AMPLIACIONES_1: Ampliaciones = {
  "hipoteca-sueldo-1500-euros": {
    secciones: [
      s("Tres cuentas distintas con los mismos 1.500 euros",
        p("Con un sueldo neto de 1.500 euros al mes, la pregunta «¿qué hipoteca puedo pagar?» tiene tres respuestas que no conviene mezclar: cuánta cuota puedes soportar, qué capital te presta un banco con esa cuota y qué vivienda puedes comprar una vez sumados tu ahorro y los gastos de la operación. Cada una de ellas se calcula con datos diferentes."),
        p("Primera cuenta, la cuota. Una referencia habitual en el sector es que el conjunto de las cuotas de deuda no supere en torno al 35 % de los ingresos netos; no es una norma legal ni la aplican todas las entidades igual, pero sirve para ordenar ideas. Sobre 1.500 euros, el 30 % son 450 euros y el 35 % son 525 euros. Con tu presupuesto real puede ser menos: si pagas ya un préstamo de 150 euros al mes, la hipoteca debería quedarse más cerca de 375 que de 525."),
        tabla("Capital que corresponde a cada cuota (TIN hipotético del 3 %)", ["Cuota mensual", "A 25 años", "A 30 años", "A 35 años"],
          [450, 525].map(c => [euros(c), euros(r(capitalPara(c, 3, 25))), euros(r(capitalPara(c, 3, 30))), euros(r(capitalPara(c, 3, 35)))]),
          "Cálculo con sistema francés y tipo constante, redondeado al millar. No es una oferta: el tipo real, el plazo máximo por edad y el estudio de solvencia los fija la entidad.")),
      s("De la cuota a la vivienda: el paso que más se olvida",
        p(`Un capital de ${euros(r(capitalPara(525, 3, 30)))} no equivale a una vivienda de ese precio. Si el banco financia el 80 % del valor de compra o tasación (el menor de los dos), tendrás que aportar el 20 % restante de tu bolsillo y, además, los impuestos y gastos de la operación. Con un préstamo de ${euros(r(capitalPara(525, 3, 30)))} y una financiación del 80 %, el precio de compra compatible sería de unos ${euros(r(capitalPara(525, 3, 30) / 0.8))}, y necesitarías ${euros(r(capitalPara(525, 3, 30) / 0.8 * 0.2))} de entrada más impuestos y gastos.`),
        p("Esa última parte varía mucho según la comunidad autónoma y de si la vivienda es nueva o usada; calcúlala con la [herramienta de impuestos y gastos](/herramientas/impuestos-compra-vivienda) en lugar de aplicar un porcentaje genérico. Si no llegas al ahorro necesario, la salida no es acortar el colchón de seguridad, sino bajar el precio objetivo o esperar. La guía de [cuánto ahorrar para la entrada](/guias/cuanto-ahorrar-entrada-hipoteca) explica cómo montar ese objetivo.")),
      s("Qué puede mejorar o empeorar la respuesta",
        ul("**Tipo de contrato y antigüedad:** un contrato indefinido con más de un año suele estudiarse con menos reservas que uno temporal. La guía de [contrato temporal](/guias/hipoteca-contrato-temporal) detalla qué documentar.",
           "**Otras deudas:** tarjetas, préstamos de consumo y financiaciones de coche restan capacidad aunque la cuota sea pequeña.",
           "**Un segundo titular:** sumar los ingresos de una pareja amplía la cuota posible, pero también añade obligaciones y riesgos. Mira la guía de [hipoteca en pareja](/guias/hipoteca-en-pareja).",
           "**Plazo:** alargarlo baja la cuota y sube mucho los intereses. Con 450 euros de cuota a 3 %, a 25 años pagas " + euros(r(intereses(capitalPara(450, 3, 25), 3, 25))) + " de intereses y a 35 años, " + euros(r(intereses(capitalPara(450, 3, 35), 3, 35))) + ", pero con un capital mayor.")),
      s("Errores frecuentes con este nivel de ingresos",
        ul("Calcular con el sueldo de 14 pagas dividido entre 12 sin comprobar el flujo real de los meses sin extra.", "Dar por buena la cuota máxima en lugar de una cuota cómoda que deje margen para ahorrar.", "Olvidar los gastos de propietario: comunidad, IBI, seguro del hogar y mantenimiento (consulta [gastos de mantenimiento del propietario](/guias/gastos-mantenimiento-propietario)).", "Tomar la cifra de una calculadora online como aprobación del banco.")),
    ],
    faq: [
      faq("¿Me darán hipoteca con 1.500 euros de sueldo?", "Depende de tu estabilidad laboral, de tus otras deudas, del ahorro aportado, del precio de la vivienda y del criterio de cada entidad. Con ese sueldo la operación suele orientarse a viviendas de precio contenido o a compras en pareja; solo un estudio con tus datos reales puede responder."),
      faq("¿Es mejor pedir plazo más largo para que me dejen más capital?", "Un plazo más largo reduce la cuota y aumenta el capital que puedes soportar, pero encarece mucho el total de intereses y puede chocar con el límite de edad que aplica la entidad. Compara escenarios con la [calculadora de cuota](/guias/cuota-hipoteca-ejemplos-importe-plazo) antes de decidir."),
    ],
    fuentes: [F_BDE_GUIA],
  },

  "comprar-casa-un-solo-sueldo": {
    secciones: [
      s("El riesgo concentrado: qué ocurre si ese sueldo falta",
        p("Cuando una sola persona sostiene la cuota, cualquier cambio en su situación laboral afecta a todo el hogar: no hay un segundo ingreso que amortigüe. Por eso el presupuesto no debería construirse solo sobre «cuánto me prestan», sino sobre «cuánto aguanto si cobro menos durante unos meses»."),
        p("Un ejercicio sencillo: calcula tus gastos fijos mensuales una vez comprada la vivienda (cuota, comunidad, suministros, comida, transporte, seguros) y multiplica por seis. Esa cifra es el colchón con el que podrías sostener el hogar sin ingresos durante medio año. Si el ahorro que te queda tras la entrada no llega, la compra es más frágil de lo que sugiere la cuota.")),
      s("Una comparación con números inventados pero realistas",
        tabla("Hogar con un solo ingreso neto de 2.000 euros", ["Concepto", "Escenario cómodo", "Escenario ajustado"],
          [["Cuota hipotecaria", euros(500), euros(700)],
           ["Comunidad, IBI y seguros (prorrateado)", euros(150), euros(150)],
           ["Suministros e internet", euros(160), euros(160)],
           ["Alimentación y transporte", euros(650), euros(650)],
           ["Margen mensual", euros(2000 - 500 - 150 - 160 - 650), euros(2000 - 700 - 150 - 160 - 650)]],
          "Valores elegidos solo para ilustrar. La cuota del 35 % (700 euros) cumple una referencia habitual y, aun así, deja 340 euros de margen antes de ocio, ropa, salud o imprevistos."),
        p("La diferencia entre ambos escenarios son 200 euros al mes. Parece poco, pero en el escenario ajustado un solo imprevisto relevante (una avería, una subida de comunidad o un mes de gastos médicos) obliga a tirar de ahorro. Con un único sueldo, conviene elegir la cuota que te permita seguir ahorrando.")),
      s("Medidas que reducen el riesgo",
        ol("Fija un tope de cuota inferior al máximo que te concedan y comprueba que sigues ahorrando cada mes.", "Mantén una reserva de varios meses de gastos fijos tras la compra; la guía de [cuánto dinero conservar](/guias/reserva-despues-comprar-vivienda) la desarrolla.", "Revisa los seguros: el de vida vinculado a la hipoteca, el de hogar y, si procede, uno de protección de pagos. Compara con la guía de [seguro de vida del banco o externo](/guias/seguro-vida-banco-o-externo).", "Si la hipoteca es variable o mixta, simula una subida de tipos con el [comparador de tipos](/herramientas/comparador-tipos-hipoteca) y comprueba que sigues pudiendo pagar.", "Contempla un segundo titular solo si de verdad compartirá la responsabilidad: ambos responden de toda la deuda frente al banco.")),
      s("Qué mirará el banco en un solo sueldo",
        p("El banco no se limita a dividir la cuota entre tu sueldo. Estudia la antigüedad, el tipo de contrato, el sector, tus otras obligaciones y tu historial. Con un único ingreso, es habitual que se examine con más atención la estabilidad: un contrato indefinido en una empresa con trayectoria pesa más que uno temporal de pocos meses. Prepara nóminas, vida laboral y declaración de la renta con antelación; la guía de [documentación para pedir hipoteca](/guias/documentacion-pedir-hipoteca) incluye una lista completa.")),
    ],
    faq: [
      faq("¿Puedo comprar sola o solo con un sueldo?", "Sí. No hay un requisito legal de contar con dos titulares; lo que importa es que tu solvencia, tu ahorro y tu estabilidad sostengan la operación a juicio de la entidad."),
      faq("¿Compensa añadir un avalista?", "Un avalista aumenta el respaldo del banco, pero compromete su patrimonio. Antes de pedirlo, lee la guía de [aval de los padres](/guias/hipoteca-aval-padres-riesgos): la fianza puede tener consecuencias serias para quien la firma."),
    ],
  },

  "ingresos-hipoteca-14-pagas": {
    secciones: [
      s("Por qué el mismo sueldo puede dar dos cuotas posibles",
        p("Si cobras 1.300 euros en 14 pagas, tus ingresos anuales netos son 18.200 euros. Dividido entre 12, equivalen a 1.516,67 euros mensuales; pero en diez de los doce meses ingresas solo 1.300. La hipoteca se paga en 12 cuotas iguales, y esa diferencia importa a la hora de ver si llegas a final de mes."),
        tabla("Misma cuota de 500 euros, dos formas de medir", ["Medida", "Cálculo", "Resultado"],
          [["Sobre ingreso anual / 12", "500 / 1.516,67", "33 %"],
           ["Sobre un mes sin paga extra", "500 / 1.300", "38 %"],
           ["Sobre un mes con paga extra (2.600)", "500 / 2.600", "19 %"]],
          "Los bancos pueden aplicar cualquiera de los criterios o uno propio. Pregunta cómo computan tus pagas extra antes de dar por hecho el resultado."),
        p("No hay una regla única: muchas entidades usan el ingreso neto anual dividido entre doce; otras estudian el flujo mensual real. Si tu cuota supera el 35 % en el mes sin extra, aunque sea del 33 % en el cálculo anual, tu margen mensual será menor de lo esperado.")),
      s("Qué hacer con las pagas prorrateadas",
        p("Si tu nómina incluye las pagas extra prorrateadas en doce mensualidades, ya cobras 1.516,67 al mes y no hay diferencia entre el cálculo anual y el mensual. Comprueba tu contrato y nómina: el prorrateo debe figurar en el recibo de salarios. Cuando pidas la hipoteca, el banco verá en las nóminas qué conceptos cobras cada mes; no confíes en la memoria de lo que «sueles cobrar»."),
        ul("Suma tu neto anual de la última declaración o de los doce últimos recibos de salarios, no de las nóminas más altas.", "Excluye conceptos no recurrentes: bonus puntuales, atrasos, indemnizaciones.", "Si tienes variable, usa una media prudente de varios años; la guía de [ingresos variables](/guias/presupuesto-compra-ingresos-variables) explica cómo tratarla.")),
      s("Planifica los meses con paga extra",
        p("Las pagas extra son un recurso para amortizar capital, reforzar la reserva o cubrir gastos anuales como el IBI o el seguro del hogar. Si las destinas a gastos corrientes, el presupuesto depende de ellas y se vuelve frágil; si las tratas como ahorro, la cuota es soportable aunque falte una de ellas. Una posibilidad es que la cuota quepa en tu sueldo de un mes ordinario y que las extra se reserven para objetivos concretos.")),
    ],
    faq: [
      faq("¿El banco calcula mi capacidad con 12 o con 14 pagas?", "Depende de la entidad. Lo habitual es sumar el neto anual y dividir entre doce, pero puede aplicarse otro criterio. Pregunta qué cifra utilizarán y qué documentos aceptan para acreditarla."),
      faq("¿Las pagas extra cuentan como ingresos estables?", "Sí, si están en tu contrato o convenio y constan en la nómina. Si dependen de resultados de la empresa, pueden valorarse con más prudencia."),
    ],
  },

  "reserva-despues-comprar-vivienda": {
    secciones: [
      s("Cuánto dinero te hace falta realmente",
        p("La reserva posterior a la compra no es un porcentaje mágico, sino una cifra que sale de tus gastos fijos. Calcula cuánto necesitas cada mes para vivir (cuota, suministros, comunidad, alimentación, transporte, seguros) y multiplícalo por el número de meses que quieres cubrir. Para quien depende de un solo sueldo o tiene un empleo inestable, tres meses pueden quedarse cortos; para un hogar con dos ingresos estables, bastar con menos."),
        tabla("Ejemplo con gastos fijos de 1.800 euros al mes", ["Meses cubiertos", "Reserva necesaria"],
          [3, 4, 6, 9].map(m => [`${m} meses`, euros(1800 * m)]),
          "Cifras ilustrativas. Tu situación puede requerir más o menos; revisa tu presupuesto real.")),
      s("Qué gastos aparecen justo después de comprar",
        ul("Mudanza, pequeños arreglos y compras de primera necesidad (consulta [gastos de mudanza](/guias/gastos-mudanza-compra-vivienda)).", "Primer recibo del IBI, derramas o cuotas extraordinarias de la comunidad que aún no conocías.", "Seguro del hogar y, si procede, el de vida asociado a la hipoteca.", "Reparaciones que el inspector de la tasación no detectó: caldera, fontanería, humedades.", "Cambio de suministros, alta de contadores y fianzas."),
        p("Estos gastos son el motivo principal por el que muchas personas entran en la vivienda sin liquidez. Conviene sumarlos antes de fijar la entrada, no después.")),
      s("Entrada o reserva: qué compra cada euro",
        p(`Aportar 10.000 euros más de entrada reduce el capital y, con un TIN hipotético del 3 % a 30 años, baja la cuota unos ${euros(cuota(10000, 3, 30), 0)} al mes. Esos mismos 10.000 euros mantenidos como reserva cubrirían más de cinco meses de gastos fijos de 1.800 euros. La cuota baja poco; la seguridad sube mucho.`),
        p("No significa que no debas aportar entrada, sino que el último tramo de ahorro suele rendir más como colchón que como amortización inicial, mientras tu reserva sea corta. La guía [¿entrada o fondo de emergencia?](/guias/mas-entrada-o-fondo-emergencia) desarrolla esa comparación con intereses totales.")),
      s("Dónde mantener la reserva",
        p("La reserva debe ser accesible y no sujeta a pérdidas de capital: una cuenta a la vista o un depósito con posibilidad de cancelación sirven mejor que una inversión volátil. Comprueba que el importe está dentro de la garantía del [Fondo de Garantía de Depósitos](https://www.fgd.es/es/index.html), que cubre hasta 100.000 euros por titular y entidad. Si la cuenta tiene condiciones vinculadas a la hipoteca, no la uses como único lugar donde guardas la reserva.")),
    ],
    faq: [
      faq("¿Cuántos meses de reserva necesito?", "No hay una cifra universal. Cuanto menos estable sea tu ingreso y más dependa el hogar de él, más meses conviene cubrir. Calcula tus gastos fijos y decide con ese dato."),
      faq("¿Puedo contar la reserva como parte de la entrada?", "No sin perder el colchón. El banco no exige que mantengas una reserva, pero tú sí deberías hacerlo: si metes todo en la compra, un imprevisto puede obligarte a pedir financiación cara."),
    ],
    fuentes: [F_FGD],
  },

  "comprar-casa-prestamo-coche": {
    secciones: [
      s("Cuánto capital te quita una cuota de coche",
        p("Cada euro de cuota que ya pagas reduce el margen disponible para la hipoteca. Con una cuota de coche de 250 euros y la referencia del 35 % de endeudamiento total sobre unos ingresos de 2.400 euros (840 euros), el espacio para la hipoteca baja de 840 a 590 euros."),
        tabla("Efecto de una cuota de 250 euros (TIN hipotético del 3 % a 30 años)", ["Situación", "Cuota hipotecaria posible", "Capital financiable"],
          [["Sin préstamo de coche", euros(840), euros(r(capitalPara(840, 3, 30)))], ["Con préstamo de coche (250 €/mes)", euros(590), euros(r(capitalPara(590, 3, 30)))]],
          "La diferencia es el precio, en capital, de mantener ese préstamo vivo mientras pides la hipoteca. No es una oferta ni una regla de ninguna entidad."),
        p(`La diferencia es de unos ${euros(r(capitalPara(840, 3, 30) - capitalPara(590, 3, 30)))} de capital. Eso no significa que debas cancelar el préstamo: significa que el préstamo del coche tiene un coste oculto en capacidad de compra.`)),
      s("¿Cancelar el préstamo antes de pedir la hipoteca?",
        p("Cancelar puede liberar capacidad, pero consume ahorro que quizá necesites para la entrada y los gastos. Para decidirlo, compara tres números: lo que te queda por pagar de capital, la compensación por reembolso anticipado y el capital hipotecario que ganarías al desaparecer la cuota."),
        p("En un préstamo al consumo, la ley limita la compensación por reembolso anticipado al 1 % del importe reembolsado si queda más de un año de contrato, o al 0,5 % si queda menos (Ley 16/2011, art. 30). Pide a tu entidad una cifra de cancelación a una fecha concreta, que incluya intereses devengados y comisión."),
        tabla("Ejemplo: quedan 8.000 euros de capital y 36 cuotas", ["Concepto", "Importe"],
          [["Capital pendiente", euros(8000)], ["Compensación del 1 %", euros(80)], ["Coste de cancelar hoy (sin intereses devengados)", euros(8080)], ["Cuota que dejas de pagar", euros(250) + " al mes"]],
          "Ilustrativo. Tu contrato puede tener otras condiciones; el importe exacto lo certifica el prestamista.")),
      s("Qué conviene más según tu caso",
        ul("**Si el ahorro es justo:** mantener el préstamo y declararlo es más seguro que quedarte sin entrada.", "**Si te queda poco plazo:** puede ser razonable esperar a que termine antes de solicitar la hipoteca.", "**Si tienes colchón suficiente:** cancelarlo puede mejorar la capacidad de compra y simplificar el estudio.", "**Si el tipo del préstamo es alto:** cancelarlo suele reducir intereses, además de liberar cuota.")),
      s("Cómo declararlo al banco",
        p("Aporta el contrato y los últimos recibos o un certificado de saldo. Si has cancelado, solicita el justificante de cancelación y el certificado de que no hay deuda; los registros pueden tardar en actualizarse. La guía de [CIRBE y ASNEF](/guias/historial-credito-cirbe-asnef-hipoteca) explica cómo consultar tu situación.")),
    ],
    faq: [
      faq("¿El préstamo del coche impide pedir una hipoteca?", "No por sí mismo. Reduce la cuota que puedes asumir y el banco lo tendrá en cuenta en el estudio de solvencia."),
      faq("¿Es mejor cancelar el préstamo con mis ahorros o dejarlos para la entrada?", "Calcula el efecto sobre la capacidad de compra y sobre la reserva que te queda. Si cancelar te deja sin colchón, mantén el préstamo hasta tener margen."),
    ],
    fuentes: [F_CONSUMO],
  },

  "ahorrar-entrada-vivienda-pagando-alquiler": {
    secciones: [
      s("Cuánto ahorro mensual necesitas para llegar a la meta",
        p("El objetivo de ahorro de una compra incluye la entrada (habitualmente el 20 % del valor), los impuestos y gastos, y la reserva posterior. Una vez fijado, la pregunta es cuántos meses tardas en llegar con tu ahorro actual."),
        tabla("Meses necesarios para reunir 40.000 euros", ["Ahorro mensual", "Partiendo de 5.000 €", "Partiendo de 15.000 €"],
          [400, 600, 800].map(m => [euros(m), `${Math.ceil((40000 - 5000) / m)} meses`, `${Math.ceil((40000 - 15000) / m)} meses`]),
          "Sin rentabilidad, impuestos ni cambios de precio. Es una referencia para planificar, no una previsión."),
        p("Una limitación importante: el objetivo se mueve. Si el precio de las viviendas que te interesan sube mientras ahorras, la entrada necesaria sube con él; si baja, ocurre lo contrario. Revisa tu meta cada pocos meses con la calculadora en lugar de fijarla una vez.")),
      s("Ahorrar sin dejar de pagar el alquiler",
        ul("**Automatiza el ahorro:** una transferencia programada el día de cobro evita gastar primero y ahorrar «lo que sobre».", "**Separa cuentas:** el dinero de la entrada y el de la reserva no deben mezclarse con el de gastos diarios.", "**Revisa los gastos fijos anuales:** seguros, suscripciones y telefonía suelen tener margen.", "**Destina extras al objetivo:** pagas extra, devoluciones de la renta y bonus puntuales."),
        p("El alquiler que pagas no es dinero perdido ni inversión: es el coste de vivir en un sitio mientras decides. Compara cuánto cuesta alquilar y cuánto costaría poseer (cuota, comunidad, IBI, mantenimiento) con la guía [comprar o alquilar con números](/guias/comprar-o-alquilar-con-numeros).")),
      s("Dónde guardar el ahorro mientras llega el momento",
        p("Al ahorrar con un horizonte de uno a tres años, la prioridad es no perder capital. Las cuentas a la vista y los depósitos garantizados dentro del límite del Fondo de Garantía de Depósitos (100.000 euros por titular y entidad) encajan con ese objetivo. Los intereses que genere el ahorro tributan como rendimientos del capital mobiliario en la declaración de la renta; guárdalos en tu cálculo neto."),
        p("Evita inversiones que puedan perder valor justo cuando necesites el dinero. Si el horizonte se alarga y te planteas otras opciones, hazlo con asesoramiento y sin comprometer la parte destinada a la compra.")),
      s("Qué hacer con la fianza del alquiler",
        p("Cuando dejes el piso, el arrendador debe devolverte la fianza en el plazo previsto por la Ley de Arrendamientos Urbanos (un mes desde la entrega de llaves, con intereses de demora si se retrasa). No la cuentes como dinero disponible para la firma: llegará después. La guía de [gastos de mudanza](/guias/gastos-mudanza-compra-vivienda) explica cómo coordinar las fechas.")),
    ],
    faq: [
      faq("¿Cuánto debería ahorrar cada mes?", "El importe depende de tu meta y de tu plazo. Divide lo que te falta entre los meses que quieres tardar y comprueba si cabe en tu presupuesto sin renunciar a la reserva de emergencia."),
      faq("¿Existe una deducción por ahorrar para la vivienda?", "La deducción estatal por inversión en vivienda habitual para compras posteriores a 2013 desapareció; algunas comunidades mantienen incentivos propios. Consulta la normativa autonómica y la AEAT antes de contar con ello."),
    ],
    fuentes: [F_FGD],
  },

  "comprar-ahora-o-seguir-ahorrando": {
    secciones: [
      s("El dilema real: qué compras cada mes que esperas",
        p("Esperar un año más para reunir más entrada tiene un coste y un beneficio. El coste: pagas un año más de alquiler y pueden cambiar los precios y los tipos. El beneficio: la entrada es mayor, el capital pedido es menor y la reserva es más sólida. No puede saberse de antemano cuál pesa más; sí puede compararse con hipótesis explícitas."),
        tabla("Dos años de espera con ahorro de 600 euros/mes y alquiler de 850 euros", ["Concepto", "Comprar ahora", "Esperar 24 meses"],
          [["Precio de la vivienda", euros(200000), euros(200000)],
           ["Precio si sube un 6 % en 24 meses", "—", euros(212000)],
           ["Entrada del 20 % necesaria", euros(40000), euros(42400)],
           ["Ahorro acumulado adicional", "—", euros(600 * 24)],
           ["Alquiler pagado durante la espera", "—", euros(850 * 24)],
           ["Cuota (TIN 3 %, 30 años) sobre el 80 %", euros(cuota(160000, 3, 30), 0), euros(cuota(169600, 3, 30), 0)]],
          "El 6 % de subida es una hipótesis para el cálculo, no una previsión. Con 0 % o con bajada, la conclusión cambia."),
        p("En este ejemplo, esperar hace que el ahorro adicional (14.400 euros) supere el aumento de entrada (2.400 euros), pero a cambio habrás pagado 20.400 euros de alquiler. Si habrías pagado cuota y gastos de propietario en esos meses, la comparación entre alquilar y poseer matiza el resultado. Para hacerla con tus datos, usa la herramienta de [comprar o alquilar](/guias/comprar-o-alquilar-con-numeros).")),
      s("Señales de que conviene esperar",
        ul("Tu reserva tras la compra sería inferior a tres meses de gastos.", "La cuota supera cómodamente el 35 % de tus ingresos o te deja sin margen de ahorro.", "Tu contrato es reciente o temporal y quieres acumular antigüedad.", "Tienes deudas de consumo caras que cancelar antes.")),
      s("Señales de que esperar no compensa",
        ul("Pagas un alquiler cercano a la cuota que tendrías y ya cumples el ahorro necesario.", "Tu situación laboral es estable y tienes reserva suficiente.", "Hay una vivienda concreta que encaja y el banco ya ha dado una respuesta favorable.", "El plazo de espera depende de un factor que no controlas (por ejemplo, esperar a que bajen los tipos)."),
        p("Intentar acertar el momento del mercado es muy difícil. Es más fiable fijar condiciones propias —reserva, cuota máxima, ahorro mínimo— y comprar cuando se cumplan, no cuando una noticia dé una ilusión de oportunidad.")),
    ],
    faq: [
      faq("¿Es mejor esperar a que bajen los tipos?", "No puede saberse. Una hipoteca variable se ajusta con el euríbor y las fijas pueden renegociarse; decidir solo por una expectativa de tipos es arriesgado. Valora tu capacidad de pago con tipos más altos."),
      faq("¿Qué hago si el banco me aprueba ahora pero me falta reserva?", "Consulta la guía de [preaprobada y aprobada](/guias/hipoteca-preaprobada-aprobada-diferencias): la aprobación no mejora tu colchón. Si la operación te deja sin reserva, plantéate una vivienda más barata o aplaza."),
    ],
  },

  "mas-entrada-o-fondo-emergencia": {
    secciones: [
      s("Dos formas de repartir los mismos 40.000 euros",
        p(`Imagina una vivienda de 200.000 euros con una entrada y un ahorro total de 40.000 euros (sin contar impuestos y gastos, que se pagan aparte). Puedes destinarlo todo a la entrada, o dejar una parte como reserva. Con un TIN hipotético del 3 % a 30 años, esto es lo que cambia:`),
        tabla("Efecto de aportar más o menos entrada", ["Reparto", "Préstamo", "Cuota", "Intereses totales"],
          [[ "35.000 € de entrada + 5.000 € de reserva", 165000 ], ["30.000 € de entrada + 10.000 € de reserva", 170000], ["25.000 € de entrada + 15.000 € de reserva", 175000]].map(([t, c]) => [String(t), euros(c as number), euros(cuota(c as number, 3, 30), 0), euros(r(intereses(c as number, 3, 30)))]),
          "Ilustrativo, sin impuestos ni gastos. Un LTV superior al 80 % puede cambiar el tipo o requerir condiciones adicionales."),
        p(`Cada 5.000 euros más de entrada bajan la cuota unos ${euros(cuota(5000, 3, 30), 0)} al mes. Cada 5.000 euros más de reserva cubren casi tres meses de gastos de 1.800 euros. La reducción de cuota es pequeña; la capacidad de aguantar un imprevisto, grande.`)),
      s("Cómo decidir sin dar demasiado peso a los intereses",
        p("Ahorrar intereses es un beneficio cierto pero lejano. Tener liquidez es un beneficio incierto pero inmediato: si no la necesitas, no ocurre nada; si la necesitas y no la tienes, tendrás que recurrir a financiación más cara o a vender. Por eso, antes de aportar más entrada, revisa si la reserva cubre el número de meses que consideras prudente."),
        ul("**Aporta más entrada** si tu reserva ya cubre el plazo que te hayas fijado y tu ingreso es estable.", "**Conserva reserva** si dependes de un solo ingreso, tienes un contrato inestable o la vivienda puede requerir reformas.", "**Puedes amortizar después:** con una amortización anticipada posterior, también reduces capital; ten en cuenta la compensación que pueda aplicarse (guía de [comisión por amortización anticipada](/guias/comision-amortizacion-anticipada-hipoteca)).")),
      s("La flexibilidad que no aparece en la tabla",
        p("Aportar entrada es una decisión casi irreversible: ese dinero queda en la vivienda. Amortizar más adelante es una decisión que puedes tomar con más información, cuando conozcas tus gastos reales de propietario. Si tu reserva es corta, empieza por reforzarla y destina los excedentes a amortizar poco a poco, usando la [herramienta de amortización anticipada](/herramientas/amortizacion-anticipada) para ver el efecto.")),
    ],
    faq: [
      faq("¿Pierdo condiciones si aporto menos del 20 %?", "Puede ocurrir: una financiación superior al 80 % del valor suele conllevar un estudio más exigente o un tipo más alto. Pregunta qué cambia antes de decidir."),
      faq("¿Cuánto debe cubrir un fondo de emergencia?", "Depende de tu estabilidad. Un punto de partida es entre tres y seis meses de gastos fijos, más si tienes un único ingreso o trabajas por cuenta propia."),
    ],
  },
};
