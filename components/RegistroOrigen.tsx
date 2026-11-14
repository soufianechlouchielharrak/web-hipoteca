"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { registrarPagina } from "@/lib/origen";

/** Guarda en la sesión de la pestaña la página visitada y el origen de la visita. No pinta nada. */
export default function RegistroOrigen() {
  const ruta = usePathname();
  useEffect(() => { registrarPagina(ruta, document.title); }, [ruta]);
  return null;
}
