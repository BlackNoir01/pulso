// Una fila conserva siempre su q original. Las alternativas cambian la
// pregunta visible, la solución y los comodines juntos solo en la partida.
function pickOne(items) {
    return items[Math.floor(Math.random()*items.length)]
}
function shuffled(items) {
    const copy = items.slice()
    for (let i=copy.length-1;i>0;i--) {
        const j = Math.floor(Math.random()*(i+1))
        ;[copy[i],copy[j]] = [copy[j],copy[i]]
    }
    return copy
}

function visualChoices(card) {
    const forms=[card]
    if(!card.image?.startsWith('grid:'))return forms
    const numbers=card.image.match(/\d+/g)?.map(Number)||[]
    const [x,y,z]=numbers
    const alternate=(kind,prompt,a,wrong,hint)=>{
        forms.push({...card,kind,prompt,a:String(a),wrong:wrong.map(String),hint})
    }
    const arithmetic=(prompt,n,hint)=>alternate('cálculo',prompt,n,[n+1,n+2,n-1],hint)
    switch(card.kind){
    case 'suma':
        arithmetic('Si duplicas el número que falta para llegar a '+y+', ¿qué resultado obtienes?',2*Number(card.a),'Resuelve la suma y luego multiplica por dos.')
        break
    case 'dobles':
        arithmetic('La serie empieza en '+x+' y se duplica. ¿Qué término vendría justo después del signo de interrogación?',Number(card.a)*2,'Duplica dos veces el último valor visible.')
        break
    case 'serie':
        arithmetic('En esta serie que empieza por '+x+', ¿cuánto crece el tamaño del salto en cada paso?',z-2*y+x,'Compara el segundo salto con el primero.')
        break
    case 'productos':
        arithmetic('La tabla empieza por '+x+'. ¿Qué resultado daría multiplicar los dos primeros números de la última fila y sumar uno?',Number(card.a)+1,'Calcula el producto antes de sumar.')
        break
    case 'sistema':
        arithmetic('Las sumas dan '+x+' y '+y+'. ¿Cuánto vale el círculo?',x-y,'Resta la segunda igualdad a la primera.')
        break
    case 'ecuación':
        arithmetic('Las dos figuras suman '+x+'. Si la primera vale '+(x-Number(card.a))+', ¿cuánto valen dos de la segunda?',2*Number(card.a),'Despeja la segunda figura y duplica su valor.')
        break
    case 'dirección':
    case 'giro': {
        const compass=['Arriba','Derecha','Abajo','Izquierda']
        const opposite=compass[(compass.indexOf(card.a)+2)%4]
        alternate('opuesta',card.q+' Da la dirección contraria.',opposite,compass.filter(v=>v!==opposite),'Gira el resultado media vuelta.')
        break
    }
    }
    return forms
}

function presentations(card) {
    const data = questionData.get(card)
    if (!data) return card.category==='Visuales'?visualChoices(card):[card]
    const {group,row,answer} = data
    const {id,rows} = group
    const [name,first,second,third,fourth] = row
    const base = { ...card, kind:id+'-'+answer }
    const forms = [base]

    function add(kind,prompt,col,options,tip) {
        const a = typeof col==='number' ? row[col] : col
        if (!a || !prompt || prompt.includes('undefined')) return
        const pool = options || rows.map(r=>r[col])
        const wrong = shuffled([...new Set(pool.filter(x=>x && x!==a))]).slice(0,3)
        if (wrong.length!==3) return
        if (prompt.includes('{lista}')) {
            const [x,y,z,w]=shuffled([a,...wrong])
            prompt=prompt.replace('{lista}',x+', '+y+', '+z+' o '+w)
        }
        if (prompt.length>160) return
        forms.push({...card,kind,prompt,a,wrong,hint:tip || questionHint(a,Math.floor(Math.random()*6))})
    }

    // Una pista inversa abierta solo se ofrece si identifica una única fila.
    function reverse(col,prompt,target=0) {
        if (row[col] && rows.filter(r=>r[col]===row[col]).length===1)
            add('inversa',prompt,target)
    }

    // Cada opción es un dato de otra fila de la misma tabla.
    function identify(col,label,subject=0) {
        const key = row[col], correct = row[subject]
        if (!key || !correct) return
        const valid = rows.filter(r=>r[col] && r[subject] && r[col]!==key)
        const distractors = shuffled([...new Set(valid.map(r=>r[subject]))]).slice(0,3)
        if (distractors.length!==3 || distractors.includes(correct)) return
        add('selección',label+'{lista}?',subject,distractors)
    }

    function shared(col,label,subject=0) {
        const same = rows.filter(r=>r!==row && r[col]===row[col] && r[subject]!==row[subject])
        if (!same.length || !row[col]) return
        const other = pickOne(same)
        add('coincidencia',label(row[subject],other[subject]),col)
        // Tres comparten una propiedad; el cuarto es la respuesta.
        if (!group.odd?.[col]) return
        const different = pickOne(rows.filter(r=>r[col] && r[col]!==row[col]))
        if (!different) return
        const trio = rows.filter(r=>r[col]===different[col]).map(r=>r[subject])
        const options = shuffled([...new Set(trio)]).slice(0,3)
        if (options.length!==3 || options.includes(row[subject])) return
        const list = shuffled([...options,row[subject]]).join(', ')
        add('intruso',group.odd[col]+' '+list+'.',subject,options)
    }

    function dates(col,event,subject=0) {
        const year = +row[col]
        if (!year) return
        const candidates = rows.filter(r=>r[subject] && r[subject]!==row[subject] &&
            +r[col]>0 && Math.abs(year-r[col])>=2)
        if (candidates.length<3) return
        const peer = pickOne(candidates)
        const delta = Math.abs(year-peer[col])
        const gap = [delta+2,delta+1,delta>1?delta-1:delta+3].map(String)
        const pair = shuffled([row[subject],peer[subject]])
        add('intervalo','¿Cuántos años separan '+event+' de «'+pair[0]+'» y '+event+' de «'+pair[1]+'»?',String(delta),gap)
        const decade = Math.floor(year/10)*10
        add('década','¿En qué década tuvo lugar '+event+' de «'+row[subject]+'»?',String(decade),
            [decade-20,decade-10,decade+10].map(String),'La respuesta es el año en el que empieza la década.')
        const before = candidates.filter(r=>+r[col]<year)
        const after = candidates.filter(r=>+r[col]>year)
        const early = after.length>=3 && (before.length<3 || Math.random()<.5)
        const others = shuffled(early?after:before).slice(0,3).map(r=>r[subject])
        if (others.length!==3) return
        const verb = {'el nacimiento':'nació','el estreno':'se estrenó','el lanzamiento':'salió',
            'la publicación':'se publicó','la fundación':'se fundó','el Nobel de Literatura':'recibió el Nobel de Literatura'}[event]
        const who = ['el nacimiento','el Nobel de Literatura'].includes(event)?'Quién':'Cuál'
        add('cronología','¿'+who+' '+verb+(early?' primero':' en último lugar')+'? ¿{lista}?',subject,others)
    }

    switch(id) {
    case 'fauna':
        if (answer===1) {
            shared(1,(x,y)=>'¿A qué grupo zoológico pertenecen estos dos animales? '+x+' y '+y+'.')
            identify(1,'Grupo de '+first.toLowerCase()+'. ¿Qué animal pertenece a él? ¿')
        }
        if (answer===2) {
            shared(2,(x,y)=>'¿En qué continente viven de forma nativa estas dos especies? '+x+' y '+y+'.')
            identify(2,'Un viaje por '+second+'. ¿Cuál de estos animales es nativo de allí? ¿')
        }
        if (answer!==3) {
            add('rasgos',fourth+'. ¿Qué animal es?',0,null,'Su nombre científico es '+third+'.')
            const giveaway = /african|am[eé]ric|asi[aá]|oceanía|antárti|europ/i.test(fourth)
            if (answer===1 || !giveaway) add('hábitat',fourth+'. '+(answer===2?'¿En qué continente vive de forma nativa?':'¿A qué grupo zoológico pertenece?'),answer,null,'Se trata de '+name+'.')
        } else {
            reverse(3,'¿Qué animal se conoce en zoología como '+third+'?')
            add('rasgos',fourth+'. ¿Cuál es su nombre científico?',3,null,'Se trata de '+name+'.')
            const [genus,species]=third.split(' ')
            const parts=rows.map(r=>r[3].split(' '))
            add('género','En la clasificación de «'+name+'», ¿qué género completa «___ '+species+'»?',genus,parts.map(p=>p[0]))
            add('especie','Completa el nombre científico de «'+name+'». '+genus+' ___',species,parts.map(p=>p[1]))
        }
        break
    case 'artistas':
        if (answer===1) {
            add('intérprete','¿Quién hizo popular «'+fourth+'»? Nació en '+first+' en '+third+'.',0)
            shared(1,(x,y)=>'¿Qué país o territorio de nacimiento comparten '+x+' y '+y+'?')
            identify(1,'Nació en '+first+'. ¿Quién fue? ¿')
            add('canción','«'+fourth+'» es parte del repertorio de '+name+'. ¿En qué país o territorio nació?',1)
        }
        if (answer===0) {
            add('pistas','Nació en '+first+' en '+third+' y grabó «'+fourth+'». ¿Quién es?',0)
            reverse(2,'El disco «'+second+'» y la canción «'+fourth+'» tienen un intérprete en común. ¿Quién?',0)
            add('canción','¿Qué canción hizo popular '+name+'? ¿{lista}?',4)
        }
        if (answer===3) {
            dates(3,'el nacimiento')
            add('biografía','Nació en '+first+' en '+third+' e interpretó «'+fourth+'». ¿De quién se trata?',0)
        }
        break
    case 'libros':
        if (answer===1) {
            add('biblioteca','El libro es «'+name+'». ¿Qué nombre va en la portada como autor o autora?',2)
            shared(1,(x,y)=>'¿En qué idioma se escribieron tanto «'+x+'» como «'+y+'»?')
            identify(1,'¿Qué obra se escribió originalmente en '+first.toLowerCase()+'? ¿')
        }
        if (answer===2) {
            shared(2,(x,y)=>'¿Qué persona escribió tanto «'+x+'» como «'+y+'»?')
            identify(2,'En la biblioteca de '+second+', ¿qué título es de su autoría? ¿')
            add('pistas',fourth+' ¿Quién escribió esta obra?',2,null,'El título es «'+name+'».')
        }
        if (answer!==3) add('argumento',fourth+' ¿De qué obra se trata?',0,null,'Autoría de '+second+'.')
        else {
            dates(3,'la publicación')
            add('literatura',fourth+' Se publicó en '+third+'. ¿Quién lo escribió?',2)
        }
        break
    case 'discos':
        if (answer===1) {
            shared(1,(x,y)=>'«'+x+'» y «'+y+'» son discos del mismo artista o banda. ¿Cuál?')
            identify(1,'¿Qué álbum publicó '+first+'? ¿')
            add('pistas','¿Quién publicó «'+name+'»? Salió en '+second+' y el nombre del artista o grupo empieza por '+first[0]+'.',1)
        } else dates(2,'el lanzamiento')
        break
    case 'moneda':
        identify(1,'Si pagas en '+first.toLowerCase()+', ¿en qué país estás? ¿')
        break
    case 'cine':
    case 'juegos':
    case 'anime': {
        const type = {cine:'película',juegos:'videojuego',anime:'serie'}[id]
        if (fourth) {
            add('trama',fourth+' ¿Qué '+type+' es?',0,null,'En el reparto aparece '+first+'.')
            if(answer===3) add('fecha',fourth+' ¿De qué año es esta producción?',3,null,'El título es «'+name+'».')
        }
        const label = '¿En qué '+type
        const action = {cine:'dirigió',juegos:'desarrolló',anime:'animó al inicio'}[id]
        if (answer===1) {
            identify(1,label+' aparece '+first+'? ¿')
            add('pistas','La producción es «'+name+'» y el año es '+third+'. ¿Qué personaje o dúo aparece? ¿{lista}?',1)
            identify(2,'En los créditos de '+second+', ¿qué '+type+' encontrarías? ¿')
        }
        if (answer===2) {
            shared(2,(x,y)=>'¿Quién '+action+' tanto «'+x+'» como «'+y+'»?')
            identify(2,'¿Qué '+type+' '+action+' '+second+'? ¿')
            add('créditos','Año '+third+'. El título es «'+name+'» y en él aparece '+first+'. ¿Quién lo '+action+'?',2)
        }
        if (answer===3) {
            dates(3,id==='juegos'?'el lanzamiento':'el estreno')
            add('créditos','En '+third+' se estrenó «'+name+'». ¿Quién '+action+' esta producción?',2)
        }
        else add('identidad',first+' aparece en una producción de '+second+' de '+third+'. ¿Cuál es el título?',0)
        break
    }
    case 'historia':
        if (fourth && !name.includes(fourth) && !/peruan|franc[eé]s|estadounidense|español|mexican|independencia/.test(name) && answer!==3)
            add('mapa','¿En qué país actual se sitúa '+name+'?',4,null,'El continente es '+first+'.')
        if (answer===1) {
            const labels=['Antes de 1500','De 1500 a 1799','De 1800 a 1899','Desde 1900']
            const era=labels[+third<1500?0:+third<1800?1:+third<1900?2:3]
            add('período','Ubica '+name+' en el tiempo. ¿{lista}?',era,labels,second?'Se relaciona con '+second+'.':undefined)
            const later=rows.filter(r=>+r[3]>+third+50 && r[0].length<32)
            const earlier=rows.filter(r=>+r[3]<+third-50 && r[0].length<32)
            const oldest=later.length>earlier.length
            add('orden',oldest?'¿Qué ocurrió primero? ¿{lista}?':'¿Cuál ocurrió más recientemente? ¿{lista}?',0,(oldest?later:earlier).map(r=>r[0]))
        }
        if (second) {
            const short = rows.filter(r=>r[0].length<43 && r[2] && r[2]!==second)
            add('protagonista','¿Con qué figura se relaciona '+name+'? ¿{lista}?',2,rows.filter(r=>Math.abs(+r[3]-third)>80).map(r=>r[2]))
            if (name.length<48) add('suceso','¿Qué hecho se asocia con '+second+' en '+third+'? ¿{lista}?',0,short.filter(r=>r[3]!==third).map(r=>r[0]))
        }
        if (answer===1) {
            shared(1,(x,y)=>'¿En qué continente ocurrieron '+x+' y '+y+'?')
            if (second) add('pistas','En '+third+', '+second+' fue protagonista de este hecho. ¿Dónde ocurrió '+name+'? Da el continente.',1)
        }
        if (answer===2) {
            const century=Math.ceil(+third/100)
            add('siglo','En '+first+' tuvo lugar '+name+'. ¿A qué siglo corresponde?',String(century),[century+1,century-1,century-2].map(String))
            const decade=Math.floor(+third/10)*10
            add('época','¿En qué década se sitúa '+name+'?',String(decade),[decade+10,decade-20,decade-10].map(String))
        }
        if (answer===3) {
            const century=year=>String(Math.ceil(+year/100))
            add('siglo','¿En qué siglo ocurrió '+name+'?',century(third),rows.map(r=>century(r[3])))
            const peer=pickOne(rows.filter(r=>r[3]!==third))
            if (second) add('año','En '+first+', '+second+' fue una figura clave en '+name+'. ¿En qué año fue?',3)
            const gap=Math.abs(+peer[3]-third)
            add('intervalo','¿Cuántos años separan '+name+' y '+peer[0]+'?',String(gap),[gap+1,gap+5,gap+10].map(String))
        }
        break
    case 'capitales':
        if (answer===1) {
            shared(1,(x,y)=>'¿En qué continente están las capitales de '+x+' y '+y+'?')
            add('ciudad','Si aterrizas en '+second+', ¿en qué continente estás?',1,null,'Es la capital de '+name+'.')
            identify(1,'¿Qué país tiene su capital en '+first+'? ¿')
        } else {
            reverse(2,'¿De qué país es capital '+second+'?')
            add('destino','Buscas un vuelo a la capital de '+name+'. ¿Qué destino eliges? ¿{lista}?',2)
            add('ruta','Si sales de '+second+' rumbo a otra capital de '+first+', ¿de qué país partes?',0)
        }
        break
    case 'provincias':
        if (answer===1) {
            shared(1,(x,y)=>'¿Qué departamento peruano comparten las provincias de '+x+' y '+y+'?')
            identify(1,'¿Cuál de estas provincias queda en '+first+'? ¿')
            add('distrito','El distrito de '+second+' pertenece a la provincia de '+name+'. ¿En qué departamento estás?',1)
        } else {
            reverse(0,'Provincia de '+name+', departamento de '+first+'. ¿Qué distrito de la lista pertenece a esta provincia? ¿{lista}?',2)
            add('distrito','Un viaje por '+first+' te lleva al distrito de '+second+'. ¿Qué provincia debes buscar en el mapa?',0)
        }
        break
    case 'medallas':
        add('sede','¿Qué ciudad fue sede de los Juegos de '+name+' en los que '+third+' ganó el oro en '+first.toLowerCase()+'?',5)
        if (answer===1) {
            shared(1,(x,y)=>'¿Qué deporte dio un oro olímpico tanto a '+x+' como a '+y+'?',3)
            identify(1,'¿Quién ganó oro olímpico en '+first.toLowerCase()+'? ¿',3)
        }
        if (answer===2) {
            shared(2,(x,y)=>'¿Qué delegación olímpica tienen en común '+x+' y '+y+'?',3)
            identify(2,'¿Quién subió a lo más alto del podio por '+second+'? ¿',3)
        }
        if (answer===3) {
            add('selección','¿Quién ganó en '+name+' la prueba de '+fourth+' de '+first.toLowerCase()+'? ¿{lista}?',3)
            add('pistas','Representó a '+second+' en '+name+' y ganó el oro en '+fourth+' de '+first.toLowerCase()+'. ¿Quién fue?',3)
        } else {
            const events = rows.filter(r=>r[1]===first && r[4].includes(fourth.split('(')[1]))
            if (rows.filter(r=>r[0]===name&&r[1]===first).length>1)
                add('prueba','En '+name+', '+third+' ganó el oro en '+first.toLowerCase()+'. ¿En qué prueba? ¿{lista}?',4,events.map(r=>r[4]))
        }
        break
    case 'elementos': {
        const element=first||second
        if (answer===3) {
            add('inversa','Un átomo tiene '+third+' protones. ¿De qué elemento se trata?',element,rows.map(r=>r[1]||r[2]))
            add('electrones','¿Cuántos electrones tiene un átomo neutro de '+element.toLowerCase()+'?',3)
            add('símbolo','¿Qué símbolo corresponde al elemento de número atómico '+third+'?',0)
        } else {
            add('inversa','¿Cómo se escribe el símbolo químico de '+element.toLowerCase()+'?',0)
            add('pistas','Tiene '+third+' protones y su símbolo es '+name+'. ¿Qué elemento es?',answer)
        }
        break
    }
    case 'platos':
        if (answer===2) {
            shared(2,(x,y)=>'¿Qué tradición culinaria comparten «'+x+'» y «'+y+'»?')
            identify(2,'¿Qué plato se asocia con la cocina de '+second+'? ¿')
        }
        if (answer===1) {
            add('mercado','Vas al mercado para hacer '+name+'. ¿Cuál de estos ingredientes de inicial '+first[0]+' buscas? ¿{lista}?',1,rows.filter(r=>r[1][0]!==first[0]).map(r=>r[1]))
            identify(2,'¿Qué plato es típico de la cocina de '+second+'? ¿')
        }
        if (answer===0) {
            add('origen','El menú ofrece '+third+'. ¿A qué tradición culinaria pertenece este plato?',2,null,'El plato es '+name+'.')
            add('ingrediente','En '+second+' te sirven '+name+'. ¿Qué ingrediente de inicial '+first[0]+' lleva?',1)
            add('carta','La carta dice «'+name+'». ¿Qué descripción le corresponde? ¿{lista}?',3)
        }
        else add('descripción','En '+second+' te ofrecen '+third+'. ¿Qué preparación es?',0)
        break
    case 'nobel':
        dates(1,'el Nobel de Literatura')
        reverse(1,'¿Quién recibió el Nobel de Literatura en '+first+'?')
        break
    case 'dominios':
        if (answer===1) reverse(1,'¿Qué dos letras identifican el dominio territorial de '+first+'?')
        else reverse(2,'¿Qué dos letras usa el dominio del país cuya capital es '+second+'?')
        break
    case 'instrumentos': reverse(1,'¿Qué se mide con un '+first.toLowerCase()+'? ¿{lista}?');break
    case 'unidades': reverse(1,'En el SI, ¿qué magnitud se expresa en '+first.toLowerCase()+'?');break
    case 'disciplinas': reverse(1,'¿Qué estudia la '+first.toLowerCase()+'?');break
    case 'celulas': reverse(1,'¿Qué función cumple esta estructura celular? '+first+'. ¿{lista}?');break
    case 'cuerpo': reverse(1,'Hablamos de esta parte del cuerpo humano, «'+first.toLowerCase()+'». ¿Qué función cumple? ¿{lista}?');break
    case 'fenomenos': reverse(1,'¿Qué sucede cuando se produce este fenómeno, «'+first.toLowerCase()+'»? ¿{lista}?');break
    case 'oficios': reverse(1,'Tu oficio es «'+first.toLowerCase()+'». ¿Qué tarea te corresponde? ¿{lista}?');break
    case 'extensiones': reverse(1,'Un archivo termina en '+first+'. ¿Qué formato indica? ¿{lista}?');break
    case 'siglas': reverse(1,'En internet, ¿qué significa '+first+'? ¿{lista}?');break
    case 'html': reverse(1,'En una página web, ¿para qué sirve la etiqueta <'+first+'>? ¿{lista}?');break
    case 'servicios': reverse(1,'¿Por qué se conoce a '+first+'? ¿{lista}?');break
    case 'acciones': reverse(1,'Seleccionas «'+first+'». ¿Qué puedes hacer? ¿{lista}?');break
    case 'terminos': reverse(1,'¿Qué describe el término «'+first+'»? ¿{lista}?');break
    case 'iso':reverse(1,'¿Qué código ISO de tres letras identifica a '+first+'?');break
    case 'http':
        reverse(1,'¿Cuál es el nombre en inglés del estado HTTP '+first+'?')
        add('clase','¿Con qué cifra empieza el código HTTP para «'+name+'»?',first[0],['1','2','3','4','5'])
        break
    case 'montañas':
        identify(1,'¿Qué lugar está en '+first+'? ¿')
        break
    case 'rios':
        identify(1,'¿Por dónde pasa el río '+first+'? ¿')
        break
    case 'mundiales':
    case 'champions':
        if(id==='mundiales'){
            add('anfitrión','¿Qué país o países organizaron el Mundial masculino de '+name+'?',4)
            if(first) add('edición','¿En qué año fue campeón mundial '+first+' con '+third+' como entrenador? ¿{lista}?',0,rows.filter(r=>r[1]!==first||r[3]!==third).map(r=>r[0]))
        }
        if (answer===1 && second) add('final','En la edición de '+name+' '+second+' quedó en segundo lugar. ¿Quién ganó '+(id==='mundiales'?'el Mundial masculino':'la Champions masculina')+'?',1)
        if (answer===2 && first) add('final','¿Qué equipo quedó segundo detrás de '+first+' en '+(id==='mundiales'?'el Mundial masculino':'la Champions masculina')+' de '+name+'?',2)
        if (first && second && answer===3) add('final','En '+name+', '+first+' terminó por delante de '+second+'. '+(id==='mundiales'?'¿Quién dirigía al campeón mundial?':'¿En qué ciudad se disputó la final de Champions?'),3)
        break
    case 'clubes':
        if (answer===2) shared(2,(x,y)=>'¿Qué ciudad comparten '+x+' y '+y+' como sede?')
        if (answer===1) shared(1,(x,y)=>'¿De qué país son tanto '+x+' como '+y+'?')
        if (answer===3) dates(3,'la fundación')
        else identify(answer,'¿Qué club tiene sede en '+row[answer]+'? ¿')
        break
    case 'futbolistas':
        if (answer===3) shared(3,(x,y)=>'¿En qué ciudad nacieron '+x+' y '+y+'?')
        if (answer===1) shared(1,(x,y)=>'¿Qué selección representaron '+x+' y '+y+'?')
        identify(answer,answer===1?'¿Quién jugó para la selección de '+first+'? ¿':answer===2?'¿Quién debutó en primera con '+second+'? ¿':'¿Quién nació en '+third+'? ¿')
        break
    case 'personajes':identify(1,'¿Quién se hizo célebre en el Perú por esta actividad: '+first+'? ¿');break
    case 'lugares':identify(1,'Estás en '+first+'. ¿Qué sitio puedes visitar en ese departamento? ¿');break
    case 'libertadores':identify(1,'¿En qué edición ganó la Copa Libertadores '+first+'? ¿');break
    }
    return forms
}

// Partimos de la baraja mezclada y priorizamos siempre las fichas no vistas.
// Solo miramos unas pocas posiciones próximas, nunca toda la partida por ronda.
function variedDeck(pool,count,seen) {
    const result=[], used=new Set()
    const fresh=pool.filter(c=>!seen.has(c.q))
    const sorted=fresh.concat(pool.filter(c=>seen.has(c.q)))
    const recent=[]
    for(let i=0;i<Math.min(count,sorted.length);i++) {
        const stop=Math.min(i+16, i<fresh.length?fresh.length:sorted.length)
        let best=i, penalty=Infinity
        for(let j=i;j<stop;j++) {
            const candidate=sorted[j], data=questionData.get(candidate)
            const topic=data?.row
            const family=data?data.group.id+'-'+data.answer:candidate.kind
            let score=0
            for(let k=0;k<recent.length;k++) {
                const prev=recent[k]
                if(topic && topic===prev.topic) score+=40-k
                if(family && family===prev.family && k<3) score+=6-2*k
                if(candidate.a===prev.answer && k<3) score+=4-k
            }
            if(score<penalty) { best=j; penalty=score }
            if(!score)break
        }
        ;[sorted[i],sorted[best]]=[sorted[best],sorted[i]]
        const card=sorted[i], data=questionData.get(card)
        let next=card
        penalty=Infinity
        for(const form of presentations(card)) {
            const prompt=form.prompt||form.q
            if(form.prompt && used.has(prompt))continue
            const start=prompt.toLowerCase().split(/\s+/).slice(0,2).join(' ')
            let score=Math.random()*3
            for(let k=0;k<recent.length;k++) {
                const prev=recent[k]
                if(form.kind && form.kind===prev.kind) score+=k===0?80:7-k
                if(form.a===prev.answer) score+=k===0?30:6-k
                if(start===prev.start) score+=k===0?90:5-k
            }
            if(score<penalty) { next=form;penalty=score }
        }
        const prompt=next.prompt||next.q
        used.add(prompt)
        recent.unshift({topic:data?.row,family:data?data.group.id+'-'+data.answer:card.kind,
            answer:next.a,kind:next.kind,start:prompt.toLowerCase().split(/\s+/).slice(0,2).join(' ')})
        if(recent.length>6)recent.pop()
        result.push(next)
    }
    return result
}
