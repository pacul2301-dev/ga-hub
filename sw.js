const V='gahub-v12',ASET=['./','./index.html','./css/style.css?v=3','./js/config.js','./js/app.js?v=2','./manifest.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ASET)).catch(()=>{}));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim();});
// Jaringan dulu (kode selalu terbaru), cache hanya cadangan saat offline. Respons di-clone SEBELUM dipakai.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;            // API GAS & Google tidak pernah lewat SW
  e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c)).catch(()=>{});}return r;}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));});
