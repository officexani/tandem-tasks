
const scope=self.registration.scope
const name=scope+'-tandem-1798524100501'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["./","./google.png","./icon.png","./index-B7Jp8QSi.css","./index-Br6_ONba.js","./index.html","./manifest.webmanifest","./manrope-cyrillic-wght-normal-CxyjsQmI.woff2","./manrope-extra-wght-normal-3zZWPSWo.woff2","./manrope-greek-wght-normal-v5EedjdI.woff2","./manrope-latin-ext-wght-normal-pZew50i2.woff2","./manrope-latin-wght-normal-DJf-PKTH.woff2","./manrope-vietnamese-wght-normal-DbIfQeFN.woff2","./small.png"].map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const key of await caches.keys()){
  if(key!==name&&key.startsWith(scope+'-')&&/^(tandem-)?[0-9]+$/.test(key.slice(scope.length+1)))await caches.delete(key)
 }
})())
self.onfetch=e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 e.respondWith((async()=>{
 const c=await caches.open(name)
 if(req.mode==='navigate'){
  try{const r=await fetch(req,{cache:'no-store'});if(r.ok)return r}catch{}
  return await c.match('./')||Response.error()
 }
 return await c.match(req)||fetch(req)
 })())
}
