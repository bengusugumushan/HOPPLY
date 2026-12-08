// Hoppily service worker: uygulama dosyalarını ve sesleri önbelleğe alır, internet yokken de açılır.
const V='hoppily-v2';
const SHELL=['./','index.html','app.js','config.js','vendor/supabase-2.119.0.js','manifest.webmanifest','icons/icon.svg','icons/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const media=/\/(audio|music)\/.+\.(mp3|m4a|wav|ogg)$/i.test(u.pathname);
  if(media){e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok&&r.status===200)c.put(e.request,r.clone());return r}));return}
  // Uygulama dosyaları: önce ağ, olmazsa önbellek (güncellemeler hemen gelsin)
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request).then(h=>h||caches.match('index.html'))))});
