const key='beat-week-v4.2';
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(key);
 await c.addAll(['./','./icon-192.png','./icon-512.png','./manifest.webmanifest'].map(x=>new Request(x,{cache:'reload'})));
 await self.skipWaiting()
})());
self.onactivate=e=>e.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith('beat-week-')&&old!==key)await caches.delete(old);
 await self.clients.claim()
})());
self.onfetch=e=>{
 const r=e.request;
 if(!r.url.startsWith(self.registration.scope)||r.method!=='GET')return;
 e.respondWith((async()=>{
 const c=await caches.open(key),u=r.mode==='navigate'?'./':r;
 const cached=await c.match(u);
 if(cached&&r.mode!=='navigate')return cached;
 try{const response=await fetch(r,{signal:AbortSignal.timeout(4500)});
 if(response.ok){await c.put(u,response.clone());return response}
 return cached||response
 }catch{return cached||Response.error()}
 })())
}
