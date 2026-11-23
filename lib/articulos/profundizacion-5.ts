import { p, s, tabla, ul, ol, faq, F_LCCI, F_LAU, F_SEGURO, F_HERENCIA, F_CIVIL, F_RECLAMAR, euros } from "./base";
import { cuotaMensual, pendienteTras } from "../herramientas";
import type { Ampliaciones } from "./profundizacion-tipos";

const cuota = (capital: number, tin: number, anos: number) => cuotaMensual(capital, tin, anos * 12);
const F_CERO = { label: "Banco de España: certificado de deuda cero y cancelación registral", url: "https://clientebancario.bde.es/pcb/es/blog/es-necesaria-una-nota-simple-para-tramitar-la-cancelacion-registral-de-la-hipoteca-.html" };
const F_REVISION = { label: "Banco de España: calcula la nueva cuota de tu hipoteca", url: "https://clientebancario.bde.es/pcb/es/blog/calcula-la-nueva-cuota-de-tu-hipoteca.html" };

/** Quinto lote: durante la hipoteca y situaciones sobrevenidas. */
export const AMPLIACIONES_5: Ampliaciones = {
  "revision-hipoteca-anual-semestral": {
    secciones: [
      s("Cómo se calcula una revisión, paso a paso",
        p("Una revisión no recalcula desde cero el préstamo: aplica un nuevo tipo al capital que queda y a los meses que faltan. Con tres datos puedes reproducirla: el capital pendiente en la fecha de revisión, el nuevo tipo (índice más diferencial) y el número de cuotas restantes."),
        (() => {
          const pend = pendienteTras(150000, 3, 360, 12);
          return tabla("Primera revisión de una hipoteca de 150.000 euros a 30 años (ejemplo)", ["Paso", "Dato", "Resultado"],
            [["1. Cuota inicial al 3,0 %", "150.000 € a 360 meses", euros(cuota(150000, 3, 30), 2)],
             ["2. Capital pendiente tras 12 cuotas", "Cuadro de amortización", euros(pend, 0)],
             ["3. Nuevo tipo hipotético tras la revisión", "Índice + diferencial = 3,6 %", "3,6 %"],
             ["4. Nueva cuota", "Pendiente a 348 meses al 3,6 %", euros(cuotaMensual(pend, 3.6, 348), 2)],
             ["Variación mensual", "", "+" + euros(cuotaMensual(pend, 3.6, 348) - cuota(150000, 3, 30), 2)]],
            "Tipos inventados para mostrar el método. La subida o bajada real depende del índice y del diferencial de tu contrato.");
        })(),
        p("Con revisión semestral repetirías este cálculo cada seis meses; con la anual, cada doce. La diferencia es cuándo se traslada el movimiento del índice a tu cuota, no si lo hace.")),
      s("Qué comprobar antes de la próxima revisión",
        ol("La **fecha de revisión** según la escritura y la fecha en que te comunican la nueva cuota.", "El **índice y el mes de referencia** que se aplican, y si hay un desfase respecto de la fecha.", "El **diferencial** y las bonificaciones vigentes.", "El **capital pendiente y los meses restantes** en tu cuadro actualizado.", "Si el contrato incluye algún **límite a la variación del tipo** (techo o similar), que conste en la escritura; en préstamos a tipo variable, la normativa actual no permite cláusulas suelo."),
        p("Si el banco te comunica la nueva cuota con anticipación, aprovecha para recalcularla y preguntar cualquier diferencia antes de que se cargue. La [herramienta de cuadro de amortización](/herramientas/cuadro-amortizacion-hipoteca) te ayuda a hacerlo.")),
      s("Un calendario para no olvidar nada",
        ul("Anota en tu agenda la fecha de revisión y un recordatorio unas semanas antes.", "Guarda la comunicación de cada revisión: sirve para comparar si el índice se ha aplicado bien.", "Si prevés tensión de caja, reserva el importe de una posible subida: en una hipoteca de 150.000 euros a 30 años, cada punto de subida del tipo supone alrededor de 1.000 euros más al año.")),
    ],
    faq: [
      faq("¿Puede el banco cambiar la periodicidad de la revisión?", "No unilateralmente: debe constar en el contrato. Cualquier cambio requiere una novación aceptada por ambas partes."),
      faq("¿Qué pasa con los meses de plazo al subir la cuota?", "En una revisión ordinaria el plazo suele mantenerse y cambia la cuota, salvo que el contrato prevea otro mecanismo. Compruébalo en tu escritura."),
    ],
    fuentes: [F_REVISION],
  },

  "euribor-baja-cuota-no-baja": {
    secciones: [
      s("Una línea temporal con números inventados",
        p("Imagina una hipoteca que se revisa cada 12 meses con el euríbor a 12 meses de dos meses antes de la fecha de revisión, más 0,9 puntos. El índice cambia todos los meses, pero tu cuota solo lo recoge en la fecha de revisión, con el valor de referencia de ese momento."),
        tabla("Qué ve el cliente y qué aplica el contrato", ["Momento", "Lo que dice el titular de prensa", "Lo que aplica tu contrato"],
          [["Enero", "El euríbor baja al 2,4 %", "Nada: aún no toca revisar"],
           ["Marzo", "El euríbor baja al 2,2 %", "Nada: sigues con el tipo de la revisión anterior"],
           ["Mayo (fecha de revisión)", "El euríbor está al 2,3 %", "Se toma el valor de referencia de marzo: 2,2 % + 0,9 = 3,1 %"],
           ["Julio", "El euríbor sube al 2,5 %", "Nada: el tipo no se mueve hasta la próxima revisión"]],
          "Ejemplo inventado: tu escritura puede usar otro índice, otro desfase y otra periodicidad."),
        p("Este tipo de desfase explica gran parte de las dudas. Una bajada del índice hoy se notará, si procede, en la próxima revisión, y siempre con el dato que tu contrato defina.")),
      s("Si el índice bajó y tu cuota subió o se mantuvo",
        ul("**La revisión anterior era anterior a la bajada:** tu tipo refleja el índice de hace doce meses.", "**Se perdió una bonificación:** un cambio en productos vinculados puede subir el diferencial aunque baje el índice.", "**El plazo restante se ha acortado o el capital cambió:** una amortización o un cambio de condiciones altera la cuota.", "**El recibo incluye otros conceptos:** seguros, comisiones de mantenimiento o gastos que no son parte de la cuota del préstamo."),
        p("La guía de [qué euríbor utiliza tu hipoteca](/guias/euribor-utilizado-revision-hipoteca) ayuda a localizar la referencia exacta, y la de [error en el recibo](/guias/error-recibo-hipoteca), a distinguir entre una diferencia explicable y un posible error.")),
      s("Cómo pedir una explicación útil al banco",
        ol("Solicita por escrito el índice, el valor y la fecha utilizados en tu última revisión.", "Pide el tipo resultante, el capital pendiente y los meses restantes aplicados.", "Reproduce el cálculo con esos datos; si no coincide, indica la diferencia concreta.", "Si la respuesta no es satisfactoria, sigue el procedimiento de reclamación descrito en la guía de [reclamar al banco](/guias/reclamar-banco-hipoteca).")),
    ],
    faq: [
      faq("¿El banco está obligado a bajar la cuota cuando baja el euríbor?", "Está obligado a aplicar lo que dice el contrato, con la referencia y las fechas que fije. No hay un derecho a que la cuota siga el índice en tiempo real."),
      faq("¿Puedo pedir que revisen mi hipoteca antes de la fecha?", "Solo si el contrato lo permite o el banco lo acepta como modificación. Pregunta por una novación, valorando sus costes."),
    ],
    fuentes: [F_REVISION],
  },

  "dejar-domiciliar-nomina-hipoteca": {
    secciones: [
      s("Qué pasa con el tipo si pierdes la bonificación",
        p("Domiciliar la nómina suele ser una de las condiciones que reducen el tipo de la hipoteca. Si dejas de cumplirla, el banco puede aplicar el tipo sin bonificar desde la siguiente revisión o comprobación, siempre que el contrato lo prevea. La cuota no sube por capricho de la entidad: depende de lo que firmaste."),
        tabla("Efecto de perder 0,5 puntos en una hipoteca de 140.000 euros a 25 años", ["Situación", "TIN", "Cuota", "Diferencia"],
          [["Con bonificación", "2,6 %", euros(cuota(140000, 2.6, 25), 0), "—"], ["Sin bonificación", "3,1 %", euros(cuota(140000, 3.1, 25), 0), "+" + euros(cuota(140000, 3.1, 25) - cuota(140000, 2.6, 25), 0) + " al mes"]],
          "Ejemplo inventado. La diferencia mensual se mantiene mientras no recuperes la bonificación, y se suma al coste total.")),
      s("Qué comprobar antes de cambiar de banco o de nómina",
        ol("Busca en la escritura y en la FEIN la cláusula de bonificación: qué productos, qué importe mínimo de nómina y cada cuánto se comprueba.", "Averigua cuándo se verifica el cumplimiento (trimestral, semestral, anual) y desde cuándo cambia el tipo.", "Pregunta si existe un plazo de cura para volver a cumplir sin penalización.", "Calcula cuánto cuesta perder la bonificación frente a lo que ganarías con otro banco, usando la [calculadora de TAE](/herramientas/calculadora-tae-hipoteca).", "Si cambias de empresa, valora domiciliar la nueva nómina antes de la fecha de comprobación para no perder el beneficio.")),
      s("Alternativas si la nueva nómina no se puede domiciliar",
        ul("Negociar con el banco una condición equivalente (otro ingreso, una domiciliación de recibos).", "Valorar el cambio de hipoteca con la herramienta [¿compensa cambiar?](/herramientas/cambiar-hipoteca-compensa), si el sobrecoste es relevante.", "Preguntar por el efecto en otras bonificaciones asociadas, como seguros o tarjetas."),
        p("La guía de [productos vinculados y bonificaciones](/guias/productos-vinculados-bonificaciones-hipoteca) explica por qué estas condiciones existen y cómo la ley las trata.")),
    ],
    faq: [
      faq("¿El banco puede subir el tipo sin avisarme?", "Debe aplicar lo previsto en el contrato y comunicarte el cambio de condiciones en la forma pactada. Si no te avisan o el cálculo no coincide, pide explicaciones por escrito."),
      faq("¿Cuánto tiempo tengo para volver a domiciliar la nómina?", "Depende de la cláusula y de la entidad. Pregunta si existe un plazo y si el tipo bonificado se recupera retroactivamente."),
    ],
    fuentes: [F_LCCI],
  },

  "vender-vivienda-menos-hipoteca-pendiente": {
    secciones: [
      s("La aritmética de una venta con pérdida",
        p("Si vendes por menos de lo que debes, la diferencia sigue siendo una deuda: el banco no cancela la hipoteca mientras no cobre todo el capital pendiente, salvo que acepte una quita que se pacte expresamente. Además, vender cuesta dinero: comisión de la inmobiliaria si la hay, cancelación registral y otros gastos."),
        tabla("Ejemplo de venta con déficit", ["Concepto", "Importe"],
          [["Precio de venta", euros(180000)], ["Capital hipotecario pendiente", euros(195000)], ["Gastos de venta y cancelación (supuestos)", euros(4500)], ["Faltan para cancelar la hipoteca", euros(195000 - 180000 + 4500)]],
          "Cifras inventadas. Los gastos reales dependen de comisiones, notaría, registro y otras partidas."),
        p("En este caso tendrías que aportar unos 19.500 euros para poder entregar la vivienda libre de cargas, o llegar a un acuerdo con el banco sobre la parte restante.")),
      s("Las opciones, de menos a más complejas",
        ol("**Aportar la diferencia** con ahorros o con un préstamo personal. Es lo más sencillo, pero requiere liquidez.", "**Negociar con el banco** una venta con cancelación parcial: el banco puede aceptar una quita o convertir la diferencia en un préstamo personal aparte, con sus propias condiciones.", "**Esperar y mejorar** el precio o la situación si no hay urgencia, evaluando el coste de mantener la hipoteca.", "**Alquilar** la vivienda mientras tanto, si el contrato y el banco lo permiten (consulta [alquilar una vivienda hipotecada](/guias/alquilar-vivienda-hipotecada)).", "**Buscar ayuda de protección** si tu situación económica es vulnerable: existen mecanismos y procedimientos para hogares en riesgo, que debes consultar con un profesional o los servicios sociales de tu municipio.")),
      s("Impuestos y trámites que acompañan a una venta",
        ul("**Plusvalía municipal:** si la venta se produce con pérdida, en general no hay incremento de valor gravable, pero comprueba el criterio de tu ayuntamiento.", "**IRPF:** una venta con pérdida puede generar una pérdida patrimonial cuyo tratamiento depende de tu caso; consulta a un asesor fiscal.", "**Cancelación registral:** una vez pagada la deuda, hay que cancelar la hipoteca en el Registro; la guía de [cancelar hipoteca](/guias/cancelar-hipoteca-registro-propiedad) explica el trámite.", "**Certificado de deuda:** pide al banco el importe exacto de cancelación a una fecha concreta antes de firmar la venta."),
        p("Si has comprado hace poco y el cambio de precio es grande, revisa también la guía de [cambiar de hipoteca si vendes pronto](/guias/cambiar-hipoteca-vender-pronto) para entender el efecto de los costes.")),
    ],
    faq: [
      faq("¿Puedo vender si debo más de lo que vale la casa?", "Sí, pero para entregarla sin cargas necesitas cancelar la deuda o llegar a un acuerdo con el banco sobre la diferencia. Sin ese acuerdo, el comprador no recibirá la vivienda libre de hipoteca."),
      faq("¿El banco puede perdonar la diferencia?", "Puede hacerlo si lo acepta, pero no está obligado. Cuando existe un acuerdo, exige que conste por escrito y que se cancele la hipoteca."),
    ],
    fuentes: [F_CIVIL],
  },

  "fallecimiento-titular-hipoteca": {
    secciones: [
      s("Los primeros días: qué hacer y en qué orden",
        ol("Obtén el **certificado de defunción** y, pasados unos días, los certificados de últimas voluntades y de contratos de seguros de cobertura de fallecimiento en el Ministerio de Justicia.", "Revisa si la hipoteca tiene un **seguro de vida** vinculado y comunica el siniestro a la aseguradora en el plazo previsto en la póliza; la ley fija, salvo pacto, siete días para comunicarlo una vez conocido.", "Avisa al **banco** de lo ocurrido y pide información sobre el estado de la deuda; los herederos pueden solicitar información de las posiciones del fallecido acreditando su condición.", "Localiza el **testamento** o, si no existe, inicia la declaración de herederos.", "No dejes de pagar las cuotas mientras se aclara la situación sin hablar antes con el banco: la deuda sigue existiendo.")),
      s("Qué ocurre con la deuda y con los titulares supervivientes",
        p("La hipoteca no se extingue por el fallecimiento. La deuda forma parte de la herencia y pasa a los herederos junto con el bien hipotecado. Si había varios titulares, los que sobreviven siguen obligados frente al banco; si había un seguro de vida con cobertura suficiente, la indemnización puede cancelar total o parcialmente el préstamo."),
        tabla("Situaciones frecuentes", ["Situación", "Qué suele ocurrir", "Qué conviene hacer"],
          [["Seguro de vida vinculado en vigor", "La aseguradora puede pagar el capital pendiente al banco", "Comunicar el siniestro cuanto antes y aportar la documentación que pida"],
           ["Sin seguro, con herederos que aceptan", "Los herederos asumen la deuda y la propiedad", "Negociar con el banco la subrogación de la deuda en su nombre"],
           ["Otros titulares vivos", "Siguen obligados por el total", "Revisar su capacidad de pago y la reserva disponible"],
           ["Herederos que dudan", "La herencia puede aceptarse, aceptarse a beneficio de inventario o repudiarse", "Asesorarse antes de decidir, sobre todo si la deuda supera el valor de los bienes"]],
          "Información general; la sucesión es un trámite jurídico personal. Consulta a un notario o abogado antes de aceptar o repudiar."),
        p("Aceptar la herencia pura y simplemente puede hacer responder también con el patrimonio propio de la deuda del fallecido, mientras que el beneficio de inventario limita esa responsabilidad a los bienes de la herencia. Es una decisión relevante que debe valorarse antes de actuar.")),
      s("Impuestos y plazos que no conviene dejar pasar",
        ul("El **Impuesto sobre Sucesiones y Donaciones** tiene, con carácter general, un plazo de seis meses desde el fallecimiento, prorrogable a petición; su gestión depende de la comunidad autónoma.", "La **escritura de aceptación y adjudicación de herencia** y su inscripción en el Registro formalizan el cambio de titularidad.", "Si hay que **subrogar la hipoteca**, el banco estudiará de nuevo la solvencia de quien la asuma."),
        p("Para una visión general de cómo hablar con el banco si no puedes asumir las cuotas, consulta [qué hacer si no puedes pagar la hipoteca](/guias/que-hacer-si-no-puedes-pagar-hipoteca).")),
    ],
    faq: [
      faq("¿Los herederos están obligados a seguir pagando la hipoteca?", "Si aceptan la herencia, asumen la deuda junto con el bien. Si la repudian, no heredan ni la vivienda ni la deuda. Es una decisión que conviene tomar con asesoramiento."),
      faq("¿Cubre siempre el seguro de vida la hipoteca?", "Depende de la póliza: capital asegurado, coberturas y exclusiones. Revisa el contrato y comunica el siniestro lo antes posible."),
    ],
    fuentes: [F_SEGURO, F_HERENCIA, F_CIVIL],
  },

  "alquilar-vivienda-hipotecada": {
    secciones: [
      s("Antes de poner el cartel: lo que dice tu hipoteca",
        p("No existe una prohibición legal general de alquilar una vivienda hipotecada, pero el contrato puede condicionarlo: algunas escrituras exigen informar al banco, otras limitan el uso al de vivienda habitual del titular, y las bonificaciones del tipo pueden depender de ello. Lee la escritura y pregunta por escrito antes de tomar la decisión."),
        ul("¿La hipoteca se concedió con la condición de que fuera tu vivienda habitual o tu segunda vivienda?", "¿Hay una cláusula que obligue a comunicar el alquiler o a obtener consentimiento?", "¿Cambian el tipo o las bonificaciones si dejas de residir en ella?", "¿El seguro de hogar cubre una vivienda alquilada, o necesitas una póliza específica?")),
      s("Los números del alquiler con hipoteca",
        tabla("Vivienda alquilada con una cuota hipotecaria", ["Concepto", "Mensual", "Observaciones"],
          [["Renta cobrada", euros(900), "Ingreso bruto"], ["Cuota de la hipoteca", euros(cuota(140000, 3, 25), 0), "Supuesto: 140.000 € al 3 % a 25 años"], ["IBI, comunidad y seguro (prorrateado)", euros(150), "Estimación"], ["Mantenimiento previsto", euros(60), "Estimación"], ["Resultado antes de impuestos", euros(900 - cuota(140000, 3, 25) - 150 - 60), "Sin vacíos de ocupación"]],
          "Datos inventados. Si pasa un mes sin inquilino, o tienes que reparar algo, el resultado empeora. Añade una reserva para vacíos e impagos."),
        p("Un alquiler que cubre la cuota apenas deja margen para imprevistos. Si el cálculo es ajustado, valora si podrías asumir la hipoteca tú solo durante varios meses.")),
      s("Contrato, derechos del inquilino y qué pasa si no pagas la hipoteca",
        ul("**Duración:** la Ley de Arrendamientos Urbanos fija una duración mínima de cinco años para el arrendamiento de vivienda, con prórrogas, de manera que el contrato no es tan flexible como parece.", "**Ejecución de la hipoteca:** si la deuda se ejecutara, el contrato de alquiler puede verse afectado según las fechas y la inscripción; informa al inquilino con claridad de los riesgos.", "**Fianza y garantías:** la ley regula la fianza y su depósito en el organismo autonómico donde proceda.", "**Fiscalidad:** los ingresos tributan como rendimientos del capital inmobiliario, con gastos deducibles como los intereses de la hipoteca dentro de los límites previstos y reducciones que han cambiado en los últimos años; comprueba las condiciones vigentes en la AEAT."),
        p("Si la vivienda está sujeta a protección oficial o a otras limitaciones, el alquiler puede estar condicionado. Para una visión de las implicaciones de la propiedad con otros condicionantes, mira la guía de [comprar una vivienda de protección oficial](/guias/comprar-vpo-segunda-mano).")),
    ],
    faq: [
      faq("¿Puedo alquilar si es mi vivienda habitual y tengo hipoteca?", "En general es posible, pero revisa tu escritura y avisa al banco si el contrato lo exige. Alquilarla deja de ser tu residencia habitual, con efectos fiscales y posibles consecuencias en las condiciones de la hipoteca."),
      faq("¿Debo informar a la aseguradora?", "Sí, es recomendable: una vivienda alquilada puede requerir otra póliza o cláusulas adicionales. Un siniestro con datos incorrectos puede generar problemas de cobertura."),
    ],
    fuentes: [F_LAU],
  },

  "certificado-saldo-cero-hipoteca": {
    secciones: [
      s("Qué debe contener el certificado y qué no equivale a él",
        p("El certificado de deuda cero o de saldo cero es el documento por el que la entidad acredita que has pagado íntegramente el préstamo y que no queda importe pendiente. No debe confundirse con un certificado de saldo pendiente (que indica cuánto debes), ni con la cancelación registral, que es un trámite posterior que borra la carga del Registro."),
        tabla("Tres documentos distintos", ["Documento", "Para qué sirve", "Quién lo emite"],
          [["Certificado de saldo pendiente", "Saber cuánto falta para cancelar", "El banco"],
           ["Certificado de deuda cero", "Acreditar que el préstamo está pagado", "El banco"],
           ["Escritura y cancelación registral", "Eliminar la hipoteca del Registro de la Propiedad", "Notario y Registro"]],
          "El pago de la deuda no borra la carga del Registro: hay que formalizar la cancelación."),
        p("Un certificado debe indicar la identidad del titular, el préstamo, la fecha y el importe pendiente (cero). Revisa que no falte ningún dato y que corresponda al préstamo correcto.")),
      s("Los pasos, en orden",
        ol("Pide al banco el **importe exacto de cancelación** a una fecha, con intereses y comisión si procede.", "Paga y solicita el **certificado de deuda cero** por escrito; conserva el justificante del pago.", "Pide la **cancelación de seguros y productos asociados** a la hipoteca, y comprueba la devolución de la parte no consumida de las primas, si procede.", "Acude al notario para la **escritura de cancelación**, con el certificado, y organiza su presentación en el Registro, directamente o mediante una gestoría.", "Obtén una **nota simple actualizada** unas semanas después para verificar que la hipoteca ya no figura.")),
      s("Qué verificar y qué evitar",
        ul("Comprueba que el certificado menciona que no existen otras obligaciones vinculadas al préstamo.", "Confirma quién paga los gastos de cancelación: aclara con el banco cuáles asume y cuáles corresponden a ti; la guía de [cancelar una hipoteca](/guias/cancelar-hipoteca-registro-propiedad) lo detalla.", "No des por cancelada la hipoteca solo porque la deuda esté a cero: si vas a vender, el comprador exigirá una vivienda libre de cargas.", "Conserva los documentos de forma indefinida, junto con la escritura de cancelación y la nota simple final."),
        p("El Banco de España explica en su portal del cliente bancario cómo se tramita la cancelación y qué documentos suelen intervenir. Si la entidad tarda más de lo razonable en emitir el certificado, reclama por escrito y, en su caso, acude al Banco de España; la guía de [reclamar al banco](/guias/reclamar-banco-hipoteca) te orienta.")),
    ],
    faq: [
      faq("¿Es obligatorio cancelar la hipoteca en el Registro?", "No siempre es obligatorio, pero es muy recomendable: mientras la carga figure inscrita, dificulta vender o financiar la vivienda. Es un trámite que depende de ti."),
      faq("¿Cuánto tarda el banco en entregar el certificado?", "El plazo depende de la entidad y de la forma de solicitarlo. Pídelo por escrito, conserva el justificante y reclama si pasa un tiempo razonable sin respuesta."),
    ],
    fuentes: [F_CERO, F_RECLAMAR],
  },
};
