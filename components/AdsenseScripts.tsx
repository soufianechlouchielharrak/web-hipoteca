import Script from "next/script";
import { INMOBI_ACTIVO } from "@/lib/consent";
import { ADSENSE_ACTIVO, ADSENSE_CLIENT, ADSENSE_ID } from "@/lib/adsense";

// Banner de consentimiento certificado de Google (Funding Choices, configurado en AdSense →
// Privacidad y mensajes) y biblioteca de anuncios. Solo se incluye en páginas de contenido editorial.
// El banner gestiona el consentimiento TCF; sin consentimiento, Google solo puede servir anuncios limitados.
const SEÑAL_FC = `(function(){function s(){if(!window.frames['googlefcPresent']){if(document.body){var i=document.createElement('iframe');i.style='width:0;height:0;border:none;z-index:-1000;left:-1000px;top:-1000px;';i.style.display='none';i.name='googlefcPresent';document.body.appendChild(i);}else{setTimeout(s,0);}}}s();})();`;

export default function AdsenseScripts() {
  if (!ADSENSE_ACTIVO || INMOBI_ACTIVO) return null;
  return <>
    <Script id="google-fc" strategy="afterInteractive" src={`https://fundingchoicesmessages.google.com/i/${ADSENSE_ID}?ers=1`} />
    <Script id="google-fc-senal" strategy="afterInteractive">{SEÑAL_FC}</Script>
    <Script id="adsbygoogle" strategy="afterInteractive" crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} />
  </>;
}
