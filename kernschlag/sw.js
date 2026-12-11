/* Kernschlag – Offline-Cache. Eigene Dateien: erst Netz (Updates sofort), sonst Cache. */
const C='kernschlag-v2';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','thumb.jpg','lib/three.min.js','lib/peerjs.min.js',
 'fonts/chakra-petch-latin-500-normal.woff2','fonts/chakra-petch-latin-700-normal.woff2','fonts/exo-2-latin-400-normal.woff2','fonts/exo-2-latin-600-normal.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
