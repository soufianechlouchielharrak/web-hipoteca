"use client";
import { useMemo, useState } from "react";
import { type Datos, type resumen, amortizacion, eur, num, pct } from "@/lib/hipoteca/calculo";
import { CRITERIOS, EURIBOR } from "@/lib/hipoteca/datos";
import { Deslizador } from "./campos";
import { Casa, Flecha } from "./iconos";
import { useAnimado } from "./util";

type Resumen = ReturnType<typeof resumen>;

const TITULOS = {
  solida: "Esfuerzo moderado",
  ajustada: "Esfuerzo ajustado",
  dificil: "Difícil con estos datos",
  inviable: "Fuera de los criterios simulados",
};

export function Resultado({
  datos, r, precioObjetivo, alCambiarPrecio,
}: {
  datos: Datos;
  r: Resumen;
  precioObjetivo: number | null;
  alCambiarPrecio: (p: number | null) => void;
}) {
  const { max, des } = r;
  const precioAnim = useAnimado(max.precio);
  const cuotaAnim = useAnimado(des.cuota);
  const [verDetalle, setVerDetalle] = useState(false);
  const minSlider = 30000;
  const maxSlider = Math.max(200000, Math.ceil(Math.max(max.precio * 1.6, (precioObjetivo ?? 0) * 1.15) / 10000) * 10000);
  const aportado = des.total - des.prestamo;
  const totalBarra = aportado + des.prestamo + des.intereses || 1;
  const partes = [
    { k: "a", v: aportado },
    { k: "b", v: des.prestamo },
    { k: "c", v: des.intereses },
  ];
  const esfuerzoTope = CRITERIOS.esfuerzoMax[datos.contrato];
  const anios = useMemo(() => (verDetalle ? amortizacion(datos, des.prestamo) : []), [verDetalle, datos, des.prestamo]);

  return (
    <section className="hc-card hc-res" id="hc-resultado" aria-labelledby="hc-res-k">
      <div className="hc-res-top">
        <p className="hc-k" id="hc-res-k">Puedes comprar una casa de hasta</p>
        <div className="hc-price">
          <span className="hc-price-ico"><Casa /></span>
          <span className="hc-price-n">{eur(precioAnim)}</span>
        </div>
        <p className="hc-sr" aria-live="polite">
          Precio máximo {eur(max.precio)}. Cuota {eur(des.cuota)} al mes.
        </p>
        <p className="hc-limit">
          {max.limitadoPor === "plazo" ? (
            <>Por edad no llegas al plazo mínimo</>
          ) : (
            <>Te limitan <b>{max.limitadoPor === "ahorros" ? "tus ahorros" : "tus ingresos"}</b></>
          )}
          {r.m2 > 0 && (
            <span className="hc-m2"> · ≈ {num(r.m2)} m² en {datos.provincia}</span>
          )}
        </p>
      </div>

      <div className="hc-target">
        <div className="hc-target-row">
          <label htmlFor="hc-precio">¿Y si te gusta una casa de…?</label>
          <strong>{eur(des.precio)}</strong>
        </div>
        <Deslizador
          id="hc-precio"
          etiqueta="Precio de la vivienda"
          valor={des.precio}
          min={minSlider}
          max={maxSlider}
          paso={1000}
          marca={max.precio}
          alCambiar={(v) => alCambiarPrecio(Math.abs(v - max.precio) < 1000 ? null : v)}
        />
        <div className="hc-target-foot">
          <span>{eur(minSlider)}</span>
          {precioObjetivo !== null ? (
            <button type="button" className="hc-link" onClick={() => alCambiarPrecio(null)}>Volver al máximo</button>
          ) : (
            <span className="hc-muted">Marca: tu máximo</span>
          )}
          <span>{eur(maxSlider)}</span>
        </div>
      </div>

      <div className={`hc-verdict is-${des.veredicto}`} role="status">
        <b>{TITULOS[des.veredicto]}.</b> {des.motivo}
      </div>

      <div className="hc-metrics">
        <div>
          <p className="hc-k">{des.tramos.length > 1 ? `Cuota los ${des.tramos[0].meses / 12} primeros años` : "Cuota mensual"}</p>
          <p className="hc-big">{eur(cuotaAnim)}<small>/mes</small></p>
          {des.tramos.length > 1 && <p className="hc-muted">Después ≈ {eur(des.cuotaMax)}/mes con el euríbor simulado</p>}
        </div>
        <div>
          <p className="hc-k">Entrada y gastos</p>
          <p className="hc-big">{eur(Math.max(0, aportado))}</p>
          <p className="hc-muted">Ahorro necesario para esta compra</p>
        </div>
        <div className="hc-effort">
          <p className="hc-k">Hipoteca y otras cuotas</p>
          <p className="hc-big">{Number.isFinite(des.esfuerzo) ? pct(des.esfuerzo * 100, 0) : "—"}</p>
          <div className="hc-gauge" aria-hidden>
            <i style={{ width: `${Math.min(100, (des.esfuerzo / 0.5) * 100)}%` }} className={des.esfuerzo > esfuerzoTope ? "is-over" : ""} />
            <em style={{ left: `${(esfuerzoTope / 0.5) * 100}%` }} />
          </div>
          <p className="hc-muted">Límite simulado: {pct(esfuerzoTope * 100, 0)}</p>
        </div>
      </div>

      <dl className="hc-rates">
        <div><dt>Tipo</dt><dd>{tipoCorto(datos)}</dd></div>
        <div><dt>Plazo</dt><dd>{des.plazo >= CRITERIOS.plazoMin ? `${des.plazo} años` : "Sin plazo viable"}</dd></div>
        <div><dt>Financiación simulada</dt><dd>{pct(des.ltv * 100, 0)}</dd></div>
      </dl>

      <details className="hc-options hc-costs">
        <summary>Entrada, gastos e intereses <span>{eur(des.impuesto + des.gastos)} en gastos estimados</span></summary>
      <ul className="hc-break">
        <li><i className="hc-dot a" />Ahorro aportado<span>{eur(aportado)}</span></li>
        <li className="is-sub">Entrada<span>{eur(Math.max(0, des.entrada))}</span></li>
        <li className="is-sub">Impuestos y gastos<span>{eur(des.impuesto + des.gastos)}</span></li>
        {des.sobrante > 0 && <li className="is-sub">Te sobran<span>{eur(des.sobrante)}</span></li>}
        <li><i className="hc-dot b" />Importe a financiar<span>{eur(des.prestamo)}</span></li>
        <li><i className="hc-dot c" />Intereses<span>{eur(des.intereses)}</span></li>
      </ul>
      <div className="hc-bar" aria-hidden>
        {partes.map((p) =>
          p.v > 0 ? (
            <span key={p.k} className={`hc-bar-${p.k}`} style={{ flexGrow: p.v }}>
              {p.v / totalBarra >= 0.08 ? pct((p.v / totalBarra) * 100, 0) : ""}
            </span>
          ) : null,
        )}
      </div>

      <button type="button" className="hc-link hc-more" aria-expanded={verDetalle} onClick={() => setVerDetalle((v) => !v)}>
        {verDetalle ? "Ocultar detalle" : "Ver impuestos, gastos y amortización"}
      </button>
      {verDetalle && (
        <div className="hc-detail">
          <table className="hc-table">
            <tbody>
              <tr><th>{des.impuestoNombre}</th><td>{eur(des.impuesto)}</td></tr>
              <tr><th>Notaría (compra)</th><td>{eur(des.gastosDetalle.notaria)}</td></tr>
              <tr><th>Registro de la propiedad</th><td>{eur(des.gastosDetalle.registro)}</td></tr>
              <tr><th>Gestoría</th><td>{eur(des.gastosDetalle.gestoria)}</td></tr>
              <tr><th>Tasación</th><td>{eur(des.gastosDetalle.tasacion)}</td></tr>
              <tr className="is-total"><th>Total impuestos y gastos</th><td>{eur(des.impuesto + des.gastos)}</td></tr>
            </tbody>
          </table>
          <p className="hc-muted hc-small">
            En préstamos sujetos a la Ley 5/2019, el prestamista paga notaría, registro y gestoría del préstamo; las copias notariales las paga quien las solicita. Son distintos de los gastos de compraventa.
          </p>
          {anios.length > 0 && <Amortizacion anios={anios} />}
        </div>
      )}

      </details>
      <a className="hc-link hc-next" href="/guias/que-casa-me-puedo-permitir">Cómo interpretar este presupuesto <Flecha /></a>
    </section>
  );
}

function tipoCorto(d: Datos) {
  if (d.tipo === "fija") return `Fija ${pct(d.tinFijo)}`;
  if (d.tipo === "variable") return `Euríbor + ${pct(d.diferencial)} (${pct(EURIBOR + d.diferencial)})`;
  return `Mixta ${pct(d.tinMixto)} · ${d.aniosFijos} años`;
}

function Amortizacion({ anios }: { anios: ReturnType<typeof amortizacion> }) {
  const maxAnio = Math.max(...anios.map((a) => a.capital + a.intereses));
  const w = 100 / anios.length;
  return (
    <figure className="hc-amort">
      <figcaption>
        <span>Cada año pagas</span>
        <span className="hc-legend"><i className="hc-dot b" />Capital <i className="hc-dot c" />Intereses</span>
      </figcaption>
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="Capital e intereses pagados cada año">
        {anios.map((a, i) => {
          const hc = (a.capital / maxAnio) * 38;
          const hi = (a.intereses / maxAnio) * 38;
          return (
            <g key={a.anio}>
              <rect x={i * w + w * 0.12} width={w * 0.76} y={40 - hc} height={hc} className="hc-svg-b" />
              <rect x={i * w + w * 0.12} width={w * 0.76} y={40 - hc - hi} height={hi} className="hc-svg-c" />
            </g>
          );
        })}
      </svg>
      <div className="hc-amort-axis">
        <span>Año 1</span>
        <span>Año {Math.round(anios.length / 2)}</span>
        <span>Año {anios.length}</span>
      </div>
      <p className="hc-muted hc-small">
        Pendiente a mitad de plazo: {eur(anios[Math.floor(anios.length / 2) - 1]?.pendiente ?? 0)}.
      </p>
    </figure>
  );
}
