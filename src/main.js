const categories = [game_ts_1.defaults.category, ...new Set(questions_json_1.default.map(q => q.category))];
const lengths = [5, 10, 15], seconds = [5, 10, 15, 30, 60], ties = [0, 10, 15, 30, 50], penalties = [0, 1, 2];
const invite = new URLSearchParams(location.search).get('sala')?.toUpperCase() || '';
const valid = (s) => s.length === 6 && [...s].every(c => game_ts_1.codeChars.includes(c));
function preferences() {
    try {
        const s = JSON.parse((0, net_ts_1.read)('rules')); if(s && !s.tieConfigured && s.tie===30)s.tie=10;
        if(s){s.buzzSeconds=5;if(!s.cats)s.cats=s.category===categories[0]?[]:[s.category]}
        if(s && !s.phaseTimeConfigured && s.seconds===10)s.seconds=30;
        if ((Array.isArray(s.cats)||categories.includes(s.category)) && Number.isInteger(s.rounds) && s.rounds>0 && s.rounds<=400 && seconds.includes(s.seconds) && ties.includes(s.tie) && penalties.includes(s.penalty))
            return s;
    }
    catch { }
    return game_ts_1.defaults;
}
let audio;
function unlock() {
    try {
        audio ??= new AudioContext();
        if (audio.state === 'suspended')
            void audio.resume();
    }
    catch { }
}
function tone(freq, duration = .12) {
    if (!audio || (0, net_ts_1.read)('sound') === 'off')
        return;
    const a = audio, o = a.createOscillator(), g = a.createGain();
    o.frequency.value = freq;
    o.type = 'sine';
    g.gain.setValueAtTime(.13, a.currentTime);
    g.gain.exponentialRampToValueAtTime(.001, a.currentTime + duration);
    o.connect(g);
    g.connect(a.destination);
    o.start();
    o.stop(a.currentTime + duration);
}
function Modal({ title, close, children }) {
    const ref = (0, react_1.useRef)(null);
    (0, react_1.useEffect)(() => { const d = ref.current; if (d.showModal)
        d.showModal();
    else
        d.setAttribute('open', ''); }, []);
    return (0, jsx_runtime_1.jsx)("dialog", { ref: ref, onCancel: close, "aria-label": title, onClick: e => { if (e.target === ref.current)
            close(); }, children: (0, jsx_runtime_1.jsxs)("div", { className: "stack", children: [(0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("h2", { children: title }), (0, jsx_runtime_1.jsx)("button", { type:"button", className: "icon", "aria-label": "Cerrar", onClick: close, children: (0, jsx_runtime_1.jsx)(lucide_react_1.X, {}) })] }), children] }) });
}
function Choices({ values, value, set, suffix = '', prefix = '' }) {
    return (0, jsx_runtime_1.jsx)("div", { className: "choices", children: values.map(v => (0, jsx_runtime_1.jsxs)("button", { type: "button", "aria-pressed": v === value, onClick: () => set(v), children: values===seconds && v===60 ? '1 min' : [v ? prefix : '', v, suffix] }, v)) });
}
function HostAccess({net, lobby}) {
    const offline = net.offline || navigator.onLine === false;
    const down = offline || net.retry || net.peer?.destroyed;
    const pending = net.check || net.busy || !net.peer?.open;
    const label = offline ? 'Sin red' : down ? 'Acceso interrumpido' :
        pending ? 'Verificando acceso…' : 'Sala disponible';
    return H('aside',{className:'roomAccess',children:[
        H('strong',{role:'status',className:down?'down':pending?'pending':'ready',children:label}),
        lobby && H('span',{children:'Mantén Pulso visible y la pantalla encendida para recibir jugadores.'}),
        down && H('span',{children:offline?'Vuelve a conectarte a Internet.':'Reintentando con el mismo código…'}),
        down && !offline && H('button',{type:'button',className:'plain',disabled:!!net.check || net.busy,
            onClick:()=>net.resume(),children:'Recuperar acceso'})
    ]});
}
function Home({ start }) {
    const [scanning,scan]=R.useState(false)
    const [scanned,confirmCode]=R.useState(false)
    const nameInput=R.useRef(null)
    function enterRoom(roomCode) {
        const player=name.trim()
        if(!valid(roomCode) || !player)return
        net_ts_1.save('name',player)
        start(rules,roomCode,player)
    }
    const onRead=value=>{
        scan(false)
        if(name.trim())return enterRoom(value)
        setCode(value)
        confirmCode(true)
        requestAnimationFrame(()=>nameInput.current?.focus())
    }
    const [offline,local]=R.useState(false)
    const [join, switchTo] = (0, react_1.useState)(!!location.search&&!!invite);
    const [rules] = (0, react_1.useState)(preferences);
    const [code, setCode] = (0, react_1.useState)(location.search?invite.slice(0, 6):''), [name, setName] = (0, react_1.useState)((0, net_ts_1.read)('name'));
    if(offline)return H(Offline,{exit:()=>local(false)})
    return (0, jsx_runtime_1.jsxs)("main", { className: "home", children: [(0, jsx_runtime_1.jsxs)("section", { className: "hero", children: [(0, jsx_runtime_1.jsxs)("h1", { children: ["\u00A1Pulsa ", (0, jsx_runtime_1.jsx)("em", { children: "primero!" })] }), (0, jsx_runtime_1.jsx)("img", { src: "./buzzer.svg", alt: "", draggable: "false" })] }), (0, jsx_runtime_1.jsxs)("section", { className: "setup", children: [(0, jsx_runtime_1.jsx)("div", { className: "card stack", children: !join ? (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("h2", { children: "\u00BFC\u00F3mo quieres jugar?" }), (0, jsx_runtime_1.jsxs)("button", { className: "primary", onClick: () => start(rules), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Crown, {}), "Crear sala"] }), (0, jsx_runtime_1.jsxs)("button", { className: "join", onClick: () => switchTo(true), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Users, {}), "Unirme a una sala"] }),H("button",{className:"localEntry",onClick:()=>local(true),children:[H(lucide_react_1.Gamepad2,{}),"Jugar sin conexión"]}),H(InstallPulso,{})] }) : (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Unirme a la sala" }), (0, jsx_runtime_1.jsx)("button", { className: "plain", onClick: () => switchTo(false), children: "Volver" })] }), (0, jsx_runtime_1.jsxs)("form", { className: "stack", onSubmit: e => { e.preventDefault(); enterRoom(code) }, children: [(0, jsx_runtime_1.jsxs)("label", { children: [(0, jsx_runtime_1.jsxs)("span", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.UserRound, {}), "Tu nombre"] }), (0, jsx_runtime_1.jsx)("input", { required: true, maxLength: 18, ref:nameInput, enterKeyHint:"go", placeholder: "Escribe tu nombre", value: name, onChange: e => setName(e.target.value), autoComplete: "nickname" })] }), (0, jsx_runtime_1.jsxs)("label", { children: [(0, jsx_runtime_1.jsxs)("span", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Gamepad2, {}), "C\u00F3digo de sala"] }), (0, jsx_runtime_1.jsx)("input", { className: "code", "aria-describedby":"codeHelp", required: true, maxLength: 6, placeholder: "ABC123", autoCapitalize: "characters", autoComplete: "off", spellCheck: "false", value: code, onChange: e => {confirmCode(false);setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6))} })] }), (0, jsx_runtime_1.jsx)("p", { id:"codeHelp" , className: "muted", role:'status',children: scanned?'Código leído. Escribe tu nombre y pulsa Intro para entrar.':code && !valid(code) ? 'Usa 6 letras o números, sin I, O, 0 ni 1.' : 'Pide el código de 6 caracteres al anfitrión.' }),
        button([H('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2,'aria-hidden':true,children:H('path',{d:'M3 3h6v6H3z M15 3h6v6h-6z M3 15h6v6H3z M14 14h3v3h4v4 M14 19v3 M21 12v2'})}),'Escanear QR'],()=>scan(true),'scanButton'),
        scanning&&H(ScanRoom,{close:()=>scan(false),found:onRead}), (0, jsx_runtime_1.jsxs)("button", { className: "primary", disabled: !valid(code) || !name.trim(), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Gamepad2, {}), "Unirme a la sala"] })] })] }) })] })] });
}
function capacity(c){return questions_json_1.default.filter(x=>c===categories[0]||x.category===c).length}
function Bars({ ms }) {
    const n = ms === null ? 0 : ms < 100 ? 4 : ms < 200 ? 3 : ms < 400 ? 2 : 1;
    const label = ['Conectando', 'Señal débil', 'Señal regular', 'Señal buena', 'Señal excelente'][n];
    return (0, jsx_runtime_1.jsx)("span", { className: "bars", role: "img", title: label, "aria-label": label, style: { color: n >= 3 ? '#5ef4b3' : n === 2 ? '#ffdc41' : '#ff879b' }, children: [1, 2, 3, 4].map(i => (0, jsx_runtime_1.jsx)("i", { style: { height: 4 + i * 4, background: i <= n ? 'currentColor' : '#948ab25e' } }, i)) });
}
function Players({ r, b, final = false }) {
    const players = (0, game_ts_1.rank)(b).sort((a,c)=>(c.out||9999)-(a.out||9999)), best = players[0]?.score;
    return (0, jsx_runtime_1.jsxs)("div", { className: "roster", children: [(0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("h3", { children: b.stage === 'lobby' ? 'Jugadores' : 'Puntuaciones' }), (0, jsx_runtime_1.jsxs)("span", { className: "meta", children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Users, {}), players.filter(p => p.online).length, " en l\u00EDnea"] })] }), !players.length && (0, jsx_runtime_1.jsxs)("div", { className: "waiting", children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Radio, {}), "Esperando jugadores\u2026"] }), players.map((p, i) => (0, jsx_runtime_1.jsxs)("div", { className: 'player ' + (p.id === b.active || final && best === p.score ? 'leading' : ''), children: [(0, jsx_runtime_1.jsx)("span", { className: 'avatar',style:{background:p.color,color:'#201533'}, children: final && p.score === best ? (0, jsx_runtime_1.jsx)(lucide_react_1.Trophy, {}) : b.stage === 'lobby' ? p.face||p.name[0].toUpperCase() : 1 + players.findIndex(x => x.score === p.score&&x.out===p.out) }), (0, jsx_runtime_1.jsxs)("div", { className: "grow", children: [(0, jsx_runtime_1.jsxs)("strong", { title: p.name, children: [b.stage!=='lobby'?p.face+' ':'',p.name, p.id === r.id ? ' (tú)' : ''] }), (0, jsx_runtime_1.jsx)("small", { children: p.out?'Eliminado':!p.online ? 'Desconectado' : b.stage!=='lobby'&&b.rules.mode==='team'?teamName[p.team]:b.stage!=='lobby'&&b.rules.mode==='life'?'❤️ '+p.lives : !final && b.early.includes(p.id) ? 'Salida en falso' : b.tied.includes(p.id) ? 'Desempate' : null })] }), p.stats?.streak>=3 && (0, jsx_runtime_1.jsx)('span',{className:'streak',title:p.stats.streak+' aciertos seguidos',children:'🔥'+p.stats.streak}), p.online && !final && (r.host?H('button',{className:'signalInfo','aria-label':'Conexión de '+p.name,onClick:()=>alert(r.net.connectionDetails(p)),children:H(Bars,{ms:p.rtt})}):H(Bars,{ms:p.rtt})), b.stage !== 'lobby' ? (0, jsx_runtime_1.jsxs)("b", { children: [p.score, " pt", p.score === 1 ? '' : 's'] }) : r.host ? (0, jsx_runtime_1.jsx)("button", { className: "icon", "aria-label": 'Retirar a ' + p.name, onClick: () => r.kick(p.id), children: (0, jsx_runtime_1.jsx)(lucide_react_1.UserMinus, {}) }) : null] }, p.id))] });
}
function Lobby({ r, b }) {
    const url = new URL(location.href);
    url.searchParams.set('sala', r.code);
    url.searchParams.set('v', String(ice_ts_1.build));
    url.hash='';const link = url.href;
    const [copied, copy] = (0, react_1.useState)(false), [manual, show] = (0, react_1.useState)(false);
    const me = b.players.find(p => p.id === r.id);
    const [name, setName] = (0, react_1.useState)(me?.name || '');
    const [editing, edit] = (0, react_1.useState)(false);
    async function share(native = false) {
        try {
            if (native && navigator.share) {
                await navigator.share({ title: 'Pulso', text: '¡Únete a mi sala de Pulso!', url: link });
                return;
            }
            await navigator.clipboard.writeText(link);
            copy(true);
            setTimeout(() => copy(false), 2200);
        }
        catch (e) {
            if (e.name !== 'AbortError')
                show(true);
        }
    }
    const [config, configure] = (0, react_1.useState)(false);
    const s = b.rules;
    if (!r.host && s.category === probe_ts_1.diagnosticCategory)
        return (0, jsx_runtime_1.jsx)("main", { className: "room narrow", children: (0, jsx_runtime_1.jsxs)("section", { className: "card stack center", children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Signal, { className: "trophy" }), (0, jsx_runtime_1.jsx)("h2", { children: "Midiendo la latencia" }), (0, jsx_runtime_1.jsx)("p", { children: "Mant\u00E9n esta pantalla abierta durante unos 33 segundos. El resultado aparecer\u00E1 en el celular del anfitri\u00F3n." })] }) });
    return (0, jsx_runtime_1.jsxs)("main", { className: "room grid", children: [(0, jsx_runtime_1.jsx)("section", { className: "card stack center", children: r.host ? (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("div", { className: "eyebrow", children: "C\u00F3digo de sala" }), (0, jsx_runtime_1.jsx)("h2", { className: "bigcode", children: r.code })] }), location.protocol === "file:" ? (0, jsx_runtime_1.jsx)("p", { children: "Abre Pulso en cada dispositivo e ingresa este c\u00F3digo." }) : (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)(qrcode_react_1.QRCodeSVG, { value: link, level: "M", size: 160, marginSize: 4, fgColor: "#100d24", title: 'Invitación a la sala ' + r.code }), (0, jsx_runtime_1.jsxs)("div", { className: "actions", children: [(0, jsx_runtime_1.jsxs)("button", { onClick: () => share(), children: [copied ? (0, jsx_runtime_1.jsx)(lucide_react_1.Check, {}) : (0, jsx_runtime_1.jsx)(lucide_react_1.Copy, {}), copied ? 'Copiado' : 'Copiar enlace'] }), !!navigator.share && (0, jsx_runtime_1.jsxs)("button", { onClick: () => share(true), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Share2, {}), "Compartir"] })] }), manual && (0, jsx_runtime_1.jsx)("input", { "aria-label": "Enlace de invitaci\u00F3n", readOnly: true, onFocus: e => e.currentTarget.select(), value: link }), (0, jsx_runtime_1.jsx)("p", { children: "Escanea el QR para unirte." })] })] }) : (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("h2", { children: "\u00A1Ya est\u00E1s dentro!" }), editing ? (0, jsx_runtime_1.jsxs)("form", { className: "actions", onSubmit: e => { e.preventDefault(); if (name.trim()) {
                                r.rename(name);
                                edit(false);
                            } }, children: [(0, jsx_runtime_1.jsx)("input", { "aria-label": "Nombre", autoFocus: true, maxLength: 18, value: name, onChange: e => setName(e.target.value) }), (0, jsx_runtime_1.jsx)("button", { disabled: !name.trim(), children: "Guardar" })] }) : (0, jsx_runtime_1.jsxs)("button", { onClick: () => edit(true), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Pencil, {}), me?.name] }), (0, jsx_runtime_1.jsx)("p", { children: "Espera a que el anfitri\u00F3n inicie la partida." })] }) }), (0, jsx_runtime_1.jsxs)("section", { className: "card stack", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Sala de espera" }), (0, jsx_runtime_1.jsxs)("div", { className: "summary", children: [(0, jsx_runtime_1.jsx)("strong", { children: s.category }), H('small',{children:b.mode+' · '+(levels[s.level]||'Mixta')}), H('dl',{className:'ruleStats',children:[
    ['Rondas',s.rounds],['Pulsar',game_ts_1.defaults.buzzSeconds+' s'],['Responder',s.seconds===60?'1 min':s.seconds+' s']
].map(([label,value])=>H('div',{children:[H('dt',{children:label}),H('dd',{children:value})]},label))}), (0, jsx_runtime_1.jsxs)("details", { children: [(0, jsx_runtime_1.jsx)("summary", { children: "Ver reglas" }), (0, jsx_runtime_1.jsxs)("p", { children: ["Acierto +2 · Con comodín +1 \u00B7 Salida en falso \u2212", s.penalty, " \u00B7 Empate ", s.tie, " ms"] }), (0, jsx_runtime_1.jsx)("p", { children: (s.enabled ?? game_ts_1.allAids).length ? 'Hasta ' + Math.min(s.limit ?? 4, (s.enabled ?? game_ts_1.allAids).length) + ' ayudas por jugador · ' + (s.enabled ?? game_ts_1.allAids).map(k => game_ts_1.aids[k]).join(', ') : 'Sin comodines' })] })] }), r.host && (0, jsx_runtime_1.jsxs)("button", { className:"join", onClick: () => configure(true), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.SlidersHorizontal, {}), "Configurar partida"] }), !r.host&&H('div',{className:'host21',children:[H(Face,{p:b.hostProfile}),'Anfitrión']}), (r.host||me)&&H(Tool,{title:'Mi avatar',icon:H(Face,{p:r.host?b.hostProfile:me}),help:'Cada combinación es única. Si el color está ocupado se propone otro libre.',children:H(Profile,{r,me:r.host?b.hostProfile:me})}),config && (0, jsx_runtime_1.jsx)(Rules, { r: r, close: () => configure(false) }), (0, jsx_runtime_1.jsx)(Players, { r: r, b: b }), r.host && (0, jsx_runtime_1.jsxs)("button", { disabled: !b.players.some(p => p.online), className: "primary", onClick: () => { r.game.start(questions_json_1.default); r.broadcast(); }, children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Play, {}), "Iniciar partida"] }),r.host&&H('div',{className:'tools21',children:[H(Tool,{title:'Pantalla de TV',icon:H(lucide_react_1.Radio,{}),children:H(TVLink,{r,b})}),H(ReportTool,{r,b})]})] })] });
}
function Verdict({b,g,pass,correct}) {
    const streak=g.player(b.active)?.stats?.streak||0
    const points=(b.help?1:2)*b.mult+(b.bets?.[b.active]||0)+(b.rules.bonus&&!b.duel&&(streak+1)%3===0?1:0)
    return H('div',{className:'actions verdict',children:[
        button([H(lucide_react_1.X,{'aria-hidden':true}),'Incorrecto'],pass,'wrong'),
        button([H(lucide_react_1.Check,{'aria-hidden':true}),'Correcto +'+points],correct,'good')
    ]})
}
function Time({ r, b }) {
    const [, frame] = (0, react_1.useState)(0);
    (0, react_1.useEffect)(() => { const t = setInterval(() => frame(n => n + 1), 90); return () => clearInterval(t); }, []);
    return H(RoundTimer,{b,now:r.time,synced:r.host||r.synced})
}
function RoundTimer({b,now,synced=true}) {
    const left = Math.max(0, b.deadline - now);
    const duration = b.answerLeft!==undefined ? 45 : b.stage==='open' ? game_ts_1.defaults.buzzSeconds : b.rules.seconds;
    const phase = b.answerLeft!==undefined ? 'Llamada' : b.stage==='open' ? 'Pulsar' : 'Responder';
    const urgency = left <= 3000 ? 'urgent' : left <= Math.min(10000,Math.max(4000,duration*600)) ? 'warningTime' : '';
    if (!synced)
        return (0, jsx_runtime_1.jsx)("div", { className: "muted", children: "Sincronizando\u2026" });
    return (0, jsx_runtime_1.jsxs)("div", { className: "timer "+urgency, children: [(0, jsx_runtime_1.jsx)("span",{children:phase}), (0, jsx_runtime_1.jsx)("progress", { "aria-label":phase, max: duration * 1000, value: left }), (0, jsx_runtime_1.jsxs)("b", { children: [Math.ceil(left / 1000), " s"] })] });
}
function Buzz({ r, b }) {
    const [sent, mark] = (0, react_1.useState)(''), lock = (0, react_1.useRef)('');
    const early = b.early.includes(r.id), waiting = b.stage === 'read';
    const [, refresh] = (0, react_1.useState)(0);
    const pressed = b.registered || sent === b.turn || b.queue.some(h => h.id === r.id);
    const state = () => r.connected && r.b === b ? (0, game_ts_1.buzzerState)(b, r.id, sent, r.synced ? r.time : b.started) : 'blocked';
    const signal = state(), can = signal !== 'blocked';
    (0, react_1.useEffect)(() => {
        if (signal !== 'ready' || !r.synced)
            return;
        const timeout = setTimeout(() => refresh(v => v + 1), Math.max(0, Math.ceil(b.deadline - r.time)));
        return () => clearTimeout(timeout);
    });
    (0, react_1.useLayoutEffect)(() => {
        if (signal !== 'ready')
            return;
        const root = document.documentElement;
        const theme = document.querySelector('meta[name="theme-color"]');
        const original = theme?.content;
        root.classList.add('readyToBuzz');
        tone(945, .24);
        buzzFeedback(25);
        if (theme)
            theme.content = '#23ea83';
        return () => {
            root.classList.remove('readyToBuzz');
            if (theme && original)
                theme.content = original;
        };
    }, [signal,b.gate]);
    function buzz() {
        if (!can || state() !== signal || lock.current === b.turn)
            return;
        lock.current = b.turn;
        if (r.tap(b)) {
            mark(b.turn);
            tone(waiting ? 145 : 650);
            navigator.vibrate?.(30);
        }
        else
            lock.current = '';
    }
    return (0, jsx_runtime_1.jsxs)("div", { className: "buzzbox", children: [(0, jsx_runtime_1.jsxs)("button", { className: 'buzz ' + (waiting ? 'red' : ''), disabled: !can, onPointerDown: e => { if (e.button === 0 && e.isPrimary) {
                    e.preventDefault();
                    buzz();
                } }, onClick: e => { if (e.detail === 0)
                    buzz(); }, onContextMenu: e => e.preventDefault(), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Zap, { fill: "currentColor" }), early ? '¡Falso!' : !can ? (pressed ? '¡Listo!' : 'Espera') : waiting ? 'Espera' : '¡Ya!'] }), (0, jsx_runtime_1.jsx)("p", { role: "status", children: early ? 'Te adelantaste. Quedas fuera de esta ronda.' : b.registered ? 'Pulsación registrada. Espera el orden.' : pressed ? 'Pulsación enviada.' : waiting ? 'Espera a que la pantalla se ponga verde.' : can ? '¡Toca el pulsador ahora!' : b.tied.length && !b.tied.includes(r.id) ? 'Solo juegan quienes empataron.' : 'Espera el resultado.' }),
        (0, jsx_runtime_1.jsx)('small',{className:'tapCount',children:b.progress ? 'Pulsaciones: ' + b.progress.count + ' de ' + b.progress.total : ''})] });
}
function FinalPodium({b, restart, host, viewer,r,local}) {
    const h=jsx_runtime_1.jsx, scores=game_ts_1.rank(b);
    const rows=b.podium||[];
    const order=[...new Set(rows.map(row=>row.place))].reverse();
    const [step,advance]=react_1.useState(()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 3 : 0);
    const complete=step>=order.length;
    react_1.useEffect(()=>{
        if(complete)return;
        const timer=setTimeout(()=>advance(n=>n+1),step ? 1350 : 400);
        return ()=>clearTimeout(timer);
    },[step,complete]);
    const winners=rows.filter(row=>row.place===1).map(row=>row.p);
    return h('main',{className:'room narrow',children:h('section',{className:'card stack center',children:[
        h(lucide_react_1.Trophy,{className:'trophy'}),
        h('div',{className:'eyebrow',children:'Resultados finales'}),
        h('h2',{'aria-live':'polite',children:!complete?'El podio':winners.length>1?'¡Empate en la cima!':winners.length?'¡Ganó '+winners[0].name+'!':'Fin de partida'}),
        h('div',{className:'podium revealPodium','aria-live':'polite',children:rows.map(({p,place})=>{
            const shown=order.indexOf(place)<step;
            return h('div',{'data-place':place,className:shown?'revealed':'concealed',children:[
                h('strong',{children:place+'º'}),h('b',{children:shown?[h(Face,{p:b.players.find(x=>x.id===p.id)}),p.name+(!host && p.id===viewer?' (tú)':'')]:'…'}),
                h('span',{children:shown?p.score+' pts':''})
            ]},p.id);
        })}),
        !complete && h('button',{className:'plain',onClick:()=>advance(3),children:'Mostrar resultados'}),
        complete && !host && b.myPlace>3 && h('div',{className:'ownFinish',role:'status',children:[
            h('span',{children:'Tu puesto'}),h('strong',{children:b.myPlace+'º de '+b.players.length})
        ]}),
        complete && !host && b.personal?.streak>=3 && h('span',{className:'streak',children:'🔥 '+b.personal.streak+' aciertos seguidos'}),
        complete && !host && h('p',{children:'Espera a que el anfitrión proponga otra partida.'}),
        complete&&h('div',{className:'confetti2','aria-hidden':true,children:Array.from({length:34},(_,i)=>h('i',{style:{left:(i*37%100)+'%',background:colors[i%6],animationDelay:(i%11)*.11+'s'}},i))}),
        complete&&h(Awards,{b}),complete&&host&&!local&&h(ReportTool,{r,b}),
        complete&&local&&local,complete && host && !local && h('details',{className:'stats',children:[
            h('summary',{children:'Resultados de todos'}),
            scores.map(p=>{const t=p.stats;return h('div',{children:[
                h('strong',{children:p.name+' · '+p.score+' pts'+(t?.streak>=3?' 🔥'+t.streak:'')}),
                h('p',{children:'Aciertos '+(t?.hits||0)+' · Fallos '+(t?.miss||0)+' · Salidas en falso '+(t?.early||0)}),
                h('small',{children:'Pulsación media '+(t?.count?(t.sum/t.count/1000).toFixed(3)+' s':'—')})
            ]},p.id)})
        ]}),
        complete&&host&&!local&&button('Revancha',()=>r.call('rematch'),'primary'),complete && host && !local && h('button',{onClick:restart,children:[h(lucide_react_1.RotateCcw,{}),'Volver a la sala']})
    ]})});
}
function roundIcon(d) {
    return H('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2.5,
        strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true,children:H('path',{d})})
}
function Round({ r, b }) {
    const g = r.game, stage = b.stage, host = r.host;
    const progress = stage === 'open' ? (host ? (0, game_ts_1.participation)(b) : b.progress) : undefined;
    const name = (id) => b.players.find(p => p.id === id)?.name;
    const action = (doIt) => () => { doIt(); r.broadcast(); };
    const last = b.round >= b.rules.rounds;
    const [end, confirm] = (0, react_1.useState)(false);
    R.useEffect(()=>{confirm(false)},[b.turn,stage==='final']);
    const h=jsx_runtime_1.jsx, activeId=b.active;
    const usable=host && stage==='judge'?g.options(activeId):[];
    if(b.selecting){
        const select=kind=>action(()=>g.resolveAid(kind,r.time));
        return h('main',{className:'room narrow',children:h('section',{className:'card stack center',children:[
            h('div',{className:'eyebrow',children:'Tiempo en pausa · '+Math.ceil((b.deadline-b.paused)/1000)+' s'}),
            h('h2',{children:host?'Comodín para '+name(activeId):'El anfitrión está eligiendo el comodín'}),
            host && h('p',{children:'Con ayuda, el acierto vale 1 punto.'}),
            host && h(AidPicker,{usable,select,online:!!g.player(activeId)?.online})
        ]})});
    }
    if (b.paused !== undefined)
        return (0, jsx_runtime_1.jsx)("main", { className: "room narrow", children: (0, jsx_runtime_1.jsxs)("section", { className: "card stack center", children: [(0, jsx_runtime_1.jsx)("h2", { children: "Partida en pausa" }), host ? (0, jsx_runtime_1.jsxs)("button", { className: "primary", onClick: action(() => g.pause(r.time)), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Play, {}), "Continuar partida"] }) : (0, jsx_runtime_1.jsx)("p", { children: "Espera a que el anfitri\u00F3n contin\u00FAe." })] }) });
    const self=b.players.find(p=>p.id===r.id);
    if(stage!=='final'&&(b.spectator||self?.out||self?.bench||['bet','count','steal'].includes(stage)))return h(Scene,{r,b});
    const focus = !host && (stage === 'read' || stage === 'open');
    const personal = !host && stage==='result' && h('div',{className:'myPosition',role:'status',children:[
        h('strong',{children:b.personal?.title || 'Fin de la ronda'}),
        b.personal?.detail && h('span',{children:b.personal.detail}),
        b.personal?.streak>=3 && h('span',{className:'streak',children:'🔥 '+b.personal.streak+' aciertos seguidos'})
    ]});
    if (stage === 'final') return h(FinalPodium,{r,b,host,viewer:b.rules.mode==='team'?'team'+b.players.find(p=>p.id===r.id)?.team:r.id,restart:host?action(()=>g.restart()):undefined});
    return (0, jsx_runtime_1.jsxs)("main", { className: "room grid" + (focus ? " guestFocus" : !host ? " guestRound" : ""), children: [(0, jsx_runtime_1.jsxs)("section", { className: "card stack center play " + (!host && (stage === 'read' || stage === 'open') ? 'buzzerView' : ''), children: [(0, jsx_runtime_1.jsxs)("div", { className: "row meta", children: [(0, jsx_runtime_1.jsxs)("span", { children:b.duel?"Desempate":["Ronda ", b.round, " de ", b.rules.rounds] }), (0, jsx_runtime_1.jsx)("span", { children: b.category })] }), b.deadline > 0 ? (0, jsx_runtime_1.jsx)(Time, { b: b, r: r }) : !host && stage === 'read' ? (0, jsx_runtime_1.jsx)("div", { className: "timer muted", children: "Esperando la se\u00F1al" }) : null, h(Info2,{r,b}),b.question ? (0, jsx_runtime_1.jsx)("h2", { className: host ? "question" : "question guestQ", children: b.question }) : (0, jsx_runtime_1.jsx)("h2", { className: "guestQ", children: "Escucha la pregunta" }), b.answer && (0, jsx_runtime_1.jsxs)("div", { className: "answer", children: ["Respuesta \u00B7 ", (0, jsx_runtime_1.jsx)("strong", { children: b.answer })] }), stage === 'read' && host && (0, jsx_runtime_1.jsx)("p", { children: "Lee la pregunta en voz alta." }), stage === 'open' && host && !b.preparing && (0, jsx_runtime_1.jsx)("h2", { className: "green", children: b.tied.length ? 'Desempate en curso' : '¡Pulsadores abiertos!' }), (stage === 'read' || stage === 'open') && !host && (0, jsx_runtime_1.jsx)(Buzz, { r: r, b: b }), stage === 'tie' && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("h2", { children: "\u00A1Empate t\u00E9cnico!" }), (0, jsx_runtime_1.jsx)("strong", { children: b.tied.map(name).join(' · ') }), (0, jsx_runtime_1.jsx)("p", { children: "Solo los empatados vuelven a pulsar cuando se active el bot\u00F3n." })] }), stage === 'judge' && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "eyebrow", children: b.answerLeft!==undefined?"Llamada en curso":"Turno de responder" }), (0, jsx_runtime_1.jsx)("h2", { children: [h(Face,{p:b.players.find(p=>p.id===b.active)}),b.active === r.id ? '¡Responde tú!' : name(b.active)] }), host && !b.help && h('button',{className:'wildcard',disabled:!usable.length||!g.player(activeId)?.online,onClick:action(()=>g.chooseAid(activeId,r.time)),children:!usable.length?'Ya no tiene más comodines':!g.player(activeId)?.online?'Jugador desconectado':[symbol22('aids'),'Comodín']}), (host || b.active===r.id) && h(jsx_runtime_1.Fragment,{children: b.help ? (0, jsx_runtime_1.jsxs)("div", { className: "summary", role: "status", children: [(0, jsx_runtime_1.jsx)("strong", { children: game_ts_1.aids[b.help.kind] }), b.help.kind === 'choices' ? host && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("div", { className: "aidgrid", children: b.help.values.map((v, i) => (0, jsx_runtime_1.jsxs)("div", { children: ['ABCD'[i], ". ", v] }, i)) }), (0, jsx_runtime_1.jsx)("small", { children: "Lee las cuatro alternativas en voz alta." })] }) : (0, jsx_runtime_1.jsx)("p", { children: b.help.kind==='time'?(b.answerLeft!==undefined?'45 s para consultar a alguien. Después quedan '+Math.ceil(b.answerLeft/1000)+' s para responder.':'Consulta terminada. Es hora de responder.'):b.help.values[0] })] }) :
                                    null }), host && b.answerLeft===undefined && h(Verdict,{b,g,pass:action(()=>g.pass(r.time)),correct:action(()=>g.correct(r.time))})] }), stage === 'result' && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(0, jsx_runtime_1.jsx)("h2", { children: b.note }), (host || b.winner === r.id) && b.winner && (0, jsx_runtime_1.jsxs)("strong", { className: "green", children: [name(b.winner), ' +'+b.points+(b.points===1?' punto':' puntos')] })] }), host && (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [(stage === 'read' || stage === 'tie') && (0, jsx_runtime_1.jsxs)("button", { className: "hostBuzz", onClick: action(() => g.open(r.time)), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Zap, {}), stage === 'tie' ? 'Iniciar desempate' : 'Abrir pulsadores'] }), stage === 'result' ? (0, jsx_runtime_1.jsx)("button", { className: "primary", onClick: action(() => g.next()), children: last ? (b.rules.decider!==false&&b.leadTie?'Jugar desempate':'Ver resultados') : 'Siguiente ronda' }) : null] }),
        host&&b.canUndo&&button('Deshacer decisión',()=>r.call('undo')),
        stage==='result'&&h(Report,{r},b.turn),
        host && stage!=='result' && h('div',{className:'roundTools',role:'group','aria-label':'Controles de partida',children:[
            button([roundIcon('M5 5l10 7-10 7z M19 5v14'),'Omitir'],action(()=>g.finish()),'skipAction',{'aria-label':'Omitir pregunta'}),
            stage==='read'&&h(Report,{r,compact:true},b.turn),
            button([roundIcon('M8 5v14 M16 5v14'),'Pausar'],action(()=>g.pause(r.time)),'pauseAction',{'aria-label':'Pausar partida'})
        ]}),
        b.early.length > 0 && (0, jsx_runtime_1.jsxs)("div", { className: "warning", children: ["Salida en falso \u00B7 ", b.early.map(name).join(', '), " ", b.rules.penalty ? '(−' + b.rules.penalty + ')' : ''] })] }), !focus && (host || personal || b.queue.length > 0) && (0, jsx_runtime_1.jsxs)("section", { className: "card stack", children: [progress && (0, jsx_runtime_1.jsxs)("div", { className: "pressProgress", role: "status", children: [(0, jsx_runtime_1.jsxs)("div", { className: "row", children: [(0, jsx_runtime_1.jsx)("h3", { children: "Pulsaciones" }), (0, jsx_runtime_1.jsxs)("strong", { children: [progress.count, " de ", progress.total] })] }), (0, jsx_runtime_1.jsx)("progress", { "aria-label": "Pulsaciones recibidas", max: progress.total || 1, value: progress.count }), (0, jsx_runtime_1.jsx)("small", { children: "El orden se revela cuando todos pulsen o se agote el tiempo." })] }), stage !== 'open' && b.queue.length > 0 && (0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h3", { children: "Orden de pulsaci\u00F3n" }), b.queue.map((h, i) => (0, jsx_runtime_1.jsxs)("div", { className: 'row hit ' + (b.active === h.id ? 'green' : ''), children: [(0, jsx_runtime_1.jsxs)("b", { children: [i + 1, ". ", name(h.id), " ", b.done.includes(h.id) ? '· pasó' : ''] }), (0, jsx_runtime_1.jsxs)("span", { children: h.rob?'Robo':[(h.ms / 1000).toFixed(3), " s"] })] }, h.id))] }), host ? (0, jsx_runtime_1.jsx)("section", { className: "standings", "aria-label": "Tabla de posiciones", children: (0, jsx_runtime_1.jsx)(Players, { r: r, b: b }) }) : personal, host && (0, jsx_runtime_1.jsxs)("button", { className: "plain", onClick: () => confirm(true), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Flag, {}), "Finalizar partida"] })] }), end && (0, jsx_runtime_1.jsxs)(Modal, { title: "\u00BFFinalizar partida?", close: () => confirm(false), children: [(0, jsx_runtime_1.jsx)("p", { children: "Se mostrar\u00E1n los resultados con los puntos actuales." }), (0, jsx_runtime_1.jsx)("button", { className: "primary", onClick: action(() => {confirm(false);g.end()}), children: "Ver resultados" })] })] });
}
function Fullscreen(){
    const h=jsx_runtime_1.jsx;
    const current=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
    const [full,setFull]=react_1.useState(current);
    const [error,showError]=react_1.useState(false);
    react_1.useEffect(()=>{
        const sync=()=>setFull(current());
        const events=['fullscreenchange','webkitfullscreenchange'];
        events.forEach(e=>document.addEventListener(e,sync));
        return ()=>events.forEach(e=>document.removeEventListener(e,sync));
    },[]);
    async function toggle(){
        try{
            const el=current()?document:document.documentElement;
            const fn=current()?(document.exitFullscreen||document.webkitExitFullscreen):(el.requestFullscreen||el.webkitRequestFullscreen);
            await fn.call(el,current()?undefined:{navigationUI:"hide"});setFull(current());
        }catch{showError(true)}
    }
    // La API de pantalla completa necesita una pulsación explícita.
    if(!full&&!document.fullscreenEnabled&&!document.webkitFullscreenEnabled)return null;
    const label=full?'Salir de pantalla completa':'Pantalla completa';
    return h(jsx_runtime_1.Fragment,{children:[
        h('button',{className:'icon','aria-label':label,title:label,onClick:toggle,children:h('svg',{viewBox:'0 0 24 24',width:21,height:21,fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinecap:'round',children:h('path',{d:full?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6'})})}),
        error && h(Modal,{title:'Pantalla completa',close:()=>showError(false),children:h('p',{children:'El navegador no permitió cambiar a pantalla completa. Prueba a abrir el enlace en otro navegador.'})})
    ]});
}
function App() {
    const [r, enter] = (0, react_1.useState)(null), [, paint] = (0, react_1.useState)(0);
    const [sound, mute] = (0, react_1.useState)((0, net_ts_1.read)('sound') !== 'off');
    const [modal, show] = (0, react_1.useState)('');
    const [notice,setNotice]=R.useState('')
    R.useEffect(()=>{
        if(!notice)return
        const timer=setTimeout(()=>setNotice(''),6500)
        return ()=>clearTimeout(timer)
    },[notice])
    const start = (rules, code = '', name = '') => {
        setNotice('')
        if (code && location.protocol !== "file:")
            history.replaceState({}, '', location.pathname + '?sala=' + code + '&v=' + ice_ts_1.build+(location.hash.startsWith('#tv=')?location.hash:''));
        enter(new Direct(rules, () => paint(i => i + 1), code, name));
    };
    (0, react_1.useEffect)(() => { window.scrollTo(0, 0); }, [r?.b?.stage, r?.b?.round]);
    const leave = () => { r?.stop(); enter(null); show(''); if (location.protocol !== 'file:')
        history.replaceState({}, '', location.pathname); };
    R.useEffect(()=>{
        if(r?.net.terminal){
            setNotice(r.net.status||'La sala se cerró.')
            leave()
        }
    },[r,r?.net.terminal]);
    (0, react_1.useLayoutEffect)(() => {
        const restored=invite?null:JSON.parse(sessionStorage.getItem('hostRoom')||'null')
        if (valid(invite)) start(preferences(),invite,readLocal('name'))
        else if(!invite&&restored?.state)enter(new Direct(preferences(),()=>paint(i=>i+1),'','',restored))
        document.addEventListener('pointerdown', unlock, { once: true });
    }, []);
    (0, react_1.useEffect)(() => {
        if (!r)
            return;
        let lock, stale = false;
        async function wake() {
            if (document.visibilityState !== 'visible' || !navigator.wakeLock)
                return;
            try {
                const w = await navigator.wakeLock.request('screen');
                if (stale)
                    void w.release();
                else
                    lock = w;
            }
            catch { }
        }
        const protect = (e) => { if (r.host && r.game.b.players.length) {
            e.preventDefault();
            e.returnValue = true;
        } };
        wake();
        const resume = () => {
            if (document.visibilityState !== 'visible') return;
            if (!lock || lock.released) wake();
            if (navigator.onLine !== false) r.net.resume();
        };
        const offline = () => {
            if (!r.host) return;
            r.net.cancelCheck();
            r.net.offline = true;
            r.net.notify();
        };
        const restored = e => { if (e.persisted) resume(); };
        document.addEventListener('visibilitychange', resume);
        window.addEventListener('pageshow', restored);
        window.addEventListener('online', resume);
        window.addEventListener('offline', offline);
        window.addEventListener('beforeunload', protect);
        return () => { stale = true; void lock?.release(); document.removeEventListener('visibilitychange', resume);
            window.removeEventListener('pageshow', restored);
            window.removeEventListener('online', resume);
            window.removeEventListener('offline', offline);
            window.removeEventListener('beforeunload', protect); };
    }, [r]);
    const b = r?.b;
    const sounded=R.useRef('');
    R.useEffect(()=>{
      if(b?.stage==='judge'&&b.active===r.id)buzzFeedback([100,80,100])
      if(b?.stage==='result'&&b.winner===r.id)buzzFeedback([60,40,60,40,160])
      if(b?.stage==='result'&&(b.early.includes(r.id)||b.done.includes(r.id)))buzzFeedback(350)
      if(b?.stage==='final'&&!b.spectator&&readLocal('lastFinal')!==b.turn){saveLocal('lastFinal',b.turn);saveLocal('games',String(1+(+readLocal('games')||0)))}
    },[b?.stage,b?.active,b?.turn]);
    (0, react_1.useEffect)(() => {
        if (b?.stage === 'open' && !b.preparing && b.paused===undefined && r?.host && sounded.current!==b.gate) {
            sounded.current=b.gate;
            tone(945, .24);
        }
        if (b?.stage === 'judge')
            tone(540);
        if (b?.stage === 'result')
            tone(b.winner ? 1120 : 240, .28);
    }, [b?.stage, b?.active,b?.preparing,b?.gate]);
    return (0, jsx_runtime_1.jsxs)("div", { className: "app", children: [(0, jsx_runtime_1.jsxs)("header", { children: [(0, jsx_runtime_1.jsxs)("div", { className: "brand", children: [(0, jsx_runtime_1.jsx)("img", { src: "./bolt.svg", alt: "" }), "Pulso",jsx_runtime_1.jsx("span",{className:"versionTag",children:"v2.7"})] }), (0, jsx_runtime_1.jsxs)("div", { className: "tools", children: [!appWindow && jsx_runtime_1.jsx(Fullscreen,{}), r && (0, jsx_runtime_1.jsx)("strong", { className: "roomcode", children: r.code }), (0, jsx_runtime_1.jsx)("button", { className: "icon", "aria-label": sound ? 'Silenciar' : 'Activar sonido', onClick: () => { unlock(); (0, net_ts_1.save)('sound', sound ? 'off' : 'on'); mute(!sound); if (!sound)
                                    tone(700); }, children: sound ? (0, jsx_runtime_1.jsx)(lucide_react_1.Volume2, {}) : (0, jsx_runtime_1.jsx)(lucide_react_1.VolumeX, {}) }), (0, jsx_runtime_1.jsxs)("button", { className: "help", "aria-label": "C\u00F3mo jugar", onClick: () => show('help'), children: [(0, jsx_runtime_1.jsx)(lucide_react_1.CircleHelp, {}), (0, jsx_runtime_1.jsx)("span", { children: "C\u00F3mo jugar" })] }), r && (0, jsx_runtime_1.jsx)("button", { className: "icon", "aria-label": "Salir de la sala", onClick: () => r.connected ? show('leave') : leave(), children: (0, jsx_runtime_1.jsx)(lucide_react_1.LogOut, {}) })] })] }), notice&&H('div',{className:'endNotice',children:[
        H('span',{role:'status',children:notice}),
        H('button',{type:'button',className:'icon','aria-label':'Cerrar aviso',onClick:()=>setNotice(''),children:H(lucide_react_1.X,{})})
    ]}), !r ? (0, jsx_runtime_1.jsx)(Home, { start }) : !b || !r.connected ? H(ConnectionView_tsx_1.ConnectionView,{r:r.net,leave}) : (0, jsx_runtime_1.jsxs)(jsx_runtime_1.Fragment, { children: [r.host && H(HostAccess,{net:r.net,lobby:b.stage==='lobby'}),r.error&&H('div',{className:'warning',children:r.error}),b.tv&&b.stage!=='final'?H(TVBoard,{r,b}):b.spectator&&b.stage==='lobby'?H(Scene,{r,b}):b.stage === 'lobby' ? (0, jsx_runtime_1.jsx)(Lobby, { r: r, b: b }) : (0, jsx_runtime_1.jsx)(Round, { r: r, b: b })] }), modal === 'help' && (0, jsx_runtime_1.jsxs)(Modal, { title: "C\u00F3mo jugar", close: () => show(''), children: [(0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Crown, {}), " ", (0, jsx_runtime_1.jsx)("strong", { children: "Crea una sala." }), " Comparte el QR o el c\u00F3digo y ajusta las reglas. Para reducir el retraso, usen la misma red Wi-Fi."] }), (0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Hand, {}), " ", (0, jsx_runtime_1.jsx)("strong", { children: "Espera la se\u00F1al." }), " El anfitri\u00F3n lee la pregunta. Toca el pulsador cuando la pantalla se ponga verde. Si te adelantas, pierdes el turno y se aplica la penalizaci\u00F3n."] }), (0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Zap, {}), " ", (0, jsx_runtime_1.jsx)("strong", { children: "Responde en voz alta." }), " Quien pulsa primero responde primero. Pide el comodín en voz alta. El anfitrión lo selecciona y el reloj se pausa mientras elige. El anfitrión lee las alternativas. La llamada da 45 segundos para consultar a alguien y luego sigue el tiempo restante."] }), (0, jsx_runtime_1.jsxs)("p", { children: [(0, jsx_runtime_1.jsx)(lucide_react_1.Trophy, {}), " ", (0, jsx_runtime_1.jsx)("strong", { children: "Suma puntos." }), " El anfitri\u00F3n marca \u00ABCorrecto\u00BB para sumar 2 puntos (1 con comodín) o \u00ABIncorrecto\u00BB para pasar al siguiente. Si se acaba el tiempo, el turno pasa solo."] }), (0, jsx_runtime_1.jsx)("p", { className: "muted", children: 'Pulso prioriza la conexión directa con el anfitrión. Mantén su pantalla encendida y Pulso en primer plano. Necesitan internet para conectar.' }), H(Theme,{}), H('p',{children:'Los tiempos de pulsación dependen de la conexión. El robo se activa durante tres segundos tras un fallo. Si hay empate al final, solo juegan los líderes.'}), (0, jsx_runtime_1.jsx)("button", { className: "primary", onClick: () => show(''), children: "Entendido" })] }), modal === 'leave' && (0, jsx_runtime_1.jsxs)(Modal, { title: r?.host ? '¿Cerrar la sala?' : '¿Salir de la sala?', close: () => show(''), children: [(0, jsx_runtime_1.jsx)("p", { children: r?.host ? 'Todos se desconectarán y se perderá el marcador.' : 'Puedes volver con el mismo navegador y código mientras la sala siga abierta.' }), (0, jsx_runtime_1.jsx)("button", { className: "primary", onClick: leave, children: r?.host ? 'Cerrar sala' : 'Salir' }), (0, jsx_runtime_1.jsx)("button", { onClick: () => show(''), children: "Cancelar" })] })] });
}

function ReportTool({r,b}){return H(Tool,{title:'Reportadas · '+b.reports.length,icon:H(lucide_react_1.Flag,{}),help:'Revisa las preguntas reportadas. Puedes excluirlas de próximas salas en este dispositivo.',children:H(Reports,{r,b})})}
