"use client";

type GoogleFC = { callbackQueue?: unknown[]; showRevocationMessage?: () => void };

// Reabre el banner de consentimiento de Google si está cargado; si no, lleva a la información de cookies.
export default function CookieSettings() {
  return (
    <a
      href="/cookies"
      onClick={(e) => {
        const fc = (window as unknown as { googlefc?: GoogleFC }).googlefc;
        if (fc?.callbackQueue) {
          e.preventDefault();
          fc.callbackQueue.push(() => fc.showRevocationMessage?.());
        }
      }}
    >
      Gestionar cookies
    </a>
  );
}
