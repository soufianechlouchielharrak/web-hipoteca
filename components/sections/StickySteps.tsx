export default function StickySteps() {
  return (
    <section className="tabs-section">
      <div className="container">
        <div className="fade-up-animation-box-02">
          <div className="w-layout-grid heading-grid">
            <div className="text-box _70-mobile-landscape">
              <h2 className="h2-heading primary-green">
                Tu casa, paso a paso
              </h2>
            </div>
          </div>
        </div>
        <div id="steps-start" data-w-id="22c2ada1-f83d-6c26-2c17-7b3ca24bc601" className="sticky-wrapper">
          <div className="sticky-triggers">
            <div id="steps1" data-w-id="22c2ada1-f83d-6c26-2c17-7b3ca24bc603" className="sticky-trigger _20" />
            <div id="steps2" data-w-id="22c2ada1-f83d-6c26-2c17-7b3ca24bc604" className="sticky-trigger _40" />
            <div id="steps3" data-w-id="22c2ada1-f83d-6c26-2c17-7b3ca24bc605" className="sticky-trigger _60" />
          </div>
          <div className="sticky-container">
            <div className="sticky-center">
              <div className="tabs-sticky-grid">
                <div className="sticky-img_wrapper">
                  <div className="phone-mock_wrapper">
                    <div className="phone-mock">
                      <div className="phone-screen_wrapper">
                        <div className="phone-screen">
                          <img src="/brand/presupuesto.svg" alt="Tu presupuesto de compra" style={{ opacity: "1" }} loading="eager" className="phone-screen_img first" />
                          <img src="/brand/gastos.svg" alt="Más allá de la entrada" style={{ opacity: "0" }} loading="eager" className="phone-screen_img second" />
                          <img src="/brand/escenarios.svg" alt="Explora tus posibilidades" style={{ opacity: "0" }} loading="eager" className="phone-screen_img third" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="position-relative is-tabs">
                  <a href="#" className="sticky-text_wrapper steps first w-inline-block">
                    <div>
                      <h3 className="h3 tab-heading">
                        Calcula
                      </h3>
                      <div className="overflow-hidden">
                        <div style={{ height: "0px" }} className="stick-text_detail steps1">
                          <h3 className="paragraph tab-title">
                            Empieza por tu situación
                          </h3>
                          <p className="paragraph-l cc-sm-small mb-0">
                            Introduce ingresos, ahorros y deudas. Cuéntaselo a la IA o rellena
                            <br />
                            los campos a tu ritmo, sin registro.
                          </p>
                        </div>
                      </div>
                    </div>
                  </a>
                  <a href="#" className="sticky-text_wrapper steps second w-inline-block">
                    <div>
                      <h2 className="h3 tab-heading">
                        Entiende
                      </h2>
                      <div className="overflow-hidden">
                        <div style={{ height: "0px" }} className="stick-text_detail steps2">
                          <h3 className="paragraph tab-title">
                            Mira más allá de la cuota
                          </h3>
                          <p className="paragraph-l cc-sm-small mb-0">
                            Revisa el precio estimado, los gastos y el esfuerzo mensual. Pregunta al asistente qué significa cada resultado.
                          </p>
                        </div>
                      </div>
                    </div>
                  </a>
                  <a href="#" className="sticky-text_wrapper steps third w-inline-block">
                    <div>
                      <h2 className="h3 tab-heading">
                        Decide
                      </h2>
                      <div className="overflow-hidden">
                        <div style={{ height: "0px" }} className="stick-text_detail steps3">
                          <h3 className="paragraph tab-title">
                            Explora tu próximo paso
                          </h3>
                          <p className="paragraph-l cc-sm-small mb-0">
                            Compara escenarios y zonas para orientar tu búsqueda. La simulación te ayuda a prepararte; el banco evaluará tu solicitud.
                          </p>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
