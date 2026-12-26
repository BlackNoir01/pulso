// Public HTTPS endpoint only. Never embed a TURN key or bearer token.
const turnEndpoint = 'https://pulso-turn.blacknoir01-pulso.workers.dev/turn'
exports.turnEnabled = !!turnEndpoint
const turnMessages = {
 'TURN-01':'El servicio de retransmisión no está disponible.',
 'TURN-02':'Las credenciales de retransmisión caducaron o no son válidas.',
 'TURN-03':'El servicio rechazó la autorización.',
 'TURN-04':'Se alcanzó el límite mensual de retransmisión.',
 'TURN-05':'No se pudo establecer la conexión retransmitida.',
 'TURN-06':'Demasiados intentos. Espera un minuto.'
}
// No permanent credentials or storage. Every new negotiation gets a fresh TTL.
async function requestRelay(){
 if(!turnEndpoint) throw 'TURN-01'
 const controller=new AbortController(), timer=setTimeout(()=>controller.abort(),6000)
 try{
  const res=await fetch(turnEndpoint,{method:'POST',cache:'no-store',credentials:'omit',redirect:'error',signal:controller.signal})
  const data=await res.json()
  if(!res.ok)throw Object.hasOwn(turnMessages,data.code)?data.code:'TURN-01'
  const servers=data.iceServers?.filter(s=>s.username&&s.credential&&Array.isArray(s.urls)&&s.urls.every(u=>/^turns?:turn\.cloudflare\.com:/.test(u))&&s.urls.length)
  if(!servers?.length||!Number.isFinite(data.ttl)||data.ttl<60||data.ttl>1800)throw 'TURN-02'
  return {iceServers:servers,iceTransportPolicy:'relay'}
 }finally{clearTimeout(timer)}
}
exports.checkRelay=async()=>{
 try{await requestRelay();return ''}
 catch(code){return turnMessages[code]||turnMessages['TURN-01']}
}
function unansweredIce(trace,age){
 const stats=trace.stats
 return age>=8000 && trace.answer && trace.mode==='normal' && trace.ice==='checking' &&
  stats?.sent>0 && stats.received===0 &&
  [trace,trace.lan,trace.reverse].every(t=>!t?.channel && !t?.stats?.success &&
   !t?.stats?.incoming && !t?.stats?.received && !['connected','completed'].includes(t?.ice))
}
function creditFor(samples,t,cap){
 if(!cap)return 0
 const recent=samples.filter(x=>t-x.time<=10000).map(x=>x.rtt).sort((a,b)=>a-b)
 if(recent.length<3)return 0
 const median=recent[Math.floor(recent.length/2)]
 const jitter=recent.at(-1)-recent[0]
 return Math.max(0,Math.min(cap,Math.floor((median-jitter)/2)))
}
async function updateRoute(link){
 try{
  const route=connection_ts_1.selectedRoute(await link.c.peerConnection.getStats())
  if(route)link.route=route.includes('relay')?'TURN':route.includes('—')?'Ruta sin confirmar':'Directa'
 }catch{}
}

// PeerJS constructs the answering RTCPeerConnection synchronously inside OFFER.
// Apply this configuration only to that offer. Other players keep their own ICE.
function enableRelayAnswers(peer){
 if(!turnEndpoint||typeof peer._handleMessage!=='function')return
 const handle=peer._handleMessage.bind(peer)
 peer._handleMessage=function(message){
  if(message.type!=='OFFER'||message.payload?.metadata?.pulsoIce!=='TURN'||
     peer.pulsoPolicy()==='direct'||!/^pulsoplayer-[a-f0-9]{24}$/.test(message.src))
   return handle(message)
  // A restrictive host may also need a relay. Client-only TURN still works
  // when the host cannot obtain credentials but can send UDP.
  requestRelay().catch(()=>null).then(config=>{
   if(peer.destroyed)return
   const previous=peer.options.config
   try{
    if(config&&peer.pulsoPolicy()!=='direct')
     peer.options.config={iceServers:[...previous.iceServers,...config.iceServers]}
    handle(message)
   }finally{peer.options.config=previous}
  })
 }
}
