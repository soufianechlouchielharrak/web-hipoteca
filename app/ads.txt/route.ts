import { ADSENSE_ACTIVO, ADSENSE_ID } from "@/lib/adsense";

// ads.txt autoriza a Google a vender el espacio publicitario de este dominio. Solo existe con un ID válido.
export function GET() {
  if (!ADSENSE_ACTIVO) return new Response("", { status: 404 });
  return new Response(`google.com, ${ADSENSE_ID}, DIRECT, f08c47fec0942fa0
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
