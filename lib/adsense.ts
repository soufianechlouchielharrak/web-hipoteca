// Identificador de editor de Google AdSense, con el formato pub-0000000000000000.
// Se toma de ADSENSE_PUBLISHER_ID (Vercel → Environment Variables) o del valor por defecto de abajo.
// Mientras esté vacío no se carga nada de Google: ni anuncios, ni banner de consentimiento, ni ads.txt.
const POR_DEFECTO = "pub-5846474579418653";

export const ADSENSE_ID = (process.env.ADSENSE_PUBLISHER_ID || POR_DEFECTO).trim();
export const ADSENSE_ACTIVO = /^pub-\d{16}$/.test(ADSENSE_ID);
/** Valor de data-ad-client y de la etiqueta google-adsense-account: ca-pub-… */
export const ADSENSE_CLIENT = ADSENSE_ACTIVO ? `ca-${ADSENSE_ID}` : "";
