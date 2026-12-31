// Las claves históricas no cambian al editar la pregunta que se lee en voz alta.
const questionData = new WeakMap()
for (const group of /*QUESTION_GROUPS*/[]) {
    const {category, rows, patterns} = group
    const pools = []
    for (const {level, ask, answer, requires} of patterns) {
        rows.forEach((row,i)=>{
            const original = row[answer]
            if (!original || (requires != null && !row[requires])) return
            const q = ask.replace(/#(inicial|elemento|\d?)/g, (_, n) => {
                if (n === 'inicial') return original[0]
                if (n === 'elemento') return (row[1] || row[2]).toLowerCase()
                return row[+n]
            })
            const edit = oralQuestion(group.id,row,answer,i,q)
            const target = edit.target ?? answer
            const a = edit.a ?? row[target]
            const pool = edit.pool || (pools[target] ??= [...new Set(rows.map(r=>r[target]).filter(Boolean))])
            const wrong = relatedChoices(group,row,target,a,pool)
            if (wrong.length<3) {
                const rest=pool.filter(v=>v!==a && !wrong.includes(v))
                for(let j=0;j<rest.length && wrong.length<3;j++)wrong.push(rest[(i*7+j)%rest.length])
            }
            if (wrong.length<3) throw Error('Faltan distractores en '+group.id+': '+q)
            const hint = edit.hint || relatedHint(group,row,target,a) || questionHint(a,i)
            const card = {category,level,q,a,wrong,hint,kind:edit.kind||group.id+'-'+target}
            if(edit.prompt)card.prompt=edit.prompt
            questionData.set(card,{group,row,answer,alternate:edit.alternate})
            bank.push(card)
        })
    }
}

// Si hay suficientes datos, el comodín ofrece rivales de la misma época,
// deporte, región o familia. No altera el orden de las tablas originales.
function relatedChoices({id,rows},row,col,a,pool){
    if (/^\d+$/.test(a)) {
        return pool.filter(v=>v!==a).sort((x,y)=>Math.abs(x-a)-Math.abs(y-a)).slice(0,3)
    }
    const by={fauna:1,platos:2,provincias:1,medallas:1,historia:1}[id]
    if(by===undefined || col===by)return []
    const similar=rows.filter(r=>r[by]===row[by] && r[col] && r[col]!==a)
    if(id==='historia'||id==='medallas'){
        const year=id==='historia'?3:0
        similar.sort((x,y)=>Math.abs(x[year]-row[year])-Math.abs(y[year]-row[year]))
    }
    return [...new Set(similar.map(r=>r[col]))].slice(0,3)
}

function relatedHint({id,rows},row,col,a){
    if(col!==2 || !['anime','cine','juegos'].includes(id))return
    const other=rows.find(r=>r!==row && r[col]===a && !r[0].includes(a))
    if(other)return 'También trabajó en «'+other[0]+'».'
}

function questionHint(a,i) {
    if (/^\d+$/.test(a)) {
        if (a.length===4) return 'Fue entre '+(+a-3-i%5)+' y '+(+a+6-i%5)+'.'
        const start=Math.max(0,+a-2-i%5)
        return 'Está entre '+start+' y '+(start+8)+'.'
    }
    // Reserva la inicial y la longitud para el otro comodín.
    const name=a.replace(/ (II|III|IV|V|VI|VII|VIII|IX|X)$/,'')
    const text=name.replace(/[^\p{L}\p{N}]/gu,'')
    if(name!==a)return 'Sin el numeral, termina en «'+text.slice(-3)+'».'
    const n=text.length>6?3:text.length>3?2:1
    return 'Termina en «'+text.slice(-n)+'».'
}
