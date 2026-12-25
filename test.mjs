import {readFileSync} from 'node:fs'
import {EventEmitter} from 'node:events'
import assert from 'node:assert/strict'
const source=readFileSync('docs/assets/pulso10.js','utf8')
const bank=JSON.parse(source.split('"./questions.json":').pop().slice(0,-3))
let time=100000,host,peers,code
const game={},net={}
function load(name,output){
 const data=source.split('modules["./'+name+'.ts"]=(exports,require)=>{')[1].split('\n};\nmodules[')[0]
 new Function('exports','require','performance','location',data)(output,k=>({'./game.ts':game,'./questions.json':bank,'./connection.ts':{Trace:class{}},'./ice.ts':{prepareAnswer(){}}})[k],{now:()=>time},{protocol:'https:',hash:''})
}
load('game',game);load('net',net)
// Exercise the real client connection path before replacing init for gameplay tests.
{
 const channel = new EventEmitter()
 let sent = 0
 channel.send = () => sent++
 channel.open = true
 class Peer extends EventEmitter {
   socket = new EventEmitter()
   connect(id) { assert.equal(id, 'pulso-v9-ABC123'); return channel }
   destroy() { this.destroyed = true }
 }
 const modules = {
   'peerjs': {Peer}, './game.ts': game,
   './connection.ts': {Trace: class { watch(){} read(){} }},
   './ice.ts': {retryMode:()=> 'normal', enableGroupedIce(){}}
 }
 const client = {}
 const body = source.split('modules["./net.ts"]=(exports,require)=>{')[1].split('\n};\nmodules[')[0]
 new Function('exports','require','RTCPeerConnection','WebSocket',body)(client,k=>modules[k],class {},class {})
 const probe = new client.Room(game.defaults,()=>{},'ABC123','',{},null,true)
 try {
   probe.peer.emit('open')
   channel.emit('open')
   assert.ok(probe.probePassed && probe.stopped && probe.peer.destroyed)
   assert.equal(sent,0)
   console.log('OK: direct channel probe without joining')
 } finally { probe.stop() }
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
 conn.send({type:'hello',token:p.net.token,tv:params.tv,name:params.name})
 assert(p.synced)
 if(i===2){
 p.call('profile',{face:'🐯',color:game.colors[1]})
 host.call('profile',{face:'🐼',color:game.colors[2]})
 assert.equal(host.b.players[0].face,'🐯');assert.equal(p.b.hostProfile.face,'🐼')
 assert.equal(p.b.players[0].score,undefined)
 }
 }else if(action==='tap')assert(peers[i].tap(peers[i].b))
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
