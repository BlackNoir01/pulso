const H=jsx_runtime_1.jsx,R=react_1,readLocal=net_ts_1.read,saveLocal=net_ts_1.save
function stored(k,d){try{return JSON.parse(readLocal(k))??d}catch{return d}}
const watchTV=location.hash.startsWith('#tv=')?location.hash.slice(4):''
function buzzFeedback(seq){try{navigator.vibrate?.(seq)}catch{}}
class Direct {
 constructor(rules,notify,code,name,restore){
 this.host=!code;this.notify=notify
 this.game={options:()=>this.b.options||[],player:id=>this.b.players.find(p=>p.id===id),
 start:()=>this.call('start'),resolveAid:kind=>this.call('aid',{kind}),chooseAid:()=>this.call('choose')}
 for(const k of ['correct','pass','next','open','pause','end','restart','finish'])this.game[k]=()=>this.call(k==='finish'?'skip':k)
 this.net=new net_ts_1.Room(rules,()=>this.refresh(),code,name,undefined,restore)
 this.refresh(false)
 }
 get time(){return this.net.time}
 get code(){return this.net.code}
 get connected(){return this.net.connected}
 get synced(){return this.host||this.net.synced}
 get id(){return this.host?'host':this.net.id}
 get error(){return this.connected?this.issue:this.net.status}
 refresh(redraw=true){
 const n=this.net
 if(!n)return
 if(n.terminal){
  clearTimeout(this.openTimer)
  this.b=this.game.b=undefined
  if(redraw)this.notify()
  return
 }
 if(n.stopped)return
 this.b=this.game.b=this.host?game_ts_1.stateFor(n.game,{id:'host'},true,false,n.room):n.b
 clearTimeout(this.openTimer)
 const view=this.b
 if(view?.stage==='open'&&view.gate&&view.paused===undefined){
  const remaining=view.started-n.time
  if((!this.synced||remaining>0)&&this.shownGate!==view.gate){
   // Keep the previous signal on screen until the common host timestamp.
   const pending={...view,preparing:true,deadline:0}
   if(!this.host){
    pending.stage=view.tied.length?'tie':'read'
    pending.gate=''
    if(!view.tv&&!view.tied.length){
     pending.question=''
     if(view.picture){pending.picture=null;pending.visualPending=true}
    }
   }
   this.b=this.game.b=pending
   if(this.synced)this.openTimer=setTimeout(()=>this.refresh(),Math.max(1,Math.ceil(remaining)))
  }else this.shownGate=view.gate
 }
 if(this.host&&n.connected){
 const b=this.b,stamp=[b.stage,b.turn,b.round,b.gate,b.active,b.paused,b.queue.length,b.early.length,b.players.map(p=>p.id+p.name+p.online+p.face+p.color).join(),b.reports.length]
 if(this.stamp!==stamp.join()||this.dirty){
 this.stamp=stamp.join();this.dirty=false
 clearTimeout(this.timer)
 this.timer=setTimeout(()=>{
 saveLocal('history',JSON.stringify([...n.game.seen]))
 try{sessionStorage.setItem('hostRoom',JSON.stringify({code:n.code,time:n.time,room:n.room,ids:[...n.identities],blocked:[...n.blocked],state:{...n.game.pack(),undo:n.game.undo}}))}catch{}
 },60)
 }
 }
 if(redraw)this.notify()
 }
 call(action,props={}){
 const n=this.net,b=this.b,m={action,stage:b.stage,turn:b.turn,active:b.active,...props}
 if(!this.host)return n.command(m)
 try{
 this.issue=''
 if(action==='profile'){
 const ok=game_ts_1.modify(n.room,n.game,{id:'host'},m,true,n.time)
 n.avatarError=ok?'':'Esa combinación ya está en uso. Elige otra.'
 if(ok){saveLocal('face',props.face);saveLocal('color',props.color)}
 }
 else {
  const t=n.time
  if(action==='open'&&['read','tie'].includes(b.stage))m.lead=n.prepareOpening(t)
  game_ts_1.modify(n.room,n.game,{id:'host'},m,true,t)
 }
 this.dirty=true;n.broadcast();return true
 }catch(e){this.issue=e.message;this.notify();return false}
 }
 tap(b){return this.net.tap(b)}
 kick(id){this.net.kick(id)}
 rename(name){this.net.rename(name)}
 broadcast(){}
 stop(){clearTimeout(this.openTimer);clearTimeout(this.timer);this.net.stop();if(this.host)sessionStorage.removeItem('hostRoom')}
}
function label(text){return H('div',{className:'label',children:text})}
function button(text,onClick,cls='',props={}){return H('button',{type:'button',className:cls,onClick,children:text,...props})}
function fold(title,children){return H('details',{className:'fold',children:[H('summary',{children:title}),H('div',{className:'stack inset',children})]})}
function select(value,items,onChange){return H('select',{value,onChange:e=>onChange(e.target.value),children:Object.entries(items).map(([k,v])=>H('option',{value:k,children:v},k))})}
function Settings({rules:r,set}){
 const [draft,edit]=R.useState({q:'',a:'',hint:'',level:1}),custom=r.custom||[],cats=r.cats||[]
 const fields=[['q','Pregunta'],['a','Respuesta'],['hint','Pista opcional'],['wrong','3 alternativas falsas separadas por |']]
 return H('div',{className:'stack settings2',children:[
 ...[
 H('small',{children:'Guarda los cambios para usarlas en este navegador. Para jugar solo con ellas, selecciona Mis preguntas en categorías.'}),
 ...fields.map(([k,placeholder])=>H('input',{placeholder,'aria-label':placeholder,maxLength:k==='q'?200:k==='wrong'?270:90,value:draft[k]||'',onChange:e=>edit({...draft,[k]:e.target.value})},k)),
 tiles22(levels.map((v,i)=>[i,v]),i=>i===draft.level,level=>edit({...draft,level})),
 button('Añadir pregunta',()=>{set({custom:[...custom,{...draft,q:draft.q.trim(),a:draft.a.trim(),wrong:(draft.wrong||'').split('|').map(x=>x.trim()).filter(Boolean).slice(0,3)}]});edit({q:'',a:'',level:1})},'good',{disabled:!draft.q.trim()||!draft.a.trim()||custom.length>=60}),
 ...custom.map((x,i)=>button(x.q+' · Quitar',()=>set({custom:custom.filter((_,j)=>j!==i)}),'plain'))]]})}
function available(r){const excluded=stored('blocked',[]);return [...questions_json_1.default,...(r.custom||[])].filter(c=>matches(c,r)&&!excluded.includes(c.q)).length}
function Profile({r,me}){
 const free=(a,c)=>![r.b.hostProfile,...r.b.players].some(p=>p!==me&&p.face===a&&p.color===c)
 const choose=(face,color)=>r.call('profile',{face,color})
 const names=['Amarillo','Verde','Rosa','Azul','Lila','Naranja']
 const option=a=>free(a,me.color)?me.color:colors.find(c=>free(a,c))
 return popupBody('Tu avatar y color',[
 H('div',{className:'avatar22',children:H(Face,{p:me})}),
 H('div',{className:'palette',children:avatars.map(a=>button(a,()=>choose(a,option(a)),'',{disabled:!option(a),'aria-pressed':a===me.face}))}),
 H('div',{className:'palette',children:colors.map((c,i)=>button(!free(me.face,c)?'×':c===me.color?'✓':'',()=>choose(me.face,c),'',{disabled:!free(me.face,c),'aria-pressed':c===me.color,'aria-label':names[i]+(!free(me.face,c)?' ocupado':''),style:{background:c,color:'#211530'}}))}),
 H('small',{role:'status',children:r.net.avatarError||'Los colores con × ya están en uso con este animal.'})])
}
function Face({p}){return p?H('span',{className:'face2',style:{background:p.color},children:p.face||'⚡'}):null}
function TVLink({r,b}){
 const url=location.origin+location.pathname+'?sala='+r.code+'#tv='+b.tvKey
 return popupBody('Pantalla de TV · '+b.watchers+' espectadores',[
 H('div',{className:'tvInvite',children:[
  H('small',{role:'status',children:b.watchers===1?'1 espectador':b.watchers+' espectadores'}),
  H(qrcode_react_1.QRCodeSVG,{value:url,size:240,marginSize:4,level:'M',title:'Código QR para abrir la pantalla de TV'}),
  H('span',{children:'Escanea el QR para ver la partida y el marcador. Comparte el enlace solo con espectadores.'}),
  H('a',{href:url,target:'_blank',rel:'noopener',children:'Abrir pantalla de TV'})
 ]}),
 button('Copiar enlace de TV',async e=>{const t=e.currentTarget;try{await navigator.clipboard.writeText(url);t.textContent='Copiado'}catch{prompt('Enlace',url)}})])
}
function Reports({r,b}){
 return popupBody('Preguntas reportadas · '+b.reports.length,[
 !b.reports.length&&H('p',{children:'No hay preguntas reportadas.'}),
 ...b.reports.map(x=>H('div',{children:[H('b',{children:x.prompt||x.q}),H('p',{children:x.by+' · '+x.reason}),button('Excluir en próximas salas',()=>{saveLocal('blocked',JSON.stringify([...new Set([...stored('blocked',[]),x.q])]));r.call('dismiss',{q:x.q})}),button('Descartar',()=>r.call('dismiss',{q:x.q}),'plain')]},x.q)),
 button('Restablecer preguntas excluidas',e=>{saveLocal('blocked','[]');e.currentTarget.textContent='Restablecidas'},'plain')])
}
function Report({r,compact=false}){
 const [sent,set]=R.useState(false)
 return button(compact?[H(lucide_react_1.Flag,{'aria-hidden':true}),sent?'Enviado':'Reportar']:sent?'Reporte enviado':'Reportar pregunta',async()=>{const reason=prompt('¿Qué está mal o resulta ambiguo?');if(reason?.trim())set(await r.call('report',{reason}))},compact?'reportAction':'plain',{disabled:sent})
}
function Clock2({r,until,paused}){
 const [,paint]=R.useState(0);R.useEffect(()=>{const id=setInterval(()=>paint(n=>n+1),150);return()=>clearInterval(id)},[])
 const s=Math.max(0,Math.ceil((until-(paused??r.time))/1000))
 return H('strong',{className:'clock2',children:s>59?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):s+' s'})
}
function Scene({r,b}){
 const me=b.players.find(p=>p.id===r.id)
 const bet=b.stage==='bet',count=b.stage==='count',steal=b.stage==='steal'
 const blocked=!me||me.out||me.bench
 return H('main',{className:'room narrow',children:H('section',{className:'card center stack',children:[
 label(b.spectator?'Espectador':me?.out?'Eliminado':b.mode),
 H('h2',{children:count?'¡Prepárate!':bet?'Apuesta tus puntos':steal?'¡Oportunidad de robo!':b.stage==='lobby'?'Sala de espera':b.question||'Escucha la pregunta'}),
 b.picture&&H(Picture,{pic:b.picture}),b.deadline>0&&H(Clock2,{r,until:b.deadline}),
 bet&&!blocked&&H('div',{className:'choices',children:Array.from({length:Math.min(3,Math.max(0,b.balance))+1},(_,i)=>button(i+' pts',()=>r.call('bet',{value:i}),'',{'aria-pressed':b.stake===i}))}),
 bet&&H('p',{children:'Si aciertas, ganas lo apostado. Si no, lo pierdes. Si no eliges, apuestas cero.'}),
 steal&&!blocked&&!b.stolen&&!b.done.includes(r.id)&&!b.early.includes(r.id)&&button('¡Robar turno!',()=>r.call('steal'),'primary'),
 b.active&&H('h2',{children:'Responde '+b.players.find(p=>p.id===b.active)?.name}),
 b.stage==='result'&&H('p',{children:b.note+' · '+b.answer}),
 b.stage==='open'&&H('strong',{children:'¡Pulsadores abiertos!'}),
 r.host&&b.canUndo&&button('Deshacer decisión',()=>r.call('undo')),
 b.spectator&&H('small',{children:'Estás viendo la partida. Podrás jugar cuando el anfitrión vuelva a la sala de espera.'})
 ]})})
}
function Picture({pic}){
 if(pic.startsWith('flag:')){
  const index=Number(pic.slice(5))
  return H('div',{className:'visual2 countryFlag',role:'img','aria-label':'Bandera nacional',style:{
   backgroundPosition:(index%10)*100/9+'% '+Math.floor(index/10)*10+'%'
  }})
 }
 if(pic.startsWith('grid:'))return H('div',{className:'puzzleGrid',children:pic.slice(5)});if(pic.startsWith('badge'))return H('svg',{className:'visual2',viewBox:'0 0 70 70',children:H('path',{d:badges2[+pic.slice(5)][1],fill:'none',stroke:'currentColor',strokeWidth:5,strokeLinecap:'round',strokeLinejoin:'round'})});return pic==='logo'?H('img',{className:'visual2',src:'./bolt.svg',alt:'Logotipo'}):H('div',{className:'visual2',children:pic})}
function Info2({r,b}){
 const me=b.players.find(p=>p.id===r.id)
 return H('div',{className:'info2',children:[b.banner&&H('strong',{children:b.banner}),b.limit>0&&H(Clock2,{r,until:b.limit}),
 b.rules.mode==='life'&&me&&'❤️ '+me.lives,b.teams&&(me?'Equipo '+teamName[me.team]:b.teams.map(t=>t.name+' '+t.score).join(' · ')),
 b.visualPending&&H('div',{className:'visual2',children:'?'}),b.picture&&H(Picture,{pic:b.picture}),b.removed&&'Sale de la partida: '+b.removed]})
}
function Awards({b}){
 return b.awards?.length?fold('🏅 Reconocimientos',b.awards.map(a=>H('div',{className:'award2',children:[H('strong',{children:a.title}),H('span',{children:a.names+' · '+a.value})]},a.title))):null
}
function Theme(){
 const [theme,set]=R.useState(readLocal('theme')||'Clásico')
 const wins=+readLocal('games')||0
 return H('div',{children:[label('Tema · '+wins+' partidas terminadas'),select(theme,{Clásico:'Clásico',...(wins>=1?{Mar:'Mar'}:{}),...(wins>=3?{Fuego:'Fuego'}:{})},v=>{document.documentElement.dataset.theme=v;saveLocal('theme',v);set(v)}),H('small',{children:'Mar se desbloquea con 1 partida y Fuego con 3.'})]})
}
document.documentElement.dataset.theme=readLocal('theme')
