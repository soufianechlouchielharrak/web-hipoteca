"use client";
import { useState } from "react";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { COMISIONES, calcularOferta, cambioHipoteca } from "@/lib/herramientas";
import { Campo, Kpi, Selector, aNumero, plazo } from "./Herramientas";

type DatosOferta = { tin: string; apertura: string; gastos: string; anual: string };

function CardOferta({ nombre, valores, set }: { nombre: string; valores: DatosOferta; set: (k: keyof DatosOferta, v: string) => void }) {
  return <article className="tool-card" aria-label={nombre}>
    <h3>{nombre}</h3>
    <div className="tool-form">
      <Campo etiqueta="TIN" valor={valores.tin} onChange={(v) => set("tin", v)} sufijo="%" paso="0.05" />
      <Campo etiqueta="Comisión de apertura" valor={valores.apertura} onChange={(v) => set("apertura", v)} sufijo="%" paso="0.05" />
      <Campo etiqueta="Otros gastos iniciales" valor={valores.gastos} onChange={(v) => set("gastos", v)} sufijo="€" paso="50" ayuda="Tasación, estudio… los que entran en la TAE." />
      <Campo etiqueta="Productos vinculados al año" valor={valores.anual} onChange={(v) => set("anual", v)} sufijo="€/año" paso="10" ayuda="Primas de seguros y comisiones exigidas. No incluyas como gasto el ahorro aportado a un plan." />
    </div>
  </article>;
}

export function CalculadoraTae() {
  const [capital, setCapital] = useState("180000");
  const [anos, setAnos] = useState("25");
  const [a, setA] = useState<DatosOferta>({ tin: "2.4", apertura: "0", gastos: "0", anual: "450" });
  const [b, setB] = useState<DatosOferta>({ tin: "2.95", apertura: "0", gastos: "0", anual: "0" });
  const cap = aNumero(capital), an = Math.max(1, aNumero(anos));
  const conv = (o: DatosOferta) => calcularOferta(cap, an, { tin: aNumero(o.tin), apertura: aNumero(o.apertura), gastosIniciales: aNumero(o.gastos), costeAnual: aNumero(o.anual) });
  const ra = conv(a), rb = conv(b);
  const gana = ra.costeTotal <= rb.costeTotal ? "A" : "B";
  const dif = Math.abs(ra.costeTotal - rb.costeTotal);
  const filas: [string, (r: typeof ra) => string, boolean][] = [
    ["Cuota del préstamo", (r) => `${eur(r.cuota, 2)}/mes`, false],
    ["Cuota con productos vinculados", (r) => `${eur(r.cuotaConProductos, 2)}/mes`, false],
    ["TAE", (r) => pct(r.tae, 2), true],
    ["Intereses totales", (r) => eur(r.intereses), false],
    ["Comisión, gastos y productos", (r) => eur(r.otrosCostes), false],
    ["Coste total del crédito", (r) => eur(r.costeTotal), true],
  ];
  return <section className="tool" aria-label="Calculadora de TAE y comparador de dos ofertas">
    <div className="tool-form">
      <Campo etiqueta="Importe del préstamo" valor={capital} onChange={setCapital} sufijo="€" paso="1000" />
      <Campo etiqueta="Plazo" valor={anos} onChange={setAnos} sufijo="años" paso="1" />
    </div>
    <div className="tool-cols">
      <CardOferta nombre="Oferta A" valores={a} set={(k, v) => setA({ ...a, [k]: v })} />
      <CardOferta nombre="Oferta B" valores={b} set={(k, v) => setB({ ...b, [k]: v })} />
    </div>
    <div className="tool-table-wrap"><table className="tool-table" aria-live="polite"><caption>Resultado con los datos introducidos</caption>
      <thead><tr><th scope="col">Concepto</th><th scope="col">Oferta A</th><th scope="col">Oferta B</th></tr></thead>
      <tbody>{filas.map(([t, f, fuerte]) => <tr key={t}><th scope="row">{t}</th><td>{fuerte ? <b>{f(ra)}</b> : f(ra)}</td><td>{fuerte ? <b>{f(rb)}</b> : f(rb)}</td></tr>)}</tbody></table></div>
    <div className="tool-kpis tool-kpis-2" aria-live="polite">
      <Kpi destacado titulo="Sale más barata en total" valor={dif < 1 ? "Empatan" : `Oferta ${gana}`} nota={dif < 1 ? "Mismo coste con estos datos" : `${eur(dif)} menos en todo el plazo`} />
      <Kpi titulo="Diferencia de cuota con productos" valor={`${eur(Math.abs(ra.cuotaConProductos - rb.cuotaConProductos), 2)}/mes`} nota={Math.abs(ra.cuotaConProductos - rb.cuotaConProductos) < 0.005 ? "Igual" : `Menor en la oferta ${ra.cuotaConProductos < rb.cuotaConProductos ? "A" : "B"}`} />
    </div>
    <p className="tool-note">La TAE se calcula por equivalencia financiera con pagos mensuales; los productos vinculados se reparten en doce pagos y no se incluye la notaría. En hipotecas variables o mixtas la TAE oficial supone un índice constante, así que úsala para comparar, no como previsión. Los datos de ejemplo no son ofertas reales: sustitúyelos por los de tu FEIN.</p>
  </section>;
}

export function SimuladorCambio() {
  const [capital, setCapital] = useState("150000");
  const [tinActual, setTinActual] = useState("3.5");
  const [anos, setAnos] = useState("25");
  const [tinNuevo, setTinNuevo] = useState("2.6");
  const [com, setCom] = useState("0");
  const [otros, setOtros] = useState("800");
  const comision = COMISIONES.find((c) => c.id === com)?.valor ?? 0;
  const r = cambioHipoteca({ capitalPendiente: aNumero(capital), tinActual: aNumero(tinActual), anosRestantes: Math.max(1, aNumero(anos)), tinNuevo: aNumero(tinNuevo), comision, otrosCostes: aNumero(otros) });
  const mesesRec = r.mesesRecuperar ?? 0;
  const veredicto = !r.valido ? "Introduce un capital pendiente mayor que cero."
    : r.ahorroMensual <= 0.005 ? "Con un tipo nuevo igual o más alto no hay ahorro mensual: el cambio no compensa por tipo de interés."
    : r.ahorroNeto <= 0 ? "Los costes del cambio superan el ahorro de intereses en lo que te queda de préstamo: con estos datos no compensa."
    : `El ahorro supera los costes. Recuperarías el coste del cambio en ${plazo(mesesRec)}${mesesRec > r.meses / 2 ? ", más de la mitad del plazo que te queda: valora si piensas mantener la hipoteca tanto tiempo" : ""}.`;
  return <section className="tool" aria-label="Simulador: ¿compensa cambiar de hipoteca?">
    <div className="tool-form">
      <Campo etiqueta="Capital pendiente" valor={capital} onChange={setCapital} sufijo="€" paso="1000" />
      <Campo etiqueta="TIN que pagas ahora" valor={tinActual} onChange={setTinActual} sufijo="%" paso="0.05" ayuda="Euríbor más diferencial, si es variable." />
      <Campo etiqueta="Años que te quedan" valor={anos} onChange={setAnos} sufijo="años" paso="1" />
      <Campo etiqueta="TIN de la nueva oferta" valor={tinNuevo} onChange={setTinNuevo} sufijo="%" paso="0.05" ayuda="Si es variable, usa un tipo realista, no solo el del primer año." />
      <Selector ancho etiqueta="Comisión que cobra el banco actual" valor={com} onChange={setCom}>{COMISIONES.map((c) => <option key={c.id} value={c.id}>{c.etiqueta}</option>)}</Selector>
      <Campo etiqueta="Otros costes del cambio" valor={otros} onChange={setOtros} sufijo="€" paso="50" ayuda="Tasación, notaría, registro, gestoría. Pon 0 si la nueva entidad los asume." />
    </div>
    <div className="tool-kpis" aria-live="polite">
      <Kpi titulo="Cuota actual" valor={`${eur(r.cuotaActual, 2)}/mes`} />
      <Kpi destacado titulo="Cuota con la nueva oferta" valor={`${eur(r.cuotaNueva, 2)}/mes`} nota={r.ahorroMensual > 0 ? `${eur(r.ahorroMensual, 2)} menos al mes` : "Sin ahorro mensual"} />
      <Kpi titulo="Intereses que te ahorras" valor={eur(Math.max(0, r.ahorroIntereses))} nota={`En ${plazo(r.meses)}`} />
      <Kpi titulo="Costes del cambio" valor={eur(r.costes)} nota={comision ? `Incluye ${pct(comision)} del capital` : undefined} />
      <Kpi titulo="Ahorro neto" valor={eur(r.ahorroNeto)} nota="Intereses ahorrados menos costes" />
      <Kpi titulo="Recuperas los costes en" valor={r.mesesRecuperar === null ? "—" : plazo(r.mesesRecuperar)} nota="Costes entre ahorro mensual" />
    </div>
    <p className="tool-note" role="status"><b>{veredicto}</b></p>
    <p className="tool-note">Se mantiene el plazo actual y se supone un tipo constante. No incluye cambios en seguros ni productos vinculados, que pueden alterar el resultado: compara también la TAE de ambas hipotecas. En una variable, el ahorro real dependerá del euríbor. La comisión máxima aplicable depende de tu contrato y del tiempo transcurrido: consúltala antes de decidir.</p>
  </section>;
}
