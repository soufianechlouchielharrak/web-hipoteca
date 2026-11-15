import type { ReactNode } from "react";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { EJ_AYUDA, EJ_CUOTA, EJ_DENEGADA, EJ_EDAD, EJ_ESTRES, EJ_MANT, EJ_OFERTAS, EJ_OFERTAS_BASE, EJ_PLAZOS, EJ_REESTR, EJ_VENDER } from "@/lib/guias-largas/ejemplos";
import type { Bloque, TablaId } from "@/lib/guias-largas/tipos";
import FiguraGuia from "@/components/editorial/Figuras";
import DocumentacionChecklist from "@/components/editorial/DocumentacionChecklist";
import { duracionAhorro, EJ_AHORRO_COMPRA as A, EJ_AHORRO_PRECIOS, EJ_CAPACIDAD, EJ_PLAN_AHORRO } from "@/lib/guias-largas/presupuesto-ejemplos";

/** Texto con **negrita** y enlaces [texto](/ruta). Nada más: el contenido sale de nuestros propios archivos. */
export function Texto({ children }: { children: string }) {
  const partes = children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return <>{partes.map((s, i) => {
    if (s.startsWith("**") && s.endsWith("**")) return <strong key={i}>{s.slice(2, -2)}</strong>;
    const m = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (m) return <a key={i} href={m[2]} {...(/^https?:/.test(m[2]) ? { rel: "noopener" } : {})}>{m[1]}</a>;
    return s;
  })}</>;
}

// Mantiene unidos los importes y porcentajes sin impedir que el texto explicativo se ajuste.
const celdaTabla = (valor: ReactNode) => typeof valor === "string" && /^[−+\-]?\d[\d.,]*\s[€%]$/.test(valor)
  ? <span className="guia-importe">{valor}</span>
  : valor;

const Tabla = ({ titulo, cabeceras, filas, nota }: { titulo: string; cabeceras: string[]; filas: ReactNode[][]; nota: string }) => (
  <div className="editorial-extra">
    <div className="tool-table-wrap" tabIndex={0} role="region" aria-label={titulo}>
      <table className={cabeceras.length <= 3 ? "tool-table tool-table-corta" : "tool-table"}>
        <caption>{titulo}</caption>
        <thead><tr>{cabeceras.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{filas.map((f, i) => <tr key={i}>{f.map((c, j) => j === 0 ? <th key={j} scope="row">{celdaTabla(c)}</th> : <td key={j}>{celdaTabla(c)}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <p className="tool-note">{nota}</p>
  </div>
);

const izq = { textAlign: "left" } as const;
const importe = (n: number) => <span className="guia-importe">{eur(n)}</span>;

function TablaGuia({ id }: { id: TablaId }) {
  switch (id) {
    case "gastos-reparto":
      return <Tabla titulo="Compraventa e hipoteca: dos operaciones con gastos distintos"
        cabeceras={["Concepto", "Quién lo asume / qué comprobar"]}
        filas={[
          ["Impuestos de la compra", <div style={izq} key="a">Comprador, según el impuesto y la operación. Confirma territorio, base y beneficios aplicables.</div>],
          ["Notaría de la compraventa", <div style={izq} key="b">Reparto según la normativa aplicable y los pactos válidos. Revísalo en el contrato de compra.</div>],
          ["Registro de la adquisición y gestión de la compra", <div style={izq} key="c">Presupuesta las partidas que te correspondan como comprador. Pide que se separen de las de la hipoteca.</div>],
          ["Tasación para la hipoteca", <div style={izq} key="d">Prestatario, salvo que la entidad asuma voluntariamente su coste.</div>],
          ["Notaría, registro y gestoría de la hipoteca", <div style={izq} key="e">Prestamista en préstamos sujetos a la Ley 5/2019. Las copias notariales las paga quien las solicita.</div>],
          ["AJD de la escritura del préstamo hipotecario", <div style={izq} key="f">Prestamista. Es distinto del AJD que pueda corresponder a una compraventa.</div>],
        ]}
        nota="Reparto para una nueva hipoteca incluida en el ámbito de la Ley 5/2019. No aplica automáticamente a contratos antiguos. Fuente: Banco de España y artículo 14 de la ley. Los pactos de compraventa deben respetar la normativa aplicable." />;
    case "gastos-ejemplo":
      return <Tabla titulo="Compra de 200.000 €: dinero propio y préstamo, sin duplicar la entrada"
        cabeceras={["Partida", "Importe"]}
        filas={[
          ["Precio de la vivienda", importe(A.precio)],
          ["Préstamo supuesto del 80 % (parte del precio)", importe(A.precio - A.entrada)],
          ["Aportación propia al precio (entrada del 20 %)", importe(A.entrada)],
          ["Impuesto hipotético del 7 % sobre el precio", importe(A.impuestos)],
          ["Otros gastos estimados de compra y tasación", importe(A.gastos)],
          [<b key="adicional">Impuestos y gastos adicionales al precio</b>, <b className="guia-importe" key="suma">{eur(A.impuestos + A.gastos)}</b>],
          [<b key="propio">Dinero propio necesario para la operación</b>, <b className="guia-importe" key="firma">{eur(A.firma)}</b>],
        ]}
        nota="Vivienda usada; impuesto inventado del 7 % con base igual al precio solo para este ejercicio. Los 1.900 € son estimaciones del motor, no tarifas ni un reparto legal de gastos. Sin reformas, mudanza, honorarios de intermediación, seguros ni comisiones del préstamo. La reserva personal se calcula aparte." />;
    case "ahorro-por-precio":
      return <Tabla titulo="Ahorro necesario según el precio de la vivienda"
        cabeceras={["Precio", "Entrada del 20 %", "Impuesto supuesto del 7 %", "Gastos estimados", "Total con reserva de 8.000 €"]}
        filas={EJ_AHORRO_PRECIOS.map((e) => [importe(e.precio), importe(e.entrada), importe(e.impuestos), importe(e.gastos), <b className="guia-importe" key="total">{eur(e.objetivo)}</b>])}
        nota="Ejemplos de vivienda usada con financiación del 80 %. El 7 % es un supuesto educativo, no el impuesto de tu comunidad. Los gastos son estimaciones del motor; la reserva de 8.000 € se conserva después de comprar. No incluye reformas, mudanza ni honorarios de intermediación." />;
    case "plan-ahorro":
      return <Tabla titulo="Tiempo para alcanzar el objetivo empezando con 30.000 €"
        cabeceras={["Ahorro al mes", "Cantidad que falta", "Tiempo necesario"]}
        filas={EJ_PLAN_AHORRO.map((e) => [importe(e.mensual), importe(e.falta), duracionAhorro(e.meses)])}
        nota="Se redondea al mes completo siguiente. Precio, gastos y ahorro mensual constantes; no se supone rentabilidad ni se descuenta inflación. Revisa el objetivo si cambian el precio o tu situación." />;
    case "capacidad-escenarios":
      return <Tabla titulo="Qué cambia el presupuesto y qué no: cuatro escenarios calculados"
        cabeceras={["Escenario", "Ahorro disponible para la compra", "Precio máximo orientativo", "Límite que pesa más"]}
        filas={EJ_CAPACIDAD.map((e) => [e.nombre, importe(e.datos.ahorros), <b className="guia-importe" key="precio">{eur(e.resultado.precio)}</b>, e.resultado.limitadoPor === "ahorros" ? "Entrada y gastos" : "Cuota e ingresos"])}
        nota="Caso base: 3.000 € netos al mes, otras deudas de 200 €/mes y 70.000 € ahorrados, de los que se reservan 8.000 €. Préstamo fijo al 3 %, 30 años, financiación máxima del 80 % y esfuerzo máximo del 35 %. Impuesto supuesto del 7 % y gastos del motor. Son condiciones del ejemplo, no una oferta ni criterios universales de los bancos." />;
    case "cuota-hitos": {
      const anios = [1, 2, 3, 5, 10, 15, 20, 25];
      return <Tabla titulo={`Reparto de la cuota en una hipoteca de ${eur(EJ_CUOTA.capital)} al ${pct(EJ_CUOTA.tin)} a ${EJ_CUOTA.anos} años`}
        cabeceras={["Año", "Pagas en el año", "De ello, intereses", "De ello, capital", "Capital pendiente al acabar el año", "Peso de los intereses"]}
        filas={anios.map((n) => { const a = EJ_CUOTA.anual[n - 1]; return [`Año ${n}`, eur(a.cuotas), eur(a.intereses), eur(a.capital), eur(a.pendiente), pct((a.intereses / a.cuotas) * 100, 0)]; })}
        nota="Tipo constante, sin seguros ni comisiones. En una hipoteca variable las cifras cambian cada vez que se revisa el tipo, pero la mecánica es la misma. Para ver todos los meses de tu caso, usa el cuadro de amortización." />;
    }
    case "plazos":
      return <Tabla titulo={`Efecto del plazo en una hipoteca de ${eur(EJ_CUOTA.capital)} al ${pct(EJ_CUOTA.tin)}`}
        cabeceras={["Plazo", "Cuota mensual", "Intereses totales", "Intereses sobre el préstamo"]}
        filas={EJ_PLAZOS.map((p) => [`${p.anos} años`, eur(p.cuota, 2), eur(p.intereses), pct((p.intereses / EJ_CUOTA.capital) * 100, 0)])}
        nota="Alargar el plazo baja la cuota, pero multiplica los intereses. Es una decisión de equilibrio entre lo que puedes pagar hoy y lo que quieres pagar en total." />;
    case "estres-euribor": {
      const base = EJ_ESTRES.find((e) => e.tin === 3)!.cuota;
      return <Tabla titulo="Cuota de un préstamo de 160.000 € a 25 años según el tipo total"
        cabeceras={["Tipo total (índice más diferencial)", "Cuota mensual", "Diferencia mensual frente al 3 %", "Diferencia al año"]}
        filas={EJ_ESTRES.map((e) => { const d = e.cuota - base; return [pct(e.tin, 1), eur(e.cuota, 2), d === 0 ? "—" : `${d > 0 ? "+" : "−"}${eur(Math.abs(d), 2)}`, d === 0 ? "—" : `${d > 0 ? "+" : "−"}${eur(Math.abs(d) * 12)}`]; })}
        nota="Cálculo con el tipo constante durante todo el plazo y sobre el capital inicial. En una variable real, el cambio se aplica al capital pendiente en cada revisión, por lo que el efecto sería algo menor en los años finales." />;
    }
    case "denegada-escenarios":
      return <Tabla titulo="Cinco maneras de bajar el nivel de endeudamiento de una solicitud"
        cabeceras={["Escenario", "Qué cambia", "Cuota de la hipoteca", "Endeudamiento total"]}
        filas={EJ_DENEGADA.escenarios.map((e) => [e.nombre, <div style={izq} key="d">{e.detalle}</div>, eur(e.cuota, 2), e.ratio <= 35 ? <b key="r">{pct(e.ratio, 1)} · dentro del 35 %</b> : <span key="r">{pct(e.ratio, 1)} · por encima</span>])}
        nota="Endeudamiento = (cuota de la hipoteca + otras cuotas) ÷ ingresos netos mensuales, con un tipo del 3 %. El 35 % es la referencia habitual, no un límite legal: cada entidad aplica el suyo y puede aceptar algo más o menos según el resto del perfil." />;
    case "ayuda-familiar-formulas":
      return <Tabla titulo="Las cuatro formas más habituales de recibir ayuda de la familia"
        cabeceras={["Fórmula", "Cómo funciona", "Qué suele pedir el banco", "Lo que debes vigilar"]}
        filas={[
          ["Donación de dinero", <div style={izq} key="a">Un familiar te da dinero que pasa a ser tuyo, sin devolverlo.</div>, <div style={izq} key="b">Justificar el origen: transferencia desde la cuenta del donante y documento que acredite la donación.</div>, <div style={izq} key="c">Impuesto de Donaciones, que gestiona cada comunidad autónoma, con plazos y bonificaciones propios.</div>],
          ["Préstamo familiar", <div style={izq} key="a">El familiar te presta dinero que devuelves, con o sin intereses.</div>, <div style={izq} key="b">Contrato por escrito. Algunos bancos no aceptan como entrada dinero que es deuda y cuentan la cuota como otra deuda.</div>, <div style={izq} key="c">Tu endeudamiento sube. Tributación según tu comunidad y, si hay intereses, para quien presta.</div>],
          ["Aval o fiador", <div style={izq} key="a">Un familiar garantiza la hipoteca con su patrimonio e ingresos, sin aportar dinero.</div>, <div style={izq} key="b">Documentación económica completa del avalista y su firma ante notario.</div>, <div style={izq} key="c">El avalista responde de la deuda si tú no pagas. Es una decisión grave que debe tomarse con información.</div>],
          ["Compra en copropiedad", <div style={izq} key="a">El familiar compra contigo una parte de la vivienda y figura en la escritura y en la hipoteca.</div>, <div style={izq} key="b">Ingresos y ahorros de ambos titulares. Los dos firman como deudores.</div>, <div style={izq} key="c">Quedáis ligados por ley: vender, alquilar o dividir exige acuerdo. Hay que regular qué pasa si uno quiere salir.</div>],
        ]}
        nota="Información general. Los efectos fiscales y de herencia dependen de tu comunidad y de tu situación: consulta con un asesor fiscal o un notario antes de formalizar la ayuda." />;
    case "ayuda-familiar-numeros": {
      const falta = EJ_AYUDA.faltaSinAyuda;
      const queda = falta - EJ_AYUDA.ayuda;
      return <Tabla titulo={`Cuánto ahorro hace falta para una vivienda de ${eur(EJ_AYUDA.precio)} en ${EJ_AYUDA.nombreCcaa}`}
        cabeceras={["Concepto", "Importe"]}
        filas={[
          ["Entrada del 20 %", eur(EJ_AYUDA.entrada20)],
          ["Impuestos y gastos de la compra (estimación, segunda mano)", eur(EJ_AYUDA.gastos)],
          ["Ahorro total necesario", <b key="t">{eur(EJ_AYUDA.necesario)}</b>],
          ["Tus ahorros", eur(EJ_AYUDA.ahorros)],
          ["Diferencia sin ayuda", falta > 0 ? `Faltan ${eur(falta)}` : `Sobran ${eur(-falta)}`],
          [`Con ${eur(EJ_AYUDA.ayuda)} de ayuda familiar`, queda > 0 ? <b key="q">Faltan {eur(queda)}</b> : <b key="q">Sobran {eur(-queda)}</b>],
        ]}
        nota="Estimación con los valores de referencia de la calculadora. Los gastos reales dependen de tu comunidad, de la notaría y del registro." />;
    }
    case "ofertas":
      return <Tabla titulo={`Tres ofertas para ${eur(EJ_OFERTAS_BASE.capital)} a ${EJ_OFERTAS_BASE.anos} años, calculadas con el mismo método`}
        cabeceras={["Oferta", "TIN", "Cuota del préstamo", "Cuota con productos", "TAE", "Intereses totales", "Otros costes", "Coste total"]}
        filas={EJ_OFERTAS.map((o) => [<div style={izq} key="n">{o.nombre}<br /><small>{o.nota}</small></div>, pct(o.tin, 2), eur(o.r.cuota, 2), eur(o.r.cuotaConProductos, 2), pct(o.r.tae, 2), eur(o.r.intereses), eur(o.r.otrosCostes), <b key="c">{eur(o.r.costeTotal)}</b>])}
        nota="Ofertas inventadas para ilustrar el método. La TAE incluye la comisión, los gastos iniciales y los productos vinculados que se indican. Compara las tuyas con la calculadora de TAE." />;
    case "vender-comprar-caja": {
      const v = EJ_VENDER;
      const dif = v.liquido - v.necesarioSinPuente;
      return <Tabla titulo={`Ejemplo: vender por ${eur(v.precioVenta)} para comprar por ${eur(v.precioCompra)}`}
        cabeceras={["Concepto", "Importe"]}
        filas={[
          ["Precio de venta de tu vivienda", eur(v.precioVenta)],
          [`Hipoteca pendiente (a los ${v.anosPagados} años de una de ${eur(v.capitalInicial)})`, `− ${eur(v.pendiente)}`],
          [<b key="l">Dinero que te queda antes de comisiones e impuestos de la venta</b>, <b key="l2">{eur(v.liquido)}</b>],
          ["Entrada del 20 % de la nueva vivienda", eur(v.entradaMinima)],
          ["Impuestos y gastos de la compra (estimación, segunda mano)", eur(v.gastosCompra)],
          [<b key="n">Ahorro necesario para la nueva compra</b>, <b key="n2">{eur(v.necesarioSinPuente)}</b>],
          ["Diferencia", dif >= 0 ? `Te sobran ${eur(dif)}, antes de la comisión de la agencia, la plusvalía y los gastos de cancelar` : `Te faltan ${eur(-dif)}`],
        ]}
        nota="Los costes de la venta (comisión de la agencia, plusvalía municipal, cancelación de la hipoteca y, en su caso, IRPF) no están incluidos porque dependen de tu caso: réstalos de la diferencia antes de decidir." />;
    }
    case "perfiles-docs":
      return <Tabla titulo="Documentación y puntos fuertes habituales según tu situación laboral"
        cabeceras={["Situación", "Documentos que suelen pedir", "Cómo reforzar tu caso"]}
        filas={[
          ["Indefinido", <div style={izq} key="a">Últimas nóminas, contrato, vida laboral, declaración de la renta, DNI y extractos.</div>, <div style={izq} key="b">Acumular antigüedad, reducir otras deudas, aportar más entrada.</div>],
          ["Funcionario", <div style={izq} key="a">Nóminas, certificado de servicios o toma de posesión, declaración de la renta.</div>, <div style={izq} key="b">Aportar la documentación completa desde el principio: suele ser el perfil más sencillo de estudiar.</div>],
          ["Temporal o fijo discontinuo", <div style={izq} key="a">Contrato actual, vida laboral completa, nóminas de los últimos meses y declaraciones de varios años.</div>, <div style={izq} key="b">Demostrar continuidad, aportar un segundo titular estable o más entrada.</div>],
          ["Periodo de prueba", <div style={izq} key="a">Contrato, primeras nóminas y vida laboral previa.</div>, <div style={izq} key="b">Esperar a superar el periodo o presentar la solicitud con un cotitular estable.</div>],
          ["Autónomo", <div style={izq} key="a">Dos últimas declaraciones de la renta, modelos trimestrales de IVA e IRPF, recibos de autónomo, certificados de estar al corriente.</div>, <div style={izq} key="b">Ingresos estables y declarados, cuentas ordenadas y ahorro visible. Mira la <a href="/guias/hipoteca-para-autonomos">guía para autónomos</a>.</div>],
          ["Pensionista", <div style={izq} key="a">Certificado de la pensión, declaración de la renta y justificantes de otros ingresos o patrimonio.</div>, <div style={izq} key="b">Ajustar capital y plazo a los ingresos durante el préstamo. Un cotitular más joven no garantiza más plazo. Mira la <a href="/guias/hipoteca-mayores-de-45-anos">guía para mayores de 45</a>.</div>],
        ]}
        nota="Listas orientativas: cada entidad concreta su documentación y sus criterios. Pregunta siempre por la lista completa antes de reunirla." />;
    case "plazo-por-edad":
      return <Tabla titulo="Plazo posible y cuota según tu edad al firmar, para un préstamo de 150.000 € al 3 %"
        cabeceras={["Edad al firmar", "Plazo (edad límite 75)", "Cuota", "Ingresos netos mínimos (cuota al 35 %)", "Plazo (edad límite 70)", "Cuota"]}
        filas={EJ_EDAD.map((e) => [`${e.edad} años`, `${e.l75.anos} años`, eur(e.l75.cuota, 2), eur(e.l75.ingresos), `${e.l70.anos} años`, eur(e.l70.cuota, 2)])}
        nota="Hipótesis: la entidad exige terminar de pagar antes de una edad límite (aquí 75 o 70 años; cada banco fija la suya) y concede como máximo 30 años. Los ingresos mínimos son los necesarios para que la cuota no supere el 35 % de los ingresos netos, solo con esa deuda." />;
    case "gastos-propietario":
      return <Tabla titulo={`Ejemplo de gastos anuales de mantener una vivienda de ${eur(EJ_MANT.valor)}`}
        cabeceras={["Concepto", "Al año", "Al mes", "Nota"]}
        filas={[...EJ_MANT.partidas.map((p) => [p.nombre, eur(p.importe), eur(p.importe / 12), <div style={izq} key="n">{p.nota}</div>]), [<b key="t">Total</b>, <b key="t1">{eur(EJ_MANT.total)}</b>, <b key="t2">{eur(EJ_MANT.mensual)}</b>, <div style={izq} key="t3">Sin contar la cuota de la hipoteca</div>]]}
        nota="Todos los importes son supuestos para ilustrar. Pregunta por las cifras reales de la vivienda que te interesa: el IBI, la comunidad y los suministros se pueden pedir al vendedor." />;
    case "vida-util-elementos":
      return <Tabla titulo="Vida útil orientativa de elementos de una vivienda"
        cabeceras={["Elemento", "Vida útil habitual", "A tener en cuenta"]}
        filas={[
          ["Pintura de paredes", "5 a 8 años", <div style={izq} key="a">Es el mantenimiento más frecuente y barato.</div>],
          ["Caldera o calentador", "10 a 15 años", <div style={izq} key="a">Pide la fecha de la última revisión obligatoria.</div>],
          ["Electrodomésticos", "10 a 15 años", <div style={izq} key="a">Pregunta cuáles se quedan y cuántos años tienen.</div>],
          ["Cocina y baños (reformas)", "15 a 25 años", <div style={izq} key="a">El coste crece con la calidad de los materiales.</div>],
          ["Ventanas", "20 a 30 años", <div style={izq} key="a">Mira el estado de los cierres y de los vidrios.</div>],
          ["Instalación eléctrica", "30 a 40 años", <div style={izq} key="a">En viviendas antiguas puede no cumplir la normativa actual.</div>],
          ["Fontanería", "30 a 50 años", <div style={izq} key="a">Las tuberías antiguas pueden dar problemas de presión o filtraciones.</div>],
          ["Tejado y fachada", "30 años o más", <div style={izq} key="a">Es una obra de la comunidad: pregunta si está prevista.</div>],
        ]}
        nota="Rangos orientativos habituales: dependen de la calidad, del uso y del mantenimiento. Un técnico puede valorar el estado real de una vivienda concreta." />;
    case "reestructurar-opciones": {
      const R = EJ_REESTR;
      return <Tabla titulo={`Tres opciones ante dificultades de pago, con ${eur(R.pendiente)} pendientes al ${pct(R.tin)} y ${R.restantes} años por delante`}
        cabeceras={["Opción", "Cuota", "Intereses que quedan por pagar", "Diferencia en intereses"]}
        filas={[
          ["Seguir como estás", eur(R.actual.cuota, 2), eur(R.actual.intereses), "—"],
          ["Ampliar el plazo a 30 años", eur(R.mas.cuota, 2), eur(R.mas.intereses), `+${eur(R.mas.intereses - R.actual.intereses)}`],
          [`Carencia de ${R.carenciaMeses} meses (solo intereses)`, <div style={izq} key="c">{eur(R.carencia.cuotaCarencia, 2)} durante la carencia y {eur(R.carencia.cuota, 2)} después</div>, eur(R.carencia.intereses), `+${eur(R.carencia.intereses - R.actual.intereses)}`],
        ]}
        nota="Tipo constante, sin comisiones. Son ejemplos de cómo cambia el coste, no ofertas: cada entidad decide qué medidas ofrece. Cualquier alivio a corto plazo se paga con más intereses a largo plazo." />;
    }
    case "mejoras-energeticas":
      return <Tabla titulo="Mejoras habituales de eficiencia energética en una vivienda"
        cabeceras={["Mejora", "Qué suele mejorar", "A tener en cuenta"]}
        filas={[
          ["Ventanas con mejor aislamiento", <div style={izq} key="a">Pérdidas de calor y frío, ruido y condensación.</div>, <div style={izq} key="b">Las ventanas son solo una parte: sin tocar el resto de la envolvente, el efecto es limitado.</div>],
          ["Aislamiento de fachada o cubierta", <div style={izq} key="a">La demanda de calefacción y refrigeración, que suele ser la mayor de la vivienda.</div>, <div style={izq} key="b">En edificios en comunidad se decide en junta; hay obras que corresponde asumir a todos los vecinos.</div>],
          ["Aerotermia o caldera de alta eficiencia", <div style={izq} key="a">El rendimiento con el que se produce calor y agua caliente.</div>, <div style={izq} key="b">Exige una instalación adecuada y es más rentable en viviendas bien aisladas.</div>],
          ["Placas solares para autoconsumo", <div style={izq} key="a">La parte de la electricidad que compras a la red.</div>, <div style={izq} key="b">Depende de la orientación, del consumo y de la normativa de tu comunidad y tu edificio.</div>],
          ["Iluminación y electrodomésticos eficientes", <div style={izq} key="a">El consumo eléctrico diario.</div>, <div style={izq} key="b">Es la mejora más barata y rápida, pero la de menor impacto en la letra del certificado.</div>],
        ]}
        nota="Cualitativo: el efecto real de cada mejora sobre tu letra y tu factura depende del estado de partida de la vivienda. Pide a un técnico que lo evalúe sobre tu caso." />;
  }
}

export function Bloques({ bloques }: { bloques: Bloque[] }) {
  return <>{bloques.map((b, i) => {
    if ("p" in b) return <p key={i}><Texto>{b.p}</Texto></p>;
    if ("h3" in b) return <h3 key={i}>{b.h3}</h3>;
    if ("ul" in b) return <ul key={i}>{b.ul.map((x, j) => <li key={j}><Texto>{x}</Texto></li>)}</ul>;
    if ("ol" in b) return <ol key={i} start={b.inicio}>{b.ol.map((x, j) => <li key={j}><Texto>{x}</Texto></li>)}</ol>;
    if ("nota" in b) return <aside key={i} className="guia-nota"><b>{b.titulo ?? "En la práctica"}</b><p><Texto>{b.nota}</Texto></p></aside>;
    if ("fig" in b) return <FiguraGuia key={i} id={b.fig} />;
    if ("checklist" in b) return <DocumentacionChecklist key={i} />;
    if ("datos" in b) return <Tabla key={i} titulo={b.datos.titulo} cabeceras={b.datos.columnas} filas={b.datos.filas} nota={b.datos.nota} />;
    return <TablaGuia key={i} id={b.tabla} />;
  })}</>;
}
