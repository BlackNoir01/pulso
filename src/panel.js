// Orden por filas en settings-3d.webp (8 columnas y 6 filas).
const tileArt=[
 "classic","team","clock","life","bet","cut","free","Mixta",
 "Fácil","Media","Difícil","Todas","Cultura general","Perú","Gastronomía","Música",
 "Animales","Deportes","Geografía","Historia","Cine y series","Ciencia","Internet","Anime",
 "Fútbol","Visuales","Videojuegos","Mis preguntas","Crear preguntas","special","rounds","seconds",
 "aids","advanced","golden","doubleLast","bonus","steal","decider","choices",
 "time","hint","letter"
]
const sharedArt={auto:'advanced',direct:'bonus',relay:'team',off:'cut',precise:'clock'}
function symbol22(k,v){
 const key=typeof k==='number'?v:k
 const index=tileArt.indexOf(sharedArt[key]||key)
 if(index<0)return H(lucide_react_1.Zap,{'aria-hidden':true})
 return H('i',{className:'tileArt','aria-hidden':true,style:{
   backgroundPosition:(index%8)*100/7+'% '+Math.floor(index/8)*20+'%'
 }})
}
// La opción y su resumen comparten color.
const accents22={choices:'#68efca',time:'#ff998b',hint:'#ffdd53',letter:'#8edcff',classic:'#ffdd53',life:'#ff998b',team:'#68efca',clock:'#ceacff',bet:'#ffbd77',cut:'#8edcff',free:'#8edcff',
 Mixta:'#ceacff','Fácil':'#68efca',Media:'#ffdd53','Difícil':'#ff998b',Todas:'#8edcff'}
function tileColor(k){
 const index=categories.indexOf(k)
 const color=accents22[k]||(index>0?['#ff998b','#68efca','#ceacff','#ffdd53','#8edcff'][index%5]:k==='Mis preguntas'?'#ffb4df':null)
 return color?{'--accent':color}:undefined
}
function tiles22(list,chosen,fn){
 return H('div',{className:'options21',children:list.map(([k,v],i)=>{
 const numeric=(typeof k==='number'||/^\d+$/.test(k))&&!levels.includes(v)&&v!=='Mixta'
 return H('div',{className:'tile21 t'+i%8,style:tileColor(levels.includes(v)||v==="Mixta"?v:k),children:button([
 numeric?H('strong',{className:'number22',children:v}):symbol22(k,v),
 !numeric&&H('span',{children:v}),
 chosen(k)&&H('b',{className:'tick22','aria-hidden':true,children:'✓'})
 ],()=>fn(k),'tileFace',{'aria-pressed':chosen(k)})},k)
 })})
}
function AidPicker({usable,select,online=true}){
 const detail={choices:'Una es correcta',time:'45 segundos',hint:'Dato adicional',letter:'Incluye la longitud'}
 return H(jsx_runtime_1.Fragment,{children:[
  H('div',{className:'aidgrid picker',role:'group','aria-label':'Elige un comodín',children:game_ts_1.allAids.map(k=>{
   const disabled=!online||!usable.includes(k)
   return H('button',{type:'button',className:'tileFace',style:tileColor(k),disabled,onClick:select(k),children:[
    symbol22(k),H('strong',{children:game_ts_1.aids[k]}),
    H('small',{children:disabled?'No disponible':detail[k]})
   ]},k)
  })}),
  button('Cancelar y continuar',select(null),'plain')
 ]})
}
function popupBody(title,children){return H('div',{className:'stack toolBody',children})}
function Tool({title,icon,children,help}){
 const [open,set]=R.useState(false)
 const close=()=>set(false)
 return H('div',{className:'tool21',children:[button([icon,title],()=>set(true),'toolBtn'),open&&H(Modal,{title,close,children:[
 help&&H('small',{children:help}),children,button('Listo',close,'primary')]})]})
}
function Rules({r,close,local,saveOffline}){
 const solo=local==='quick'
 const options=solo?{free:'Libre',classic:'Clásico',clock:'Contrarreloj'}:modes
 const explain=solo?{free:'Avanza sin límite de rondas. Al agotar el banco empieza un nuevo bloque.',classic:'Lee las preguntas y respuestas durante las rondas elegidas.',clock:'Juega hasta que termine el tiempo total o se agoten las rondas.'}:
 local?{...descriptions,life:'Cada participante empieza con tres vidas. Fallar o agotar el tiempo cuesta una vida.',cut:'Cada cinco rondas se elimina a quien tenga menos puntos. En igualdad cuentan los aciertos y después el orden de registro.',team:'Los nombres se reparten por turnos entre Coral y Turquesa. Gana el equipo con más puntos.'}:descriptions
 const [s,change]=R.useState(r.b.rules),[page,changePage]=R.useState(-1),[err,error]=R.useState('')
 const set=x=>{change({...s,...x,...(s.mode==='free'&&'rounds' in x?{mode:'classic'}:{}),...(x.mode==='free'?{rounds:10}:{})});error('')}
 const [relayStatus,relayResult]=R.useState(null)
 const requiresRelay=!local&&s.network==='relay'
 R.useEffect(()=>{
  if(!requiresRelay){relayResult(null);return}
  let current=true
  net_ts_1.checkRelay().then(message=>{if(current)relayResult(message)})
  return ()=>{current=false}
 },[requiresRelay])
 const flags={golden:'Pregunta dorada ×2',doubleLast:'Última ronda ×2',bonus:'Tres aciertos seguidos +1',steal:'Robo tras un fallo',decider:'Desempate por el primer lugar'}
 if(local)delete flags.steal
 const active=k=>s[k]??(k==='decider'),n=Object.keys(flags).filter(active).length
 const a=s.enabled,c=s.cats,count=available(s),valid=Number.isInteger(s.rounds)&&s.rounds>0&&s.rounds<=400
 const data=[
 ['Modo',modes[s.mode],'classic'],
 ['Dificultad',levels[s.level]||'Mixta','Mixta','Mixta combina los tres niveles de preguntas.'],
 ['Categoría',c.length>1?c.length+' elegidas':c[0]||'Todas','Todas','Puedes elegir varias categorías o jugar con tus propias preguntas.'],
 ['Reglas especiales',n?n===1?'1 activa':n+' activas':'Ninguna','special','Los puntos dobles no se acumulan.'],
 ['Rondas',s.rounds||'—','rounds','Las preguntas no se repiten en la misma partida.'],
 ['Tiempo para responder',s.seconds===60?'1 min':s.seconds+' s','seconds'],
 ['Comodines',a.length+' de '+game_ts_1.allAids.length,'aids','Cada ayuda se usa una vez por jugador y solo una por pregunta. Con ayuda, acertar vale 1 punto.'],
 ['Reglas avanzadas',s.penalty===1&&s.tie===10?'Estándar':'A medida','advanced'],
 ['Mis preguntas','','Mis preguntas','Crea preguntas y guárdalas en este navegador.']]
 if(local){
  data[0][1]=options[s.mode]
  data[5][3]=solo?'El reloj comienza al mostrar la pregunta.':'El reloj comienza al elegir quién responde.'
  if(solo&&s.mode==='free')data[4][1]='Sin límite'
  if(solo)data[6][3]='Lee la ayuda en voz alta.'
  data[7]=data[8]
  data[7][1]=s.custom.length+' guardadas'
 }
 const choices=tiles22
 const one=(k,list,suffix='')=>choices(list.map(x=>[x,x+suffix]),v=>s[k]===v&&s.mode!=='free',v=>set({[k]:v}))
 const toggle=(list,v)=>list.includes(v)?list.filter(x=>x!==v):[...list,v]
 const details=()=>{
 switch(page){
 case 0:return [choices(Object.entries(options).filter(([k])=>!local||k!=='bet'),k=>s.mode===k,mode=>set({mode})),H('p',{children:explain[s.mode]}),s.mode==='clock'&&label('Duración de partida'),s.mode==='clock'&&one('minutes',[1,2,3,5,10],' min')]
 case 1:return choices([[-1,'Mixta'],...levels.map((v,i)=>[i,v])],k=>(s.level??-1)===k,level=>set({level}))
 case 2:return [choices(['Todas',...categories.slice(1),'Mis preguntas','Crear preguntas'].map(k=>[k,k]),k=>k==='Todas'?!c.length:c.includes(k),k=>k==='Crear preguntas'?changePage(8):set({cats:k==='Todas'?[]:toggle(c,k)}))]
 case 3:return choices(Object.entries(flags),active,k=>set({[k]:!active(k)}))
 case 4:return [solo&&s.mode==='free'&&label('Elegir rondas activa el modo Clásico.'),one('rounds',[5,10,15,20]),label('Otra cantidad (1 a 400)'),H('input',{type:'number','aria-label':'Rondas',inputMode:'numeric',min:1,max:400,value:s.mode==='free'?'':s.rounds,onFocus:e=>e.target.select(),onChange:e=>set({rounds:e.target.value===''?'':+e.target.value})})]
 case 5:return [choices(seconds.map(k=>[k,k===60?'1 min':k+' s']),k=>s.seconds===k,seconds=>set({seconds})),!local&&H('p',{children:'El pulsador se abre durante 5 s.'})]
 case 6:return [choices(Object.entries(game_ts_1.aids),k=>a.includes(k),k=>set({enabled:toggle(a,k)})),a.length?label(solo?'Una ayuda por pregunta':'Máximo por jugador'):label('Sin comodines'),!solo&&!!a.length&&choices(a.map((_,i)=>[i+1,i+1]),v=>v===Math.min(a.length,s.limit??4),limit=>set({limit}))]
 case 7:if(local)return H(Settings,{rules:s,set})
 return [label('Conexión de nuevos jugadores'),
 choices([['auto','Automático'],['direct','Competitivo'],['relay','Compatibilidad']],v=>v===(s.network||'auto'),network=>set({network})),
 H('small',{children:s.network==='direct'?'Solo conexión directa.':s.network==='relay'?'Requiere TURN para entrar.':'Primero directa. Si falla, intenta TURN para ese jugador.'}),
 requiresRelay&&H('small',{role:'status',children:relayStatus===null?'Comprobando TURN…':relayStatus||'TURN disponible.'}),
 label('Sincronización del pulsador'),
 choices([['off','Desactivada'],['auto','Automática'],['precise','Precisa']],v=>v===(s.syncMode||'auto'),syncMode=>set({syncMode})),
 H('small',{children:s.syncMode==='off'?'Cada teléfono abre al recibir la señal.':s.syncMode==='precise'?'Reserva hasta 450 ms para redes variables.':'Todos apuntan al mismo instante. Preparación de hasta 250 ms.'}),
 label('Compensación máxima de latencia'),
 choices([['0','Sin ajuste'],['25','25 ms'],['50','50 ms'],['100','100 ms'],...([15,30].includes(s.credit)?[[String(s.credit),s.credit+' ms']]:[])],v=>+v===(s.credit??50),credit=>set({credit:+credit})),
 H('small',{children:'Descuenta hasta medio ping estable. No cambia el plazo para pulsar.'}),
 label('Penalización por adelantarse'),choices(penalties.map(v=>[v,(v?'−':'')+v+(v===1?' pt':' pts')]),v=>s.penalty===v,penalty=>set({penalty})),H('small',{children:'Adelantarse siempre deja al jugador fuera de la ronda.'}),label('Margen de empate técnico'),one('tie',ties,' ms'),H('small',{children:'Con 0 ms gana la pulsación con menor tiempo ajustado.'}),choices([['Mis preguntas','Mis preguntas · '+s.custom.length]],()=>false,()=>changePage(8))]
 case 8:return H(Settings,{rules:s,set})
 }}
 const main=page===-1
 return H(Modal,{title:main?'Configurar partida':data[page][0],close:main?close:()=>changePage(-1),children:[
 main?H('div',{className:'tiles21',children:data.slice(0,8).map(([title,value,icon],i)=>solo&&i===3?null:H('div',{className:'tile21 t'+i,style:tileColor([s.mode,data[1][1],c.length>1?null:c[0]||'Todas'][i]),children:
 button([symbol22(i===0?s.mode:i===1?value:i===2&&c.length===1?c[0]:icon,value),H('strong',{children:value}),H('span',{children:title})],()=>changePage(i),'tileFace')},title))}):H('div',{className:'stack edit21',children:[data[page][3]&&H('small',{children:data[page][3]}),details()]},page),
 H('small',{className:'count21',role:'status',children:err||(requiresRelay&&(relayStatus===null?'Comprobando TURN…':relayStatus&&relayStatus+' Elige Automático.'))||(!valid?'Elige de 1 a 400 rondas':!count?'Sin preguntas. Revisa los filtros.':count+' preguntas disponibles'+(s.mode!=='free'&&count<s.rounds?' · '+count+' rondas':''))}),
 main?button('Guardar cambios',()=>{const rules={...s,tieConfigured:true,phaseTimeConfigured:true}
 if(local){
  try{saveOffline(rules);close()}catch(e){error(e.message)}
  return
 }
 if(requiresRelay&&relayStatus!=='')return
 if(!r.call('config',{rules}))return error(r.error)
 saveLocal('rules',JSON.stringify(r.b.rules));close()},'primary',{disabled:!count||!valid||(requiresRelay&&relayStatus!=='')}):button('Volver a la configuración',()=>changePage(-1),'primary')
 ]},page)
}
