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
if ('serviceWorker' in navigator && location.protocol!=='file:')
    navigator.serviceWorker.register('./sw.js').catch(()=>{})

function Offline({exit}) {
    const [mode,setMode]=R.useState('menu'), [names,roster]=R.useState([])
    const [draft,edit]=R.useState(''), [dialog,configure]=R.useState('')
    const [settings,update]=R.useState(()=>({
        quick:stored('quick241',{...game_ts_1.rules(),mode:'free'}),
        players:stored('players241',game_ts_1.rules({decider:false})),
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
    R.useEffect(()=>{window.scrollTo(0,0)},[b?.round,b?.stage,b?.active])
    function start(single) {
        unlock()
        const input=config(single?'quick':'players')
        const free=input.mode==='free'
        if(!available(input))return warn('Sin preguntas. Revisa las categorías y la dificultad.')
        const rules=game_ts_1.rules({...input,rounds:free?400:input.rounds,tie:0,penalty:0,steal:false,
            decider:!single&&input.decider!==false})
        const players=(single?['Anfitrión']:names).map((name,i)=>({name,id:'p'+i,online:true}))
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
        title('Sin conexión'),note('Un solo teléfono para toda la partida.'),
        el('section',[
            el('div',[
                primary('Pregunta rápida',()=>start(true)),
                button(H(lucide_react_1.SlidersHorizontal,{'aria-hidden':true}),()=>configure('quick'),'quickSettings',
                    {'aria-label':'Configurar pregunta rápida',title:'Configurar pregunta rápida'})
            ],{className:'quickActions'}),
            note('Pregunta y respuesta visibles desde el inicio. Sin marcador.'),
            note(summary('quick')),error&&note(error)
        ],{className:'quickMode','aria-label':'Pregunta rápida'}),
        btn('Con participantes',()=>setMode('players'),'join'),
        note('Elige quién pulsó primero y califica cada respuesta.'),
        
        note(ready?'Listo para jugar sin internet en este navegador.':'Para volver sin internet, espera a que termine la descarga.'),
        btn('Volver al inicio',exit,'plain')))

    function add(e){
        e.preventDefault()
        const name=draft.trim()
        if(!name||names.some(n=>n.toLowerCase()===name.toLowerCase()))return warn('Usa un nombre diferente.')
        roster([...names,name]);edit('');warn('')
        e.currentTarget.elements[0].focus()
    }
    if(!game)return page(panel(title('Participantes · '+names.length+'/32'),
        el('form',[H('input',{placeholder:'Nombre',maxLength:18,value:draft,onChange:e=>edit(e.target.value)}),
            el('button','Añadir',{disabled:!draft.trim()||names.length>=32})],{onSubmit:add,className:'localRow'}),
        error&&note(error),row(...names.map(n=>btn(n+' ×',()=>roster(names.filter(x=>x!==n))))),
        note(summary('players')),
        settings.players.mode==='team'&&teamName.map((n,i)=>note(n+' · '+names.filter((_,j)=>j%2===i).join(', '))),
        btn('Configurar partida',()=>configure('players'),'join'),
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
    const scores=!quick&&panel(title(final?'Resultado final':'Posiciones'),
        ...standings.sort((a,c)=>(c.out||1e6)-(a.out||1e6)||c.score-a.score).map(p=>
            el('div',[p.name+(p.out?' · Fuera':life?' · ♥ '+p.lives:''),el('strong',p.score+' pts')],{className:'row'})))
    if(final)return page(quick?panel(title('Fin de partida'),note(b.round+' preguntas'),title(b.question),note('Respuesta · '+b.answer)):scores,
        primary(quick?'Jugar otra vez':'Revancha',()=>start(quick)),btn(quick?'Volver': 'Editar participantes',quick?back:()=>play(null)),btn('Volver al inicio',exit))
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
    const left=Math.max(0,Math.ceil((b.deadline-(b.paused??now))/1000))
    const calling=b.answerLeft!==undefined
    const active=game.player(b.active)
    const controls=b.stage==='read'?
        [title(b.done.length?'¿Quién sigue?':'¿Quién pulsó primero?'),
         row(...b.players.filter(p=>game.eligible(p)).map(p=>primary(p.name+(team?' · '+teamName[p.team]:''),action(t=>game.select(p.id,t)))))]:result?
        quick?[note('Tiempo agotado'),primary(nextLabel,next)]:[note(b.winner?game.player(b.winner).name+' · +'+b.points+' pts':b.note),
         title(b.answer),primary(b.duel?'Finalizar':b.round===b.rules.rounds?'Ver resultados':'Siguiente pregunta',next)]:
        [!quick&&title(active.name),
         el('strong',(calling?'Llamada · ':'')+left+' s',{className:'localClock'}),
         b.help&&note([game_ts_1.aids[b.help.kind],...b.help.values].join(' · ')),
         b.selecting?row(...game.options(b.active).map(k=>btn(game_ts_1.aids[k],action(t=>game.resolveAid(k,t)))),btn('Cancelar',action(t=>game.resolveAid(null,t)))):
         [btn(paused?'Continuar':'Pausar',action(t=>game.pause(t))),
          !paused&&!calling&&(quick?
            [primary(nextLabel,next),!!game.options(b.active).length&&btn('Comodín',action(t=>game.chooseAid(b.active,t)),'join')]:
            [row(primary('Correcto',action(t=>game.correct(t))),btn('Incorrecto',action(t=>game.pass(t)))),
             !!game.options(b.active).length&&btn('Comodín',action(t=>game.chooseAid(b.active,t)),'join')])]]
    return page(panel(note((b.duel?'Desempate':'Pregunta '+b.round+(free?'':' de '+b.rules.rounds))+' · '+b.category),
        b.banner&&!b.duel&&title(b.banner),
        !!game.limit&&note('Partida · '+Math.floor(total/60)+':'+String(total%60).padStart(2,'0')),
        b.picture&&H(Picture,{pic:b.picture}),
        title(b.question),
        quick&&el('div',[el('small','Respuesta'),title(b.answer)],{className:'localAnswer'}),
        ...controls,
        !quick&&!paused&&!result&&btn('Cerrar pregunta',action(()=>game.finish('Sin aciertos')),'plain')),
        scores,btn('Salir',()=>{if(quick||confirm('¿Salir y borrar los puntos?'))back()},'plain'))
}
