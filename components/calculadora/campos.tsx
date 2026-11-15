"use client";
import { type CSSProperties, type ReactNode, useState } from "react";
import { num } from "@/lib/hipoteca/calculo";

export function Campo({
  id, etiqueta, children, ayuda, resaltado, extra, className = "",
}: {
  id?: string;
  etiqueta: ReactNode;
  children: ReactNode;
  ayuda?: ReactNode;
  resaltado?: boolean;
  extra?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`hc-field${resaltado ? " hc-flash" : ""} ${className}`}>
      <div className="hc-label-row">
        {id ? <label className="hc-label" htmlFor={id}>{etiqueta}</label> : <span className="hc-label">{etiqueta}</span>}
        {extra}
      </div>
      {children}
      {ayuda && <p className="hc-help">{ayuda}</p>}
    </div>
  );
}

/**
 * Número con formato español (80.000 · 2,5). Mientras se edita guarda el texto tal cual para
 * poder escribir comas y ceros; al salir muestra el valor formateado.
 */
export function Numero({
  id, valor, alCambiar, sufijo, decimales = 0, describedBy,
}: {
  id: string;
  valor: number;
  alCambiar: (v: number) => void;
  sufijo?: string;
  decimales?: number;
  describedBy?: string;
}) {
  const [texto, setTexto] = useState<string | null>(null);
  const mostrar = (v: number) => (decimales ? num(v, decimales).replace(/,?0+$/, "") : num(v));
  return (
    <div className="hc-input">
      <input
        id={id}
        inputMode={decimales ? "decimal" : "numeric"}
        autoComplete="off"
        aria-describedby={describedBy}
        value={texto ?? mostrar(valor)}
        onFocus={(e) => {
          // Selecciona sin reescribir el valor: un pegado inmediato no debe concatenarse
          // con el importe anterior por una actualización pendiente del foco.
          e.currentTarget.select();
        }}
        onBlur={() => setTexto(null)}
        onChange={(e) => {
          const t = e.target.value.replace(decimales ? /[^\d,.]/g : /\D/g, "");
          setTexto(t);
          const n = decimales ? parseFloat(t.replace(/\./g, ",").replace(",", ".")) : parseInt(t, 10);
          if (Number.isFinite(n)) alCambiar(n);
        }}
      />
      {sufijo && <span className="hc-suffix" aria-hidden>{sufijo}</span>}
    </div>
  );
}

export function Deslizador({
  id, valor, min, max, paso, alCambiar, etiqueta, marca,
}: {
  id?: string;
  valor: number;
  min: number;
  max: number;
  paso: number;
  alCambiar: (v: number) => void;
  etiqueta: string;
  /** Posición marcada en la pista (por ejemplo, el precio máximo). */
  marca?: number;
}) {
  const p = ((Math.min(max, Math.max(min, valor)) - min) / (max - min)) * 100;
  const m = marca === undefined ? null : ((Math.min(max, Math.max(min, marca)) - min) / (max - min)) * 100;
  return (
    <div className="hc-range-wrap" style={{ "--p": `${p}%`, ...(m === null ? {} : { "--m": m / 100 }) } as CSSProperties}>
      {m !== null && <span className="hc-range-mark" aria-hidden />}
      <input
        id={id}
        className="hc-range"
        type="range"
        min={min}
        max={max}
        step={paso}
        value={Math.min(max, Math.max(min, valor))}
        aria-label={etiqueta}
        onChange={(e) => alCambiar(Number(e.target.value))}
      />
    </div>
  );
}

export function Segmentado<T extends string>({
  etiqueta, valor, opciones, alCambiar,
}: {
  etiqueta: string;
  valor: T;
  opciones: { valor: T; texto: string }[];
  alCambiar: (v: T) => void;
}) {
  return (
    <div className="hc-seg" role="radiogroup" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button
          key={o.valor}
          type="button"
          role="radio"
          aria-checked={o.valor === valor}
          className={o.valor === valor ? "is-on" : ""}
          onClick={() => alCambiar(o.valor)}
        >
          {o.texto}
        </button>
      ))}
    </div>
  );
}

export function Selector<T extends string>({
  id, valor, opciones, alCambiar,
}: {
  id: string;
  valor: T;
  opciones: { valor: T; texto: string }[];
  alCambiar: (v: T) => void;
}) {
  return (
    <div className="hc-select">
      <select id={id} value={valor} onChange={(e) => alCambiar(e.target.value as T)}>
        {opciones.map((o) => (
          <option key={o.valor} value={o.valor}>{o.texto}</option>
        ))}
      </select>
    </div>
  );
}
