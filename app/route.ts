import { langs } from "@/lib/content";

export function GET(request: Request) {
  // Browsers list languages in order of preference, by default taken from the OS.
  const wanted = (request.headers.get("accept-language") ?? "").toLowerCase().split(",").map((l) => l.trim().split(/[-;]/)[0]);
  const lang = wanted.find((l) => (langs as readonly string[]).includes(l)) ?? "en";
  // Relative, because behind the proxy the app only knows its internal address.
  return new Response(null, { status: 307, headers: { Location: `/${lang}/`, Vary: "Accept-Language", "Cache-Control": "private, no-store" } });
}
