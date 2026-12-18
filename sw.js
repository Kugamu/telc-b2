const C="b2-4dad740ce8",F="b2-fonts";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","data.js","manifest.webmanifest","icon-192.png","icon-180.png"].map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("b2-")&&x!==C&&x!==F).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
 if(u.origin===location.origin)e.respondWith(caches.open(C).then(async c=>{const x=await c.match(r,{ignoreSearch:true});if(x)return x;const n=await fetch(r);if(n.ok)e.waitUntil(c.put(r,n.clone()));return n}));
 else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open(F).then(async c=>{const x=await c.match(r);if(x)return x;const n=await fetch(r);if(n.ok||n.type==="opaque")c.put(r,n.clone());return n}))});
