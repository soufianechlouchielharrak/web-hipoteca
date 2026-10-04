export default function SearchPopup() {
  return (
    <div fd-code="popup" className="search-popup-wrap" role="dialog" aria-modal="true" aria-labelledby="consulta-titulo">
      <div className="search-popup-box">
        <button type="button" className="brand-popup-close" aria-label="Cerrar consulta" data-close-search>×</button>
        <div>
          <div className="searched-text" id="consulta-titulo">Tu punto de partida</div>
          <div fd-code="input-text" className="search-text" />
        </div>
        <div className="text-grey">Lleva estos datos a la calculadora. Podrás revisarlos antes de pedir el análisis de la IA.</div>
        <a href="#calculadora" data-use-search className="primary-btn brand-popup-action">Usar estos datos</a>
      </div>
    </div>
  );
}
