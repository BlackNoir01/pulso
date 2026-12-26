function pickAvatar(room,b,id,face,color,automatic=false){
 const taken=[room.hostProfile,...b.players].filter(p=>p&&p!==(id==='host'?room.hostProfile:b.players.find(x=>x.id===id)))
 const free=(a,c)=>!taken.some(x=>x.face===a&&x.color===c)
 if(avatars.includes(face)&&colors.includes(color)&&free(face,color))return {face,color}
 if(!automatic)return null
 for(const a of [...new Set([face,...avatars])])if(avatars.includes(a)){
 const c=colors.find(v=>free(a,v))
 if(c)return {face:a,color:c}
 }
 throw Error('No quedan avatares libres')
}
function stateFor(g,user,host,tv,room){
 const b=g.b,p=g.player(user.id),spectator=!host&&!p
 const view=host?{...b}:g.publicView(user.id)
 view.hostProfile=room.hostProfile;view.spectator=spectator;view.tv=tv;view.limit=g.limit;view.mode=modes[b.rules.mode]
 if(!host){
 const {custom,...rest}=b.rules;view.rules=rest
 view.players=b.players.map(x=>({id:x.id,name:x.name,rtt:x.rtt,online:x.online,team:x.team,face:x.face,color:x.color,out:x.out,bench:x.bench,lives:x.lives,...(tv?{score:x.score}:{})}))
 view.bets=undefined
 view.balance=b.stage==='bet'?p?.score:undefined;view.stake=b.bets?.[user.id]||0;view.stolen=p?.stolen
 if(b.stage==='read'&&tv)view.question=b.question
 if(b.stage==='read'&&!tv&&b.picture){view.visualPending=true;view.picture=null}
 if(b.stage==='final'){
 view.podium=b.podium
 const list=table(b)
 if(p)view.myPlace=placement(list,b.rules.mode==='team'?list.find(x=>x.id==='team'+p.team):p)
 }
 }else{
 const standings=table(b);view.leadTie=standings.length>1&&placement(standings,standings[1])===1;view.canUndo=!!g.undo;view.tvKey=room.tv;view.options=g.options(b.active)
 view.reports=room.reports;view.seen=[...g.seen]
 view.watchers=Object.values(room.users).filter(u=>!g.player(u.id)&&u.at>Date.now()-18000).length
 }
 if(b.stage==='bet'){view.answer='';view.question='';view.picture=null;view.category='Apuesta'}
 if(b.rules.mode==='team'&&b.stage!=='lobby'){
 view.teams=table(b)
 if(p&&view.personal)view.personal={...view.personal,title:'Equipo '+teamName[p.team],detail:table(b).find(x=>x.id==='team'+p.team).score+' puntos en equipo'}
 }
 return view
}
function modify(room,g,user,m,host,t){
 let b=g.b,p=g.player(user.id),a=m.action,turn=m.turn===b.turn
 if(a==='leave'){if(p)p.online=false;user.at=0;return}
 if(a==='profile'&&(host||p)&&b.stage==='lobby'){
 const selected=pickAvatar(room,b,host?'host':p.id,m.face,m.color)
 if(!selected)return false
 if(host)room.hostProfile=selected
 else Object.assign(p,selected)
 return true}
 if(a==='name'&&p&&b.stage==='lobby'){const name=clean(m.name,18);if(name&&!b.players.some(x=>x.id!==p.id&&x.name===name))p.name=name;return}
 if(a==='report'&&['result','judge','read','open'].includes(b.stage)&&b.round&&turn&&(host||b.stage==='result')){
 const q=g.card.q;if(!room.reports.some(x=>x.q===q))room.reports.unshift({q,prompt:g.card.prompt,reason:clean(m.reason,90),by:p?.name||'Anfitrión'})
 room.reports=room.reports.slice(0,35);return}
 if(!host){
 if(!p||!turn||b.paused!==undefined)return
 if(a==='tap'){g.hit(p.id,m.turn,m.gate,t);g.tick(t)}
 if(a==='steal')g.steal(p.id,t)
 if(a==='bet'&&b.stage==='bet'&&Number.isInteger(m.value)&&m.value>=0&&m.value<=Math.min(p.score,3))b.bets[p.id]=m.value
 return
 }
 if(a==='dismiss'){room.reports=room.reports.filter(x=>x.q!==m.q);return}
 if(a==='config'&&b.stage==='lobby'){b.rules=rules(m.rules);return}
 if(a==='kick'&&b.stage==='lobby'){
 for(const u of Object.values(room.users))if(u.id===m.id)u.kicked=true
 b.players=b.players.filter(x=>x.id!==m.id);return}
 if(a==='restart'&&b.stage==='final'){
 g.restart();g.duel=null
 for(const u of Object.values(room.users))if(!u.tv&&!u.kicked&&u.name&&Date.now()-u.at<18000&&!g.player(u.id)&&g.b.players.length<32){
 g.b.players.push({id:u.id,name:u.name,score:0,online:true,rtt:null,...pickAvatar(room,g.b,u.id,u.face,u.color,true)})
 }
 return}
 if(a==='start'&&b.stage==='lobby'||a==='rematch'&&b.stage==='final'){g.begin(t);return}
 if(!turn||b.stage!==m.stage||['lobby','final','count'].includes(b.stage))return
 if(a==='undo'&&g.undo){
 const old=g.undo,saved=old.b
 for(const x of saved.players){const current=g.player(x.id);x.online=current.online;x.rtt=current.rtt}
 if(saved.deadline)saved.deadline+=t-old.at
 Object.assign(g,new Party({...old,cards:g.cards,seen:[...g.seen]}));g.undo=null;return}
 if(a==='end'){g.end();return}
 if(a==='pause'&&!b.selecting){g.pause(t);return}
 if(a==='aid'&&b.selecting){g.resolveAid(exports.allAids.includes(m.kind)?m.kind:null,t);return}
 if(b.paused!==undefined)return
 if(a==='open')g.open(t+(m.lead||0))
 if(a==='next'&&b.stage==='result')g.advance(t)
 if(a==='choose'&&b.stage==='judge')g.chooseAid(b.active,t)
 if(['correct','pass','skip'].includes(a)&&!['result','bet'].includes(b.stage)&&b.active===m.active){
 g.undo=structuredClone({...g.pack(),cards:[],seen:[],at:t});delete g.undo.cards;delete g.undo.seen
 if(a==='skip')g.finish();else g[a](t)
 }
}
