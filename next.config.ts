import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El motor IX2, Splide y SplitType trabajan sobre el DOM una sola vez, como webflow.js.
  reactStrictMode: false,
  // Las imágenes se sirven tal cual desde /public, con sus srcset originales de Webflow.
  images: { unoptimized: true },

  // Solo el dominio canónico debe indexarse: las URL *.vercel.app (producción y previsualizaciones)
  // sirven el mismo contenido y competirían con tuhipotecafacil.es.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/fonts/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },

  // Una sola versión del dominio: www redirige de forma permanente a la versión sin www.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.tuhipotecafacil.es" }],
        destination: "https://tuhipotecafacil.es/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
