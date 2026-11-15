"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  DATOS_INICIALES, type Datos, LIMITES, eur, plazoEfectivo, resumen, sanear,
} from "@/lib/hipoteca/calculo";
import { CRITERIOS, EURIBOR, PROVINCIAS } from "@/lib/hipoteca/datos";
import type { Campos } from "@/lib/hipoteca/parser";
import { Asesor, CuentaIA, useAsistente } from "./Asistente";
import { Campo, Deslizador, Numero, Segmentado, Selector } from "./campos";
import { Contacto } from "./Contacto";
import { Chispa, Flecha } from "./iconos";
import { Resultado } from "./Resultado";

const PROVS = PROVINCIAS.map((p) => ({ valor: p.nombre, texto: p.nombre }));
const CONTRATOS = [
  { valor: "indefinido", texto: "Indefinido" },
  { valor: "funcionario", texto: "Funcionario" },
  { valor: "temporal", texto: "Temporal" },
  { valor: "autonomo", texto: "Autónomo" },
] as const;

export default function Calculadora() {
  const [datos, setDatos] = useState<Datos>(DATOS_INICIALES);
  const [precioObjetivo, setPrecioObjetivo] = useState<number | null>(null);
  const [resaltados, setResaltados] = useState<ReadonlySet<string>>(new Set());
  const [analizarTras, setAnalizarTras] = useState(0);
  const [verAsesor, setVerAsesor] = useState(false);
  const flashTimer = useRef<number>(0);

  const r = useMemo(() => resumen(datos, precioObjetivo), [datos, precioObjetivo]);
  const asistente = useAsistente(datos, precioObjetivo);

  const cambiar = useCallback(<K extends keyof Datos>(k: K, v: Datos[K]) => {
    setDatos((d) => sanear({ ...d, [k]: v }));
  }, []);

  const rellenar = useCallback((c: Campos) => {
    const { precioObjetivo: precio, ...resto } = c;
    setDatos((d) => sanear({ ...d, ...resto }));
    setPrecioObjetivo(precio && precio > 0 ? precio : null);
    setResaltados(new Set(Object.keys(c)));
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setResaltados(new Set()), 2200);
    setVerAsesor(true);
    setAnalizarTras((n) => n + 1);
  }, []);

  // Tras rellenar con IA, el análisis se pide cuando los datos nuevos ya están aplicados.
  const { analizar } = asistente;
  useEffect(() => {
    if (analizarTras) analizar();
  }, [analizarTras, analizar]);

  const plazo = plazoEfectivo(datos);
  const f = (k: string) => resaltados.has(k);

  return (
    <section id="calculadora" className="hc" lang="es" aria-labelledby="hc-titulo">
    <div className="hc-wrap">
      <header className="hc-head">
        <span className="hc-eyebrow"><Chispa /> Calculadora hipotecaria con IA</span>
        <h2 className="hc-title" id="hc-titulo">
          ¿Qué casa me puedo <span className="hc-hl">permitir</span>?
        </h2>
        <p className="hc-sub">
          Seis datos para empezar. Ajusta tu perfil y consulta tu presupuesto al momento.
        </p>
      </header>

      <div className="hc-app">
        <div className="hc-col">
          <CuentaIA alRellenar={rellenar} />

          <section className="hc-card hc-form" aria-label="Tus datos">
            <div className="hc-form-head">
              <h3 className="hc-h3">Tus datos</h3>
              <span className="hc-muted">Cálculo al momento</span>
            </div>

            <div className="hc-grid-2">
              <Campo id="hc-provincia" etiqueta="¿Dónde quieres comprar?" resaltado={f("provincia")}>
                <Selector id="hc-provincia" valor={datos.provincia} opciones={PROVS} alCambiar={(v) => cambiar("provincia", v)} />
              </Campo>
              <Campo id="hc-contrato" etiqueta="Tipo de contrato" resaltado={f("contrato")}>
                <Selector id="hc-contrato" valor={datos.contrato} opciones={[...CONTRATOS]} alCambiar={(v) => cambiar("contrato", v)} />
              </Campo>
            </div>

            <div className="hc-grid-2">
            <Campo id="hc-ahorros" etiqueta="Ahorros que puedes aportar" resaltado={f("ahorros")}>
              <Numero id="hc-ahorros" valor={datos.ahorros} sufijo="€" alCambiar={(v) => cambiar("ahorros", v)} />

            </Campo>

            <Campo
              id="hc-ingresos"
              etiqueta="Ingresos netos al mes"
              ayuda="Total del hogar en 12 pagas."
              resaltado={f("ingresos")}
            >
              <Numero id="hc-ingresos" valor={datos.ingresos} sufijo="€/mes" alCambiar={(v) => cambiar("ingresos", v)} />

            </Campo>

            </div>

            <div className="hc-grid-2">
              <Campo id="hc-edad" etiqueta="Edad del titular más joven" resaltado={f("edad")}>
                <Numero id="hc-edad" valor={datos.edad} sufijo="años" alCambiar={(v) => cambiar("edad", v)} />
              </Campo>
              <Campo id="hc-deudas" etiqueta="Otros préstamos" resaltado={f("deudas")}>
                <Numero id="hc-deudas" valor={datos.deudas} sufijo="€/mes" alCambiar={(v) => cambiar("deudas", v)} />
              </Campo>
            </div>

            <details className="hc-options">
              <summary>Personalizar hipoteca <span>{datos.plazo} años · {datos.tipo} · {datos.vivienda === "usada" ? "segunda mano" : "obra nueva"}</span></summary>
              <div className="hc-options-body">
            <div className="hc-grid-2">
              <Campo etiqueta="¿Para qué es?" resaltado={f("uso")}>
                <Segmentado
                  etiqueta="Uso de la vivienda"
                  valor={datos.uso}
                  opciones={[{ valor: "habitual", texto: "Para vivir" }, { valor: "segunda", texto: "Segunda vivienda" }]}
                  alCambiar={(v) => cambiar("uso", v)}
                />
              </Campo>
              <Campo etiqueta="Vivienda" resaltado={f("vivienda")}>
                <Segmentado
                  etiqueta="Tipo de vivienda"
                  valor={datos.vivienda}
                  opciones={[{ valor: "usada", texto: "Segunda mano" }, { valor: "nueva", texto: "Obra nueva" }]}
                  alCambiar={(v) => cambiar("vivienda", v)}
                />
              </Campo>
            </div>

            <Campo
              id="hc-plazo"
              etiqueta="Plazo de la hipoteca"
              resaltado={f("plazo")}
              extra={<strong className="hc-value">{datos.plazo} años</strong>}
              ayuda={
                plazo < datos.plazo
                  ? plazo >= CRITERIOS.plazoMin
                    ? `Esta simulación limita el plazo a ${plazo} años para terminar antes de los ${CRITERIOS.edadFin}. Cada entidad aplica sus criterios.`
                    : `Con ${datos.edad} años no llegas al plazo mínimo de ${CRITERIOS.plazoMin} años.`
                  : undefined
              }
            >
              <Deslizador
                id="hc-plazo"
                etiqueta="Plazo en años"
                valor={datos.plazo}
                min={LIMITES.plazo[0]}
                max={LIMITES.plazo[1]}
                paso={1}
                alCambiar={(v) => cambiar("plazo", v)}
              />
            </Campo>

            <Campo etiqueta="Tipo de hipoteca" resaltado={f("tipo")}>
              <Segmentado
                etiqueta="Tipo de hipoteca"
                valor={datos.tipo}
                opciones={[{ valor: "fija", texto: "Fija" }, { valor: "variable", texto: "Variable" }, { valor: "mixta", texto: "Mixta" }]}
                alCambiar={(v) => cambiar("tipo", v)}
              />
            </Campo>
            <div className="hc-grid-3 hc-rates-in">
              {datos.tipo === "fija" && (
                <Campo id="hc-tin" etiqueta="Interés fijo (TIN)">
                  <Numero id="hc-tin" decimales={2} valor={datos.tinFijo} sufijo="%" alCambiar={(v) => cambiar("tinFijo", v)} />
                </Campo>
              )}
              {datos.tipo === "variable" && (
                <Campo id="hc-dif" etiqueta={`Euríbor (${EURIBOR.toString().replace(".", ",")} %) +`}>
                  <Numero id="hc-dif" decimales={2} valor={datos.diferencial} sufijo="%" alCambiar={(v) => cambiar("diferencial", v)} />
                </Campo>
              )}
              {datos.tipo === "mixta" && (
                <>
                  <Campo id="hc-tinm" etiqueta="Interés fijo inicial">
                    <Numero id="hc-tinm" decimales={2} valor={datos.tinMixto} sufijo="%" alCambiar={(v) => cambiar("tinMixto", v)} />
                  </Campo>
                  <Campo id="hc-anios" etiqueta="Años a tipo fijo">
                    <Numero id="hc-anios" valor={datos.aniosFijos} sufijo="años" alCambiar={(v) => cambiar("aniosFijos", v)} />
                  </Campo>
                  <Campo id="hc-difm" etiqueta="Después: euríbor +">
                    <Numero id="hc-difm" decimales={2} valor={datos.diferencialMixta} sufijo="%" alCambiar={(v) => cambiar("diferencialMixta", v)} />
                  </Campo>
                </>
              )}
            </div>

              </div>
            </details>

            <a className="hc-sticky" href="#hc-resultado">
              <span>
                <small>Puedes comprar hasta</small>
                <b>{eur(r.max.precio)}</b>
              </span>
              <span className="hc-sticky-cta">Ver resultado <Flecha /></span>
            </a>
            <a className="hc-broker-link" href="#hc-contacto">Que un broker me haga la simulación gratis →</a>
          </section>

          <details className="hc-advisor-disclosure hc-card" open={verAsesor} onToggle={(e) => setVerAsesor(e.currentTarget.open)}>
            <summary>Entender mi resultado con IA</summary>
            <Asesor a={asistente} escenarios={r.escenarios} />
          </details>
        </div>

        <div className="hc-col">
          <Resultado datos={datos} r={r} precioObjetivo={precioObjetivo} alCambiarPrecio={setPrecioObjetivo} />
          <aside className="hc-nudge" aria-label="Estudio gratuito con un broker">
            <p><b>¿Es viable con tu caso real?</b> Un broker lo comprueba gratis con tus datos.</p>
            <a className="hc-nudge-btn" href="#hc-contacto">Que me llame un broker</a>
          </aside>
          <Contacto datos={datos} precio={r.des.precio} />
        </div>
      </div>

      <p className="hc-legal" id="hc-legal">
        Estimación orientativa, no una oferta ni una aprobación. Los impuestos usan la tarifa estándar con base igual al precio, sin beneficios personales. Si tu valor fiscal es superior o tienes un tipo confirmado, compruébalo en la <a href="/herramientas/impuestos-compra-vivienda">herramienta de impuestos</a>. Los tipos de interés y precios por m² son hipótesis. <a href="/metodologia">Ver metodología, fuentes y límites</a>.
      </p>
    </div>
    </section>
  );
}
