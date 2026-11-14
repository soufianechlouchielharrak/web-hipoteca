import { CONTACTO } from "@/lib/contacto";

// La mano con el móvil y sus notificaciones se han sustituido por el portátil (Portatil.tsx).
export default function Hero() {
  return (
    <div id="Hero-Section" data-w-id="97d7062e-5684-fc49-249b-e7275268a387" className="hero-17-section">
      <div className="home-container hero-container">
        <div className="container no-padding">
          <div className="flex-align-center">
            <a href="#calculadora" className="subhead w-inline-block">
              <div className="text-block-9">
                Tu próxima casa empieza aquí
              </div>
              <div className="button-flex">
                <img src="/assets/675121d0e8a345677c7e843c_Vector-20.svg" loading="lazy" alt="" className="button-arrow" />
              </div>
            </a>
          </div>
          <div className="spacer-20" />
          <h1 className="h1-heading">
            {"Tu hipoteca, "}
            <span className="text-span-13">
              fácil
            </span>
            {" desde el primer paso."}
          </h1>
          <div data-w-id="97d7062e-5684-fc49-249b-e7275268a394" style={{ opacity: "0" }} className="tab-img-wrapper hero-logo">
            <div className="text-box _33rem auto">
              <p className="paragraph no-margin gray h3-title">
                Descubre qué casa te puedes permitir, cuánto pagarías al mes
                <br />
                {" y cómo llegar con ayuda de la inteligencia artificial."}
                <br />
              </p>
            </div>
            <div data-w-id="97d7062e-5684-fc49-249b-e7275268a399" className="div-block-3">
              <div className="element-hide _1">
                <div data-w-id="97d7062e-5684-fc49-249b-e7275268a39b" style={{ opacity: "0" }} className="h1-head _1">
                  Hipoteca
                </div>
              </div>
              <div className="element-hide _2">
                <div data-w-id="97d7062e-5684-fc49-249b-e7275268a39e" style={{ opacity: "0" }} className="h1-head _2">
                  sin complicaciones
                </div>
              </div>
            </div>
            <div className="div-block">
              <div className="text-box hero-sub-paragraph">
                <p className="sub-paragraph">
                  {"Tu "}
                  <span className="orange-2">
                    presupuesto
                  </span>
                  {", "}
                  <span className="blue-2">
                    {"cuota "}
                  </span>
                  {"y "}
                  <span className="green-2">
                    gastos
                  </span>
                  {" en un solo lugar"}
                </p>
              </div>
            </div>
            <div data-w-id="722edef2-7a4a-df11-e6d9-b9a1d72580a5" className="button-wrap is-qr">
              <a href="#calculadora" className="primary-btn is-hero w-inline-block">
                <div className="tab-img-wrapper download-icon" />
                <div className="text-block-5">
                  Calcular mi hipoteca
                </div>
              </a>
              <a href="/herramientas/cuadro-amortizacion-hipoteca" className="hc-cuota-cta">Calcular solo la cuota: importe, interés y plazo →</a>
              {CONTACTO.nombre && CONTACTO.foto ? (
                <a href="/simulacion-gratuita" className="hc-hero-broker">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={CONTACTO.foto} alt="" width={40} height={40} />
                  <span>
                    <b>{CONTACTO.nombre} · {CONTACTO.titulo || "broker hipotecaria"}</b>
                    <small>Pídele una simulación gratis →</small>
                  </span>
                </a>
              ) : (
                <a href="/simulacion-gratuita" className="hc-alt-cta">Que un broker me haga una simulación gratis →</a>
              )}
              <div style={{ WebkitTransform: "translate3d(50%, 130%, 0) scale3d(0, 0, 1) rotateX(0) rotateY(0) rotateZ(45deg) skew(0, 0)", MozTransform: "translate3d(50%, 130%, 0) scale3d(0, 0, 1) rotateX(0) rotateY(0) rotateZ(45deg) skew(0, 0)", msTransform: "translate3d(50%, 130%, 0) scale3d(0, 0, 1) rotateX(0) rotateY(0) rotateZ(45deg) skew(0, 0)", transform: "translate3d(50%, 130%, 0) scale3d(0, 0, 1) rotateX(0) rotateY(0) rotateZ(45deg) skew(0, 0)" }} className="qr-div-overflow is-hero-button">
                <div className="qr-wp">
                  <span className="brand-cta-note">Sin registro. Directamente en tu navegador.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-content" />
      </div>
    </div>
  );
}
