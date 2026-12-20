const app=self.registration.scope,cacheName='asiarnia-shell-v51'
const entry=new URL('./?app=3',app).href
self.addEventListener('install',event=>event.waitUntil((async()=>{
const c=await caches.open(cacheName)
const res=await fetch(entry,{cache:'no-store'})
if(!res.ok||!(await res.clone().text()).includes('content="5.1.1"'))throw Error('Missing app shell')
await c.put(app,res);await c.addAll(['./pdf-5.1.js','./aparat-192.png','./manifest.webmanifest','./asiarnia-192.png','./asiarnia-512.png','./favicon.png?v=2'])
await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
await self.clients.claim()
await Promise.all((await caches.keys()).filter(k=>['asiarnia-shell-v1','asiarnia-shell-v2','asiarnia-shell-v3','asiarnia-shell-v5'].includes(k)).map(k=>caches.delete(k)))
})()))
self.addEventListener('fetch',event=>{
const r=event.request,u=new URL(r.url)
if(r.method==='GET'&&u.href.startsWith(app)&&r.mode!=='navigate'){event.respondWith(caches.open(cacheName).then(async c=>(await c.match(r))||fetch(r)));return}
if(r.mode!=='navigate'||![app,app+'index.html'].includes(u.origin+u.pathname))return
event.respondWith((async()=>{
const c=await caches.open(cacheName)
try{
const res=await fetch(r,{cache:'no-store'})
if(res.ok){
if(!u.search||u.search==='?app=3')await c.put(app,res.clone()).catch(()=>{})
return res
}
return (await c.match(app))||res
}catch{return (await c.match(app))||Response.error()}
})())
})
