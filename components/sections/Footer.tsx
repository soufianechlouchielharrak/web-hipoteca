import CookieSettings from "@/components/CookieSettings";
export default function Footer() {
  return <footer className="site-footer">
    <a href="/" aria-label="TuHipotecaFácil.es, inicio"><img src="/brand/logo-web.png" alt="TuHipotecaFácil.es" className="brand-logo-footer" width="1000" height="176" loading="lazy" /></a>
    <div className="site-footer-links">
      <div><h2>Tu compra</h2><a href="/#calculadora">Calculadora</a><a href="/como-funciona">Cómo funciona</a><a href="/guias">Guías de hipotecas</a><a href="/glosario">Glosario hipotecario</a><a href="/herramientas">Herramientas gratuitas</a><a href="/simulacion-gratuita">Simulación gratuita con broker</a></div>
      <div><h2>El proyecto</h2><a href="/metodologia">Metodología y fuentes</a><a href="/sobre-nosotros">Sobre nosotros</a><a href="/contacto">Contacto</a></div>
      <div><h2>Información</h2><a href="/aviso-legal">Aviso legal</a><a href="/privacidad">Privacidad</a><a href="/cookies">Cookies</a><CookieSettings /></div>
    </div>
    <p>© 2026 TuHipotecaFácil.es. Simulaciones orientativas, no ofertas de financiación.</p>
  </footer>;
}
