"use client";
import { useEffect, useRef, useState } from "react";
import { INMOBI_ACTIVO } from "@/lib/consent";

type DatosConsentimiento = { gdprApplies?: boolean; eventStatus?: string; listenerId?: number; cmpLoaded?: boolean };
type TcfApi = (accion: string, version: number, callback: (datos: DatosConsentimiento, correcto: boolean) => void, id?: number) => void;
type GoogleFC = { callbackQueue?: { push: (callback: { CONSENT_API_READY: () => void }) => unknown }; showRevocationMessage?: () => void };

export default function CookieSettings() {
  const [estado, setEstado] = useState("");
  const [abriendo, setAbriendo] = useState(false);
  const solicitud = useRef(0);
  const temporizador = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const desconectar = useRef<(() => void) | undefined>(undefined);
  useEffect(() => () => { solicitud.current++; clearTimeout(temporizador.current); desconectar.current?.(); }, []);
  return <>
    <a href="/cookies" aria-disabled={abriendo || undefined} onClick={(e) => {
      const w = window as unknown as { googlefc?: GoogleFC; __tcfapi?: TcfApi };
      if (INMOBI_ACTIVO) {
        e.preventDefault();
        const api = w.__tcfapi;
        if (!api) {
          setEstado("El panel de cookies no está disponible. Comprueba tu conexión y vuelve a intentarlo.");
          return;
        }
        api("ping", 2, (datos) => {
          if (!datos?.cmpLoaded) {
            setEstado("El panel de cookies sigue cargando. Vuelve a intentarlo en unos segundos.");
            return;
          }
          setEstado("");
          api("displayConsentUi", 2, (_datos, correcto) => {
            if (correcto === false) setEstado("No se pudo abrir el panel de cookies. Vuelve a intentarlo.");
          });
        });
        return;
      }
      if (!w.googlefc && window.location.pathname !== "/cookies") return;
      e.preventDefault();
      if (abriendo) return;
      const editor = document.querySelector<HTMLMetaElement>('meta[name="google-adsense-account"]')?.content.replace(/^ca-/, "");
      if (!w.googlefc && (!editor || !/^pub-\d{16}$/.test(editor))) {
        setEstado("No se puede abrir el gestor de Google en este momento. Puedes consultar esta política o volver a intentarlo más tarde.");
        return;
      }
      const id = ++solicitud.current;
      clearTimeout(temporizador.current);
      desconectar.current?.();
      setAbriendo(true);
      setEstado("Abriendo las opciones de cookies…");
      const terminar = (mensaje: string) => {
        if (solicitud.current !== id) return;
        clearTimeout(temporizador.current);
        desconectar.current?.();
        desconectar.current = undefined;
        solicitud.current++;
        setAbriendo(false);
        setEstado(mensaje);
      };
      const fallo = () => terminar("No se ha podido confirmar la apertura del panel de Google. No se ha confirmado ningún cambio de preferencias. Vuelve a intentarlo cuando el gestor esté disponible.");
      temporizador.current = setTimeout(fallo, 15000);
      const fc = w.googlefc ?? (w.googlefc = {});
      fc.callbackQueue ??= [] as { CONSENT_API_READY: () => void }[];
      fc.callbackQueue.push({ CONSENT_API_READY: () => {
        if (solicitud.current !== id || !fc.showRevocationMessage) return;
        let solicitado = false;
        let listenerId: number | undefined;
        if (!w.__tcfapi) { fallo(); return; }
        const tcf = w.__tcfapi;
        const retirarListener = () => {
          if (listenerId !== undefined) {
            const retirar = listenerId;
            listenerId = undefined;
            try { tcf("removeEventListener", 2, () => {}, retirar); } catch { /* El gestor puede haberse descargado. */ }
          }
        };
        desconectar.current = retirarListener;
        try {
          // getTCData no está admitido por las versiones actuales de TCF.
          tcf("addEventListener", 2, (datos, correcto) => {
            listenerId = datos?.listenerId ?? listenerId;
            if (solicitud.current !== id) { retirarListener(); return; }
            if (!correcto || !datos) { fallo(); return; }
            if (datos.gdprApplies === false) {
              terminar("Google indica que el mensaje europeo no se aplica a esta visita. No se ha cambiado ninguna preferencia.");
              return;
            }
            if (datos.eventStatus === "cmpuishown") {
              terminar("El panel de Google está abierto. Revisa allí tus preferencias.");
              return;
            }
            if (!solicitado && datos.gdprApplies === true) {
              solicitado = true;
              try { fc.showRevocationMessage?.(); } catch { fallo(); }
            }
          });
        } catch { fallo(); }
      } });
      // En la página legal se carga solo el gestor a petición, sin la biblioteca publicitaria.
      if (editor && !fc.showRevocationMessage && !document.querySelector('script[src^="https://fundingchoicesmessages.google.com/i/"]')) {
        const script = document.createElement("script");
        script.src = `https://fundingchoicesmessages.google.com/i/${editor}?ers=1`;
        script.async = true;
        script.onerror = fallo;
        document.head.appendChild(script);
      }
    }}>Gestionar cookies</a>
    {estado && <span role="status" style={{ display: "block", fontSize: "13px", lineHeight: 1.6 }}>{estado}</span>}
  </>;
}
