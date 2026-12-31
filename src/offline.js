// Manual turns have no network gate or reaction-time ranking.
class LocalParty extends game_ts_1.Party {
    eligible(p) {
        return p&&!p.out&&!p.bench&&!this.b.done.includes(p.id)
    }
    assign(now, reason) {
        const b=this.b
        if (b.players.some(p=>this.eligible(p))) {
            b.stage='read'
            b.active=''
            b.deadline=0
            b.help=undefined
            b.note=reason
        } else this.finish('Tiempo o turnos agotados')
    }
    select(id,now) {
        const b=this.b
        if (b.stage!=='read'||!this.eligible(this.player(id))) return
        b.queue.push({id,ms:0,group:b.queue.length})
        super.assign(now)
    }
}
let registration,checking=false,updateStatus='',updateReady=false
const notifyInstall=()=>window.dispatchEvent(new Event('pulso-install'))
function checkVersion(){
    navigator.serviceWorker.controller?.postMessage('pulso-version')
}
async function checkUpdate(){
    if(!registration||checking)return
    checking=true
    updateStatus='Buscando actualizaciones…'
    notifyInstall()
    try{
        if(!navigator.onLine)throw new Error()
        await registration.update()
        if(!updateReady)updateStatus=registration.installing?'Descargando actualización…':'No hay cambios disponibles.'
        checkVersion()
    }catch{
        updateStatus='No se pudo comprobar la versión. Inténtalo con conexión.'
    }finally{
        checking=false
        notifyInstall()
    }
}
if ('serviceWorker' in navigator && location.protocol!=='file:'){
    const workers=navigator.serviceWorker
    workers.addEventListener('controllerchange',checkVersion)
    workers.addEventListener('message',e=>{
        if(e.source!==workers.controller||!e.data?.pulsoVersion)return
        updateReady=e.data.pulsoVersion!=='__PULSO_CACHE__'
        if(updateReady)updateStatus='Nueva versión lista.'
        else if(!checking&&!registration?.installing&&updateStatus==='Descargando actualización…')updateStatus=''
        notifyInstall()
    })
    workers.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
        registration=reg
        const watch=()=>{
            const worker=reg.installing
            if(!worker)return
            worker.addEventListener('statechange',()=>{
                if(worker.state==='redundant'){
                    updateStatus='Actualización incompleta. Vuelve a buscar en unos minutos.'
                    notifyInstall()
                }
            })
        }
        watch()
        reg.addEventListener('updatefound',watch)
        checkVersion()
        notifyInstall()
        const resume=()=>{
            if(!document.hidden&&!updateReady&&!reg.installing&&!checking)
                reg.update().catch(()=>{})
        }
        document.addEventListener('visibilitychange',resume)
        window.addEventListener('online',resume)
    }).catch(()=>{})
}

// El modo de arranque pertenece a esta ventana. Instalar desde una pestaña
// o entrar manualmente en pantalla completa no la convierte en una PWA.
const appWindow = navigator.standalone === true ||
    matchMedia('(display-mode: standalone), (display-mode: minimal-ui), (display-mode: window-controls-overlay)').matches ||
    (matchMedia('(display-mode: fullscreen)').matches && !document.fullscreenElement && !document.webkitFullscreenElement)
let installEvent,installed=appWindow
window.addEventListener('beforeinstallprompt',e=>{
    e.preventDefault()
    installEvent=e
    window.dispatchEvent(new Event('pulso-install'))
})
window.addEventListener('appinstalled',()=>{
    installed=true
    window.dispatchEvent(new Event('pulso-install'))
})
function InstallPulso(){
    const [,refresh]=R.useReducer(n=>n+1,0)
    const [help,setHelp]=R.useState(false)
    R.useEffect(()=>{
        window.addEventListener('pulso-install',refresh)
        refresh()
        return ()=>window.removeEventListener('pulso-install',refresh)
    },[])
    const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1
    return H('div',{className:'installPulso',children:[
        updateStatus&&H('small',{role:'status',children:updateStatus}),
        registration&&H('button',{type:'button',className:updateReady?'primary':'plain',disabled:checking,
            onClick:updateReady?()=>location.reload():checkUpdate,
            children:updateReady?'Actualizar ahora':'Buscar actualizaciones'}),
        !installed&&H('button',{type:'button',className:'plain',onClick:async()=>{
            if(!installEvent)return setHelp(!help)
            const prompt=installEvent
            installEvent=null
            try{await prompt.prompt()}catch{setHelp(true)}
        },children:'Instalar Pulso'}),
        !installed&&help&&H('small',{children:apple?'En Safari, toca Compartir → Añadir a pantalla de inicio → Añadir.':'En el menú del navegador busca Instalar aplicación o Añadir a pantalla de inicio. También puedes jugar aquí.'})
    ]})
}

function LocalAnswer({answer}) {
    const [visible,toggle]=R.useState(false)
    const label=visible?'Ocultar respuesta':'Mostrar respuesta'
    const icon=H('svg',{viewBox:'0 0 24 24',width:24,height:24,fill:'none',stroke:'currentColor',
        strokeWidth:2,strokeLinecap:'round','aria-hidden':true,children:[
            H('path',{d:'M2 12Q12 -4 22 12Q12 28 2 12Z'}),
            H('circle',{cx:12,cy:12,r:3}),
            visible&&H('path',{d:'M3 3L21 21'})
        ]})
    return H('div',{className:'localAnswer',children:[
        H('div',{children:[H('small',{children:'Respuesta'}),
            H('h2',{'aria-live':'polite',children:visible?answer:'••••••'})]}),
        H('button',{type:'button','aria-label':label,title:label,onClick:()=>toggle(!visible),children:icon})
    ]})
}

function Offline({exit}) {
    const [mode,setMode]=R.useState('menu'), [names,roster]=R.useState([])
    const [draft,edit]=R.useState(''), [dialog,configure]=R.useState('')
    const [settings,update]=R.useState(()=>({
        quick:{...game_ts_1.rules(),mode:'free',...stored('quick241',{})},
        players:{...game_ts_1.rules({decider:false}),...stored('players241',{})},
        custom:stored('localQuestions',preferences().custom||[])
    }))
    function save(input){
        const rules=game_ts_1.rules(input)
        if(input.mode==='free')rules.mode='free'
        const {custom,...rest}=rules
        saveLocal(dialog+'241',JSON.stringify(rest))
        saveLocal('localQuestions',JSON.stringify(custom))
        update({...settings,[dialog]:rest,custom})
        warn('')
    }
    const config=key=>({...settings[key],custom:settings.custom})
    const editor=dialog&&H(Rules,{local:dialog,r:{b:{rules:config(dialog)}},saveOffline:save,close:()=>configure('')})
    const [game,play]=R.useState(null), [now,refresh]=R.useState(Date.now)
    const [ready,cache]=R.useState(false), [error,warn]=R.useState('')
    const quick=mode==='quick', b=game?.b
    R.useEffect(()=>{
        navigator.serviceWorker?.ready.then(()=>cache(true))
    },[])
    R.useEffect(()=>{
        if(!game)return undefined
        const timer=setInterval(()=>{
            const t=Date.now()
            if(game.tick(t)) tone(240)
            refresh(t)
        },200)
        return ()=>clearInterval(timer)
    },[game])
    R.useEffect(()=>{window.scrollTo(0,0)},[b?.round,b?.stage,b?.active,b?.selecting])
    function start(single) {
        unlock()
        const input=config(single?'quick':'players')
        const free=input.mode==='free'
        if(!available(input))return warn('Sin preguntas. Revisa las categorías y la dificultad.')
        const rules=game_ts_1.rules({...input,rounds:free?400:input.rounds,tie:0,penalty:0,steal:false,
            decider:!single&&input.decider!==false})
        const players=(single?[{name:'Anfitrión'}]:names).map((profile,i)=>({...profile,id:'p'+i,online:true}))
        const g=new LocalParty({b:{rules,players},blockedQ:stored('blocked',[])})
        const t=Date.now()
        g.begin(t)
        g.advance(t)
        if(single)g.select('p0',t)
        setMode(single?'quick':'players')
        play(g)
        refresh(t)
    }
    const el=(tag,children,props={})=>H(tag,{...props,children})
    const btn=(label,onClick,className='',disabled=false)=>el('button',label,{type:'button',onClick,className,disabled})
    const primary=(label,fn)=>btn(label,fn,'primary')
    const row=(...items)=>el('div',items,{className:'localRow'})
    const note=s=>el('p',s,{className:'muted'})
    const title=s=>el('h2',s)
    const panel=(...items)=>el('section',items,{className:'card stack'})

    const page=(...items)=>el('main',[...items,editor],{className:'localGame stack'})
    function summary(key){
        const x=settings[key]
        return [x.mode==='free'?'Libre':modes[x.mode],x.mode==='clock'&&x.minutes+' min',x.mode!=='free'&&x.rounds+' rondas',x.seconds+' s',levels[x.level]||'Mixta'].filter(Boolean).join(' · ')
    }
    const back=()=>{play(null);setMode('menu');warn('')}
    if(mode==='menu')return page(panel(
        title('Jugar sin conexión'),note('Un teléfono para toda la partida.'),
        el('section',[
            el('div',[
                primary([H(lucide_react_1.Zap,{}),'Pregunta rápida'],()=>start(true)),
                button(H(lucide_react_1.SlidersHorizontal,{'aria-hidden':true}),()=>configure('quick'),'quickSettings',
                    {'aria-label':'Configurar pregunta rápida',title:'Configurar pregunta rápida'})
            ],{className:'quickActions'}),
            note('Toca el ojo para mostrar la respuesta. Sin marcador.'),
            note(summary('quick')),error&&note(error)
        ],{className:'quickMode','aria-label':'Pregunta rápida'}),
        btn([H(lucide_react_1.Users,{}),'Con participantes'],()=>setMode('players'),'participants'),
        note('Elige quién pulsó primero y califica cada respuesta.'),
        
        el('p',ready?'Disponible sin internet en este navegador.':'Espera a que termine la descarga antes de desconectarte.',{className:'cacheNote',role:'status'}),
        btn('Volver al inicio',exit,'plain')))

    function add(e){
        e.preventDefault()
        const name=draft.trim()
        if(!name||names.some(n=>n.name.toLowerCase()===name.toLowerCase()))return warn('Usa un nombre diferente.')
        if(names.length>=32)return
        const pool=game_ts_1.avatars.flatMap(face=>game_ts_1.colors.map(color=>({face,color})))
            .filter(a=>!names.some(n=>n.face===a.face&&n.color===a.color))
        const fresh=pool.filter(a=>!names.some(n=>n.face===a.face))
        const choices=fresh.length?fresh:pool
        roster([...names,{name,...choices[Math.floor(Math.random()*choices.length)]}]);edit('');warn('')
        e.currentTarget.elements[0].focus()
    }
    if(!game)return page(panel(title('Participantes · '+names.length+'/32'),
        el('form',[H('input',{'aria-label':'Nombre del participante',placeholder:'Nombre',maxLength:18,value:draft,onChange:e=>edit(e.target.value)}),
            el('button','Añadir',{disabled:!draft.trim()||names.length>=32})],{onSubmit:add,className:'localRow'}),
        error&&note(error),row(...names.map(n=>button([H(Face,{p:n}),el('span',n.name),H(lucide_react_1.X,{'aria-hidden':true})],()=>roster(names.filter(x=>x!==n)),'profileKey',{'aria-label':'Quitar a '+n.name}))),
        note(summary('players')),
        settings.players.mode==='team'&&teamName.map((n,i)=>note(n+' · '+names.filter((_,j)=>j%2===i).map(p=>p.name).join(', '))),
        btn([H(lucide_react_1.SlidersHorizontal,{}),'Configurar partida'],()=>configure('players'),'join'),
        btn('Empezar partida',()=>start(false),'primary',names.length<2),
        names.length<2&&note('Añade al menos dos participantes.'),btn('Volver',back,'plain')))
    const action=fn=>()=>{
        const t=Date.now()
        if(!game.tick(t))fn(t)
        refresh(t)
    }
    const final=b.stage==='final', result=b.stage==='result', paused=b.paused!==undefined
    const free=quick&&settings.quick.mode==='free'
    const team=b.rules.mode==='team', life=b.rules.mode==='life'
    const standings=team?teamName.map((name,i)=>{
        const members=b.players.filter(p=>p.team===i)
        return {name:name+' · '+members.map(p=>p.name).join(', '),score:members.reduce((v,p)=>v+p.score,0)}
    }):[...b.players]
    const sorted=standings.sort((a,c)=>(c.out||1e6)-(a.out||1e6)||c.score-a.score)
    const scores=!quick&&el('section',[!final&&title('Puntuaciones'),
        ...sorted.map(p=>el('div',[
            el('span',1+sorted.findIndex(x=>x.score===p.score&&x.out===p.out),{className:'avatar',style:{background:p.color||'var(--gold)',color:'#201533'}}),
            el('strong',[p.face&&p.face+' ',p.name,p.out?' · Fuera':life?' · ♥ '+p.lives:''],{className:'grow'}),
            el('strong',p.score+' pts',{className:'score'})
        ],{className:'player'+(activePlayer(p)?' leading':'')}))],{className:'localScores'+(final?'':' card')})
    function activePlayer(p){return b.active&&p.id===b.active}
    const answer=H(LocalAnswer,{answer:b.answer},b.turn)
    if(final&&!quick)return H(FinalPodium,{b,host:true,local:[
        el('details',[el('summary','Resultados de todos'),scores],{className:'stats'}),primary('Revancha',()=>start(false)),btn('Editar participantes',()=>play(null)),btn('Volver al inicio',exit,'plain')
    ]})
    if(final)return page(panel(title('Fin de partida'),note(b.round+' preguntas'),el('h2',b.question,{className:'question'}),answer),
        primary('Jugar otra vez',()=>start(true)),btn('Volver',back),btn('Volver al inicio',exit,'plain'))
    const next=action(t=>{
        if(quick)game.used.clear()
        game.advance(t)
        if(quick){
            if(free&&game.b.stage==='final')return start(true)
            game.select('p0',t)
        }
    })
    const nextLabel=quick&&!free&&b.round===b.rules.rounds?'Terminar':'Siguiente pregunta'
    const total=game.limit?Math.max(0,Math.ceil((game.limit-(b.paused??now))/1000)):0
    const calling=b.answerLeft!==undefined
    const active=game.player(b.active)
    const reading=b.stage==='read'
    if(b.selecting)return page(el('section',[
        el('div','Tiempo en pausa · '+Math.ceil((b.deadline-b.paused)/1000)+' s',{className:'eyebrow'}),
        title(quick?'Elige un comodín':'Comodín para '+active.name),
        !quick&&el('p','Con ayuda, el acierto vale 1 punto.'),
        H(AidPicker,{usable:game.options(b.active),select:kind=>action(t=>game.resolveAid(kind,t))})
    ],{className:'card stack center'}))
    const aid=!result&&!reading&&!calling&&!!active&&!!game.options(b.active).length&&
        btn([symbol22('aids'),'Comodín'],action(t=>game.chooseAid(b.active,t)),'wildcard')
    const controls=reading?
        [title(b.done.length?'¿Quién sigue?':'¿Quién pulsó primero?'),
         row(...b.players.filter(p=>game.eligible(p)).map(p=>btn([H(Face,{p}),p.name+(team?' · '+teamName[p.team]:'')],action(t=>game.select(p.id,t)),'profileKey')))]:result?
        quick?[note('Tiempo agotado'),primary(nextLabel,next)]:[
         b.winner?title([H(Face,{p:game.player(b.winner)}),game.player(b.winner).name+' · +'+b.points+' pts']):note(b.note),
         primary(b.duel?'Finalizar':b.round===b.rules.rounds?'Ver resultados':'Siguiente pregunta',next)]:
        [!quick&&el('div',calling?'Llamada en curso':'Turno de responder',{className:'eyebrow'}),
         !quick&&title([H(Face,{p:active}),active.name]),
         b.help&&note([game_ts_1.aids[b.help.kind],...b.help.values].join(' · ')),
         paused?primary('Continuar',action(t=>game.pause(t))):
         [aid,!calling&&(quick?primary(nextLabel,next):H(Verdict,{b,g:game,pass:action(t=>game.pass(t)),correct:action(t=>game.correct(t))}))]]
    return page(panel(el('div',[el('span',b.duel?'Desempate':'Ronda '+b.round+(free?'':' de '+b.rules.rounds)),el('span',b.category)],{className:'row meta'}),
        !reading&&!result&&H(RoundTimer,{b,now:b.paused??now}),
        b.banner&&!b.duel&&title(b.banner),
        !!game.limit&&note('Partida · '+Math.floor(total/60)+':'+String(total%60).padStart(2,'0')),
        b.picture&&H(Picture,{pic:b.picture}),
        el('h2',b.question,{className:'question'}),
        answer,
        ...controls,
        !paused&&!result&&el('div',[
            !quick&&btn([roundIcon('M5 5l10 7-10 7z M19 5v14'),'Omitir'],action(()=>game.finish('Sin aciertos')),'skipAction'),
            !reading&&btn([roundIcon('M8 5v14 M16 5v14'),'Pausar'],action(t=>game.pause(t)),'pauseAction')
        ],{className:'roundTools'})),
        scores,btn('Salir',()=>{if(quick||confirm('¿Salir y borrar los puntos?'))back()},'plain'))
}
