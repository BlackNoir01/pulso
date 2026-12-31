// Cada versión se puede contestar de oído. Las opciones nunca se interpolan
// en la pregunta. Ambas redacciones de una ficha piden la misma respuesta.
function oralQuestion(id,row,col,i,q) {
    const [name,x,y,z,detail,extra,clue]=row
    const title='«'+name+'»'
    const text=(prompt,alternate,hint)=>({prompt,alternate,hint})
    const place=n=>'Piensa en '+n+'.'
    // Alterna años y décadas sin pedir restas entre dos acontecimientos.
    function date(year,verb,subject,exact,other) {
        if(i%3!==1 || +year<1000)return text(exact,other)
        const decade=Math.floor(+year/10)*10
        const pool=[-30,-20,-10,0,10,20].map(n=>String(decade+n)).filter(n=>+n<=2020)
        return {prompt:'¿En qué década '+verb+' '+subject+'?',alternate:subject+'. ¿En qué década '+verb+'?',
            a:String(decade),pool,kind:'década',hint:'El año está entre '+(decade-6-i%4)+' y '+(decade+7+i%3)+'.'}
    }
    switch(id){
    case 'manga':
    case 'goles':return text(y||q)
    case 'fauna': {
        const animal=name.split(' o ')[0]
        if(col===1){
            if(i%3===0 && !/mamífero|ave |reptil|anfibio|pez |arácnido|insecto/i.test(detail)){
                return {prompt:detail+'. ¿A qué grupo zoológico pertenece?',alternate:'¿A qué grupo pertenece este animal? '+detail+'.',hint:'Es el '+animal+'.',kind:'clasificación por rasgos'}
            }
            const hints={Mamíferos:'Las crías se alimentan de leche.',Aves:'Tienen plumas.',Reptiles:'Su piel está cubierta de escamas secas.',Anfibios:'Su piel suele ser húmeda y permeable.',Insectos:'De adultos tienen seis patas.',Arácnidos:'Tienen cuatro pares de patas.',Peces:'Respiran por branquias y tienen aletas.'}
            return text('¿A qué grupo zoológico pertenece esta especie: '+animal+'?', '¿A qué grupo de animales pertenece esta especie? '+animal+'.',hints[x])
        }
        if(col===2){
            const hints={América:'El Amazonas recorre parte de ese continente.',África:'En ese continente está el Sahara.',Asia:'Allí se encuentra el Himalaya.',Europa:'En ese continente están los Alpes.',Oceanía:'Incluye Nueva Zelanda.',Antártida:'Allí se encuentra el polo sur.'}
            const hint=/áfrica|asia|am[eé]rica|europa|oceanía|antárt/i.test(detail)?hints[y]:detail+'.'
            const prompt='¿En qué continente vive de forma nativa esta especie: '+animal+'?'
            if(i%2===0)return {...text('Hábitat de «'+animal+'». ¿En qué continente es una especie nativa?',prompt,hint),kind:'hábitat'}
            return text(prompt,'¿De qué continente es originaria la especie «'+animal+'»?',hint)
        }
        // El nombre científico sirve como pista, no como exigencia de memoria.
        return {...text(detail+'. ¿De qué animal se trata?', 'Identifica la especie por este rasgo: '+detail+'.',z.toLowerCase().includes(animal)?'Pertenece al grupo de los '+x.toLowerCase()+'.':'Su nombre científico es '+z+'.'),target:0,kind:i%2?'rasgos':'especie'}
    }
    case 'cine':
    case 'anime':
    case 'juegos': {
        const game=id==='juegos', film=id==='cine'
        const type=game?'videojuego':film?'película':'serie de anime'
        if(col===1){
            if(game)return text('En '+title+', ¿'+extra[1].toLowerCase()+extra.slice(2),null,detail&&!detail.includes(x)?detail:'El juego salió en '+z+'.')
            if(name==='Amélie')return {prompt:'¿Qué película francesa sigue a una camarera de Montmartre que cambia la vida de sus vecinos?',target:0,hint:'La protagoniza Audrey Tautou.',kind:'trama'}
            if(detail && detail.length<96 && !detail.includes(name))return {...text(detail+' ¿Qué '+type+' es?',null,'Aparece '+x+'.'),target:0,kind:'trama'}
            return {...text('¿En qué '+type+' de '+z+' aparece '+x+'?', 'Estreno de '+z+' con '+x.replace(/\.$/,'')+'. ¿Qué '+type+' es?',(film?'Dirección: ':'Estudio de animación: ')+y+'.'),target:0,kind:'personaje'}
        }
        if(col===2){
            const partner={'Matrix':'Lilly Wachowski','El rey león (animación tradicional)':'Rob Minkoff','Sin lugar para los débiles':'Joel Coen','Avengers: Infinity War':'Joe Russo','Avengers: Endgame':'Joe Russo','Capitán América: El soldado del invierno':'Joe Russo','Intouchables':'Éric Toledano','Ciudad de Dios':'Kátia Lund','Sin City':'Robert Rodriguez'}[name]
            if(partner)return text('¿Quién codirigió '+title+' con '+partner+'?',null,'Se estrenó en '+z+'.')
            const action=game?'Qué estudio o creador desarrolló':film?'Quién dirigió':'Qué estudio animó la primera entrega de'
            return text('¿'+action+' '+title+'?', 'En '+z+' salió '+title+'. ¿'+action+' '+(game?'el juego':film?'la película':'la serie')+'?')
        }
        const event=game?'se lanzó':film?'se estrenó':'empezó a emitirse en Japón'
        return date(z,event,title,'¿En qué año '+event+' '+title+'?',title+'. ¿En qué año '+event+' por primera vez?')
    }
    case 'historia': {
        const event=clue||name
        if(col===1)return text('¿En qué continente ocurrió '+event+'?', 'En '+z+' tuvo lugar '+event+'. ¿En qué continente?',detail?'Hoy ese lugar pertenece a '+detail+'.':undefined)
        if(col===2)return text(extra,null,extra.includes(z)?undefined:'El año clave es '+z+'.')
        return text('¿En qué año tuvo lugar '+event+'?', 'Fecha de '+event+'. ¿Cuál fue el año?')
    }
    case 'platos': {
        if(col===1)return text(detail.replace(' en la receta de ',' en '),null,'Es una preparación de '+y+'.')
        if(col===2){
            const key=/^(sopa paraguaya|tortilla española|feijoada brasileña|ropa vieja cubana|pastel de choclo chileno|gulash húngaro|ensalada griega tradicional|musaca griega|pastela marroquí de pollo|harira marroquí|shiro etíope)/.test(name)
            if(key)return text('¿De qué cocina es este plato: '+z+'?',null,'Uno de sus ingredientes es '+x.toLowerCase()+'.')
            return text('¿Con qué país o región se asocia '+title+'?', '¿A qué tradición culinaria pertenece '+title+'?', 'Se prepara con '+x.toLowerCase()+'.')
        }
        return text('En '+y+' te sirven '+z+'. ¿Qué plato es?', 'Cocina de '+y+'. ¿Cómo se llama esta preparación: '+z+'?',z.includes(x.toLowerCase())?undefined:'Lleva '+x.toLowerCase()+'.')
    }
    case 'libros':
        if(col===1)return text('¿En qué idioma se escribió '+title+' originalmente?',title+' es una obra de '+y+'. ¿En qué idioma se escribió?')
        if(col===2)return text('¿Quién escribió '+title+'?', '¿De quién es la obra '+title+'?',detail&&!detail.includes(y)?detail:undefined)
        return date(z,'se publicó',title,q,title+'. ¿En qué año se publicó por primera vez?')
    case 'nobel':return text(q,name+' ganó el Nobel de Literatura. ¿En qué año?')
    case 'moneda':return text(q,'Si viajas a '+name+', ¿cuál es la moneda oficial?')
    case 'oficios':return text('¿Qué oficio consiste en '+name+'?', '¿Cómo se llama quien se dedica a '+name+'?')
    case 'artistas':
        if(col===1){
            const hint='Su repertorio incluye «'+detail+'».'
            if(i%2)return {...text('¿Dónde nació '+name+'? Indica el país o territorio.',name+' grabó «'+detail+'». ¿En qué país o territorio nació?',questionHint(x,i)),kind:'canción'}
            return text(q,name+' nació en '+z+'. ¿En qué país o territorio?',hint)
        }
        if(col===0)return text(q,'¿Quién grabó «'+y+'» y la canción «'+detail+'»?', 'Nació en '+x+' en '+z+'.')
        return date(z,'nació',name,'¿En qué año nació '+name+'?',name+' nació en '+x+'. ¿En qué año?')
    case 'discos':
        if(col===1)return text(q,'En '+y+' salió el disco «'+name+'». ¿Quién lo publicó?')
        return date(y,'salió','el disco '+title+' de '+x,q,'¿Cuándo publicó '+x+' el álbum '+title+'? Indica el año.')
    case 'medallas': {
        const event=detail.replace(' (hombres)',' en categoría masculina').replace(' (mujeres)',' en categoría femenina')
        const sport=x.toLowerCase()
        if(col===1)return text(clue+' ¿En qué deporte ganó oro olímpico '+z+' en '+name+'?', 'Oro en '+extra+' '+name+': '+z+'. '+clue+' ¿Qué deporte practicó?', 'Representó a '+y+'.')
        if(col===2)return text('¿Qué delegación representó '+z+' en '+extra+' '+name+'?','En los Juegos de '+name+', ¿qué delegación ganó un oro gracias a '+z+'?','Su disciplina fue '+sport+'.')
        return text(extra+' '+name+', '+sport+'. ¿Quién ganó el oro en '+event+'?', '¿Quién ganó en '+event+'? Prueba de '+sport+' en '+extra+' '+name+'.', 'Representó a '+y+'.')
    }
    case 'mundiales':
        if(col===1)return text(q,'¿Quién se coronó campeón mundial de fútbol masculino en '+name+'?', 'El seleccionador era '+z+'.')
        if(col===2)return text(q,'En el Mundial masculino de '+name+', ¿quién quedó segundo?',x?'El campeón fue '+x+'.':undefined)
        return text(q,'¿Qué técnico ganó el Mundial de fútbol masculino en '+name+'?',x?'La selección ganadora fue '+x+'.':undefined)
    case 'champions':
        if(col===1)return text(q,'Final de la Champions masculina de '+name+'. ¿Quién venció al '+y+'?', 'Se disputó en '+z+'.')
        if(col===2)return text(q,'¿A quién venció el '+x+' en la final de Champions masculina de '+name+'?', 'La sede fue '+z+'.')
        return text(q,'¿Dónde se jugó la final de Champions masculina de '+name+'? Indica la ciudad.', 'Ganó el '+x+'.')
    case 'futbolistas':
        if(col===1)return text('¿Para qué selección absoluta jugó '+name+'?',name+' jugó al fútbol internacional. ¿A qué país representó?', 'Nació en '+z+'.')
        if(col===2 && name==='Luka Modrić')return text('¿De qué club croata fichó el Tottenham a Luka Modrić en 2008?',null,'Tiene su sede en la capital del país.')
        if(col===2)return text('¿Con qué club debutó '+name+' en primera división en su país natal?',null,'Fue en '+x+'.')
        return text(q,'¿Cuál es la ciudad natal de '+name+'?', 'Representó a '+x+'.')
    case 'clubes':
        if(col===1)return text(q,'¿A qué país pertenece el club '+name+'?',y&&!y.includes(x)?'Su sede está en '+y+'.':undefined)
        if(col===2)return text(q,'¿Cuál es la ciudad sede del '+name+'?',place(x))
        return date(z,'se fundó','el club '+name,q,'¿Cuál fue el año de fundación del '+name+'?')
    case 'libertadores':return text(q,'¿Quién levantó la Copa Libertadores de '+name+'?')
    case 'capitales':
        if(col===1)return text('¿En qué continente está la capital de '+name+'?', 'Para visitar la capital de '+name+', ¿a qué continente viajarías?', 'Su capital es '+y+'.')
        if(name==='Túnez')return text('¿Qué capital norteafricana está junto a las ruinas de Cartago?',null,'La ciudad comparte nombre con su país.')
        return text(q,'¿Cómo se llama la capital de '+name+'?',place(x))
    case 'provincias': {
        if(col===1)return text(q,'La provincia de '+name+' incluye el distrito de '+y+'. ¿En qué departamento está?',departmentHint(x))
        return text(q,'¿Qué provincia del departamento de '+x+' incluye al distrito de '+y+'?')
    }
    case 'lugares':return text(q,'Viajas a '+name+'. ¿En qué departamento del Perú estás?',departmentHint(x))
    case 'personajes':return text('¿En qué actividad destacó '+name+' en el Perú?',name+' es una figura del Perú. ¿En qué campo destacó?')
    case 'elementos': {
        const element=x||y
        if(col===3 && detail)return {prompt:detail,hint:extra,target:x?1:2,kind:'propiedades'}
        if(col===3)return text('¿Qué número atómico corresponde al elemento '+element.toLowerCase()+'?',q,'Su símbolo químico es '+name+'.')
        return text(q,'En la tabla periódica, ¿qué elemento tiene el símbolo '+name+'?', 'Su número atómico es '+z+'.')
    }
    case 'cuerpo':return text(q,'En el cuerpo humano, ¿qué parte '+name+'?')
    case 'fenomenos':return text(q,'¿Qué fenómeno ocurre cuando '+name+'?')
    case 'disciplinas':return text(q,'¿Cómo se llama la ciencia que estudia '+name+'?')
    case 'unidades':return text(q,'En el SI, ¿qué unidad se usa para medir '+name+'?')
    case 'instrumentos':return text(q,'¿Con qué aparato se mide '+name+'?')
    case 'dominios':
        if(col===1)return text(q,'¿Qué país usa la terminación .'+name+' en internet?',y.includes(x)?'Se encuentra en América.':'Su capital es '+y+'.')
        return text(q,'¿Cuál es la capital del país que usa el dominio .'+name+'?',place(x))
    case 'servicios':{
        const feature={Reddit:'organizar debates en comunidades y usar votos positivos y negativos',TED:'sus charlas breves sobre tecnología, entretenimiento y diseño','Disney+':'reunir las sagas de Pixar, Marvel y Star Wars'}[x]||name
        return text('¿Qué plataforma reconoces por '+feature+'?', 'Identifica la aplicación por '+feature+'.')
    }
    case 'acciones':return text(q,'¿Qué opción elegirías para '+name+'?')
    case 'terminos':return text('En internet, ¿qué término describe '+name+'?', '¿Qué nombre recibe este concepto en internet: '+name+'?')
    case 'siglas':return text(q,'¿Con qué sigla se identifica '+name+'?',/^(B2B|P2P)$/.test(x)?'Se usa un número para representar la palabra inglesa «to».':undefined)
    case 'http':{
        const status={200:'que la petición tuvo éxito',301:'el traslado permanente a otra URL sin exigir que se conserve el método',403:'que se prohíbe el acceso aunque se entiende la solicitud',404:'que no se encontró la página',500:'un error interno del servidor',503:'que el servicio no está disponible'}
        return text('¿Qué código HTTP indica '+status[x]+'?',null,'El mensaje es «'+name+'».')
    }
    case 'extensiones':{
        const file={'.iso':'una imagen de disco óptico con el nombre de una organización de estándares','.epub':'un libro electrónico abierto de texto reajustable del IDPF','.webp':'el formato de imagen de Google basado en VP8'}[x]||name
        return text('¿Qué extensión identifica '+file+'?', 'En un archivo de este tipo, ¿qué extensión esperas ver? '+file+'.')
    }
    case 'montañas':return text(q,'¿A qué país viajarías para conocer '+name+'?')
    case 'rios':return text(q,'En la ciudad de '+name+', ¿qué río encontrarías?')
    case 'iso':return text(q,'En la lista ISO de países, ¿qué país representa '+name+'?')
    default:return {prompt:q}
    }
}

function departmentHint(name) {
    const landmarks={
        Amazonas:'la fortaleza de Kuélap',Áncash:'el nevado Huascarán',Apurímac:'la ciudad de Abancay',
        Arequipa:'el volcán Misti',Ayacucho:'la Pampa de Quinua',Cajamarca:'el Cuarto del Rescate',
        Cusco:'la fortaleza de Sacsayhuamán',Huancavelica:'la histórica mina de Santa Bárbara',
        Huánuco:'la ciudad de Tingo María',Ica:'el oasis de la Huacachina',Junín:'la ciudad de Huancayo',
        'La Libertad':'la ciudad de Trujillo',Lambayeque:'la ciudad de Chiclayo',Lima:'la ciudad de Caral',
        Loreto:'la ciudad de Iquitos','Madre de Dios':'la ciudad de Puerto Maldonado',Moquegua:'el puerto de Ilo',
        Pasco:'el bosque de piedras de Huayllay',Piura:'la playa de Máncora',Puno:'las islas de los uros del Titicaca',
        'San Martín':'la ciudad de Moyobamba',Tacna:'el Alto de la Alianza',Tumbes:'el balneario de Zorritos',
        Ucayali:'la ciudad de Pucallpa'
    }
    if(landmarks[name])return 'Allí está '+landmarks[name]+'.'
}

function presentations(card) {
    const data=questionData.get(card)
    if(!data)return [card]
    const alternate=data.alternate
    if(!alternate||alternate===card.prompt||alternate.length>120)return [card]
    return [card,{...card,prompt:alternate,kind:card.kind+'-contexto'}]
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
            const first=(candidate.prompt||candidate.q).toLowerCase().split(/\s+/).slice(0,2).join(' ')
            if(first===recent[0]?.start)score+=12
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
