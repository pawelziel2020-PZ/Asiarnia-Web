const app=self.registration.scope,release='6.2.16',cacheName='asiarnia-shell-v'+release
const entry=new URL('./?app=3',app).href
self.addEventListener('install',event=>event.waitUntil((async()=>{
const c=await caches.open(cacheName)
const res=await fetch(entry,{cache:'no-store'})
if(!res.ok||!(await res.clone().text()).includes('name="asiarnia-release" content="'+release+'"'))throw Error('Missing app shell')
await c.put(app,res);await c.addAll(['./pdf-5.1.js','./aparat-192.png','./manifest.webmanifest','./ikona-192.png','./ikona-512.png','./ikona-maskable-512.png','./favicon.png?v=2'])

})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
await self.clients.claim()
await Promise.all((await caches.keys()).filter(k=>k!==cacheName&&/^asiarnia-shell-v[0-9]+(?:[.][0-9]+)*$/.test(k)).map(k=>caches.delete(k)))
})()))
self.addEventListener('fetch',event=>{
const r=event.request,u=new URL(r.url)
if(r.method==='GET'&&u.href.startsWith(app+'vision/')){
 event.respondWith((async()=>{
 const store=await caches.open('asiarnia-vision-v1')
 const hit=await store.match(r)
 if(hit)return hit
 const response=await fetch(r)
 if(response.ok&&response.status===200)try{await store.put(r,response.clone())}catch{}
 return response
 })())
 return
}
if(r.method==='GET'&&u.href.startsWith(app)&&r.mode!=='navigate'){event.respondWith(caches.open(cacheName).then(async c=>(await c.match(r))||fetch(r)));return}
if(r.mode!=='navigate'||![app,app+'index.html'].includes(u.origin+u.pathname))return
event.respondWith((async()=>{
const c=await caches.open(cacheName)
return (await c.match(app))||Response.error()
})())
})
