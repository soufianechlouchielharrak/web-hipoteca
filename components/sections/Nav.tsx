"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const calculator = pathname === "/" ? "#calculadora" : "/#calculadora";
  return <header className="site-header">
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <nav className="site-nav" aria-label="Navegación principal" onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
      <div className="site-nav-left"><a href="/como-funciona">Cómo funciona</a><a href="/guias">Guías</a><a href="/herramientas">Herramientas</a></div>
      <a href="/" className="site-logo" aria-label="TuHipotecaFácil.es, inicio"><img src="/brand/logo-web.png" width="1000" height="176" alt="TuHipotecaFácil.es" className="brand-logo" /></a>
      <div className="site-nav-right"><a className="site-method" href="/metodologia">Metodología</a><a className="site-calculate" href={calculator} onClick={() => setOpen(false)}>Calcular <span>gratis</span></a></div>
      <button type="button" className="site-menu-button" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="site-mobile-menu" onClick={() => setOpen(!open)}>{open ? "×" : <span aria-hidden>☰</span>}</button>
      <div id="site-mobile-menu" className="site-mobile-menu" hidden={!open} onClick={() => setOpen(false)}>
        <a href="/como-funciona">Cómo funciona</a><a href="/guias">Guías para comprar</a><a href="/herramientas">Herramientas gratuitas</a><a href="/metodologia">Metodología y fuentes</a><a href="/sobre-nosotros">Sobre el proyecto</a><a href="/contacto">Contacto</a>
      </div>
    </nav>
  </header>;
}
