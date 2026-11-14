"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CONTACTO } from "@/lib/contacto";
import WhatsAppLink from "@/components/WhatsAppLink";

type ConsentData = { eventStatus?: string; listenerId?: number };
type ConsentApi = (command: string, version: number, callback: (data: ConsentData, success: boolean) => void, parameter?: number) => void;

/** Acceso al contacto durante la lectura. No aparece en la calculadora ni en el propio formulario. */
export default function ContactoMovil() {
  const pathname = usePathname();
  const editorial = /^\/(guias|herramientas|glosario)(\/|$)/.test(pathname);
  const [leyendo, setLeyendo] = useState(false);
  const [escribiendo, setEscribiendo] = useState(false);
  const [consentimientoAbierto, setConsentimientoAbierto] = useState(false);

  useEffect(() => {
    if (!editorial) return;
    const scroll = () => setLeyendo(window.scrollY > 180);
    const focus = () => setEscribiendo(document.activeElement instanceof HTMLElement && document.activeElement.matches("input, textarea, select, [contenteditable='true']"));
    scroll();
    focus();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("focusin", focus);
    document.addEventListener("focusout", focus);

    // Escucha el gestor de cookies existente; no carga otro proveedor ni cambia el consentimiento.
    let api: ConsentApi | undefined;
    let listenerId: number | undefined;
    let activo = true;
    let suscrito = false;
    let espera: number | undefined;
    const registrar = () => {
      const tcf = (window as Window & { __tcfapi?: ConsentApi }).__tcfapi;
      if (!tcf || suscrito) return;
      suscrito = true;
      if (espera !== undefined) window.clearInterval(espera);
      api = tcf;
      tcf("addEventListener", 2, (data, ok) => {
        listenerId = data?.listenerId;
        if (!activo && listenerId !== undefined) {
          tcf("removeEventListener", 2, () => {}, listenerId);
          return;
        }
        if (activo && ok) setConsentimientoAbierto(data.eventStatus === "cmpuishown");
      });
    };
    registrar();
    if (!suscrito) espera = window.setInterval(registrar, 1000);
    return () => {
      activo = false;
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("focusin", focus);
      document.removeEventListener("focusout", focus);
      window.clearInterval(espera);
      if (api && listenerId !== undefined) api("removeEventListener", 2, () => {}, listenerId);
    };
  }, [editorial, pathname]);

  if (!editorial) return null;
  return (
    <nav className="contacto-movil" aria-label="Consulta gratuita sobre tu hipoteca" hidden={!leyendo || escribiendo || consentimientoAbierto}>
      <a className="contacto-movil-simulacion" href="/simulacion-gratuita">Simulación gratis <span aria-hidden="true">↗</span></a>
      {CONTACTO.whatsapp && <WhatsAppLink className="contacto-movil-whatsapp">WhatsApp <span aria-hidden="true">↗</span></WhatsAppLink>}
    </nav>
  );
}
