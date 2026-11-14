"use client";
import type { ReactNode } from "react";
import { CONTACTO, PRIMER_NOMBRE } from "@/lib/contacto";
import { leerOrigen } from "@/lib/origen";

/**
 * Enlace a WhatsApp. El mensaje inicial menciona la guía que la persona acaba de leer (la última de la sesión),
 * de modo que cada conversación que llega indica qué contenido la provocó. Sin JavaScript usa el mensaje genérico.
 */
export default function WhatsAppLink({ className, children }: { className?: string; children: ReactNode }) {
  if (!CONTACTO.whatsapp) return null;
  const base = `https://wa.me/${CONTACTO.whatsapp}`;
  const generico = `Hola ${PRIMER_NOMBRE}, he visto TuHipotecaFácil.es y me gustaría que estudiaras mi caso de hipoteca.`;
  return (
    <a
      className={className}
      href={`${base}?text=${encodeURIComponent(generico)}`}
      target="_blank"
      rel="noopener"
      onClick={(e) => {
        const titulo = leerOrigen().contenido?.titulo;
        const mensaje = titulo ? `Hola ${PRIMER_NOMBRE}, he leído «${titulo}» en TuHipotecaFácil.es y me gustaría que estudiaras mi caso de hipoteca.` : generico;
        e.currentTarget.href = `${base}?text=${encodeURIComponent(mensaje)}`;
      }}
    >
      {children}
    </a>
  );
}
