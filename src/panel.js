const paths22={
 free:'M12 12C3-2-3 22 8 16L16 8C27 2 21 26 12 12',
 'Crear preguntas':'M12 3v18M3 12h18',
 life:'M12 21 3 12C-3 4 8 0 12 7 16 0 27 4 21 12Z',
 bet:'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0M3 6v12c0 5 18 5 18 0V6M3 12c0 5 18 5 18 0',
 cut:'M3 4h18L14 13v6l-4 2v-8z',
 golden:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 doubleLast:'M4 4v17M4 4h15l-3 5 3 5H4M8 7l4 4m0-4-4 4',
 bonus:'M12 2c2 6-5 6-3 12 2-1 4-3 5-6 9 8 3 14-2 14S1 16 7 8c0 3 1 3 1 3C8 6 12 6 12 2Z',
 steal:'M3 11h12c4 0 6 3 6 9-3-4-5-4-10-4H9v5L2 13l7-9v7',
 choices:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 time:'M4 3h4l2 5-3 2c1 3 4 6 7 7l2-3 5 2v4C10 25-2 8 4 3Z',
 hint:'M9 17h6c0-4 4-4 4-9a7 7 0 0 0-14 0c0 5 4 5 4 9M10 21h4',
 letter:'M3 20 10 4l7 16M6 14h8M17 4h4m-2 0v7',
 'Cultura general':'M12 6Q6 2 2 4v15q6-2 10 2 4-4 10-2V4Q16 2 12 6v15',
 'Perú':'M4 22V3h17v12H4M10 3v12M15 3v12',
 'Gastronomía':'M3 3v7q3 4 6 0V3M6 3v18M18 21V3q-6 5-5 11h5',
 'Música':'M9 17V6l12-3v12M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 Animales:'M4 11 3 3l6 4h6l6-4-1 8c5 14-21 14-16 0ZM8 12v1m8-1v1m-5 3h2',
 Deportes:'M12 2a10 10 0 1 0 .1 0M12 8l4 3-2 5h-4l-2-5zM12 8V2M8 11 3 9m13 2 5-2M10 16l-3 4m7-4 3 4',
 Geografía:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zm7-3v15m6-12v15',
 Historia:'M2 8 12 2l10 6zM5 11v7m7-7v7m7-7v7M2 21h20',
 'Cine y series':'M3 9h18v12H3zM3 9 2 5l18-3 1 4zM9 13l5 2-5 3z',
 Ciencia:'M8 3h8M10 3v7l-7 10q0 1 2 1h14q2 0 2-1l-7-10V3M7 15h10',
 Internet:'M12 2a10 10 0 1 0 .1 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
 Anime:'M2 6q10 1 20 0v6q-2 12-10 4-8 8-10-4zM6 10l3 2m9-2-3 2',
 'Fútbol':'M2 18V5h20v13M6 5v10m6-10v6m6-6v6M2 10h20m-5 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 Visuales:'M3 3h18v18H3zM3 18l6-6 3 3 4-5 5 6M7 8h1'
}
const logos22={classic:'Gamepad2',team:'Users',clock:'Timer',decider:'Trophy',Todas:'Layers3',Videojuegos:'Gamepad2','Mis preguntas':'Pencil',Mixta:'Shuffle','Fácil':'Check',Media:'Activity','Difícil':'TriangleAlert'}
function symbol22(k,v){
 const d=paths22[k]
 if(d)return H('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,children:H('path',{d})})
 return H(lucide_react_1[logos22[k]||logos22[v]||'Zap'],{})
}
// La opci?n y su resumen comparten color, incluso si cambia el orden en modo local.
const accents22={classic:'#ffdd53',life:'#ff998b',team:'#68efca',clock:'#ceacff',bet:'#ffbd77',cut:'#8edcff',free:'#8edcff',
 Mixta:'#ceacff','Fácil':'#68efca',Media:'#ffdd53','Difícil':'#ff998b',Todas:'#8edcff'}
function tileColor(k){
 const index=categories.indexOf(k)
 const color=accents22[k]||(index>0?['#ff998b','#68efca','#ceacff','#ffdd53','#8edcff'][index%5]:k==='Mis preguntas'?'#ffb4df':null)
 return color?{'--accent':color}:undefined
}
function tiles22(list,chosen,fn){
 return H('div',{className:'options21',children:list.map(([k,v],i)=>{
 const numeric=typeof k==='number'&&!levels.includes(v)&&v!=='Mixta'
 return H('div',{className:'tile21 t'+i%8,style:tileColor(levels.includes(v)||v==="Mixta"?v:k),children:button([
 numeric?H('strong',{className:'number22',children:v}):symbol22(k,v),
 !numeric&&H('span',{children:v}),
 chosen(k)&&H('b',{className:'tick22','aria-hidden':true,children:'✓'})
 ],()=>fn(k),'tileFace',{'aria-pressed':chosen(k)})},k)
 })})
}
function popupBody(title,children){return H('div',{className:'stack toolBody',children})}
function Tool({title,icon,children,help}){
 const [open,set]=R.useState(false),[info,hint]=R.useState(false)
 const close=()=>{set(false);hint(false)}
 return H('div',{className:'tool21',children:[button([icon,title],()=>set(true),'toolBtn'),open&&H(Modal,{title,close,children:[
 help&&H('div',{className:'helper21',children:[button('?',()=>hint(!info),'ask21',{'aria-label':'Ayuda de '+title,'aria-expanded':info}),info&&H('p',{children:help})]}),children,button('Listo',close,'primary')]})]})
}
function Rules({r,close,local,saveOffline}){
 const solo=local==='quick'
 const options=solo?{free:'Libre',classic:'Clásico',clock:'Contrarreloj'}:modes
 const explain=solo?{free:'Avanza sin límite de rondas. Al agotar el banco empieza un nuevo bloque.',classic:'Lee las preguntas y respuestas durante las rondas elegidas.',clock:'Juega hasta que termine el tiempo total o se agoten las rondas.'}:
 local?{...descriptions,life:'Cada participante empieza con tres vidas. Fallar o agotar el tiempo cuesta una vida.',cut:'Cada cinco rondas se elimina a quien tenga menos puntos. En igualdad cuentan los aciertos y después el orden de registro.',team:'Los nombres se reparten por turnos entre Coral y Turquesa. Gana el equipo con más puntos.'}:descriptions
 const [s,change]=R.useState(r.b.rules),[page,go]=R.useState(-1),[tip,show]=R.useState(-1),[err,error]=R.useState('')
 const set=x=>{change({...s,...x,...(s.mode==='free'&&'rounds' in x?{mode:'classic'}:{}),...(x.mode==='free'?{rounds:10}:{})});error('')}
 const [relayStatus,relayResult]=R.useState(null)
 const requiresRelay=!local&&s.network==='relay'
 R.useEffect(()=>{
  if(!requiresRelay){relayResult(null);return}
  let current=true
  net_ts_1.checkRelay().then(message=>{if(current)relayResult(message)})
  return ()=>{current=false}
 },[requiresRelay])
 const changePage=i=>{go(i);show(-1)}
 const flags={golden:'Pregunta dorada ×2',doubleLast:'Última ronda ×2',bonus:'Tres aciertos seguidos +1',steal:'Robo tras un fallo',decider:'Desempate por el primer lugar'}
 if(local)delete flags.steal
 const active=k=>s[k]??(k==='decider'),n=Object.keys(flags).filter(active).length
 const a=s.enabled,c=s.cats,count=available(s),valid=Number.isInteger(s.rounds)&&s.rounds>0&&s.rounds<=400
 const data=[
 ['Modo',modes[s.mode],'Gamepad2','Elige cómo ganar. Cada modo incluye una explicación.'],
 ['Dificultad',levels[s.level]||'Mixta','Signal','Mixta combina los tres niveles de preguntas.'],
 ['Categoría',c.length>1?c.length+' elegidas':c[0]||'Todas','Layers3','Puedes elegir varias categorías o jugar con tus propias preguntas.'],
 ['Reglas especiales',n?n===1?'1 activa':n+' activas':'Ninguna','Zap','Activa premios, robo o desempate. Los puntos dobles no se acumulan.'],
 ['Rondas',s.rounds||'—',null,'Elige de 1 a 400 rondas. Las preguntas no se repiten en la misma partida.'],
 ['Tiempo para responder',s.seconds===60?'1 min':s.seconds+' s',null,'Cada jugador tiene este tiempo cuando le toca responder. Todos tienen 5 segundos para pulsar.'],
 ['Comodines',a.length+' de '+game_ts_1.allAids.length,'Hand','Cada ayuda se usa una vez por jugador y solo una por pregunta. Con ayuda, acertar vale 1 punto.'],
 ['Reglas avanzadas',s.penalty===1&&s.tie===10?'Estándar':'A medida','SlidersHorizontal','Ajusta salidas en falso, empates técnicos y tus preguntas.'],
 ['Mis preguntas','','Pencil','Crea preguntas y guárdalas en este navegador.']]
 if(local){
  data[0][1]=options[s.mode]
  data[0][3]='Elige cómo avanza la partida.'
  data[3][3]='Elige premios y una pregunta de desempate para los líderes.'
  data[5][3]=solo?'El reloj comienza al mostrar la pregunta.':'El reloj comienza al elegir quién responde.'
  if(solo&&s.mode==='free')data[4][1]='Sin límite'
  if(solo)data[6][3]='Selecciona las ayudas que puedes leer en voz alta. Una por pregunta.'
  data[7]=data[8]
  data[7][1]=s.custom.length+' guardadas'
 }
 const choices=tiles22
 const one=(k,list,suffix='')=>choices(list.map(x=>[x,x+suffix]),v=>s[k]===v&&s.mode!=='free',v=>set({[k]:v}))
 const toggle=(list,v)=>list.includes(v)?list.filter(x=>x!==v):[...list,v]
 const ask=i=>button('?',()=>show(tip===i?-1:i),'ask21',{'aria-label':'Ayuda de '+data[i][0],'aria-expanded':tip===i})
 const help=tip>=0&&H('p',{className:'tip21',role:'status',children:data[tip][3]})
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
 main?H('div',{className:'tiles21',children:data.slice(0,8).flatMap(([title,value,icon],i)=>solo&&i===3?[]:[H('div',{className:'tile21 t'+i,style:tileColor([s.mode,data[1][1],c.length>1?null:c[0]||'Todas'][i]),children:[
 button([i===0?symbol22(s.mode,value):i===1?symbol22(value,value):i===2&&c.length===1?symbol22(c[0],value):icon&&H(lucide_react_1[icon],{}),H('strong',{children:value}),H('span',{children:title})],()=>changePage(i),'tileFace'),
 ask(i)]},title),local?tip===i&&help:i%2===1&&tip>=i-1&&tip<=i&&help])}):H('div',{className:'stack edit21',children:[ask(page),help,details()]},page),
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
