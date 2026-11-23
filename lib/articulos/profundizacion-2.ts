import { p, s, tabla, ul, ol, faq, F_BDE_GUIA, F_LCCI, F_CIVIL, euros } from "./base";
import { F_SEGUROS, F_PRODUCTOS } from "../guias-largas/revision-helpers";
import { cuotaMensual, cuadro, sumaIntereses, calcularOferta, pendienteTras } from "../herramientas";
import type { Ampliaciones } from "./profundizacion-tipos";

const cuota = (capital: number, tin: number, anos: number) => cuotaMensual(capital, tin, anos * 12);
const intereses = (capital: number, tin: number, anos: number) => sumaIntereses(cuadro(capital, tin, anos * 12));
const r = (n: number) => Math.round(n / 100) * 100;
const pct = (n: number) => n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " %";

const F_ET = { label: "BOE: Estatuto de los Trabajadores, artículo 14 (periodo de prueba)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430" };

/** Segundo lote: perfiles laborales, avales y ofertas. */
export const AMPLIACIONES_2: Ampliaciones = {
  "hipoteca-contrato-temporal": {
    secciones: [
      s("Cómo lee un banco un contrato temporal",
        p("Una entidad que concede una hipoteca a veinte o treinta años busca ingresos que previsiblemente se mantengan durante ese tiempo. Un contrato temporal, por definición, tiene fecha de fin, y por eso suele considerarse con más cautela que uno indefinido. Eso no significa que la respuesta sea siempre negativa: cuenta la antigüedad acumulada, la renovación habitual en tu sector, tu historial y el resto de la operación."),
        p("Piensa en lo que el banco necesita poder afirmar: que tus ingresos seguirán existiendo cuando venzan las primeras cuotas. Cualquier documento que apoye esa afirmación mejora tu solicitud; cualquier incertidumbre la debilita.")),
      s("Qué documentos aportan más credibilidad",
        ul("**Vida laboral actualizada,** que muestra tu continuidad aunque hayas cambiado de contrato: años seguidos con la misma empresa pesan más que contratos sueltos.", "**Contrato en vigor y sus prórrogas,** con la fecha de fin y, si existe, una carta de la empresa indicando que se prevé renovar o convertir en indefinido.", "**Nóminas de los últimos meses** y la declaración de la renta, para acreditar el nivel real de ingresos.", "**Ahorro acreditado:** saldo en cuentas y su antigüedad, porque una entrada mayor reduce el riesgo percibido."),
        p("Si trabajas en un sector donde la contratación temporal encadenada es lo habitual (educación, hostelería, campañas agrarias), una trayectoria larga y sin huecos puede valer más que el tipo de contrato. Explica esa trayectoria por escrito en lugar de dejar que el analista la deduzca.")),
      s("Opciones para reforzar la operación",
        ol("Esperar a una conversión a indefinido o a acumular más antigüedad si estás cerca de ella.", "Aportar una entrada superior al 20 %, de modo que el préstamo sea menor en relación con el valor.", "Sumar un segundo titular con ingresos estables; ambos responderán del total de la deuda.", "Valorar un avalista, sabiendo lo que implica; la guía de [aval de los padres](/guias/hipoteca-aval-padres-riesgos) detalla los riesgos.", "Reducir la cuota solicitada y alargar el plazo con prudencia, comprobando el coste total con el [cuadro de amortización](/herramientas/cuadro-amortizacion-hipoteca).")),
      s("Qué evitar",
        ul("Pedir muchas tasaciones o estudios simultáneos sin orden: cada entidad abre expediente y consulta registros, y conviene ir con la documentación preparada.", "Pagar arras antes de tener una respuesta; la guía de [arras condicionadas](/guias/arras-condicionadas-concesion-hipoteca) explica cómo protegerte.", "Dar por hecho que una promesa verbal de renovación equivale a un compromiso.")),
    ],
    faq: [
      faq("¿Me puede conceder una hipoteca un banco con contrato temporal?", "Puede, pero no hay garantía. Depende de la entidad, de tu antigüedad, del sector, del ahorro aportado y de otros factores. Un asesor o intermediario puede orientarte sobre qué entidades valoran mejor tu perfil."),
      faq("¿Cuánto tiempo debería llevar en la empresa?", "No existe una cifra universal. Cuanto más antigüedad y continuidad puedas acreditar, mejor se valora la operación; consulta con el banco qué documentación acepta."),
    ],
  },

  "hipoteca-periodo-prueba": {
    secciones: [
      s("Qué es el periodo de prueba y por qué importa a un banco",
        p("Durante el periodo de prueba, tanto el trabajador como la empresa pueden terminar la relación laboral sin necesidad de alegar causa y, normalmente, sin indemnización. Para quien presta dinero a treinta años, esa facilidad de terminación significa que los ingresos aún no están consolidados. Por eso, la mayoría de las entidades prefieren esperar a que acabe el periodo de prueba antes de conceder una hipoteca."),
        p("El Estatuto de los Trabajadores permite pactar un periodo de prueba que, salvo que el convenio disponga otra cosa, no puede exceder de seis meses para los técnicos titulados ni de dos para los demás trabajadores; en empresas de menos de 25 trabajadores, hasta tres meses para quienes no sean técnicos titulados. Revisa tu contrato y tu convenio para saber cuándo termina el tuyo.")),
      s("Qué puedes hacer mientras tanto",
        ul("Aprovecha para preparar la documentación, calcular tu presupuesto y comparar condiciones con la [calculadora de cuota](/guias/cuota-hipoteca-ejemplos-importe-plazo).", "Pide una simulación o un estudio previo informal; algunas entidades orientan antes de que acabes el periodo de prueba, sin comprometerse.", "Evita pagar arras o reservas condicionadas a una hipoteca que el banco no puede concederte todavía.", "Mantén el ahorro y no contraigas nuevas deudas."),
        p("Si estás cerca del final del periodo, puede ser razonable esperar a tener la primera o segunda nómina posterior. Con esa información tu solicitud se presenta con un contrato consolidado y no sujeto a desistimiento libre.")),
      s("Si cambias de empresa y vuelves a estar en prueba",
        p("El cambio a un puesto mejor pagado puede mejorar tus ingresos, pero reinicia la valoración de estabilidad. Antes de aceptar una oferta, piensa en el calendario: si estás a punto de firmar una hipoteca, un cambio de trabajo puede aplazar o complicar la operación. La guía [cambiar de trabajo antes de firmar](/guias/cambiar-trabajo-antes-firmar-hipoteca) explica qué debes comunicar y qué consecuencias puede tener.")),
    ],
    faq: [
      faq("¿Puedo pedir la hipoteca el primer día de contrato?", "Puedes solicitarla, pero la entidad probablemente querrá esperar a ver la continuidad. Con un periodo de prueba en curso, es poco habitual que se conceda."),
      faq("¿Qué pasa si me despiden después de firmar?", "La hipoteca sigue vigente y debes seguir pagando. Por eso es importante mantener una reserva y conocer cuál es tu protección: consulta la guía de [qué hacer si no puedes pagar](/guias/que-hacer-si-no-puedes-pagar-hipoteca)."),
    ],
    fuentes: [F_ET],
  },

  "hipoteca-aval-padres-riesgos": {
    secciones: [
      s("Qué firma realmente un avalista",
        p("Un aval o fianza personal no es un gesto simbólico: el fiador se compromete a responder de la deuda si el deudor no la paga. Según el Código Civil, el deudor responde con todos sus bienes, presentes y futuros, y el fiador, al asumir esa responsabilidad, pone en juego su propio patrimonio: ahorros, otros inmuebles y, en su caso, su vivienda."),
        p("La fianza puede ser simple o solidaria. En la solidaria, el banco puede reclamar directamente al fiador sin agotar antes los bienes del deudor principal; muchas escrituras incluyen la renuncia expresa a los beneficios de excusión, orden y división. Pide una copia del borrador y léelo con calma.")),
      s("Aval personal o garantía con otra vivienda",
        tabla("Dos formas habituales de respaldo familiar", ["Modalidad", "Quién responde", "Qué se arriesga"],
          [["Aval o fianza personal", "El fiador, con todo su patrimonio", "Ahorros, ingresos y bienes presentes y futuros"],
           ["Hipoteca sobre un inmueble ajeno", "El bien hipotecado y, según el pacto, el garante", "La vivienda aportada como garantía; se debe leer la extensión de la responsabilidad"]],
          "La ley prevé que quienes garantizan el préstamo reciban información precontractual y asesoramiento notarial. No firmes sin entender el alcance de tu posición."),
        p("En cualquiera de los dos casos, la edad y los ingresos del garante importan. Un padre o madre jubilado que avala puede ver comprometida su pensión o su vivienda habitual si el hijo deja de pagar. Hablad con claridad de los escenarios malos antes de decidir.")),
      s("Preguntas que debe hacerse una familia antes de avalar",
        ol("¿Podría el avalista asumir las cuotas durante varios meses si hiciera falta?", "¿Qué ocurre con su patrimonio y con la herencia si la deuda no se paga?", "¿Hay un límite de importe o de plazo para el aval, o cubre toda la deuda hasta su cancelación?", "¿Existe la posibilidad de liberar el aval cuando el deudor haya pagado una parte o haya mejorado su situación? Pídelo por escrito si es una condición.", "¿El préstamo se concede a una sola persona o hay más titulares? Cada uno responde del total.")),
      s("Alternativas al aval",
        ul("**Una entrada mayor** mediante ahorro propio o una ayuda familiar bien documentada (consulta [donación o préstamo familiar](/guias/donacion-prestamo-familiar-entrada)).", "**Un segundo titular** que comparta la propiedad y la deuda.", "**Aplazar la compra** hasta consolidar ingresos o antigüedad.", "**Líneas de aval públicas** para jóvenes, cuyos requisitos hay que comprobar en cada convocatoria (ver [jóvenes y ayudas](/guias/hipoteca-jovenes-ayudas-aval)).")),
    ],
    faq: [
      faq("¿Puede el banco quedarse con la casa del avalista?", "Solo si el avalista hipotecó su vivienda como garantía o si, tras una reclamación judicial, se ejecuta su patrimonio. Una fianza personal responde con los bienes del fiador, no con uno concreto salvo pacto de hipoteca."),
      faq("¿Se puede cancelar un aval antes de que termine la hipoteca?", "Solo si el banco lo acepta: por ejemplo, al amortizar parte del capital o al mejorar la solvencia del deudor. Hay que pactarlo y reflejarlo por escrito."),
    ],
    fuentes: [F_CIVIL],
  },

  "hipoteca-con-sin-bonificaciones": {
    secciones: [
      s("Cómo convertir una bonificación en un coste anual comparable",
        p("Una bonificación reduce el tipo de interés a cambio de que contrates otros productos: seguros, plan de pensiones, tarjeta, domiciliación de nómina. El truco para compararla es sumar al coste de la cuota el coste anual de esos productos y calcular la TAE de la oferta completa. Una bonificación de 0,5 puntos puede compensar o no, según lo que cuesten los productos y el tiempo que los mantengas."),
        (() => {
          const capital = 150000, anos = 30;
          const sin = calcularOferta(capital, anos, { tin: 3.2, apertura: 0, gastosIniciales: 0, costeAnual: 0 });
          const con = calcularOferta(capital, anos, { tin: 2.6, apertura: 0, gastosIniciales: 0, costeAnual: 780 });
          return tabla("Préstamo de 150.000 euros a 30 años: dos ofertas hipotéticas", ["Concepto", "Sin bonificar", "Con bonificaciones"],
            [["TIN", "3,20 %", "2,60 %"],
             ["Cuota del préstamo", euros(sin.cuota, 2), euros(con.cuota, 2)],
             ["Productos vinculados al año", euros(0), euros(780)],
             ["Cuota más productos (mensual)", euros(sin.cuotaConProductos, 2), euros(con.cuotaConProductos, 2)],
             ["Coste total (intereses y productos)", euros(r(sin.costeTotal)), euros(r(con.costeTotal))],
             ["TAE equivalente", pct(sin.tae), pct(con.tae)]],
            "Ofertas inventadas para el ejemplo. La TAE incluye los productos como coste. Si dejas de mantenerlos, el tipo puede subir.");
        })(),
        p("En este caso, la oferta bonificada resulta más barata en total, pero la diferencia depende de que mantengas todos los productos durante todo el plazo y de que su precio sea el competitivo. Si pudieras contratar esos mismos productos más baratos fuera, la ventaja sería mayor; si pierdes alguna bonificación, la oferta puede dejar de compensar.")),
      s("Qué comprobar en la FEIN antes de aceptar",
        ul("Qué productos son obligatorios y cuáles opcionales, y cuánto reducen el tipo cada uno.", "Cuál es la TAE con y sin bonificaciones, y qué TAE variable se informa.", "Cómo y cuándo se revisa el cumplimiento de la vinculación y qué ocurre si dejas de cumplir.", "Si puedes cambiar de compañía de seguros o cancelar un producto sin perder la bonificación.", "Si la bonificación se aplica desde el primer día o tras una revisión."),
        p("La ley prohíbe obligarte a contratar productos con la entidad como condición para conceder el préstamo, pero permite bonificar el tipo si los contratas. La diferencia es sutil: quien no los contrata puede acceder a la hipoteca, con un tipo menos favorable. Revisa la guía de [productos vinculados y bonificaciones](/guias/productos-vinculados-bonificaciones-hipoteca) para la parte regulatoria.")),
      s("Una regla práctica para decidir",
        p("Calcula cuánto ahorras al año en intereses gracias a la bonificación y compáralo con lo que pagas al año por los productos. Si el ahorro supera con holgura el coste, la bonificación compensa; si apenas lo cubre, el riesgo de perderla y la falta de flexibilidad pueden pesar más. Utiliza la [calculadora de TAE](/herramientas/calculadora-tae-hipoteca) para hacerlo con tus ofertas.")),
    ],
    faq: [
      faq("¿Me obligan a contratar un seguro para tener bonificación?", "No pueden obligarte a contratar productos propios como condición del préstamo, pero sí ofrecerte un tipo menor si los contratas. Pregunta por el tipo sin bonificar."),
      faq("¿Qué pasa si cancelo un producto bonificado?", "El banco puede aplicar el tipo sin bonificar desde la siguiente revisión. Lee las condiciones: deben constar en la FEIN y en la escritura."),
    ],
    fuentes: [F_PRODUCTOS, F_LCCI],
  },

  "negociar-hipoteca-oferta-otro-banco": {
    secciones: [
      s("Cuánto vale una mejora de 0,2 puntos",
        p("Negociar tiene sentido cuando sabes cuánto vale cada concesión. Una rebaja de 0,2 puntos en el TIN parece pequeña, pero se acumula durante muchos años. Con 150.000 euros a 30 años, pasar de 3,0 % a 2,8 % ahorra unos " + euros(cuota(150000, 3, 30) - cuota(150000, 2.8, 30), 0) + " al mes y " + euros(r(intereses(150000, 3, 30) - intereses(150000, 2.8, 30))) + " de intereses en total."),
        p("Ahora compara con el coste de un seguro anual de 500 euros que te piden a cambio: durante 30 años suma " + euros(500 * 30) + " sin considerar subidas. La rebaja de intereses sigue compensando por poco, y solo si mantienes ese seguro todo el plazo. Cambiar cualquier otra condición (comisión de apertura, tiempo de vinculación) altera el resultado, por eso la comparación completa vale más que un titular.")),
      s("Un calendario realista de negociación",
        ol("Pide ofertas por escrito a varias entidades con el mismo capital, plazo y vivienda, para que sean comparables.", "Ordénalas por TAE con bonificaciones y sin ellas, y anota qué productos exige cada una.", "Elige las dos mejores y comunica a cada una, con educación, que tienes otra propuesta competitiva, aportando los datos sin enseñar documentos ajenos.", "Pide la propuesta final por escrito, con fecha de vigencia, y comprueba que capital, plazo y condiciones coinciden.", "Respeta el plazo legal: la documentación con las condiciones debe estar a tu disposición con al menos diez días naturales de antelación a la firma.")),
      s("Qué se puede negociar y qué no",
        ul("**Suele ser negociable:** diferencial o tipo fijo, comisión de apertura, nivel de vinculación, plazo de la bonificación.", "**Depende del caso:** comisión por amortización anticipada dentro de los límites legales, gastos de formalización (la ley ya reparte los principales), condiciones del seguro.", "**No es negociable por ley:** los límites legales de intereses de demora y compensaciones; el banco no puede cobrar más de lo que permite la norma."),
        p("Una negociación efectiva se apoya en información, no en presión: cuanto más claro tengas lo que comparas, más fácil será que el interlocutor entienda qué necesitas. Si la entidad rechaza mejorar, tendrás claro si compensa elegir otra.")),
      s("Si usas un intermediario",
        p("Un intermediario de crédito inmobiliario puede negociar con varias entidades, pero debe informarte de sus honorarios, si los hay, y de la vinculación con cada banco. La guía de [cómo elegir un intermediario](/guias/elegir-intermediario-hipotecario) explica qué debes exigir antes de aceptar sus servicios.")),
    ],
    faq: [
      faq("¿Puedo usar la oferta de otro banco como argumento?", "Sí, siempre que sea una propuesta real. Comparte las condiciones relevantes, no documentos con datos personales de terceros."),
      faq("¿Cuánto tiempo tengo para decidir entre ofertas?", "La FEIN tiene un plazo de vigencia indicado en el documento. Revisa su fecha y, si caduca, pide una renovación; la guía [qué hacer si caduca la FEIN](/guias/fein-caduca-antes-firmar) ayuda a gestionarlo."),
    ],
  },

  "hipoteca-carencia-inicial": {
    secciones: [
      s("Qué cambia durante y después de la carencia",
        p("En una carencia de capital solo pagas intereses durante un periodo inicial: la deuda no se reduce. Cuando termina, tienes que devolver el mismo capital en un plazo menor, de modo que la cuota sube. La carencia no elimina el coste: lo desplaza hacia el futuro y, normalmente, lo encarece."),
        (() => {
          const cap = 150000, tin = 3, car = 2, total = 30;
          const sinCar = cuota(cap, tin, total);
          const solo = cap * tin / 1200;
          const trasCar = cuota(cap, tin, total - car);
          const intSin = intereses(cap, tin, total);
          const intCon = solo * car * 12 + intereses(cap, tin, total - car);
          return tabla("150.000 euros al 3 % en 30 años, con y sin 2 años de carencia", ["Concepto", "Sin carencia", "Con carencia de 2 años"],
            [["Cuota durante los dos primeros años", euros(sinCar, 0), euros(solo, 0)],
             ["Cuota desde el tercer año", euros(sinCar, 0), euros(trasCar, 0)],
             ["Capital amortizado en los dos primeros años", euros(r(cap - pendienteTras(cap, tin, total * 12, 24))), euros(0)],
             ["Intereses totales", euros(r(intSin)), euros(r(intCon))]],
            "Ejemplo con tipo constante. Si la hipoteca es variable, las cuotas posteriores dependerán del índice.");
        })(),
        p("La carencia reduce el pago inicial algo más de lo que parece: la diferencia es la parte de capital que dejas de amortizar. A cambio, pagas más intereses totales y la cuota posterior es más alta que sin carencia. No es una forma de abaratar la hipoteca, sino de redistribuir pagos.")),
      s("Cuándo puede tener sentido",
        ul("Una reforma que te impide vivir en la vivienda y obliga a pagar alquiler y cuota a la vez durante un tiempo limitado.", "Una vivienda sobre plano o en construcción, donde aún no disfrutas del inmueble.", "Ingresos previsibles que subirán en un plazo concreto y documentado, por ejemplo al terminar un periodo formativo o al incorporarte a un puesto ya firmado."),
        p("En cualquiera de ellos, comprueba que la cuota posterior sigue siendo asumible con los ingresos que tendrás entonces, no con los que esperas tener. Si el único motivo es que la cuota completa no cabe en tu presupuesto, la carencia solo aplaza el problema.")),
      s("Qué preguntar al banco",
        ul("Si la carencia es de capital total o parcial y cuántos meses dura.", "Cómo cambia la cuota al terminar y qué plazo restante se utiliza.", "Si la carencia afecta a la TAE o a la bonificación del tipo.", "Si puedes amortizar durante la carencia y qué compensación se aplicaría.", "Qué ocurre con las revisiones si la hipoteca es variable."),
        p("Simula el resultado con la [herramienta de cuadro de amortización](/herramientas/cuadro-amortizacion-hipoteca) usando el plazo restante tras la carencia, y compáralo con una hipoteca ordinaria.")),
    ],
    faq: [
      faq("¿La carencia reduce el total que pago?", "No. En general paga más intereses en total, porque durante la carencia no se reduce el capital."),
      faq("¿Puedo pedir la carencia más adelante?", "Es una modificación del contrato que requiere acuerdo con el banco (novación). No existe un derecho general a obtenerla: valora la guía de [subrogación y novación](/guias/subrogacion-novacion-hipoteca)."),
    ],
  },

  "hipoteca-20-o-30-anos": {
    secciones: [
      s("La misma hipoteca a 20 y a 30 años",
        p("El plazo es la palanca más visible de una hipoteca: alargarlo baja la cuota y sube el coste total. Con un préstamo de 180.000 euros y un TIN hipotético del 3 %, esta es la comparación:"),
        tabla("180.000 euros al 3 %, según el plazo", ["Plazo", "Cuota mensual", "Intereses totales", "Pagado en total"],
          [20, 25, 30].map(a => [`${a} años`, euros(cuota(180000, 3, a), 0), euros(r(intereses(180000, 3, a))), euros(r(180000 + intereses(180000, 3, a)))]),
          "Sistema francés y tipo constante. Un plazo mayor también puede cambiar el tipo que ofrece la entidad."),
        p(`Pasar de 20 a 30 años reduce la cuota en unos ${euros(cuota(180000, 3, 20) - cuota(180000, 3, 30), 0)} al mes, pero añade ${euros(r(intereses(180000, 3, 30) - intereses(180000, 3, 20)))} de intereses. Esa diferencia es el precio de la comodidad mensual.`)),
      s("Elegir con criterio, no por la cuota",
        ul("**Elige el plazo corto** si tu presupuesto soporta la cuota con margen de ahorro y quieres reducir intereses.", "**Elige el plazo largo** si necesitas una cuota baja para no comprometer tu reserva, sabiendo que puedes amortizar después.", "**Mira el límite de edad:** muchas entidades fijan una edad máxima al final del hipotecario, por lo que a partir de cierta edad el plazo posible se acorta."),
        p("Una estrategia frecuente: contratar un plazo más largo para tener cuota baja y amortizar de forma voluntaria cuando haya excedentes. Así conservas flexibilidad, pero conviene saber si hay comisión de amortización y cómo se aplica; consulta [amortizar: reducir cuota o plazo](/guias/amortizar-hipoteca-cuota-o-plazo).")),
      s("Qué cambia con un tipo variable",
        p("Si la hipoteca es variable, el plazo afecta a cuánto sube la cuota cuando sube el tipo. Con plazos largos, el efecto de una subida es mayor en términos absolutos, porque queda más capital pendiente durante más años. Prueba un escenario de subida con el [comparador de tipos](/herramientas/comparador-tipos-hipoteca) antes de decidir.")),
    ],
    faq: [
      faq("¿Es mejor una hipoteca a 20 años si puedo pagarla?", "Si la cuota cabe con holgura y mantienes tu reserva, reduce intereses. Si te deja justo, un plazo más largo ofrece más seguridad."),
      faq("¿Puedo acortar el plazo más adelante?", "Sí, mediante amortizaciones anticipadas voluntarias o con un acuerdo de novación. Revisa la compensación que pueda aplicar el banco."),
    ],
  },

  "seguro-vida-banco-o-externo": {
    secciones: [
      s("Qué debes comparar además de la prima",
        p("Dos pólizas pueden costar parecido y proteger de forma muy distinta. Antes de comparar precios, comprueba que el seguro externo ofrece un nivel de garantías equivalente al que exige el banco: capital asegurado, riesgos cubiertos, exclusiones y beneficiario. La ley prevé que el banco acepte pólizas alternativas si ofrecen un nivel de garantías equivalente, pero tienes que poder demostrarlo."),
        ul("**Capital asegurado:** si baja con la deuda o se mantiene fijo, y quién es el beneficiario.", "**Coberturas:** fallecimiento, invalidez absoluta o permanente, y cuáles son los requisitos para acceder.", "**Exclusiones:** deportes de riesgo, enfermedades preexistentes, plazos de carencia.", "**Revisión de la prima:** si es constante o aumenta con la edad.", "**Duración:** anual renovable o a plazo completo.")),
      s("El coste real, con una bonificación en juego",
        (() => {
          const base = { apertura: 0, gastosIniciales: 0 };
          const banco = calcularOferta(150000, 30, { ...base, tin: 2.6, costeAnual: 340 });
          const externo = calcularOferta(150000, 30, { ...base, tin: 2.9, costeAnual: 190 });
          return tabla("Un caso hipotético: perder 0,3 puntos de bonificación al contratar fuera", ["Concepto", "Seguro del banco", "Seguro externo"],
            [["TIN", "2,60 %", "2,90 %"], ["Prima anual", euros(340), euros(190)], ["Cuota más prima (mensual)", euros(banco.cuotaConProductos, 2), euros(externo.cuotaConProductos, 2)], ["Coste total estimado a 30 años", euros(r(banco.costeTotal)), euros(r(externo.costeTotal))], ["TAE equivalente", pct(banco.tae), pct(externo.tae)]],
            "Cifras inventadas para mostrar el método. Las primas reales varían con edad, capital y compañía, y pueden subir con los años.");
        })(),
        p("En este ejemplo la prima externa es más barata, pero perder la bonificación del tipo encarece el préstamo y el coste total resulta mayor. La conclusión puede invertirse con otras cifras: lo importante es incluir en la comparación el efecto sobre el tipo, no solo el precio del seguro.")),
      s("Pasos para decidir",
        ol("Pide al banco, por escrito, qué coberturas mínimas exige y cuánto bonifica el seguro propio.", "Solicita presupuesto de una póliza externa con las mismas coberturas.", "Calcula la TAE de ambas opciones con la [calculadora](/herramientas/calculadora-tae-hipoteca).", "Pregunta si, tras contratar la externa, el banco mantiene o ajusta la bonificación.", "Lee la guía de [seguros de vida y hogar](/guias/seguros-hipoteca-vida-hogar) para conocer lo que es obligatorio y lo que es una condición comercial.")),
    ],
    faq: [
      faq("¿Estoy obligado a contratar el seguro del banco?", "No. Puedes contratar una póliza alternativa con garantías equivalentes. El banco puede bonificar el tipo si contratas la suya, y ese efecto debe valorarse."),
      faq("¿Puedo cambiar de seguro una vez firmada la hipoteca?", "Sí, normalmente, aunque quizá pierdas la bonificación. Revisa la cláusula de la escritura y, si es posible, hazlo coincidir con la renovación anual."),
    ],
    fuentes: [F_SEGUROS],
  },
};
