
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Room = void 0;
exports.read = read;
exports.save = save;
exports.options = options;
exports.checkService = checkService;
const connection_ts_1 = require("./connection.ts");
const ice_ts_1 = require("./ice.ts");
const peerjs_1 = require("peerjs");
const game_ts_1 = require("./game.ts");
function read(key) {
    try {
        return localStorage.getItem('pulso:' + key) || '';
    }
    catch {
        return '';
    }
}
function save(key, value) {
    try {
        localStorage.setItem('pulso:' + key, value);
    }
    catch { }
}
const now = () => performance.now();
function send(c, message) {
    if (c?.open)
        try {
            c.send(message);
            return true;
        }
        catch {
            c.close();
        }
    return false;
}
function clean(s) { return typeof s === 'string' ? s.replace(/[\u0000-\u001f\u202A-\u202E]/g, '').trim().slice(0, 18) : ''; }
const env = {} || {};
function options() {
    const server = env.VITE_PEER_HOST;
    const local = env.VITE_LOCAL_SIGNAL === '1';
    const secure = location.protocol === 'https:';
    const config = { iceServers: env.VITE_LAN_ONLY === '1' ? [] : [{ urls: ice_ts_1.google }] };
    if (local)
        return { host: location.hostname, port: Number(location.port) || (secure ? 443 : 80), path: '/pulso-signal', secure, config };
    if (server)
        return { host: server, port: Number(env.VITE_PEER_PORT) || 443, path: env.VITE_PEER_PATH || '/', secure: true, config };
    return { secure: true, config };
}
class Room {
    host;
    code;
    game;
    board = null;
    id = '';
    status = '';
    terminal = false;
    missingHost = 0;
    connected = false;
    offset = 0;
    synced = false;
    peer;
    stopped = false;
    links = new Map();
    identities = new Map();
    blocked = new Set();
    conn;
    last = 0;
    retry;
    watchdog;
    inspect;
    ticker;
    progressPending = false;
    token = '';
    name = '';
    notify;
    attempts = 0;
    directFailures = 0;
    collisions = 0;
    peerOptions;
    constructor(rules, notify, code = '', name = '', opts = options(), restore=null) {
        this.host = !code;
        this.restored = !!restore;
        this.game = new game_ts_1.Game(rules);
        this.notify = notify;
        this.code = restore?.code || code || (0, game_ts_1.random)(6, game_ts_1.codeChars);
        this.peerOptions = opts;
        this.name = clean(name);
        if (!this.host) {
            this.tv=location.hash.startsWith('#tv=')?location.hash.slice(4):''
            this.token = this.tv ? game_ts_1.random(32) : read('token:' + code) || (0, game_ts_1.random)(32);
            if(!this.tv)save('token:' + code, this.token);
        }
        if(this.host){
            const {avatars,colors,Party,empty,random}=game_ts_1
            const get=(k)=>{try{return JSON.parse(read(k))||[]}catch{return []}}
            this.room=restore?.room||{users:{},reports:[],tv:random(32),hostProfile:{face:read('face')||avatars[0],color:read('color')||colors[0]}}
            this.game=new Party(restore?.state||{b:empty(game_ts_1.rules(rules)),seen:get('history'),blockedQ:get('blocked')})
            if(!exports.turnEnabled && this.game.b.rules.network==='relay')this.game.b.rules.network='auto'
            if(restore){
                this.identities=new Map(restore.ids);this.blocked=new Set(restore.blocked)
                const d=now()-restore.time,g=this.game
                for(const k of ['started','deadline','paused'])if(g.b[k])g.b[k]+=d
                if(g.limit)g.limit+=d
                if(g.undo)g.undo.at+=d
                for(const p of g.b.players){p.online=false;p.rtt=null}
                this.room.users={}
            }
        }
        this.ticker = setInterval(() => this.tick(), 40);
        this.init();
    }
    get b() { return this.host ? this.game.b : this.board; }
    get time() { return now() + this.offset; }
    trace = new connection_ts_1.Trace();
    failures = [];
    paused = false;
    busy = true;
    get service() { return this.peerOptions.host ? 'Personalizado' : '0.peerjs.com'; }
    get attempt() { return this.attempts + Number(this.busy); }
    show(msg) { this.status = msg; this.notify(); }
    arm(ms) {
        clearTimeout(this.watchdog);
        this.watchdog = setTimeout(() => this.again('timeout'), ms);
    }
    policy = 'auto';
    async init() {
        if (this.stopped)
            return;
        this.trace = new connection_ts_1.Trace();
        this.busy = true;
        this.paused = false;
        this.show('Contactando con el servicio…');
        const old = this.peer;
        this.peer = undefined;
        old?.destroy();
        if (typeof WebSocket === 'undefined') {
            this.again('no-ws');
            return;
        }
        if (typeof RTCPeerConnection === 'undefined') {
            this.again('no-rtc');
            return;
        }
        const relay = !this.host && (this.policy==='relay' ||
            (this.policy==='auto' && exports.turnEnabled && this.directFailures%2===1));
        let config;
        this.relay = relay;
        if(relay){
            this.show('Preparando la conexión por TURN…');
            try { config=await requestRelay(); }
            catch(error){
                if(this.stopped)return;
                this.again(typeof error==='string'?error:'TURN-01');
                return;
            }
            if(this.stopped)return;
        }
        let p;
        try {
            const mode = this.trace.mode = relay ? 'TURN' : this.host ? 'normal' : (0, ice_ts_1.retryMode)(this.directFailures);
            const opts = relay ? {...this.peerOptions,config} : mode === 'normal' ? this.peerOptions : { ...this.peerOptions, config: (0, ice_ts_1.backupConfig)(this.peerOptions.config) };
            p = this.peer = new peerjs_1.Peer(this.host ? 'pulso-v9-' + this.code : 'pulsoplayer-' + (0, game_ts_1.random)(24), opts);
            if(this.host){
                p.pulsoPolicy=()=>this.game.b.rules.network||'auto';
                enableRelayAnswers(p);
            }
            (0, ice_ts_1.enableGroupedIce)(p);
            this.trace.watch(p);
        }
        catch {
            this.again('startup');
            return;
        }
        const valid = () => !this.stopped && this.peer === p;
        let receiveReturn;
        this.arm(12000);
        p.on('open', () => {
            if (!valid())
                return;
            if (!this.host && !this.busy)
                return;
            this.trace.registered = true;
            if (this.host) {
                this.offline = false;
                clearTimeout(this.watchdog);
                clearTimeout(this.retry);
                this.retry = undefined;
                this.connected = true;
                this.attempts = 0;
                this.failures = [];
                this.busy = false;
                this.show('');
            }
            else if (!this.conn) {
                const trace = this.trace;
                trace.phase = 1;
                this.show('Buscando al anfitrión…');
                this.arm(15000);
                let c;
                try {
                    c = this.conn = p.connect('pulso-v9-' + this.code, { serialization: 'json', reliable: true, metadata: { pulsoIce: trace.mode, pulsoBuild: ice_ts_1.build, allowReturn: trace.mode === 'normal' } });
                }
                catch {
                    this.again('webrtc');
                    return;
                }
                if (!c) {
                    this.again('webrtc');
                    return;
                }
                // The ANSWER is delivered before ICE completes, even if admission fails.
                p.socket.on('message', (msg) => {
                    if (valid() && msg.type === 'ANSWER' && msg.src === c.peer && msg.payload?.connectionId === c.connectionId) {
                        trace.hostBuild = (0, ice_ts_1.readBuild)(msg.payload.pulsoBuild);
                        const policy=msg.payload.pulsoPolicy;
                        if(['direct','relay','auto'].includes(policy)){
                            this.policy=policy;
                            if(this.busy&&((policy==='relay'&&!relay)||(policy==='direct'&&relay))){
                                clearTimeout(this.watchdog);
                                clearInterval(this.inspect);
                                this.busy=false;
                                this.conn=undefined;
                                this.init();
                            }
                        }
                    }
                });
                const active = new Map();
                let started = 0, extended = false;
                const waiting = () => valid() && this.busy && this.conn === c && !trace.channel;
                const watch = (link, log) => {
                    active.set(link, log);
                    const pc = link.peerConnection;
                    const current = () => valid() && active.has(link) && !!this.conn;
                    pc?.addEventListener?.('icecandidateerror', e => { if (current() && Number.isInteger(e.errorCode))
                        log.stunErrors.add(e.errorCode); });
                    const observe = () => {
                        if (!current())
                            return;
                        log.read(pc);
                        if (link === c && log.phase === 2 && !started) {
                            started = now();
                            this.show(relay?'Abriendo la conexión por TURN…':trace.mode === 'normal' ? 'Abriendo la conexión directa…' : 'Probando otra ruta directa…');
                            this.arm(15000);
                            this.inspect = setInterval(inspect, 2000);
                        }
                    };
                    pc?.addEventListener?.('signalingstatechange', observe);
                    pc?.addEventListener?.('iceconnectionstatechange', observe);
                    pc?.addEventListener?.('icegatheringstatechange', observe);
                    observe();
                    link.on('open', () => {
                        if (!current() || !waiting())
                            return;
                        clearInterval(this.inspect);
                        // Select exactly one data channel before identifying the player.
                        this.conn = link;
                        for (const other of active.keys())
                            if (other !== link) {
                                active.delete(other);
                                other.close();
                            }
                        log.read(pc);
                        log.phase = 3;
                        log.channel = true;
                        log.hostBuild ??= trace.hostBuild;
                        this.trace = log;
                        void log.sample(pc, true).then(() => { if (current())
                            this.notify(); });
                        this.arm(8000);
                        this.show('Confirmando tu entrada…');
                        if (!send(link, { type: 'hello', scheduled:true, tv:this.tv, face:read('face'),color:read('color'), token: this.token, name: this.name }))
                            this.again('hello');
                    });
                    link.on('data', m => { if (current() && this.conn === link && log.channel)
                        this.receive(link, m); });
                    const lost = (type) => {
                        if (!current())
                            return;
                        log.read(pc);
                        active.delete(link);
                        if (!active.size)
                            this.again(type);
                    };
                    link.on('close', () => lost('channel-closed'));
                    link.on('error', e => lost(e.type));
                };
                const inspect = () => {
                    if (!waiting()) {
                        clearInterval(this.inspect);
                        return;
                    }
                    for (const [link, log] of active) {
                        const pc = link.peerConnection;
                        if (pc) {
                            log.read(pc);
                            void log.sample(pc);
                        }
                    }
                    const age = now() - started;
                    if(this.policy==='auto' && exports.turnEnabled && unansweredIce(trace,age)){
                        this.again('timeout');
                        return;
                    }
                    // Race one local-only offer while the original candidate pairs keep checking.
                    if (trace.mode === 'normal' && !trace.lan && trace.ice === 'checking' && age >= 3800 &&
                        trace.local?.local && trace.remote?.local && active.has(c) && p.open) {
                        trace.lan = new connection_ts_1.Trace();
                        const lan = trace.lan;
                        lan.mode = 'LAN';
                        lan.phase = 1;
                        lan.registered = true;
                        lan.wsOpen = trace.wsOpen;
                        try {
                            const extra = p.connect(c.peer, { serialization: 'json', reliable: true, metadata: { pulsoIce: 'LAN' } });
                            if (extra && (0, ice_ts_1.localOnly)(extra.peerConnection)) {
                                watch(extra, lan);
                                this.show('Probando también por Wi-Fi local…');
                            }
                            else {
                                extra?.close();
                                trace.lan.ice = 'no disponible';
                            }
                        }
                        catch {
                            trace.lan.ice = 'no disponible';
                        }
                    }
                    if (!extended && age >= 12000 && age < 15000 && trace.mode === 'normal' &&
                        [...active.values()].some(t => t.ice === 'checking' && t.gathering === 'gathering')) {
                        extended = true;
                        this.arm(Math.max(1, 26000 - age));
                        this.show('El navegador sigue comprobando rutas…');
                    }
                };
                receiveReturn = link => {
                    if (!waiting() || trace.mode !== 'normal' || trace.reverse || !(0, ice_ts_1.acceptsReturn)(c, link))
                        return false;
                    const back = trace.reverse = new connection_ts_1.Trace();
                    back.mode = 'inverso';
                    back.phase = 2;
                    back.registered = true;
                    back.wsOpen = trace.wsOpen;
                    back.hostBuild = (0, ice_ts_1.readBuild)(link.metadata.pulsoBuild);
                    watch(link, back);
                    this.show('El anfitrión está probando el enlace de vuelta…');
                    return true;
                };
                watch(c, trace);
            }
        });
        p.on('connection', c => {
            if (!valid())
                return c.close();
            if (!this.host) {
                if (!receiveReturn?.(c))
                    c.close();
                return;
            }
            // A receipt proves the signaling service can deliver offers to this room.
            // It does not require ICE to work or create a player.
            if (this.check && c.peer === this.check.id) {
                this.cancelCheck();
                this.show('');
                return c.close();
            }
            const policy=p.pulsoPolicy(), relayed=c.metadata?.pulsoIce==='TURN';
            // The first ANSWER advertises policy even before a data channel can open.
            if((policy==='relay'&&!relayed)||(policy==='direct'&&relayed)){
                c.on('open',()=>c.close());
                setTimeout(()=>c.close(),16000);
                return;
            }
            this.accept(c);
            // Only reply to the requesting player, never to a target supplied in metadata.
            if (c.metadata?.allowReturn === true && c.metadata.pulsoIce === 'normal' && /^pulsoplayer-[a-f0-9]{24}$/.test(c.peer)) {
                const timer = setTimeout(() => {
                    if (!valid() || !p.open || !c.peerConnection || c.open || this.links.size >= 32)
                        return;
                    if ([...this.links.values()].some(l => l.c.peer === c.peer))
                        return;
                    try {
                        const reply = p.connect(c.peer, { serialization: 'json', reliable: true,
                            metadata: { pulsoIce: 'inverso', replyTo: c.connectionId, pulsoBuild: ice_ts_1.build } });
                        if (reply)
                            this.accept(reply);
                    }
                    catch { /* Leave the original offer and its retries intact. */ }
                }, 6200);
                const cancel = () => clearTimeout(timer);
                c.on('open', cancel);
                c.on('error', cancel);
                c.on('close', cancel);
            }
        });
        p.on('error', e => {
            if (!valid())
                return;
            if (this.host && e.type === 'unavailable-id' && !this.connected && !this.restored && this.collisions++ < 4) {
                this.code = (0, game_ts_1.random)(6, game_ts_1.codeChars);
                this.init();
                return;
            }
            if (this.host && this.connected && p.open)
                return;
            if (!this.host && this.connected && this.conn?.open)
                return;
            // A rejected candidate is not a failed call. Other ICE routes may still connect.
            if (e.type === 'webrtc' && this.conn?.peerConnection) {
                this.trace.rtcWarning = true;
                this.trace.read(this.conn.peerConnection);
                if (this.trace.offer || this.trace.answer)
                    return;
            }
            this.again(e.type);
        });
        p.on('disconnected', () => {
            if (valid() && (this.host || !this.connected))
                this.again('signal-lost');
        });
    }
    cancelCheck() {
        const check = this.check;
        this.check = undefined;
        if (!check) return;
        clearTimeout(check.timer);
        check.peer?.destroy();
    }
    resume() {
        if (this.stopped || this.paused) return;
        this.offline = false;
        if (!this.host || !this.connected) {
            if (this.retry) this.retryNow();
            return;
        }
        if (this.busy || this.check) return;
        if (!this.peer?.open || this.peer.disconnected || this.peer.destroyed)
            return this.retryNow();
        clearTimeout(this.retry);
        this.retry = undefined;
        const check = this.check = { id: 'pulsocheck-' + game_ts_1.random(24) };
        const failed = () => {
            if (this.check !== check) return;
            this.cancelCheck();
            // Keep existing data channels alive while renewing registration.
            if (this.peer?.open) this.peer.disconnect();
            this.retryNow();
        };
        this.show('Comprobando el acceso a la sala…');
        check.timer = setTimeout(failed, 8000);
        try {
            const tester = check.peer = new peerjs_1.Peer(check.id, this.peerOptions);
            tester.on('error', failed);
            tester.on('open', () => {
                if (this.check !== check) return;
                try {
                    const channel = tester.connect('pulso-v9-' + this.code, {serialization:'json'});
                    if (!channel) return failed();
                    channel.on('error', failed);
                } catch { failed(); }
            });
        } catch { failed(); }
    }
    retryNow() {
        if (this.stopped || this.busy)
            return;
        clearTimeout(this.retry);
        this.retry = undefined;
        if (this.host && this.connected) {
            if (this.peer?.open && !this.peer.destroyed && !this.peer.disconnected) {
                this.show('');
                return;
            }
            if (!this.peer?.destroyed && this.peer?.disconnected) {
                this.trace = new connection_ts_1.Trace();
                this.busy = true;
                this.show('Recuperando el acceso de nuevos jugadores…');
                this.arm(12000);
                try {
                    this.peer.reconnect();
                    this.trace.watch(this.peer);
                }
                catch {
                    this.again('signal-lost');
                }
                return;
            }
        }
        if (this.paused) { this.attempts=0; this.policy='auto'; this.directFailures=0; }
        this.init();
    }
    again(type) {
        if (this.stopped || this.retry || this.paused || (!this.busy && !this.connected))
            return;
        this.cancelCheck();
        clearTimeout(this.watchdog);
        clearInterval(this.inspect);
        this.trace.read(this.conn?.peerConnection);
        const entry = this.trace.entry(type);
        const iceFailure=entry.error.phase===2||type==='webrtc'||entry.error.code==='P2P-01';
        if(!this.host && (iceFailure||this.relay))this.directFailures++;
        if(this.relay && (iceFailure || Object.hasOwn(turnMessages,type) || type==='startup')){
            const code=Object.hasOwn(turnMessages,type)?type:
                this.trace.stunErrors?.has(401)?'TURN-03':this.trace.stunErrors?.has(438)?'TURN-02':'TURN-05';
            entry.error={code,title:turnMessages[code],phase:2,help:'Prueba otra red o pide al anfitrión que elija Automático.'};
        }else if(!this.host&&iceFailure&&this.policy==='direct'){
            entry.error.title='Esta red no admite el enlace directo en modo Competitivo';
        }else if(!this.host&&iceFailure&&!exports.turnEnabled){
            entry.error.help+=' TURN no está habilitado.';
        }
        this.failures = [...this.failures.slice(-2), entry];
        const ongoing = this.host ? this.connected : !!this.board;
        // Solo la ausencia confirmada por señalización cuenta. Recargar puede liberar el ID brevemente.
        if (!this.host && ongoing) {
            this.missingHost = type === 'peer-unavailable' ? this.missingHost + 1 : 0;
            if (this.missingHost >= 4) return this.fail('La sala ya no está disponible. El anfitrión se desconectó.');
        }
        if (!this.host) {
            this.connected = false;
            this.synced = false;
            this.nextOffset=undefined;
            this.conn = undefined;
        }
        this.attempts++;
        this.busy = false;
        const waitingForHost = !this.host && /^SALA-0[12]$/.test(entry.error.code);
        const limit = (waitingForHost && !this.directFailures) || (this.restored && type === 'unavailable-id') ? 7 : 3;
        const mustRelay=this.policy==='relay'&&/^TURN-0[1346]$/.test(entry.error.code);
        const pendingRelay=!this.host&&iceFailure&&!this.relay&&exports.turnEnabled&&this.policy==='auto'&&!this.failures.some(f=>f.error.code.startsWith('TURN-'));
        if (mustRelay || (!ongoing && ((!pendingRelay&&this.attempts >= limit) || /^(WEB-|SIG-04)/.test(entry.error.code)))) {
            this.paused = true;
            const peer = this.peer;
            this.peer = undefined;
            queueMicrotask(() => peer?.destroy());
            this.show(entry.error.title);
            return;
        }
        const switching=!this.host && iceFailure && !this.relay && this.policy==='auto' && exports.turnEnabled;
        const delay = switching ? 150 : Math.min(6000, 1400 * this.attempts);
        this.retry = setTimeout(() => { this.retry = undefined; this.retryNow(); }, delay);
        this.show(switching?'Sin respuesta directa. Probando TURN…':waitingForHost ? 'Pide al anfitrión que vuelva a Pulso y mantenga la pantalla encendida. Reintentando…' :
            entry.error.title + '. Reintentando…' + (this.host && this.connected ? ' Los jugadores conectados pueden seguir jugando.' : ''));
    }
    fail(reason) {
        this.terminal = true;
        this.board = undefined;
        this.busy = false;
        this.connected = false;
        this.failures = [];
        this.stop();
        this.show(reason);
    }
    receive(c, m) {
        if (!m)
            return;
        this.last = now();
        if (m.type === 'ping') {
            send(c, { type: 'pong', sent: m.sent, at: this.last });
            return;
        }
        if (m.type === 'sync') {
            // Keep a single local target while a gate is open.
            if(!this.synced||this.board?.stage!=='open')this.offset=m.delta;
            else this.nextOffset=m.delta;
            this.synced = true;
            if (this.board) {
                const me = this.board.players.find(p => p.id === this.id);
                if (me)
                    me.rtt = m.rtt;
            }
            this.notify();
            return;
        }
        if(m.type==='avatarResult'){
            this.avatarError=m.ok?'':'Esa combinación ya está en uso. Elige otra.'
            if(m.ok){save('face',m.face);save('color',m.color)}
            this.notify();return
        }
        if (m.type === 'bye') {
            this.fail(m.reason);
            return;
        }
        if (m.type !== 'state')
            return;
        clearTimeout(this.watchdog);
        clearTimeout(this.retry);
        this.retry = undefined;
        this.busy = false;
        this.trace.joined = true;
        this.failures = [];
        this.directFailures = 0;
        if(m.board.stage!=='open'&&this.nextOffset!==undefined){
            this.offset=this.nextOffset;
            this.nextOffset=undefined;
        }
        this.missingHost = 0;
        this.board = m.board;
        this.id = m.id;
        this.connected = true;
        this.attempts = 0;
        this.show('');
    }
    accept(c) {
        (0, ice_ts_1.prepareAnswer)(c);
        let link;
        // Allow the client's ICE check to finish before timing out its greeting.
        const expire = () => { if (!link)
            c.close(); };
        let limit = setTimeout(expire, 41000);
        c.on('open', () => {
            clearTimeout(limit);
            if (!link)
                limit = setTimeout(expire, 9000);
        });
        const disconnect = () => {
            clearTimeout(limit);
            if (!link || this.links.get(link.id) !== link || this.stopped)
                return;
            this.links.delete(link.id);delete this.room.users[link.id];
            const p = this.game.player(link.id);
            if (p) {
                p.online = false;
                p.rtt = null;
            }
            this.broadcast();
        };
        c.on('error', disconnect);
        c.on('close', disconnect);
        const reject = (reason) => { send(c, { type: 'bye', reason }); setTimeout(() => c.close(), 250); };
        c.on('data', raw => {
            const t = now(), m = raw;
            if (!m || this.stopped)
                return;
            if (!link) {
                if (m.type !== 'hello' || typeof m.token !== 'string' || !/^[a-f0-9]{32}$/.test(m.token))
                    return c.close();
                if (this.blocked.has(m.token))
                    return reject('El anfitrión te retiró de la sala.');
                const id = this.identities.get(m.token) || (0, game_ts_1.random)();
                let p = this.game.player(id);
                const tv=!!m.tv&&m.tv===this.room.tv
                if(m.tv&&!tv)return reject('Enlace de TV incorrecto.')
                if(this.links.size>=40&&!this.links.has(id))return reject('Sala llena.')
                const name=p?.name||this.unique(clean(m.name)||'Jugador '+(this.game.b.players.length+1),id)
                const {avatars,colors}=game_ts_1,n=this.game.b.players.length
                const face=avatars.includes(m.face)?m.face:avatars[n%avatars.length],color=colors.includes(m.color)?m.color:colors[n%colors.length]
                this.room.users[id]={id,name,tv,at:Date.now(),face,color}
                if(!p&&!tv&&this.game.b.stage==='lobby'){
                    if(n>=32){delete this.room.users[id];return reject('Sala llena.')}
                    p={id,name,...game_ts_1.pickAvatar(this.room,this.game.b,id,face,color,true),score:0,online:true,rtt:null}
                    this.game.b.players.push(p)
                }
                this.identities.set(m.token,id)
                clearTimeout(limit);
                const old = this.links.get(id);
                link = { c, id, tv, scheduled:m.scheduled===true, last: t, sent: -Infinity, samples: [] };
                link.route=c.metadata?.pulsoIce==='TURN'?'TURN':'Directa';
                this.links.set(id, link);
                if (old) {
                    send(old.c, { type: 'bye', reason: 'Continuaste la partida en otra pestaña.' });
                    setTimeout(() => old.c.close(), 200);
                }
                if(p){p.online=true;p.rtt=null;}
                this.broadcast();
                this.ping(link, t);
                return;
            }
            if (this.links.get(link.id) !== link)
                return;
            const p = this.game.player(link.id);
            if (m.type === 'pong' && m.sent === link.sent && link.answered!==link.sent && Number.isFinite(m.at)) {
                link.last = t;this.room.users[link.id].at=Date.now();
                link.answered=link.sent;
                const sample = { time:t, rtt: t - link.sent, delta: (t + m.sent) / 2 - m.at };
                link.samples = [...link.samples.slice(-5), sample];
                const best=latency(link.samples,t);
                const rtt=Math.round(best.rtt);
                if(p)p.rtt=rtt;send(c, { type: 'sync', delta: best.delta, rtt });
                this.notify();
            }
            else if (!p) return;
            else if(m.type==='command'&&['steal','bet','profile','report'].includes(m.action)){
                const ok=game_ts_1.modify(this.room,this.game,{id:p.id},m,false,t)
                if(m.action==='profile')send(c,{type:'avatarResult',ok:!!ok,face:p.face,color:p.color})
                this.broadcast()
            }
            else if (m.type === 'tap') {
                const advanced = this.game.tick(t);
                const credit=link.credit||0;
                const counted = this.game.hit(p.id, m.turn, m.gate, t,credit);
                // Broadcast the final order immediately. Coalesce interim counts on the next tick.
                if (advanced || (counted && (this.game.tick(t) || !m.gate)))
                    this.broadcast();
                else if (counted)
                    this.progressPending = true;
            }
            else if (m.type === 'name' && this.game.b.stage === 'lobby' && clean(m.name)) {
                p.name = this.unique(clean(m.name), p.id);
                this.broadcast();
            }
        });
    }
    unique(name, id) {
        let n = name, i = 1;
        while (this.game.b.players.some(p => p.id !== id && p.name.toLowerCase() === n.toLowerCase()))
            n = name.slice(0, 14) + ' ' + (++i);
        return n;
    }
    prepareOpening(t){
        const b=this.game.b
        for(const link of this.links.values()){
            link.credit=creditFor(link.samples,t,b.rules.credit)
        }
        return openingLead(b,this.links,t)
    }
    connectionDetails(p){
        const link=this.links.get(p.id)
        if(!link)return 'Sin conexión'
        const t=now(), b=this.game.b
        const {rtt,jitter,count}=latency(link.samples,t)
        const credit=b.stage==='open'?link.credit||0:creditFor(link.samples,t,b.rules.credit)
        const stable=jitter<=15?'Estable':jitter<=45?'Variable':'Inestable'
        const sync={off:'Desactivada',auto:'Automática',precise:'Precisa'}
        return [p.name+' · '+link.route,
            count?'Ping: '+Math.round(rtt)+' ms':'Midiendo ping…',
            count>=3?'Variación: '+Math.round(jitter)+' ms · '+stable:'Calculando estabilidad…',
            'Compensación: '+credit+' ms',
            'Sincronización: '+(sync[b.rules.syncMode]||sync.auto)].join('\n')
    }
    ping(l, t) {
        if(l.c.peerConnection && (!l.checked || t-l.checked>12000)){
            l.checked=t;
            void updateRoute(l);
        }
        l.sent = t; send(l.c, { type: 'ping', sent: t }); }
    tick() {
        const t = now();
        const resumed = t - this.lastTick > 5000;
        this.lastTick = t;
        if (this.host) {
            if (this.game.tick(t) || this.progressPending)
                this.broadcast();
            for (const l of this.links.values()) {
                if (resumed) {
                    l.samples=[];
                    l.last = t;
                    this.ping(l, t);
                } else if (t - l.last > 9500)
                    l.c.close();
                else {
                    // Don't overwrite an outstanding ping on slow connections.
                    const measuring=['read','tie'].includes(this.game.b.stage)
                    const interval=l.samples.length<3?450:measuring?900:2200
                    if(t-l.sent>(l.answered===l.sent?interval:3000))this.ping(l,t)
                }
            }
        }
        else if (this.connected && resumed)
            this.last = t;
        else if (this.connected && t - this.last > 10000)
            this.again('heartbeat');
    }
    broadcast() {
        this.progressPending = false;
        for (const link of this.links.values())this.sendBoard(link);
        this.notify();
    }
    sendBoard(link){
        clearTimeout(link.delayed)
        const {id,c,tv}=link,b=this.game.b
        if(this.stopped||this.links.get(id)!==link)return
        // Older clients light up as soon as they receive an open board.
        const remaining=b.started-now()
        if(!link.scheduled&&b.stage==='open'&&b.paused===undefined&&remaining>0){
            link.delayed=setTimeout(()=>this.sendBoard(link),Math.ceil(remaining))
            return
        }
        send(c,{type:'state',board:game_ts_1.stateFor(this.game,{id},false,tv,this.room),id})
    }
    command(m){return send(this.conn,{...m,type:'command'})}
    kick(id) {
        delete this.room.users[id]
        const link = this.links.get(id);
        this.links.delete(id);
        for (const [token, pid] of this.identities)
            if (pid === id)
                this.blocked.add(token);
        if (link) {
            send(link.c, { type: 'bye', reason: 'El anfitrión te retiró de la sala.' });
            setTimeout(() => link.c.close(), 200);
        }
        this.game.b.players = this.game.b.players.filter(p => p.id !== id);
        this.broadcast();
    }
    rename(name) { save('name', clean(name)); send(this.conn, { type: 'name', name }); }
    aid(kind, turn) { send(this.conn, { type: 'aid', kind, turn }); }
    tap(view = this.board) { return !!(this.connected && view && send(this.conn, { type: 'tap', turn: view.turn, gate: view.gate })); }
    stop(reason = 'El anfitrión cerró la sala.') {
        if (this.stopped)
            return;
        this.stopped = true;
        this.cancelCheck();
        clearInterval(this.ticker);
        clearInterval(this.inspect);
        clearTimeout(this.retry);
        clearTimeout(this.watchdog);
        for (const { c } of this.links.values())
            send(c, { type: 'bye', reason });
        const p = this.peer;
        if (this.host && this.links.size)
            setTimeout(() => p?.destroy(), 200);
        else
            p?.destroy();
    }
}
exports.Room = Room;
// A brief registration only. Never joins a room or sends a player name.
function checkService(done, opts = options(), restore=null) {
    let peer, closed = false;
    const trace = new connection_ts_1.Trace();
    const timeout = setTimeout(() => finish('timeout'), 10000);
    function dispose() {
        closed = true;
        clearTimeout(timeout);
        queueMicrotask(() => peer?.destroy());
    }
    function finish(type) {
        if (closed)
            return;
        dispose();
        done(type ? { ok: false, entry: trace.entry(type) } : { ok: true, ms: trace.clock() });
    }
    try {
        if (typeof WebSocket === 'undefined')
            finish('no-ws');
        else if (typeof RTCPeerConnection === 'undefined')
            finish('no-rtc');
        else {
            peer = new peerjs_1.Peer('pulsoplayer-' + (0, game_ts_1.random)(24), opts);
            trace.watch(peer);
            peer.on('error', e => finish(e.type));
            peer.on('open', () => finish());
            peer.on('connection', c => c.close());
            peer.on('disconnected', () => finish('signal-lost'));
        }
    }
    catch {
        finish('startup');
    }
    return dispose;
}
