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
