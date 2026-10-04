// Solo publicar el identificador real cuando se configure la cuenta de AdSense.
export function GET() {
  const id = process.env.ADSENSE_PUBLISHER_ID;
  if (!id || !/^pub-\d{16}$/.test(id)) return new Response("", { status: 404 });
  return new Response(`google.com, ${id}, DIRECT, f08c47fec0942fa0\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
