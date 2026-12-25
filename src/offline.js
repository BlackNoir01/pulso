// Manual turns have no network gate or reaction-time ranking.
class LocalParty extends game_ts_1.Party {
    assign(now, reason) {
        const b=this.b
        if (b.players.some(p=>!b.done.includes(p.id))) {
            b.stage='read'
            b.active=''
            b.deadline=0
            b.help=undefined
            b.note=reason
        } else this.finish('Tiempo o turnos agotados')
    }
    select(id,now) {
        const b=this.b
        if (b.stage!=='read'||b.done.includes(id)||!this.player(id)) return
        b.queue.push({id,ms:0,group:b.queue.length})
        super.assign(now)
    }
}
if ('serviceWorker' in navigator && location.protocol!=='file:')
    navigator.serviceWorker.register('./sw.js').catch(()=>{})

function Offline({exit}) {
    const [mode,setMode]=R.useState('menu'), [names,roster]=R.useState([])
    const [draft,edit]=R.useState(''), [seconds,time]=R.useState(30)
    const [rounds,length]=R.useState(10), [aids,toggle]=R.useState(true)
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
        const rules=game_ts_1.rules({seconds,rounds:single?400:rounds,enabled:single||!aids?[]:game_ts_1.allAids,decider:false})
        const players=(single?['Anfitrión']:names).map((name,i)=>({name,id:'p'+i,online:true}))
        const g=new LocalParty({b:{rules,players}})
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
    const choices=(values,value,set,suffix)=>H(Choices,{values,value,set,suffix})
    const page=(...items)=>el('main',items,{className:'localGame stack'})
    const back=()=>{play(null);setMode('menu');warn('')}
    if(mode==='menu')return page(panel(
        title('Sin conexión'),note('Un solo teléfono para toda la partida.'),
        primary('Pregunta rápida',()=>start(true)),
        note('Toca para ver la pregunta e iniciar el reloj. Sin marcador.'),
        btn('Con participantes',()=>setMode('players'),'join'),
        note('Elige quién pulsó primero y califica cada respuesta.'),
        note('Tiempo por respuesta'),choices(secondsList(),seconds,time,' s'),
        note(ready?'Listo para jugar sin internet en este navegador.':'Para volver sin internet, espera a que termine la descarga.'),
        btn('Volver al inicio',exit,'plain')))
    function secondsList(){return [5,10,15,30,60]}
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
        note('Preguntas'),choices([5,10,15],rounds,length,''),
        note('Tiempo por respuesta'),choices(secondsList(),seconds,time,' s'),
        btn('Comodines · '+(aids?'Sí':'No'),()=>toggle(!aids)),
        btn('Empezar partida',()=>start(false),'primary',names.length<2),
        names.length<2&&note('Añade al menos dos participantes.'),btn('Volver',back,'plain')))
    const action=fn=>()=>{
        const t=Date.now()
        if(!game.tick(t))fn(t)
        refresh(t)
    }
    const final=b.stage==='final', result=b.stage==='result', paused=b.paused!==undefined
    const scores=!quick&&panel(title(final?'Resultado final':'Posiciones'),
        ...[...b.players].sort((a,c)=>c.score-a.score).map(p=>el('div',[p.name,el('strong',p.score+' pts')],{className:'row'})))
    if(final)return page(scores,primary('Revancha',()=>start(false)),btn('Editar participantes',()=>play(null)),btn('Volver al inicio',exit))
    const next=action(t=>{
        game.advance(t)
        if(quick){
            if(game.b.stage==='final')return start(true)
            game.select('p0',t)
        }
    })
    const left=Math.max(0,Math.ceil((b.deadline-(b.paused??now))/1000))
    const calling=b.answerLeft!==undefined
    const active=game.player(b.active)
    const controls=b.stage==='read'?
        [title(b.done.length?'¿Quién sigue?':'¿Quién pulsó primero?'),
         row(...b.players.filter(p=>!b.done.includes(p.id)).map(p=>primary(p.name,action(t=>game.select(p.id,t)))))]:result?
        [note(b.winner?game.player(b.winner).name+' · +'+b.points+' pts':b.note),
         title(b.answer),primary(!quick&&b.round===b.rules.rounds?'Ver resultados':'Siguiente pregunta',next)]:
        [!quick&&title(active.name),
         el('strong',(calling?'Llamada · ':'')+left+' s',{className:'localClock'}),
         b.help&&note([game_ts_1.aids[b.help.kind],...b.help.values].join(' · ')),
         b.selecting?row(...game.options(b.active).map(k=>btn(game_ts_1.aids[k],action(t=>game.resolveAid(k,t)))),btn('Cancelar',action(t=>game.resolveAid(null,t)))):
         [btn(paused?'Continuar':'Pausar',action(t=>game.pause(t))),
          !paused&&!calling&&(quick?
            [primary('Ver respuesta',action(()=>game.finish('Respuesta'))),btn('Siguiente pregunta',next)]:
            [row(primary('Correcto',action(t=>game.correct(t))),btn('Incorrecto',action(t=>game.pass(t)))),
             !!game.options(b.active).length&&btn('Comodín',action(t=>game.chooseAid(b.active,t)),'join')])]]
    return page(panel(note('Pregunta '+b.round+(quick?'':' de '+b.rules.rounds)+' · '+b.category),
        b.picture&&H(Picture,{pic:b.picture}),
        title(b.question),...controls,
        !quick&&!paused&&!result&&btn('Cerrar pregunta',action(()=>game.finish('Sin aciertos')),'plain')),
        scores,btn('Salir',()=>{if(quick||confirm('¿Salir y borrar los puntos?'))back()},'plain'))
}
