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
function latency(samples,t){
 const recent=samples.filter(x=>t>=x.time&&t-x.time<=10000&&x.rtt>=0&&Number.isFinite(x.rtt))
 const values=recent.map(x=>x.rtt).sort((a,b)=>a-b)
 const count=values.length
 if(!count)return {count,rtt:null,jitter:null}
 const rtt=values[Math.floor(count/2)]
 // Keep isolated spikes out of the opening time, but reduce credit on unstable links.
 const jitter=values[count-1]-values[0]
 const best=recent.reduce((a,b)=>a.rtt<b.rtt?a:b)
 return {count,rtt,jitter,delta:best.delta}
}
function creditFor(samples,t,cap){
 const {count,rtt,jitter}=latency(samples,t)
 if(!cap||count<3)return 0
 return Math.max(0,Math.min(cap,100,Math.floor((rtt-jitter)/2)))
}
function openingLead(board,links,t){
 const mode=board.rules.syncMode
 if(mode==='off')return 0
 const precise=mode==='precise'
 let lead=0
 for(const p of board.players){
  if(!p.online||p.out||p.bench||board.early.includes(p.id)||board.done.includes(p.id)||
    (board.tied.length&&!board.tied.includes(p.id)))continue
  const link=links.get(p.id)
  if(!link)continue
  const {count,rtt,jitter}=latency(link.samples,t)
  const margin=precise?75:32
  const variation=Math.min(precise?90:40,(jitter||0)*(precise?1:0.5))
  lead=Math.max(lead,(count?rtt/2:100)+margin+variation)
 }
 return Math.min(precise?450:250,Math.ceil(lead))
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
