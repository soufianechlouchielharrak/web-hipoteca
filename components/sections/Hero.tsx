import { CONTACTO } from "@/lib/contacto";

export default function Hero() {
  return <section id="Hero-Section" className="home-hero-direct" aria-labelledby="home-title">
    <p className="home-hero-kicker">Tu próxima casa empieza por tus números</p>
    <h1 id="home-title">Tu hipoteca, <span>fácil</span> desde el primer paso.</h1>
    <p className="home-hero-intro">Descubre qué casa te puedes permitir, cuánto pagarías al mes y qué ahorro necesitas para comprar.</p>
    <div className="home-hero-actions">
      <a href="#calculadora" className="home-hero-primary">Calcular mi presupuesto <span aria-hidden="true">↗</span></a>
      <a href="/herramientas/cuadro-amortizacion-hipoteca" className="home-hero-secondary">Calcular solo la cuota →</a>
    </div>
    <ul className="home-hero-benefits" aria-label="Cómo funciona"><li>Sin registro</li><li>Resultados al momento</li><li>Sin conectar tu banco</li></ul>
    {CONTACTO.nombre && CONTACTO.foto && <a href="/simulacion-gratuita" className="home-hero-contact">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={CONTACTO.foto} alt="" width={40} height={40} />
      <span>¿Prefieres que te acompañemos?<b>Pide una simulación gratuita con {CONTACTO.nombre.split(" ")[0]} →</b></span>
    </a>}
  </section>;
}
