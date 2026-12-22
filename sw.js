/* Summit offline helper. The internet always comes first, so both devices show the same newest numbers.
   Only when there is no answer does it show the last copy it saved. Copies ignore "?v=" so there is one per page, not one per update. */
const C="summit-2";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("summit-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* pages under v/ carry their version in the address and never change, so a saved one opens at once */
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;const base=u.origin+u.pathname,ver=u.pathname.includes("/v/")?u.searchParams.get("v"):null,key=base+(ver?"?v="+ver:"");
 e.respondWith((async()=>{const c=await caches.open(C);if(ver&&!u.searchParams.has("t")){const h=await c.match(key);if(h)return h}
  try{const a=await fetch(r);if(a.ok&&a.status===200){const b=a.clone();e.waitUntil((async()=>{await c.put(key,b);if(ver)for(const k of await c.keys())if(k.url.startsWith(base+"?v=")&&k.url!==key)await c.delete(k)})())}return a}
  catch(x){const h=await c.match(base,{ignoreSearch:true});if(h)return h;throw x}})())});
