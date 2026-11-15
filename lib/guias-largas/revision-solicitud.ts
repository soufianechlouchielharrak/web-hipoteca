import { cuotaMensual } from "@/lib/herramientas";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { CRITERIOS } from "@/lib/hipoteca/datos";
import { F_BDE_CIRBE, F_LCCI } from "./fuentes";
import { revisar, p, ul, ol, s, faq, tabla, nota, F_CIVIL } from "./revision-helpers";

const F_PRIMERA = {
  label: "Banco de España: consejos para firmar tu primera hipoteca",
  url: "https://clientebancario.bde.es/pcb/es/blog/consejos-para-firmar-tu-primera-hipoteca.html",
};
const F_AEAT_CERTIFICADO = {
  label: "Agencia Tributaria: certificado de estar al corriente de obligaciones tributarias",
  url: "https://sede.agenciatributaria.gob.es/Sede/procedimientos/G304.shtml",
};
const F_IMPORTASS = {
  label: "Seguridad Social: mapa de trámites de Importass (vida laboral y certificados de deuda)",
  url: "https://portal.seg-social.gob.es/wps/portal/importass/importass/mapaWeb",
};
const F_BDE_CAMBIO = {
  label: "Banco de España: novación y cambio de deudor con autorización de la entidad",
  url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/vidahipoteca/Novacion_o_camb_d1cc24e53ab1d51.html",
};

// Hipótesis didácticas; no son precios, criterios de concesión ni ofertas vigentes.
const AUT = {
  facturacion: 72000, gastos: 24000, cotizacion: 4200, reservaFiscal: 7800,
  deudas: 200, capital: 140000, tin: 3, meses: 300,
};
const rendimiento = AUT.facturacion - AUT.gastos - AUT.cotizacion;
const disponible = (rendimiento - AUT.reservaFiscal) / 12;
const cuotaAut = cuotaMensual(AUT.capital, AUT.tin, AUT.meses);
const esfuerzoAut = CRITERIOS.esfuerzoMax.autonomo;
const PAREJA = {
  precio: 240000, capital: 192000, entradaA: 36000, entradaB: 12000,
  ingresoA: 2100, ingresoB: 1400, otras: 150, tin: 3, meses: 360,
};
const cuotaPareja = cuotaMensual(PAREJA.capital, PAREJA.tin, PAREJA.meses);
const totalPareja = cuotaPareja + PAREJA.otras;
const PERFIL = {
  ingresos: 3000, capital: 160000, tin: 3, meses: 300,
  otras: 250, cancelar: 6000, ahorros: 65000, entrada: 40000,
  provisionGastos: 15000, reserva: 8000,
};
const cuotaPerfil = cuotaMensual(PERFIL.capital, PERFIL.tin, PERFIL.meses);
const liquidez = PERFIL.ahorros - PERFIL.entrada - PERFIL.provisionGastos;
const ratio = (cuotas: number, ingresos: number) => pct(cuotas / ingresos * 100, 1);

export const GUIAS_REVISION_SOLICITUD = [
  revisar("hipoteca-para-autonomos", "perfil", [
    "Separa facturación, rendimiento de la actividad y dinero disponible después de impuestos: no son el mismo ingreso.",
    "Prepara documentos que expliquen varios ejercicios y el año en curso; cada entidad debe concretar qué necesita.",
    "Prueba una caída de ingresos y conserva liquidez tanto para la vivienda como para el negocio.",
  ], [
    s("Qué debe demostrar tu expediente",
      p("Trabajar por cuenta propia no excluye por sí solo una hipoteca. La dificultad práctica es explicar cuánto ingreso puedes mantener cuando las facturas y los cobros cambian cada mes. Una presentación útil conecta declaraciones fiscales, movimientos bancarios y gastos de la actividad; una carpeta de facturas sin ese resumen deja muchas preguntas abiertas."),
      p("La Ley 5/2019 exige analizar empleo, ingresos presentes y previsibles, ahorro, gastos y compromisos de pago (art. 11). No fija una antigüedad mínima universal para autónomos. Pregunta a cada entidad cuántos ejercicios necesita y cómo trata una actividad reciente, estacional o con un cliente principal. Tener dos declaraciones no garantiza la aprobación y tener menos no es una prohibición legal.")),
    s("De la facturación al dinero que puedes dedicar a vivir",
      p(`Ejemplo inventado de una actividad en estimación directa: factura ${eur(AUT.facturacion)} al año sin IVA. Los gastos del negocio que mostramos no incluyen la cuota de autónomos; esta aparece en una línea separada para no restarla dos veces. La reserva de IRPF es una hipótesis de caja, no un cálculo fiscal ni un tipo de impuesto.`),
      tabla("Un ejemplo de ingresos disponibles, paso a paso", ["Concepto anual", "Importe", "Cómo interpretarlo"], [
        ["Facturación sin IVA", eur(AUT.facturacion), "Ventas del ejercicio; comprueba qué parte se ha cobrado."],
        ["Gastos de actividad, sin cuota de autónomos", `−${eur(AUT.gastos)}`, "Costes necesarios del negocio en este supuesto."],
        ["Cotización de autónomos", `−${eur(AUT.cotizacion)}`, "Se descuenta aquí porque no está incluida arriba."],
        ["Rendimiento antes de IRPF", eur(rendimiento), "No es todavía dinero neto para el hogar."],
        ["Reserva de IRPF del ejemplo", `−${eur(AUT.reservaFiscal)}`, "Incluye lo ya retenido o ingresado a cuenta; no lo restes otra vez."],
        ["Disponible anual para el hogar", eur(disponible * 12), `${eur(disponible)} mensuales de media.`],
      ], "Esquema de caja simplificado: no sustituye una declaración fiscal. No contempla diferencias de cobro, inversiones ni ajustes contables. El banco puede obtener otra cifra al revisar tus documentos."),
      p("El IVA que cobras por cuenta de Hacienda no debe confundirse con ingreso para la hipoteca. Tampoco una transferencia de la cuenta profesional a la personal demuestra por sí sola un beneficio. Si ya has descontado cotizaciones o impuestos al calcular tu neto, evita volver a descontarlos. Pide a tu asesor un resumen conciliado con las declaraciones y con lo realmente cobrado.")),
    s("Documentación que responde a cada duda del banco",
      tabla("Prepara el expediente por preguntas", ["Qué hay que explicar", "Documentos que pueden pedir", "Qué revisar antes de enviarlos"], [
        ["Trayectoria de la actividad", "Vida laboral, alta y cambios de actividad.", "Fechas y periodos de inactividad; explica un cambio de sector."],
        ["Ingresos de ejercicios cerrados", "IRPF y registros de ingresos y gastos del periodo solicitado.", "Distingue ingresos recurrentes de una venta o cobro excepcional."],
        ["Evolución del año actual", "Declaraciones trimestrales que te correspondan y registros actualizados.", "No todos presentan los mismos modelos: indica exenciones o particularidades."],
        ["Cobros y liquidez", "Extractos del periodo que indique la entidad y explicación de cobros relevantes.", "Diferencia facturas emitidas, pendientes de cobrar y dinero cobrado."],
        ["Obligaciones con administraciones", "Certificados de Hacienda y Seguridad Social, si se solicitan.", "Comprueba su resultado y aporta los acuerdos de aplazamiento si los hay."],
        ["Deudas y garantías", "Informe CIRBE y recibos o contratos de préstamos y avales.", "Incluye compromisos del negocio que puedan afectar a tu capacidad de pago."],
      ], "Lista orientativa, no un conjunto obligatorio idéntico en todos los bancos. La entidad debe concretar la información necesaria para evaluar la solvencia (art. 12 de la Ley 5/2019)."),
      p("El certificado de estar al corriente de Hacienda se solicita en la sede de la Agencia Tributaria. En Importass puedes localizar la vida laboral y los certificados de estar al corriente con la Seguridad Social. Estos documentos acreditan situaciones concretas; no acreditan que puedas pagar una hipoteca. Para ordenar lo común a todos los solicitantes utiliza la [lista documental personalizable](/guias/documentacion-pedir-hipoteca).")),
    s("Qué ocurre si llega un año peor",
      p(`Con ${eur(disponible)} netos mensuales y otras cuotas de ${eur(AUT.deudas)}, la herramienta del proyecto utiliza un esfuerzo de referencia del ${pct(esfuerzoAut * 100, 0)} para autónomos. Es un criterio de esta simulación, no una obligación legal ni una regla de todos los bancos. Si los ingresos bajan un 20 %, el margen cambia así:`),
      tabla("Mismo hogar, dos hipótesis de ingreso", ["Escenario", "Neto mensual", "Margen para hipoteca", "Esfuerzo con la hipoteca del ejemplo"],
        [1, 0.8].map(factor => {
          const neto = disponible * factor;
          return [factor === 1 ? "Ingreso de partida" : "Ingreso un 20 % menor", eur(neto), eur(Math.max(0, neto * esfuerzoAut - AUT.deudas), 2), ratio(cuotaAut + AUT.deudas, neto)];
        }),
        `Préstamo de ${eur(AUT.capital)} a 25 años al 3 % TIN: cuota de ${eur(cuotaAut, 2)}, más ${eur(AUT.deudas)} de otras deudas. Tipo constante, sin seguros ni comisiones. La caída de ingresos es un supuesto, no una previsión.`),
      p("El margen de cuota no es todo el presupuesto. Después hay que pagar alimentación, suministros, comunidad, seguros y los gastos familiares. Además, el negocio puede necesitar dinero para reponer material o cubrir cobros tardíos. Separa esa tesorería de la entrada y de la reserva doméstica: un mismo ahorro no puede cubrir las tres cosas a la vez.")),
    s("Cómo presentar ingresos irregulares sin maquillarlos",
      ol("Resume cada ejercicio y el año en curso con el mismo criterio, indicando ingresos, gastos, impuestos y neto disponible.", "Explica la estacionalidad con cobros de varios meses y señala qué clientes o contratos concentran los ingresos.", "Distingue lo ya cobrado de pedidos o contratos futuros: no son dinero garantizado.", "Si un ejercicio fue excepcional, explica el motivo con documentación; no elijas solo el mejor año.", "Pide que te indiquen qué ingreso han reconocido para el estudio y vuelve a calcular el presupuesto con esa cifra."),
      p("Si tributas por módulos, eres socio de una sociedad o combinas nómina y actividad, el ejemplo anterior puede no representar tu caso. La facturación de una sociedad tampoco es automáticamente renta personal. Antes de entregar cifras, aclara con la entidad y tu asesor qué documentos permiten justificar tus ingresos reales.")),
    s("Antes de reservar una vivienda",
      ul("Comprueba la entrada y los gastos aparte de la cuota: que encaje el ingreso no significa que haya ahorro suficiente.", "Calcula con ingresos prudentes y prueba varios meses flojos, además del promedio anual.", "No financies la entrada sin incluir esa nueva deuda en la solicitud.", "Entrega documentos por el canal acordado con la entidad; no hace falta adjuntarlos a un formulario inicial de contacto."),
      p("Prueba tus cifras en la [calculadora de presupuesto](/#calculadora) seleccionando el perfil autónomo. Después contrasta el resultado con un estudio documental antes de asumir compromisos en [arras](/guias/arras-contrato-reserva-compra). Una simulación educativa o una conversación favorable no son una oferta vinculante.")),
  ], [
    faq("¿Hay que llevar dos años como autónomo por ley?", "No existe ese mínimo universal en la Ley 5/2019. La entidad concreta qué trayectoria y documentación necesita para estudiar el caso; una antigüedad corta puede dificultar demostrar ingresos sostenibles."),
    faq("¿Pongo la facturación como ingreso en la calculadora?", "No. Utiliza una estimación prudente de tu ingreso personal neto mensual, después de gastos de actividad, cotizaciones e impuestos, evitando descontar dos veces un mismo concepto."),
    faq("¿Debo presentar siempre los modelos 303, 390 y 130?", "Depende de tus obligaciones fiscales y de lo que solicite la entidad. No todos los autónomos presentan esos modelos; explica la situación y aporta la documentación que te corresponda."),
    faq("¿Tener mucho ahorro compensa cualquier ingreso?", "No. La entrada y los gastos son un requisito económico distinto de poder sostener las cuotas. El banco también debe evaluar la capacidad de pago."),
  ], [F_LCCI, F_PRIMERA, F_AEAT_CERTIFICADO, F_IMPORTASS, F_BDE_CIRBE],
  "Hipoteca para autónomos: cómo justificar ingresos netos, preparar documentos y probar una caída de facturación, con un ejemplo de caja y cuota."),

  revisar("hipoteca-en-pareja", "perfil", [
    "Acordad por separado la propiedad, el reparto de pagos y la responsabilidad ante el banco.",
    "Una entrada desigual no determina por sí sola el porcentaje de toda la vivienda: también cuenta cómo se financia el resto.",
    "Probad el presupuesto con menos ingresos y dejad prevista una salida; un acuerdo privado no libera a un deudor frente al banco.",
  ], [
    s("Tres decisiones distintas antes de comprar juntos",
      tabla("Propiedad, pagos y deuda no son lo mismo", ["Decisión", "Dónde se concreta", "Pregunta que debéis resolver"], [
        ["Porcentaje de propiedad", "Escritura de compra y régimen patrimonial aplicable.", "¿Qué parte de la vivienda adquiere cada persona?"],
        ["Reparto de aportaciones y gastos", "Acuerdo documentado entre ambos, coherente con la compra.", "¿Quién aporta la entrada, paga las cuotas y asume reparaciones?"],
        ["Responsabilidad del préstamo", "Contrato y escritura de hipoteca.", "¿Qué puede exigir el banco a cada firmante?"],
      ], "El régimen matrimonial y el derecho civil aplicable pueden cambiar la respuesta. Confirmad el esquema con la notaría antes de firmar."),
      p("Pagar una cuota desde una cuenta conjunta no resuelve por sí solo esas tres decisiones. Ser propietario, prestatario, avalista o hipotecante no deudor son posiciones distintas. Si alguien firma sin adquirir vivienda, pedid que os expliquen qué obligación asume y qué derechos tiene. No deis por hecho que cada firma equivale a una mitad de la casa.")),
    s("Un presupuesto con dos ingresos y una prueba con uno solo",
      p(`Ejemplo inventado: ingresos netos mensuales de ${eur(PAREJA.ingresoA)} y ${eur(PAREJA.ingresoB)}, con ${eur(PAREJA.otras)} de otras cuotas entre ambos. Para una vivienda de ${eur(PAREJA.precio)}, suponemos una hipoteca de ${eur(PAREJA.capital)} al 3 % TIN durante 30 años. La cuota es ${eur(cuotaPareja, 2)}. Entrada, impuestos y gastos se comprueban aparte.`),
      tabla("Cuánto pesa la misma deuda si cambian los ingresos", ["Situación supuesta", "Ingresos netos", "Hipoteca y otras cuotas", "Esfuerzo total", "Resto antes de gastos de vida"], [
        ["Se mantienen ambos ingresos", eur(PAREJA.ingresoA + PAREJA.ingresoB), eur(totalPareja, 2), ratio(totalPareja, PAREJA.ingresoA + PAREJA.ingresoB), eur(PAREJA.ingresoA + PAREJA.ingresoB - totalPareja, 2)],
        ["Solo permanece el ingreso de mayor importe", eur(PAREJA.ingresoA), eur(totalPareja, 2), ratio(totalPareja, PAREJA.ingresoA), eur(PAREJA.ingresoA - totalPareja, 2)],
        ["Solo permanece el ingreso de menor importe", eur(PAREJA.ingresoB), eur(totalPareja, 2), ratio(totalPareja, PAREJA.ingresoB), eur(PAREJA.ingresoB - totalPareja, 2)],
      ], "Escenarios sin prestaciones ni ingresos sustitutorios y con todas las cuotas constantes. El resto debe cubrir alimentación, vivienda, transporte y demás gastos: no es ahorro disponible. Sin seguros ni comisiones."),
      p("Este ejercicio sirve para decidir qué reserva necesitáis y cómo actuaríais ante una baja de ingresos. No significa que toda hipoteca deba poder pagarse siempre con un único sueldo. Si ambos trabajáis en el mismo negocio o sector, pensad también en una caída simultánea. Con nóminas variables o actividad autónoma, separad la parte recurrente de los ingresos excepcionales.")),
    s("Entrada desigual: por qué el 75/25 no tiene que ser el reparto de la casa",
      p(`En esa compra de ${eur(PAREJA.precio)}, la entrada es ${eur(PAREJA.precio - PAREJA.capital)}. A aporta ${eur(PAREJA.entradaA)} y B ${eur(PAREJA.entradaB)}: el 75 % y el 25 % de la entrada. Pero falta financiar ${eur(PAREJA.capital)}. Si, solo a efectos de vuestro reparto interno, cada uno asume la mitad de ese capital, las aportaciones al precio serían:`),
      tabla("Un posible reparto del precio, no una regla automática", ["Persona", "Entrada", "Capital financiado que asume internamente", "Total destinado al precio", "Proporción del precio"], [
        ["A", eur(PAREJA.entradaA), eur(PAREJA.capital / 2), eur(PAREJA.entradaA + PAREJA.capital / 2), pct((PAREJA.entradaA + PAREJA.capital / 2) / PAREJA.precio * 100, 0)],
        ["B", eur(PAREJA.entradaB), eur(PAREJA.capital / 2), eur(PAREJA.entradaB + PAREJA.capital / 2), pct((PAREJA.entradaB + PAREJA.capital / 2) / PAREJA.precio * 100, 0)],
      ], "Ejemplo económico de compra en proindiviso, sin aplicar un régimen matrimonial de comunidad. Excluye intereses, impuestos y gastos. Los porcentajes deben pactarse y reflejarse correctamente; no nacen automáticamente de esta tabla."),
      p("Otra opción podría ser comprar por mitades y documentar de forma adecuada la diferencia de aportación, si encaja con vuestra situación. Antes de elegir, consultad sus consecuencias civiles y fiscales. No basta con guardar una hoja de cálculo: conservad justificantes del origen del dinero y acordad cómo se tratarán las aportaciones posteriores.")),
    s("Qué implica una responsabilidad solidaria",
      p("Revisad si la escritura establece solidaridad. En ese caso el banco puede reclamar a cualquiera de los deudores el pago exigible completo, aunque entre vosotros hayáis acordado pagar por mitades (art. 1144 del Código Civil). Tener dos firmantes no crea por sí solo esa solidaridad: hay que leer la obligación pactada (art. 1137)."),
      nota("El porcentaje de la casa no limita por sí solo la deuda", "Una participación del 45 % en la vivienda no convierte automáticamente tu responsabilidad frente al banco en el 45 % del préstamo. El acuerdo sobre propiedad y pagos debe revisarse junto con la escritura hipotecaria.")),
    s("Qué acordar por escrito antes de la firma",
      ol("Quién aporta cada importe inicial, de dónde procede y qué efecto tendrá en la propiedad o en las cuentas entre ambos.", "Cómo se pagan las cuotas, la comunidad, el IBI, los seguros y las reparaciones; qué ocurre si los ingresos cambian.", "Qué comprobantes guardaréis de aportaciones extraordinarias, amortizaciones o reformas.", "Cómo se valorará la vivienda si uno quiere salir y en qué plazo se buscará un acuerdo.", "Qué haréis si el banco no acepta que una persona salga del préstamo, o si vender no alcanza para cancelar la deuda."),
      p("Para una pareja casada hay que conocer el régimen económico y la normativa civil aplicable. Para una pareja no casada, tampoco conviene presumir que convivencia o inscripción como pareja de hecho resuelven propiedad, herencia y deuda. Llevad esas cuestiones a la notaría y consultad, cuando proceda, testamento y coberturas de fallecimiento; son decisiones diferentes de repartir la cuota mensual.")),
    s("Si uno quiere quedarse con la vivienda",
      p("Quedarse con la propiedad y liberar a la otra persona del préstamo son trámites distintos. Sustituir al deudor exige consentimiento del acreedor (art. 1205 del Código Civil). El Banco de España también explica que el cambio de deudor necesita autorización de la entidad. Un pacto de separación que atribuya los pagos a una persona no equivale a la liberación bancaria de la otra."),
      p("Pedid primero un estudio de la operación con el ingreso que quedará, la compensación que habría que pagar y todos los gastos. Si se vende, solicitad el saldo pendiente y los costes de cancelación antes de calcular el dinero que recibirá cada uno. La diferencia entre precio de venta y capital pendiente no es todavía el importe neto a repartir. Podéis consultar la guía de [novación y cambio de hipoteca](/guias/subrogacion-novacion-hipoteca).")),
    s("Cómo usar la calculadora con dos titulares",
      p("Sumad los ingresos netos recurrentes y las cuotas de deudas de ambos. Reservad el dinero de impuestos y gastos, además de la entrada. Si las edades son diferentes, repetid la simulación con la edad mayor para ver un escenario más prudente y preguntad al banco qué plazo estudia con las edades de los dos."),
      p("La herramienta pide una sola edad y un solo perfil laboral: simplifica una solicitud conjunta. No deis por hecho que la edad del más joven determina el plazo del préstamo; la entidad debe valorar la capacidad de pago a lo largo de su duración. Comparad el resultado con vuestro [presupuesto de compra](/guias/que-casa-me-puedo-permitir) y preparad [los documentos de ambos](/guias/documentacion-pedir-hipoteca).")),
  ], [
    faq("¿Pagamos al 50 % por tener dos titulares?", "El reparto interno de pagos debe acordarse. La responsabilidad ante el banco depende del contrato: si es solidaria, puede exigir a cualquiera el pago exigible completo."),
    faq("¿Aportar el 75 % de la entrada me da el 75 % de la vivienda?", "No automáticamente. Hay que considerar cómo se financia el resto del precio, el régimen patrimonial y el reparto que se formaliza en la escritura."),
    faq("¿Salir de la escritura de propiedad me saca de la hipoteca?", "No por sí solo. Para quedar liberado del préstamo hace falta que el banco acepte el cambio y se formalice correctamente."),
    faq("¿La edad del más joven fija el plazo máximo?", "No hay una regla universal así. La entidad estudia las edades y la capacidad de pago de ambos durante el plazo, incluidos los ingresos previsibles tras la jubilación."),
  ], [F_CIVIL, F_BDE_CAMBIO, F_LCCI],
  "Comprar en pareja: ejemplo de entrada desigual, presupuesto con uno o dos ingresos, responsabilidad solidaria y acuerdos antes de firmar la hipoteca."),

  revisar("mejorar-perfil-antes-hipoteca", "perfil", [
    "Identifica primero qué te limita: cuota, ahorro para la compra, estabilidad de ingresos o documentación.",
    "Cancelar una deuda puede mejorar el esfuerzo mensual y reducir al mismo tiempo la liquidez disponible para entrada y gastos.",
    "Prepara un expediente verificable y mide cambios concretos; ningún plazo de preparación garantiza una aprobación.",
  ], [
    s("Empieza por el problema que quieres resolver",
      p("Un perfil hipotecario no mejora con un único truco. Si la cuota resulta alta, ahorrar unos cientos de euros puede no resolverlo. Si falta entrada, alargar el préstamo no crea ese dinero. Y si el ingreso no se puede justificar, una cuota aparentemente pequeña tampoco cierra el estudio. Antes de hacer cambios, separa esos problemas."),
      tabla("Diagnóstico antes de actuar", ["Lo que detectas", "Qué comprobar", "Acción que puedes medir"], [
        ["Deudas mensuales altas", "Hipoteca prevista más todas las cuotas actuales, frente al ingreso neto.", "Calcular qué cuota desaparece realmente al cancelar cada deuda."],
        ["Falta dinero para comprar", "Entrada, impuestos, gastos, reserva y dinero ya entregado a cuenta.", "Fijar un objetivo de ahorro o ajustar el precio de búsqueda."],
        ["Ingresos difíciles de justificar", "Contratos, nóminas o declaraciones y evolución reciente.", "Preparar documentos coherentes y explicar cambios o ingresos variables."],
        ["Información incorrecta", "Deudas o riesgos que no reconoces y datos desactualizados.", "Solicitar corrección y conservar pruebas de la reclamación."],
        ["Vivienda difícil de financiar", "Tasación, titularidad, uso y situación registral.", "Revisar la vivienda y el importe financiable antes de asumir compromisos."],
      ], "Un diagnóstico orienta la preparación; la decisión de conceder financiación corresponde a la entidad.")),
    s("Mide la cuota antes de intentar bajarla",
      p("Utiliza la fórmula: esfuerzo = (cuota de la futura hipoteca + otras cuotas de deuda) ÷ ingreso neto mensual. Separa este dato del presupuesto de vida: aunque el porcentaje parezca moderado, puede quedar poco para una familia con gastos elevados. Incluye también cuotas pequeñas y pagos aplazados que seguirán vigentes."),
      p(`Ejemplo inventado: ${eur(PERFIL.ingresos)} netos al mes, una hipoteca de ${eur(PERFIL.capital)} al 3 % TIN a 25 años y un préstamo personal con ${eur(PERFIL.otras)} de cuota. La cuota hipotecaria sería ${eur(cuotaPerfil, 2)}. Comparamos mantener la deuda con cancelarla por ${eur(PERFIL.cancelar)} al contado, suponiendo que ese sea el saldo de liquidación completo, sin comisión.`),
      tabla("La misma hipoteca, con y sin el préstamo personal", ["Situación", "Cuota hipotecaria", "Otras cuotas", "Esfuerzo total", "Ahorro antes de la compra"], [
        ["Mantener el préstamo personal", eur(cuotaPerfil, 2), eur(PERFIL.otras), ratio(cuotaPerfil + PERFIL.otras, PERFIL.ingresos), eur(PERFIL.ahorros)],
        ["Cancelar con ahorros", eur(cuotaPerfil, 2), eur(0), ratio(cuotaPerfil, PERFIL.ingresos), eur(PERFIL.ahorros - PERFIL.cancelar)],
      ], "Tipo constante y sin seguros ni comisiones. Cancelar el préstamo personal no cambia la cuota hipotecaria en este ejemplo: elimina otra cuota y consume ahorro.")),
    s("Comprueba qué dinero queda después de la mejora",
      p(`Para esa misma operación suponemos una entrada de ${eur(PERFIL.entrada)} y una provisión elegida de ${eur(PERFIL.provisionGastos)} para impuestos y gastos. Esta provisión es una hipótesis redonda del ejercicio, no un porcentaje fiscal ni un presupuesto de servicios. Además queremos conservar ${eur(PERFIL.reserva)} de reserva.`),
      tabla("Una cuota mejor puede dejar una reserva insuficiente", ["Situación", "Ahorro inicial para la operación", "Entrada y provisión", "Queda después de comprar", "Frente a la reserva elegida"], [
        ["Sin cancelar la deuda", eur(PERFIL.ahorros), eur(PERFIL.entrada + PERFIL.provisionGastos), eur(liquidez), `Supera el objetivo en ${eur(liquidez - PERFIL.reserva)}`],
        ["Tras cancelar la deuda", eur(PERFIL.ahorros - PERFIL.cancelar), eur(PERFIL.entrada + PERFIL.provisionGastos), eur(liquidez - PERFIL.cancelar), `Faltan ${eur(PERFIL.reserva - (liquidez - PERFIL.cancelar))}`],
      ], "El saldo de cancelación se paga una sola vez, antes de comprar. La reserva de 8.000 € es una decisión del ejemplo; ajusta la tuya a gastos, personas a cargo y estabilidad de ingresos."),
      p("Aquí cancelar mejora claramente el esfuerzo, pero deja una reserva inferior a la prevista. Antes de hacerlo, puedes comparar esperar para ahorrar, buscar una vivienda más barata o mantener de momento la deuda. Pide al prestamista el saldo exacto y confirma si una amortización parcial baja la cuota o solo acorta el plazo. No atribuyas ahorro mensual a un pago que no reduce la cuota.")),
    s("Un plan por tareas, sin promesas de aprobación en 90 días",
      ol("Haz una foto inicial: ingresos netos, ahorros líquidos, gastos de vida, cuotas y saldos pendientes. Apunta qué dato es estable y cuál estimado.", "Revisa tu CIRBE y los datos que proceda corregir. Guarda contratos, recibos de liquidación y justificantes; una actualización puede no ser inmediata.", "Calcula el coste y la liquidez restante de cada cancelación antes de ordenar el pago. Prioriza según tu problema, no solo según el tamaño de la deuda.", "Fija un ahorro mensual que puedas mantener y comprueba su cumplimiento con movimientos reales. Separa dinero de compra y reserva.", "Completa la documentación y pide un estudio actualizado cuando los cambios estén acreditados. Recalcula si cambia el trabajo, la vivienda o el precio."),
      p("Puedes distribuir estas tareas en varias semanas según tu caso, pero el tiempo transcurrido no cambia por sí solo la solvencia ni obliga a una entidad a aprobar. Si el problema es una entrada insuficiente, pon fecha al objetivo con tu ahorro real; si es un error de información, sigue su corrección hasta tener respuesta.")),
    s("Qué hacer con tarjetas, ingresos variables y cambios de empleo",
      ul("Tarjetas y pagos aplazados: revisa saldo, cuota y límite. Pregunta cómo los valora la entidad; no inventes una cuota cero si existe deuda.", "Ingresos variables: identifica una parte recurrente justificable y prueba qué ocurre sin primas o cobros excepcionales.", "Cambio de empleo: aporta el contrato y las condiciones actuales, y pregunta qué documentación necesita el banco; no hay una espera idéntica para todos.", "Autónomos: prepara el neto disponible y varios periodos comparables, sin confundir ventas con ingresos personales.", "Ayuda familiar: documenta su origen y naturaleza. Si es un préstamo, incorpora su devolución al presupuesto."),
      p("No es útil mover dinero entre cuentas para que parezca ahorro nuevo, ocultar préstamos o pedir crédito para aparentar una entrada propia. Lo que debe mejorar es tu capacidad real de pagar. Las guías de [autónomos](/guias/hipoteca-para-autonomos), [historial de crédito](/guias/historial-credito-cirbe-asnef-hipoteca) y [ayuda familiar](/guias/ayuda-familiar-entrada-hipoteca) desarrollan cada situación.")),
    s("Qué llevar al banco y qué pedir si la respuesta es negativa",
      p("Prepara un resumen de una página con el precio objetivo, el préstamo solicitado, el dinero para gastos y reserva, los ingresos y las cuotas. Adjunta los documentos que la entidad especifique y registra cuándo los entregaste. Si modificas una cifra, envía la versión actualizada para que el estudio no mezcle situaciones distintas."),
      p("Cuando se deniega la solicitud, la Ley 5/2019 prevé una comunicación escrita y motivada; si se basa en una base de datos, también debe facilitarse información sobre la consulta y los derechos de acceso y rectificación (art. 11.6). Esa respuesta puede ayudarte a distinguir entre un error corregible y una operación que necesita otro presupuesto. No es una promesa de que la entidad revele su modelo interno de puntuación."),
      p("Utiliza la [lista de documentación](/guias/documentacion-pedir-hipoteca) para preparar el expediente y la [calculadora de presupuesto](/#calculadora) para comparar cambios. Si ya te han denegado financiación, sigue la guía de [qué hacer ante una hipoteca denegada](/guias/hipoteca-denegada-que-hacer).")),
    s("Cuándo estás listo para comparar ofertas",
      ul("Tienes dinero separado para entrada, gastos y reserva, con su origen justificado.", "Conoces el esfuerzo total y el dinero que queda para vivir, también en un escenario menos favorable.", "Puedes explicar y acreditar los ingresos y deudas que has declarado.", "La vivienda y el importe pedido se han revisado; no dependes de que una tasación futura sea excepcionalmente alta.", "Pides ofertas con el mismo capital y plazo para poder comparar coste, comisiones y productos."),
      p("Un estudio inicial favorable sigue siendo distinto de una oferta personalizada. Cuando recibas la [FEIN y la FiAE](/guias/fein-fiae-oferta-vinculante), revisa sus condiciones y los costes de productos antes de decidir. Mejorar tu perfil sirve para llegar con una operación más sostenible y un expediente comprensible; no para garantizar un resultado concreto.")),
  ], [
    faq("¿Cancelo todas las deudas antes de pedir la hipoteca?", "Calcula primero el coste y el ahorro que quedará para entrada, gastos y reserva. Una cancelación puede bajar las cuotas y dejarte sin liquidez suficiente para comprar."),
    faq("¿El 35 % de esfuerzo garantiza la aprobación?", "No. Es una referencia orientativa, no un derecho a financiación. También influyen los gastos de vida, la estabilidad de ingresos, el ahorro y la vivienda."),
    faq("¿Cuánto tiempo hace falta para mejorar el perfil?", "Depende del problema: reunir documentos, corregir datos o ahorrar una entrada requieren tiempos distintos. No hay un plazo universal que garantice una aprobación."),
    faq("¿Una amortización parcial elimina parte de la cuota?", "Depende de cómo se aplique. Puede reducir la cuota o el plazo; pide un cálculo y cuenta solo la cuota que realmente dejarás de pagar."),
  ], [F_PRIMERA, F_LCCI, F_BDE_CIRBE],
  "Cómo preparar tu hipoteca: identifica el límite de cuota o ahorro, compara cancelar deudas sin perder liquidez y organiza un expediente verificable."),
].map(guia => ({ ...guia, actualizada: "2026-11-15" }));
