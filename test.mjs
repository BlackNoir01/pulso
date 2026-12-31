import {readFileSync} from 'node:fs'
import {EventEmitter} from 'node:events'
import assert from 'node:assert/strict'
const source=readFileSync('docs/assets/pulso10.js','utf8')
{
 const manifest=JSON.parse(readFileSync('docs/manifest.webmanifest','utf8'))
 const html=readFileSync('docs/index.html','utf8')
 assert.equal(manifest.display,'fullscreen')
 assert.match(html,/viewport-fit=cover/)
 assert.match(html,/apple-mobile-web-app-status-bar-style" content="black-translucent"/)
 const launch=source.slice(source.indexOf('const appWindow ='),source.indexOf('let installEvent,installed='))
 const check=new Function('navigator','matchMedia','document',launch+';return appWindow')
 const mode=m=>query=>({matches:query.includes('(display-mode: '+m+')')})
 for(const display of ['fullscreen','standalone','minimal-ui','window-controls-overlay']){
  assert.equal(check({},mode(display),{}),true,display)
 }
 assert.equal(check({standalone:true},mode('browser'),{}),true)
 assert.equal(check({},mode('browser'),{}),false)
 assert.equal(check({},mode('fullscreen'),{fullscreenElement:{}}),false)
 assert.equal(check({},mode('fullscreen'),{webkitFullscreenElement:{}}),false)
 assert.match(source,/!appWindow && jsx_runtime_1.jsx\(Fullscreen,/)
 console.log('OK: pantalla completa de la PWA y control manual del navegador')
}
{
 const code=source.slice(source.indexOf('function ConnectionView('),source.indexOf('function SignalWarning('))
 const view=new Function('jsx_runtime_1','react_1','ice_ts_1','connection_ts_1','lucide_react_1','ServiceCheck','needsBrowserHelp',code+';return ConnectionView')(
  {jsx:(tag,props)=>({tag,...props})},{useState:()=>[false],useEffect:()=>{}},{build:270},
  {stages:['Señalización','Anfitrión','Enlace directo','Entrada']},{},()=>{},()=>false)
 const r={failures:[],trace:{},busy:true}
 const render=()=>JSON.stringify(view({r}))
 assert.match(render(),/Entrando a la sala/)
 assert.doesNotMatch(render(),/Señalización|TURN|Detalles técnicos/)
 r.failures.push({error:{code:'ICE-05',phase:2,title:'Error ICE',help:'Informe'}})
 assert.match(render(),/Seguimos intentando/)
 r.paused=true
 r.busy=false
 const children=view({r}).children.children.filter(Boolean)
 assert.match(render(),/Reintentar conexión/)
 assert.match(JSON.stringify(children.find(x=>x.tag==='details')),/ICE-05/)
 assert.doesNotMatch(JSON.stringify(children.filter(x=>x.tag!=='details')),/ICE-05|Error ICE/)
}
{
 const code=source.slice(source.indexOf('function LocalAnswer('),source.indexOf('function Offline('))
 let visible
 const R={useState:initial=>[visible??initial,value=>{visible=value}]}
 const LocalAnswer=new Function('R','H',code+';return LocalAnswer')(R,(tag,props)=>props)
 assert.equal(LocalAnswer({answer:'Perú',quick:true}).children[1]['aria-label'],'Mostrar respuesta')
 const render=()=>LocalAnswer({answer:'Perú'})
 assert.doesNotMatch(JSON.stringify(render()),/Perú/)
 assert.equal(render().children[1]['aria-label'],'Mostrar respuesta')
 render().children[1].onClick()
 assert.equal(render().children[0].children[1].children,'Perú')
 assert.equal(render().children[1]['aria-label'],'Ocultar respuesta')
 render().children[1].onClick()
 assert.doesNotMatch(JSON.stringify(render()),/Perú/)
 console.log('OK: offline answer visibility toggle')
}
// Exercise the same browser detection and error filters shipped to the client.
{
 const start=source.indexOf('function needsBrowserHelp(')
 const end=source.indexOf('function SwitchBrowser(',start)
 const {browserStore,needsBrowserHelp}=new Function(source.slice(start,end)+';return {browserStore,needsBrowserHelp}')()
 const cases=[
  ['Android Chrome/140','org.mozilla.firefox'],
  ['Android Chrome/140 OPR/95','com.android.chrome'],
  ['Android Chrome/140 EdgA/130','com.android.chrome'],
  ['Android Firefox/130','com.android.chrome'],
  ['iPhone Safari/604','535886823'],
  ['iPhone CriOS/140','989804926'],
  ['iPad FxiOS/130','535886823']
 ]
 for(const [userAgent,id] of cases){
   const app=browserStore({userAgent})
   const base=userAgent.startsWith('Android')?'https://play.google.com/store/apps/details?id=':'https://apps.apple.com/app/id'
   assert.equal(app.href,base+id)
 }
 assert.equal(browserStore({platform:'MacIntel',maxTouchPoints:5}).store,'App Store')
 assert.equal(browserStore({userAgent:'Windows Chrome/141'}),null)
 for(const [code,phase,expected] of [['WEB-01',0,true],['ICE-03',2,true],['P2P-01',1,true],['SALA-01',1,false],['SIG-01',0,false]]){
   assert.equal(needsBrowserHelp({error:{code,phase}}),expected)
 }
 assert.doesNotMatch(source,/Simular bloqueo|Simular anfitrión|Probar conexión sin entrar/)
 assert.match(source,/exports.build = 270;/)
 console.log('OK: v2.7 mobile store links and WebRTC error filters')
}
const bank=JSON.parse(source.split('"./questions.json":').pop().slice(0,-3))
let time=100000,host,peers,code
const game={},net={}
function load(name,output){
 const data=source.split('modules["./'+name+'.ts"]=(exports,require)=>{')[1].split('\n};\nmodules[')[0]
 new Function('exports','require','performance','location',data+(name==='game'?'\nexports.presentations=presentations':''))(output,k=>({'./game.ts':game,'./questions.json':bank,'./connection.ts':{Trace:class{}},'./ice.ts':{prepareAnswer(){}}})[k],{now:()=>time},{protocol:'https:',hash:''})
}
load('game',game);load('net',net)
{
 const scan=source.slice(source.indexOf('function roomFromQR('),source.indexOf('function ScanRoom('))
 const parse=new Function('valid',scan+';return roomFromQR')(s=>/^[A-Z2-9]{6}$/.test(s))
 const base='https://blacknoir01.github.io/pulso/'
 assert.equal(parse(base+'?sala=ABC234&v=265',base),'ABC234')
 for(const link of ['https://example.org/?sala=ABC234',base+'?sala=X',base+'?sala=ABC234#tv',base+'?sala=ABC234&sala=ABC234','ABC234'])
  assert.equal(parse(link,base),'')
}
// Recorre todas las redacciones, incluidas las que no salen en una partida.
{
 const clean=s=>' '+s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()+' '
 const seen=new Set(),flags=new Set()
 const g=new game.Party({b:{rules:game.rules({}),players:[{id:'p',online:true}]}})
 Object.assign(g.b,{stage:'judge',active:'p',round:1,deadline:10000,turn:'sample'})
 const words=[]
 for(const card of bank){
  const answers=card.a.split(' o ')
  const first=answers[0].replace(/^(la|el|un|una) /i,'').replace(/[^0-9a-záéíóúüñ]/gi,'')
  assert(first.length>=2,'Primera letra revelaría la solución de '+card.q)
  g.cards=[card]
  g.used.clear()
  for(const kind of ['choices','hint','letter']){
   g.b.help=undefined
   assert(g.use('p','sample',kind,1),card.q)
   const values=g.b.help.values
   if(kind==='choices')assert.deepEqual([...values].sort(),[answers[0],...card.wrong].sort(),card.q)
   if(kind==='hint')assert.deepEqual(values,[card.hint],card.q)
   if(kind==='letter')assert(values[0].startsWith(first[0].toUpperCase()+' · '+first.length+' '),card.q)
  }
  assert.doesNotMatch(card.image||'',/^grid:/)
  if(card.image?.startsWith('flag:'))flags.add(card.image)
  for(const form of game.presentations(card)){
   const prompt=form.prompt||form.q
   const body=clean(prompt), hint=clean(form.hint)
   const key=JSON.stringify([body,form.image])
   assert(!seen.has(key),'Pregunta repetida: '+prompt)
   seen.add(key)
   assert.equal(form.q,card.q)
   assert.equal(form.a,card.a)
   words.push(prompt.split(/\s+/).length)
   assert(prompt.length<=120 && words.at(-1)<=24,prompt)
   assert.doesNotMatch(prompt,/undefined|\bNaN\b|\{lista\}|#inicial|[←↑→↓↔↕]|empieza por |elige entre /)
   assert.doesNotMatch(form.hint,/^empieza por /i)
   const options=[answers[0],...form.wrong].map(clean)
   assert.equal(new Set(options).size,4,prompt)
   assert(options.filter(x=>body.includes(x)).length<2,'Alternativas visibles: '+prompt)
   for(const answer of answers){
    const term=clean(answer.replace(/^(la|el|los|las|un|una) /i,''))
    assert(!body.includes(term),'Solución en el enunciado: '+prompt)
    assert(!hint.includes(term),'Solución en la pista: '+form.hint)
   }
  }
 }
 assert.deepEqual([...flags].sort(),Array.from({length:106},(_,i)=>'flag:'+i).sort())
 assert(readFileSync('docs/sw.js','utf8').includes('./assets/flags.webp'))
 words.sort((a,b)=>a-b)
 console.log('OK:',words.length,'redacciones, mediana',words[Math.floor(words.length/2)],'palabras, p95',words[Math.ceil(words.length*.95)-1],'y máximo',words.at(-1))
}
if (process.argv.includes('--variedad')) {
 // Comparación reproducible contra el barajado simple de las mismas fichas.
 const original=Math.random
 let seed=42604
 Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 function repeated(texts){
  const starts=texts.map(x=>x.toLowerCase().split(/\s+/).slice(0,2).join(' '))
  return starts.filter((s,i)=>s===starts[i-1]).length
 }
 try {
  for(const cat of new Set(bank.map(c=>c.category))){
   for(const level of [0,1,2]){
    let before=0, after=0
    for(let i=0;i<10;i++){
     const rules=game.rules({cats:[cat],level,rounds:100})
     const g=new game.Party({b:{rules,players:[{online:true}]}})
     g.begin(0)
     const simple=game.deck(g.list(),{category:cat,rounds:100})
     before+=repeated(simple.map(x=>x.q))
     after+=repeated(g.cards.map(x=>x.prompt||x.q))
    }
    console.log(cat,level,before,'→',after)
    assert(after<before/2)
   }
  }
 } finally {Math.random=original}
}
{
 const categories=new Set(bank.map(c=>c.category))
 assert.equal(categories.size,15)
 const keys=new Set()
 for(const c of bank){
  const key=JSON.stringify([c.q,c.image])
  assert(!keys.has(key),c.q)
  keys.add(key)
  assert([0,1,2].includes(c.level))
  assert(!/undefined|#inicial/.test(c.q),c.q)
  assert([c.q,c.a,c.hint,...c.wrong].every(x=>typeof x==='string'&&x.trim()),c.q)
  assert.equal(c.wrong.length,3,c.q)
  assert.equal(new Set([c.a,...c.wrong].map(x=>x.trim().toLowerCase())).size,4,c.q)
 }
 for(const cat of categories)for(const level of [0,1,2]){
  const rules=game.rules({cats:[cat],level,rounds:100})
  const g=new game.Party({b:{rules,players:[{id:'p',online:true,name:'A'}]}})
  const pool=g.list()
  assert(new Set(pool.map(c=>c.q)).size>=100,cat+' '+level)
  assert(pool.every(c=>c.category===cat&&c.level===level))
  g.begin(0)
  assert.equal(g.cards.length,100)
  const seen=new Set()
  for(let i=1;i<=100;i++){
   g.advance(i*1000)
   assert.equal(g.b.round,i)
   const c=g.card
   assert.equal(g.b.question,c.prompt||c.q)
   assert.equal(g.b.answer,c.a)
   assert(g.seen.has(c.q))
   assert.doesNotMatch(g.b.question,/undefined|NaN|\{lista\}|#inicial/)
   assert(c.hint && c.wrong.length===3)
   assert.equal(new Set([c.a,...c.wrong].map(x=>x.trim().toLowerCase())).size,4)
   seen.add(JSON.stringify([g.b.question,g.b.picture]))
  }
  assert.equal(seen.size,100)
  if(['Animales','Cultura general','Música'].includes(cat)){
   const kinds=new Set(g.cards.map(c=>c.kind))
   assert(kinds.size>=4,cat+' '+level)
   const first=g.cards.find(c=>c.prompt)
   assert(first)
   const replay=new game.Party({b:{rules,players:g.b.players},blockedQ:[first.q],seen:[g.cards[99].q]})
   replay.begin(0)
   assert(!replay.cards.some(c=>c.q===first.q||c.q===g.cards[99].q))
  }
 }
 console.log('OK:',bank.length,'preguntas, 45 combinaciones de 100 rondas únicas')
}
// Exercise the real client connection path before replacing init for gameplay tests.
{
 assert.doesNotMatch(source,/pulsoBuild:\s*exports\.build,\s*pulsoPolicy/)
 const channel = new EventEmitter()
 let sent = 0
 channel.send = () => sent++
 channel.open = true
 class Peer extends EventEmitter {
   constructor(id,opts){super();this.id=id;this.opts=opts}
   disconnect(){this.disconnected=true;this.open=false;this.emit('disconnected')}
   reconnect(){this.disconnected=false;this.restarts=(this.restarts||0)+1}
   socket = new EventEmitter()
   connect(id) { assert.equal(id, 'pulso-v9-ABC123'); return channel }
   destroy() { this.destroyed = true }
 }
 const modules = {
   'peerjs': {Peer}, './game.ts': game,
   './connection.ts': {Trace: class {
     watch(){} read(){} async sample(){}
     entry(type){return {type,error:{code:type==='peer-unavailable'?'SALA-01':'SIG-03',phase:1,title:type}}}
   }},
   './ice.ts': {retryMode:()=> 'normal', enableGroupedIce(){}}
 }
 const client = {}
 const body = source.split('modules["./net.ts"]=(exports,require)=>{')[1].split('\n};\nmodules[')[0]
 new Function('exports','require','RTCPeerConnection','WebSocket','location',body)(client,k=>modules[k],class {},class {},{hash:''})
 const joining = new client.Room(game.defaults,()=>{},'ABC123','Test',{})
 try {
   joining.peer.emit('open')
   channel.emit('open')
   assert.equal(sent,1)
   assert.equal(joining.trace.phase,3)
   channel.emit('data',{type:'bye',reason:'El anfitrión cerró la sala.'})
   assert(joining.terminal && joining.stopped && !joining.connected)
   assert.equal(joining.board,undefined)
   console.log('OK: direct channel greeting and room closure')
 } finally { joining.stop() }
 for(const policy of ['relay','direct']){
   const guest=new client.Room(game.defaults,()=>{},'ABC123','Test',{})
   try {
     guest.conn=channel
     guest.relay=policy==='direct'
     let retries=0
     guest.init=()=>{retries++}
     guest.receive(channel,{type:'route',policy})
     assert.equal(guest.policy,policy)
     assert.equal(retries,1)
     assert.equal(guest.conn,undefined)
   } finally {guest.stop()}
 }
 const room = new client.Room(game.defaults,()=>{},'','',{})
 try {
   const original=room.code, p=room.peer
   p.open=true
   p.emit('open')
   room.resume()
   const check=room.check
   room.resume()
   assert.equal(room.check,check)
   let closed=false
   p.emit('connection',{peer:check.id,close(){closed=true}})
   assert.ok(closed && check.peer.destroyed && !room.check)
   assert.equal(room.links.size,0)
   room.resume()
   room.check.peer.emit('error',new Error('unreachable'))
   assert.equal(p.restarts,1)
   assert.equal(room.peer,p)
   assert.ok(room.busy && !room.retry)
   p.open=true
   p.emit('open')
   assert.equal(room.code,original)
   assert.ok(!room.busy && room.connected)
   p.disconnect()
   room.resume()
   assert.equal(p.restarts,2)
   assert.equal(room.code,original)
   p.open=true
   p.emit('open')
   const l={last:-20000,c:{open:true,send(m){assert.equal(m.type,'ping')},close(){assert.fail('premature close')}}}
   room.links.set('test',l)
   room.lastTick=-20000
   room.tick()
   room.links.clear()
   assert.ok(l.last>=0)
   room.resume()
   const tester=room.check.peer
   room.stop()
   assert.ok(tester.destroyed)
   console.log('OK: host signaling check, reconnect, stable code and heartbeat grace')
 } finally {room.stop()}
 const departed = new client.Room(game.defaults,()=>{},'ABC123','Test',{})
 try {
   departed.board={stage:'lobby'}
   for(const type of ['peer-unavailable','network',...Array(4).fill('peer-unavailable')]){
     assert(!departed.terminal)
     departed.peer.emit('error',{type})
     if(!departed.terminal)departed.retryNow()
   }
   assert(departed.stopped && departed.terminal && !departed.board)
   console.log('OK: absent host after recovery window')
 } finally {departed.stop()}
 const waiting = new client.Room(game.defaults,()=>{},'ABC123','',{})
 try {
   for(let i=1;i<=7;i++){
     waiting.peer.emit('error',{type:'peer-unavailable'})
     assert.equal(waiting.paused,i===7)
     if(i<7) waiting.retryNow()
   }
   console.log('OK: seven bounded attempts for unavailable host')
 } finally {waiting.stop()}
}
net.Room.prototype.init=function(){clearInterval(this.ticker);this.connected=this.host}
const Direct=new Function('net_ts_1','game_ts_1','saveLocal','sessionStorage','watchTV',source.split('class Direct {').length===2?'return class Direct {'+source.split('class Direct {')[1].split('function label(')[0]:'')(net,game,()=>{},{setItem(){},removeItem(){}},'')
async function call(i,action='poll',params={}){
 if(action==='create'){
 peers={};host=new Direct(params.rules,()=>{},'','');peers[1]=host;return {code:host.code}
 }
 host.net.tick()
 if(action==='join'&&!peers[i]){
 const p=peers[i]=new Direct(game.defaults,()=>{},host.code,params.name||'Anon')
 const channel=new EventEmitter()
 const conn=p.net.conn={open:true,send:m=>channel.emit('data',structuredClone(m))}
 channel.open=true;channel.send=m=>p.net.receive(conn,JSON.parse(JSON.stringify(m)))
 host.net.accept(channel)
 conn.send({type:'hello',scheduled:true,token:p.net.token,tv:params.tv,name:params.name})
 assert(p.synced)
 if(i===2){
 p.call('profile',{face:'🐯',color:game.colors[1]})
 host.call('profile',{face:'🐼',color:game.colors[2]})
 assert.equal(host.b.players[0].face,'🐯');assert.equal(p.b.hostProfile.face,'🐼')
 assert.equal(p.b.players[0].score,undefined)
 }
 }else if(action==='tap'){peers[i].refresh(false);assert(peers[i].tap(peers[i].b))}
 else if(!['poll','join'].includes(action))assert(peers[i].call(action,params),host.issue)
 return {id:peers[i].id,board:peers[i].b}
}
for(const mode of ['classic','team','life','bet','clock','cut']){
 code=(await call(1,'create',{rules:{mode,rounds:6,steal:true,bonus:true,doubleLast:true,golden:true,decider:true}})).code
 const players=[];for(let i=2;i<=5;i++)players.push((await call(i,'join',{name:'User '+i})).id)
 const get=async()=> (await call(1)).board
 async function go(a,i=1,data={}){let b=await get();return (await call(i,a,{turn:b.turn,active:b.active,stage:b.stage,gate:b.gate,...data})).board}
 assert.equal((await go('start')).stage,'count')
 time+=3001;assert.equal((await get()).stage,'read')
 assert((await call(7,'join')).board.spectator)
 for(let n=1;n<=6;n++){
 let b=await get()
 if(b.stage==='bet'){await go('bet',2,{value:1});time+=5000;host.net.tick();time+=5001}
 if((await get()).stage==='final')break
 assert.equal((await go('open')).stage,'open')
 for(let i=2;i<=5;i++){if((await get()).stage==='open'){time+=70;await go('tap',i)}}
 b=await get();assert.equal(b.stage,'judge');assert.equal(b.deadline-time,30000)
 if(n===1){
 assert.equal((await go('pass')).stage,'steal')
 assert.equal((await go('steal',3)).active,players[1])
 assert.equal((await go('undo')).active,players[0])
 }
 b=await go('correct');assert.equal(b.stage,'result');assert(b.winner)
 if(n===1){assert.equal((await go('undo')).stage,'judge');await go('correct')}
 for(let i=2;i<=5;i++)await call(i,'join')
 await go('next')
 }
 let b=await get();assert.equal(b.stage,'final');assert(b.awards.length);assert(b.podium.length)
 assert.equal((await go('rematch')).stage,'count')
 console.log(mode,'OK')
}
code=(await call(1,'create',{rules:{rounds:1,cats:['Mis preguntas'],custom:[{q:'Tres más tres',a:'Seis',wrong:['Uno','Dos','Tres'],hint:'6'}]}})).code
let fetchBoard=async(i=1)=>(await call(i)).board
let act=async(action,i=1,params={})=>{const b=await fetchBoard();return (await call(i,action,{turn:b.turn,stage:b.stage,active:b.active,gate:b.gate,...params})).board}
for(let i=2;i<=4;i++)await call(i,'join',{name:'Amigo '+i})
const tv=(await fetchBoard()).tvKey
await call(6,'join',{tv,watch:true})
await act('start');time+=3000
assert.equal((await fetchBoard(2)).question,'')
assert.equal((await call(6,'poll',{tv})).board.question,'Tres más tres')
assert.equal((await fetchBoard(2)).rules.custom,undefined)
await act('skip');assert((await act('next')).duel)
await act('open');time+=50;await act('tap',2);time+=5000
assert.equal((await fetchBoard()).stage,'judge')
assert((await act('choose')).selecting);await act('aid',1,{kind:'choices'})
assert.equal((await fetchBoard()).help.values.length,4)
assert.equal((await act('correct')).points,1)
await act('report',3,{reason:'Prueba'})
assert.equal((await fetchBoard()).reports.length,1)
assert.equal((await act('next')).stage,'final')
assert.equal((await fetchBoard(2)).podium[0].p.score,1)
await act('restart')
console.log('OK: custom, TV, tiebreak, aid, report, podium')
await call(1,'create',{rules:{}})
const profile={face:'🐱',color:game.colors[3]}
host.call('profile',profile)
for(let i=2;i<=33;i++){
 await call(i,'join',{name:'Invitado '+i})
 if(i===2)host.call("profile",profile)
 peers[i].call('profile',profile)
}
function unique(){
 const list=[host.b.hostProfile,...host.b.players]
 assert.equal(new Set(list.map(x=>x.face+x.color)).size,list.length)
}
unique()
const other={face:'🐱',color:game.colors[4]}
peers[2].call('profile',other)
peers[3].call('profile',other)
assert.equal(host.b.players[0].face,'🐱')
assert.equal(host.b.players[0].color,other.color)
assert(peers[3].net.avatarError)
host.call('profile',other)
assert.equal(host.b.hostProfile.color,profile.color)
peers[3].call('profile',{face:'🐙',color:profile.color})
unique()
assert.equal(host.b.players[1].color,profile.color)
assert.equal(host.b.players[1].face,'🐙')
console.log('OK: 32 players + host, collisions, same animal and same color')
{
 const LocalParty=new Function('game_ts_1',source.slice(source.indexOf('class LocalParty'),source.indexOf("if ('serviceWorker'"))+';return LocalParty')(game)
 for(const count of [1,3]){
  const rules=game.rules({seconds:5,rounds:2,enabled:count===1?[]:['letter'],decider:false})
  const players=['Ana','Luis','Leo'].slice(0,count).map(id=>({id,name:id,online:true}))
  const g=new LocalParty({b:{rules,players}})
  g.begin(1);g.advance(1);g.select('Ana',10)
  assert.equal(g.b.deadline,5010)
  g.tick(5010)
  if(count===3){
   assert.equal(g.b.stage,'read')
   g.select('Ana',5011)
   assert.equal(g.b.active,'')
   g.select('Leo',5020)
   g.pass(5030)
   g.select('Luis',5040)
   g.chooseAid('Luis',5050)
   g.resolveAid('letter',10060)
   g.correct(10080)
   assert.equal(g.player('Luis').score,1)
  }
  assert.equal(g.b.stage,'result')
  g.advance(11000);g.select('Ana',11001);g.correct(11002)
  assert.equal(g.player('Ana').score,2)
  g.advance(11003)
  assert.equal(g.b.stage,'final')
 }
 console.log('OK: offline timer, manual turns, aids, scores and end')
 for(const mode of ['classic','life','team','clock','cut']){
  const rules=game.rules({mode,minutes:1,rounds:10,decider:false,seconds:5,level:1,cats:['Mis preguntas'],
    custom:Array.from({length:10},(_,i)=>({q:'Local '+i,a:'Sí',level:1}))})
  const players=['A','B','C'].map(id=>({id,name:id,online:true}))
  const g=new LocalParty({b:{rules,players}})
  g.begin(1);g.advance(1)
  assert.equal(g.b.answer,'Sí')
  assert.equal(g.cards.length,10)
  if(mode==='clock'){
   g.tick(60001);assert.equal(g.b.stage,'final');continue
  }
  for(let n=0;n<5;n++){
   const t=10+n*100
   g.select('A',t)
   if(mode==='life'&&n>=3)assert.equal(g.b.active,'')
   else g.pass(t+1)
   g.select('B',t+2)
   g.correct(t+3)
   g.advance(t+4)
  }
  if(mode==='life'||mode==='cut')assert.equal(g.eligible(g.player('A')),false)
  if(mode==='team')assert.equal(g.player('A').team,g.player('C').team)
 }
 console.log('OK: offline settings, custom bank, timer, teams and eliminations')
}

{
 const relay=readFileSync('src/relay.js','utf8')
 let ttl=0
 const fake=async()=>Response.json({ttl,iceServers:[{urls:['turn:turn.cloudflare.com:3478'],username:'temporary',credential:'sample'}]})
 const {creditFor,requestRelay,unansweredIce}=new Function('exports','fetch',relay+';return {creditFor,requestRelay,unansweredIce}')({},fake)
 const trace={mode:'normal',answer:true,ice:'checking',stats:{sent:6,received:0}}
 assert.equal(unansweredIce(trace,7999),false)
 assert.equal(unansweredIce(trace,8000),true)
 assert.equal(unansweredIce({...trace,reverse:{stats:{received:1}}},9000),false)
 assert.equal(unansweredIce({...trace,lan:{ice:'connected'}},9000),false)
 await assert.rejects(requestRelay(),e=>e==='TURN-02')
 ttl=1800
 assert.equal((await requestRelay()).iceTransportPolicy,'relay')
 const samples=[60,60,60].map(rtt=>({rtt,time:10}))
 assert.equal(creditFor(samples,100,0),0)
 assert.equal(creditFor(samples,100,15),15)
 assert.equal(creditFor(samples,100,50),30)
 assert.equal(creditFor(samples,10100,50),0)
 assert.equal(creditFor([...samples,{rtt:200,time:10}],100,50),0)
 for(const [cap,stage] of [[0,'judge'],[30,'tie']]){
  const g=new game.Game(game.rules({tie:10,credit:cap}))
  const b=g.b
  b.players=['a','b'].map(id=>({id,online:true,score:0}))
  b.stage='read'
  g.open(100)
  assert(g.hit('a',b.turn,b.gate,300))
  assert.equal(g.hit('b',b.turn,b.gate,b.deadline,30),false)
  assert(g.hit('b',b.turn,b.gate,330,creditFor(samples,330,cap)))
  g.tick(331)
  assert.equal(b.stage,stage)
 }
 console.log('OK: TTL, RTT, jitter, límite y empate compensado')
}
await import('./turn/test.mjs')

{
 const body=source.split('modules["./net.ts"]=(exports,require)=>{')[1].split('Object.defineProperty(exports')[0]
 const {openingLead,latency,creditFor}=new Function('exports','require',body+';return {openingLead,latency,creditFor}')({},()=>({}))
 const samples=rtt=>[rtt,rtt,rtt].map((v,i)=>({rtt:v,time:100+i,delta:5}))
 const links=new Map([['a',{samples:samples(10)}],['b',{samples:samples(240)}]])
 const g=new game.Game(game.rules({credit:100}))
 const b=g.b
 b.players=['a','b'].map(id=>({id,score:0,online:true}))
 b.turn='first'
 b.stage='read'
 assert.equal(game.rules({}).credit,50)
 assert.equal(game.rules({credit:0}).credit,0)
 assert.equal(game.rules({credit:30}).credit,30)
 assert.equal(b.rules.syncMode,'auto')
 assert.equal(openingLead(b,links,200),152)
 b.rules.syncMode='off'
 assert.equal(openingLead(b,links,200),0)
 b.rules.syncMode='precise'
 assert.equal(openingLead(b,links,200),195)
 links.get('b').samples=samples(1600)
 assert.equal(openingLead(b,links,200),450)
 b.rules.syncMode='auto'
 assert.equal(openingLead(b,links,200),250)
 b.tied=['a']
 assert.equal(openingLead(b,links,200),37)
 b.tied=[]
 assert.equal(latency(samples(100),11000).count,0)
 assert.equal(creditFor(samples(440),200,100),100)
 assert.equal(creditFor(samples(150),200,25),25)
 g.open(400)
 const gate=b.gate
 assert.equal(game.buzzerState(b,'a','',399),'blocked')
 assert.equal(g.hit('a',b.turn,gate,399,5),false)
 assert.equal(game.buzzerState(b,'a','',400),'ready')
 g.pause(350);g.pause(1350)
 assert.equal(b.started,1400)
 assert.equal(b.deadline,6400)
 assert.equal(g.hit('a',b.turn,gate,1399),false)
 assert(g.hit('a',b.turn,gate,1605,5))
 assert(g.hit('b',b.turn,gate,1700,100))
 assert.deepEqual(b.queue.map(x=>x.ms),[200,200])
 g.tick(1700)
 assert.equal(b.stage,'tie')
 g.open(2000)
 assert.notEqual(gate,b.gate)
 assert.equal(g.hit('a',b.turn,gate,2010),false)
 assert.equal(g.hit('a',b.turn,b.gate,1999),false)
 console.log('OK: apertura programada, topes, pausa, empate y señales antiguas')
}
