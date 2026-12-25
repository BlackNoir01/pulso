export default {async fetch(request,env){
 const url=new URL(request.url)
 const asset=assets[url.pathname==='/'?'/index.html':url.pathname]
 if(!Array.isArray(asset))return new Response('404',{status:404})
 return new Response(Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0)),{headers:{'Content-Type':asset[0],'Cache-Control':'no-cache'}})
}}
