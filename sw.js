// NeuroClinic — funciona offline. Mude a versão a cada atualização.
const VERSAO = 'neuroclinic-v13';
const ARQUIVOS = [
  './', 'index.html', 'css/style.css', 'js/data.js', 'js/escalas.js', 'js/figuras.js', 'js/mapa.js', 'img/cerebro-lateral.jpg', 'img/cerebro-medial.jpg', 'img/corte-axial.jpg', 'img/corte-tronco.jpg', 'img/vaso-acm.jpg', 'img/vaso-willis.jpg', 'img/ex-babinski.jpg', 'img/ex-face.jpg', 'img/ex-posturas.jpg', 'img/ex-dixhallpike.jpg', 'img/ex-barre.jpg', 'img/ex-meningeos.jpg', 'img/ex-romberg.jpg', 'img/ex-pupila0.jpg', 'img/ex-pupila1.jpg', 'img/ex-pupila2.jpg', 'img/ex-pupila3.jpg', 'js/app.js',
  'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSAO).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSAO).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// Rede primeiro (pega atualizações), cache se estiver offline
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then((r) => {
      const copia = r.clone();
      caches.open(VERSAO).then((c) => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request).then((r) => r || caches.match('index.html')))
  );
});
