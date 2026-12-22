/* Summit offline helper. The internet always comes first, so both devices show the same newest numbers.
   Only when there is no answer does it show the last copy it saved. Copies ignore "?v=" so there is one per page, not one per update. */
const C="summit-1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("summit-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;const key=u.origin+u.pathname;
 e.respondWith((async()=>{const c=await caches.open(C);try{const a=await fetch(r);if(a.ok&&a.status===200)e.waitUntil(c.put(key,a.clone()));return a}catch(x){const h=await c.match(key);if(h)return h;throw x}})())});
