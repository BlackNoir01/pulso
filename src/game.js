exports.Game = exports.rank = exports.codeChars = exports.random = exports.defaults = exports.allAids = exports.aids = void 0;
exports.deck = deck;
exports.participation = participation;
exports.empty = empty;
exports.buzzerState = buzzerState;
exports.aids = { choices: '4 alternativas', time: 'Llamada a un amigo', hint: 'Pista', letter: 'Primera letra' };
exports.allAids = Object.keys(exports.aids);
exports.defaults = { category: 'Todas las categorías', rounds: 10, buzzSeconds: 5, seconds: 30, tie: 10, penalty: 1 };
const random = (len = 16, alphabet = '0123456789abcdef') => Array.from(crypto.getRandomValues(new Uint8Array(len)), v => alphabet[v % alphabet.length]).join('');
exports.random = random;
exports.codeChars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function deck(bank, rules) {
    const list = bank.filter(item => rules.category === exports.defaults.category || item.category === rules.category);
    for (let i = list.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
    }
    return list.slice(0, rules.rounds);
}
const rank = (b) => [...b.players].sort((a, c) => c.score - a.score);
exports.rank = rank;
exports.finalRows = scores => scores.map(({id,name,score})=>({
    p:{id,name,score}, place:1+scores.findIndex(q=>q.score===score)
})).filter(row=>row.place<=3);
// Count only players able to press in this opening, including a tie-break.
function participation(b) {
    const eligible = b.players.filter(p => p.online && !p.out && !p.bench && !b.early.includes(p.id) && !b.done.includes(p.id) &&
        (!b.tied.length || b.tied.includes(p.id)));
    const pressed = new Set(b.queue.map(h => h.id));
    return { count: eligible.filter(p => pressed.has(p.id)).length, total: eligible.length };
}
function empty(rules) {
    return { stage: 'lobby', players: [], rules, round: 0, turn: '', gate: '', deadline: 0, started: 0, category: '', question: '', answer: '', early: [], queue: [], done: [], tied: [], active: '', note: '', winner: '' };
}
class Game {
    b;
    cards = [];
    seen = new Set();
    used = new Map();
    start(bank) {
        if (this.b.stage !== 'lobby')
            return;
        const rules = this.b.rules;
        const pool = deck(bank, { ...rules, rounds: bank.length });
        const fresh = pool.filter(c => !this.seen.has(c.q));
        this.cards = [...fresh, ...pool.filter(c => this.seen.has(c.q))].slice(0, rules.rounds);
        this.pool = pool;
        this.resetAt = fresh.length;
        this.next();
    }
    pool = [];
    resetAt = -1;
    stats(p) { return p.stats ??= { hits: 0, miss: 0, early: 0, sum: 0, count: 0 }; }
    pause(now) {
        const b = this.b;
        if (b.paused !== undefined) {
            const elapsed = now - b.paused;
            if (b.deadline)
                b.deadline += elapsed;
            if (b.stage === 'open')
                b.started += elapsed;
            delete b.paused;
        }
        else if (!['lobby', 'final'].includes(b.stage) && !this.tick(now))
            b.paused = now;
    }
    chooseAid(id, now) {
        const b=this.b;
        if(b.paused!==undefined || !this.options(id).length || !this.player(id)?.online) return;
        this.pause(now);
        if(b.paused!==undefined) b.selecting=true;
    }
    resolveAid(kind,now) {
        const b=this.b;
        if(!b.selecting || b.paused===undefined) return;
        delete b.selecting;
        this.pause(now);
        if(kind && !this.use(b.active,b.turn,kind,now)) this.chooseAid(b.active,now);
    }
    options(id) {
        const b = this.b, used = this.used.get(id) || [];
        if (b.stage !== 'judge' || b.active !== id || b.help || used.length >= (b.rules.limit ?? 4))
            return [];
        return exports.allAids.filter(k => (b.rules.enabled ?? exports.allAids).includes(k) && !used.includes(k));
    }
    use(id, turn, kind, now) {
        const b = this.b, c = this.cards[b.round - 1];
        if (!c || turn !== b.turn || b.paused !== undefined || now >= b.deadline || !this.options(id).includes(kind) || !this.player(id)?.online)
            return false;
        const answer = c.a.split(' o ')[0];
        let values = [];
        if (kind === 'choices') {
            if (c.wrong?.length !== 3)
                return false;
            values = [...c.wrong];
            values.splice(Math.floor(Math.random() * 4), 0, answer);
        }
        else if (kind === 'hint')
            values = [c.hint || ''];
        else if (kind === 'letter') {
            const word = answer.replace(/^(la|el|un|una) /i, '').replace(/[^0-9a-záéíóúüñ]/gi, '');
            values = [word[0].toUpperCase() + ' · ' + word.length + (/^[0-9]+$/.test(word) ? ' cifras' : ' letras') + ' (sin artículos ni espacios)'];
        }
        else {
            b.answerLeft = b.deadline - now;
            b.deadline = now + 45000;
        }
        this.used.set(id, [...(this.used.get(id) || []), kind]);
        b.help = { kind, values };
        return true;
    }
    group = 0;
    tail = [];
    constructor(rules) { this.b = empty(rules); }
    feedback = new Map();
    updatePositions() {
        const {players,round} = this.b;
        if (!round) return;
        for (const p of players) {
            const place = 1 + players.filter(x => x.score > p.score).length;
            const shared = players.some(x => x.id !== p.id && x.score === p.score);
            const last = this.feedback.get(p.id);
            const before = last?.round === round ? last.before : last?.place;
            const delta = before === undefined ? 0 : before - place;
            const pick = (...list) => list[(round - 1) % list.length];
            const steps = Math.abs(delta) === 1 ? 'un puesto' : Math.abs(delta) + ' puestos';
            const movement = delta > 0 ? pick('¡Subiste ' + steps + '!', '¡Avanzaste ' + steps + '!', '¡Ganaste ' + steps + '!') :
                delta < 0 ? pick('Bajaste ' + steps, 'Retrocediste ' + steps, 'Perdiste ' + steps) :
                pick('Mantienes tu posición', 'Sigues en el mismo puesto', 'Conservas tu lugar');
            let title, detail = before === undefined ? '' : movement;
            if (place === 1 && shared && players.every(x=>x.score===p.score))
                title = pick('¡Todos empatados!', '¡Empate total!', '¡Van a la par!');
            else if (place === 1)
                title = shared ? pick('¡Compartes la cima!', '¡Empate en la punta!', '¡Comparten el primer lugar!') :
                    pick('¡Estás en la cima!', '¡Vas en cabeza!', '¡Lideras la partida!', '¡El primer lugar es tuyo!');
            else if (place === 2)
                title = pick('¡Estás en el podio!', '¡Vas en segundo lugar!', '¡Solo un puesto te separa de la cima!', '¡La plata es tuya!');
            else if (place === 3)
                title = pick('¡Estás en el podio!', '¡Vas en tercer lugar!', '¡Tienes el bronce!', '¡Cierras el podio!');
            else if (place === 4)
                title = pick('¡A un puesto del podio!', '¡El podio está cerca!', '¡Vas en cuarto lugar!');
            else {
                title = before === undefined ? '¡Ya estás en carrera!' : movement;
                detail = pick('Vas en el puesto ' + place, 'Tu posición es la ' + place + '.ª', 'Puesto ' + place + ' de ' + players.length);
            }
            this.feedback.set(p.id, {round, before, place, title, detail});
        }
    }
    publicView(id) {
        const b = this.b;
        const open = b.stage === 'open';
        const personal = ['result','final'].includes(b.stage) && this.feedback.get(id);
        return { ...b, players: b.players.map(({id,name,online,rtt}) => ({id,name,online,rtt})),
            podium: b.stage==='final' ? exports.finalRows(rank(b)) : undefined,
            myPlace: b.stage==='final' ? personal?.place : undefined,
            personal: personal && {title:personal.title, detail:personal.detail, streak:this.player(id)?.stats?.streak},
            help: b.active === id ? (b.help?.kind==='choices'?{kind:'choices',values:[]}:b.help) : undefined, available: [], question: b.stage === 'read' ? '' : b.question, answer: ['result', 'final'].includes(b.stage) ? b.answer : '',
            queue: open ? [] : b.queue, progress: open ? participation(b) : undefined,
            registered: open && b.queue.some(h => h.id === id) };
    }
    player(id) { return this.b.players.find(p => p.id === id); }
    restart() {
        this.b = { ...empty(this.b.rules), players: this.b.players.filter(p => p.online).map(p => ({ ...p, score: 0, stats: undefined })) };
        this.cards = [];
        this.used.clear();
        this.feedback.clear();
    }
    next() {
        const b = this.b;
        if (!['lobby', 'result'].includes(b.stage))
            return;
        if (b.round >= this.cards.length) {
            this.end();
            return;
        }
        const card = this.cards[b.round];
        if (b.round === this.resetAt)
            this.pool.forEach(c => this.seen.delete(c.q));
        this.seen.add(card.q);
        this.b = { ...empty(b.rules), round: b.round + 1, players: b.players, stage: 'read', turn: (0, exports.random)(), question: card.prompt || card.q, answer: card.a, category: card.category };
        this.group = 0;
        this.tail = [];
    }
    end() { this.updatePositions(); this.b.stage = 'final'; this.b.deadline = 0; this.b.active = ''; this.b.gate = ''; }
    open(now) {
        const b = this.b;
        if (b.stage !== 'read' && b.stage !== 'tie')
            return;
        if (b.stage === 'tie') {
            this.group++;
            this.tail = b.queue.filter(h => !b.tied.includes(h.id));
            b.queue = [];
            b.turn = (0, exports.random)();
        }
        b.stage = 'open';
        b.gate = (0, exports.random)();
        b.started = now;
        b.deadline = now + exports.defaults.buzzSeconds * 1000;
        b.note = '';
    }
    hit(id, turn, gate, now, credit = 0) {
        const b = this.b, p = this.player(id);
        if (b.paused !== undefined || !p?.online || turn !== b.turn || b.early.includes(id) || b.done.includes(id) || b.queue.some(h => h.id === id))
            return false;
        if ((b.stage === 'read' || (b.stage === 'open' && !b.tied.length)) && gate === '') {
            this.stats(p).early++;
            b.early.push(id);
            p.score -= b.rules.penalty;
            return true;
        }
        if (b.stage !== 'open' || !b.gate || gate !== b.gate || now < b.started || now >= b.deadline || (b.tied.length && !b.tied.includes(id)))
            return false;
        now -= credit;
        this.stats(p).count++;
        this.stats(p).sum += Math.max(0, now - b.started);
        b.queue.push({ id, ms: Math.max(0, now - b.started), group: this.group });b.queue.sort((a,c)=>a.ms-c.ms);
        return true;
    }
    tick(now) {
        const b = this.b;
        if (b.paused !== undefined)
            return false;
        if (b.stage === 'open') {
            if(now < b.started)return false;
            const { count, total } = participation(b);
            if (now < b.deadline && count < total)
                return false;
            b.queue.push(...this.tail);
            this.tail = [];
            b.tied = [];
            b.gate = '';
            this.assign(now, total ? 'Tiempo agotado' : 'Sin jugadores habilitados');
            return true;
        }
        if (b.stage === 'judge' && now >= b.deadline) {
            if(b.answerLeft!==undefined){
                b.deadline+=b.answerLeft;
                delete b.answerLeft;
                if(now<b.deadline)return true;
            }
            this.pass(now);
            return true;
        }
        return false;
    }
    assign(now, reason) {
        const b = this.b;
        b.help = undefined;
        delete b.answerLeft;
        b.active = '';
        b.deadline = 0;
        b.tied = [];
        const available = b.queue.filter(h => !b.done.includes(h.id) && this.player(h.id)?.online && !this.player(h.id).out && !this.player(h.id).bench);
        if (!available.length) {
            this.finish(reason);
            return;
        }
        const first = available[0];
        const same = available.filter(h => h.group === first.group && h.ms - first.ms <= b.rules.tie);
        if (same.length > 1 && b.rules.tie > 0) {
            b.stage = 'tie';
            b.tied = same.map(h => h.id);
        }
        else {
            b.stage = 'judge';
            b.active = first.id;
            b.deadline = now + b.rules.seconds * 1000;
        }
    }
    pass(now) {
        if(this.b.answerLeft!==undefined)return;
        if (this.b.stage !== 'judge')
            return;
        if (this.b.paused !== undefined)
            return;
        const p = this.player(this.b.active);
        if (p)
            this.stats(p).miss++;
        this.b.done.push(this.b.active);
        this.assign(now, 'Sin aciertos');
    }
    correct(now) {
        const b = this.b, p = this.player(b.active);
        if (!p || b.stage !== 'judge' || this.tick(now) || b.answerLeft!==undefined)
            return;
        if (b.paused !== undefined)
            return;
        this.stats(p).hits++;
        b.points = b.help ? 1 : 2; p.score += b.points;
        b.winner = p.id;
        this.finish('¡Respuesta correcta!');
    }
    finish(note = 'Pregunta omitida') {
        const b = this.b;
        if (b.stage === 'result' || b.stage === 'final') return;
        for (const player of b.players) {
            const stats = this.stats(player);
            stats.streak = b.winner === player.id ? (stats.streak || 0) + 1 : 0;
        }
        b.stage = 'result';
        this.updatePositions();
        b.gate = '';
        b.note = note;
        b.deadline = 0;
        b.active = '';
        b.tied = [];
    }
}
exports.Game = Game;
// A red button accepts a false start. Only an authorized open turn is green.
function buzzerState(b, id, sent, now) {
    if (b.paused !== undefined || !b.players.some(p => p.id === id && p.online && !p.out && !p.bench) || b.early.includes(id) || b.done.includes(id)
        || b.registered || sent === b.turn || b.queue.some(h => h.id === id) || (b.tied.length && !b.tied.includes(id)))
        return 'blocked';
    if (b.stage === 'read')
        return 'waiting';
    if (b.stage === 'open' && b.gate && now >= b.started && now < b.deadline)
        return 'ready';
    return 'blocked';
}
