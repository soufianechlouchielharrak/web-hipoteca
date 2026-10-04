import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // El motor IX2, Splide y SplitType trabajan sobre el DOM una sola vez, como webflow.js.
  reactStrictMode: false,
  // Las imágenes se sirven tal cual desde /public, con sus srcset originales de Webflow.
  images: { unoptimized: true },
};

export default nextConfig;
