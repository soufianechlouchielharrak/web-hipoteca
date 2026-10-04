export default function Cta() {
  return (
    <div id="metodologia" className="cta-section">
      <div className="container">
        <div className="cta-content-wrap">
          <div className="heading-wrap">
            <h2 className="h2-heading primary-green">
              {"Para quienes "}
              <span className="text-span-11">
                sueñan con su casa
              </span>
              {" y quieren empezar bien."}
            </h2>
          </div>
          <div stagger-wrapper="">
            <p text-split="" scrub-each-word="" className="text-size-large split-word">
              Comprar una casa empieza mucho antes de visitar el primer piso. Empieza por saber cuánto puedes aportar, qué cuota encaja contigo y qué gastos debes prever.
              <br />
              ‍
              <br />
              {"En TuHipotecaFácil.es reunimos tus números en una simulación que puedes entender. El cálculo financiero estima tu presupuesto y la inteligencia artificial te ayuda a interpretar el resultado. Cambia los datos, explora alternativas y toma el siguiente paso con más claridad."}
              <br />
              ‍
              <br />
              <strong className="bold-text">
                Tu próxima casa empieza por conocer tus posibilidades.
              </strong>
            </p>
          </div>
          <a href="#calculadora" className="button primary-green w-button">
            Calcular mi hipoteca
          </a>
        </div>
      </div>
    </div>
  );
}
