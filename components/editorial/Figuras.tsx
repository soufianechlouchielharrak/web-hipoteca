import type { ReactNode } from "react";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { EJ_CUOTA, EJ_OFERTAS, EJ_PRESUPUESTO, EJ_PRESUPUESTO_SOBRA } from "@/lib/guias-largas/ejemplos";
import type { FiguraId } from "@/lib/guias-largas/tipos";
import { EJ_AHORRO_COMPRA, EJ_CAPACIDAD, SUPUESTOS_COMPRA } from "@/lib/guias-largas/presupuesto-ejemplos";

const INK = "#102333";
const ORO = "#b8904f";
const ORO_CLARO = "#d8b574";
const NIEBLA = "#acbac5";

const num = (n: number) => Math.round(n).toLocaleString("es-ES");

// `grafico`: dibujo SVG que se anuncia como una sola imagen con su descripción. Si no, es contenido de
// texto estructurado (pasos, listas) y se deja accesible tal cual.
function Figura({ id, titulo, descripcion, pie, children, grafico = false }: { id: string; titulo: string; descripcion: string; pie: string; children: ReactNode; grafico?: boolean }) {
  return (
    <figure className="guia-fig">
      <div role={grafico ? "img" : "group"} aria-labelledby={`${id}-t`} {...(grafico ? { "aria-describedby": `${id}-d` } : {})}>
        <span id={`${id}-t`} className="solo-lectores">{titulo}</span>
        {grafico && <span id={`${id}-d`} className="solo-lectores">{descripcion}</span>}
        {children}
      </div>
      <figcaption><b>{titulo}.</b> {pie}</figcaption>
    </figure>
  );
}

// ---------------------------------------------------------------------------------------------
// 1. Reparto de la cuota año a año (gráfico de barras apiladas)
function CuotaAnual() {
  const { anual, capital, tin, anos } = EJ_CUOTA;
  const W = 360, H = 330, ml = 52, mr = 8, mt = 80, mb = 50;
  const pw = W - ml - mr, ph = H - mt - mb;
  const max = Math.ceil(Math.max(...anual.map((a) => a.cuotas)) / 3000) * 3000;
  const bw = pw / anual.length;
  const anioCruce = anual.find((a) => a.capital > a.intereses)!.anio;
  const y = (v: number) => mt + ph - (v / max) * ph;
  const ticks = [0, max / 3, (2 * max) / 3, max];
  return (
    <Figura grafico id="f-cuota" titulo={`Cómo se reparte lo que pagas cada año en una hipoteca de ${eur(capital)}`}
      descripcion={`Gráfico de barras apiladas, un año por barra. En el primer año ${eur(anual[0].intereses)} son intereses y ${eur(anual[0].capital)} amortizan capital; en el año ${anioCruce} el capital supera por primera vez a los intereses; en el último año casi todo es capital.`}
      pie={`Hipoteca de ${eur(capital)} al ${pct(tin)} a ${anos} años, tipo constante y sin comisiones ni seguros. Cálculo propio con el motor de la calculadora.`}>
      <svg viewBox={`0 0 ${W} ${H}`} className="guia-svg guia-svg-cuota" aria-hidden="true" focusable="false">
        <rect x={ml} y="8" width="13" height="13" fill={INK} rx="2" />
        <text x={ml + 19} y="19.5" fontSize="13" fill={INK}>Intereses</text>
        <rect x={ml + 92} y="8" width="13" height="13" fill={ORO} rx="2" />
        <text x={ml + 111} y="19.5" fontSize="13" fill={INK}>Capital que amortizas</text>
        <text x={ml} y="46" fontSize="13" fontWeight="700" fill="#765320">Desde el año {anioCruce},</text>
        <text x={ml} y="63" fontSize="13" fontWeight="700" fill="#765320">amortizas más capital que intereses</text>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={ml} x2={W - mr} y1={y(t)} y2={y(t)} stroke="#e3ddcf" strokeWidth="1" />
            <text x={ml - 6} y={y(t) + 4} fontSize="12" textAnchor="end" fill="#56616b">{eur(t)}</text>
          </g>
        ))}
        {anual.map((a, i) => {
          const x = ml + i * bw + bw * 0.14;
          const w = bw * 0.72;
          return (
            <g key={a.anio}>
              <rect x={x} y={y(a.capital)} width={w} height={(a.capital / max) * ph} fill={ORO} />
              <rect x={x} y={y(a.capital + a.intereses)} width={w} height={(a.intereses / max) * ph} fill={INK} />
              {a.anio === anioCruce && <rect x={x - 1.5} y={y(a.cuotas) - 1.5} width={w + 3} height={(a.cuotas / max) * ph + 1.5} fill="none" stroke="#765320" strokeWidth="2" rx="2" />}
            </g>
          );
        })}
        {anual.map((a, i) => (a.anio === 1 || a.anio % 5 === 0) && (
          <text key={a.anio} x={ml + i * bw + bw / 2} y={H - 28} fontSize="12" textAnchor="middle" fill="#56616b">{a.anio}</text>
        ))}
        <text x={ml + pw / 2} y={H - 8} fontSize="12" textAnchor="middle" fill="#56616b">Año de la hipoteca</text>
      </svg>
    </Figura>
  );
}

// ---------------------------------------------------------------------------------------------
// 2. Coste total de tres ofertas (barras horizontales apiladas)
function OfertasCoste() {
  const max = Math.max(...EJ_OFERTAS.map((o) => o.r.costeTotal));
  const barata = Math.min(...EJ_OFERTAS.map((o) => o.r.costeTotal));
  return (
    <Figura grafico id="f-ofertas" titulo="Coste total de tres ofertas con el mismo préstamo"
      descripcion={EJ_OFERTAS.map((o) => `${o.nombre}: tipo ${pct(o.tin, 2)}, TAE ${pct(o.r.tae, 2)}, coste total ${eur(o.r.costeTotal)}`).join(". ")}
      pie="Intereses más comisiones, gastos iniciales y productos vinculados durante todo el plazo, para 160.000 € a 25 años. Ofertas inventadas con fines didácticos; no son ofertas reales.">
      <div className="fig-barras" aria-hidden="true">
        {EJ_OFERTAS.map((o) => {
          const mejor = o.r.costeTotal === barata;
          return (
            <div key={o.id} className="fig-barras-fila">
              <div className="fig-barras-cab"><b>{o.nombre}</b><span>TAE {pct(o.r.tae, 2)}</span></div>
              <div className="fig-barras-barra">
                <i style={{ width: `${(o.r.intereses / max) * 100}%`, background: INK }} />
                {o.r.otrosCostes > 0 && <i style={{ width: `${Math.max((o.r.otrosCostes / max) * 100, 1.2)}%`, background: ORO }} />}
              </div>
              <div className="fig-barras-total"><b className={mejor ? "es-mejor" : ""}>{eur(o.r.costeTotal)}</b>{mejor && <em>la más barata</em>}<small>{eur(o.r.intereses)} de intereses + {eur(o.r.otrosCostes)} de otros costes</small></div>
            </div>
          );
        })}
        <ul className="fig-leyenda">
          <li><i style={{ background: INK }} />Intereses</li>
          <li><i style={{ background: ORO }} />Comisiones, gastos y productos</li>
        </ul>
      </div>
    </Figura>
  );
}

// ---------------------------------------------------------------------------------------------
// 3. Escala de calificación energética
const LETRAS: [string, string, string][] = [
  ["A", "#00a651", "#fff"], ["B", "#4cb848", "#fff"], ["C", "#bed630", "#102333"], ["D", "#fff200", "#102333"],
  ["E", "#fdb913", "#102333"], ["F", "#f58220", "#fff"], ["G", "#ed1c24", "#fff"],
];
function EscalaEnergetica() {
  return (
    <Figura grafico id="f-energia" titulo="Escala de calificación energética de una vivienda"
      descripcion="Siete letras, de la A, la más eficiente, a la G, la menos eficiente. Cuanto más abajo en la escala, más energía necesita la vivienda y más emisiones genera para el mismo uso."
      pie="La letra se obtiene del certificado de eficiencia energética y puede ser distinta para la demanda de energía y para las emisiones. Los colores son los habituales de la etiqueta.">
      <div className="fig-escala" aria-hidden="true">
        <p>Más eficiente: menos energía y menos emisiones</p>
        <ol>{LETRAS.map(([l, bg, fg], i) => <li key={l} style={{ width: `${46 + i * 9}%`, background: bg, color: fg }}><b>{l}</b></li>)}</ol>
        <p>Menos eficiente: más energía y más emisiones</p>
      </div>
    </Figura>
  );
}

// ---------------------------------------------------------------------------------------------
// 4. Tres formas de coordinar la venta y la compra (líneas de tiempo)
function VenderComprar() {
  const meses = 9;
  type Barra = { de: number; a: number; tipo: "venta" | "compra" | "doble"; rotulo: string };
  const carriles: { titulo: string; nota: string; barras: Barra[] }[] = [
    { titulo: "1. Vender primero y comprar después", nota: "Sin doble hipoteca, pero tienes que resolver dónde vivir entre medias.", barras: [{ de: 0, a: 4, tipo: "venta", rotulo: "Vendes" }, { de: 4, a: 7, tipo: "compra", rotulo: "Compras" }] },
    { titulo: "2. Comprar primero y vender después", nota: "Cómodo para mudarte, pero pagas dos viviendas a la vez.", barras: [{ de: 0, a: 3, tipo: "compra", rotulo: "Compras" }, { de: 2, a: 8, tipo: "venta", rotulo: "Vendes" }, { de: 3, a: 8, tipo: "doble", rotulo: "Dos cuotas a la vez" }] },
    { titulo: "3. Firmar las dos operaciones a la vez", nota: "Lo más ordenado, pero exige que las fechas de las dos firmas encajen.", barras: [{ de: 0, a: 5, tipo: "venta", rotulo: "Vendes" }, { de: 0, a: 5, tipo: "compra", rotulo: "Compras" }] },
  ];
  return (
    <Figura grafico id="f-vender" titulo="Tres formas de coordinar la venta de tu vivienda con la compra de otra"
      descripcion="Tres líneas de tiempo de unos nueve meses. Vender primero evita pagar dos hipotecas; comprar primero obliga a pagar dos viviendas durante varios meses; firmar las dos operaciones a la vez lo ordena todo pero exige coordinar las fechas."
      pie="Plazos ilustrativos, no promedios de mercado: cada venta y cada compra tienen su propio ritmo.">
      <div className="fig-gantt" aria-hidden="true">
        <div className="fig-gantt-eje"><span>Mes 0</span><span>Mes 3</span><span>Mes 6</span><span>Mes 9</span></div>
        {carriles.map((c) => (
          <section key={c.titulo}>
            <h3>{c.titulo}</h3>
            <div className="fig-gantt-rejilla" style={{ gridTemplateColumns: `repeat(${meses}, 1fr)` }}>
              {c.barras.map((b) => <i key={b.rotulo} className={`fig-gantt-${b.tipo}`} style={{ gridColumn: `${b.de + 1} / ${b.a + 1}` }}>{b.rotulo}</i>)}
            </div>
            <p>{c.nota}</p>
          </section>
        ))}
      </div>
    </Figura>
  );
}

// ---------------------------------------------------------------------------------------------
// 5. Dónde va tu sueldo cada mes (barra de reparto + leyenda)
const COLORES_PRESUPUESTO = [INK, "#263442", NIEBLA, "#8a97a3", ORO_CLARO, "#c9a25a", "#e6d9bf"];
function PresupuestoMensual() {
  const { ingresos, partidas } = EJ_PRESUPUESTO;
  const sobra = EJ_PRESUPUESTO_SOBRA;
  const todo = [...partidas.map((p, i) => ({ ...p, color: COLORES_PRESUPUESTO[i % COLORES_PRESUPUESTO.length] })), { id: "sobra", nombre: "Lo que te queda para ahorrar", importe: sobra, nota: "", color: "#4d8f5e" }];
  return (
    <Figura id="f-presup" titulo={`Dónde va un sueldo de ${eur(ingresos)} netos al mes con una hipoteca`}
      descripcion={todo.map((p) => `${p.nombre}: ${eur(p.importe)}`).join(". ")}
      pie="Los gastos distintos de la cuota son supuestos para un hogar de dos personas, solo para ilustrar. Los tuyos serán otros: lo útil es hacer esta misma cuenta con tus cifras.">
      <div className="fig-presup">
        <div className="fig-presup-barra" aria-hidden="true">
          {todo.map((p) => <span key={p.id} style={{ width: `${(p.importe / ingresos) * 100}%`, background: p.color }} />)}
        </div>
        <ul className="fig-presup-leyenda">
          {todo.map((p) => (
            <li key={p.id}>
              <i style={{ background: p.color }} aria-hidden="true" />
              <span>{p.nombre}{p.nota ? <small>{p.nota}</small> : null}</span>
              <b>{eur(p.importe)}</b>
              <em>{pct((p.importe / ingresos) * 100, 0)}</em>
            </li>
          ))}
        </ul>
      </div>
    </Figura>
  );
}

// ---------------------------------------------------------------------------------------------
// Figuras de texto estructurado (pasos, listas de comprobación, tarjetas)
function Pasos({ id, titulo, descripcion, pie, pasos }: { id: string; titulo: string; descripcion: string; pie: string; pasos: { t: string; d: string; plazo?: string }[] }) {
  return (
    <Figura id={id} titulo={titulo} descripcion={descripcion} pie={pie}>
      <ol className="fig-pasos">
        {pasos.map((p, i) => (
          <li key={p.t}>
            <span className="fig-pasos-n" aria-hidden="true">{i + 1}</span>
            <div>
              <b>{p.t}</b>
              {p.plazo && <em>{p.plazo}</em>}
              <p>{p.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </Figura>
  );
}

const CALENDARIO = [
  { t: "Calcula tu presupuesto", plazo: "1-2 días", d: "Ingresos, deudas y ahorros. Resultado: cuánto puedes pedir y cuánto precio puedes mirar." },
  { t: "Ordena tus papeles y revisa tu historial", plazo: "1-2 semanas", d: "Nóminas, vida laboral, declaración de la renta y tu informe CIRBE del Banco de España, que es gratuito." },
  { t: "Simula con un broker o con varios bancos", plazo: "1-3 semanas", d: "Pide condiciones comparables: mismo importe y mismo plazo en todas." },
  { t: "Busca y visita viviendas", plazo: "De semanas a meses", d: "Depende de tu zona y de lo exigente que seas. Aquí ya sabes tu techo de precio." },
  { t: "Reserva o firma arras", plazo: "Unos días", d: "Con una cláusula que condicione la compra a que te concedan la hipoteca." },
  { t: "Tasación y estudio del banco", plazo: "1-3 semanas", d: "La tasación la paga el comprador. El banco decide con ella y con tu documentación." },
  { t: "Oferta vinculante: FEIN y FiAE", plazo: "Mínimo 10 días naturales hasta la firma", d: "La ley exige que tengas la documentación con esa antelación mínima." },
  { t: "Visita al notario", plazo: "Dentro de ese plazo", d: "Gratuita. El notario te explica el contrato y deja constancia en un acta." },
  { t: "Firma de la hipoteca y la compraventa", plazo: "Un día", d: "Normalmente en la misma notaría. Pago del precio y entrega de llaves o de la escritura." },
  { t: "Impuestos y registro", plazo: "Plazo según territorio", d: "Confirma el plazo y desde qué acto se cuenta: en Madrid el plazo general de TPO es de 30 días hábiles; en Cataluña, un mes. Coordina la presentación y la inscripción con quien gestione tu compra." },
  { t: "Llaves, suministros y comunidad", plazo: "Los primeros días", d: "Cambia la titularidad de luz, agua y gas, avisa al administrador y revisa el estado real de la casa." },
];

const PLAN_90 = [
  { t: "Pide el motivo por escrito", plazo: "Días 1 a 3", d: "Si te deniegan, la entidad debe informarte por escrito y de forma motivada. Sin saber el motivo no puedes corregirlo." },
  { t: "Consulta tus ficheros", plazo: "Días 3 a 15", d: "Informe CIRBE del Banco de España (gratuito) y, si crees que estás en un fichero de morosos, ejerce tu derecho de acceso." },
  { t: "Corrige lo corregible", plazo: "Días 15 a 45", d: "Cancela deudas pequeñas, cierra tarjetas que no usas, aclara errores y reúne la documentación que faltaba." },
  { t: "Rehaz las cuentas", plazo: "Días 45 a 60", d: "Menos precio, más entrada, otro plazo o un segundo titular: prueba qué cambio te lleva por debajo del límite." },
  { t: "Vuelve a presentar el caso", plazo: "Días 60 a 90", d: "Con el motivo resuelto, ante otra entidad o con un broker. No repitas la misma solicitud sin cambiar nada." },
];

const GRUPOS_VENDEDOR = [
  { t: "Propiedad y cargas", items: ["Nota simple actualizada del Registro de la Propiedad", "Escritura de propiedad y referencia catastral", "Plan de cancelación de la hipoteca del vendedor, si la hay", "Consentimiento del cónyuge si es la vivienda familiar"] },
  { t: "Comunidad e impuestos", items: ["Certificado de deudas con la comunidad (se emite en 7 días naturales)", "Estatutos, últimas actas y derramas aprobadas", "Último recibo del IBI y justificante de pago", "Tasas municipales pendientes (basuras, vado…)"] },
  { t: "Estado y legalidad", items: ["Certificado de eficiencia energética en vigor", "Cédula de habitabilidad o licencia de ocupación, según tu comunidad", "ITE, si el edificio está obligado a pasarla", "Superficie real frente a la registral y licencias de las reformas"] },
  { t: "Ocupación y suministros", items: ["Quién vive en la casa y quién la dejará libre", "Contrato de alquiler, si hay inquilino", "Últimas facturas de luz, agua y gas", "Garantías de instalaciones y electrodomésticos, llaves y mandos"] },
];
function ChecklistVendedor() {
  return (
    <Figura id="f-lista" titulo="Lista de comprobación de lo que debes pedir al vendedor"
      descripcion={GRUPOS_VENDEDOR.map((g) => `${g.t}: ${g.items.join("; ")}`).join(". ")}
      pie="Imprímela o guárdala en el móvil. No todos los puntos se aplican a todas las viviendas, pero conviene preguntar por cada uno.">
      <div className="fig-check">
        {GRUPOS_VENDEDOR.map((g) => (
          <section key={g.t}>
            <h3>{g.t}</h3>
            <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </section>
        ))}
      </div>
    </Figura>
  );
}

const ERRORES = [
  "Mirar solo la cuota", "No contar los gastos", "Gastar todos los ahorros", "Comprar al límite de endeudamiento",
  "Pedir en un solo banco", "No leer la FEIN ni la FiAE", "No revisar tu CIRBE", "Fiarte de la tasación",
  "Firmar vinculaciones sin calcular", "Firmar arras sin cláusula de financiación", "Endeudarte durante el proceso", "Olvidar los costes de después",
];
function ErroresResumen() {
  return (
    <Figura id="f-errores" titulo="Los doce errores más comunes al pedir una hipoteca, de un vistazo"
      descripcion={ERRORES.map((e, i) => `${i + 1}. ${e}`).join(". ")}
      pie="Cada uno se explica más abajo, con su porqué y qué hacer en su lugar.">
      <ol className="fig-errores">{ERRORES.map((e, i) => <li key={e}><b aria-hidden="true">{i + 1}</b><span>{e}</span></li>)}</ol>
    </Figura>
  );
}

const PERFILES = [
  { t: "Contrato indefinido", i: ["Antigüedad en la empresa", "Últimas nóminas y contrato", "Estabilidad del sector"] },
  { t: "Funcionario", i: ["Plaza en propiedad o interinidad", "Nómina y certificado de servicios", "Menor riesgo de pérdida de ingresos"] },
  { t: "Temporal o fijo discontinuo", i: ["Duración total de la vida laboral", "Continuidad con la misma empresa", "Ingresos de los últimos años"] },
  { t: "Periodo de prueba", i: ["Que el periodo haya terminado", "Experiencia previa en el sector", "Un segundo titular con ingresos estables"] },
  { t: "Autónomo", i: ["Dos últimas declaraciones de la renta", "Cotización y facturación trimestral", "Estar al corriente con Hacienda y la Seguridad Social"] },
  { t: "Pensionista", i: ["Certificado de la pensión", "Edad y plazo posible", "Otros ingresos y patrimonio"] },
];
function PerfilesLaborales() {
  return (
    <Figura id="f-perfiles" titulo="Qué suele mirar el banco según tu situación laboral"
      descripcion={PERFILES.map((p) => `${p.t}: ${p.i.join(", ")}`).join(". ")}
      pie="Criterios habituales, no garantías: cada entidad aplica su propia política de riesgo y la decisión depende del conjunto de tu caso.">
      <div className="fig-perfiles">
        {PERFILES.map((p) => (
          <section key={p.t}>
            <h3>{p.t}</h3>
            <ul>{p.i.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        ))}
      </div>
    </Figura>
  );
}

const CANCELACION = [
  { t: "Pide el certificado de saldo cero", plazo: "Pocos días", d: "Documento del banco que acredita que la deuda está totalmente pagada. Comprueba los datos de la finca y del préstamo." },
  { t: "Firma la escritura de cancelación", plazo: "En la notaría", d: "El banco, a través de un apoderado, declara extinguida la hipoteca ante notario. Es lo que exige la Ley Hipotecaria: el consentimiento de quien era acreedor." },
  { t: "Presenta la escritura en el Registro", plazo: "La gestoría suele encargarse", d: "La primera copia de la escritura de cancelación está exenta de AJD. Se presenta en el Registro de la Propiedad de la finca." },
  { t: "Espera la inscripción", plazo: "Días o pocas semanas", d: "El registrador revisa el documento y cancela el asiento de la hipoteca." },
  { t: "Comprueba con una nota simple", plazo: "Para cerrar el trámite", d: "Pide una nota simple actualizada: la hipoteca ya no debe aparecer entre las cargas." },
];
const IMPAGO = [
  { t: "Primera cuota impagada", plazo: "Desde el primer día", d: "Empiezan a devengarse intereses de demora: el interés del préstamo más tres puntos porcentuales, solo sobre lo vencido y no pagado." },
  { t: "Se acumulan los impagos", plazo: "Primeros meses", d: "El banco te contactará. Es el momento de hablar con él y de buscar una solución, antes de que la deuda crezca." },
  { t: "Requerimiento de pago", plazo: "Al menos un mes", d: "Antes de reclamar toda la deuda, el banco debe requerirte el pago, darte un plazo de al menos un mes y advertirte de las consecuencias." },
  { t: "Posible vencimiento anticipado", plazo: "Solo con un impago mínimo", d: "La ley exige un impago equivalente al 3 % del capital concedido (doce cuotas se consideran suficientes) en la primera mitad del plazo, y al 7 % en la segunda." },
  { t: "Procedimiento judicial", plazo: "Con garantías", d: "Si se llega a reclamar, es un procedimiento ante un juez, con posibilidad de defenderte y de negociar antes de que termine." },
];
const VISITA = [
  { t: "Antes de ir", items: ["Pide nota simple, IBI, certificado energético y datos de la comunidad", "Calcula tu presupuesto y el precio máximo", "Reserva la visita con buena luz", "Prepara esta lista y un metro, una linterna y el móvil"] },
  { t: "Dentro de la vivienda", items: ["Humedades, grietas y manchas en techos y esquinas", "Ventanas y persianas: abrir, cerrar y aislamiento", "Grifos, presión del agua, cisternas y desagües", "Cuadro eléctrico, enchufes y estado de la caldera"] },
  { t: "Edificio y comunidad", items: ["Fachada, tejado, portal y ascensor", "ITE y obras recientes o previstas", "Derramas aprobadas o pendientes", "Cuota mensual y deudas de la vivienda"] },
  { t: "Entorno", items: ["Visita a otra hora: ruido, tráfico y luz", "Transporte, colegios, comercios y aparcamiento", "Proyectos urbanísticos cercanos", "Habla con algún vecino"] },
  { t: "Preguntas al vendedor", items: ["Por qué vende y cuánto lleva en el mercado", "Qué incluye la venta (muebles, electrodomésticos)", "Si hay inquilinos u ocupantes", "Importe real de IBI, comunidad y suministros"] },
];
function ChecklistVisita() {
  return (
    <Figura id="f-visita" titulo="Lista de comprobación para visitar una vivienda"
      descripcion={VISITA.map((g) => `${g.t}: ${g.items.join("; ")}`).join(". ")}
      pie="Imprímela o guárdala en el móvil. Hazla en cada visita y compara después las viviendas con los mismos criterios.">
      <div className="fig-check">
        {VISITA.map((g) => (
          <section key={g.t}>
            <h3>{g.t}</h3>
            <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </section>
        ))}
      </div>
    </Figura>
  );
}

export default function FiguraGuia({ id }: { id: FiguraId }) {
  switch (id) {
    case "ahorro-compra": {
      const e = EJ_AHORRO_COMPRA;
      return <Figura id="f-ahorro-compra" titulo={`Los cuatro destinos del ahorro para comprar por ${eur(e.precio)}`}
        descripcion="Entrada, impuestos, gastos y una reserva que no se gasta en la firma."
        pie={`Con financiación del 80 %, impuesto supuesto del 7 % y gastos estimados: ${eur(e.firma)} para la compra y ${eur(SUPUESTOS_COMPRA.reserva)} de reserva. Objetivo total: ${eur(e.objetivo)}.`}>
        <div className="guia-presupuesto-cajas">{[
          ["Entrada", e.entrada, "La parte del precio que aportas tú"],
          ["Impuestos", e.impuestos, "7 % hipotético, revisable según la compra"],
          ["Trámites y tasación", e.gastos, "Estimación del motor, no presupuesto cerrado"],
          ["Reserva", SUPUESTOS_COMPRA.reserva, "Dinero que conservas después de las llaves"],
        ].map(([nombre, importe, detalle]) => <div key={nombre}><span>{nombre}</span><b>{eur(Number(importe))}</b><small>{detalle}</small></div>)}</div>
      </Figura>;
    }
    case "dos-limites": {
      const r = EJ_CAPACIDAD[0].resultado;
      return <Figura id="f-dos-limites" titulo="Tu presupuesto debe superar dos comprobaciones" descripcion="Se compara el límite de entrada y gastos con el de cuota e ingresos; se toma el menor."
        pie={`En el caso base, el motor redondea el precio máximo a ${eur(r.precio)}. El límite más ajustado es el de ${r.limitadoPor === "ahorros" ? "entrada y gastos" : "cuota e ingresos"}. Supuestos completos en la tabla de escenarios.`}>
        <div className="guia-presupuesto-cajas guia-dos-limites">
          <div><span>1 · Entrada y gastos</span><b>{eur(Math.floor(r.porAhorros / 100) * 100)}</b><small>Precio máximo que permiten los ahorros del ejemplo</small></div>
          <div><span>2 · Cuota e ingresos</span><b>{eur(Math.floor(r.porIngresos / 100) * 100)}</b><small>Precio máximo que permite la capacidad de pago del ejemplo</small></div>
        </div>
      </Figura>;
    }
    case "cuota-anual": return <CuotaAnual />;
    case "ofertas-coste": return <OfertasCoste />;
    case "escala-energetica": return <EscalaEnergetica />;
    case "vender-comprar": return <VenderComprar />;
    case "presupuesto-mensual": return <PresupuestoMensual />;
    case "checklist-vendedor": return <ChecklistVendedor />;
    case "errores-resumen": return <ErroresResumen />;
    case "perfiles-laborales": return <PerfilesLaborales />;
    case "checklist-visita": return <ChecklistVisita />;
    case "pasos-cancelacion": return <Pasos id="f-cancelacion" titulo="Cómo cancelar una hipoteca ya pagada, en cinco pasos" descripcion={CANCELACION.map((p, i) => `${i + 1}. ${p.t}`).join(". ")} pie="Los plazos son orientativos y dependen de tu entidad y del Registro. Si vendes la vivienda, el banco cancela en la propia firma." pasos={CANCELACION} />;
    case "impago-proceso": return <Pasos id="f-impago" titulo="De la primera cuota impagada a una posible reclamación judicial" descripcion={IMPAGO.map((p, i) => `${i + 1}. ${p.t} (${p.plazo})`).join(". ")} pie="Resumen de las garantías que fija la Ley 5/2019 para hipotecas sobre vivienda de personas físicas. No es asesoramiento jurídico sobre tu caso." pasos={IMPAGO} />;
    case "calendario-compra": return <Pasos id="f-calendario" titulo="De la primera simulación a las llaves: las once etapas de una compra con hipoteca" descripcion={CALENDARIO.map((p, i) => `${i + 1}. ${p.t} (${p.plazo})`).join(". ")} pie="Plazos orientativos. Entre la reserva y la firma suele pasar de uno a tres meses, pero depende del banco, de la vivienda y de la documentación." pasos={CALENDARIO} />;
    case "plan-90-dias": return <Pasos id="f-plan" titulo="Plan de 90 días después de que te denieguen una hipoteca" descripcion={PLAN_90.map((p, i) => `${i + 1}. ${p.t} (${p.plazo})`).join(". ")} pie="Un orden de trabajo razonable, no una garantía de aprobación." pasos={PLAN_90} />;
  }
}
