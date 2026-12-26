// Solo usa la vista pública recibida del anfitrión.
function TVBoard({r,b}) {
    const {stage,players,teams,paused}=b
    const lobby=stage==='lobby'
    const active=players.find(p=>p.id===b.active)
    const scores=teams||[...players].sort((a,c)=>(c.out||1e6)-(a.out||1e6)||c.score-a.score)
    const [page,rotate]=R.useState(0)
    const pages=Math.ceil(scores.length/6)
    R.useEffect(()=>{
        if(pages<2)return
        const timer=setInterval(()=>rotate(i=>i+1),8000)
        return ()=>clearInterval(timer)
    },[pages])
    const first=pages>1?(page%pages)*6:0
    const status=paused!==undefined?'En pausa':b.preparing?'Prepárate':({
        lobby:'Sala de espera',count:'¡Prepárate!',bet:'Apuestas',read:'Lectura',
        open:'¡Pulsadores abiertos!',tie:'Empate técnico',steal:'¡Oportunidad de robo!',
        judge:'Responde '+(active?.name||''),result:b.note||'Resultado'
    })[stage]||b.mode
    const question=lobby?'Únete con el código':stage==='count'?'La partida va a empezar':
        stage==='bet'?'Elige tu apuesta en el móvil':b.question||'Escucha la pregunta'
    const until=b.deadline||b.limit
    return H('main',{className:'tvBoard',children:[
        H('section',{className:'card tvStage',children:[
            H('div',{className:'tvMeta',children:[b.banner||b.category||b.mode,
                b.round>0&&H('span',{children:'Ronda '+b.round+' / '+b.rules.rounds})]}),
            H('div',{className:'tvPrompt',children:[
                H('h2',{children:question}),
                lobby&&H('strong',{className:'tvCode',children:r.code}),
                b.picture&&H(Picture,{pic:b.picture}),
                stage==='result'&&b.answer&&H('strong',{className:'tvAnswer',children:b.answer})
            ]})
        ]}),
        H('section',{className:'card tvStatus',role:'status',children:status}),
        H('section',{className:'card tvTime',children:[
            H('span',{children:until?(b.deadline?'Tiempo':'Partida'):lobby?'Jugadores':'Modo'}),
            until?H(Clock2,{r,until,paused}):H('strong',{children:lobby?players.filter(p=>p.online).length:b.mode})
        ]}),
        H('aside',{className:'card tvScores',children:[
            H('h2',{children:[lobby?'Participantes':teams?'Equipos':'Marcador',pages>1&&H('small',{children:(first/6+1)+' / '+pages})]}),
            !scores.length&&H('p',{children:'Esperando jugadores…'}),
            ...scores.slice(first,first+6).map(p=>H('div',{className:'tvRow'+(p.id===b.active?' turn':''),children:[
                !teams&&H(Face,{p}),
                H('span',{children:p.name}),
                H('strong',{children:p.online===false?'Sin red':p.out?'Fuera':lobby?'✓':p.score})
            ]},p.id))
        ]})
    ]})
}
