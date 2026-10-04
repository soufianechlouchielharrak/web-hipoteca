export default function Search() {
  return (
    <div className="search-section">
      <div className="container vertical-padding-60 is-search">
        <div className="content">
          <div className="search-wrap">
            <h2 className="h2-heading primary-green">
              {"Cuenta "}
              <span className="primary-green">
                tu situación
              </span>
              <span className="text-span-4">
                .
              </span>
              <br />
              <span className="text-span-3">
                Aclara
              </span>
              {" "}
              <span className="text-span-2">
                tus dudas
              </span>
              <span className="text-span-5">
                .
              </span>
            </h2>
            <div className="search-form w-form">
              <form id="email-form" name="email-form" data-name="Email Form" method="get" className="search-form-flex" data-wf-page-id="671079773917e78989a3b962" data-wf-element-id="89f42894-cfb7-8505-8c82-c08af569ccc9">
                <input className="text-field-2 w-input" maxLength={256} name="field" data-name="Field" placeholder="Cuéntanos dónde quieres comprar…" aria-label="Tu situación para calcular la hipoteca" type="text" id="field" fd-code="input" required />
                <a fd-code="button" aria-label="Consultar mi caso" href="#" className="submit-button-2 w-button" />
              </form>
              <div className="success-msg-hide w-form-done" />
              <div className="w-form-fail">
                <div>
                  No hemos podido abrir la consulta. Inténtalo de nuevo.
                </div>
              </div>
            </div>
            <p className="gray-paragraph is-20">
              {"Por ejemplo: tengo 40.000 € ahorrados, gano 2.500 € al mes y quiero comprar en Valencia. "}
              <br />
              Lleva tu caso al asistente de la calculadora y explora tus posibilidades.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
