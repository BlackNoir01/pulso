const version='pulso-2.7-9'
const files=['./','./assets/settings-3d.webp','./assets/flags.webp','./assets/jsQR.js?v=2709','./manifest.webmanifest','./apple.png','./icon192.png','./icon512.png','./index.html','./bolt.svg','./buzzer.svg','./assets/pulso10.css?v=2709','./assets/pulso10.js?v=2709',
 './assets/barlow-condensed-latin-900-italic-BRE8F-lA.woff2','./assets/nunito-sans-latin-wght-normal-BWQ3gi2K.woff2']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})))
 // Pages puede entregar el HTML anterior durante el despliegue.
 const bundle=files.find(path=>path.includes('pulso10.js?'))
 for(const path of ['./','./index.html']){
  const html=await (await cache.match(path)).text()
  if(!html.includes(bundle))throw new Error('Publicación incompleta')
 }
 // Las pestañas abiertas conservan su partida. La siguiente navegación usa la caché nueva.
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('pulso-')&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('message',e=>{
 if(e.data==='pulso-version')e.source?.postMessage({pulsoVersion:version})
})
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
 url.search=''
 if(!files.some(path=>new URL(path,self.registration.scope).pathname===url.pathname))return
 e.respondWith(caches.open(version).then(async cache=>(await cache.match(url.href,{ignoreSearch:true}))||fetch(e.request)))
})
