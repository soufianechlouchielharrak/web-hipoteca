import { cuotaMensual, impuestosCompra } from "@/lib/herramientas";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { F_BDE_CONTRATACION, F_BDE_GASTOS, F_LCCI, F_TRLRHL } from "./fuentes";
import { revisar, p, ul, ol, s, faq, tabla, nota } from "./revision-helpers";

const F_LOE = {
  label: "BOE: Ley de Ordenación de la Edificación, disposición adicional primera y artículos 17 y 18",
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-1999-21567",
};
const F_IVA = {
  label: "BOE: Ley del IVA, artículos 75 (anticipos) y 91 (tipos reducidos)",
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740",
};
const F_IMPUTACION = {
  label: "Agencia Tributaria: requisitos de la imputación de rentas inmobiliarias en IRPF",
  url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c10-regimenes-especiales-imputacion-atribucion-rentas/regimen-imputacion-rentas-inmobiliarias/concepto-requisitos.html",
};

// Ejemplos didácticos: tipos fijos hipotéticos, base fiscal igual al precio y sin beneficios personales.
const OBRA = { precio: 250000, anticipo: 50000, reserva: 5000, prestamo: 200000 };
const obraFiscal = impuestosCompra({ precio: OBRA.precio, ccaa: "madrid", vivienda: "nueva" });
const ivaAnticipo = OBRA.anticipo * .1;
const ivaEntrega = obraFiscal.impuesto - ivaAnticipo;
const ahorroObra = OBRA.precio - OBRA.prestamo + obraFiscal.total;
const faltaFirma = ahorroObra - OBRA.anticipo - ivaAnticipo;
const SEGUNDA = { precio: 200000, tin: 3, meses: 300, renta: 900, gastosAnuales: 3000 };
const segundaFiscal = impuestosCompra({ precio: SEGUNDA.precio, ccaa: "madrid", vivienda: "usada" });
const cuotaSegunda = cuotaMensual(SEGUNDA.precio * .7, SEGUNDA.tin, SEGUNDA.meses);

export const GUIAS_REVISION_VIVIENDAS = [
  revisar("hipoteca-obra-nueva", "tramites", [
    "En una compra sobre plano importa cuándo pagas: los anticipos y sus impuestos llegan antes que la hipoteca de la entrega.",
    "Comprueba la garantía individual de las cantidades anticipadas y el calendario del contrato, además de la vivienda.",
    "La financiación del promotor se puede comparar con otras ofertas. Una simulación actual no asegura financiación dentro de dos años.",
  ], [
    s("Qué cambia entre comprar sobre plano y una vivienda terminada",
      p("Si compras una vivienda terminada, puedes revisar su estado, la documentación y la financiación cerca de la firma. Sobre plano añades otro riesgo: entregar dinero antes de poder recibir la casa. Necesitas que encajen tres calendarios: pagos al promotor, ahorro disponible y aprobación de la hipoteca."),
      p("Un banco puede estudiar tu perfil ahora, pero la [FEIN](/guias/fein-fiae-oferta-vinculante) tiene un periodo de validez. Si la entrega se prevé mucho después, pregunta cuándo repetirá el estudio y qué ocurriría si cambias de trabajo, tienes nuevas deudas o la tasación queda por debajo del precio. No conviertas una preevaluación favorable en una compra que solo puedes pagar si el banco mantiene unas condiciones futuras."),
      ul("Identifica al promotor, la finca, la licencia de edificación y el estado real de la obra.", "Pide el precio desglosado: vivienda, anexos, impuestos y mejoras contratadas.", "Relaciona cada pago con una fecha o un hito comprobable. Conserva contrato, facturas y transferencias.", "Aclara por escrito qué ocurre si se retrasa la entrega o no consigues la financiación necesaria.")),
    s("Un calendario de pagos sin contar dos veces la entrada",
      p(`Supongamos una primera entrega de vivienda libre en Madrid por ${eur(OBRA.precio)} antes de impuestos. Se pacta anticipar el 20 % del precio durante la obra y financiar el 80 % restante al entregar. Para este supuesto, el motor estima ${eur(obraFiscal.impuesto)} de IVA y ${eur(obraFiscal.ajd)} de AJD de compra. No se aplican reducciones personales.`),
      tabla("Dinero entregado al promotor en el ejemplo", ["Momento", "Parte del precio", "IVA", "Pago al promotor"], [
        ["Reserva, incluida en el 20 % anticipado", eur(OBRA.reserva), eur(OBRA.reserva * .1), eur(OBRA.reserva * 1.1)],
        ["Resto de anticipos durante la obra", eur(OBRA.anticipo - OBRA.reserva), eur(ivaAnticipo - OBRA.reserva * .1), eur((OBRA.anticipo - OBRA.reserva) * 1.1)],
        ["Entrega y escritura", eur(OBRA.precio - OBRA.anticipo), eur(ivaEntrega), eur(OBRA.precio - OBRA.anticipo + ivaEntrega)],
        ["Total", eur(OBRA.precio), eur(obraFiscal.impuesto), eur(OBRA.precio + obraFiscal.impuesto)],
      ], "Se supone que la reserva es un pago a cuenta del precio sujeto a IVA, no una fianza ni un servicio distinto. La hipoteca de 200.000 € se desembolsa a la entrega. El tratamiento de una reserva concreta depende de su contrato."),
      p(`Antes de la entrega habrás aportado ${eur(OBRA.anticipo + ivaAnticipo)}. Para la firma todavía necesitarás aproximadamente ${eur(faltaFirma)} propios: ${eur(ivaEntrega)} de IVA pendiente, ${eur(obraFiscal.ajd)} de AJD y ${eur(obraFiscal.otrosGastos)} de servicios estimados de compra y tasación. Aportación total estimada: ${eur(ahorroObra)}. El préstamo cubre la parte pendiente del precio, no elimina estos impuestos y gastos.`),
      nota("El IVA de los anticipos ya está pagado", "En las operaciones sujetas a IVA, los pagos anticipados devengan el impuesto por el importe cobrado. En el ejemplo, los 5.000 € de IVA anticipado forman parte de los 25.000 € totales: no vuelvas a sumar 25.000 € completos al llegar a la escritura."),
      p("Los servicios son una provisión orientativa del modelo, no un presupuesto de profesionales. Añade aparte muebles, mudanza, altas y un colchón para retrasos. Por ejemplo, seis meses adicionales de alquiler a 900 € suponen 5.400 € que no aparecen en el precio de la casa. Consulta el desglose por territorio en la [calculadora de impuestos y gastos](/herramientas/impuestos-compra-vivienda): Canarias, Ceuta y Melilla tienen impuestos indirectos propios.")),
    s("Cómo comprobar el aval o seguro de los anticipos",
      p("La disposición adicional primera de la Ley de Ordenación de la Edificación exige al promotor garantizar, desde la obtención de la licencia de edificación, la devolución de las cantidades anticipadas si la construcción no comienza o no llega a buen fin en el plazo acordado. La cobertura incluye los impuestos aplicables y el interés legal. Las cantidades deben ingresarse en una cuenta especial separada de otros fondos del promotor."),
      ol("Pide el documento individual que te identifica como comprador y concreta la vivienda y las cantidades garantizadas. Un anuncio de que la promoción tiene aval no basta para revisar tu cobertura.", "Comprueba la entidad avalista o aseguradora, los importes, la fecha de entrega y que los nuevos pagos quedan cubiertos. Pregunta cómo se acredita cada ampliación.", "Transfiere al destino identificado para los anticipos y guarda justificantes y facturas. Contrasta cualquier cambio de cuenta por un canal conocido.", "Si no hay licencia o te piden pagar antes de ella, revisa expresamente la protección de ese dinero antes de comprometerlo. No des por supuesto que todas las reservas están cubiertas del mismo modo."),
      p("Ante un incumplimiento, revisa el contrato y el procedimiento de reclamación de la garantía. La ley contempla requisitos y plazos para dirigirse al promotor y al garante: no basta con dejar de pagar ni con esperar indefinidamente. Un aval de anticipos protege unas cantidades frente a ciertos incumplimientos; no es el seguro de los defectos de construcción.")),
    s("La hipoteca del promotor también se compara",
      p("Si existe un préstamo del promotor, subrogarte puede ser una posibilidad. Pide saldo, plazo, tipo, comisiones, productos y gastos que asumirías. La entidad estudia tu solvencia y debe aceptar la operación; comprar en esa promoción no garantiza la subrogación."),
      p("Solicita una alternativa con el mismo capital y plazo y compara la TAE, el coste de los productos y el desembolso inicial. Aclara cómo se cancelará o liberará la carga del promotor si eliges otra entidad y qué parte corresponde a cada interviniente. No aceptes un reparto verbal de gastos ni des por hecho que tienes que contratar con el banco del constructor."),
      p("Reserva margen para la tasación y la documentación precontractual. La firma del préstamo no consiste solo en tener una cuota aceptable: tendrás que revisar la oferta y acudir al asesoramiento notarial previo que corresponda. Tienes un recorrido detallado en [antes de firmar ante notario](/guias/proceso-firma-hipoteca-notaria).")),
    s("Qué revisar en el contrato y en la entrega",
      tabla("Documentos y preguntas para cada fase", ["Fase", "Qué pedir", "Qué debe quedar claro"], [
        ["Antes de reservar", "Identidad del promotor, planos y memoria de calidades", "Qué compras, qué incluye el precio y cuándo recuperas la reserva"],
        ["Durante la obra", "Licencia, contrato, garantía y justificantes", "Hitos, fecha de entrega, cambios y protección de los anticipos"],
        ["Antes de escriturar", "Documentación de final de obra y ocupación o equivalente, certificado energético y situación registral", "Que la vivienda puede entregarse y utilizarse conforme a las reglas del lugar"],
        ["Al recibir las llaves", "Documentación del edificio, manuales, garantías y relación de incidencias", "Estado real, responsables y canales de subsanación"],
      ], "La denominación y el trámite de los documentos de ocupación varían según el territorio y el caso. Esta lista sirve para pedir y revisar el expediente, no para sustituir su comprobación técnica o jurídica."),
      p("Visita con tiempo y anota fotografías, fecha y defectos concretos: persianas, ventanas, grifería, enchufes, acabados, humedad y elementos comunes. Pide constancia de las incidencias. Los plazos de responsabilidad de la LOE distinguen daños de terminación, habitabilidad y estructura; no todos los problemas tienen la misma cobertura ni se reclaman de la misma manera."),
      nota("Entrega y financiación deben encajar", "Antes del último pago, confirma cuánto desembolsa el banco, cuánto queda por pagar al promotor y cuánto aportarás tú. Si la financiación resulta insuficiente, revisa las condiciones del contrato: una denegación bancaria no cancela automáticamente la compra sin consecuencias.")),
  ], [
    faq("¿La hipoteca paga las cuotas de la obra?", "En el ejemplo, no: se dispone del préstamo al entregar la vivienda y los anticipos salen de tus fondos. Si te ofrecen otra estructura de financiación, pide sus condiciones y costes por escrito."),
    faq("¿Tengo que sumar la reserva al 20 % de entrada?", "Depende de lo pactado. Si la reserva se descuenta del 20 % anticipado, ya está incluida. Haz un calendario que sume el precio completo una sola vez y separe los impuestos de cada pago."),
    faq("¿Es obligatorio subrogarse en el préstamo del promotor?", "No des por obligatoria esa opción. Compara las condiciones y revisa cómo se libera la carga existente si eliges otra entidad. La subrogación requiere el estudio y aceptación de la entidad."),
    faq("¿Un aval garantiza que no habrá retrasos ni defectos?", "No. La garantía de anticipos cubre la devolución prevista en la ley ante determinados incumplimientos. Los retrasos, la entrega y los daños de construcción requieren revisar sus condiciones y procedimientos propios."),
  ], [F_LOE, F_IVA, F_LCCI, F_BDE_GASTOS, F_BDE_CONTRATACION],
  "Organiza los anticipos, el IVA y el dinero de la firma en una compra de obra nueva. Comprueba garantías, contrato y alternativas a la hipoteca del promotor."),

  revisar("hipoteca-segunda-residencia", "cuenta", [
    "El porcentaje financiado es una condición de la oferta, no una cifra que la ley garantice para una segunda vivienda.",
    "Suma las cuotas que ya pagas y los gastos de las dos casas antes de fijar un presupuesto.",
    "Si compras para alquilar, separa rentabilidad bruta, dinero disponible después de la hipoteca e impuestos.",
  ], [
    s("Primero decide qué uso tendrá la vivienda",
      p("Una casa para vacaciones, una vivienda que usarás algunos meses y un inmueble para alquilar tienen presupuestos diferentes. Especifica el uso real al pedir financiación y al estudiar impuestos, seguros y permisos. Que te guste una vivienda como inversión no significa que el banco vaya a admitir el alquiler previsto como ingreso estable."),
      p("No existe un porcentaje legal único de financiación ni un recargo universal de interés para una segunda residencia. La entidad valora tu solvencia, las deudas, la garantía y su política de riesgo. En la calculadora principal usamos un 70 % como hipótesis para segunda vivienda; tu oferta puede ser distinta. Una tasación alta tampoco asegura que puedas aportar menos ahorro.")),
    s("Cuánto ahorro exige cada porcentaje de financiación",
      p(`Comparemos una vivienda usada de ${eur(SEGUNDA.precio)} en Madrid, con base fiscal igual al precio, sin beneficios personales. Los gastos de compra y tasación estimados por la herramienta suman ${eur(segundaFiscal.total)}, de los que ${eur(segundaFiscal.impuesto)} son ITP. Usamos un TIN fijo hipotético del 3 % y 25 años.`),
      tabla("Tres escenarios para la misma segunda vivienda", ["Financiación supuesta", "Préstamo", "Entrada", "Entrada y gastos", "Cuota mensual"], [.6, .7, .8].map(ltv => [
        pct(ltv * 100), eur(SEGUNDA.precio * ltv), eur(SEGUNDA.precio * (1 - ltv)), eur(SEGUNDA.precio * (1 - ltv) + segundaFiscal.total), eur(cuotaMensual(SEGUNDA.precio * ltv, SEGUNDA.tin, SEGUNDA.meses), 2),
      ]), "Los porcentajes son escenarios, no ofertas ni un derecho a financiación. No se incluyen muebles, reformas, mudanza ni reserva de emergencia. Los gastos de servicios son estimaciones, no presupuestos profesionales."),
      p("Con el 70 % financiado, necesitas 60.000 € de entrada más los gastos. Con el 80 % aportas menos al principio, pero debes más capital y pagas una cuota mayor. La comparación útil empieza con la liquidez que queda después de comprar, no solo con el porcentaje que te presta el banco. Adapta los impuestos a la ubicación con la [herramienta de gastos](/herramientas/impuestos-compra-vivienda).")),
    s("Dos casas significan dos presupuestos",
      p(`Supongamos ingresos netos de 3.500 € al mes, una hipoteca actual de 650 € y la nueva cuota de ${eur(cuotaSegunda, 2)} del escenario al 70 %. Solo los dos préstamos absorben ${pct((650 + cuotaSegunda) / 3500 * 100, 1)} de los ingresos. Todavía faltan los gastos de vida y el mantenimiento de las dos viviendas. Ese porcentaje no es una aprobación bancaria.`),
      ul("Suma hipotecas, préstamos personales, cuotas de coche y cualquier deuda periódica.", "Anota IBI, comunidad, seguros, suministros mínimos y desplazamientos a la segunda casa.", "Separa una partida para reparaciones y posibles derramas; una casa vacía también tiene gastos.", "Mantén una reserva que permita pagar sin depender de un alquiler inmediato o de vender otro activo."),
      p("En este ejemplo, reservar además 250 € mensuales para la segunda casa eleva los compromisos de vivienda a unos 1.564 € al mes. No confundas esa suma con la ratio de cuotas: incluye una provisión de gastos y sirve para comprobar cuánto dinero te queda para vivir. Si ya necesitas casi todos tus ingresos para sostener ambas casas, bajar la cuota a costa de alargar mucho el préstamo no resuelve por sí solo el presupuesto.")),
    s("Si alquilas: calcula ocupación, gastos y flujo de caja",
      p(`Utilicemos la misma compra de ${eur(SEGUNDA.precio)} y el préstamo de 140.000 €. Supongamos un alquiler de ${eur(SEGUNDA.renta)} por mes cobrado y ${eur(SEGUNDA.gastosAnuales)} anuales para gastos del propietario y mantenimiento. Son hipótesis; no se han tomado anuncios ni rentas de una localidad real.`),
      tabla("Cómo cambia la caja cuando no cobras todos los meses", ["Meses cobrados al año", "Alquiler cobrado", "Después de gastos e hipoteca"], [12, 10, 8].map(meses => [
        String(meses), eur(meses * SEGUNDA.renta), eur(meses * SEGUNDA.renta - SEGUNDA.gastosAnuales - cuotaSegunda * 12, 2),
      ]), "Flujo anual antes de impuestos: alquiler cobrado menos 3.000 € de gastos supuestos y 12 cuotas del préstamo. No incluye obras extraordinarias, revalorización, venta ni costes de gestión adicionales. Los 8, 10 y 12 meses son pruebas de sensibilidad, no previsiones de ocupación."),
      p(`Con doce meses cobrados, la rentabilidad bruta sobre el precio sería del ${pct(SEGUNDA.renta * 12 / SEGUNDA.precio * 100, 1)}. Esa cifra ignora los gastos de compra, el mantenimiento, los impuestos y la financiación. La caja anual antes de impuestos del ejemplo sería negativa: ${eur(SEGUNDA.renta * 12 - SEGUNDA.gastosAnuales - cuotaSegunda * 12, 2)}. Son medidas diferentes: la cuota devuelve capital además de pagar intereses, y el capital devuelto no equivale a un gasto fiscal deducible.`),
      p("Comprueba la demanda con datos del lugar y contempla impagos, periodos vacíos y cambios de inquilino. Si el uso previsto es turístico o temporal, revisa la normativa autonómica y municipal y las reglas de la comunidad antes de comprar. No presupongas que una vivienda anunciada como inversión tiene todos los permisos ni que podrás alquilarla bajo cualquier modalidad.")),
    s("Impuestos durante la compra y mientras la conservas",
      p("El impuesto de compra depende de la operación y del territorio: normalmente ITP en segunda mano; en una primera entrega, el impuesto indirecto correspondiente y, cuando proceda, AJD de compra. Los beneficios que exijan vivienda habitual no se aplican por ser joven ni por comprar tu primer inmueble si el destino real no cumple la norma. No traslades un tipo reducido de una operación anterior sin comprobar sus requisitos."),
      p("Para una persona sujeta al IRPF, una vivienda urbana a su disposición que no sea habitual puede generar imputación de rentas inmobiliarias, aunque no se utilice durante todos esos días. Si está arrendada, hay que distinguir los periodos alquilados de los periodos a disposición y declarar lo que corresponda. La guía de la AEAT explica el ámbito y las excepciones; no hay un impuesto anual único que se pueda estimar solo con el precio de compra."),
      p("Añade el IBI y los tributos o tasas locales que correspondan. Si eres no residente fiscal, el tratamiento de las rentas se estudia en el IRNR, con reglas diferentes: consulta la [guía de no residentes](/guias/hipoteca-no-residentes-extranjeros). Para valorar la operación completa, no confundas una rentabilidad antes de impuestos con lo que podrás gastar cada mes.")),
    s("Qué llevar al banco antes de reservar",
      ol("Prepara saldos y cuotas de todas tus deudas, ingresos acreditables y ahorro disponible después de los gastos de compra.", "Pide escenarios con el mismo precio, plazo y porcentaje financiado. Identifica qué ingresos por alquiler acepta realmente la entidad.", "Revisa estado del edificio, cargas, comunidad y obras pendientes con la documentación del inmueble.", "Calcula un presupuesto sin alquiler y otro con menos meses cobrados. Decide qué reserva necesitas para poder sostenerlos.", "Lee el contrato de reserva o arras y la consecuencia de no obtener financiación antes de entregar dinero."),
      p("Puedes ajustar cuotas y plazos en la [calculadora de cuota](/herramientas/cuadro-amortizacion-hipoteca). Si estás comparando comprar para uso propio o continuar alquilando, la [guía de comprar o alquilar](/guias/comprar-o-alquilar-con-numeros) trata esa decisión; no presupone que adquirir una segunda vivienda sea la mejor inversión para todos.")),
  ], [
    faq("¿El banco solo puede financiar el 70 %?", "No es un límite legal universal. En la calculadora es una hipótesis del modelo para segunda vivienda. La financiación real depende de tu expediente, la garantía y la oferta de la entidad."),
    faq("¿El alquiler futuro paga por sí solo la hipoteca?", "Puede no hacerlo. Calcula gastos, impuestos, periodos vacíos y reparaciones además de la cuota. El banco puede no reconocer toda la renta prevista como ingreso."),
    faq("¿Pago algo si la casa se queda vacía?", "Siguen existiendo comunidad, IBI y otros gastos. Además, en IRPF puede proceder imputación de rentas por los días a disposición, con las excepciones que establece la normativa."),
    faq("¿Una cuota baja significa que la inversión es rentable?", "No. Puedes reducir cuota alargando plazo y aumentar intereses. Compara el coste de compra, los ingresos realistas y el dinero disponible después de todos los gastos."),
  ], [F_BDE_CONTRATACION, F_LCCI, F_IMPUTACION, F_TRLRHL],
  "Calcula entrada, cuotas y gastos de una segunda vivienda. Compara financiación al 60, 70 y 80 % y prueba cuánto queda si el alquiler pasa meses vacío."),
].map(guia => ({ ...guia, actualizada: "2026-11-15" }));
