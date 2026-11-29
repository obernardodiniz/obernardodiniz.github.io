// Terê House's: o app sempre abre na versão mais nova. Página, código e ícones vêm primeiro da internet
// (sem cache do navegador); a cópia guardada só é usada sem internet ou se a rede demorar mais de 4 segundos.
// As fontes do Google não mudam e vêm da cópia guardada. Os dados nunca passam por aqui.
const CACHE = "temporada-8";
const BASE = ["./", "index.html", "app.js", "manifest.webmanifest", "img/logo.svg", "img/icone-180.png", "img/icone-192.png", "img/icone-512.png"];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASE.map((u) => new Request(u, { cache: "reload" }))))); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("temporada-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });

const comPrazo = (p, ms) => Promise.race([p, new Promise((_, nao) => setTimeout(() => nao(new Error("rede lenta")), ms))]);

self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  const fonte = u.host === "fonts.googleapis.com" || u.host === "fonts.gstatic.com";
  if (fonte) {
    e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request)) || fetch(e.request).then((r) => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r; })));
    return;
  }
  if (u.origin !== location.origin || !u.pathname.includes("/temporada/") || u.pathname.endsWith(".txt")) return;
  const navegacao = e.request.mode === "navigate";
  const chave = navegacao ? new URL("./", self.registration.scope).href : u.origin + u.pathname;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      // Pede pelo endereço (um pedido de navegação não pode ser copiado com opções), sempre conferindo no servidor.
      const r = await comPrazo(fetch(navegacao ? chave : e.request.url, { cache: "no-cache", credentials: "same-origin" }), 4000);
      if (r.ok) c.put(chave, r.clone());
      return r;
    } catch {
      return (await c.match(chave)) || (await c.match(new URL("./", self.registration.scope).href)) || Response.error();
    }
  })());
});
