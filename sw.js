const app=self.registration.scope,cacheName='asiarnia-shell-v3'
const entry=new URL('./?app=3',app).href
self.addEventListener('install',event=>event.waitUntil((async()=>{
const c=await caches.open(cacheName)
const res=await fetch(entry,{cache:'no-store'})
if(!res.ok||!(await res.clone().text()).includes('asiarnia-release'))throw Error('Missing app shell')
await c.put(app,res)
await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
await self.clients.claim()
await Promise.all((await caches.keys()).filter(k=>['asiarnia-shell-v1','asiarnia-shell-v2'].includes(k)).map(k=>caches.delete(k)))
})()))
self.addEventListener('fetch',event=>{
const r=event.request,u=new URL(r.url)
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
