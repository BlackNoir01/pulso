// Las tarjetas base conservan su enunciado como clave de historial y exclusión.
// Las filas compartidas no se envían a los jugadores ni se guardan con la partida.
const questionData = new WeakMap()
for (const group of /*QUESTION_GROUPS*/[]) {
    const {category, rows, patterns} = group
    for (const {level, ask, answer, requires} of patterns) {
        const choices = [...new Set(rows.map(row => row[answer]).filter(Boolean))]
        rows.forEach((row, i) => {
            const a = row[answer]
            if (!a || (requires != null && !row[requires])) return
            const q = ask.replace(/#(inicial|elemento|\d?)/g, (_, n) => {
                if (n === 'inicial') return a[0]
                if (n === 'elemento') return (row[1] || row[2]).toLowerCase()
                return row[+n]
            })
            const others = choices.filter(v => v !== a && !q.includes('«'+v+'»'))
            const same = ask.includes('#inicial') ? others.filter(v => v[0] === a[0]) : []
            const pool = same.length >= 3 ? same : others
            const wrong = [0,1,2].map(j => pool[(i*7+j)%pool.length])
            const hint = questionHint(a,i)
            const card = {category,level,q,a,wrong,hint}
            questionData.set(card,{group,row,answer})
            bank.push(card)
        })
    }
}
function questionHint(a,i) {
    if (/^\d+$/.test(a)) return 'Está entre '+Math.max(0,+a-2-i%6)+' y '+(+a+7-i%6)+'.'
    return 'Empieza por '+a[0]+' y tiene '+Array.from(a.replace(/ /g,'')).length+' caracteres sin espacios.'
}
