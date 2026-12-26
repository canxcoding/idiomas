// Service worker: un ayudante que vive en el navegador y contesta cuando no hay conexión.
// La app: con conexión pide siempre lo último; si no puede, saca la copia guardada.
// Las voces: no cambian nunca, así que se guardan la primera vez que suenan y salen de ahí.

const COPIA = "canx-idiomas-1";
const VOCES = "canx-idiomas-voces"; // si rehaces una voz que ya existía, cambia este nombre: si no, el móvil seguirá con la vieja

const ARCHIVOS = [
  "./", "index.html", "manifest.webmanifest", "css/base.css", "css/pantallas.css", "css/sesion.css",
  ...["ajustes", "app", "claude", "control", "cuaderno", "datos", "devolver", "guia", "hablar", "hoy", "instalar", "mapa", "meta", "paseo", "paso-leccion", "paso-pista", "pasos-frases", "pasos-hablar", "pasos-mirar", "piezas", "repaso", "sesion", "sincro", "viaje", "voz"].map((n) => `js/${n}.js`),
  ...["dialogos", "en-frases", "en-gramatica", "fr-frases", "fr-gramatica", "indice", "intrusos", "plan", "sonidos", "tierras", "videos"].map((n) => `contenido/${n}.js`),
  "fuentes/InterTight-latin.woff2", "iconos/icono-192.png", "iconos/icono-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(COPIA).then((c) => c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    // en esta misma dirección viven otras apps de canx: solo se tocan las copias de esta
    for (const n of await caches.keys()) if (n.startsWith("canx-idiomas") && n !== COPIA && n !== VOCES) await caches.delete(n);
    await self.clients.claim();
  })());
});

async function loUltimo(peticion) {
  const copia = await caches.open(COPIA);
  try {
    const r = await fetch(peticion, { cache: "no-cache", signal: AbortSignal.timeout(4000) });
    if (r.ok) copia.put(peticion, r.clone());
    return r;
  } catch (error) {
    const guardada = await copia.match(peticion, { ignoreSearch: true });
    if (guardada) return guardada;
    throw error;
  }
}

async function voz(peticion) {
  const copia = await caches.open(VOCES), antes = await copia.match(peticion.url);
  // el reproductor pide a veces un trozo del archivo; se le da entero, que son pocos KB
  const entero = antes ?? await fetch(peticion.url).then((r) => { if (r.status === 200) copia.put(peticion.url, r.clone()); return r; });
  const rango = /bytes=(\d+)-(\d*)/.exec(peticion.headers.get("range") ?? "");
  if (!rango || entero.status !== 200) return entero;
  const b = await entero.arrayBuffer(), desde = +rango[1], hasta = rango[2] ? Math.min(+rango[2], b.byteLength - 1) : b.byteLength - 1;
  return new Response(b.slice(desde, hasta + 1), { status: 206, headers: { "Content-Type": "audio/mpeg", "Content-Range": `bytes ${desde}-${hasta}/${b.byteLength}`, "Content-Length": String(hasta - desde + 1), "Accept-Ranges": "bytes" } });
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(url.pathname.includes("/audio/") ? voz(e.request) : loUltimo(e.request));
});
