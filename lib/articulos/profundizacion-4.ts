import { p, s, tabla, ul, ol, faq, F_LCCI, F_BDE_GUIA, euros } from "./base";
import { cuotaMensual, cuadro, sumaIntereses, amortizacionAnticipada, cambioHipoteca } from "../herramientas";
import type { Ampliaciones } from "./profundizacion-tipos";

const cuota = (capital: number, tin: number, anos: number) => cuotaMensual(capital, tin, anos * 12);
const intereses = (capital: number, tin: number, anos: number) => sumaIntereses(cuadro(capital, tin, anos * 12));
const r = (n: number) => Math.round(n / 10) * 10;
const meses = (m: number) => `${Math.floor(m / 12)} años y ${m % 12} meses`;

/** Simula una hipoteca con aportaciones extra periódicas manteniendo la cuota: devuelve meses e intereses. */
function conExtras(capital: number, tin: number, mesesTotal: number, extra: (mes: number) => number) {
  const cu = cuotaMensual(capital, tin, mesesTotal);
  const t = tin / 1200;
  let saldo = capital, m = 0, int = 0;
  while (saldo > 0.005 && m < mesesTotal + 1) {
    m++;
    const i = saldo * t; int += i;
    saldo -= Math.min(saldo, cu - i);
    const e = Math.min(saldo, extra(m)); saldo -= e;
  }
  return { meses: m, intereses: int };
}

const F_COMISION = { label: "Banco de España: compensación por amortización anticipada (hipotecas)", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/vidahipoteca/Reembolso_anticipado.html" };

/** Cuarto lote: amortización, plazo y cambio de hipoteca. */
export const AMPLIACIONES_4: Ampliaciones = {
  "ampliar-plazo-hipoteca-reducir-cuota": {
    secciones: [
      s("Cuánto baja la cuota y cuánto sube el coste",
        p("Ampliar el plazo reduce la cuota de forma inmediata, pero deja el capital pendiente durante más tiempo y genera más intereses. Es una herramienta para ganar aire en un periodo de dificultad, no una forma de abaratar la hipoteca. Con 140.000 euros pendientes, un TIN del 3 % y 22 años restantes, esto es lo que ocurre al pasar a 30:"),
        tabla("140.000 euros pendientes al 3 %", ["Plazo restante", "Cuota", "Intereses hasta el final", "Variación del coste"],
          [22, 26, 30].map(a => [`${a} años`, euros(cuota(140000, 3, a), 0), euros(r(intereses(140000, 3, a))), a === 22 ? "—" : "+" + euros(r(intereses(140000, 3, a) - intereses(140000, 3, 22)))]),
          "Tipo constante. En una hipoteca variable, la cuota futura dependerá del índice. La edad máxima al final del plazo la determina cada entidad."),
        p(`Pasar de 22 a 30 años baja la cuota en unos ${euros(cuota(140000, 3, 22) - cuota(140000, 3, 30), 0)} al mes, a cambio de unos ${euros(r(intereses(140000, 3, 30) - intereses(140000, 3, 22)))} más de intereses. Para quien pasa por un bache temporal, puede ser un precio razonable; para quien solo quiere gastar más, no lo es.`)),
      s("Qué necesitas para pedirlo y qué te pueden cobrar",
        ul("Es una modificación del contrato (novación): el banco debe aceptarla y se formaliza ante notario e inscripción registral.", "Pueden existir gastos de formalización y una comisión; la ley fija límites a las compensaciones, pero no obliga al banco a conceder el cambio. Pide el desglose por escrito.", "La entidad estudiará de nuevo tu solvencia y tu edad: el plazo máximo depende de cada una.", "Si tienes fiadores o más titulares, normalmente también deben dar su consentimiento."),
        p("Si no puedes pagar y el problema es serio, antes de ampliar el plazo consulta la guía de [qué hacer si no puedes pagar](/guias/que-hacer-si-no-puedes-pagar-hipoteca), que explica otras medidas de protección y reestructuración.")),
      s("Alternativas a ampliar el plazo",
        ol("Pedir una carencia temporal de capital (comprueba cómo funciona en la guía de [carencia inicial](/guias/hipoteca-carencia-inicial)).", "Subrogar o cambiar la hipoteca a otro banco con mejores condiciones, si compensa tras los costes (usa la herramienta [¿compensa cambiar de hipoteca?](/herramientas/cambiar-hipoteca-compensa)).", "Reducir otros gastos o deudas más caras antes de tocar la hipoteca.", "Amortizar parte con ahorros y reducir cuota, si tienes liquidez suficiente (ver [amortizar: cuota o plazo](/guias/amortizar-hipoteca-cuota-o-plazo)).")),
    ],
    faq: [
      faq("¿Puedo ampliar el plazo cuando quiera?", "No existe un derecho general. Es un acuerdo con el banco; puede aceptarlo o no, y dependerá de tu edad, tus ingresos y la situación de la hipoteca."),
      faq("¿Ampliar el plazo afecta a mi historial?", "Una novación acordada no supone por sí misma un impago. Aun así, la entidad puede analizar la operación de modo distinto si has tenido retrasos."),
    ],
    fuentes: [F_LCCI],
  },

  "amortizar-10000-euros-hipoteca": {
    secciones: [
      s("Dos formas de aplicar los mismos 10.000 euros",
        (() => {
          const a0 = amortizacionAnticipada({ capitalPendiente: 120000, tin: 3.2, anosRestantes: 22, importe: 10000, comision: 0 });
          return tabla("120.000 euros pendientes al 3,2 % y 22 años restantes, sin comisión", ["Concepto", "No amortizar", "Reducir plazo", "Reducir cuota"],
            [["Cuota mensual", euros(a0.cuotaActual, 0), euros(a0.reducirPlazo.cuota, 0), euros(a0.reducirCuota.cuota, 0)],
             ["Plazo restante", meses(a0.mesesActuales), meses(a0.reducirPlazo.meses), meses(a0.reducirCuota.meses)],
             ["Intereses hasta el final", euros(r(a0.interesesActuales)), euros(r(a0.reducirPlazo.intereses)), euros(r(a0.reducirCuota.intereses))],
             ["Ahorro de intereses", "—", euros(r(a0.reducirPlazo.ahorroBruto)), euros(r(a0.reducirCuota.ahorroBruto))]],
            "Tipo constante. En una hipoteca variable, el resultado cambiará con el índice.");
        })(),
        p("Mantener la cuota y acortar el plazo ahorra más intereses, porque el capital se reduce antes. Bajar la cuota conserva el plazo y libera flujo mensual, útil si tu prioridad es el margen del mes. Ninguna opción es mejor en abstracto: depende de qué necesitas.")),
      s("El efecto de una comisión",
        (() => {
          const cin = amortizacionAnticipada({ capitalPendiente: 120000, tin: 3.2, anosRestantes: 22, importe: 10000, comision: 0.25 });
          const cin2 = amortizacionAnticipada({ capitalPendiente: 120000, tin: 3.2, anosRestantes: 22, importe: 10000, comision: 0.15 });
          return tabla("Comisión sobre los 10.000 euros amortizados (reduciendo plazo)", ["Comisión", "Importe", "Ahorro neto de intereses"],
            [["0 %", euros(0), euros(r(cin.reducirPlazo.ahorroBruto))], ["0,15 %", euros(15), euros(r(cin2.reducirPlazo.ahorroNeto))], ["0,25 %", euros(25), euros(r(cin.reducirPlazo.ahorroNeto))]],
            "Las compensaciones máximas dependen del tipo de hipoteca y de la antigüedad. Consulta tu contrato.");
        })(),
        p("En hipotecas variables, la ley fija un máximo del 0,25 % del capital amortizado durante los tres primeros años, o del 0,15 % durante los cinco primeros, según lo pactado. Incluso con esa comisión, el ahorro de intereses suele ser mucho mayor; lo importante es incluirla en tu cálculo y comprobar qué importe te cobran.")),
      s("Antes de amortizar, comprueba tu liquidez",
        ul("Conserva la reserva de emergencia: amortizar con el dinero del colchón te deja sin red.", "Mira si tienes deudas más caras que cancelar antes, como un préstamo personal o una tarjeta; la guía [amortizar hipoteca o préstamo personal](/guias/amortizar-hipoteca-o-prestamo-personal) las compara.", "Pide el cálculo exacto del banco con la comisión antes de ordenar la operación.", "Solicita que quede por escrito si se reduce cuota o plazo."),
        p("Puedes simular tu caso con la [herramienta de amortización anticipada](/herramientas/amortizacion-anticipada) y, después, comprobar que el banco la aplica correctamente (consulta [cómo verificar una amortización](/guias/amortizacion-anticipada-comprobar-aplicacion)).")),
    ],
    faq: [
      faq("¿Es mejor reducir cuota o plazo?", "Si priorizas ahorrar intereses, reducir plazo. Si priorizas tener más margen mensual, reducir cuota. Puedes decidirlo en cada amortización."),
      faq("¿Cuánto tarda el banco en aplicar la amortización?", "Depende de la entidad y del medio. Pide el justificante y comprueba el cuadro de amortización actualizado en el siguiente recibo."),
    ],
    fuentes: [F_COMISION, F_LCCI],
  },

  "amortizar-hipoteca-mensual-o-anual": {
    secciones: [
      s("La misma cantidad, dos calendarios",
        (() => {
          const base = conExtras(150000, 3, 300, () => 0);
          const mensual = conExtras(150000, 3, 300, () => 100);
          const anual = conExtras(150000, 3, 300, m => (m % 12 === 0 ? 1200 : 0));
          return tabla("150.000 euros al 3 % a 25 años, con 1.200 euros extra al año", ["Estrategia", "Duración", "Intereses totales", "Ahorro frente a no amortizar"],
            [["Sin amortizar", meses(base.meses), euros(r(base.intereses)), "—"],
             ["100 euros extra cada mes", meses(mensual.meses), euros(r(mensual.intereses)), euros(r(base.intereses - mensual.intereses))],
             ["1.200 euros extra una vez al año (último mes)", meses(anual.meses), euros(r(anual.intereses)), euros(r(base.intereses - anual.intereses))]],
            "Se mantiene la cuota y se acorta el plazo; sin comisiones. Una hipoteca variable cambiará el resultado.");
        })(),
        p("Amortizar antes reduce intereses porque el capital baja antes. La diferencia entre amortizar cada mes o cada año con el mismo dinero total es pequeña comparada con la de empezar pronto o tarde. Lo que más importa es la constancia y, sobre todo, que ello no te deje sin reserva.")),
      s("Qué conviene más según tu situación",
        ul("**Mensual:** ordena el hábito y evita gastar el dinero antes de llegar a final de año. Puede generar más operaciones, y si hay comisión por cada una, conviene calcularlo.", "**Anual:** encaja con pagas extra o bonus; permite hacer una sola operación y comprobarla bien.", "**Variable según el año:** amortiza cuando tengas excedente después de mantener la reserva."),
        p("Mira si tu contrato cobra comisión y si fija un importe mínimo por amortización; algunas entidades limitan el número de operaciones sin coste. La [comisión de amortización anticipada](/guias/comision-amortizacion-anticipada-hipoteca) tiene límites legales que debes conocer.")),
      s("Un plan práctico en tres pasos",
        ol("Fija una cantidad que puedas mantener sin tocar tu reserva.", "Simula el efecto con la [herramienta](/herramientas/amortizacion-anticipada) y decide si prefieres acortar plazo o bajar cuota.", "Después de cada operación, pide el justificante y revisa el cuadro actualizado.")),
    ],
    faq: [
      faq("¿Compensa amortizar si el tipo de mi hipoteca es bajo?", "El ahorro es menor cuanto más bajo es el tipo, y puede haber alternativas mejores para ese dinero. Compara con otras deudas o con la rentabilidad neta de tu ahorro; la guía [amortizar o conservar el ahorro](/guias/amortizar-hipoteca-o-conservar-ahorro) lo desarrolla."),
      faq("¿Puedo amortizar cualquier importe?", "Depende de las condiciones del contrato. Revisa si hay importes mínimos o límites en la escritura."),
    ],
    fuentes: [F_LCCI],
  },

  "amortizar-hipoteca-o-prestamo-personal": {
    secciones: [
      s("La regla del tipo más caro",
        p("Si tienes un dinero para cancelar deuda, la primera pregunta es qué deuda te cuesta más por euro pendiente. Un préstamo personal suele tener un tipo bastante superior al de una hipoteca, por lo que cada euro dedicado a cancelarlo evita más intereses. Hay excepciones, pero como punto de partida es una buena guía."),
        (() => {
          const capital = 8000, tin = 8, cuotas = 36;
          const cuotaP = cuotaMensual(capital, tin, cuotas);
          const interesP = cuotaP * cuotas - capital;
          const compensacion = capital * 0.01;
          const hip = amortizacionAnticipada({ capitalPendiente: 120000, tin: 3, anosRestantes: 22, importe: 8000, comision: 0 });
          return tabla("8.000 euros disponibles: ¿préstamo personal al 8 % o hipoteca al 3 %?", ["Concepto", "Cancelar préstamo personal", "Amortizar hipoteca"],
            [["Deuda a la que se aplica", euros(8000) + " (quedan 36 cuotas)", euros(8000) + " de capital hipotecario"],
             ["Intereses que evitas", euros(r(interesP)), euros(r(hip.reducirPlazo.ahorroBruto))],
             ["Compensación por reembolso (1 % en consumo)", euros(compensacion), "Según contrato (0 % en el ejemplo)"],
             ["Cuota que liberas", euros(cuotaP, 0) + " al mes", "Ninguna si acortas plazo"],
             ["Ahorro neto aproximado", euros(r(interesP - compensacion)), euros(r(hip.reducirPlazo.ahorroNeto))]],
            "Ejemplo con tipos inventados. Los intereses del préstamo se calculan como cuota por número de cuotas menos capital; el reembolso anticipado puede liquidar menos intereses según el contrato.");
        })(),
        p("En este caso, cancelar el préstamo personal ahorra intereses por una parte y libera una cuota mensual por otra. La hipoteca, aunque ahorra intereses a largo plazo, tiene un efecto mucho menor por euro. Por eso la conclusión habitual es empezar por la deuda más cara.")),
      s("Qué más debes mirar antes de decidir",
        ul("**La compensación por reembolso anticipado** del préstamo de consumo: la ley limita el 1 % si queda más de un año y el 0,5 % si queda menos.", "**La liquidez:** si cancelas y te quedas sin ahorro, un imprevisto puede obligarte a pedir de nuevo financiación cara.", "**El efecto sobre tu capacidad:** una cuota menos mejora tu esfuerzo mensual de cara a futuras operaciones, como un cambio de hipoteca.", "**Otras obligaciones:** tarjetas con intereses elevados deberían ir primero."),
        p("La herramienta de [amortización anticipada](/herramientas/amortizacion-anticipada) ayuda a medir la parte hipotecaria. Para la otra, solicita al prestamista el importe de cancelación a una fecha concreta.")),
      s("Cuándo la hipoteca puede ir primero",
        p("Si el préstamo personal tiene un tipo parecido al de la hipoteca, o está a punto de terminar, el ahorro de cancelarlo es pequeño. También si la hipoteca es variable y prevés que el tipo suba, o si necesitas liberar cuota hipotecaria para un cambio de condiciones. Haz los números con tus datos en lugar de aplicar una norma universal.")),
    ],
    faq: [
      faq("¿Siempre debo cancelar primero el préstamo personal?", "Si su tipo es más alto y el coste de cancelación es razonable, suele ser lo más eficiente. Comprueba la compensación y tu liquidez."),
      faq("¿Y si tengo una tarjeta revolving?", "Normalmente es la primera deuda a cancelar por su coste. Mira la guía de [hipoteca y tarjeta revolving](/guias/hipoteca-deuda-tarjeta-revolving)."),
    ],
    fuentes: [{ label: "BOE: Ley 16/2011 de contratos de crédito al consumo (reembolso anticipado)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2011-10970" }, F_LCCI],
  },

  "amortizar-hipoteca-o-conservar-ahorro": {
    secciones: [
      s("Lo que rinde cada euro en cada destino",
        p("Amortizar es un ahorro de intereses seguro: si pagas el 3 %, cada euro que cancelas te evita pagar el 3 % anual sobre ese euro. Conservar el dinero puede generar una rentabilidad, pero tributa y puede ser variable. La comparación honesta debe hacerse sobre rentabilidad neta de impuestos."),
        tabla("10.000 euros durante un año (hipótesis simplificadas)", ["Destino", "Resultado bruto", "Impuesto supuesto", "Resultado neto"],
          [["Amortizar con TIN del 3 %", euros(300), "No tributa", euros(300)],
           ["Depósito al 2 % bruto", euros(200), "19 % de los intereses: " + euros(38), euros(162)],
           ["Cuenta sin remunerar", euros(0), "—", euros(0)]],
          "El primer tramo de la base del ahorro tributa al 19 %, y los tramos superiores a tipos más altos hasta el 28 %. Las rentabilidades de ejemplo no son ofertas."),
        p("En el ejemplo, amortizar rinde más que el depósito, pero cierra una puerta: el dinero amortizado no puede recuperarse si lo necesitas. La rentabilidad no es el único criterio.")),
      s("La liquidez como parte del cálculo",
        p("Si amortizas dinero que necesitarías en un imprevisto, lo mejor que puedes hacer con la hipoteca es mantenerla, no cancelarla. Un euro en tu cuenta puede cubrir una avería; un euro amortizado reduce deuda, pero no paga un taller. Si no tienes reserva de emergencia, esa debe ser tu primera prioridad; la guía [¿entrada o fondo de emergencia?](/guias/mas-entrada-o-fondo-emergencia) detalla la lógica."),
        ul("**Amortiza** el excedente por encima de la reserva y de otros objetivos a corto plazo.", "**Conserva** el dinero que vas a necesitar en menos de dos o tres años: reforma, coche, estudios.", "**Divide:** una parte a reserva, otra a amortizar de forma gradual.")),
      s("Qué cambia con el tipo de hipoteca",
        p("Con una hipoteca fija, el ahorro de intereses es conocido. Con una variable, depende del índice futuro: si sube, amortizar es más rentable; si baja, menos. Con una hipoteca mixta, importa en qué tramo estés. Consulta la guía de [fija, variable o mixta](/guias/hipoteca-fija-variable-mixta) para recordar cómo funciona cada una.")),
    ],
    faq: [
      faq("¿Es mejor invertir que amortizar?", "Invertir añade riesgo y requiere conocimiento; amortizar es un ahorro seguro, equivalente al tipo de la hipoteca. Si invertir, hazlo con dinero que no necesites y con asesoramiento."),
      faq("¿Pierdo la desgravación al amortizar?", "Para compras recientes no existe una deducción estatal general por vivienda habitual; algunas comunidades mantienen ventajas propias. Comprueba tu caso en la administración tributaria."),
    ],
  },

  "cambiar-hipoteca-vender-pronto": {
    secciones: [
      s("El punto de equilibrio: cuántos meses necesitas",
        (() => {
          const c = cambioHipoteca({ capitalPendiente: 140000, tinActual: 3.6, anosRestantes: 24, tinNuevo: 2.8, comision: 0.15, otrosCostes: 1500 });
          return tabla("Cambio hipotético: de 3,6 % a 2,8 % con 140.000 euros pendientes", ["Concepto", "Valor"],
            [["Ahorro mensual de cuota", euros(c.ahorroMensual, 0)], ["Costes de cambio (comisión del 0,15 % y otros gastos)", euros(c.costes, 0)], ["Meses para recuperar los costes", c.mesesRecuperar ? `${c.mesesRecuperar} meses` : "—"], ["Ahorro de intereses hasta el final", euros(r(c.ahorroIntereses))], ["Ahorro neto si mantienes la hipoteca todo el plazo", euros(r(c.ahorroNeto))]],
            "Datos inventados. Los costes reales dependen de cada entidad y de la operación (subrogación o novación).");
        })(),
        p("Si vas a vender antes de llegar a ese punto de equilibrio, el cambio no compensa. Si vendes después, el ahorro acumulado hasta ese momento supera los costes. La clave es la expectativa realista de cuánto tiempo mantendrás la vivienda, no el ahorro total hasta el final del plazo, que tal vez no llegues a ver.")),
      s("Qué más cambia cuando vendes pronto",
        ul("**La cancelación al vender:** el capital pendiente se paga con el precio de venta; las condiciones de la hipoteca sirven hasta ese momento.", "**La compensación por amortización anticipada** puede aplicarse al cancelar, especialmente en los primeros años de una hipoteca nueva. Revisa tu contrato.", "**El tipo de la nueva hipoteca en la vivienda siguiente:** quizá te interese mantener la actual para trasladarla, si el banco lo permite, o negociar una nueva con mejores condiciones."),
        p("Consulta la guía de [vender por menos de la hipoteca pendiente](/guias/vender-vivienda-menos-hipoteca-pendiente) si puede haber un desfase entre el precio esperado y la deuda, y la de [cancelar una hipoteca en el Registro](/guias/cancelar-hipoteca-registro-propiedad) para el trámite posterior.")),
      s("Cómo decidir en tres pasos",
        ol("Estima con honestidad cuántos años mantendrás la vivienda: cuanto menos seguro, más conservador debes ser.", "Calcula el punto de equilibrio con la herramienta [¿compensa cambiar de hipoteca?](/herramientas/cambiar-hipoteca-compensa).", "Pide a tu banco actual una oferta de mejora antes de cambiar; a veces ajustan condiciones sin los costes de un cambio.")),
    ],
    faq: [
      faq("¿Compensa cambiar si vendo en 3 años?", "Solo si el ahorro acumulado en esos años supera los costes del cambio. Con ahorros pequeños y costes altos, no suele compensar."),
      faq("¿Puedo llevarme mi hipoteca a otra vivienda?", "Depende de la entidad: algunas ofrecen cambiar la garantía a otro inmueble (novación), otras exigen cancelar y contratar de nuevo. Pregúntalo antes de decidir."),
    ],
  },

  "amortizacion-anticipada-comprobar-aplicacion": {
    secciones: [
      s("Los cuatro datos que debes verificar después de amortizar",
        ol("**Capital pendiente:** debe ser igual al anterior menos lo amortizado, sin contar los intereses devengados hasta la fecha de la operación.", "**Cuota o plazo según tu elección:** si pediste reducir cuota, la cuota baja y el plazo se mantiene; si pediste reducir plazo, ocurre lo contrario.", "**Comisión cobrada:** debe corresponder al porcentaje pactado y no superar el máximo legal.", "**Fecha de efecto:** la amortización se aplica desde una fecha concreta; los intereses entre la última cuota y esa fecha se liquidan aparte."),
        p("Pide siempre el justificante de la operación y un cuadro de amortización actualizado. Con esos dos documentos puedes comprobar el resultado sin depender de la memoria.")),
      s("Cómo reconstruir el cálculo esperado",
        (() => {
          const a0 = amortizacionAnticipada({ capitalPendiente: 120000, tin: 3.2, anosRestantes: 22, importe: 10000, comision: 0.25 });
          return tabla("Comprobación con datos del ejemplo (120.000 euros, 3,2 %, 22 años; amortizas 10.000)", ["Dato", "Resultado esperado"],
            [["Capital tras amortizar", euros(110000)], ["Comisión del 0,25 % sobre 10.000", euros(a0.reducirCuota.comision)], ["Cuota anterior", euros(a0.cuotaActual, 2)], ["Cuota nueva si reduces cuota", euros(a0.reducirCuota.cuota, 2)], ["Plazo nuevo si reduces plazo", meses(a0.reducirPlazo.meses)]],
            "Pequeñas diferencias de pocos euros pueden deberse a los días transcurridos entre cuotas y a la base de cálculo. Una diferencia grande requiere explicación.");
        })(),
        p("Para un cálculo propio con tus datos usa el [cuadro de amortización](/herramientas/cuadro-amortizacion-hipoteca) o la [herramienta de amortización anticipada](/herramientas/amortizacion-anticipada). Si el banco aplica una base de 360 o 365 días, los intereses pueden variar ligeramente; la guía de [bases 360 y 365](/guias/intereses-hipoteca-base-360-365) lo explica.")),
      s("Si algo no cuadra",
        ul("Pide por escrito el cálculo detallado de la operación: capital, tipo, plazo y fecha de efecto.", "Compara con tu estimación y anota la diferencia concreta.", "Reclama primero al servicio de atención al cliente de la entidad y, si no responde o no resuelve, acude al Banco de España; la guía de [reclamar al banco](/guias/reclamar-banco-hipoteca) explica cómo preparar la reclamación.", "No dejes pasar mucho tiempo: cuanto antes detectes un error, más fácil es corregirlo.")),
    ],
    faq: [
      faq("¿Por qué la cuota nueva no coincide exactamente con mi cálculo?", "Puede deberse a cómo se computan los días de intereses, a la fecha de efecto o a que el banco recalcula con el tipo vigente en la revisión. Pide el detalle antes de concluir que hay un error."),
      faq("¿Cuánto tarda en reflejarse una amortización?", "Depende de la entidad y de la forma de ordenarla. Comprueba el siguiente recibo y solicita el justificante de la operación."),
    ],
    fuentes: [F_COMISION],
  },
};
