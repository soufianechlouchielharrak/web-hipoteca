import type { ReactNode } from "react";
import { amortizacionAnticipada, compararTipos, compraVsAlquiler, cuadro, cuotaMensual, impuestosCompra, sumaIntereses } from "@/lib/herramientas";
import { eur, pct } from "@/lib/hipoteca/calculo";
import { CCAA, EURIBOR, TIPOS, type Ccaa } from "@/lib/hipoteca/datos";
import { FISCALIDAD } from "@/lib/hipoteca/fiscalidad";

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
        <p>Esta tabla resume las tarifas del escenario estándar y el ITP estimado en una vivienda de segunda mano de {eur(200000)}, con base igual al precio. Consulta las fuentes y límites en la calculadora de impuestos.</p>
        <Tabla titulo="ITP general de segunda mano, AJD e IVA de obra nueva" cabeceras={["Comunidad", "ITP general", "AJD", "IVA o equivalente", "ITP sobre 200.000 €"]}
          filas={ids.map((c) => [CCAA[c].nombre, FISCALIDAD[c].itp, FISCALIDAD[c].ajd, pct(CCAA[c].ivaNueva), eur(impuestosCompra({ precio: 200000, ccaa: c, vivienda: "usada" }).impuesto)])}
          nota="Incluye las tarifas generales por tramos y los cambios de tipo por valor. No concede beneficios personales ni incluye supuestos especiales o todos los redondeos oficiales. Confirma base, tarifa y requisitos en la administración competente." /></>;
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
      const f = (p: number, c: Ccaa) => impuestosCompra({ precio: p, ccaa: c, vivienda: "usada" }).total;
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
    case "hipoteca-80-90-100-financiacion": {
      const precio = 200000;
      const gastos = impuestosCompra({ precio, ccaa: "madrid", vivienda: "usada" }).total;
      const niveles = [70, 80, 90, 95, 100];
      return <><h2>Qué cambia con cada porcentaje de financiación</h2>
        <p>Vivienda de segunda mano de {eur(precio)} en {CCAA.madrid.nombre}, con un tipo del 3 % y 25 años de plazo en todos los casos:</p>
        <Tabla titulo="Entrada, cuota e ingresos necesarios según el porcentaje financiado" cabeceras={["Financiación", "Entrada", "Préstamo", "Cuota mensual", "Intereses totales", "Ingresos netos mínimos (cuota al 35 %)", "Ahorro necesario con gastos"]}
          filas={niveles.map((n) => { const p = (precio * n) / 100; const c = cuotaMensual(p, 3, 300); return [`${n} %`, eur(precio - p), eur(p), eur(c, 2), eur(sumaIntereses(cuadro(p, 3, 300))), eur(c / 0.35), eur(precio - p + gastos)]; })}
          nota={`El ahorro necesario suma la entrada y unos gastos de compra estimados de ${eur(gastos)} (ITP del ${pct(CCAA.madrid.itp)} más notaría, registro, gestoría y tasación). Son valores de referencia: calcula los tuyos en la calculadora de impuestos y gastos. Que un banco financie un porcentaje concreto depende de su valoración de tu caso y de la tasación.`} /></>;
    }
    case "comprar-o-alquilar-con-numeros": {
      const base = { precio: 200000, entradaPct: 20, tin: 3, anosHipoteca: 25, ccaa: "madrid" as Ccaa, alquilerMensual: 850, subidaAlquiler: 2, gastosPropietario: 1, rentabilidadAhorro: 2, gastosVenta: 3 };
      const variaciones = [-1, 0, 2];
      const horizontes = [5, 10, 15];
      const filas = horizontes.map((h) => {
        const r = variaciones.map((v) => compraVsAlquiler({ ...base, variacionPrecio: v, horizonteAnos: h }));
        const alquilar = r[0].costeAlquilar;
        const min = Math.min(alquilar, ...r.map((x) => x.costeComprar));
        const celda = (v: number) => (Math.abs(v - min) < 0.5 ? <b>{eur(v)}</b> : eur(v));
        return [`${h} años`, celda(alquilar), ...r.map((x) => celda(x.costeComprar))];
      });
      return <><h2>Coste neto de comprar frente a alquilar</h2>
        <p>Dinero que cuesta cada opción a lo largo del periodo, descontando lo que recuperas al vender (en negrita, la opción más barata en cada fila). Comprar se muestra con tres evoluciones posibles del precio de la vivienda:</p>
        <Tabla titulo="Coste neto acumulado según los años que te quedas y la evolución del precio" cabeceras={["Años", "Alquilar", "Comprar si el precio baja un 1 % al año", "Comprar si el precio se mantiene", "Comprar si el precio sube un 2 % al año"]} filas={filas}
          nota="Hipótesis: vivienda de 200.000 € de segunda mano en Madrid, entrada del 20 %, hipoteca al 3 % a 25 años, alquiler de 850 € al mes con subida anual del 2 %, gastos de propietario del 1 % anual, rentabilidad neta del 2 % sobre el dinero no invertido en la vivienda y gastos de venta del 3 %. Sin ayudas ni deducciones fiscales. Es un ejemplo para entender el método, no una previsión." /></>;
    }
    default:
      return null;
  }
}
