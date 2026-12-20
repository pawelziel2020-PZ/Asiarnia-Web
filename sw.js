const cacheName='asiarnia-shell-v2'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./asiarnia-192.png','./asiarnia-512.png','./manifest.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
const r=e.request
if(r.mode!=='navigate'||!r.url.startsWith(self.registration.scope))return
e.respondWith(fetch(r).then(async response=>{
if(response.ok&&!new URL(r.url).search)await (await caches.open(cacheName)).put('./',response.clone())
return response
}).catch(()=>caches.match('./')))
})
