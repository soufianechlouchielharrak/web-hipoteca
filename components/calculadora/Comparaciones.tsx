"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { eur, pct, resumen } from "@/lib/hipoteca/calculo";
import { EURIBOR } from "@/lib/hipoteca/datos";
import { REVISION_FISCAL } from "@/lib/hipoteca/fiscalidad";
import { CLAVE_BORRADOR, type Borrador, type Comparacion, type Simulacion, datosDeCompra, leerBorrador } from "@/lib/hipoteca/comparaciones";

const fecha = (d: Date) => d.toLocaleDateString("es-ES", { timeZone: "Europe/Madrid" });
const estados = { solida: "Esfuerzo moderado", ajustada: "Esfuerzo ajustado", dificil: "Difícil con estos datos", inviable: "Fuera de los criterios simulados" };
const tipo = (s: Simulacion) => s.datos.tipo === "fija" ? `Fija, TIN ${pct(s.datos.tinFijo)}` : s.datos.tipo === "variable" ? `Variable, euríbor supuesto ${pct(EURIBOR)} + ${pct(s.datos.diferencial)}` : `Mixta, ${pct(s.datos.tinMixto)} durante ${s.datos.aniosFijos} años; después euríbor supuesto ${pct(EURIBOR)} + ${pct(s.datos.diferencialMixta)}`;

export function Comparaciones({ actual, comparaciones, alComparar, alRecuperar }: {
  actual: Simulacion; comparaciones: Comparacion[];
  alComparar: (c: Comparacion[]) => void; alRecuperar: (s: Simulacion, c?: Comparacion[]) => void;
}) {
  const [guardado, setGuardado] = useState<Borrador | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [montado, setMontado] = useState(false);
  useEffect(() => {
    setMontado(true);
    try {
      const texto = localStorage.getItem(CLAVE_BORRADOR);
      if (texto) {
        const data = leerBorrador(texto);
        if (data) setGuardado(data);
        else setMensaje("El guardado anterior no se puede recuperar. Puedes borrarlo o guardar una simulación nueva.");
      }
    } catch { setMensaje("Este navegador no permite recuperar un guardado. Puedes comparar e imprimir durante esta visita."); }
  }, []);

  const anadir = () => {
    if (comparaciones.length >= 3) return;
    alComparar([...comparaciones, { ...actual, datos: { ...actual.datos }, id: crypto.randomUUID(), nombre: `Escenario ${comparaciones.length + 1}` }]);
    setMensaje("Escenario añadido. Cambia los datos y añade otro para compararlos.");
  };
  const guardar = () => {
    const data: Borrador = { version: 1, actual, comparaciones };
    try {
      localStorage.setItem(CLAVE_BORRADOR, JSON.stringify(data)); setGuardado(data);
      setMensaje("Guardado en este navegador. Pulsa Guardar de nuevo si haces cambios. No incluye datos del formulario de contacto.");
    } catch { setMensaje("No se ha podido guardar en este navegador. Puedes imprimir o guardar como PDF desde el diálogo de impresión."); }
  };
  const borrar = () => {
    try { localStorage.removeItem(CLAVE_BORRADOR); setGuardado(null); setMensaje("Guardado eliminado de este navegador. Las comparaciones de esta visita siguen disponibles."); }
    catch { setMensaje("No se ha podido borrar el guardado. Puedes eliminar los datos del sitio desde tu navegador."); }
  };

  return <section className="hc-card hc-comparaciones" id="hc-comparaciones" aria-labelledby="hc-comparaciones-titulo">
    <h3 className="hc-h3" id="hc-comparaciones-titulo">Compara y guarda tu presupuesto</h3>
    <p className="hc-help">Añade hasta tres escenarios. Cada uno conserva su precio, ahorro, reserva, ingresos y condiciones. Los resultados se recalculan con las referencias de la web.</p>
    <div className="hc-acciones">
      <button type="button" onClick={anadir} disabled={comparaciones.length >= 3}>Añadir escenario actual ({comparaciones.length}/3)</button>
      <button type="button" onClick={guardar}>Guardar en este dispositivo</button>
      <button type="button" onClick={() => window.print()}>Imprimir / guardar PDF</button>
    </div>
    <p className="hc-help">El guardado es opcional y contiene datos económicos. Úsalo en un dispositivo de confianza. No se envía al guardar; el asesor IA y el formulario tienen sus propios envíos. <a href="/privacidad">Privacidad</a>.</p>
    {(guardado || mensaje.includes("guardado anterior")) && <div className="hc-acciones hc-acciones-secundarias">
      {guardado && <button type="button" onClick={() => { alRecuperar(guardado.actual, guardado.comparaciones); setMensaje("Guardado recuperado y recalculado. Revisa las hipótesis y los datos antes de usarlo."); }}>Recuperar guardado</button>}
      <button type="button" onClick={borrar}>Borrar guardado</button>
    </div>}
    <p className="hc-help hc-estado" role="status">{mensaje}</p>
    {comparaciones.length > 0 && <>
      <div className="hc-tabla-scroll" tabIndex={0} role="region" aria-label="Comparación de escenarios; desplaza para ver todas las columnas">
        <table className="hc-table hc-comparar-tabla">
          <caption>Tus escenarios · desliza la tabla en pantallas pequeñas</caption>
          <thead><tr><th scope="col">Dato</th>{comparaciones.map(c => <th scope="col" key={c.id}>
            <input id={`nombre-${c.id}`} aria-label={`Nombre de ${c.nombre || "escenario"}`} value={c.nombre} maxLength={40} onChange={e => alComparar(comparaciones.map(x => x.id === c.id ? { ...x, nombre: e.target.value } : x))} onBlur={() => { if (!c.nombre.trim()) alComparar(comparaciones.map(x => x.id === c.id ? { ...x, nombre: "Escenario" } : x)); }} />
          </th>)}</tr></thead>
          <tbody>{filasComparacion(comparaciones).map(([label, valores]) => <tr key={label}><th scope="row">{label}</th>{valores.map((value, i) => <td key={comparaciones[i].id}>{value}</td>)}</tr>)}
            <tr><th scope="row">Acciones</th>{comparaciones.map(c => <td key={c.id}><button className="hc-link" type="button" onClick={() => { alRecuperar(c); setMensaje(`${c.nombre || "Escenario"} aplicado a la calculadora.`); }}>Aplicar {c.nombre || "escenario"}</button><button className="hc-link" type="button" onClick={() => alComparar(comparaciones.filter(x => x.id !== c.id))}>Quitar {c.nombre || "escenario"}</button></td>)}</tr>
          </tbody>
        </table>
      </div>
      <p className="hc-help">Una cuota menor puede deberse a más plazo o más entrada. Compara también el capital, los intereses y la reserva. Los tipos variables y mixtos suponen un euríbor constante.</p>
    </>}
    {montado && createPortal(<Informe actual={actual} comparaciones={comparaciones} />, document.body)}
  </section>;
}

function filasComparacion(items: Comparacion[]): [string, string[]][] {
  const resultados = items.map(c => resumen(datosDeCompra(c), c.precioObjetivo));
  return [
    ["Provincia / uso", items.map(c => `${c.datos.provincia} · ${c.datos.uso === "habitual" ? "habitual" : "segunda vivienda"} · ${c.datos.vivienda === "nueva" ? "obra nueva" : "usada"}`)],
    ["Ahorros totales", items.map(c => eur(c.datos.ahorros))],
    ["Reserva apartada", items.map(c => eur(c.reserva))],
    ["Disponible para comprar", items.map(c => eur(datosDeCompra(c).ahorros))],
    ["Ingresos / otras cuotas al mes", items.map(c => `${eur(c.datos.ingresos)} / ${eur(c.datos.deudas)}`)],
    ["Precio máximo simulado", resultados.map(r => eur(r.max.precio))],
    ["Precio evaluado", resultados.map(r => eur(r.des.precio))],
    ["Préstamo necesario", resultados.map(r => eur(r.des.prestamo))],
    ["Impuestos y gastos", resultados.map(r => eur(r.des.impuesto + r.des.gastos))],
    ["Tipo / plazo efectivo", items.map((c, i) => `${tipo(c)} · ${resultados[i].des.plazo > 0 ? resultados[i].des.plazo : 0} años`)],
    ["Cuota inicial / mayor cuota simulada", resultados.map(r => r.des.tramos.length ? `${eur(r.des.cuota, 2)} / ${eur(r.des.cuotaMax, 2)}` : "Sin plazo viable")],
    ["Esfuerzo con otras cuotas", resultados.map(r => Number.isFinite(r.des.esfuerzo) ? pct(r.des.esfuerzo * 100, 1) : "Sin ingresos")],
    ["Intereses del préstamo", resultados.map(r => r.des.tramos.length ? eur(r.des.intereses) : "Sin plazo viable")],
    ["Ahorro adicional que falta", resultados.map(r => eur(r.des.faltaAhorro))],
    ["Resultado orientativo", resultados.map(r => estados[r.des.veredicto])],
  ];
}

function Informe({ actual, comparaciones }: { actual: Simulacion; comparaciones: Comparacion[] }) {
  const r = resumen(datosDeCompra(actual), actual.precioObjetivo);
  return <article id="hc-informe">
    <h1>Tu presupuesto de compra</h1><p>TuHipotecaFácil.es · Generado el {fecha(new Date())}</p>
    <p>Estimación educativa. No es una oferta ni una aprobación bancaria.</p>
    <h2>Simulación actual</h2>
    <table><tbody>{filasComparacion([{ ...actual, id: "actual", nombre: "Actual" }]).map(([label, values]) => <tr key={label}><th>{label}</th><td>{values[0]}</td></tr>)}</tbody></table>
    <p>{r.des.motivo}</p><p>Perfil usado: {actual.datos.contrato}; edad de referencia: {actual.datos.edad} años. La entidad estudia todas las edades e ingresos de los titulares; el modelo usa una sola edad.</p>
    {comparaciones.length > 0 && <><h2 className="hc-informe-comparacion">Escenarios guardados para comparar</h2><table><thead><tr><th>Dato</th>{comparaciones.map(c => <th key={c.id}>{c.nombre || "Escenario"}</th>)}</tr></thead><tbody>{filasComparacion(comparaciones).map(([label, values]) => <tr key={label}><th>{label}</th>{values.map((value, i) => <td key={comparaciones[i].id}>{value}</td>)}</tr>)}</tbody></table></>}
    <h2>Supuestos y límites</h2>
    <p>La reserva se excluye del dinero destinado a la compra. El presupuesto usa la tarifa fiscal estándar sobre el precio, sin beneficios personales ni base fiscal superior. Gastos de compra y tasación estimados. Referencias fiscales revisadas el {fecha(new Date(`${REVISION_FISCAL}T12:00:00Z`))}.</p>
    <p>El tipo de interés y los precios por m² son hipótesis, no ofertas actuales. En variable y mixta se mantiene el euríbor supuesto. No se incluyen todos los productos vinculados, reformas, mudanza o gastos de mantenimiento. Las cifras pueden cambiar al revisar documentos, tasación y oferta real.</p>
    <p>Fuentes y método: https://tuhipotecafacil.es/metodologia · Impuestos: https://tuhipotecafacil.es/herramientas/impuestos-compra-vivienda</p>
  </article>;
}
