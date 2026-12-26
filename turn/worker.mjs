// Separate deployment. This file is never bundled into GitHub Pages.
const origin='https://blacknoir01.github.io'
const ttl=1800
const cap=50_000_000_000
function reply(status,code,data){
 return Response.json(data||{code},{status,headers:{
  'Access-Control-Allow-Origin':origin,'Cache-Control':'private, no-store',
  'Cross-Origin-Resource-Policy':'cross-origin','Vary':'Origin'
 }})
}
async function post(url,token,body){
 const res=await fetch(url,{method:'POST',redirect:'manual',headers:{
  Authorization:'Bearer '+token.trim(),'Content-Type':'application/json'
 },body:JSON.stringify(body)})
 if(res.status===401||res.status===403)throw 'TURN-03'
 if(res.status===429)throw 'TURN-06'
 if(!res.ok)throw 'TURN-01'
 return res.json()
}
async function usage(env){
 const today=new Date().toISOString().slice(0,10)
 const first=today.slice(0,8)+'01'
 const query=`{viewer{accounts(filter:{accountTag:"${env.ACCOUNT_ID}"}){
  callsTurnUsageAdaptiveGroups(limit:1,filter:{date_geq:"${first}",date_leq:"${today}"}){
   sum{egressBytes}
  }
 }}}`
 const result=await post('https://api.cloudflare.com/client/v4/graphql',env.ANALYTICS_TOKEN,{query})
 const rows=result.data?.viewer?.accounts?.[0]?.callsTurnUsageAdaptiveGroups
 if(result.errors?.length||!Array.isArray(rows))throw 'TURN-01'
 if(!rows.length)return 0
 const bytes=rows[0]?.sum?.egressBytes
 if(!Number.isFinite(bytes)||bytes<0)throw 'TURN-01'
 return bytes
}
export default {
 async fetch(request,env){
  if(request.method!=='POST'||new URL(request.url).pathname!=='/turn'||request.headers.get('Origin')!==origin)
   return reply(403,'TURN-03')
  if(env.ENABLED!=='yes'||!env.TURN_TOKEN||!env.ANALYTICS_TOKEN||
     !/^[a-f0-9]{32}$/i.test(env.ACCOUNT_ID)||!/^[a-zA-Z0-9_-]{8,80}$/.test(env.TURN_KEY_ID||''))
   return reply(503,'TURN-01')
  try{
   const key=request.headers.get('CF-Connecting-IP')
   if(!key||!(await env.PER_IP.limit({key})).success||!(await env.TOTAL.limit({key:'all'})).success)
    return reply(429,'TURN-06')
   if(await usage(env)>=cap)return reply(429,'TURN-04')
   const url='https://rtc.live.cloudflare.com/v1/turn/keys/'+env.TURN_KEY_ID+'/credentials/generate-ice-servers'
   const result=await post(url,env.TURN_TOKEN,{ttl})
   const iceServers=(result.iceServers||[]).filter(s=>s.username&&s.credential).map(s=>({
    username:s.username,credential:s.credential,
    urls:[].concat(s.urls).filter(u=>/^turns?:turn\.cloudflare\.com:(3478|5349|443)(\?|$)/.test(u))
   })).filter(s=>s.urls.length)
   if(!iceServers.length)return reply(502,'TURN-02')
   return reply(200,null,{iceServers,ttl})
  }catch(e){
   if(e==='TURN-03')return reply(403,e)
   if(e==='TURN-06')return reply(429,e)
   return reply(503,'TURN-01')
  }
 }
}
