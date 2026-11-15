"use client";
import { useId, useMemo, useState, type ReactNode } from "react";
import { CCAA, EURIBOR, TIPOS, type Ccaa } from "@/lib/hipoteca/datos";
import { FISCALIDAD } from "@/lib/hipoteca/fiscalidad";
import { eur, num, pct } from "@/lib/hipoteca/calculo";
import {
  COMISIONES, amortizacionAnticipada, compararTipos, cuadro, cuadroAnual, cuotaMensual, impuestosCompra, sumaIntereses, type TipoVivienda,
} from "@/lib/herramientas";

/** Convierte el texto de un campo en número (acepta coma decimal). */
export const aNumero = (t: string) => {
  const n = parseFloat(t.replace(",", "."));
  return Number.isFinite(n) ? n : 0;
};

export function Campo({ etiqueta, valor, onChange, sufijo, paso = "any", ayuda }: { etiqueta: string; valor: string; onChange: (v: string) => void; sufijo?: string; paso?: string; ayuda?: string }) {
  const id = useId();
  return <div className="tool-field">
    <label htmlFor={id}>{etiqueta}</label>
    <div className="tool-input"><input id={id} type="number" inputMode="decimal" min="0" step={paso} value={valor} onChange={(e) => onChange(e.target.value)} />{sufijo && <span aria-hidden>{sufijo}</span>}</div>
    {ayuda && <small>{ayuda}</small>}
  </div>;
}

export function Selector({ etiqueta, valor, onChange, children, ancho }: { etiqueta: string; valor: string; onChange: (v: string) => void; children: ReactNode; ancho?: boolean }) {
  const id = useId();
  return <div className={`tool-field${ancho ? " tool-wide" : ""}`}><label htmlFor={id}>{etiqueta}</label><div className="tool-input"><select id={id} value={valor} onChange={(e) => onChange(e.target.value)}>{children}</select></div></div>;
}

export const Kpi = ({ titulo, valor, nota, destacado }: { titulo: string; valor: string; nota?: string; destacado?: boolean }) =>
  <div className={`tool-kpi${destacado ? " is-main" : ""}`}><span>{titulo}</span><b>{valor}</b>{nota && <small>{nota}</small>}</div>;

export const plazo = (meses: number) => {
  const a = Math.floor(meses / 12), m = meses % 12;
  return `${a} ${a === 1 ? "año" : "años"}${m ? ` y ${m} ${m === 1 ? "mes" : "meses"}` : ""}`;
};

// ---------------------------------------------------------------------------------------------

export function CalculadoraImpuestos() {
  const [precio, setPrecio] = useState("200000");
  const [ccaa, setCcaa] = useState<Ccaa>("madrid");
  const [vivienda, setVivienda] = useState<TipoVivienda>("usada");
  const [confirmado, setConfirmado] = useState("");
  const [valorFiscal, setValorFiscal] = useState("");
  const [indirecto, setIndirecto] = useState("");
  const [ajd, setAjd] = useState("");
  const p = aNumero(precio);
  const opcional = (t: string) => t.trim() === "" ? undefined : Number(t.replace(",", "."));
  const tipoConfirmado = vivienda === "usada" ? opcional(confirmado) : undefined;
  const tipoIndirectoConfirmado = vivienda === "nueva" ? opcional(indirecto) : undefined;
  const tipoAjdConfirmado = vivienda === "nueva" ? opcional(ajd) : undefined;
  const valor = vivienda === "usada" ? opcional(valorFiscal) : undefined;
  const invalido = !Number.isFinite(Number(precio)) || p <= 0 || [tipoConfirmado, tipoIndirectoConfirmado, tipoAjdConfirmado].some(t => t !== undefined && (!Number.isFinite(t) || t < 0 || t > 25)) || (valor !== undefined && (!Number.isFinite(valor) || valor < 0));
  const r = impuestosCompra({ precio: Math.max(0, p), ccaa, vivienda, tipoConfirmado, valorFiscal: valor, tipoIndirectoConfirmado, tipoAjdConfirmado });
  const referencia = FISCALIDAD[ccaa];
  const limpiarTipos = () => { setConfirmado(""); setIndirecto(""); setAjd(""); setValorFiscal(""); };
  const filas = useMemo(
    () => p > 0 ? (Object.keys(CCAA) as Ccaa[]).map((c) => ({ c, ...impuestosCompra({ precio: p, ccaa: c, vivienda }) })).sort((a, b) => a.total - b.total) : [],
    [p, vivienda],
  );
  const entrada = p * 0.2;
  return <section className="tool" aria-label="Calculadora de impuestos y gastos de la compra">
    <div className="tool-form">
      <Campo etiqueta="Precio de la vivienda, sin impuestos" valor={precio} onChange={setPrecio} sufijo="€" paso="1000" />
      <Selector etiqueta="Comunidad autónoma" valor={ccaa} onChange={(v) => { setCcaa(v as Ccaa); limpiarTipos(); }}>{(Object.keys(CCAA) as Ccaa[]).map((c) => <option key={c} value={c}>{CCAA[c].nombre}</option>)}</Selector>
      <Selector etiqueta="Tipo de vivienda" valor={vivienda} onChange={(v) => { setVivienda(v as TipoVivienda); limpiarTipos(); }}><option value="usada">Segunda mano (ITP)</option><option value="nueva">Primera entrega (IVA, IGIC o IPSI + AJD)</option></Selector>
      {vivienda === "usada" && <Campo etiqueta="Valor fiscal para ITP (opcional)" valor={valorFiscal} onChange={setValorFiscal} sufijo="€" paso="1000" ayuda="Introduce el valor de referencia o el valor fiscal que corresponda y hayas comprobado. Usamos el mayor entre ese valor y el precio. No es la tasación bancaria." />}
    </div>
    <details className="tool-tax-custom"><summary>Aplicar tipos que he confirmado para mi caso</summary><p>No se verifica tu derecho a beneficios. Si te han confirmado una tarifa por tramos especial, introduce su tipo efectivo para la base de esta operación. Los tipos se borran al cambiar de territorio o de clase de compra.</p><div className="tool-form">
      {vivienda === "usada" ? <Campo etiqueta="Tipo de ITP confirmado para tu caso (opcional)" valor={confirmado} onChange={setConfirmado} sufijo="%" paso="0.01" ayuda="Entre 0 y 25 %. Sustituye la tarifa general completa, no solo su primer tramo." /> : <>
        <Campo etiqueta="Tipo de IVA, IGIC o IPSI confirmado (opcional)" valor={indirecto} onChange={setIndirecto} sufijo="%" paso="0.01" />
        <Campo etiqueta="Tipo efectivo de AJD confirmado (opcional)" valor={ajd} onChange={setAjd} sufijo="%" paso="0.01" />
      </>}
    </div></details>
    <p className="tool-note">Compra del 100 % de una vivienda libre por persona física, sin beneficios personales. Revisión fiscal: 15 de noviembre de 2026. {referencia.nota}</p>
    {invalido ? <p role="alert">Introduce un precio mayor que cero, un valor fiscal válido y tipos entre el 0 % y el 25 %.</p> : <>
    <p>{vivienda === "usada" ? `Base de ITP simulada: ${eur(r.base)}. ${valor === undefined ? "Al no indicar valor fiscal, se supone que coincide con el precio." : "Se utiliza el mayor entre el precio y el valor fiscal indicado."}` : "El impuesto indirecto y el AJD se estiman sobre el precio sin impuestos. Una base fiscal de AJD superior requiere revisar el cálculo con la administración."}</p>
    <div className="tool-kpis" aria-live="polite">
      <Kpi destacado titulo={`${r.etiqueta} · tipo efectivo ${pct(r.tipo, 2)}`} valor={eur(r.impuesto + r.ajd, 2)} nota={vivienda === "nueva" ? `${r.nombreIndirecto} ${eur(r.impuesto, 2)} + AJD ${eur(r.ajd, 2)}` : undefined} />
      <Kpi titulo="Notaría, registro, gestoría y tasación" valor={eur(r.otrosGastos)} nota="Estimación" />
      <Kpi titulo="Total de gastos de compra" valor={eur(r.total)} nota={`${pct(r.porcentaje, 1)} del precio`} />
      <Kpi titulo="Ahorro necesario con entrada del 20 %" valor={eur(entrada + r.total)} nota={`Entrada ${eur(entrada)} + gastos`} />
    </div>
    {r.tramos.length > 1 && <div className="tool-table-wrap" role="region" aria-label="Desglose del ITP por tramos" tabIndex={0}><table className="tool-table"><caption>Cómo se suma el ITP por tramos</caption><thead><tr><th scope="col">Parte de la base</th><th scope="col">Tipo marginal</th><th scope="col">Cuota</th></tr></thead><tbody>{r.tramos.map(t => <tr key={t.desde}><th scope="row">De {eur(t.desde)} a {eur(t.hasta)}</th><td>{pct(t.tipo, 2)}</td><td>{eur(t.cuota, 2)}</td></tr>)}</tbody></table></div>}
    </>}
    <p className="tool-note">Fuentes de {CCAA[ccaa].nombre}: {referencia.fuentes.map((f, i) => <span key={f.url}>{i > 0 && " · "}<a href={f.url} rel="noopener">{f.label}</a></span>)}</p>
    <h2>Comparación territorial para un precio de {eur(Math.max(0, p))}</h2>
    <div className="tool-table-wrap"><table className="tool-table"><caption>Gastos de compra estimados por comunidad, de menor a mayor</caption>
      <thead><tr><th scope="col">Territorio y fuente</th><th scope="col">Tipo efectivo</th><th scope="col">Impuestos</th><th scope="col">Total con gastos</th></tr></thead>
      <tbody>{filas.map((f) => <tr key={f.c} className={f.c === ccaa ? "is-sel" : undefined}><th scope="row"><a href={FISCALIDAD[f.c].fuentes[0].url}>{CCAA[f.c].nombre}</a></th><td>{pct(f.tipo, 2)}</td><td>{eur(f.impuesto + f.ajd)}</td><td>{eur(f.total)}</td></tr>)}</tbody></table></div>
    <p className="tool-note">La comparación supone base igual al precio y aplica las tarifas estándar, incluidos los tramos generales. No aplica tus valores o tipos confirmados ni beneficios personales. El inmueble tributa donde corresponde por su situación: no puedes elegir otra comunidad para esa vivienda. Las cifras no reproducen los redondeos oficiales del tipo medio ni sustituyen una autoliquidación. El AJD del préstamo hipotecario corresponde al prestamista; aquí se calcula el de la escritura de compra.</p>
  </section>;
}

// ---------------------------------------------------------------------------------------------

export function CalculadoraAmortizacion() {
  const [capital, setCapital] = useState("150000");
  const [tin, setTin] = useState("3");
  const [anos, setAnos] = useState("25");
  const [importe, setImporte] = useState("10000");
  const [com, setCom] = useState("0");
  const comision = COMISIONES.find((c) => c.id === com)?.valor ?? 0;
  const r = amortizacionAnticipada({ capitalPendiente: aNumero(capital), tin: aNumero(tin), anosRestantes: aNumero(anos), importe: aNumero(importe), comision });
  const mejor = r.reducirPlazo.ahorroNeto >= r.reducirCuota.ahorroNeto ? "plazo" : "cuota";
  return <section className="tool" aria-label="Calculadora de amortización anticipada">
    <div className="tool-form">
      <Campo etiqueta="Capital pendiente" valor={capital} onChange={setCapital} sufijo="€" paso="1000" />
      <Campo etiqueta="TIN actual" valor={tin} onChange={setTin} sufijo="%" paso="0.05" ayuda="El tipo que pagas ahora (euríbor + diferencial, si es variable)." />
      <Campo etiqueta="Años que te quedan" valor={anos} onChange={setAnos} sufijo="años" paso="1" />
      <Campo etiqueta="Importe a amortizar" valor={importe} onChange={setImporte} sufijo="€" paso="500" />
      <Selector ancho etiqueta="Comisión por amortizar" valor={com} onChange={setCom}>{COMISIONES.map((c) => <option key={c.id} value={c.id}>{c.etiqueta}</option>)}</Selector>
    </div>
    {r.valido ? <>
      <div className="tool-kpis tool-kpis-2" aria-live="polite">
        <Kpi titulo="Hoy pagas" valor={`${eur(r.cuotaActual, 2)}/mes`} nota={`${plazo(r.mesesActuales)} · ${eur(r.interesesActuales)} de intereses`} />
        <Kpi titulo="Comisión a pagar ahora" valor={eur(r.reducirPlazo.comision, 2)} nota={comision ? `${pct(comision)} de ${eur(aNumero(importe))}` : "Sin comisión"} />
      </div>
      <div className="tool-cols">
        {([["plazo", "Mantener la cuota y acortar el plazo", r.reducirPlazo], ["cuota", "Mantener el plazo y bajar la cuota", r.reducirCuota]] as const).map(([id, titulo, o]) =>
          <article key={id} className={`tool-card${mejor === id ? " is-best" : ""}`}>
            {mejor === id && <span className="tool-badge">Más ahorro neto</span>}
            <h3>{titulo}</h3>
            <dl>
              <dt>Cuota mensual</dt><dd>{eur(o.cuota, 2)}</dd>
              <dt>Plazo restante</dt><dd>{plazo(o.meses)}</dd>
              <dt>Intereses que te quedan</dt><dd>{eur(o.intereses)}</dd>
              <dt>Intereses que te ahorras</dt><dd>{eur(o.ahorroBruto)}</dd>
              <dt>Ahorro neto tras la comisión</dt><dd><b>{eur(o.ahorroNeto)}</b></dd>
            </dl>
          </article>)}
      </div>
      <p className="tool-note">Cálculo a tipo constante. En una hipoteca variable, el ahorro real dependerá de la evolución del euríbor. Reducir el plazo suele ahorrar más intereses; reducir la cuota te da más margen cada mes. Consulta la comisión exacta de tu contrato.</p>
    </> : <p className="tool-note">Introduce un capital pendiente y un importe a amortizar mayores que cero.</p>}
  </section>;
}

// ---------------------------------------------------------------------------------------------

export function ComparadorTipos() {
  const [capital, setCapital] = useState("180000");
  const [anos, setAnos] = useState("25");
  const [tinFijo, setTinFijo] = useState(String(TIPOS.fijo));
  const [euribor, setEuribor] = useState(String(EURIBOR));
  const [dif, setDif] = useState(String(TIPOS.diferencialVariable));
  const [tinMix, setTinMix] = useState(String(TIPOS.mixtoInicial));
  const [anosMix, setAnosMix] = useState(String(TIPOS.aniosFijosMixta));
  const [difMix, setDifMix] = useState(String(TIPOS.diferencialMixta));
  const e = compararTipos({ capital: aNumero(capital), anos: Math.max(1, aNumero(anos)), tinFijo: aNumero(tinFijo), euribor: aNumero(euribor), diferencial: aNumero(dif), tinMixtaInicial: aNumero(tinMix), anosFijosMixta: Math.max(1, aNumero(anosMix)), diferencialMixta: aNumero(difMix) });
  const barata = e.reduce((a, b) => (a.intereses <= b.intereses ? a : b));
  return <section className="tool" aria-label="Comparador de hipoteca fija, variable y mixta">
    <div className="tool-form">
      <Campo etiqueta="Importe del préstamo" valor={capital} onChange={setCapital} sufijo="€" paso="1000" />
      <Campo etiqueta="Plazo" valor={anos} onChange={setAnos} sufijo="años" paso="1" />
      <Campo etiqueta="TIN fijo" valor={tinFijo} onChange={setTinFijo} sufijo="%" paso="0.05" />
      <Campo etiqueta="Euríbor de referencia" valor={euribor} onChange={setEuribor} sufijo="%" paso="0.05" ayuda="Hipótesis editable, no una cotización actual." />
      <Campo etiqueta="Diferencial variable" valor={dif} onChange={setDif} sufijo="%" paso="0.05" />
      <Campo etiqueta="TIN inicial de la mixta" valor={tinMix} onChange={setTinMix} sufijo="%" paso="0.05" />
      <Campo etiqueta="Años a tipo fijo (mixta)" valor={anosMix} onChange={setAnosMix} sufijo="años" paso="1" />
      <Campo etiqueta="Diferencial después (mixta)" valor={difMix} onChange={setDifMix} sufijo="%" paso="0.05" />
    </div>
    <div className="tool-table-wrap"><table className="tool-table" aria-live="polite"><caption>Comparación con los datos introducidos</caption>
      <thead><tr><th scope="col">Tipo</th><th scope="col">Cuota inicial</th><th scope="col">Intereses totales</th><th scope="col">Total a devolver</th></tr></thead>
      <tbody>{e.map((x) => <tr key={x.id} className={x.id === barata.id ? "is-sel" : undefined}><th scope="row">{x.nombre}<small>{x.descripcion}</small></th><td>{eur(x.cuotaInicial, 2)}</td><td>{eur(x.intereses)}</td><td>{eur(x.total)}</td></tr>)}</tbody></table></div>
    <h2>¿Y si el euríbor sube?</h2>
    <p>Cuota que pagarías al empezar el periodo variable (con el capital que quede entonces), según lo que suba el euríbor:</p>
    <div className="tool-table-wrap"><table className="tool-table"><caption>Prueba de esfuerzo de las hipotecas con tramo variable</caption>
      <thead><tr><th scope="col">Tipo</th><th scope="col">Desde</th><th scope="col">Euríbor igual</th><th scope="col">+1 punto</th><th scope="col">+2 puntos</th></tr></thead>
      <tbody>{e.filter((x) => x.stress).map((x) => <tr key={x.id}><th scope="row">{x.nombre}</th><td>Año {x.anioStress}</td>{x.stress!.map((s) => <td key={s.sube}>{eur(s.cuota, 2)}</td>)}</tr>)}
        <tr><th scope="row">Tipo fijo</th><td>—</td><td colSpan={3}>{eur(e[0].cuotaInicial, 2)} (no cambia)</td></tr></tbody></table></div>
    <p className="tool-note">La cuota más baja al principio no implica el menor coste total. El cálculo base mantiene el euríbor constante: no es una previsión. No incluye comisiones, seguros ni productos vinculados, que cambian la TAE.</p>
  </section>;
}

// ---------------------------------------------------------------------------------------------

export function CuadroAmortizacion() {
  const [capital, setCapital] = useState("150000");
  const [tin, setTin] = useState("3");
  const [anos, setAnos] = useState("25");
  const meses = Math.max(1, Math.round(aNumero(anos) * 12));
  const filas = useMemo(() => cuadro(aNumero(capital), aNumero(tin), meses), [capital, tin, meses]);
  const anual = useMemo(() => cuadroAnual(filas), [filas]);
  const cuota = cuotaMensual(aNumero(capital), aNumero(tin), meses);
  const intereses = sumaIntereses(filas);
  const descargar = () => {
    const csv = ["mes;cuota;intereses;capital;pendiente", ...filas.map((f) => [f.mes, f.cuota, f.intereses, f.capital, f.pendiente].map((v, i) => (i === 0 ? v : v.toFixed(2).replace(".", ","))).join(";"))].join("\n");
    const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "cuadro-amortizacion-hipoteca.csv" });
    a.click();
    URL.revokeObjectURL(url);
  };
  return <section className="tool" aria-label="Cuadro de amortización de la hipoteca">
    <div className="tool-form">
      <Campo etiqueta="Importe del préstamo" valor={capital} onChange={setCapital} sufijo="€" paso="1000" />
      <Campo etiqueta="TIN" valor={tin} onChange={setTin} sufijo="%" paso="0.05" />
      <Campo etiqueta="Plazo" valor={anos} onChange={setAnos} sufijo="años" paso="1" />
    </div>
    <div className="tool-kpis" aria-live="polite">
      <Kpi destacado titulo="Cuota mensual" valor={eur(cuota, 2)} />
      <Kpi titulo="Intereses totales" valor={eur(intereses)} nota={aNumero(capital) > 0 ? `${pct((intereses / aNumero(capital)) * 100, 0)} del capital` : undefined} />
      <Kpi titulo="Total a devolver" valor={eur(aNumero(capital) + intereses)} />
      <Kpi titulo="Capital amortizado a mitad de plazo" valor={filas.length ? pct(((aNumero(capital) - (filas[Math.max(0, Math.floor(meses / 2) - 1)]?.pendiente ?? aNumero(capital))) / Math.max(1, aNumero(capital))) * 100, 0) : "—"} nota="Calculado tras la mitad de las cuotas mensuales" />
    </div>
    <div className="tool-actions"><button type="button" className="tool-btn" onClick={descargar} disabled={!filas.length}>Descargar cuadro completo (CSV)</button></div>
    <div className="tool-table-wrap"><table className="tool-table"><caption>Cuadro de amortización por años</caption>
      <thead><tr><th scope="col">Año</th><th scope="col">Cuotas pagadas</th><th scope="col">Intereses</th><th scope="col">Capital</th><th scope="col">Pendiente</th></tr></thead>
      <tbody>{anual.map((a) => <tr key={a.anio}><th scope="row">{a.anio}</th><td>{eur(a.cuotas)}</td><td>{eur(a.intereses)}</td><td>{eur(a.capital)}</td><td>{eur(a.pendiente)}</td></tr>)}</tbody></table></div>
    <details className="tool-details"><summary>Ver los primeros 24 meses</summary>
      <div className="tool-table-wrap"><table className="tool-table"><thead><tr><th scope="col">Mes</th><th scope="col">Cuota</th><th scope="col">Intereses</th><th scope="col">Capital</th><th scope="col">Pendiente</th></tr></thead>
        <tbody>{filas.slice(0, 24).map((f) => <tr key={f.mes}><th scope="row">{f.mes}</th><td>{num(f.cuota, 2)} €</td><td>{num(f.intereses, 2)} €</td><td>{num(f.capital, 2)} €</td><td>{num(f.pendiente, 2)} €</td></tr>)}</tbody></table></div>
    </details>
    <p className="tool-note">Sistema de amortización francés con tipo constante. En una hipoteca variable o mixta, el cuadro cambia en cada revisión. No incluye comisiones ni seguros.</p>
  </section>;
}
