"use client";
import { useEffect, useRef, useState } from "react";

type GoogleFC = { callbackQueue?: { push: (callback: { CONSENT_API_READY: () => void }) => unknown }; showRevocationMessage?: () => void };

// Reabre el banner de consentimiento de Google si está cargado; si no, lleva a la información de cookies.
export default function CookieSettings() {
  const [estado, setEstado] = useState("");
  const [abriendo, setAbriendo] = useState(false);
  const temporizador = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(temporizador.current), []);
  return <>
    <a
      href="/cookies"
      aria-disabled={abriendo || undefined}
      onClick={(e) => {
        const w = window as unknown as { googlefc?: GoogleFC };
        if (!w.googlefc && window.location.pathname !== "/cookies") return;
        e.preventDefault();
        if (abriendo) return;
        const editor = document.querySelector<HTMLMetaElement>('meta[name="google-adsense-account"]')?.content.replace(/^ca-/, "");
        if (!w.googlefc && (!editor || !/^pub-\d{16}$/.test(editor))) { setEstado("No se puede abrir el gestor de Google en este momento. Puedes consultar esta política o volver a intentarlo más tarde."); return; }
        setAbriendo(true); setEstado("Abriendo las opciones de cookies…");
        const fallo = () => { setAbriendo(false); setEstado("No se ha podido abrir el panel de Google. No se ha confirmado ningún cambio de preferencias. Vuelve a intentarlo cuando el gestor esté disponible."); };
        clearTimeout(temporizador.current);
        temporizador.current = setTimeout(fallo, 12000);
        const fc = w.googlefc ?? (w.googlefc = {});
        fc.callbackQueue ??= [] as { CONSENT_API_READY: () => void }[];
        fc.callbackQueue.push({ CONSENT_API_READY: () => {
          if (!fc.showRevocationMessage) return;
          clearTimeout(temporizador.current);
          try { fc.showRevocationMessage(); setEstado("Revisa tus preferencias en el panel de Google."); } catch { fallo(); }
          setAbriendo(false);
        } });
        // En páginas legales se carga solo el gestor, a petición de la persona; no la biblioteca de anuncios.
        if (editor && !fc.showRevocationMessage && !document.querySelector('script[src^="https://fundingchoicesmessages.google.com/i/"]')) {
          const script = document.createElement("script");
          script.src = `https://fundingchoicesmessages.google.com/i/${editor}?ers=1`; script.async = true;
          script.onerror = () => { clearTimeout(temporizador.current); fallo(); };
          document.head.appendChild(script);
        }
      }}
    >
      Gestionar cookies
    </a>{estado && <span role="status" style={{ display: "block", fontSize: "13px", lineHeight: 1.6 }}>{estado}</span>}
  </>;
}
