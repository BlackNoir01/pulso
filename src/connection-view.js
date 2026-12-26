function ConnectionView({ r, leave }) {
    const h = jsx_runtime_1.jsx;
    const last = r.failures.at(-1);
    const failed = r.paused && last;
    const [slow, setSlow] = react_1.useState(false);
    react_1.useEffect(() => {
        if (r.terminal || r.paused) return;
        setSlow(false);
        const timer = setTimeout(() => setSlow(true), 6500);
        return () => clearTimeout(timer);
    }, [r.terminal, r.paused]);
    const frame = children => h('main', {className:'room narrow',
        children:h('section',{className:'card stack center connection',children})});
    if (r.terminal) return frame([
        h('h2',{children:'Sala cerrada'}), h('p',{children:r.status}),
        h('button',{onClick:leave,children:'Volver al inicio'})
    ]);
    const title = r.board ? 'Recuperando partida…' : r.host ? 'Creando sala…' : 'Entrando a la sala…';
    const phase = last?.error.phase;
    const mismatch = !r.host && r.trace.answer && r.trace.hostBuild !== ice_ts_1.build;
    const technical = /^(SIG-|ICE-|TURN-|WEB-)/.test(last?.error.code || '');
    const problem = technical ? 'No pudimos conectar' : last?.error.title;
    const advice = !technical ? last?.error.help :
        phase === 2 ? 'Prueba con otra red o abre el enlace en otro navegador.' :
        last.error.code.startsWith('WEB-') ? 'Abre Pulso en un navegador actualizado.' :
        'Comprueba tu conexión a internet y vuelve a intentarlo.';
    const help = failed ? advice : slow || last ?
        phase === 1 && !r.host ? 'Pide al anfitrión que mantenga Pulso abierto. Seguimos intentando conectar.'
        : 'Está tardando un poco más. Seguimos intentando conectar.' : '';
    return frame([
        failed ? h(lucide_react_1.WifiOff,{'aria-hidden':true}) :
            h('img',{src:'./bolt.svg',alt:'',width:40,height:44}),
        h('h2',{'aria-live':'polite',children:failed ? problem : title}),
        !failed && h('div',{className:'connectingTrack','aria-hidden':true}),
        h('p',{role:'status',children:help}),
        mismatch && h('p',{children:'Antes de otra partida, usen la misma versión de Pulso y el nuevo QR.'}),
        last && !r.busy && h('button',{className:failed?'primary':'plain',onClick:()=>r.retryNow(),
            children:failed?'Reintentar conexión':'Reintentar ahora'}),
        h('button',{className:'plain',onClick:leave,children:failed && !r.host?'Volver y revisar el código':'Cancelar'}),
        failed && needsBrowserHelp(last) && !r.host && !r.board && !r.tv && !location.hash.startsWith('#tv=') &&
            h(SwitchBrowser,{room:r}),
        last && h('details',{className:'linkDetails',children:[
            h('summary',{children:'Detalles técnicos'}),
            technical && h('p',{children:last.error.title+'. '+last.error.help}),
            h('small',{children:'Intento '+r.attempt+' · '+last.error.code+' · Pulso v2.62'+
                (r.trace.answer?' · '+connection_ts_1.hostVersion(r.trace.hostBuild):'')}),
            h('div',{className:'stages','aria-label':'Último intento fallido',
                children:connection_ts_1.stages.slice(0,r.host?1:r.probe?3:4).map((label,i)=>
                    h('div',{className:i<phase?'passed':i===phase?'failed':'',children:[
                        h('span',{children:label}),h('b',{children:i<phase?'Listo':i===phase?'Falló':'Pendiente'})
                    ]},label))}),
            h(ServiceCheck,{room:r})
        ]})
    ]);
}
