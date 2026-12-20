self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const same=e.request.url.startsWith(self.location.origin);
e.respondWith((same?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{const c=r.clone();caches.open('stamped').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
