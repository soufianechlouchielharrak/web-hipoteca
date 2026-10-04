"use client";
import { useState } from "react";

// Espacio flotante de la referencia, con contenido del proyecto.
export default function VideoFloat() {
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  return (
    <div className="video-float">
      <button type="button" className="brand-float-close" aria-label="Cerrar acceso a la calculadora" onClick={() => setClosed(true)}>×</button>
      <a href="#calculadora" aria-label="Abrir la calculadora hipotecaria">
        <img src="/brand/ia.svg" alt="Calcula, entiende y explora tu hipoteca" />
        <div className="div-block-7">
          <div className="text-block-2">Empieza por tus números</div>
          <div className="text-block-3">TuHipotecaFácil.es</div>
        </div>
      </a>
    </div>
  );
}
