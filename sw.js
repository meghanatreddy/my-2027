const C="board-2",F=["./","icon.png","manifest.json"];
addEventListener("install",e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener("activate",e=>e.waitUntil(clients.claim()));
addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(registration.scope))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./"))))});
