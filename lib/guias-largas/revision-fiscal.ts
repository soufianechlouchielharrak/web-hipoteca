import { impuestosCompra } from "@/lib/herramientas";
import { CCAA, type Ccaa } from "@/lib/hipoteca/datos";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { FISCALIDAD, F_IVA, F_ITP_ESTATAL, REVISION_FISCAL } from "@/lib/hipoteca/fiscalidad";
import { revisar, p, s, ul, ol, faq, tabla, nota } from "./revision-helpers";

const territorios = Object.keys(CCAA) as Ccaa[];
const usado = (precio: number, ccaa: Ccaa) => impuestosCompra({ precio, ccaa, vivienda: "usada" });
const nuevo = (ccaa: Ccaa) => impuestosCompra({ precio: 200000, ccaa, vivienda: "nueva" });
const fuentes = [F_IVA, F_ITP_ESTATAL, ...territorios.flatMap(c => FISCALIDAD[c].fuentes)]
  .filter((f, i, todas) => todas.findIndex(v => v.url === f.url) === i);

export const GUIAS_REVISION_FISCAL = [{
  ...revisar("impuestos-compra-vivienda-itp-iva-ajd", "tramites", [
    "Comprueba primero si la transmisión está sujeta a ITP o a IVA, IGIC o IPSI: el anuncio «a estrenar» no resuelve esa clasificación.",
    "La base fiscal puede superar el precio. Después hay que aplicar la tarifa de tu territorio, que puede ser progresiva o cambiar para toda la base.",
    "El AJD de la escritura de compra es distinto del AJD del préstamo. No confundas tampoco un tipo general con un beneficio condicionado.",
  ], [
    s("Qué impuesto corresponde a tu compra",
      p("En una segunda transmisión de vivienda sujeta a TPO, el comprador ingresa el ITP en la administración competente. En la primera entrega del promotor sujeta y no exenta de IVA, la referencia general de vivienda es el 10 %, con supuestos protegidos al 4 %. Canarias tiene IGIC y Ceuta y Melilla tienen IPSI. La escritura de compra de una primera entrega puede tributar además por AJD variable, con exenciones y tipos propios de cada territorio."),
      p("La antigüedad o el aspecto del piso no bastan para clasificar la operación: hay entregas posteriores, rehabilitaciones, usos previos y otras circunstancias. Si el vendedor propone una operación con renuncia a la exención de IVA, no utilices el escenario estándar de esta guía. Confirma el tratamiento antes de calcular el dinero que necesitas para firmar.")),
    s("Precio, base fiscal y tasación: comprueba qué cifra usas",
      p("Para ITP, el valor fiscal no siempre coincide con lo que pagas. En el régimen común puede intervenir el valor de referencia del Catastro; si el valor declarado o el precio son superiores, debe comprobarse la mayor magnitud aplicable. Si no existe valor de referencia, tampoco debes presumir que la administración no podrá comprobar el valor. En los territorios forales hay reglas de valoración propias."),
      tabla("Una base mayor puede aumentar el desembolso aunque el precio no cambie", ["Precio pagado", "Base fiscal supuesta", "ITP con tipo hipotético del 7 %"], [
        [eur(200000), eur(200000), eur(14000)],
        [eur(200000), eur(220000), eur(15400)],
      ], "Ejemplo aritmético: el 7 % es una hipótesis, no un beneficio atribuido a ninguna persona. Una base de 220.000 € añade 1.400 € de ITP sin cambiar el precio de compra."),
      p("La tasación hipotecaria sirve para el estudio de la garantía bancaria; no sustituye esa comprobación tributaria. La [calculadora de impuestos](/herramientas/impuestos-compra-vivienda) permite indicar un valor fiscal para ITP y utiliza el mayor entre ese dato y el precio. Si lo dejas vacío, supone que la base coincide con el precio. Para IVA y AJD usa el precio sin impuestos: si tu base de AJD es superior, hay que revisar ese importe aparte.")),
    s("Un tramo marginal y un cambio de tipo sobre toda la base son cosas distintas",
      p("En una tarifa progresiva, cada porción de la base paga su porcentaje. Por ejemplo, en Cataluña una base de 800.000 € suma 60.000 € por los primeros 600.000 € y 22.000 € por los 200.000 € siguientes: 82.000 € de ITP, con un tipo efectivo del 10,25 %. No se aplica el 11 % a toda esa compra."),
      tabla("Ejemplos de tarifas estándar, calculados por el motor de la web", ["Territorio", "Base supuesta", "ITP estimado", "Tipo efectivo"],
        ([["aragon", 500000], ["castilla-y-leon", 300000], ["cataluna", 800000], ["asturias", 300001], ["valenciana", 1000001]] as [Ccaa, number][]).map(([c, precio]) => {
          const r = usado(precio, c);
          return [CCAA[c].nombre, eur(precio), eur(r.impuesto, 2), pct(r.tipo, 2)];
        }),
        "Compra completa de vivienda libre por persona física, sin beneficios personales. En Asturias y en la Comunitat Valenciana, superar el umbral cambia el tipo de toda la base. Los importes estiman la tarifa y no reproducen todos los redondeos oficiales del tipo medio."),
      nota("El límite importa también al calcular tu presupuesto", "La calculadora de presupuesto utiliza la tarifa correspondiente al precio que está evaluando. No multiplica todas las viviendas de una comunidad por el tipo del primer tramo. Aun así, supone base fiscal igual al precio y no verifica reducciones personales.")),
    s("Tarifas y alcance de las referencias territoriales",
      p("Referencias revisadas el 15 de noviembre de 2026 para una compra estándar por persona física, en pleno dominio. Se excluyen beneficios personales, grandes tenedores, edificios enteros, locales, garajes separados, vivienda protegida y operaciones empresariales especiales. Consulta las fuentes al final y las notas del territorio seleccionado en la herramienta."),
      tabla("ITP estándar y AJD de compra de vivienda", ["Territorio", "ITP de segunda mano", "AJD en primera entrega"],
        territorios.map(c => [CCAA[c].nombre, FISCALIDAD[c].itp, FISCALIDAD[c].ajd]),
        "AJD se refiere a la escritura de compra, no a la de préstamo. En el País Vasco hay tres haciendas forales: la referencia de AJD recoge la exención de primera transmisión de vivienda, con límites propios para anexos. En Ceuta y Melilla se muestra el efecto de la bonificación territorial del 50 % para el supuesto indicado."),
      p("En Cantabria, el 7 % hasta 300.000 € y el 9 % sobre el exceso pertenecen al beneficio de vivienda habitual. El escenario estándar usa el 9 % general y no da por comprobados los requisitos. En la Comunitat Valenciana, las referencias generales del 9 % de ITP y 1,4 % de AJD son las vigentes desde el 1 de junio de 2026; existen otros tipos para situaciones concretas.")),
    s("Obra nueva: separa el impuesto indirecto del AJD",
      tabla("Primera entrega estándar de una vivienda de 200.000 €", ["Territorio", "IVA, IGIC o IPSI", "AJD de compra", "Total de impuestos"],
        (["madrid", "baleares", "canarias", "pais-vasco", "ceuta", "melilla"] as Ccaa[]).map(c => {
          const r = nuevo(c);
          return [CCAA[c].nombre, `${r.nombreIndirecto}: ${eur(r.impuesto)}`, eur(r.ajd), eur(r.impuesto + r.ajd)];
        }),
        "Base igual al precio sin impuestos, sin beneficios personales ni vivienda protegida. No incluye entrada ni servicios de notaría, registro, gestoría o tasación."),
      p("En Canarias la referencia de esta compra sujeta a IGIC es el 7 % de IGIC más el 1 % de AJD. En Baleares, el AJD pasa del 1,5 % al 2 % para un valor igual o superior a un millón de euros. En Madrid, la compra por persona física tiene tipos del 0,4 %, 0,5 % y 0,75 % según valor: hasta 120.000 €, hasta 180.000 € y por encima, respectivamente. Cada tipo de AJD se aplica sobre toda la base del supuesto, no por porciones."),
      p("El AJD de la escritura del préstamo con garantía hipotecaria corresponde al prestamista en los términos de la normativa aplicable. Eso no elimina el impuesto de la escritura de compra. Al recibir la provisión de fondos, pide que ambos actos y sus gastos estén separados para no sumar dos veces una partida o atribuirte el impuesto del banco.")),
    s("Cómo comprobar un tipo reducido sin aplicarlo por intuición",
      ol("Identifica la norma y la administración competente para la ubicación del inmueble y la fecha de la compra.", "Revisa todos los requisitos: edad a la fecha exigida, renta o patrimonio, valor de la vivienda, uso habitual, primera vivienda y demás condiciones del beneficio.", "Comprueba cómo se aplica si compran varias personas: no presupongas que el derecho de una beneficia a todas.", "Pide la documentación que acredita el derecho y los plazos de ocupación o mantenimiento; un incumplimiento posterior puede exigir regularizar.", "Solo entonces introduce el tipo confirmado en la herramienta. Si se trata de una tarifa especial por tramos, necesita el tipo efectivo de tu operación, no solo el tipo inicial."),
      p("La herramienta permite sustituir el ITP o los tipos de IVA, IGIC, IPSI y AJD por valores confirmados. Aceptar una cifra en un campo no acredita el beneficio. Si cambias el precio o la base fiscal, vuelve a comprobar un tipo efectivo personalizado: puede dejar de representar la misma tarifa. No dependas de una reducción sin confirmar para entregar arras.")),
    s("Prepara una provisión que incluya algo más que impuestos",
      ul("Entrada: parte del precio que no cubre el préstamo, según la financiación realmente aceptada.", "Impuestos: calculados con la base y tarifa que correspondan, distinguiendo compra y préstamo.", "Otros gastos: pide presupuestos de servicios e identifica quién debe pagarlos; la herramienta usa estimaciones.", "Reserva posterior: mudanza, obras e imprevistos se calculan aparte de la liquidación tributaria."),
      p("Guarda la norma consultada, la fecha, la base usada y los justificantes de pago. Confirma el plazo y el procedimiento con la administración: no existe un único calendario que sirva para todas las comunidades e impuestos. Para reunir el dinero y los documentos puedes seguir las guías de [ahorro para comprar](/guias/cuanto-ahorrar-entrada-hipoteca), [gastos de compra](/guias/gastos-comprar-vivienda) y [firma notarial](/guias/proceso-firma-hipoteca-notaria).")),
  ], [
    faq("¿La calculadora aplica ya los tramos generales?", "Sí, distingue las escalas marginales y los tipos que cambian para toda la base. Supone una compra estándar completa; no incluye todos los beneficios ni redondeos de la autoliquidación oficial."),
    faq("¿Qué pasa si el valor de referencia supera el precio?", "Hay que comprobar la base imponible que corresponde. En la herramienta de ITP puedes indicar el valor fiscal verificado: el cálculo utiliza el mayor entre ese valor y el precio."),
    faq("¿Pagar IVA elimina el AJD?", "No necesariamente. La escritura de compra puede tributar además por AJD variable, aunque existen exenciones. Es distinto del AJD del préstamo hipotecario."),
    faq("¿Puedo elegir la comunidad con menos impuestos?", "La comparación sirve para comparar operaciones en territorios distintos. No permite elegir dónde tributa una misma vivienda situada en otro territorio."),
  ], fuentes,
  "ITP, IVA, IGIC, IPSI y AJD al comprar vivienda: bases fiscales, tramos, fuentes por territorio y ejemplos para preparar el dinero de la firma."),
  actualizada: REVISION_FISCAL,
}];
