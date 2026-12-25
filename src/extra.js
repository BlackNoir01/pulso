const extra=[
['Anime','¿Cómo se llama el cómic japonés?','Manga','Manhwa','Cómic franco-belga','Webtoon'],
['Anime','¿Qué país es la cuna del anime?','Japón','Corea del Sur','China','India'],
['Anime','¿Qué es un seiyū?','Actor de voz','Guionista','Dibujante','Productor'],
['Anime','¿Qué término designa la canción de apertura de un anime?','Opening','Ending','OVA','Omake'],
['Anime','¿Qué estudio produjo El viaje de Chihiro?','Studio Ghibli','Madhouse','Bones','Trigger'],
['Anime','¿Qué significa el género mecha?','Robots y máquinas','Deportes','Cocina','Misterio'],
['Anime','¿Qué significa isekai en español?','Otro mundo','Vida cotidiana','Futuro','Héroe'],
['Anime','¿Qué director creó la película Your Name?','Makoto Shinkai','Mamoru Hosoda','Satoshi Kon','Isao Takahata'],
['Anime','¿Qué es un episodio de relleno en una adaptación?','Contenido añadido a la historia original','El capítulo final','Un avance','Un doblaje'],
['Anime','¿Qué término japonés describe la animación de movimiento muy elaborado?','Sakuga','Shōjo','Josei','Omake'],
['Fútbol','¿Cuántos jugadores tiene cada equipo en cancha al comenzar un partido reglamentario completo?','11','9','10','12'],
['Fútbol','¿Cuántos minutos dura el tiempo reglamentario de un partido adulto sin añadidos?','90','60','80','100'],
['Fútbol','¿Qué tarjeta indica expulsión?','Roja','Verde','Amarilla','Azul'],
['Fútbol','¿A cuántos metros del arco está el punto penal?','11','10','12','9'],
['Fútbol','¿Qué país ganó el Mundial masculino de 2022?','Argentina','Francia','Brasil','Alemania'],
['Fútbol','¿Qué selección ganó el primer Mundial masculino en 1930?','Uruguay','Brasil','Argentina','Italia'],
['Fútbol','¿Qué jugador peruano es apodado el Depredador?','Paolo Guerrero','Claudio Pizarro','Jefferson Farfán','Teófilo Cubillas'],
['Fútbol','¿Qué selección ganó la Eurocopa masculina de 2016?','Portugal','España','Italia','Alemania'],
['Fútbol','¿Qué club ganó la primera Copa Libertadores en 1960?','Peñarol','Boca Juniors','Santos','Olimpia'],
['Fútbol','¿Quién marcó el gol de la final del Mundial masculino de 2010?','Andrés Iniesta','David Villa','Xavi','Fernando Torres'],
['Internet','¿Qué significa el emoji de un corazón en muchas redes sociales?','Me gusta','Bloquear','Silenciar','Descargar'],
['Internet','¿Qué símbolo se usa para iniciar un hashtag?','#','@','&','%'],
['Internet','¿Qué es un meme de internet?','Una idea que se comparte y transforma','Un antivirus','Una conexión','Un dominio'],
['Internet','¿Cómo se llama una emisión de video en directo?','Streaming en vivo','Pódcast grabado','Blog','Foro'],
['Internet','¿Qué significan las siglas DM en redes sociales?','Mensaje directo','Dato móvil','Descarga manual','Dominio mayor'],
['Internet','¿Qué formato de imagen animada tiene tres letras y comienza por G?','GIF','PNG','JPG','SVG'],
['Internet','¿En qué año se publicó el primer video de YouTube?','2005','2003','2007','2009'],
['Internet','¿Cómo se tituló el primer video de YouTube?','Me at the zoo','Hello world','My first video','Welcome'],
['Internet','¿Qué significa AMA en una entrevista abierta en Reddit?','Ask Me Anything','All My Answers','A Media App','Another Music Album'],
['Internet','¿Qué término describe una broma que redirige a un videoclip de Rick Astley?','Rickroll','Clickwrap','Baitcast','Doomscrolling']
].map(([category,q,a,...wrong],i)=>({category,q,a,wrong,hint:'Empieza por '+a[0]+' y tiene '+a.length+' caracteres.',level:Math.floor(i%10/4)}))
const visuals=[
['🇵🇪','Perú'],['🇯🇵','Japón'],['🇧🇷','Brasil'],['🇨🇦','Canadá'],['🇺🇾','Uruguay'],['🇰🇷','Corea del Sur'],['🇬🇷','Grecia'],['🇿🇦','Sudáfrica'],['🇳🇵','Nepal'],['🇧🇹','Bután'],
['♞','Caballo'],['♜','Torre'],['♝','Alfil'],['♛','Reina'],['♚','Rey'],['♟','Peón'],
['⚡ PULSO','Pulso'],['♻','Reciclaje'],['☮','Paz'],['☢','Radiactividad'],['☣','Riesgo biológico']]
visuals.forEach(([image,a],i)=>{
 const group=i<10?0:i<16?1:2;
 const wrong=visuals.filter((v,k)=>k!==i&&(k<10?0:k<16?1:2)===group).slice(0,3).map(v=>v[1])
 extra.push({category:'Visuales',image:i===16?'logo':image,q:['¿A qué país pertenece esta bandera?','¿Qué pieza de ajedrez muestra esta silueta?','¿Qué representa este símbolo?'][group],a,wrong,hint:'Tiene '+a.length+' letras.',level:i%3})
})
const modes={classic:'Clásico',life:'Muerte súbita',team:'Equipos',clock:'Contrarreloj',bet:'Apuesta',cut:'Eliminación'}
const descriptions={classic:'Gana quien sume más puntos.',life:'Tres vidas. Un error o una salida en falso cuesta una vida. Gana el último en pie.',team:'Dos equipos equilibrados por orden de entrada. Se suman los puntos de sus integrantes.',clock:'Consigue más puntos antes de que acabe el tiempo o se agoten las rondas.',bet:'Arriesga hasta 3 de tus puntos antes de cada pregunta. Si aciertas sumas la apuesta. Si no, la pierdes.',cut:'Cada cinco rondas sale quien tenga menos puntos. Si hay empate, sale quien tenga menos aciertos o peor tiempo medio.'}
const avatars=['🦊','🐼','🐸','🐯','🐙','🦁','🐱','🦉','🐨','🐧','🐵','🦄']
const colors=['#ffd452','#71e8bd','#ff8eaf','#91c5ff','#d7a6ff','#ffa776']
const levels=['Fácil','Media','Difícil']
function matches(card,r){return (!r.cats?.length||r.cats.includes(card.category))&&(r.level==null||r.level<0||r.level===card.level)}
const badges2=[
 ['Olas','M5 22 Q15 9 25 22 T45 22 T65 22 M5 36 Q15 23 25 36 T45 36 T65 36 M5 50 Q15 37 25 50 T45 50 T65 50'],
 ['Montaña','M5 53 L27 13 L40 34 L48 23 L65 53 Z M19 29 L27 33 L34 26'],
 ['Cometa','M15 27 L35 5 L55 27 L35 49 Z M35 5 V49 Q48 54 35 65 M15 27 H55'],
 ['Ancla','M35 20 V59 M21 30 H49 M9 40 Q35 77 61 40 M9 40 V51 M61 40 V51 M27 13 A8 8 0 1 0 43 13 A8 8 0 1 0 27 13']
]
badges2.forEach(([a],i)=>extra.push({category:'Visuales',q:'¿Qué representa este logotipo?',a,wrong:badges2.map(x=>x[0]).filter(x=>x!==a),image:'badge'+i,level:0,hint:'Empieza por '+a[0]}))
