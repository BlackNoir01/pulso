const fail=error=>{throw Error(error)}
const clean=(s,n=22)=>typeof s==='string'?s.trim().slice(0,n):''
function rules(input={}){
 const r={...exports.defaults,...input}
 if(![5,10,15,30,60].includes(r.seconds)||![0,10,15,30,50].includes(r.tie)||![0,1,2].includes(r.penalty))fail('Revisa las reglas')
 r.network=['auto','direct','relay'].includes(r.network)?r.network:'auto'
 r.syncMode=['off','auto','precise'].includes(r.syncMode)?r.syncMode:'auto'
 r.credit=[0,15,25,30,50,100].includes(r.credit)?r.credit:50
 r.buzzSeconds=5
 r.mode=Object.hasOwn(modes,r.mode)?r.mode:'classic'
 r.minutes=[1,2,3,5,10].includes(r.minutes)?r.minutes:3
 r.cats=Array.isArray(r.cats)?r.cats.filter(v=>typeof v==='string').slice(0,30):[]
 if(!Array.isArray(r.enabled))r.enabled=exports.allAids;else r.enabled=r.enabled.filter(k=>exports.allAids.includes(k))
 r.category=r.cats.join(' · ')||exports.defaults.category
 r.rounds=Math.max(1,Math.min(400,parseInt(r.rounds)||10))
 r.custom=(r.custom||[]).slice(0,60).map(x=>({q:clean(x.q,200),a:clean(x.a,90),hint:clean(x.hint,120),category:'Mis preguntas',level:+x.level||0,wrong:(x.wrong||[]).map(w=>clean(w,90)).filter(Boolean).slice(0,3)})).filter(x=>x.q&&x.a)
 if(JSON.stringify(r).length>48000)fail('Reduce las preguntas personalizadas')
 return r
}
const teamName=['Coral','Turquesa']
const live=p=>!p.out&&!p.bench
const online=p=>live(p)&&p.online
const mean=p=>p.stats?.count?p.stats.sum/p.stats.count:Infinity
function awardList(players){
 const badges=[]
 function give(title,score,unit='',min=1,low=false){
 const eligible=players.map(p=>({p,v:score(p)})).filter(x=>Number.isFinite(x.v)&&x.v>=min).sort((a,b)=>low?a.v-b.v:b.v-a.v)
 const top=eligible[0];if(!top)return
 badges.push({title,names:eligible.filter(x=>x.v===top.v).map(x=>x.p.name).join(' · '),value:top.v+unit})
 }
 give('⚡ El Relámpago',p=>p.stats?.fast,' ms',0,true)
 give('🧠 El Cerebrito',p=>p.stats?.hits)
 give('🔥 Imparable',p=>p.stats?.best)
 give('🐢 La Tortuga',p=>Math.round(mean(p)),' ms',0)
 give('🚨 El Impaciente',p=>p.stats?.early)
 give('🍀 El Suertudo',p=>p.stats?.helped)
 give('📈 La Remontada',p=>p.stats?.climb,' puestos')
 give('🎯 El Preciso',p=>{const t=p.stats,n=t?.hits+t?.miss;return n>=3?Math.round(100*t.hits/n):NaN},' %',0)
 return badges
}
function table(b){
 const team=b.rules.mode==='team'
 if(team)return teamName.map((name,i)=>({id:'team'+i,name,score:b.players.filter(p=>p.team===i).reduce((s,p)=>s+p.score,0)})).sort((a,b)=>b.score-a.score)
 return [...b.players].sort((a,c)=>(c.out||1e6)-(a.out||1e6)||c.score-a.score)
}
function placement(list,p){return 1+list.findIndex(x=>x.score===p.score&&x.out===p.out)}
function finalTable(b){
 const list=table(b)
 return list.map(p=>({p:{id:p.id,name:p.name,score:p.score},place:placement(list,p)})).filter(x=>x.place<=3)
}
class Party extends Game {
 constructor(state){
 super(state.b.rules);Object.assign(this,state)
 this.feedback=new Map(state.feedback||[]);this.used=new Map(state.used||[]);this.seen=new Set(state.seen||[])
 }
 pack(){return {...this,feedback:[...this.feedback],used:[...this.used],seen:[...this.seen],pool:[],undo:null}}
 get card(){return this.cards[this.b.round-1]}
 list(){return [...bank,...this.b.rules.custom].filter(c=>matches(c,this.b.rules)&&!this.blockedQ?.includes(c.q))}
 begin(now){
 const b=this.b,r=b.rules
 if(!b.players.some(p=>p.online))fail('Espera a tus amigos')
 if(['team','cut','life'].includes(r.mode)&&b.players.filter(p=>p.online).length<2)fail('Se necesitan dos jugadores conectados')
 const all=this.list()
 if(!all.length)fail('Selecciona otra categoría o dificultad')
 this.cards=deck(all,{category:exports.defaults.category,rounds:all.length}).sort((a,b)=>Number(this.seen.has(a.q))-Number(this.seen.has(b.q))).slice(0,r.rounds)
 if(this.cards.some(c=>this.seen.has(c.q)))all.forEach(c=>this.seen.delete(c.q))
 r.rounds=this.cards.length
 this.gold=r.golden?1+Math.floor(Math.random()*Math.max(1,r.rounds-(r.doubleLast?1:0))):0
 this.b.players=b.players.filter(p=>p.online).map((p,i)=>({id:p.id,name:p.name,face:p.face,color:p.color,online:true,rtt:p.rtt,team:i%2,score:0,lives:3}))
 this.used.clear();this.feedback.clear();this.undo=null;this.duel=null;this.group=0;this.tail=[];this.limit=0
 this.b={...empty(r),players:b.players,stage:'count',deadline:now+3000}
 }
 advance(now){
 const b=this.b,r=b.rules
 if(b.round>=this.cards.length||(['life','cut'].includes(r.mode)&&b.players.filter(live).length<=1)||this.duel)return this.resolve(now)
 if(!b.round&&r.mode==='clock')this.limit=now+r.minutes*60000
 this.deal(now)
 }
 deal(now){
 const old=this.b;old.stage='result';super.next()
 const b=this.b,r=b.rules
 this.undo=null
 b.picture=this.card.image;b.mult=!this.duel&&((r.doubleLast&&b.round===r.rounds)||b.round===this.gold)?2:1
 b.duel=!!this.duel
 b.banner=this.duel?'Desempate final':b.mult===2?(b.round===r.rounds&&r.doubleLast?'Última ronda · ×2':'Pregunta dorada · ×2'):''
 b.bets={}
 if(r.mode==='bet'&&!b.duel&&b.players.some(p=>p.online&&p.score>0)){b.stage='bet';b.deadline=now+10000}
 }
 resolve(now){
 const b=this.b, list=table(b),top=list.filter(p=>placement(list,p)===1)
 if(top.length>1&&b.rules.decider!==false){
 const ids=top.map(p=>p.id)
 const tied=b.players.filter(p=>!p.out&&ids.includes(b.rules.mode==='team'?'team'+p.team:p.id))
 if(tied.filter(p=>p.online).length>=2&&(!b.rules.mode||b.rules.mode!=='team'||new Set(tied.filter(p=>p.online).map(p=>p.team)).size===2)){
 this.duel=ids;this.limit=0
 for(const p of b.players)p.bench=!tied.includes(p)
 const pool=this.list(),fresh=pool.filter(x=>!this.seen.has(x.q)),source=fresh.length?fresh:pool
 if(source.length){this.cards=this.cards.slice(0,b.round);this.cards.push(source[Math.floor(Math.random()*source.length)]);this.deal(now);return}
 }}
 this.end()
 }
 end(){this.limit=0;this.undo=null;for(const p of this.b.players)p.bench=false;super.end();this.b.awards=awardList(this.b.players);this.b.podium=finalTable(this.b)}
 options(id){return super.options(id).filter(k=>k!=='choices'||this.card.wrong?.length===3).filter(k=>k!=='hint'||this.card.hint)}
 hit(id,turn,gate,now,credit=0){
 let p=this.player(id);if(!p||!live(p))return false
 const ok=super.hit(id,turn,gate,now,credit)
 if(ok&&!gate)this.life(p)
 if(ok&&gate){const s=this.stats(p);s.fast=Math.min(s.fast??Infinity,Math.max(0,Math.round(now-this.b.started-credit)))}
 return ok
 }
 life(p){if(this.b.rules.mode==='life'&&!this.duel&&--p.lives<=0)p.out=this.b.round}
 pass(now){
 const b=this.b,p=this.player(b.active)
 if(!p||b.stage!=='judge'||b.paused!==undefined||b.answerLeft!==undefined)return
 this.life(p)
 if(b.rules.steal&&!b.duel&&b.players.some(x=>online(x)&&!x.stolen&&x.id!==p.id&&!b.early.includes(x.id)&&!b.done.includes(x.id))){
 this.stats(p).miss++;b.done.push(p.id);b.active='';b.help=undefined;b.stage='steal';b.deadline=now+3000;return
 }
 super.pass(now)
 }
 steal(id,now){
 const b=this.b,p=this.player(id)
 if(b.stage!=='steal'||!p||!online(p)||p.stolen||b.done.includes(id)||b.early.includes(id))return
 p.stolen=true;b.active=id;b.stage='judge';b.deadline=now+b.rules.seconds*1000
 b.queue=b.queue.filter(x=>x.id!==id);b.queue.unshift({id,ms:0,rob:true,group:-1})
 }
 finish(note){
 const b=this.b
 if(['result','final'].includes(b.stage))return
 const winner=this.player(b.winner)
 if(winner){
 const s=this.stats(winner)
 if(b.help)s.helped=(s.helped||0)+1
 const extra=(b.mult-1)*b.points+(b.rules.bonus&&!b.duel&&((s.streak||0)+1)%3===0?1:0)
 winner.score+=extra;b.points+=extra
 }
 for(const p of b.players){
 const stake=b.bets?.[p.id]||0;p.score+=stake*(p===winner?1:-1)
 if(p===winner)b.points+=stake
 }
 if(b.rules.mode==='cut'&&!b.duel&&b.round%5===0){
 const alive=b.players.filter(live).sort((a,b)=>a.score-b.score||(a.stats?.hits||0)-(b.stats?.hits||0)||mean(b)-mean(a))
 if(alive.length>1){alive[0].out=b.round;b.removed=alive[0].name}
 }
 super.finish(note)
 const list=table(b)
 for(const p of b.players){
 const stats=this.stats(p);stats.best=Math.max(stats.best||0,stats.streak||0)
 const pos=b.rules.mode==='team'?placement(list,list.find(x=>x.id==='team'+p.team)):placement(list,p)
 stats.worst=Math.max(stats.worst||0,pos);stats.climb=Math.max(stats.climb||0,stats.worst-pos)
 if(p.out)this.feedback.set(p.id,{place:pos,title:'Has quedado fuera',detail:'Puedes seguir viendo la partida.'})
 }
 }
 tick(t){
 const b=this.b
 if(b.paused!==undefined||b.stage==='final')return false
 if(this.limit&&t>=this.limit){
 this.limit=0;if(!['result','count'].includes(b.stage))this.finish('¡Tiempo agotado!')
 this.resolve(t);return true}
 if(b.stage==='count'&&t>=b.deadline){this.advance(t);return true}
 if(b.stage==='bet'&&t>=b.deadline){b.stage='read';b.deadline=0;return true}
 if(b.stage==='steal'&&t>=b.deadline){this.assign(t,'Sin aciertos');return true}
 return super.tick(t)
 }
 pause(t){if(this.b.paused!==undefined&&this.limit)this.limit+=t-this.b.paused;super.pause(t)}
}
