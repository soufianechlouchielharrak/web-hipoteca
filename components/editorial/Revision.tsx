import { CONTACTO } from "@/lib/contacto";
import { REVISION_DATOS } from "@/lib/herramientas";
import { RESPONSABLE } from "@/lib/site";

const fechaLarga = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/**
 * Ficha de autoría y método. Solo afirma lo que es verificable en el propio sitio. La broker aparece como quien
 * atiende las solicitudes, no como autora ni revisora de los textos: no se le atribuye lo que no ha hecho.
 */
export default function Revision({ fecha = REVISION_DATOS }: { fecha?: string }) {
  const broker = [CONTACTO.nombre, CONTACTO.titulo].filter(Boolean).join(", ");
  return <aside className="editorial-revision" aria-label="Autoría y método">
    <h2>Autoría y método</h2>
    <p>Contenido editado por {RESPONSABLE.nombre}, titular de TuHipotecaFácil.es (profesional autónomo del sector inmobiliario), a partir de fuentes oficiales (BOE, Banco de España y administraciones tributarias). Los ejemplos indican sus supuestos; los de cuotas y amortización utilizan el motor de nuestras herramientas. Fecha de referencia de esta ficha: {fechaLarga(fecha)}. Consulta las fuentes y sus límites en la guía.</p>
    {broker && CONTACTO.revisaContenidos && <p>Revisión profesional de los contenidos: <b>{broker}</b>{CONTACTO.registro ? ` · Registro de intermediarios ${CONTACTO.registro}` : ""}.</p>}
    {broker && <p>Las solicitudes de simulación gratuita las atiende <b>{broker}</b>{CONTACTO.registro ? ` · Registro de intermediarios ${CONTACTO.registro}` : ""}.</p>}
    <p>¿Has encontrado un error o un dato desactualizado? Avísanos desde <a href="/contacto">Contacto</a> y lo corregimos. Consulta la <a href="/metodologia">metodología</a> y cómo <a href="/sobre-nosotros">elaboramos el contenido</a>.</p>
  </aside>;
}
