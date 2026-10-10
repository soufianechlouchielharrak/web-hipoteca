import type { Metadata } from "next";
import Nav from "@/components/sections/Nav";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: { absolute: "Página no encontrada | TuHipotecaFácil.es" },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <>
    <Nav />
    <main id="contenido" className="editorial-main">
      <header className="editorial-head">
        <p className="editorial-kicker">Error 404</p>
        <h1>No encontramos esta página</h1>
        <p>Puede que la dirección haya cambiado o tenga un error. Estas son las secciones principales:</p>
      </header>
      <article className="editorial-body">
        <ul>
          <li><a href="/#calculadora">Calculadora de hipoteca: qué casa te puedes permitir</a></li>
          <li><a href="/simulacion-gratuita">Simulación gratuita con una broker hipotecaria</a></li>
          <li><a href="/guias">Guías para comprar vivienda con hipoteca</a></li>
          <li><a href="/como-funciona">Cómo funciona la calculadora</a></li>
        </ul>
        <a className="editorial-cta" href="/">Volver al inicio</a>
      </article>
    </main>
    <Footer />
  </>;
}
