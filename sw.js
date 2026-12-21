'use strict';
// Início da lista gerada
const VERSION = '24e5a2e21568f219';
const FILES = [
  "aprimoramentos.js",
  "assets/apple-touch-icon.png",
  "assets/brasoes.svg",
  "assets/ceu.webp",
  "assets/cormorant.woff",
  "assets/dm-400.woff",
  "assets/dm-700.woff",
  "assets/estrela.svg",
  "assets/flor.webp",
  "assets/grimorio.svg",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/maskable-512.png",
  "baralho.js",
  "cartas.css",
  "cartas.html",
  "cartas.js",
  "catalogo.js",
  "classes.js",
  "consulta.css",
  "consulta.js",
  "criar.css",
  "criar.html",
  "criar.js",
  "evolucao.js",
  "exemplos.js",
  "ficha.css",
  "ficha.html",
  "ficha.js",
  "gestao.css",
  "hub.css",
  "hub.js",
  "index.html",
  "manifest.webmanifest",
  "manual.js",
  "modelo.js",
  "pwa.js",
  "regras.html",
  "regras.js",
  "transferencia.js",
  "upar.css",
  "upar.js"
];
// Fim da lista gerada

const BASE = self.registration.scope;
// O Cache Storage é compartilhado por todos os repositórios do mesmo domínio.
const PREFIX = 'grimorio-pwa:' + BASE + ':';
const CACHE = PREFIX + VERSION;
const URLS = new Set(FILES.map(file => new URL(file, BASE).href));

async function precache(cache) {
  // addAll grava o conjunto completo ou falha sem substituir a versão ativa.
  await cache.addAll([...URLS].map(url => new Request(url, { cache: 'reload' })));
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(precache));
});

// A nova versão assume quando todas as abas antigas forem fechadas.
// Isso evita interromper uma criação ou uma subida de nível.
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data !== 'check-offline' || !event.ports[0]) return;
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE);
      const saved = new Set((await cache.keys()).map(r => r.url));
      if ([...URLS].some(url => !saved.has(url))) await precache(cache);
      event.ports[0].postMessage('ready');
    } catch {
      event.ports[0].postMessage('error');
    }
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(BASE) || request.headers.has('range')) return;
  const url = new URL(request.url);
  // Os parâmetros de versão dos scripts e o fragmento da ficha não alteram o arquivo estático.
  url.search = '';
  url.hash = '';
  if (url.href === BASE) url.pathname += 'index.html';
  if (!URLS.has(url.href)) return;
  event.respondWith((async () => {
    const saved = await caches.match(url.href, {cacheName: CACHE});
    return saved || fetch(request);
  })());
});
