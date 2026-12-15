const V="lumi-da00a89afc",A=["./","app.js","voz.json","voz.bin","rede-config.js","manifest.webmanifest","icone-192.png","icone-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("lumi-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 if(e.request.mode==="navigate"||/(rede-config|app)\.js$/.test(u.pathname)){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put(e.request.mode==="navigate"?"./":e.request,c))}return r}).catch(()=>caches.match(e.request.mode==="navigate"?"./":e.request)));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
