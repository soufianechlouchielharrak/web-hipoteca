import type { ReactNode } from "react";
import { amortizacionAnticipada, compararTipos, cuotaMensual, impuestosCompra } from "@/lib/herramientas";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { CCAA, EURIBOR, TIPOS, type Ccaa } from "@/lib/hipoteca/datos";

const Tabla = ({ titulo, cabeceras, filas, nota }: { titulo: string; cabeceras: string[]; filas: ReactNode[][]; nota: string }) =>
  <div className="editorial-extra">
    <div className="tool-table-wrap"><table className="tool-table"><caption>{titulo}</caption>
      <thead><tr>{cabeceras.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{filas.map((f, i) => <tr key={i}>{f.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
    <p className="tool-note">{nota}</p>
  </div>;

/** Tablas con datos calculados por el mismo motor que las herramientas; solo algunas guías las llevan. */
export default function GuiaExtra({ slug }: { slug: string }) {
  switch (slug) {
    case "impuestos-compra-vivienda-itp-iva-ajd": {
      const ids = Object.keys(CCAA) as Ccaa[];
      return <><h2>Tipos de referencia por comunidad autónoma</h2>
        <p>Esta tabla resume los tipos generales que usa la calculadora, y lo que supondría el ITP en una vivienda de segunda mano de {eur(200000)}. Son referencias, no tarifas oficiales: revisa el tipo vigente en tu comunidad.</p>
        <Tabla titulo="ITP de segunda mano, tipo reducido para jóvenes, AJD e IVA de obra nueva" cabeceras={["Comunidad", "ITP", "ITP joven", "AJD", "IVA o equivalente", "ITP sobre 200.000 €"]}
          filas={ids.map((c) => [CCAA[c].nombre, pct(CCAA[c].itp), pct(CCAA[c].itpJoven), pct(CCAA[c].ajd), pct(CCAA[c].ivaNueva), eur(impuestosCompra({ precio: 200000, ccaa: c, vivienda: "usada", joven: false }).impuesto)])}
          nota="El tipo para jóvenes exige requisitos de edad, vivienda habitual, ingresos y precio máximo que fija cada comunidad. No se recogen los tramos por importe ni las bonificaciones municipales." /></>;
    }
    case "que-es-el-euribor": {
      const tipos = [2, 2.5, 3, 3.5, 4, 5];
      const base = cuotaMensual(150000, 3, 300);
      return <><h2>Cómo cambia la cuota según el tipo de interés</h2>
        <p>Para un préstamo de {eur(150000)} a 25 años, esta es la cuota mensual según el tipo total (euríbor más diferencial) y su diferencia respecto a un 3 %:</p>
        <Tabla titulo="Cuota mensual de un préstamo de 150.000 € a 25 años" cabeceras={["Tipo total", "Cuota mensual", "Diferencia frente al 3 %"]}
          filas={tipos.map((t) => { const c = cuotaMensual(150000, t, 300); const d = c - base; return [pct(t), eur(c, 2), d === 0 ? "—" : `${d > 0 ? "+" : "−"}${eur(Math.abs(d), 2)}`]; })}
          nota="Cálculo con tipo constante durante todo el plazo. En una hipoteca variable, la cuota se recalcula en cada revisión con el capital pendiente de ese momento." /></>;
    }
    case "amortizar-hipoteca-cuota-o-plazo": {
      const r = amortizacionAnticipada({ capitalPendiente: 150000, tin: 3, anosRestantes: 25, importe: 10000, comision: 0 });
      const plazo = (m: number) => `${Math.floor(m / 12)} años y ${m % 12} meses`;
      return <><h2>Un ejemplo con números</h2>
        <p>Hipoteca con {eur(150000)} pendientes, 3 % de interés y 25 años por delante. Se amortizan {eur(10000)} sin comisión:</p>
        <Tabla titulo="Reducir plazo o reducir cuota al amortizar 10.000 €" cabeceras={["Opción", "Cuota mensual", "Plazo restante", "Intereses que quedan", "Ahorro de intereses"]}
          filas={[["No amortizar", eur(r.cuotaActual, 2), plazo(r.mesesActuales), eur(r.interesesActuales), "—"],
            ["Reducir el plazo", eur(r.reducirPlazo.cuota, 2), plazo(r.reducirPlazo.meses), eur(r.reducirPlazo.intereses), eur(r.reducirPlazo.ahorroBruto)],
            ["Reducir la cuota", eur(r.reducirCuota.cuota, 2), plazo(r.reducirCuota.meses), eur(r.reducirCuota.intereses), eur(r.reducirCuota.ahorroBruto)]]}
          nota="Tipo constante y sin comisión. Si tu hipoteca tiene comisión por amortizar, réstala del ahorro. Prueba tus cifras en la calculadora de amortización anticipada." /></>;
    }
    case "cuanto-ahorrar-entrada-hipoteca": {
      const precios = [120000, 160000, 200000, 250000, 300000];
      const f = (p: number, c: Ccaa) => impuestosCompra({ precio: p, ccaa: c, vivienda: "usada", joven: false }).total;
      return <><h2>Cuánto ahorro necesitas según el precio</h2>
        <p>Con una entrada del 20 %, estos son el dinero de entrada y el ahorro total necesario (entrada más impuestos y gastos de compraventa) en vivienda de segunda mano, en {CCAA.madrid.nombre} (ITP del {pct(CCAA.madrid.itp)}) y en {CCAA.cataluna.nombre} (ITP del {pct(CCAA.cataluna.itp)}):</p>
        <Tabla titulo="Ahorro necesario con entrada del 20 % en vivienda de segunda mano" cabeceras={["Precio", "Entrada (20 %)", `Total en ${CCAA.madrid.nombre}`, `Total en ${CCAA.cataluna.nombre}`]}
          filas={precios.map((p) => [eur(p), eur(p * 0.2), eur(p * 0.2 + f(p, "madrid")), eur(p * 0.2 + f(p, "cataluna"))])}
          nota="Incluye ITP general, notaría, registro, gestoría y tasación estimados. No incluye reforma, mudanza ni el fondo de emergencia que conviene mantener." /></>;
    }
    case "hipoteca-fija-variable-mixta": {
      const e = compararTipos({ capital: 180000, anos: 25, tinFijo: TIPOS.fijo, euribor: EURIBOR, diferencial: TIPOS.diferencialVariable, tinMixtaInicial: TIPOS.mixtoInicial, anosFijosMixta: TIPOS.aniosFijosMixta, diferencialMixta: TIPOS.diferencialMixta });
      return <><h2>Las tres modalidades con las mismas cifras</h2>
        <p>Un préstamo de {eur(180000)} a 25 años, con los tipos de ejemplo de la calculadora (no son ofertas reales) y el euríbor en el {EURIBOR.toString().replace(".", ",")} %:</p>
        <Tabla titulo="Comparación de hipoteca fija, variable y mixta" cabeceras={["Tipo", "Cuota inicial", "Intereses totales", "Si el euríbor sube 1 punto"]}
          filas={e.map((x) => [x.nombre, eur(x.cuotaInicial, 2), eur(x.intereses), x.stress ? `${eur(x.stress[1].cuota, 2)} desde el año ${x.anioStress}` : "No cambia"])}
          nota="El cálculo base mantiene el euríbor constante: no es una previsión. Compara tu caso en el comparador de tipos de hipoteca." /></>;
    }
    case "hipoteca-mayores-de-45-anos": {
      const plazos = [15, 20, 25, 30];
      return <><h2>Cómo cambia la cuota según el plazo</h2>
        <p>Un préstamo de {eur(150000)} al 3 %. Cuanto menos plazo te permita el banco por tu edad, mayor es la cuota:</p>
        <Tabla titulo="Cuota mensual de 150.000 € al 3 % según el plazo" cabeceras={["Plazo", "Cuota mensual", "Intereses totales"]}
          filas={plazos.map((a) => { const c = cuotaMensual(150000, 3, a * 12); return [`${a} años`, eur(c, 2), eur(c * a * 12 - 150000)]; })}
          nota="Tipo constante, sin seguros ni comisiones. Cada entidad fija su propia edad máxima al terminar de pagar." /></>;
    }
    default:
      return null;
  }
}
