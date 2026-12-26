// El módulo de juego y la interfaz comparten el mismo array de preguntas.
bank.push(...extra)
function expandCatalog(){
 // Cada fila contiene una referencia y datos independientes. Las opciones
 // proceden de la misma columna. El orden final se mezcla al usar el comodín.
 function group(category,templates,data){
  const rows=data.trim().split('\n').map(line=>line.trim().split('|'))
  templates.forEach((pattern,index)=>{
   if(!pattern)return
   // Un patrón simple sigue el orden fácil, media y difícil. Los patrones
   // explícitos permiten invertir la pregunta o saltar una columna vacía.
   const [level,text,col=index+1,required]=Array.isArray(pattern)?pattern:[index,pattern]
   const choices=[...new Set(rows.map(row=>row[col]).filter(Boolean))]
   rows.forEach((row,i)=>{
    const a=row[col]
    if(!a||(required!=null&&!row[required]))return
    const q=text.replace(/#(inicial|\d?)/g,(_,n)=>n==='inicial'?a[0]:row[+n])
    const alternatives=choices.filter(v=>v!==a&&!q.includes('«'+v+'»'))
    const similar=text.includes('#inicial')?alternatives.filter(v=>v[0]===a[0]):[]
    const others=similar.length>=3?similar:alternatives
    const wrong=[0,1,2].map(j=>others[(i*7+j)%others.length])
    const clue=row.slice(1).find((v,k)=>v&&v!==a&&!q.includes(v)&&!v.includes(a)&&!a.includes(v)&&templates[k])
    const hint=clue&&isNaN(+clue)&&isNaN(+a)?'Otro dato relacionado: '+clue+'.':
      /^\d+$/.test(a)?'Está entre '+Math.max(0,+a-2-i%6)+' y '+(+a+7-i%6)+'.':
      'Empieza por '+a[0]+' y tiene '+Array.from(a.replace(/ /g,'')).length+' caracteres sin espacios.'
    bank.push({category,level,q,a,wrong,hint})
   })
  })
 }
 const football=(t,d)=>group('Fútbol',t,d)
 football(['¿Qué selección ganó el Mundial masculino de #?','¿Qué selección fue subcampeona del Mundial masculino de #?','¿Quién dirigió a la selección campeona del Mundial masculino de #?'],`
1930||Argentina|Alberto Suppici
1934|Italia|Checoslovaquia|Vittorio Pozzo
1938|Italia|Hungría|Vittorio Pozzo
1950|Uruguay|Brasil|Juan López Fontana
1954|Alemania Federal|Hungría|Sepp Herberger
1958|Brasil|Suecia|Vicente Feola
1962|Brasil|Checoslovaquia|Aymoré Moreira
1966|Inglaterra|Alemania Federal|Alf Ramsey
1970|Brasil|Italia|Mário Zagallo
1974|Alemania Federal|Países Bajos|Helmut Schön
1978|Argentina|Países Bajos|César Luis Menotti
1982|Italia|Alemania Federal|Enzo Bearzot
1986|Argentina|Alemania Federal|Carlos Bilardo
1990|Alemania Federal|Argentina|Franz Beckenbauer
1994|Brasil|Italia|Carlos Alberto Parreira
1998|Francia|Brasil|Aimé Jacquet
2002|Brasil|Alemania|Luiz Felipe Scolari
2006|Italia|Francia|Marcello Lippi
2010|España|Países Bajos|Vicente del Bosque
2014|Alemania|Argentina|Joachim Löw
2018|Francia|Croacia|Didier Deschamps
2022||Francia|Lionel Scaloni`)
 football(['¿Qué país representó # en el fútbol internacional absoluto?','¿Con qué club debutó # en la máxima categoría de la liga de su país natal?','¿En qué ciudad nació el futbolista #?'],`
Lionel Messi|Argentina||Rosario
Cristiano Ronaldo|Portugal|Sporting de Portugal|Funchal
Diego Maradona|Argentina|Argentinos Juniors|Lanús
Pelé|Brasil||Três Corações
Neymar|Brasil|Santos|Mogi das Cruzes
Luis Suárez (nacido en 1987)|Uruguay|Nacional|Salto
Edinson Cavani|Uruguay|Danubio|Salto
Zinedine Zidane|Francia|Cannes|Marsella
Kylian Mbappé|Francia|Mónaco|París
Thierry Henry|Francia|Mónaco|Les Ulis
Ronaldinho|Brasil|Grêmio|Porto Alegre
Ronaldo Nazário|Brasil|Cruzeiro|Río de Janeiro
Kaká|Brasil|São Paulo|Brasilia
Luka Modrić|Croacia|Dinamo Zagreb|Zadar
Paolo Guerrero|Perú||Lima
Claudio Pizarro|Perú|Deportivo Pesquero|Callao
Jefferson Farfán|Perú|Alianza Lima|Lima
Teófilo Cubillas|Perú|Alianza Lima|Lima
Roberto Baggio|Italia|Fiorentina|Caldogno
Gianluigi Buffon|Italia|Parma|Carrara
Francesco Totti|Italia|Roma|Roma
Andrés Iniesta|España|Barcelona|Fuentealbilla
Xavi Hernández|España|Barcelona|Terrassa
Iker Casillas|España|Real Madrid|Móstoles
Sergio Ramos|España|Sevilla|Camas
Fernando Torres|España|Atlético de Madrid|Fuenlabrada
David Beckham|Inglaterra|Manchester United|Londres
Wayne Rooney|Inglaterra|Everton|Liverpool
Steven Gerrard|Inglaterra|Liverpool|Whiston
Erling Haaland|Noruega||Leeds
Johan Cruyff|Países Bajos|Ajax|Ámsterdam
Marco van Basten|Países Bajos|Ajax|Utrecht
Robert Lewandowski|Polonia|Lech Poznań|Varsovia
Mohamed Salah|Egipto|Al Mokawloon|Nagrig
Didier Drogba|Costa de Marfil||Abiyán
Samuel Eto’o|Camerún||Duala`)
 football(['¿De qué país es el club de fútbol #?','¿En qué ciudad tiene su sede el club #?','¿En qué año se fundó el club #?'],`
Boca Juniors|Argentina|Buenos Aires|1905
River Plate|Argentina|Buenos Aires|1901
Newell’s Old Boys|Argentina|Rosario|1903
Estudiantes de La Plata|Argentina||1905
Alianza Lima|Perú||1901
Universitario de Deportes|Perú|Lima|1924
Sporting Cristal|Perú|Lima|1955
Melgar|Perú|Arequipa|1915
Cienciano|Perú|Cusco|1901
Flamengo|Brasil|Río de Janeiro|1895
Palmeiras|Brasil|São Paulo|1914
Corinthians|Brasil|São Paulo|1910
Grêmio|Brasil|Porto Alegre|1903
Cruzeiro|Brasil|Belo Horizonte|1921
Colo-Colo|Chile|Santiago|1925
Atlético Nacional|Colombia|Medellín|1947
Millonarios|Colombia|Bogotá|1946
Olimpia de Paraguay||Asunción|1902
Emelec|Ecuador|Guayaquil|1929
Pumas UNAM|México|Ciudad de México|1954
Juventus|Italia|Turín|1897
Inter de Milán|Italia||1908
Lazio|Italia|Roma|1900
Fiorentina|Italia|Florencia|1926
Ajax|Países Bajos|Ámsterdam|1900
Feyenoord|Países Bajos|Róterdam|1908
Benfica|Portugal|Lisboa|1904
Sporting de Portugal||Lisboa|1906
Celtic|Escocia|Glasgow|1887
Arsenal FC|Inglaterra|Londres|1886
Chelsea FC|Inglaterra|Londres|1905
Everton FC|Inglaterra|Liverpool|1878
Aston Villa|Inglaterra|Birmingham|1874
Real Betis|España|Sevilla|1907
Real Sociedad|España|San Sebastián|1909
Athletic Club|España|Bilbao|1898
Villarreal CF|España||1923
Bayern de Múnich|Alemania||1900
Borussia Dortmund|Alemania||1909
Paris Saint-Germain|Francia||1970
Olympique de Lyon|Francia||1950
Galatasaray|Turquía|Estambul|1905`)
 football(['¿Quién ganó la final de la Champions masculina de #?','¿Qué equipo perdió la final de la Champions masculina de #?','¿Qué ciudad recibió la final de la Champions masculina de #?'],`
1999|Manchester United|Bayern de Múnich|Barcelona
2003|AC Milan|Juventus|Mánchester
2004|Porto|Mónaco|Gelsenkirchen
2005|Liverpool|AC Milan|Estambul
2006|Barcelona|Arsenal|París (Saint-Denis)
2007|AC Milan|Liverpool|Atenas
2008|Manchester United|Chelsea|Moscú
2009|Barcelona|Manchester United|Roma
2010|Inter de Milán|Bayern de Múnich|Madrid
2011|Barcelona|Manchester United|Londres
2012|Chelsea|Bayern de Múnich|Múnich
2013|Bayern de Múnich|Borussia Dortmund|Londres
2014|Real Madrid|Atlético de Madrid|Lisboa
2015|Barcelona|Juventus|Berlín
2016|Real Madrid|Atlético de Madrid|Milán
2017|Real Madrid|Juventus|Cardiff
2018|Real Madrid|Liverpool|Kiev
2019|Liverpool|Tottenham|Madrid
2020|Bayern de Múnich|Paris Saint-Germain|Lisboa
2021|Chelsea|Manchester City|Oporto
2022|Real Madrid|Liverpool|París (Saint-Denis)
2023|Manchester City|Inter de Milán|Estambul
2024|Real Madrid|Borussia Dortmund|Londres`)
 // País, continente, capital y moneda. Los nombres en español son los de uso habitual.
 const world=`Argentina|América|Buenos Aires|Peso argentino|ar
Bolivia|América|Sucre|Boliviano|bo
Brasil|América|Brasilia|Real|br
Canadá|América|Ottawa|Dólar canadiense|ca
Chile|América|Santiago|Peso chileno|cl
Colombia|América|Bogotá|Peso colombiano|co
Costa Rica|América|San José|Colón costarricense|cr
Cuba|América|La Habana|Peso cubano|cu
Ecuador|América|Quito|Dólar estadounidense|ec
Guatemala|América|Ciudad de Guatemala|Quetzal|gt
Honduras|América|Tegucigalpa|Lempira|hn
Jamaica|América|Kingston|Dólar jamaicano|jm
México|América|Ciudad de México|Peso mexicano|mx
Nicaragua|América|Managua|Córdoba|ni
Paraguay|América|Asunción|Guaraní|py
Perú|América|Lima|Sol|pe
Uruguay|América|Montevideo|Peso uruguayo|uy
Venezuela|América|Caracas|Bolívar|ve
Estados Unidos|América|Washington D. C.|Dólar estadounidense|us
Haití|América|Puerto Príncipe|Gourde|ht
Surinam|América|Paramaribo|Dólar surinamés|sr
Guyana|América|Georgetown|Dólar guyanés|gy
Belice|América|Belmopán|Dólar beliceño|bz
República Dominicana|América|Santo Domingo|Peso dominicano|do
Alemania|Europa|Berlín|Euro|de
Austria|Europa|Viena|Euro|at
Bélgica|Europa|Bruselas|Euro|be
España|Europa|Madrid|Euro|es
Francia|Europa|París|Euro|fr
Italia|Europa|Roma|Euro|it
Portugal|Europa|Lisboa|Euro|pt
Irlanda|Europa|Dublín|Euro|ie
Islandia|Europa|Reikiavik|Corona islandesa|is
Reino Unido|Europa|Londres|Libra esterlina|uk
Noruega|Europa|Oslo|Corona noruega|no
Suecia|Europa|Estocolmo|Corona sueca|se
Dinamarca|Europa|Copenhague|Corona danesa|dk
Finlandia|Europa|Helsinki|Euro|fi
Grecia|Europa|Atenas|Euro|gr
Polonia|Europa|Varsovia|Zloty|pl
Hungría|Europa|Budapest|Florín húngaro|hu
Rumanía|Europa|Bucarest|Leu rumano|ro
Eslovaquia|Europa|Bratislava|Euro|sk
Eslovenia|Europa|Liubliana|Euro|si
Croacia|Europa|Zagreb|Euro|hr
Serbia|Europa|Belgrado|Dinar serbio|rs
Albania|Europa|Tirana|Lek|al
Estonia|Europa|Tallin|Euro|ee
Letonia|Europa|Riga|Euro|lv
Lituania|Europa|Vilna|Euro|lt
Ucrania|Europa|Kiev|Grivna|ua
Chequia|Europa|Praga|Corona checa|cz
Malta|Europa|La Valeta|Euro|mt
Australia|Oceanía|Canberra|Dólar australiano|au
Nueva Zelanda|Oceanía|Wellington|Dólar neozelandés|nz
Fiyi|Oceanía|Suva|Dólar fiyiano|fj
Samoa|Oceanía|Apia|Tala|ws
Tonga|Oceanía|Nukualofa|Paanga|to
Papúa Nueva Guinea|Oceanía|Puerto Moresby|Kina|pg
Vanuatu|Oceanía|Port Vila|Vatu|vu
Japón|Asia|Tokio|Yen|jp
China|Asia|Pekín|Yuan|cn
India|Asia|Nueva Delhi|Rupia india|in
Corea del Sur|Asia|Seúl|Won surcoreano|kr
Corea del Norte|Asia|Pionyang|Won norcoreano|kp
Tailandia|Asia|Bangkok|Baht|th
Vietnam|Asia|Hanói|Dong|vn
Filipinas|Asia|Manila|Peso filipino|ph
Camboya|Asia|Nom Pen|Riel|kh
Laos|Asia|Vientián|Kip|la
Nepal|Asia|Katmandú|Rupia nepalesa|np
Bután|Asia|Timbu|Ngultrum|bt
Mongolia|Asia|Ulán Bator|Tugrik|mn
Pakistán|Asia|Islamabad|Rupia pakistaní|pk
Bangladés|Asia|Daca|Taka|bd
Irak|Asia|Bagdad|Dinar iraquí|iq
Irán|Asia|Teherán|Rial iraní|ir
Arabia Saudita|Asia|Riad|Riyal saudí|sa
Emiratos Árabes Unidos|Asia|Abu Dabi|Dírham emiratí|ae
Catar|Asia|Doha|Riyal catarí|qa
Omán|Asia|Mascate|Rial omaní|om
Líbano|Asia|Beirut|Libra libanesa|lb
Jordania|Asia|Amán|Dinar jordano|jo
Uzbekistán|Asia|Taskent|Som uzbeko|uz
Kirguistán|Asia|Biskek|Som kirguís|kg
Maldivas|Asia|Malé|Rufiyaa|mv
Marruecos|África|Rabat|Dírham marroquí|ma
Argelia|África|Argel|Dinar argelino|dz
Túnez|África|Túnez|Dinar tunecino|tn
Libia|África|Trípoli|Dinar libio|ly
Etiopía|África|Adís Abeba|Birr|et
Kenia|África|Nairobi|Chelín keniano|ke
Nigeria|África|Abuya|Naira|ng
Ghana|África|Acra|Cedi|gh
Senegal|África|Dakar|Franco CFA de África Occidental|sn
Angola|África|Luanda|Kwanza|ao
Mozambique|África|Maputo|Metical|mz
Madagascar|África|Antananarivo|Ariary|mg
Uganda|África|Kampala|Chelín ugandés|ug
Ruanda|África|Kigali|Franco ruandés|rw
Zambia|África|Lusaka|Kwacha zambiano|zm
Botsuana|África|Gaborone|Pula|bw
Namibia|África|Windhoek|Dólar namibio|na
Camerún|África|Yaundé|Franco CFA de África Central|cm
Sudán del Sur|África|Yuba|Libra sursudanesa|ss
Tanzania|África|Dodoma|Chelín tanzano|tz`
 const countries=world.split('\n').map(row=>row.split('|'))
 group('Geografía',['¿En qué continente se encuentra la capital de #?','¿Qué ciudad es la capital de #?',null],world)
 group('Internet',[null, [1,'¿A qué país corresponde el dominio .#?'],[2,'¿Qué capital corresponde al país del dominio .#?']],countries.slice(0,40).map(([name,,capital,,code])=>[code,'',name,capital].join('|')).join('\n'))
 group('Cultura general',[null,[1,'¿Qué moneda se utiliza oficialmente en #?']],countries.filter(r=>r[3]!=='Euro').slice(0,40).map(r=>[r[0],'',r[3]].join('|')).join('\n'))
 group("Anime",["¿Qué personaje o dúo de «#» tiene la inicial #inicial?", "¿Qué estudio animó el inicio de «#» en televisión?", "¿En qué año comenzó a emitirse «#» en Japón?"],`Attack on Titan|Eren Jaeger|Wit Studio|2013
Death Note|Light Yagami|Madhouse|2006
Fullmetal Alchemist: Brotherhood|Edward Elric|Bones|2009
One-Punch Man|Saitama|Madhouse|2015
Demon Slayer: Kimetsu no Yaiba|Tanjiro Kamado|ufotable|2019
My Hero Academia|Izuku Midoriya|Bones|2016
Sword Art Online|Kirito|A-1 Pictures|2012
Hunter × Hunter (segunda serie de TV)|Gon Freecss|Madhouse|2011
Naruto|Sasuke Uchiha|Studio Pierrot|2002
Jujutsu Kaisen|Yuji Itadori|MAPPA|2020
Tokyo Ghoul|Ken Kaneki|Studio Pierrot|2014
Steins;Gate|Rintaro Okabe|White Fox|2011
One Piece|Monkey D. Luffy|Toei Animation|1999
No Game, No Life|Shiro y Sora|Madhouse|2014
Re:ZERO -Starting Life in Another World-|Subaru Natsuki|White Fox|2016
Code Geass: Lelouch of the Rebellion|Lelouch Lamperouge|Sunrise|2006
Your Lie in April|Kosei Arima|A-1 Pictures|2014
Toradora!|Taiga Aisaka|J.C.Staff|2008
Mob Psycho 100|Shigeo Kageyama|Bones|2016
Noragami|Yato|Bones|2014
Erased|Satoru Fujinuma|A-1 Pictures|2016
Akame ga Kill!|Tatsumi y Esdeath|White Fox|2014
Bleach|Ichigo Kurosaki|Studio Pierrot|2004
Assassination Classroom|Koro-sensei|Lerche|2015
The Seven Deadly Sins|Meliodas|A-1 Pictures|2014
Angel Beats!|Yuzuru Otonashi|P.A. Works|2010
Haikyu!!|Shoyo Hinata|Production I.G|2014
KonoSuba: God's Blessing on This Wonderful World!|Kazuma y Aqua|Studio Deen|2016
The Promised Neverland|Emma y Norman|CloverWorks|2019
The Future Diary|Yuno Gasai|asread.|2011
Cowboy Bebop|Spike Spiegel|Sunrise|1998
Blue Exorcist|Rin Okumura|A-1 Pictures|2011
Parasyte: The Maxim|Shinichi Izumi|Madhouse|2014
Chainsaw Man|Denji y Power|MAPPA|2022
Violet Evergarden|Gilbert Bougainvillea|Kyoto Animation|2018
Rascal Does Not Dream of Bunny Girl Senpai|Sakuta Azusagawa|CloverWorks|2018
Dr. Stone|Senku Ishigami|TMS Entertainment|2019
Kaguya-sama: Love is War|Miyuki Shirogane|A-1 Pictures|2019
Black Clover|Asta y Yuno|Studio Pierrot|2017
Death Parade|Decim|Madhouse|2015
JoJo’s Bizarre Adventure (primera serie de TV)|Jonathan Joestar|David Production|2012
Vinland Saga|Thorfinn|Wit Studio|2019
Kill la Kill|Ryuko Matoi|Trigger|2013
Another|Mei Misaki|P.A. Works|2012
Gurren Lagann|Simon y Kamina|Gainax|2007
Soul Eater|Maka Albarn|Bones|2008
The Rising of the Shield Hero|Naofumi Iwatani|Kinema Citrus|2019
Charlotte|Yu Otosaka|P.A. Works|2015
Overlord|Ainz Ooal Gown|Madhouse|2015
Psycho-Pass|Akane Tsunemori|Production I.G|2012
Food Wars! Shokugeki no Soma|Soma Yukihira|J.C.Staff|2015
Anohana: The Flower We Saw That Day|Menma y Jintan|A-1 Pictures|2011
Horimiya|Kyoko Hori|CloverWorks|2021
That Time I Got Reincarnated as a Slime|Rimuru Tempest|8bit|2018
Is It Wrong to Try to Pick Up Girls in a Dungeon?|Bell Cranel|J.C.Staff|2015
The Devil is a Part-Timer!|Sadao Maou|White Fox|2013
Kakegurui|Yumeko Jabami|MAPPA|2017
Mushoku Tensei: Jobless Reincarnation|Rudeus Greyrat|Studio Bind|2021
Elfen Lied|Lucy y Kouta|Arms|2004
High School of the Dead|Takashi Komuro|Madhouse|2010
Fate/Zero|Kiritsugu Emiya|ufotable|2011
My Teen Romantic Comedy SNAFU|Hachiman Hikigaya|Brain's Base|2013
Made in Abyss|Riko y Reg|Kinema Citrus|2017
Bungo Stray Dogs|Atsushi Nakajima|Bones|2016
Fire Force|Shinra Kusakabe|David Production|2019
High School DxD|Issei Hyodo|TNK|2012
Frieren: Beyond Journey's End|Fern y Stark|Madhouse|2023
Clannad|Tomoya Okazaki|Kyoto Animation|2007
Bakemonogatari|Koyomi Araragi|Shaft|2009
Classroom of the Elite|Kiyotaka Ayanokoji|Lerche|2017
Durarara!!|Celty Sturluson|Brain's Base|2010
Hyouka|Houtarou Oreki|Kyoto Animation|2012
Love, Chunibyo & Other Delusions!|Rikka Takanashi|Kyoto Animation|2012
Seraph of the End: Vampire Reign|Yuichiro Hyakuya|Wit Studio|2015
Puella Magi Madoka Magica|Homura Akemi|Shaft|2011
Tokyo Revengers|Takemichi Hanagaki|LIDENFILMS|2021
My Dress-Up Darling|Marin Kitagawa|CloverWorks|2022
Monster|Kenzo Tenma|Madhouse|2004
Samurai Champloo|Mugen y Jin|Manglobe|2004
Maid Sama!|Misaki Ayuzawa|J.C.Staff|2010
Miss Kobayashi's Dragon Maid|Tohru y Kanna|Kyoto Animation|2017
Dragon Ball Z|Goku y Vegeta|Toei Animation|1989
The Pet Girl of Sakurasou|Sorata Kanda|J.C.Staff|2012
Kuroko's Basketball|Taiga Kagami|Production I.G|2012
Deadman Wonderland|Ganta Igarashi|Manglobe|2011
Terror in Resonance|Nine y Twelve|MAPPA|2014
Black Butler|Ciel Phantomhive|A-1 Pictures|2008
Guilty Crown|Shu Ouma|Production I.G|2011
Nisekoi: False Love|Raku Ichijo|Shaft|2014
Beyond the Boundary|Mirai Kuriyama|Kyoto Animation|2013
Goblin Slayer|la Sacerdotisa y el Asesino de Goblins|White Fox|2018
Ouran High School Host Club|Haruhi Fujioka|Bones|2006
Solo Leveling|Sung Jinwoo|A-1 Pictures|2024
Log Horizon|Shiroe y Akatsuki|Satelight|2013
My Little Monster|Shizuku Mizutani|Brain's Base|2012
Gintama|Gintoki Sakata|Sunrise|2006
The Irregular at Magic High School|Tatsuya Shiba|Madhouse|2014
ReLIFE|Arata Kaizaki|TMS Entertainment|2016`)
 group("Geografía",[[2, "¿Qué país tiene el código internacional de tres letras # (ISO 3166)?"]],`HUN|Hungría
ROU|Rumanía
SVK|Eslovaquia
SVN|Eslovenia
HRV|Croacia
SRB|Serbia
ALB|Albania
EST|Estonia
LVA|Letonia
LTU|Lituania
UKR|Ucrania
CZE|Chequia
MLT|Malta
AUS|Australia
NZL|Nueva Zelanda
FJI|Fiyi
WSM|Samoa
TON|Tonga
PNG|Papúa Nueva Guinea
VUT|Vanuatu
JPN|Japón
CHN|China
IND|India
KOR|Corea del Sur
PRK|Corea del Norte
THA|Tailandia
VNM|Vietnam
PHL|Filipinas
KHM|Camboya
LAO|Laos
NPL|Nepal
BTN|Bután
MNG|Mongolia
PAK|Pakistán
BGD|Bangladés
IRQ|Irak
IRN|Irán
SAU|Arabia Saudita
ARE|Emiratos Árabes Unidos
QAT|Catar
OMN|Omán`)
 group("Ciencia",["¿Qué elemento químico se representa con el símbolo #?", [1, "¿A qué elemento corresponde el símbolo químico #?"], [2, "¿Cuántos protones tiene un átomo de #4?"], null],`H|Hidrógeno||1|hidrógeno
He|Helio||2|helio
Li|Litio||3|litio
Be||Berilio|4|berilio
B||Boro|5|boro
C|Carbono||6|carbono
N|Nitrógeno||7|nitrógeno
O|Oxígeno||8|oxígeno
F|Flúor||9|flúor
Ne||Neón|10|neón
Na|Sodio||11|sodio
Mg|Magnesio||12|magnesio
Al|Aluminio||13|aluminio
Si|Silicio||14|silicio
P|Fósforo||15|fósforo
S|Azufre||16|azufre
Cl|Cloro||17|cloro
Ar||Argón|18|argón
K|Potasio||19|potasio
Ca|Calcio||20|calcio
Sc||Escandio|21|escandio
Ti||Titanio|22|titanio
V||Vanadio|23|vanadio
Cr||Cromo|24|cromo
Mn||Manganeso|25|manganeso
Fe|Hierro||26|hierro
Co||Cobalto|27|cobalto
Ni|Níquel||28|níquel
Cu|Cobre||29|cobre
Zn|Zinc||30|zinc
Ga||Galio|31|galio
Ge||Germanio|32|germanio
As||Arsénico|33|arsénico
Se||Selenio|34|selenio
Br||Bromo|35|bromo
Kr||Criptón|36|criptón
Rb||Rubidio|37|rubidio
Sr||Estroncio|38|estroncio
Y||Itrio|39|itrio
Zr||Circonio|40|circonio
Nb||Niobio|41|niobio
Mo||Molibdeno|42|molibdeno
Tc||Tecnecio|43|tecnecio
Ru||Rutenio|44|rutenio
Rh||Rodio|45|rodio
Pd||Paladio|46|paladio
Ag|Plata||47|plata
Cd||Cadmio|48|cadmio
In||Indio|49|indio
Sn|Estaño||50|estaño
Sb||Antimonio|51|antimonio
Te||Telurio|52|telurio
I|Yodo||53|yodo
Xe||Xenón|54|xenón
Cs||Cesio|55|cesio
Ba||Bario|56|bario
La||Lantano|57|lantano
Ce||Cerio|58|cerio
Pr||Praseodimio|59|praseodimio
Nd||Neodimio|60|neodimio
Pm||Prometio|61|prometio
Sm||Samario|62|samario
Eu||Europio|63|europio
Gd||Gadolinio|64|gadolinio
Tb||Terbio|65|terbio
Dy||Disprosio|66|disprosio
Ho||Holmio|67|holmio
Er||Erbio|68|erbio
Tm||Tulio|69|tulio
Yb||Iterbio|70|iterbio
Lu||Lutecio|71|lutecio
Hf||Hafnio|72|hafnio
Ta||Tantalio|73|tantalio
W||Wolframio|74|wolframio
Re||Renio|75|renio
Os||Osmio|76|osmio
Ir||Iridio|77|iridio
Pt||Platino|78|platino
Au|Oro||79|oro
Hg|Mercurio||80|mercurio
Tl||Talio|81|talio
Pb|Plomo||82|plomo
Bi||Bismuto|83|bismuto
Po||Polonio|84|polonio
At||Astato|85|astato
Rn||Radón|86|radón
Fr||Francio|87|francio
Ra||Radio|88|radio
Ac||Actinio|89|actinio
Th||Torio|90|torio
Pa||Protactinio|91|protactinio
U|Uranio||92|uranio
Np||Neptunio|93|neptunio
Pu||Plutonio|94|plutonio`)
 group("Deportes",["¿En qué deporte ganó oro olímpico #3 en #?", "¿A qué delegación representó #3 al ganar oro en los Juegos de #?", "Juegos de # · #1. ¿Quién ganó el oro en #4?", null],`2020|Atletismo|Suecia|Armand Duplantis|salto con pértiga (hombres)
2020|Atletismo|Kenia|Peres Jepchirchir|maratón (mujeres)
2020|Atletismo|Kenia|Eliud Kipchoge|maratón (hombres)
2020|Atletismo|Jamaica|Elaine Thompson-Herah|200 m (mujeres)
2020|Atletismo|Italia|Lamont Marcell Jacobs|100 m (hombres)
2020|Atletismo|Grecia|Miltiadis Tentoglou|salto de longitud (hombres)
2020|Atletismo|Estados Unidos|Katie Nageotte|salto con pértiga (mujeres)
2020|Atletismo|Canadá|Andre De Grasse|200 m (hombres)
2020|Atletismo|Alemania|Malaika Mihambo|salto de longitud (mujeres)
2016|Atletismo|Sudáfrica|Wayde van Niekerk|400 m (hombres)
2016|Atletismo|Kenia|Jemima Sumgong|maratón (mujeres)
2016|Atletismo|Jamaica|Usain Bolt|200 m (hombres)
2016|Atletismo|Jamaica|Elaine Thompson|200 m (mujeres)
2016|Atletismo|Grecia|Aikaterini Stefanidi|salto con pértiga (mujeres)
2016|Atletismo|Estados Unidos|Tianna Bartoletta|salto de longitud (mujeres)
2016|Atletismo|Estados Unidos|Jeff Henderson|salto de longitud (hombres)
2016|Atletismo|España|Ruth Beitía|salto de altura (mujeres)
2016|Atletismo|Canadá|Derek Drouin|salto de altura (hombres)
2020|Tenis|Suiza|Belinda Bencic|individual (mujeres)
2020|Tenis|Alemania|Alexander Zverev|individual (hombres)
2016|Tenis|Gran Bretaña|Andy Murray|individual (hombres)
2012|Tenis|Estados Unidos|Serena Williams|individual (mujeres)
2008|Tenis|Rusia|Yelena Dementyeva|individual (mujeres)
2008|Tenis|España|Rafael Nadal|individual (hombres)
2004|Tenis|Bélgica|Justine Henin-Hardenne|individual (mujeres)
2000|Tenis|Rusia|Yevgeny Kafelnikov|individual (hombres)
2000|Tenis|Estados Unidos|Venus Williams|individual (mujeres)
1996|Tenis|Estados Unidos|Lindsay Davenport|individual (mujeres)
1996|Tenis|Estados Unidos|Andre Agassi|individual (hombres)
1992|Tenis|Suiza|Marc Rosset|individual (hombres)
1992|Tenis|Estados Unidos|Jennifer Capriati|individual (mujeres)
2020|Natación|Gran Bretaña|Adam Peaty|100 m pecho (hombres)
2020|Natación|Estados Unidos|Lydia Jacoby|100 m pecho (mujeres)
2020|Natación|Estados Unidos|Caeleb Dressel|50 m libres (hombres)
2020|Natación|China|Zhang Yufei|200 m mariposa (mujeres)
2020|Natación|Australia|Emma McKeon|50 m libres (mujeres)
2016|Natación|Hungría|Katinka Hosszú|100 m espalda (mujeres)
2016|Natación|Estados Unidos|Ryan Murphy|100 m espalda (hombres)
2016|Natación|Estados Unidos|Michael Phelps|200 m mariposa (hombres)
2016|Natación|Estados Unidos|Lilly King|100 m pecho (mujeres)
2016|Natación|Estados Unidos|Anthony Ervin|50 m libres (hombres)
2016|Natación|España|Mireia Belmonte|200 m mariposa (mujeres)
2016|Natación|Dinamarca|Pernille Blume|50 m libres (mujeres)
2016|Natación|Australia|Kyle Chalmers|100 m libres (hombres)
2012|Natación|Sudáfrica|Chad le Clos|200 m mariposa (hombres)
2012|Natación|Sudáfrica|Cameron van der Burgh|100 m pecho (hombres)
2012|Natación|Países Bajos|Ranomi Kromowidjojo|50 m libres (mujeres)
2012|Natación|Francia|Florent Manaudou|50 m libres (hombres)
2012|Natación|Estados Unidos|Nathan Adrian|100 m libres (hombres)
2020|Gimnasia artística|Japón|Daiki Hashimoto|concurso completo individual (hombres)
2020|Gimnasia artística|Estados Unidos|Suni Lee|concurso completo individual (mujeres)
2020|Gimnasia artística|Estados Unidos|Jade Carey|suelo (mujeres)
2020|Gimnasia artística|China|Liu Yang|anillas (hombres)
2020|Gimnasia artística|China|Guan Chenchen|barra de equilibrio (mujeres)
2016|Gimnasia artística|Países Bajos|Sanne Wevers|barra de equilibrio (mujeres)
2016|Gimnasia artística|Japón|Kohei Uchimura|concurso completo individual (hombres)
2016|Gimnasia artística|Grecia|Lefteris Petrounias|anillas (hombres)
2016|Gimnasia artística|Gran Bretaña|Max Whitlock|suelo (hombres)
2016|Gimnasia artística|Estados Unidos|Simone Biles|suelo (mujeres)
2012|Gimnasia artística|Estados Unidos|Gabby Douglas|concurso completo individual (mujeres)
2012|Gimnasia artística|Estados Unidos|Aly Raisman|suelo (mujeres)
2012|Gimnasia artística|China|Zou Kai|suelo (hombres)
2012|Gimnasia artística|China|Deng Linlin|barra de equilibrio (mujeres)
2008|Gimnasia artística|Rumanía|Sandra Izbașa|suelo (mujeres)
2008|Gimnasia artística|Estados Unidos|Shawn Johnson|barra de equilibrio (mujeres)
2008|Gimnasia artística|Estados Unidos|Nastia Liukin|concurso completo individual (mujeres)
2008|Gimnasia artística|China|Yang Wei|concurso completo individual (hombres)
2020|Bádminton|Dinamarca|Viktor Axelsen|individual (hombres)
2020|Bádminton|China|Chen Yufei|individual (mujeres)
2016|Bádminton|España|Carolina Marín|individual (mujeres)
2016|Bádminton|China|Chen Long|individual (hombres)
2012|Bádminton|China|Lin Dan|individual (hombres)
2012|Bádminton|China|Li Xuerui|individual (mujeres)
2008|Bádminton|China|Zhang Ning|individual (mujeres)
2004|Bádminton|Indonesia|Taufik Hidayat|individual (hombres)
2000|Bádminton|China|Ji Xinpeng|individual (hombres)
2000|Bádminton|China|Gong Zhichao|individual (mujeres)
1996|Bádminton|Dinamarca|Poul-Erik Høyer Larsen|individual (hombres)
1996|Bádminton|Corea del Sur|Bang Su-Hyeon|individual (mujeres)
1992|Bádminton|Indonesia|Susy Susanti|individual (mujeres)
1992|Bádminton|Indonesia|Alan Budikusuma|individual (hombres)
2020|Tenis de mesa|China|Ma Long|individual (hombres)
2020|Tenis de mesa|China|Chen Meng|individual (mujeres)
2016|Tenis de mesa|China|Ding Ning|individual (mujeres)
2012|Tenis de mesa|China|Zhang Jike|individual (hombres)
2012|Tenis de mesa|China|Li Xiaoxia|individual (mujeres)
2008|Tenis de mesa|China|Zhang Yining|individual (mujeres)
2008|Tenis de mesa|China|Ma Lin|individual (hombres)
2004|Tenis de mesa|Corea del Sur|Yu Seung-Min|individual (hombres)
2000|Tenis de mesa|China|Wang Nan|individual (mujeres)
2000|Tenis de mesa|China|Kong Linghui|individual (hombres)
1996|Tenis de mesa|China|Liu Guoliang|individual (hombres)
1996|Tenis de mesa|China|Deng Yaping|individual (mujeres)
1992|Tenis de mesa|Suecia|Jan-Ove Waldner|individual (hombres)
2022|Patinaje artístico sobre hielo|Estados Unidos|Nathan Chen|individual (hombres)
2018|Patinaje artístico sobre hielo|Japón|Yuzuru Hanyu|individual (hombres)
2014|Patinaje artístico sobre hielo|Rusia|Adelina Sotnikova|individual (mujeres)
2010|Patinaje artístico sobre hielo|Estados Unidos|Evan Lysacek|individual (hombres)
2010|Patinaje artístico sobre hielo|Corea del Sur|Yu-Na Kim|individual (mujeres)
2006|Patinaje artístico sobre hielo|Rusia|Yevgeny Plyushchenko|individual (hombres)
2006|Patinaje artístico sobre hielo|Japón|Shizuka Arakawa|individual (mujeres)
2002|Patinaje artístico sobre hielo|Rusia|Aleksey Yagudin|individual (hombres)
2002|Patinaje artístico sobre hielo|Estados Unidos|Sarah Hughes|individual (mujeres)
1998|Patinaje artístico sobre hielo|Rusia|Ilya Kulik|individual (hombres)
1998|Patinaje artístico sobre hielo|Estados Unidos|Tara Lipinski|individual (mujeres)
1994|Patinaje artístico sobre hielo|Ucrania|Oksana Baiul|individual (mujeres)
1994|Patinaje artístico sobre hielo|Rusia|Aleksey Urmanov|individual (hombres)
1992|Patinaje artístico sobre hielo|Estados Unidos|Kristi Yamaguchi|individual (mujeres)
2022|Esquí alpino|Suiza|Marco Odermatt|eslalon gigante (hombres)
2022|Esquí alpino|Suiza|Corinne Suter|descenso (mujeres)
2022|Esquí alpino|Suiza|Beat Feuz|descenso (hombres)
2022|Esquí alpino|Suecia|Sara Hector|eslalon gigante (mujeres)
2018|Esquí alpino|Noruega|Aksel Lund Svindal|descenso (hombres)
2018|Esquí alpino|Italia|Sofia Goggia|descenso (mujeres)
2018|Esquí alpino|Estados Unidos|Mikaela Shiffrin|eslalon gigante (mujeres)
2018|Esquí alpino|Austria|Marcel Hirscher|eslalon gigante (hombres)
2014|Esquí alpino|Estados Unidos|Ted Ligety|eslalon gigante (hombres)
2014|Esquí alpino|Austria|Matthias Mayer|descenso (hombres)
2010|Esquí alpino|Suiza|Didier Défago|descenso (hombres)
2010|Esquí alpino|Suiza|Carlo Janka|eslalon gigante (hombres)
2010|Esquí alpino|Estados Unidos|Lindsey Vonn|descenso (mujeres)
2010|Esquí alpino|Alemania|Viktoria Rebensburg|eslalon gigante (mujeres)
2006|Esquí alpino|Francia|Antoine Dénériaz|descenso (hombres)
2006|Esquí alpino|Estados Unidos|Julia Mancuso|eslalon gigante (mujeres)
2006|Esquí alpino|Austria|Michaela Dorfmeister|descenso (mujeres)
2006|Esquí alpino|Austria|Benjamin Raich|eslalon gigante (hombres)
2020|Clavados|China|Xie Siyi|trampolín (hombres)
2020|Clavados|China|Shi Tingmao|trampolín (mujeres)
2020|Clavados|China|Quan Hongchan|plataforma (mujeres)
2020|Clavados|China|Cao Yuan|plataforma (hombres)
2016|Clavados|China|Ren Qian|plataforma (mujeres)
2016|Clavados|China|Chen Aisen|plataforma (hombres)
2012|Clavados|Rusia|Ilya Zakharov|trampolín (hombres)
2012|Clavados|Estados Unidos|David Boudia|plataforma (hombres)
2012|Clavados|China|Wu Minxia|trampolín (mujeres)
2012|Clavados|China|Chen Ruolin|plataforma (mujeres)
2008|Clavados|China|He Chong|trampolín (hombres)
2008|Clavados|China|Guo Jingjing|trampolín (mujeres)
2008|Clavados|Australia|Matt Mitcham|plataforma (hombres)
2004|Clavados|China|Peng Bo|trampolín (hombres)
2004|Clavados|China|Hu Jia|plataforma (hombres)
2004|Clavados|Australia|Chantelle Newbery|plataforma (mujeres)
2000|Clavados|Estados Unidos|Laura Wilkinson|plataforma (mujeres)
2000|Clavados|China|Xiong Ni|trampolín (hombres)`)
 group("Perú",[[1, "¿A qué departamento peruano pertenece la provincia de #?"], null, [2, "¿En qué provincia de #1 está el distrito de #2?"]],`Chachapoyas|Amazonas|Soloco|Chachapoyas
Bagua|Amazonas|Copallín|Bagua
Bongará|Amazonas|Jazán|Bongará
Condorcanqui|Amazonas|Nieva|Condorcanqui
Luya|Amazonas|Trita|Luya
Rodríguez de Mendoza|Amazonas|Totora|Rodríguez de Mendoza
Utcubamba|Amazonas|Yamón|Utcubamba
Huaraz|Áncash|Jangas|Huaraz
Aija|Áncash|Huacllán|Aija
Asunción|Áncash|Acochaca|Asunción
Bolognesi|Áncash|Chiquián|Bolognesi
Carhuaz|Áncash|Tinco|Carhuaz
Carlos Fermín Fitzcarrald|Áncash|Yauya|Carlos Fermín Fitzcarrald
Casma|Áncash|Yaután|Casma
Corongo|Áncash|Yanac|Corongo
Huari|Áncash|Rahuapampa|Huari
Huarmey|Áncash|Huayán|Huarmey
Mariscal Luzuriaga|Áncash|Piscobamba|Mariscal Luzuriaga
Ocros|Áncash|Congas|Ocros
Pallasca|Áncash|Llapo|Pallasca
Pomabamba|Áncash|Huayllán|Pomabamba
Recuay|Áncash|Ticapampa|Recuay
Santa|Áncash|Coishco|Santa
Sihuas|Áncash|Cashapampa|Sihuas
Yungay|Áncash|Ranrahirca|Yungay
Abancay|Apurímac|Tamburco|Abancay
Andahuaylas|Apurímac|Talavera|Andahuaylas
Aymaraes|Apurímac|Tintay|Aymaraes
Cotabambas|Apurímac|Mara|Cotabambas
Chincheros|Apurímac|Ranracancha|Chincheros
Grau|Apurímac|Huayllati|Grau
Camaná|Arequipa|Ocoña|Camaná
Caravelí|Arequipa|Chala|Caravelí
Castilla|Arequipa|Aplao|Castilla
Caylloma|Arequipa|Majes|Caylloma
Condesuyos|Arequipa|Yanaquihua|Condesuyos
La Union|Arequipa|Cotahuasi|La Union
Cangallo|Ayacucho|Totos|Cangallo
Huanca Sancos|Ayacucho|Carapo|Huanca Sancos
Huanta|Ayacucho|Iguaín|Huanta
La Mar|Ayacucho|Ayna|La Mar
Lucanas|Ayacucho|Puquio|Lucanas
Parinacochas|Ayacucho|Coracora|Parinacochas
Paucar del Sara Sara|Ayacucho|Pausa|Paucar del Sara Sara
Sucre|Ayacucho|Chilcayoc|Sucre
Victor Fajardo|Ayacucho|Cayara|Victor Fajardo
Cajabamba|Cajamarca|Condebamba|Cajabamba
Celendín|Cajamarca|Sorochuco|Celendín
Chota|Cajamarca|Lajas|Chota
Contumazá|Cajamarca|Guzmango|Contumazá
Cutervo|Cajamarca|Sócota|Cutervo
Hualgayoc|Cajamarca|Chugur|Hualgayoc
San Ignacio|Cajamarca|Chirinos|San Ignacio
San Marcos|Cajamarca|Ichocán|San Marcos
San Miguel|Cajamarca|Llapa|San Miguel
Acomayo|Cusco|Sangarará|Acomayo
Anta|Cusco|Pucyura|Anta
Calca|Cusco|Taray|Calca
Canas|Cusco|Yanaoca|Canas
Canchis|Cusco|Sicuani|Canchis
Chumbivilcas|Cusco|Colquemarca|Chumbivilcas
Espinar|Cusco|Pichigua|Espinar
La Convención|Cusco|Maranura|La Convención
Paruro|Cusco|Yaurisque|Paruro
Paucartambo|Cusco|Huancarani|Paucartambo
Quispicanchi|Cusco|Urcos|Quispicanchi
Urubamba|Cusco|Chinchero|Urubamba
Acobamba|Huancavelica|Rosario|Acobamba
Angaraes|Huancavelica|Anchonga|Angaraes
Castrovirreyna|Huancavelica|Cocas|Castrovirreyna
Churcampa|Huancavelica|Paucarbamba|Churcampa
Huaytará|Huancavelica|Córdova|Huaytará
Tayacaja|Huancavelica|Ahuaycha|Tayacaja
Ambo|Huánuco|Conchamarca|Ambo
Dos de Mayo|Huánuco|Ripán|Dos de Mayo
Huacaybamba|Huánuco|Pinra|Huacaybamba
Huamalíes|Huánuco|Punchao|Huamalíes
Leoncio Prado|Huánuco|Luyando|Leoncio Prado
Marañon|Huánuco|Huacrachuco|Marañon
Pachitea|Huánuco|Umari|Pachitea
Puerto Inca|Huánuco|Honoria|Puerto Inca
Lauricocha|Huánuco|Rondos|Lauricocha
Yarowilca|Huánuco|Chacabamba|Yarowilca
Chincha|Ica|Sunampe|Chincha
Nazca|Ica|Marcona|Nazca
Palpa|Ica|Llipata|Palpa
Pisco|Ica|Humay|Pisco
Huancayo|Junín|Huancán|Huancayo
Concepción|Junín|Matahuasi|Concepción
Chanchamayo|Junín|Perené|Chanchamayo
Jauja|Junín|Sausa|Jauja
Satipo|Junín|Coviriali|Satipo
Tarma|Junín|Tapo|Tarma
Yauli|Junín|Morococha|Yauli
Chupaca|Junín|Huáchac|Chupaca
Trujillo|La Libertad|Moche|Trujillo
Ascope|La Libertad|Paiján|Ascope
Chepén|La Libertad|Pacanga|Chepén
Julcán|La Libertad|Calamarca|Julcán
Otuzco|La Libertad|Mache|Otuzco
Pacasmayo|La Libertad|Guadalupe|Pacasmayo
Pataz|La Libertad|Parcoy|Pataz
Sánchez Carrión|La Libertad|Huamachuco|Sánchez Carrión
Santiago de Chuco|La Libertad|Angasmarca|Santiago de Chuco
Gran Chimú|La Libertad|Cascas|Gran Chimú
Virú|La Libertad|Chao|Virú
Chiclayo|Lambayeque|Monsefú|Chiclayo
Ferreñafe|Lambayeque|Cañaris|Ferreñafe
Barranca|Lima|Pativilca|Barranca
Cajatambo|Lima|Huancapón|Cajatambo
Canta|Lima|Lachaqui|Canta
Cañete|Lima|Imperial|Cañete
Huaral|Lima|Aucallama|Huaral
Huarochirí|Lima|Matucana|Huarochirí
Huaura|Lima|Hualmay|Huaura
Oyón|Lima|Pachangara|Oyón
Yauyos|Lima|Huángascar|Yauyos
Alto Amazonas|Loreto|Yurimaguas|Alto Amazonas
Mariscal Ramón Castilla|Loreto|Pebas|Mariscal Ramón Castilla
Requena|Loreto|Capelo|Requena
Datem del Marañon|Loreto|Manseriche|Datem del Marañon
Tambopata|Madre de Dios|Inambari|Tambopata
Manu|Madre de Dios|Huepetuhe|Manu
Tahuamanu|Madre de Dios|Iberia|Tahuamanu
Mariscal Nieto|Moquegua|Samegua|Mariscal Nieto
General Sánchez Cerro|Moquegua|Omate|General Sánchez Cerro
Ilo|Moquegua|Pacocha|Ilo
Daniel Alcides Carrión|Pasco|Tapuc|Daniel Alcides Carrión
Oxapampa|Pasco|Chontabamba|Oxapampa
Huancabamba|Piura|Sondorillo|Huancabamba
Morropón|Piura|Chulucanas|Morropón
Paita|Piura|Arenal|Paita
Sullana|Piura|Querecotillo|Sullana
Sechura|Piura|Bernal|Sechura
Azángaro|Puno|Samán|Azángaro
Carabaya|Puno|Macusani|Carabaya
Chucuito|Puno|Desaguadero|Chucuito
El Collao|Puno|Pilcuyo|El Collao
Huancané|Puno|Taraco|Huancané
Lampa|Puno|Nicasio|Lampa
Melgar|Puno|Orurillo|Melgar
San Antonio de Putina|Puno|Putina|San Antonio de Putina
Sandia|Puno|Cuyocuyo|Sandia
Yunguyo|Puno|Anapia|Yunguyo
Moyobamba|San Martín|Soritor|Moyobamba
El Dorado|San Martín|Shatoja|El Dorado
Huallaga|San Martín|Saposoa|Huallaga
Lamas|San Martín|Shanao|Lamas
Mariscal Cáceres|San Martín|Juanjuí|Mariscal Cáceres
Picota|San Martín|Caspisapa|Picota
Rioja|San Martín|Yuracyacu|Rioja
Tocache|San Martín|Uchiza|Tocache
Candarave|Tacna|Quilahuani|Candarave
Jorge Basadre|Tacna|Ilabaya|Jorge Basadre
Tarata|Tacna|Tarucachi|Tarata
Contralmirante Villar|Tumbes|Zorritos|Contralmirante Villar
Zarumilla|Tumbes|Papayal|Zarumilla
Coronel Portillo|Ucayali|Yarinacocha|Coronel Portillo
Atalaya|Ucayali|Raymondi|Atalaya
Padre Abad|Ucayali|Irazola|Padre Abad`)
 function facts(category,level,prompt,items){
  group(category,[[level,prompt]],items)
 }
 facts('Perú',0,'¿En qué departamento peruano se encuentra #?',`Machu Picchu|Cusco
Sacsayhuamán|Cusco
el valle del Colca|Arequipa
el volcán Misti|Arequipa
el monasterio de Santa Catalina de la Ciudad Blanca|Arequipa
la ciudad de Chan Chan|La Libertad
la Huaca de la Luna|La Libertad
el balneario de Huanchaco|La Libertad
el complejo de Kuélap|Amazonas
la catarata de Gocta|Amazonas
la ciudad de Iquitos|Loreto
el puerto de Yurimaguas|Loreto
el lago Sandoval|Madre de Dios
la ciudad de Puerto Maldonado|Madre de Dios
el oasis de Huacachina|Ica
la bahía de Paracas|Ica
la ciudad de Pisco|Ica
el sitio arqueológico de Caral|Lima
el santuario de Pachacámac|Lima
la playa de Máncora|Piura
el puerto de Paita|Piura
el balneario de Zorritos|Tumbes
el nevado Huascarán|Áncash
el templo de Chavín de Huántar|Áncash
la laguna de Llanganuco|Áncash
el sitio de Kotosh|Huánuco
la ciudad de Tingo María|Huánuco
el santuario de Wari cerca de Quinua|Ayacucho
el pueblo de Quinua|Ayacucho
el cañón de los Perdidos|Ica
el puerto de Ilo|Moquegua
la ciudad de Tarapoto|San Martín
el bosque de piedras de Huayllay|Pasco
la ciudad de Oxapampa|Pasco
la ciudad de Pucallpa|Ucayali
la laguna de Yarinacocha|Ucayali
la ciudad de Huancayo|Junín
el convento de Santa Rosa de Ocopa|Junín
la ciudad de Jauja|Junín
la ciudad de Abancay|Apurímac
la ciudad de Andahuaylas|Apurímac
la ciudad de Juliaca|Puno
la isla de Taquile|Puno
el complejo de Sillustani|Puno
la ciudad de Chiclayo|Lambayeque
el museo Tumbas Reales de Sipán|Lambayeque
el complejo de Túcume|Lambayeque
el Cuarto del Rescate de Atahualpa|Cajamarca
el complejo de Cumbemayo|Cajamarca
la ciudad de Chachapoyas|Amazonas
la ciudad de Trujillo|La Libertad
la ciudad de Huaraz|Áncash`)
 facts('Perú',0,'¿Con qué actividad se hizo célebre en el Perú #?',`César Vallejo|Poesía
Blanca Varela|Poesía
José Santos Chocano|Poesía
Chabuca Granda|Música
Eva Ayllón|Música
Susana Baca|Música
Arturo Zambo Cavero|Música
Gian Marco Zignago|Música
Yma Súmac|Música
Juan Diego Flórez|Canto lírico
Gastón Acurio|Cocina
Pía León|Cocina
Virgilio Martínez|Cocina
Sofía Mulanovich|Surf
Lucca Mesinas|Surf
Paolo Guerrero|Fútbol
Teófilo Cubillas|Fútbol
Héctor Chumpitaz|Fútbol
Claudio Pizarro|Fútbol
Alejandro Villanueva|Fútbol
César Cueto|Fútbol
Nolberto Solano|Fútbol
Cecilia Tait|Voleibol
Gabriela Pérez del Solar|Voleibol
Natalia Málaga|Voleibol
Ángela Leyva|Voleibol
Kina Malpartida|Boxeo
Mauro Mina|Boxeo
Inés Melchor|Atletismo
Gladys Tejeda|Atletismo
Kimberly García|Marcha atlética
Luis Horna|Tenis
Jaime Yzaga|Tenis
Deysi Cori|Ajedrez
Julio Granda|Ajedrez
Jorge Cori|Ajedrez
Martín Chambi|Fotografía
Mario Testino|Fotografía
Fernando de Szyszlo|Pintura
Tilsa Tsuchiya|Pintura
José Sabogal|Pintura
Pancho Fierro|Pintura
Claudia Llosa|Dirección de cine
Francisco Lombardi|Dirección de cine
Ricardo Palma|Literatura
José María Arguedas|Literatura
Alfredo Bryce Echenique|Literatura
Julio Ramón Ribeyro|Literatura
Clorinda Matto de Turner|Literatura
Ciro Alegría|Literatura
María Reiche|Investigación de las líneas de Nazca
Pedro Paulet|Ingeniería aeroespacial`)
 facts('Geografía',2,'¿En qué país se encuentra #?',`el volcán Cotopaxi|Ecuador
el volcán Chimborazo|Ecuador
el monte Elbrús|Rusia
el volcán Etna|Italia
el monte Vesubio|Italia
el lago Nakuru|Kenia
el volcán Mauna Loa|Estados Unidos
el monte Kosciuszko|Australia
el pico Aconcagua|Argentina
el monte Cook o Aoraki|Nueva Zelanda
el volcán Popocatépetl|México
el monte Ararat|Turquía
el pico Bolívar de la sierra de Mérida|Venezuela
el monte Toubkal|Marruecos
el macizo de Rila|Bulgaria
el monte Triglav|Eslovenia
el monte Kinabalu|Malasia
el volcán Mayón|Filipinas
el monte Rinjani|Indonesia
el monte Ruapehu|Nueva Zelanda
el monte Damavand|Irán
el pico Duarte|República Dominicana
el volcán Tajumulco|Guatemala
el volcán Hekla|Islandia
el monte Logan|Canadá
la montaña más alta de Tasmania|Australia
el volcán Villarrica|Chile
el volcán Nevado del Ruiz|Colombia
el pico de Orizaba|México
la montaña de la Mesa junto a Ciudad del Cabo|Sudáfrica
el pico Aneto|España
el Ben Nevis|Reino Unido
el volcán Arenal|Costa Rica`)
 facts('Geografía',2,'¿Qué río pasa por #?',`Budapest|Danubio
Bratislava|Danubio
Belgrado y Viena|Danubio
Bagdad|Tigris
Praga|Moldava
Varsovia|Vístula
Cracovia|Vístula
Dresde|Elba
Hamburgo|Elba
Florencia|Arno
Roma|Tíber
Turín|Po
Verona|Adigio
Lisboa antes de llegar al Atlántico|Tajo
Zaragoza|Ebro
Sevilla|Guadalquivir
Londres|Támesis
Dublín|Liffey
París|Sena
Nantes|Loira
Burdeos|Garona
Colonia en Alemania|Rin
Ámsterdam y le da su nombre|Amstel
Berlín y pasa junto al Reichstag|Spree
Moscú y le da nombre|Moscova
El Cairo|Nilo
Bangkok junto al Gran Palacio|Chao Phraya
Seúl|Han
Melbourne|Yarra
Caracas de oeste a este|Guaire
Santiago de Chile por el centro|Mapocho
Rosario en Argentina por su costa oriental|Paraná`)
 group('Animales',['¿A qué grupo pertenece este animal: #?','¿En qué región del mundo vive de forma nativa este animal: #?','¿Cuál es el nombre científico de este animal: #?'],`
león|Mamíferos||Panthera leo
tigre|Mamíferos|Asia|Panthera tigris
jaguar|Mamíferos|América|Panthera onca
leopardo|Mamíferos||Panthera pardus
leopardo de las nieves|Mamíferos|Asia|Panthera uncia
puma|Mamíferos|América|Puma concolor
ocelote|Mamíferos|América|Leopardus pardalis
guepardo|Mamíferos||Acinonyx jubatus
lince ibérico|Mamíferos|Europa|Lynx pardinus
gato andino|Mamíferos|América|Leopardus jacobita
lobo gris|Mamíferos||Canis lupus
zorro fénec|Mamíferos||Vulpes zerda
aguará guazú|Mamíferos|América|Chrysocyon brachyurus
licaón|Mamíferos|África|Lycaon pictus
oso de anteojos|Mamíferos|América|Tremarctos ornatus
panda gigante|Mamíferos|Asia|Ailuropoda melanoleuca
oso polar|Mamíferos||Ursus maritimus
oso malayo|Mamíferos|Asia|Helarctos malayanus
panda rojo|Mamíferos|Asia|Ailurus fulgens
nutria gigante|Mamíferos|América|Pteronura brasiliensis
suricata|Mamíferos|África|Suricata suricatta
mapache boreal|Mamíferos|América|Procyon lotor
wombat común|Mamíferos|Oceanía|Vombatus ursinus
koala|Mamíferos|Oceanía|Phascolarctos cinereus
ornitorrinco|Mamíferos|Oceanía|Ornithorhynchus anatinus
demonio de Tasmania|Mamíferos|Oceanía|Sarcophilus harrisii
quokka|Mamíferos|Oceanía|Setonix brachyurus
equidna de hocico corto|Mamíferos|Oceanía|Tachyglossus aculeatus
okapi|Mamíferos|África|Okapia johnstoni
jirafa|Mamíferos|África|Giraffa camelopardalis
hipopótamo común|Mamíferos|África|Hippopotamus amphibius
rinoceronte blanco|Mamíferos|África|Ceratotherium simum
rinoceronte negro|Mamíferos|África|Diceros bicornis
rinoceronte indio|Mamíferos|Asia|Rhinoceros unicornis
cebra de llanura|Mamíferos|África|Equus quagga
cebra de Grévy|Mamíferos|África|Equus grevyi
elefante de sabana|Mamíferos|África|Loxodonta africana
tapir amazónico|Mamíferos|América|Tapirus terrestris
tapir malayo|Mamíferos|Asia|Tapirus indicus
vicuña|Mamíferos|América|Vicugna vicugna
guanaco|Mamíferos|América|Lama guanicoe
capibara|Mamíferos|América|Hydrochoerus hydrochaeris
chinchilla de cola larga|Mamíferos|América|Chinchilla lanigera
castor canadiense|Mamíferos|América|Castor canadensis
oso hormiguero gigante|Mamíferos|América|Myrmecophaga tridactyla
gorila occidental|Mamíferos|África|Gorilla gorilla
chimpancé común|Mamíferos|África|Pan troglodytes
bonobo|Mamíferos|África|Pan paniscus
orangután de Borneo|Mamíferos|Asia|Pongo pygmaeus
mono narigudo|Mamíferos|Asia|Nasalis larvatus
lémur de cola anillada|Mamíferos|África|Lemur catta
aye-aye|Mamíferos|África|Daubentonia madagascariensis
tití león dorado|Mamíferos|América|Leontopithecus rosalia
mandril|Mamíferos|África|Mandrillus sphinx
gibón de manos blancas|Mamíferos|Asia|Hylobates lar
delfín rosado del Amazonas|Mamíferos|América|Inia geoffrensis
ballena azul|Mamíferos||Balaenoptera musculus
orca|Mamíferos||Orcinus orca
cachalote|Mamíferos||Physeter macrocephalus
narval|Mamíferos||Monodon monoceros
avestruz común|Aves|África|Struthio camelus
emú|Aves|Oceanía|Dromaius novaehollandiae
kiwi marrón de la isla Norte|Aves|Oceanía|Apteryx mantelli
ñandú común|Aves|América|Rhea americana
casuario del sur|Aves|Oceanía|Casuarius casuarius
kakapo|Aves|Oceanía|Strigops habroptilus
kea|Aves|Oceanía|Nestor notabilis
cacatúa galah|Aves|Oceanía|Eolophus roseicapilla
periquito australiano|Aves|Oceanía|Melopsittacus undulatus
guacamayo escarlata|Aves|América|Ara macao
guacamayo azul y amarillo|Aves|América|Ara ararauna
loro gris|Aves|África|Psittacus erithacus
tucán toco|Aves|América|Ramphastos toco
quetzal resplandeciente|Aves|América|Pharomachrus mocinno
gallito de las rocas andino|Aves|América|Rupicola peruvianus
cóndor andino|Aves|América|Vultur gryphus
águila harpía|Aves|América|Harpia harpyja
águila calva|Aves|América|Haliaeetus leucocephalus
secretario o serpentario|Aves|África|Sagittarius serpentarius
picozapato|Aves|África|Balaeniceps rex
pavo real común|Aves|Asia|Pavo cristatus
pingüino emperador|Aves|Antártida|Aptenodytes forsteri
pingüino de Humboldt|Aves|América|Spheniscus humboldti
pingüino de Galápagos|Aves|América|Spheniscus mendiculus
flamenco chileno|Aves|América|Phoenicopterus chilensis
dragón de Komodo|Reptiles|Asia|Varanus komodoensis
iguana marina|Reptiles|América|Amblyrhynchus cristatus
iguana verde|Reptiles|América|Iguana iguana
monstruo de Gila|Reptiles|América|Heloderma suspectum
dragón barbudo central|Reptiles|Oceanía|Pogona vitticeps
camaleón pantera|Reptiles|África|Furcifer pardalis
anaconda verde|Reptiles|América|Eunectes murinus
mamba negra|Reptiles|África|Dendroaspis polylepis
pitón real|Reptiles|África|Python regius
cobra india|Reptiles|Asia|Naja naja
taipán del interior|Reptiles|Oceanía|Oxyuranus microlepidotus
gavial del Ganges|Reptiles|Asia|Gavialis gangeticus
aligátor americano|Reptiles|América|Alligator mississippiensis
cocodrilo del Nilo|Reptiles|África|Crocodylus niloticus
caimán negro|Reptiles|América|Melanosuchus niger
ajolote de Xochimilco|Anfibios|América|Ambystoma mexicanum
rana dorada venenosa|Anfibios|América|Phyllobates terribilis
rana gigante del Titicaca|Anfibios|América|Telmatobius culeus
salamandra gigante japonesa|Anfibios|Asia|Andrias japonicus
rana goliat|Anfibios|África|Conraua goliath
rana de ojos rojos|Anfibios|América|Agalychnis callidryas
sapo de caña|Anfibios|América|Rhinella marina
paiche|Peces|América|Arapaima gigas
piraña de vientre rojo|Peces|América|Pygocentrus nattereri
pez luchador de Siam|Peces|Asia|Betta splendens
pez cebra|Peces|Asia|Danio rerio
hormiga bala|Insectos|América|Paraponera clavata
escarabajo Hércules|Insectos|América|Dynastes hercules
mariposa alas de pájaro de la reina Alejandra|Insectos|Oceanía|Ornithoptera alexandrae
tarántula Goliat|Arácnidos|América|Theraphosa blondi
escorpión emperador|Arácnidos|África|Pandinus imperator`)
 const food=`ceviche clásico de pescado|Limón|Perú|trocitos de pescado marinados con ají y cebolla
lomo saltado de res|Papas fritas|Perú|carne salteada al wok con tomate y cebolla
ají de gallina|Pan|Perú|ave deshilachada en crema de ají amarillo
causa limeña|Papa amarilla|Perú|capas frías de puré aliñado con limón y ají
papa a la huancaína|Queso fresco|Perú|papas cocidas con salsa de ají amarillo y queso
anticucho limeño clásico|Corazón de res|Perú|brochetas de vísceras marinadas en ají panca
picarones|Zapallo|Perú|aros fritos de camote y zapallo con miel
mazamorra morada|Maíz morado|Perú|postre espeso con fruta seca, canela y maíz oscuro
suspiro a la limeña|Leche condensada|Perú|manjar cubierto con merengue al oporto
carapulcra chinchana|Papa seca|Perú|guiso de tubérculo deshidratado, maní y cerdo
tacu tacu clásico|Frijoles|Perú|arroz con menestras dorado en sartén
rocoto relleno arequipeño|Carne picada|Perú|ají grande horneado con carne y queso
ocopa arequipeña|Huacatay|Perú|papas con salsa de hierba andina y maní
juane de gallina|Arroz|Perú|paquete de arroz con ave y huevo en hojas de bijao
pachamanca|Carnes|Perú|cocción de carnes y tubérculos bajo tierra
tacacho|Plátano verde|Perú|bolas de plátano machacado con manteca
humita dulce|Choclo|Andes|masa de maíz tierno envuelta en su propia hoja
chicha morada|Maíz morado|Perú|bebida oscura de maíz hervido con piña y especias
aguadito de pollo|Culantro|Perú|sopa verde de ave con arroz
arroz con pato a la chiclayana|Culantro|Perú|arroz verde con ave y chicha de jora
guacamole|Palta|México|salsa de aguacate machacado con chile y limón
pozole|Maíz cacahuazintle|México|caldo con granos grandes de maíz nixtamalizado
chilaquiles|Tortillas de maíz|México|totopos bañados en salsa verde o roja
cochinita pibil|Cerdo|México|carne con achiote y naranja agria en hoja de plátano
tacos al pastor|Cerdo|México|tortillas con carne adobada cortada de un trompo
chiles en nogada|Nuez|México|poblanos rellenos cubiertos de salsa blanca y granada
mole poblano tradicional|Chocolate|México|salsa oscura de chiles secos, especias y cacao
feijoada brasileña|Frijoles negros|Brasil|guiso de legumbres negras con carnes de cerdo
pão de queijo|Almidón de yuca|Brasil|panecillos de mandioca y queso
brigadeiro clásico|Leche condensada|Brasil|bolitas de cacao cubiertas de granillo de chocolate
acarajé|Frijol de ojo negro|Brasil|buñuelo de frijol frito en aceite de dendé
bandeja paisa|Frijoles|Colombia|plato abundante con chicharrón, arroz, frijoles y huevo
ajiaco santafereño|Papa|Colombia|sopa de tres papas, pollo y guascas
pabellón criollo|Caraotas negras|Venezuela|carne mechada con arroz, frijoles negros y tajadas
ropa vieja cubana|Carne de res|Cuba|carne deshebrada guisada con tomate y pimientos
mofongo|Plátano verde|Puerto Rico|plátano frito majado con ajo y chicharrón
pupusa de queso|Maíz|El Salvador|disco grueso de masa rellena servido con curtido
pastel de choclo chileno|Maíz tierno|Chile|carne y cebolla bajo una capa de maíz horneado
curanto chilote|Mariscos|Chile|cocción de mariscos y carnes con piedras calientes
locro de papa|Papa|Ecuador|sopa cremosa de tubérculos con queso y aguacate
sopa paraguaya|Harina de maíz|Paraguay|pastel salado sólido de maíz, cebolla y queso
paella valenciana|Arroz|España|arroz seco con conejo, pollo y garrofón
gazpacho andaluz|Tomate|España|sopa fría de tomate, pepino y pimiento
salmorejo cordobés|Pan|España|crema fría de tomate y pan con huevo y jamón
tortilla española|Papa|España|huevos cuajados con rodajas de patata
fabada asturiana|Fabes|España|judías blancas guisadas con chorizo y morcilla
pulpo a feira|Pulpo|España|molusco en rodajas con pimentón y aceite
bacalao al pilpil|Aceite de oliva|España|pescado salado con emulsión de su gelatina y aceite
pastel de nata|Yema de huevo|Portugal|tartaleta de hojaldre con crema tostada
caldo verde|Col|Portugal|sopa de patata con hojas verdes en tiras muy finas
pizza margarita|Mozzarella|Italia|masa horneada con tomate, queso blanco y albahaca
carbonara romana|Guanciale|Italia|pasta con yema, queso de oveja y papada curada
pesto genovés|Albahaca|Italia|salsa verde de hierbas con piñones y queso
risotto alla milanese|Azafrán|Italia|arroz cremoso teñido de amarillo con una especia
tiramisú|Mascarpone|Italia|capas de bizcochos al café y crema de queso
panna cotta|Crema de leche|Italia|postre de nata cocida cuajada con gelatina
polenta de maíz|Harina de maíz|Italia|sémola amarilla cocida que puede servirse firme
ossobuco|Jarrete de ternera|Italia|rodaja de carne estofada con hueso y tuétano
caprese|Mozzarella|Italia|ensalada de tomate, queso fresco y albahaca
cacio e pepe|Pecorino|Italia|pasta romana con queso de oveja y pimienta negra
ratatouille|Berenjena|Francia|guiso provenzal de calabacín, tomate y berenjena
quiche lorraine|Tocino|Francia|tarta salada de huevo, crema y panceta
crème brûlée|Yema de huevo|Francia|crema con una capa crujiente de azúcar quemado
bouillabaisse|Pescado|Francia|sopa marinera marsellesa con azafrán
coq au vin|Vino|Francia|ave estofada en vino con champiñones
tarte Tatin|Manzana|Francia|tarta invertida de fruta caramelizada
sopa de cebolla gratinada|Cebolla|Francia|caldo de bulbos caramelizados con pan y queso fundido
fondue moitié-moitié|Queso|Suiza|mezcla caliente de gruyer y vacherin para mojar pan
rösti|Papa|Suiza|torta dorada en sartén de patata rallada
Wiener Schnitzel tradicional|Ternera|Austria|filete fino de ternera empanado y frito
tarta Sacher|Chocolate|Austria|bizcocho de cacao con mermelada de albaricoque
gulash húngaro|Pimentón|Hungría|sopa de carne y paprika de tradición magiar
chucrut|Col|Alemania|repollo cortado fino y fermentado en sal
tzatziki|Yogur|Grecia|salsa fría de pepino, ajo y yogur
musaca griega|Berenjena|Grecia|capas de berenjena y carne bajo bechamel
ensalada griega tradicional|Queso feta|Grecia|tomate, pepino, aceitunas y queso en salmuera
fish and chips|Pescado|Reino Unido|filete rebozado con papas fritas y vinagre de malta
shepherd’s pie tradicional|Cordero|Reino Unido|pastel de carne de cordero bajo puré de patata
sushi|Arroz avinagrado|Japón|bocados de arroz sazonado que pueden llevar pescado
sashimi clásico de atún|Atún crudo|Japón|láminas de pescado rojo sin arroz
ramen|Fideos de trigo|Japón|sopa de fideos alcalinos con caldo y tare
takoyaki|Pulpo|Japón|bolitas de masa con un trozo de molusco y bonito seco
okonomiyaki de Osaka|Col|Japón|tortita salada con repollo y salsa oscura
onigiri|Arroz|Japón|triángulo de arroz relleno envuelto parcialmente en alga
mochi|Arroz glutinoso|Japón|masa elástica de arroz machacado
sopa de miso|Pasta de soja fermentada|Japón|caldo dashi con pasta fermentada y tofu
kimchi de napa|Col china|Corea|hojas de col fermentadas con chile y ajo
bibimbap|Arroz|Corea|arroz mezclado con verduras, huevo y gochujang
bulgogi de res|Carne de res|Corea|láminas de vacuno marinadas en soja y pera
tteokbokki|Pasteles de arroz|Corea|cilindros de arroz en salsa roja picante
pato laqueado de Pekín|Pato|China|ave de piel crujiente servida con crepes y cebolleta
mapo tofu|Tofu|China|cuajada de soja con pasta picante y pimienta de Sichuan
arroz frito de Yangzhou|Arroz|China|arroz salteado con huevo, jamón y gambas
pho bo|Carne de res|Vietnam|sopa de fideos de arroz y vacuno con anís estrellado
bánh mì|Pan tipo baguette|Vietnam|bocadillo de pan crujiente con encurtidos y cilantro
pad thai|Fideos de arroz|Tailandia|tallarines salteados con tamarindo, huevo y maní
tom yum goong|Camarones|Tailandia|sopa agripicante de crustáceos con hierba limón
nasi goreng|Arroz|Indonesia|arroz frito con salsa de soja dulce llamada kecap manis
gado-gado|Maní|Indonesia|ensalada de verduras y tofu con salsa de cacahuate
pollo tandoori|Yogur|India|ave marinada con especias y cocida en horno de barro
palak paneer|Espinaca|India|queso fresco en una crema verde de hojas
chana masala|Garbanzos|India|legumbres redondas guisadas con tomate y especias
masala dosa|Arroz|India|crepe fermentada de arroz y lenteja rellena de papa
injera tradicional|Teff|Etiopía|pan plano esponjoso y ácido elaborado con teff
shiro etíope|Harina de garbanzo|Etiopía|estofado espeso de harina de legumbres con berbere
koshari|Lentejas|Egipto|mezcla de arroz, pasta y legumbres con cebolla frita
pastela marroquí de pollo|Almendras|Marruecos|hojaldre de ave con canela, frutos secos y azúcar
harira marroquí|Garbanzos|Marruecos|sopa de tomate, garbanzos y lentejas típica del Ramadán`
 group('Gastronomía',['En la receta de #, ¿qué ingrediente empieza por #inicial?','¿Con qué país o región se asocia esta preparación: #?'],food)
 group('Gastronomía',[[2,'Cocina de #2. ¿Qué plato se describe así: #?']],food.split('\n').map(line=>{
  const [dish,,country,description]=line.split('|')
  return [description,dish,country].join('|')
 }).join('\n'))
 group("Cine y series",["¿Qué personaje aparece en «#» y empieza por #inicial?", "¿Quién figura en la dirección de «#»?", "¿En qué año se estrenó originalmente «#»?"],`Sueño de fuga|Andy Dufresne|Frank Darabont|1994
Batman: el caballero de la noche|Harvey Dent|Christopher Nolan|2008
El origen|Dom Cobb|Christopher Nolan|2010
El club de la pelea|Tyler Durden|David Fincher|1999
Tiempos violentos|Vincent Vega|Quentin Tarantino|1994
Forrest Gump|Jenny Curran|Robert Zemeckis|1994
Matrix|Neo|Lana Wachowski|1999
El señor de los anillos: La comunidad del anillo|Frodo|Peter Jackson|2001
El señor de los anillos: El retorno del rey|Aragorn|Peter Jackson|2003
El padrino|Vito Corleone|Francis Ford Coppola|1972
Batman: el caballero de la noche asciende|Bane|Christopher Nolan|2012
Interestelar|Cooper|Christopher Nolan|2014
El señor de los anillos: Las dos torres|Gollum|Peter Jackson|2002
Seven|David Mills|David Fincher|1995
Django sin cadenas|Calvin Candie|Quentin Tarantino|2012
Gladiador|Máximo Décimo Meridio|Ridley Scott|2000
Batman inicia|Ra’s al Ghul|Christopher Nolan|2005
El silencio de los inocentes|Hannibal Lecter|Jonathan Demme|1991
Bastardos sin gloria|Hans Landa|Quentin Tarantino|2009
Los Vengadores|Loki|Joss Whedon|2012
Rescatando al soldado Ryan|John Miller|Steven Spielberg|1998
Star Wars: Una nueva esperanza|Luke Skywalker|George Lucas|1977
La lista de Schindler|Oskar Schindler|Steven Spielberg|1993
El gran truco|Alfred Borden|Christopher Nolan|2006
Los infiltrados|Billy Costigan|Martin Scorsese|2006
El lobo de Wall Street|Jordan Belfort|Martin Scorsese|2013
Star Wars: El imperio contraataca|Yoda|Irvin Kershner|1980
Milagros inesperados|John Coffey|Frank Darabont|1999
El padrino II|Michael Corleone|Francis Ford Coppola|1974
La isla siniestra|Teddy Daniels|Martin Scorsese|2010
Memento|Leonard Shelby|Christopher Nolan|2000
Avatar|Jake Sully|James Cameron|2009
Belleza americana|Lester Burnham|Sam Mendes|1999
Volver al futuro|Marty McFly|Robert Zemeckis|1985
Titanic|Jack Dawson|James Cameron|1997
Guardianes de la galaxia|Groot|James Gunn|2014
Léon: el profesional|Mathilda|Luc Besson|1994
American History X|Derek Vinyard|Tony Kaye|1998
V de venganza|Evey Hammond|James McTeigue|2005
Buenos muchachos|Henry Hill|Martin Scorsese|1990
Piratas del Caribe: La maldición del Perla Negra|Jack Sparrow|Gore Verbinski|2003
Kill Bill: Vol. 1|Beatrix Kiddo|Quentin Tarantino|2003
WALL·E|EVA|Andrew Stanton|2008
Terminator 2: El juicio final|Sarah Connor|James Cameron|1991
Los sospechosos de siempre|Keyser Söze|Bryan Singer|1995
Corazón valiente|William Wallace|Mel Gibson|1995
Star Wars: El regreso del Jedi|Jabba el Hutt|Richard Marquand|1983
Buscando a Nemo|Dory|Andrew Stanton|2003
El rey león (animación tradicional)|Simba|Roger Allers|1994
Iron Man|Tony Stark|Jon Favreau|2008
The Truman Show|Truman Burbank|Peter Weir|1998
Guasón|Arthur Fleck|Todd Phillips|2019
Up: Una aventura de altura|Carl Fredricksen|Pete Docter|2009
Reservoir Dogs|Sr. Rosa|Quentin Tarantino|1992
Atrapado sin salida|Randle McMurphy|Milos Forman|1975
Eterno resplandor de una mente sin recuerdos|Clementine Kruczynski|Michel Gondry|2004
Sexto sentido|Cole Sear|M. Night Shyamalan|1999
Deadpool|Wade Wilson|Tim Miller|2016
El resplandor|Jack Torrance|Stanley Kubrick|1980
Toy Story|Buzz Lightyear|John Lasseter|1995
Indiana Jones y los cazadores del arca perdida|Marion Ravenwood|Steven Spielberg|1981
Mad Max: Furia en el camino|Furiosa|George Miller|2015
Parque Jurásico|Alan Grant|Steven Spielberg|1993
Mente indomable|Will Hunting|Gus Van Sant|1997
Star Wars: El despertar de la Fuerza|Rey|J.J. Abrams|2015
Perdida (Gone Girl)|Amy Dunne|David Fincher|2014
Sin lugar para los débiles|Anton Chigurh|Ethan Coen|2007
Una mente brillante|John Nash|Ron Howard|2001
Avengers: Infinity War|Thanos|Anthony Russo|2018
Atrápame si puedes|Frank Abagnale Jr.|Steven Spielberg|2002
Monsters, Inc.|Mike Wazowski|Pete Docter|2001
Avengers: Endgame|Steve Rogers|Anthony Russo|2019
Terminator|Kyle Reese|James Cameron|1984
Slumdog Millionaire|Jamal Malik|Danny Boyle|2008
Duro de matar|John McClane|John McTiernan|1988
Alien: el octavo pasajero|Ellen Ripley|Ridley Scott|1979
Snatch|Mickey O’Neil|Guy Ritchie|2000
Gravedad|Ryan Stone|Alfonso Cuarón|2013
Réquiem por un sueño|Harry Goldfarb|Darren Aronofsky|2000
Harry Potter y las reliquias de la muerte: parte 2|Hermione Granger|David Yates|2011
Intouchables|Driss|Olivier Nakache|2011
Misión rescate (The Martian)|Mark Watney|Ridley Scott|2015
La naranja mecánica|Alex DeLarge|Stanley Kubrick|1971
El hobbit: Un viaje inesperado|Bilbo Bolsón|Peter Jackson|2012
Toy Story 3|Lotso|Lee Unkrich|2010
Caracortada (con Al Pacino)|Tony Montana|Brian De Palma|1983
Donnie Darko|Frank, el conejo|Richard Kelly|2001
Sin City|Marv|Frank Miller|2005
Capitán América: El soldado del invierno|Bucky Barnes|Anthony Russo|2014
300|Leónidas|Zack Snyder|2006
El gran Lebowski|El Nota|Joel Coen|1998
El pianista|Władysław Szpilman|Roman Polanski|2002
Taxi Driver|Travis Bickle|Martin Scorsese|1976
Gran Torino|Walt Kowalski|Clint Eastwood|2008
Whiplash|Terence Fletcher|Damien Chazelle|2014
¿Qué pasó ayer?|Alan Garner|Todd Phillips|2009
El gran hotel Budapest|Gustave H.|Wes Anderson|2014
El renacido|Hugh Glass|Alejandro G. Iñárritu|2015
Amélie|Amélie Poulain|Jean-Pierre Jeunet|2001
El cisne negro|Nina Sayers|Darren Aronofsky|2010
Ciudad de Dios|Buscapé|Fernando Meirelles|2002
Blade Runner|Rick Deckard|Ridley Scott|1982
Indiana Jones y la última cruzada|Henry Jones Sr.|Steven Spielberg|1989
12 hombres en pugna (con Henry Fonda)|El jurado número 8|Sidney Lumet|1957
El bueno, el malo y el feo|Tuco|Sergio Leone|1966`)
 group('Videojuegos',['¿Qué personaje aparece en el videojuego «#» y empieza por #inicial?','¿Qué estudio o creador desarrolló originalmente «#»?','¿En qué año se lanzó por primera vez «#»?'],`
Super Mario Bros.|Luigi|Nintendo|1985
Super Mario World|Yoshi|Nintendo|1990
Super Mario 64|Peach|Nintendo|1996
Super Mario Sunshine|Bowser Jr.|Nintendo|2002
Super Mario Galaxy|Rosalina|Nintendo|2007
Super Mario Odyssey|Cappy|Nintendo|2017
Donkey Kong Country|Diddy Kong|Rare|1994
Donkey Kong 64|Tiny Kong|Rare|1999
Banjo-Kazooie|Gruntilda|Rare|1998
Conker’s Bad Fur Day|Berri|Rare|2001
The Legend of Zelda: Ocarina of Time|Link|Nintendo|1998
The Legend of Zelda: Majora’s Mask|Skull Kid|Nintendo|2000
The Legend of Zelda: The Wind Waker|Tetra|Nintendo|2002
The Legend of Zelda: Twilight Princess|Midna|Nintendo|2006
The Legend of Zelda: Breath of the Wild|Mipha|Nintendo|2017
The Legend of Zelda: Tears of the Kingdom|Rauru|Nintendo|2023
Metroid Prime|Samus Aran|Retro Studios|2002
Metroid Dread|Pico de Cuervo|MercurySteam|2021
Pokémon Rojo y Verde (Japón)|Pikachu|Game Freak|1996
Pokémon Oro y Plata|Chikorita|Game Freak|1999
Pokémon Rubí y Zafiro|Mudkip|Game Freak|2002
Pokémon Diamante y Perla|Piplup|Game Freak|2006
Pokémon Negro y Blanco|Snivy|Game Freak|2010
Pokémon X e Y|Froakie|Game Freak|2013
Pokémon Sol y Luna|Rowlet|Game Freak|2016
Pokémon Espada y Escudo|Scorbunny|Game Freak|2019
Pokémon Escarlata y Púrpura|Sprigatito|Game Freak|2022
Sonic the Hedgehog (Mega Drive)|Dr. Robotnik|Sonic Team|1991
Sonic Adventure|Big the Cat|Sonic Team|1998
Sonic Adventure 2|Shadow|Sonic Team|2001
Sonic Frontiers|Sage|Sonic Team|2022
Persona 3|Aigis|Atlus|2006
Persona 4|Chie Satonaka|Atlus|2008
Persona 5|Morgana|Atlus|2016
Final Fantasy VI|Terra Branford|Square|1994
Final Fantasy VII|Cloud Strife|Square|1997
Final Fantasy VIII|Squall Leonhart|Square|1999
Final Fantasy IX|Vivi|Square|2000
Final Fantasy X|Tidus|Square|2001
Chrono Trigger|Crono|Square|1995
Kingdom Hearts|Sora|Square|2002
Resident Evil (PlayStation)|Jill Valentine|Capcom|1996
Resident Evil 2 (PlayStation)|Claire Redfield|Capcom|1998
Resident Evil 4 (GameCube)|Leon S. Kennedy|Capcom|2005
Resident Evil Village|Lady Dimitrescu|Capcom|2021
Devil May Cry|Dante|Capcom|2001
Street Fighter II: The World Warrior|Chun-Li|Capcom|1991
Mega Man X|Zero|Capcom|1993
Ace Attorney: Phoenix Wright (GBA japonés)|Miles Edgeworth|Capcom|2001
Metal Gear Solid|Solid Snake|Konami|1998
Metal Gear Solid 3: Snake Eater|The Boss|Konami|2004
Silent Hill 2 (PS2)|James Sunderland|Konami|2001
Castlevania: Symphony of the Night|Alucard|Konami|1997
Dark Souls|Solaire de Astora|FromSoftware|2011
Bloodborne|Gehrman|FromSoftware|2015
Sekiro: Shadows Die Twice|Lobo|FromSoftware|2019
Elden Ring|Malenia|FromSoftware|2022
Crash Bandicoot (PlayStation)|Neo Cortex|Naughty Dog|1996
Jak and Daxter: The Precursor Legacy|Samos|Naughty Dog|2001
Uncharted: Drake’s Fortune|Nathan Drake|Naughty Dog|2007
The Last of Us|Ellie|Naughty Dog|2013
The Last of Us Part II|Abby Anderson|Naughty Dog|2020
God of War (PS2)|Kratos|Santa Monica Studio|2005
God of War Ragnarök|Atreus|Santa Monica Studio|2022
Horizon Zero Dawn|Aloy|Guerrilla Games|2017
Ghost of Tsushima|Jin Sakai|Sucker Punch|2020
Marvel’s Spider-Man (PS4)|Peter Parker|Insomniac Games|2018
Ratchet & Clank: Rift Apart|Rivet|Insomniac Games|2021
Spyro the Dragon|Sparx|Insomniac Games|1998
Halo: Combat Evolved|Jefe Maestro|Bungie|2001
Halo 2|Cortana|Bungie|2004
Gears of War|Marcus Fenix|Epic Games|2006
Half-Life|Gordon Freeman|Valve|1998
Half-Life 2|Alyx Vance|Valve|2004
Portal|GLaDOS|Valve|2007
Portal 2|Wheatley|Valve|2011
Left 4 Dead 2|Ellis|Valve|2009
Team Fortress 2|Spy|Valve|2007
Grand Theft Auto III|Claude|Rockstar North|2001
Grand Theft Auto: Vice City|Tommy Vercetti|Rockstar North|2002
Grand Theft Auto: San Andreas|Carl Johnson|Rockstar North|2004
Grand Theft Auto IV|Niko Bellic|Rockstar North|2008
Grand Theft Auto V|Trevor Philips|Rockstar North|2013
Red Dead Redemption|John Marston|Rockstar San Diego|2010
The Witcher 3: Wild Hunt|Geralt de Rivia|CD Projekt Red|2015
Cyberpunk 2077|Johnny Silverhand|CD Projekt Red|2020
Mass Effect|Comandante Shepard|BioWare|2007
Dragon Age: Origins|Morrigan|BioWare|2009
Baldur’s Gate 3 (versión completa)|Astarion|Larian Studios|2023
The Elder Scrolls V: Skyrim|Alduin|Bethesda Game Studios|2011
Fallout 3|Moira Brown|Bethesda Game Studios|2008
Fallout: New Vegas|Benny|Obsidian Entertainment|2010
Assassin’s Creed II|Ezio Auditore|Ubisoft Montreal|2009
Far Cry 3|Vaas Montenegro|Ubisoft Montreal|2012
Watch Dogs|Aiden Pearce|Ubisoft Montreal|2014
Batman: Arkham Asylum|Joker|Rocksteady Studios|2009
BioShock Infinite|Elizabeth|Irrational Games|2013
Tomb Raider (primer juego de la saga)|Lara Croft|Core Design|1996
Hollow Knight|Hornet|Team Cherry|2017
Hades (versión 1.0)|Zagreo|Supergiant Games|2020
Cuphead|Mugman|Studio MDHR|2017
Undertale|Sans|Toby Fox|2015
Stardew Valley|Abigail|ConcernedApe|2016
League of Legends|Ashe|Riot Games|2009
Valorant|Jett|Riot Games|2020
Overwatch|Tracer|Blizzard Entertainment|2016
Warcraft III: Reign of Chaos|Arthas|Blizzard Entertainment|2002
StarCraft|Sarah Kerrigan|Blizzard Entertainment|1998
Diablo II|Deckard Cain|Blizzard Entertainment|2000`)
 group("Música",[[1, "¿Qué artista o grupo publicó el álbum «#» en #2?"], [2, "¿En qué año salió el álbum «#» de #1?"]],`Pet Sounds|The Beach Boys|1966
Blue|Joni Mitchell|1971
Songs in the Key of Life|Stevie Wonder|1976
Abbey Road|The Beatles|1969
Nevermind|Nirvana|1991
Rumours|Fleetwood Mac|1977
Purple Rain|Prince|1984
Blood on the Tracks|Bob Dylan|1975
Revolver|The Beatles|1966
Thriller|Michael Jackson|1982
I Never Loved a Man the Way I Love You|Aretha Franklin|1967
Exile on Main St.|Rolling Stones|1972
London Calling|The Clash|1979
My Beautiful Dark Twisted Fantasy|Kanye West|2010
Highway 61 Revisited|Bob Dylan|1965
To Pimp a Butterfly|Kendrick Lamar|2015
Kid A|Radiohead|2000
Born to Run|Bruce Springsteen|1975
Sgt. Pepper's Lonely Hearts Club Band|The Beatles|1967
Tapestry|Carole King|1971
Lemonade|Beyoncé|2016
Back to Black|Amy Winehouse|2006
Innervisions|Stevie Wonder|1973
Rubber Soul|The Beatles|1965
Off the Wall|Michael Jackson|1979
The Chronic|Dr. Dre|1992
Blonde on Blonde|Bob Dylan|1966
The Rise and Fall of Ziggy Stardust and the Spiders From Mars|David Bowie|1972
Let It Bleed|Rolling Stones|1969
OK Computer|Radiohead|1997
Sign O' The Times|Prince|1987
Graceland|Paul Simon|1986
The Blueprint|Jay-Z|2001
Station to Station|David Bowie|1976
The Dark Side of the Moon|Pink Floyd|1973
Talking Book|Stevie Wonder|1972
Appetite for Destruction|Guns N' Roses|1987
Reasonable Doubt|Jay-Z|1996
The College Dropout|Kanye West|2004
Lady Soul|Aretha Franklin|1968
Who's Next|The Who|1971
Back in Black|AC/DC|1980
Plastic Ono Band|John Lennon|1970
Hunky Dory|David Bowie|1971
Darkness on the Edge of Town|Bruce Springsteen|1978
Take Care|Drake|2011
Master of Puppets|Metallica|1986
Red|Taylor Swift|2012
Sticky Fingers|Rolling Stones|1971
Court and Spark|Joni Mitchell|1974
Control|Janet Jackson|1986
Goodbye Yellow Brick Road|Elton John|1973
The Queen Is Dead|The Smiths|1986
Is This It|The Strokes|2001
good kid, m.A.A.d city|Kendrick Lamar|2012
Disintegration|The Cure|1989
Late Registration|Kanye West|2005
Hotel California|Eagles|1976
Achtung Baby|U2|1991
Modern Sounds in Country and Western Music|Ray Charles|1962
A Night at the Opera|Queen|1975
The Wall|Pink Floyd|1979
1999|Prince|1982
Hejira|Joni Mitchell|1976
The Joshua Tree|U2|1987
Born in the U.S.A.|Bruce Springsteen|1984
Physical Graffiti|Led Zeppelin|1975
Nebraska|Bruce Springsteen|1982
The Black Album|Jay-Z|2003
In Utero|Nirvana|1993
DAMN|Kendrick Lamar|2017
Bringing It All Back Home|Bob Dylan|1965`)
 group('Música',['¿En qué país o territorio nació #?',[1,'¿Qué artista grabó el álbum «#2»?',0,2], '¿Cuál es el año de nacimiento de #?'],`
Shakira|Colombia|Pies descalzos|1977
Juanes|Colombia|Un día normal|1972
Carlos Vives|Colombia|Clásicos de la provincia|1961
Karol G|Colombia|Mañana será bonito|1991
J Balvin|Colombia|Colores|1985
Maluma|Colombia|F.A.M.E.|1994
Feid|Colombia|Feliz cumpleaños Ferxxo|1992
Camilo Echeverry|Colombia|Por primera vez|1994
Fonseca|Colombia|Corazón|1979
Sebastián Yatra|Colombia|Dharma|1994
Luis Miguel|Puerto Rico|Romance|1970
Juan Gabriel|México|Recuerdos II|1950
José José|México|Secretos|1948
Vicente Fernández|México|Para siempre|1940
Alejandro Fernández|México|Me estoy enamorando|1971
Natalia Lafourcade|México|Hasta la raíz|1984
Julieta Venegas|Estados Unidos|Limón y sal|1970
Thalía|México|Amor a la mexicana|1971
Paulina Rubio|México|La chica dorada|1971
Marco Antonio Solís|México|Trozos de mi alma|1959
Charly García|Argentina|Clics modernos|1951
Gustavo Cerati|Argentina|Bocanada|1959
Fito Páez|Argentina|El amor después del amor|1963
Andrés Calamaro|Argentina|Honestidad brutal|1961
Mercedes Sosa|Argentina|Cantora, un viaje íntimo|1935
Diego Torres|Argentina|Un mundo diferente|1971
Nathy Peluso|Argentina|Calambre|1995
Trueno|Argentina|Bien o mal|2002
Duki|Argentina|Desde el fin del mundo|1996
Nicki Nicole|Argentina|Alma|2000
Mon Laferte|Chile|La trenza|1983
Violeta Parra|Chile|Las últimas composiciones|1917
Víctor Jara|Chile|Pongo en tus manos abiertas|1932
Jorge Drexler|Uruguay|Salvavidas de hielo|1964
Juan Luis Guerra|República Dominicana|Bachata rosa|1957
Romeo Santos|Estados Unidos|Fórmula, vol. 1|1981
Marc Anthony|Estados Unidos|3.0|1968
Celia Cruz|Cuba|Regalo del alma|1925
Gloria Estefan|Cuba|Mi tierra|1957
Rubén Blades|Panamá|Buscando América|1948
Ricardo Arjona|Guatemala|Historias|1964
Gian Marco Zignago|Perú|Resucitar|1970
Susana Baca|Perú|Espíritu vivo|1944
Chabuca Granda|Perú||1920
Pedro Suárez-Vértiz|Perú|Póntelo en la lengua|1969
Daniela Darcourt|Perú||1996
Eva Ayllón|Perú||1956
Bad Bunny|Puerto Rico|Un verano sin ti|1994
Daddy Yankee|Puerto Rico|Barrio fino|1977
Ricky Martin|Puerto Rico|Vuelve|1971
Luis Fonsi|Puerto Rico|Vida|1978
Rosalía|España|El mal querer|1992
Alejandro Sanz|España|Más|1968
Enrique Iglesias|España|Escape|1975
Joaquín Sabina|España|19 días y 500 noches|1949
Pablo Alborán|España|Terral|1989
David Bisbal|España|Corazón latino|1979
Laura Pausini|Italia|Las cosas que vives|1974
Eros Ramazzotti|Italia||1963
Andrea Bocelli|Italia||1958
Adele|Reino Unido|25|1988
Ed Sheeran|Reino Unido||1991
Dua Lipa|Reino Unido|Future Nostalgia|1995
Harry Styles|Reino Unido|Fine Line|1994
Elton John|Reino Unido||1947
Paul McCartney|Reino Unido||1942
John Lennon|Reino Unido||1940
David Bowie|Reino Unido||1947
Amy Winehouse|Reino Unido||1983
Mick Jagger|Reino Unido||1943
Rihanna|Barbados|Anti|1988
Beyoncé|Estados Unidos||1981
Taylor Swift|Estados Unidos||1989
Katy Perry|Estados Unidos|Teenage Dream|1984
Ariana Grande|Estados Unidos|Sweetener|1993
Lady Gaga|Estados Unidos|The Fame|1986
Selena Gomez|Estados Unidos|Rare|1992
Miley Cyrus|Estados Unidos|Bangerz|1992
Bruno Mars|Estados Unidos|24K Magic|1985
Elvis Presley|Estados Unidos||1935
Madonna|Estados Unidos||1958
Whitney Houston|Estados Unidos||1963
Michael Jackson|Estados Unidos||1958
Prince|Estados Unidos||1958
Bob Dylan|Estados Unidos||1941
Eminem|Estados Unidos|Recovery|1972
Billie Eilish|Estados Unidos|Happier Than Ever|2001
Olivia Rodrigo|Estados Unidos|Sour|2003
Justin Bieber|Canadá|Purpose|1994
The Weeknd|Canadá|After Hours|1990
Céline Dion|Canadá||1968
Drake|Canadá||1986
Avril Lavigne|Canadá|Let Go|1984
Shawn Mendes|Canadá|Illuminate|1998
Bob Marley|Jamaica||1945
Kylie Minogue|Australia|Fever|1968
Sia|Australia|This Is Acting|1975
Lorde|Nueva Zelanda|Melodrama|1996
Anitta|Brasil|Versions of Me|1993
Caetano Veloso|Brasil||1942
Gilberto Gil|Brasil||1942
João Gilberto|Brasil||1931
Björk|Islandia|Homogenic|1965
Stromae|Bélgica|Racine carrée|1985`)
 group('Historia',['¿En qué continente ocurrió #?','¿Qué figura histórica de inicial #inicial se relaciona con #?','¿En qué año tuvo lugar #?'],`
la coronación imperial de Carlomagno|Europa||800
la batalla de Hastings|Europa|Guillermo el Conquistador|1066
la toma de Jerusalén por los cruzados en la primera cruzada|Asia|Godofredo de Bouillón|1099
la reconquista musulmana de Jerusalén tras la batalla de Hattin|Asia|Saladino|1187
la proclamación del fundador del Imperio mongol como gran kan|Asia|Gengis Kan|1206
la concesión de la Carta Magna en Runnymede|Europa|Juan sin Tierra|1215
la fundación tradicional de México-Tenochtitlan|América||1325
la batalla de Azincourt|Europa|Enrique V de Inglaterra|1415
el levantamiento del sitio de Orleans durante la guerra de los Cien Años|Europa|Juana de Arco|1429
la caída de Constantinopla en manos otomanas|Europa|Mehmed II|1453
la toma de Granada por los Reyes Católicos|Europa|Isabel de Castilla|1492
la llegada de la primera expedición colombina a Guanahaní|América|Cristóbal Colón|1492
la firma del Tratado de Tordesillas|Europa||1494
la llegada de la expedición portuguesa a Calicut por el cabo de Buena Esperanza|Asia|Vasco da Gama|1498
la llegada de la flota portuguesa a la costa de Brasil|América|Pedro Álvares Cabral|1500
la llegada europea al mar del Sur tras cruzar el istmo de Panamá|América|Vasco Núñez de Balboa|1513
la difusión de las 95 tesis de Wittenberg|Europa|Martín Lutero|1517
la batalla de Mactán|Asia|Fernando de Magallanes|1521
la caída de Tenochtitlan ante las fuerzas hispano-indígenas|América|Hernán Cortés|1521
la llegada de la nave Victoria a Sanlúcar al completar la primera circunnavegación|Europa|Juan Sebastián Elcano|1522
la captura del inca en Cajamarca por los españoles|América|Atahualpa|1532
la fundación española de Lima|América|Francisco Pizarro|1535
la fundación española de Santiago de Chile|América|Pedro de Valdivia|1541
el inicio del Concilio de Trento|Europa|Pablo III|1545
la coronación de la última monarca Tudor|Europa|Isabel I de Inglaterra|1559
la ejecución del último inca de Vilcabamba|América|Túpac Amaru I|1572
la derrota de la Armada Invencible enviada contra Inglaterra|Europa|Felipe II de España|1588
la promulgación del Edicto de Nantes|Europa|Enrique IV de Francia|1598
el establecimiento del shogunato de Edo|Asia|Tokugawa Ieyasu|1603
el juicio de la Inquisición romana al defensor del heliocentrismo que abjuró en Roma|Europa|Galileo Galilei|1633
la firma de la Paz de Westfalia|Europa||1648
la ejecución del rey inglés tras las guerras civiles inglesas|Europa|Carlos I de Inglaterra|1649
la fundación de San Petersburgo|Europa|Pedro el Grande|1703
el acceso al trono de España del primer Borbón|Europa|Felipe V|1700
el inicio del movimiento rebelde de Tinta contra el poder virreinal|América|Túpac Amaru II|1780
la declaración de independencia de las Trece Colonias|América|Thomas Jefferson|1776
el motín del té de Boston|América|Samuel Adams|1773
la toma de la Bastilla|Europa|Luis XVI|1789
el juramento del primer presidente de Estados Unidos en Nueva York|América|George Washington|1789
el comienzo de la rebelión de esclavos de Saint-Domingue que llevó a la independencia haitiana|América|Toussaint Louverture|1791
la ejecución en París de la última reina consorte del Antiguo Régimen francés|Europa|María Antonieta|1793
la proclamación de la independencia de Haití|América|Jean-Jacques Dessalines|1804
la coronación del primer emperador de los franceses en Notre Dame|Europa|Napoleón Bonaparte|1804
el grito de Dolores|América|Miguel Hidalgo|1810
la Revolución de Mayo en Buenos Aires|América|Cornelio Saavedra|1810
la declaración de independencia venezolana de julio en Caracas|América|Francisco de Miranda|1811
la batalla de Waterloo|Europa|Duque de Wellington|1815
la declaración de independencia en el Congreso de Tucumán|América|Francisco Narciso de Laprida|1816
la batalla de Chacabuco|América|Bernardo O’Higgins|1817
la batalla de Maipú|América|José de San Martín|1818
la batalla de Boyacá|América|Simón Bolívar|1819
la entrada del Ejército Trigarante en Ciudad de México|América|Agustín de Iturbide|1821
la proclamación de la independencia del Perú en Lima|América|José de San Martín|1821
la declaración de independencia brasileña a orillas del Ipiranga|América|Pedro I de Brasil|1822
la batalla de Pichincha|América|Antonio José de Sucre|1822
la entrevista de Guayaquil entre los libertadores|América||1822
la batalla de Junín durante la independencia peruana|América|Simón Bolívar|1824
la batalla de Ayacucho|América|Antonio José de Sucre|1824
la declaración de independencia de Bolivia|América||1825
la abolición de la esclavitud decretada en Huancayo|América|Ramón Castilla|1854
la batalla de Gettysburg|América|Robert E. Lee|1863
la rendición confederada de Appomattox|América|Ulysses S. Grant|1865
el asesinato del presidente de Estados Unidos en el teatro Ford|América|Abraham Lincoln|1865
la restauración Meiji|Asia|Mutsuhito|1868
la proclamación del Imperio alemán en Versalles|Europa|Otto von Bismarck|1871
el combate naval de Angamos|América|Miguel Grau|1879
la batalla de Arica de la guerra del Pacífico|América|Francisco Bolognesi|1880
la firma del Tratado de Ancón|América|Miguel Iglesias|1883
la inauguración de la torre Eiffel|Europa|Gustave Eiffel|1889
la proclamación de la república en Brasil|América|Deodoro da Fonseca|1889
la apertura de los primeros Juegos Olímpicos modernos en Atenas|Europa|Pierre de Coubertin|1896
la batalla de Adua en la primera guerra ítalo-etíope|África|Menelik II|1896
el primer vuelo motorizado de los hermanos Wright en Carolina del Norte|América|Orville Wright|1903
la fundación de la Mancomunidad de Australia|Oceanía|Edmund Barton|1901
el inicio de la Revolución mexicana con el llamado del Plan de San Luis|América|Francisco I. Madero|1910
la llegada de la primera expedición al Polo Sur|Antártida|Roald Amundsen|1911
la inauguración del canal de Panamá|América||1914
el atentado de Sarajevo que desencadenó la Primera Guerra Mundial|Europa|Francisco Fernando de Austria|1914
la Revolución de Octubre en Petrogrado|Europa|Lenin|1917
la firma del armisticio de Compiègne que puso fin a los combates de la Primera Guerra Mundial|Europa||1918
la firma del Tratado de Versalles tras la Primera Guerra Mundial|Europa|Woodrow Wilson|1919
el descubrimiento de la tumba de Tutankamón en el Valle de los Reyes|África|Howard Carter|1922
la marcha sobre Roma de los fascistas italianos|Europa|Benito Mussolini|1922
la proclamación de la República de Turquía en Ankara|Asia|Mustafá Kemal Atatürk|1923
la marcha de la sal hasta Dandi|Asia|Mahatma Gandhi|1930
la proclamación de la Segunda República española|Europa|Niceto Alcalá-Zamora|1931
el inicio de la invasión alemana de Polonia en la Segunda Guerra Mundial|Europa|Adolf Hitler|1939
el desembarco aliado de Normandía|Europa|Dwight Eisenhower|1944
la conferencia de Yalta|Europa|Winston Churchill|1945
la firma de la Carta de las Naciones Unidas en San Francisco|América||1945
la rendición de Japón a bordo del USS Missouri en la bahía de Tokio|Asia|Douglas MacArthur|1945
la independencia de India y el inicio de su primer gobierno independiente|Asia|Jawaharlal Nehru|1947
la proclamación de la República Popular China|Asia|Mao Zedong|1949
la victoria del Viet Minh en Dien Bien Phu|Asia|Vo Nguyen Giap|1954
el boicot de autobuses de Montgomery iniciado tras una detención|América|Rosa Parks|1955
la independencia de Ghana del Reino Unido|África|Kwame Nkrumah|1957
el triunfo de la Revolución cubana y la huida de Batista|América|Fidel Castro|1959
la fundación de Brasilia como capital federal|América|Juscelino Kubitschek|1960
la construcción inicial del muro de Berlín|Europa|Walter Ulbricht|1961
la marcha sobre Washington por el trabajo y la libertad|América|Martin Luther King Jr.|1963
el asesinato del presidente estadounidense en Dallas|América|John F. Kennedy|1963
la Primavera de Praga|Europa|Alexander Dubček|1968
el golpe de Estado contra el gobierno de Salvador Allende|América|Augusto Pinochet|1973
la Revolución de los Claveles|Europa|Otelo Saraiva de Carvalho|1974
la revolución iraní que derrocó al sah|Asia|Ruhollah Jomeini|1979
la firma del acuerdo para devolver Hong Kong a China|Asia|Margaret Thatcher|1984
la caída del muro de Berlín|Europa||1989
la reunificación alemana formal|Europa|Helmut Kohl|1990
la liberación del futuro primer presidente negro de Sudáfrica tras 27 años preso|África|Nelson Mandela|1990
la disolución formal de la Unión Soviética en Moscú|Europa|Mijaíl Gorbachov|1991
la firma del Tratado de Maastricht|Europa||1992
el traspaso de Hong Kong a China|Asia||1997
la devolución del canal de Panamá a la administración panameña|América|Mireya Moscoso|1999
la elección del primer presidente afroamericano de Estados Unidos|América|Barack Obama|2008
el inicio del pontificado del primer papa latinoamericano en Roma|Europa|Francisco|2013`)
 group('Cultura general',['¿En qué idioma se escribió originalmente «#»?','¿Quién escribió «#»?','¿En qué año se publicó por primera vez «#»?'],`
Don Quijote de la Mancha (primera parte)|Español|Miguel de Cervantes|1605
Cien años de soledad|Español|Gabriel García Márquez|1967
El amor en los tiempos del cólera|Español|Gabriel García Márquez|1985
La ciudad y los perros|Español|Mario Vargas Llosa|1963
La casa verde|Español|Mario Vargas Llosa|1966
Rayuela|Español|Julio Cortázar|1963
Ficciones|Español|Jorge Luis Borges|1944
El Aleph (libro de relatos)|Español|Jorge Luis Borges|1949
La casa de los espíritus|Español|Isabel Allende|1982
Pedro Páramo|Español|Juan Rulfo|1955
Como agua para chocolate|Español|Laura Esquivel|1989
La sombra del viento|Español|Carlos Ruiz Zafón|2001
El túnel|Español|Ernesto Sabato|1948
La tregua (novela uruguaya)|Español|Mario Benedetti|1960
Veinte poemas de amor y una canción desesperada|Español|Pablo Neruda|1924
Trilce|Español|César Vallejo|1922
Los ríos profundos|Español|José María Arguedas|1958
El mundo es ancho y ajeno|Español|Ciro Alegría|1941
Aves sin nido|Español|Clorinda Matto de Turner|1889
Doña Bárbara|Español|Rómulo Gallegos|1929
Orgullo y prejuicio|Inglés|Jane Austen|1813
Frankenstein|Inglés|Mary Shelley|1818
Jane Eyre|Inglés|Charlotte Brontë|1847
Cumbres borrascosas|Inglés|Emily Brontë|1847
Moby Dick|Inglés|Herman Melville|1851
Alicia en el país de las maravillas|Inglés|Lewis Carroll|1865
La isla del tesoro (edición en libro)|Inglés|Robert Louis Stevenson|1883
El retrato de Dorian Gray (versión en revista)|Inglés|Oscar Wilde|1890
Drácula|Inglés|Bram Stoker|1897
El maravilloso mago de Oz|Inglés|L. Frank Baum|1900
El gran Gatsby|Inglés|F. Scott Fitzgerald|1925
Un mundo feliz|Inglés|Aldous Huxley|1932
El hobbit|Inglés|J. R. R. Tolkien|1937
Rebelión en la granja|Inglés|George Orwell|1945
1984|Inglés|George Orwell|1949
El guardián entre el centeno|Inglés|J. D. Salinger|1951
El viejo y el mar|Inglés|Ernest Hemingway|1952
Fahrenheit 451|Inglés|Ray Bradbury|1953
El señor de las moscas|Inglés|William Golding|1954
Matar a un ruiseñor|Inglés|Harper Lee|1960
Dune (primera edición en libro)|Inglés|Frank Herbert|1965
Carrie|Inglés|Stephen King|1974
El cuento de la criada|Inglés|Margaret Atwood|1985
Harry Potter y la piedra filosofal|Inglés|J. K. Rowling|1997
Los juegos del hambre|Inglés|Suzanne Collins|2008
Los miserables|Francés|Victor Hugo|1862
Los tres mosqueteros|Francés|Alexandre Dumas|1844
Madame Bovary (edición en libro)|Francés|Gustave Flaubert|1857
Viaje al centro de la Tierra|Francés|Julio Verne|1864
El principito|Francés|Antoine de Saint-Exupéry|1943
El extranjero|Francés|Albert Camus|1942
El segundo sexo|Francés|Simone de Beauvoir|1949
Crimen y castigo|Ruso|Fiódor Dostoyevski|1866
Anna Karénina|Ruso|León Tolstói|
La metamorfosis de Gregor Samsa|Alemán|Franz Kafka|1915
Siddhartha|Alemán|Hermann Hesse|1922
La montaña mágica|Alemán|Thomas Mann|1924
El nombre de la rosa|Italiano|Umberto Eco|1980
Si esto es un hombre|Italiano|Primo Levi|1947
Ensayo sobre la ceguera|Portugués|José Saramago|1995
El alquimista (novela sobre el pastor Santiago)|Portugués|Paulo Coelho|1988
Tokio blues|Japonés|Haruki Murakami|1987
El arte de la guerra|Chino|Sun Tzu|
La Odisea|Griego|Homero|
La Eneida|Latín|Virgilio|
La divina comedia|Italiano|Dante Alighieri|`)
 facts('Cultura general',0,'¿Qué oficio o profesión se dedica principalmente a #?',`elaborar pan|Panadero
trabajar la madera y fabricar muebles|Carpintero
reparar tuberías de agua|Fontanero
instalar circuitos eléctricos|Electricista
tratar la salud de los dientes|Dentista
atender a animales enfermos|Veterinario
cultivar la tierra|Agricultor
apagar incendios|Bombero
preparar y dispensar medicamentos|Farmacéutico
diseñar edificios|Arquitecto
estudiar los astros|Astrónomo
estudiar fósiles|Paleontólogo
investigar restos materiales de civilizaciones|Arqueólogo
elaborar mapas|Cartógrafo
traducir conversaciones en tiempo real|Intérprete
dirigir una orquesta|Director de orquesta
reparar calzado|Zapatero
confeccionar trajes a medida|Sastre
pilotear aviones|Piloto
mediar en un partido aplicando el reglamento|Árbitro
trabajar metales preciosos y joyas|Orfebre
atender y organizar una biblioteca|Bibliotecario
estudiar los fenómenos atmosféricos|Meteorólogo
cultivar y cuidar colmenas de abejas|Apicultor
elaborar objetos de barro al torno|Alfarero
reparar relojes|Relojero
tratar enfermedades de la piel|Dermatólogo
tratar enfermedades del corazón|Cardiólogo
atender la salud infantil|Pediatra
estudiar a las aves|Ornitólogo
estudiar las plantas|Botánico
estudiar los insectos|Entomólogo
guiar a los visitantes de un destino turístico|Guía turístico
preparar cafés en una cafetería especializada|Barista
aconsejar sobre vinos en un restaurante|Sumiller
representar a un acusado ante el juez|Abogado
escribir guiones de cine|Guionista
crear pasos y secuencias de danza|Coreógrafo
componer obras musicales|Compositor
reparar motores de automóviles|Mecánico
interpretar personajes sobre un escenario|Actor
extraer minerales en una mina|Minero`)
 group("Cultura general",[[2, "¿En qué año recibió # el Nobel de Literatura?"]],`Harry Martinson|1974
Eugenio Montale|1975
Saul Bellow|1976
Vicente Aleixandre|1977
Isaac Bashevis Singer|1978
Odysseus Elytis|1979
Czesław Miłosz|1980
Elias Canetti|1981
Gabriel García Márquez|1982
William Golding|1983
Jaroslav Seifert|1984
Claude Simon|1985
Wole Soyinka|1986
Joseph Brodsky|1987
Naguib Mahfouz|1988
Camilo José Cela|1989
Octavio Paz|1990
Nadine Gordimer|1991
Derek Walcott|1992
Toni Morrison|1993
Kenzaburo Oe|1994
Seamus Heaney|1995
Wisława Szymborska|1996
Dario Fo|1997
José Saramago|1998
Günter Grass|1999
Gao Xingjian|2000
V. S. Naipaul|2001
Imre Kertész|2002
J. M. Coetzee|2003
Elfriede Jelinek|2004
Harold Pinter|2005
Orhan Pamuk|2006
Doris Lessing|2007
Jean-Marie Gustave Le Clézio|2008
Herta Müller|2009
Mario Vargas Llosa|2010
Tomas Tranströmer|2011
Mo Yan|2012
Alice Munro|2013
Patrick Modiano|2014
Svetlana Alexievich|2015
Bob Dylan|2016
Kazuo Ishiguro|2017
Olga Tokarczuk|2018
Peter Handke|2019
Louise Glück|2020
Abdulrazak Gurnah|2021
Annie Ernaux|2022
Jon Fosse|2023`)
 facts('Ciencia',0,'¿Qué parte del cuerpo humano #?',`bombea la sangre|Corazón
filtra la sangre y forma la orina|Riñón
produce la bilis|Hígado
almacena la bilis|Vesícula biliar
produce insulina|Páncreas
almacena la orina antes de expulsarla|Vejiga
conecta la garganta con el estómago|Esófago
contiene los alvéolos respiratorios|Pulmón
se contrae bajo los pulmones al inspirar|Diafragma
tiene papilas gustativas en su superficie|Lengua
detecta la luz dentro del ojo|Retina
regula el diámetro de la pupila|Iris
vibra al recibir las ondas sonoras en el oído medio|Tímpano
protege el cerebro con una caja ósea|Cráneo
es el hueso del muslo|Fémur
es el hueso situado delante de la rodilla|Rótula
es el hueso largo del brazo entre hombro y codo|Húmero
forma el puente óseo entre el esternón y el hombro|Clavícula
es el hueso móvil de la parte inferior de la boca|Mandíbula
cubre el cuerpo y contiene glándulas sudoríparas|Piel
es la sede principal del pensamiento consciente|Cerebro
coordina el equilibrio y la precisión del movimiento|Cerebelo
transporta el oxígeno mediante glóbulos rojos|Sangre
produce ácido clorhídrico para la digestión|Estómago
absorbe la mayor parte de los nutrientes de los alimentos|Intestino delgado
contiene las cuerdas vocales|Laringe
se divide en los dos bronquios principales|Tráquea
es la arteria más grande que sale del corazón|Aorta
es el conducto que lleva orina de un riñón a la vejiga|Uréter
secreta lágrimas para lubricar los ojos|Glándula lagrimal`)
 facts('Ciencia',0,'¿Cómo se llama el fenómeno por el que #?',`el agua líquida se convierte en hielo|Congelación
el hielo se vuelve líquido|Fusión
el vapor se transforma en gotas|Condensación
el agua se transforma lentamente en vapor desde la superficie|Evaporación
un sólido pasa directamente al estado gaseoso|Sublimación
la luz rebota en un espejo|Reflexión
un lápiz parece doblarse al entrar en agua|Refracción
las plantas verdes usan la luz para fabricar azúcares|Fotosíntesis
una semilla empieza a desarrollarse|Germinación
el polen llega al estigma de una flor|Polinización
el agua y el viento desgastan el relieve|Erosión
la Tierra gira sobre su propio eje|Rotación
la Tierra recorre su órbita alrededor del Sol|Traslación
la Luna tapa al Sol desde la Tierra|Eclipse solar
la Tierra proyecta su sombra sobre la Luna|Eclipse lunar
un sonido reflejado se escucha de nuevo|Eco
el hierro forma herrumbre|Oxidación
un metal aumenta su longitud al calentarse|Dilatación térmica
el agua sube por un tubo muy fino por tensión superficial|Capilaridad
ciertos animales pasan el invierno reduciendo su metabolismo|Hibernación
una oruga se convierte en mariposa|Metamorfosis
un objeto flota por la fuerza ascendente del agua|Empuje hidrostático
la levadura convierte azúcar en alcohol y gas|Fermentación alcohólica
un imán atrae un clavo de hierro|Magnetismo
dos masas se atraen por tener masa|Gravitación
las especies cambian a lo largo de generaciones|Evolución
las gotas de lluvia separan la luz blanca en colores|Dispersión de la luz
la superficie de un líquido funciona como una película elástica|Tensión superficial`)
 facts('Ciencia',0,'¿Qué instrumento sirve para medir #?',`la temperatura|Termómetro
la presión atmosférica|Barómetro
la velocidad del viento|Anemómetro
la humedad del aire|Higrómetro
la cantidad de lluvia caída|Pluviómetro
la masa comparando pesos|Balanza
el tiempo en una carrera|Cronómetro
la velocidad de un automóvil|Velocímetro
la distancia recorrida por un vehículo|Odómetro
la altura de un avión sobre una referencia|Altímetro
el voltaje|Voltímetro
la intensidad de corriente eléctrica|Amperímetro
la fuerza en newtons|Dinamómetro
la presión de un neumático|Manómetro
el ángulo entre dos líneas dibujadas|Transportador
el volumen de un líquido en un cilindro graduado|Probeta
el nivel sonoro en decibelios|Sonómetro
la concentración de azúcar por refracción|Refractómetro
la acidez mediante un electrodo|Medidor de pH
las revoluciones por minuto de un motor|Tacómetro`)
 facts('Ciencia',1,'¿Qué unidad del Sistema Internacional corresponde a #?',`fuerza|Newton
energía|Julio
potencia|Vatio
presión|Pascal
frecuencia|Hercio
carga eléctrica|Culombio
diferencia de potencial eléctrico|Voltio
resistencia eléctrica|Ohmio
capacidad eléctrica|Faradio
flujo magnético|Weber
inductancia|Henrio
conductancia eléctrica|Siemens
flujo luminoso|Lumen
iluminancia|Lux
actividad radiactiva|Becquerel
dosis absorbida de radiación|Gray
dosis equivalente de radiación|Sievert
intensidad luminosa|Candela
temperatura termodinámica|Kelvin
cantidad de sustancia|Mol`)
 facts('Ciencia',1,'¿Qué rama científica estudia específicamente #?',`los hongos|Micología
los reptiles y anfibios|Herpetología
la conducta animal|Etología
las aguas continentales|Limnología
la distribución de los seres vivos en el planeta|Biogeografía
los suelos en relación con la vida vegetal|Edafología
las células|Citología
los tejidos biológicos|Histología
el desarrollo de los embriones|Embriología
los terremotos|Sismología
los glaciares|Glaciología
los moluscos|Malacología
los peces|Ictiología
los parásitos|Parasitología
la herencia biológica|Genética
las hormonas y las glándulas que las producen|Endocrinología
el sistema inmunitario|Inmunología
los efectos de los tóxicos|Toxicología
los fósiles vegetales|Paleobotánica
las algas|Ficología`)
 facts('Ciencia',2,'¿Qué estructura celular #?',`modifica y clasifica proteínas en cisternas apiladas|Aparato de Golgi
sintetiza polipéptidos a partir del ARN mensajero|Ribosoma
contiene el ADN nuclear de una célula eucariota|Núcleo
presenta crestas internas donde ocurre la fosforilación oxidativa|Mitocondria
contiene tilacoides en las células vegetales|Cloroplasto
se especializa en la digestión intracelular con hidrolasas ácidas|Lisosoma
contiene catalasa para degradar peróxido de hidrógeno|Peroxisoma
organiza los microtúbulos en células animales mediante un par de centriolos|Centrosoma
se especializa en la producción de ARN ribosómico dentro del núcleo|Nucléolo
almacena savia y mantiene la turgencia vegetal|Vacuola central`)
 facts('Internet',0,'¿Qué servicio o aplicación se conoce por #?',`sus videos largos y su botón de suscripción a canales|YouTube
los mensajes que desaparecen llamados snaps|Snapchat
los servidores de chat con canales de voz y texto para comunidades|Discord
sus tableros de ideas guardadas como pines|Pinterest
su enciclopedia colaborativa en muchos idiomas|Wikipedia
sus comunidades llamadas subreddits|Reddit
sus perfiles laborales y contactos profesionales|LinkedIn
los videos cortos en la sección Para ti de ByteDance|TikTok
las fotos y los reels en la red de la cámara multicolor|Instagram
los grupos y mensajes con el icono verde del teléfono|WhatsApp
los mensajes con un avión de papel y chats secretos|Telegram
las transmisiones en vivo con emotes y bits|Twitch
el correo de Google|Gmail
las videollamadas de Google que sustituyeron a Hangouts en este ámbito|Google Meet
el almacenamiento de archivos de Google|Google Drive
el almacenamiento en la nube de Microsoft integrado en Windows|OneDrive
el almacenamiento en la nube de Apple|iCloud
el mapa de Google que muestra rutas y negocios cercanos|Google Maps
las rutas de tráfico colaborativas con alertas de conductores|Waze
los viajes en auto solicitados por su aplicación de nombre alemán|Uber
los alojamientos ofrecidos por anfitriones particulares|Airbnb
la venta de artesanías y productos hechos a mano|Etsy
la biblioteca de series originales como Stranger Things|Netflix
el catálogo de Pixar en el servicio de Disney|Disney+
el catálogo de música y el resumen anual Wrapped|Spotify
identificar una canción al escuchar unos segundos de audio|Shazam
enseñar idiomas con un búho verde|Duolingo
los repositorios de código y la mascota Octocat|GitHub
los diseños en línea con plantillas y un logotipo turquesa|Canva
las tarjetas de tareas de Atlassian organizadas en tableros|Trello
las conversaciones de trabajo en canales con un logotipo de almohadilla multicolor|Slack
las videollamadas con el icono de cámara blanca sobre azul y nombre de acercamiento|Zoom
las reseñas y puntuaciones de películas de Amazon|IMDb
la compra y descarga de juegos de Valve|Steam
las reuniones de Microsoft integradas con canales de trabajo|Microsoft Teams
la búsqueda de información con el logotipo de una G de cuatro colores|Google
el correo de Microsoft sucesor de Hotmail|Outlook
la plataforma de video incluida con Amazon Prime|Prime Video
las charlas breves llamadas TED Talks|TED
los tuits antes de cambiar su nombre a X|Twitter`)
 facts('Internet',0,'¿Qué acción permite #?',`guardar una copia de un archivo de internet en tu equipo|Descargar
mandar un archivo de tu dispositivo a la nube|Subir
mostrar de nuevo la página actual con los datos más recientes|Recargar
enviar a otro destinatario un correo recibido|Reenviar
incluir un documento dentro de un correo|Adjuntar
conservar una dirección web entre tus favoritos|Añadir a marcadores
poner una dirección en el portapapeles|Copiar enlace
introducir el contenido del portapapeles en un mensaje|Pegar
contestar a todos los destinatarios visibles de un correo|Responder a todos
salir de tu cuenta solo en este navegador|Cerrar sesión local
evitar los avisos sonoros de un chat sin abandonarlo|Silenciar
avisar a la plataforma de una publicación abusiva|Reportar
quitar a una persona de tus contactos seguidos|Dejar de seguir
impedir que determinada cuenta te envíe mensajes directos|Bloquear
hacer que un chat permanezca arriba de la lista|Fijar
ocultar un correo de la bandeja de entrada sin borrarlo|Archivar
cambiar la clave de acceso olvidada|Restablecer contraseña
crear un perfil por primera vez en una web|Registrarse
entrar con una cuenta que ya existe|Iniciar sesión
hacer llegar una publicación a otros usuarios|Compartir
enviar tu imagen durante una videollamada|Activar cámara
mostrar tu escritorio en una reunión virtual|Compartir pantalla
interrumpir un video sin volver al comienzo|Pausar
reproducir otra vez el mismo contenido en bucle|Activar repetición
ver texto sincronizado con los diálogos de un video|Activar subtítulos
ocupar todo el monitor con un reproductor|Activar pantalla completa
hacer más grande el texto de una página con el navegador|Aumentar zoom
volver a la página visitada inmediatamente antes|Retroceder
agregar una nueva pestaña sin perder la actual|Abrir pestaña
ordenar el correo por el momento de recepción|Ordenar por fecha
recuperar un elemento de la papelera|Restaurar
recibir una copia de los datos por si pierdes el original|Crear copia de seguridad
buscar una palabra dentro de la página abierta|Buscar en página`)
 facts('Internet',0,'¿Qué término corresponde a #?',`los mensajes publicitarios no solicitados|Spam
la imagen que representa tu perfil|Avatar
un diario de publicaciones periódicas en la web|Blog
un programa de audio por episodios disponible en línea|Pódcast
el texto o imagen que lleva a otra página al pulsarlo|Enlace
la página principal de un sitio|Inicio
un programa que sirve para abrir páginas web|Navegador
un sitio para conversar mediante temas e hilos|Foro
el icono pequeño que expresa una emoción en un mensaje|Emoji
la lista de páginas que ya visitaste|Historial
el nombre que identifica una cuenta dentro de una plataforma|Nombre de usuario
la ventana adicional que aparece sobre una página|Ventana emergente
los usuarios suscritos a tus publicaciones en una red social|Seguidores
una insignia de cuenta verificada|Marca de verificación
la comunicación con audio e imagen en directo entre personas|Videollamada
el conjunto de reglas de convivencia en la red|Netiqueta
el retraso de la comunicación en una partida en línea|Latencia
el lugar donde aparecen los correos que te envían|Bandeja de entrada
los correos escritos que todavía no enviaste|Borradores
el espacio donde quedan temporalmente los mensajes borrados|Papelera
la copia temporal de recursos web que acelera su carga|Caché
la transmisión de video sin esperar a descargarlo entero|Streaming
un video emitido mientras se graba|Directo
una publicación que se difunde masivamente en poco tiempo|Contenido viral
el aviso que aparece al recibir un mensaje|Notificación
la conversación por mensajes en tiempo real|Chat
un apodo para jugar en línea|Nickname
un programa que responde automáticamente en una conversación|Bot
la red local inalámbrica utilizada en casa|Wi-Fi
el símbolo que separa el usuario del dominio en un correo|Arroba
una lista de videos o canciones para reproducir en orden|Playlist
una crítica escrita por un comprador sobre un producto|Reseña
la retransmisión de la pantalla de un videojuego por internet|Streaming de juegos`)
 facts('Internet',1,'¿Qué extensión se asocia a #?',`documentos portátiles de Adobe|.pdf
imágenes con compresión fotográfica JPEG|.jpg
gráficos vectoriales escalables basados en XML|.svg
imágenes Portable Network Graphics|.png
imágenes animadas Graphics Interchange Format|.gif
imágenes WebP de Google|.webp
archivos de audio MPEG Layer III|.mp3
audio sin pérdida Free Lossless Audio Codec|.flac
contenedores de video Matroska|.mkv
subtítulos SubRip|.srt
hojas de estilo en cascada|.css
páginas escritas en lenguaje de marcado de hipertexto|.html
archivos de código JavaScript sin módulos explícitos|.js
archivos de TypeScript sin JSX|.ts
documentos de texto sin formato|.txt
documentos modernos de Word sin macros|.docx
libros de Excel modernos sin macros|.xlsx
presentaciones modernas de PowerPoint sin macros|.pptx
archivos comprimidos de 7-Zip en su formato nativo|.7z
paquetes de aplicaciones Android para instalación directa|.apk
libros electrónicos en el formato abierto EPUB|.epub
archivos de calendario iCalendar|.ics
tarjetas de contacto vCard|.vcf
datos separados por comas|.csv
archivos JavaScript Object Notation|.json
fuentes web comprimidas de segunda generación|.woff2
archivos de audio Waveform|.wav
documentos de OpenDocument Text|.odt
hojas de cálculo de OpenDocument|.ods
archivos de imágenes de disco óptico ISO|.iso`)
 facts('Internet',1,'¿Qué sigla se usa en la web para #?',`un localizador uniforme de recursos|URL
el sistema de nombres de dominio|DNS
un proveedor de servicios de internet|ISP
las hojas de estilo en cascada|CSS
el lenguaje de marcado de hipertexto|HTML
el protocolo de transferencia de hipertexto sin la capa segura|HTTP
el protocolo de transferencia de hipertexto seguro|HTTPS
una interfaz de programación de aplicaciones|API
la experiencia del usuario|UX
la interfaz de usuario|UI
la optimización para motores de búsqueda|SEO
un sistema de gestión de contenidos|CMS
una red de distribución de contenidos|CDN
una red de área local|LAN
una red de área amplia|WAN
una red privada virtual|VPN
una aplicación web progresiva|PWA
el modelo de objetos del documento|DOM
la sindicación de contenidos Really Simple Syndication|RSS
las preguntas frecuentes en inglés|FAQ
un mensaje directo en inglés|DM
la reproducción de video bajo demanda|VOD
el protocolo de transferencia de archivos clásico|FTP
el protocolo simple de transferencia de correo|SMTP
el protocolo de internet|IP
la transferencia de voz por protocolo de internet|VoIP
un identificador uniforme de recursos|URI
el tiempo de ida y vuelta de una señal|RTT
el software como servicio|SaaS
un sistema de posicionamiento global por satélite estadounidense|GPS
el acceso a internet por línea digital asimétrica de abonado|ADSL
un nombre de dominio internacionalizado|IDN
la comunicación entre pares en inglés|P2P
el comercio entre empresas en inglés|B2B`)
 facts('Internet',2,'¿Qué código de estado HTTP significa «#»?',`Continue|100
Switching Protocols|101
Early Hints|103
OK|200
Created|201
Accepted|202
No Content|204
Reset Content|205
Partial Content|206
Multi-Status|207
Multiple Choices|300
Moved Permanently|301
Found|302
See Other|303
Not Modified|304
Temporary Redirect|307
Permanent Redirect|308
Bad Request|400
Unauthorized|401
Payment Required|402
Forbidden|403
Not Found|404
Method Not Allowed|405
Not Acceptable|406
Proxy Authentication Required|407
Request Timeout|408
Conflict|409
Gone|410
Length Required|411
Precondition Failed|412
Content Too Large|413
URI Too Long|414
Unsupported Media Type|415
Range Not Satisfiable|416
Expectation Failed|417
Misdirected Request|421
Unprocessable Content|422
Too Many Requests|429
Unavailable For Legal Reasons|451
Internal Server Error|500
Not Implemented|501
Bad Gateway|502
Service Unavailable|503
Gateway Timeout|504
HTTP Version Not Supported|505
Insufficient Storage|507
Network Authentication Required|511`)
 facts('Internet',2,'En HTML, ¿qué elemento se usa específicamente para #?',`indicar el título de la pestaña|title
agrupar los metadatos del documento|head
marcar un párrafo|p
crear una lista de descripción|dl
marcar un término dentro de una lista de descripción|dt
indicar la descripción de un término en una lista|dd
agrupar las opciones de un selector bajo una etiqueta|optgroup
agrupar controles relacionados en un formulario|fieldset
poner un título a un fieldset|legend
definir una fila de tabla|tr
identificar una celda de encabezado|th
describir una tabla con un título propio|caption
definir el pie de una tabla|tfoot
representar la leyenda de una figura|figcaption
dar un encabezado al desplegable nativo details|summary
marcar una cita extensa independiente|blockquote
marcar una abreviatura|abbr
indicar la representación de una tecla pulsada|kbd
marcar el resultado de un cálculo del formulario|output
indicar un valor escalar dentro de un rango conocido|meter
representar el avance de una tarea|progress
añadir subtítulos mediante pistas a un video|track
proponer sugerencias para un campo de entrada|datalist
ofrecer fuentes alternativas a una imagen según el dispositivo|picture
marcar una oportunidad opcional de salto de línea|wbr
aislar la dirección de escritura de un fragmento de texto|bdi
indicar texto en subíndice|sub
indicar texto en superíndice|sup
establecer la URL base de los enlaces relativos|base`)
 // Preguntas individuales agrupadas por tipo de respuesta para los comodines.
 const individual=(cat,level,data)=>group(cat,[[level,'¿#?']],data)
 individual('Fútbol',2,`Quién anotó el gol que selló el Maracanazo de 1950|Alcides Ghiggia
Quién adelantó a Brasil en el partido decisivo del Mundial de 1950|Friaça
Qué húngaro marcó el primer gol de la final mundialista de 1954|Ferenc Puskás
Quién anotó el gol alemán que decidió el Milagro de Berna|Helmut Rahn
Qué brasileño abrió el marcador de la final mundialista de 1970|Pelé
Quién anotó el cuarto gol de Brasil en la final de México 1970|Carlos Alberto Torres
Quién convirtió el penal neerlandés en la final mundialista de 1974|Johan Neeskens
Quién hizo el 2-1 definitivo para Alemania Federal en la final de 1974|Gerd Müller
Qué argentino firmó un doblete en la final del Mundial de 1978|Mario Kempes
Quién anotó el tercer gol argentino en la final de 1978|Daniel Bertoni
Qué italiano falló un penal en la final mundialista de España 1982|Antonio Cabrini
Quién abrió el marcador en la final del Mundial de 1982|Paolo Rossi
Quién marcó el gol del 3-2 argentino en la final de México 1986|Jorge Burruchaga
Qué alemán convirtió el penal decisivo de la final de Italia 1990|Andreas Brehme
Qué italiano lanzó por encima del arco el último penal de la final de 1994|Roberto Baggio
Qué brasileño convirtió el último penal de su equipo en la final de 1994|Dunga
Quién anotó el tercer gol francés en la final de 1998|Emmanuel Petit
Quién dio el pase a Iniesta en la jugada del gol de la final de 2010|Cesc Fàbregas
Quién asistió a Mario Götze en el gol de la final de 2014|André Schürrle
Qué jugador croata marcó en ambas porterías en la final de 2018|Mario Mandžukić
Quién anotó el segundo gol de Argentina en la final de Catar 2022|Ángel Di María
Qué argentino convirtió el penal que cerró la tanda de la final de 2022|Gonzalo Montiel
Qué peruano anotó el gol de tiro libre ante Colombia que dio el pase al repechaje para Rusia 2018|Paolo Guerrero
Quién marcó el segundo gol peruano ante Nueva Zelanda en Lima en el repechaje de 2017|Christian Ramos
Qué peruano abrió el marcador ante Australia en el Mundial de 2018|André Carrillo
Qué peruano anotó un triplete ante Irán en el Mundial de 1978|Teófilo Cubillas
Quién anotó el gol peruano ante Brasil en el partido decisivo de la fase de grupos de la Copa América Centenario|Raúl Ruidíaz
Quién marcó el gol peruano de la final de la Copa América 2019|Paolo Guerrero
Qué futbolista peruano ganó la Champions de 2013 con el Bayern|Claudio Pizarro
Qué jugador marcó el 2-1 del Manchester United en la final de Champions de 1999|Ole Gunnar Solskjær
Quién anotó de volea el gol decisivo del Real Madrid en Glasgow en 2002|Zinedine Zidane
Qué portero del Liverpool le atajó el último penal a Shevchenko en Estambul en 2005|Jerzy Dudek
Qué brasileño anotó el gol de la victoria del Barcelona en la final de Champions de 2006|Juliano Belletti
Qué delantero del Milan hizo los dos goles de la final de Champions de 2007|Filippo Inzaghi
Qué futbolista del Chelsea resbaló al lanzar su penal en la final de 2008|John Terry
Quién anotó ambos goles del Inter en la final de la Champions de 2010|Diego Milito
Quién empató de cabeza para el Chelsea en la final de Múnich de 2012|Didier Drogba
Quién marcó en el minuto 89 el gol del título del Bayern en Wembley en 2013|Arjen Robben
Quién empató para el Real Madrid en el descuento de la final de Lisboa de 2014|Sergio Ramos
Qué croata abrió el marcador en la final de Champions de 2015 para el Barcelona|Ivan Rakitić
Qué galés anotó de chilena ante el Liverpool en la final de 2018|Gareth Bale
Quién marcó el segundo gol del Liverpool en la final de 2019|Divock Origi
Quién marcó de cabeza el único gol de la final europea entre Bayern y PSG en 2020|Kingsley Coman
Quién marcó para el Chelsea en la final de Champions de 2021|Kai Havertz
Qué español hizo el único gol de la final de Champions de 2023|Rodri
Quién abrió el marcador de la final de Champions de 2024 con un cabezazo|Dani Carvajal`)
 facts('Fútbol',2,'¿Qué club ganó la Copa Libertadores en #?',`1962|Santos
1964|Independiente
1966|Peñarol
1967|Racing Club
1968|Estudiantes de La Plata
1971|Nacional de Montevideo
1975|Independiente
1976|Cruzeiro
1977|Boca Juniors
1979|Olimpia
1981|Flamengo
1983|Grêmio
1985|Argentinos Juniors
1986|River Plate
1988|Nacional de Montevideo
1989|Atlético Nacional
1990|Olimpia
1991|Colo-Colo
1992|São Paulo
1994|Vélez Sarsfield
1998|Vasco da Gama
1999|Palmeiras
2002|Olimpia
2004|Once Caldas
2006|Internacional
2008|Liga de Quito
2009|Estudiantes de La Plata
2011|Santos
2012|Corinthians
2013|Atlético Mineiro
2014|San Lorenzo
2016|Atlético Nacional
2017|Grêmio
2019|Flamengo
2022|Flamengo
2023|Fluminense
2024|Botafogo`)
 individual('Anime',2,`Cómo se llama la espada espiritual de Ichigo en Bleach|Zangetsu
Cómo se llama la nave de los cazarrecompensas de Spike Spiegel|Bebop
Cuál es el apellido de la familia que cría a Killua en Hunter × Hunter|Zoldyck
Qué nombre recibe el sistema de evaluación social en Psycho-Pass|Sibyl
Cómo se llama la organización que dirige Gendo Ikari en Evangelion|NERV
Cuál es el nombre del cuaderno que deja caer Ryuk al mundo humano|Death Note
Qué nombre tiene la isla natal de Usopp en One Piece|Isla Gecko
Qué título de alquimista estatal tiene Roy Mustang|Alquimista de Fuego
Cómo se llama la técnica de Minato para teletransportarse con marcas|Hiraishin
Cuál es el nombre del primer opening de Neon Genesis Evangelion en inglés|A Cruel Angel’s Thesis
Cómo se llama la escuela a la que asiste Hinata en Haikyuu al comenzar la secundaria superior|Karasuno
Qué nombre recibe la ciudad amurallada del distrito donde crece Eren Jaeger|Shiganshina
Cuál es el nombre del café donde trabaja Kaneki al principio de Tokyo Ghoul|Anteiku
Qué sobrenombre recibe el laboratorio de Okabe en Steins;Gate|Laboratorio de Artefactos del Futuro
Cómo se llama el castillo flotante donde transcurre el primer arco de Sword Art Online|Aincrad`)
 // En los retos visuales el dato que se debe leer está en la imagen.
 function visual(level,q,image,a,options,hint){
  const wrong=[...new Set(options.map(String))].filter(v=>v!==String(a)).slice(0,3)
  bank.push({category:'Visuales',level,q,image:'grid:'+image,a:String(a),wrong,hint})
 }
 const shapes=['●','▲','■','◆','★','♥','☀','☂','♫','✿','☾','✚']
 const names=['Círculo','Triángulo','Cuadrado','Rombo','Estrella','Corazón','Sol','Paraguas','Notas musicales','Flor','Luna','Cruz']

 for(let i=0;i<36;i++){
  const x=i%12,y=(x+1+Math.floor(i/12))%12,z=(x+7)%12
  const cells=[x,y,z], target=Math.floor(i/12)
  const pos=['a la izquierda','en el centro','a la derecha'][target]
  const opts=[...cells,(x+5)%12].map(k=>names[k])
  visual(0,'En la fila con '+names[cells[(target+1)%3]].toLowerCase()+' y '+names[cells[(target+2)%3]].toLowerCase()+', ¿qué figura está '+pos+'?',cells.map(k=>shapes[k]).join(' '),names[cells[target]],opts,'Mira solo el símbolo situado '+pos+'.')
  const n=i+12
  const val=(n*7)%13+2
  visual(1,'Si cada '+names[x].toLowerCase()+' vale '+n+', ¿cuánto vale la otra figura?',shapes[x]+' + '+shapes[y]+' = '+(n+val),val,[val+2,val-1,val+1],'Resta el valor de la primera figura al total.')
  const start=i+2,step=2+i%7
  const seq=[start,start+step,start+step*3,start+step*6]
  visual(2,'Completa la serie de saltos crecientes que parte de '+start+'.',seq.join(' · ')+' · ?',start+step*10,[start+step*9,start+step*11,start+step*8],'Cada salto aumenta en la misma cantidad.')
 }
 const arrows=['↑','→','↓','←']
 const directions=['Arriba','Derecha','Abajo','Izquierda']
 for(let i=0;i<36;i++){
  const k=i%4,p=Math.floor(i/4),r=Math.floor(p/3),c=p%3
  const matrix=Array.from({length:9},(_,j)=>(j*3+i+Math.floor(j/3)*2+Math.floor(i/4))%4)
  const point='fila '+(r+1)+', columna '+(c+1)
  const render=values=>[0,3,6].map(j=>values.slice(j,j+3).join('  ')).join('\n')
  const arrowsImage=render(matrix.map(v=>arrows[v]))
  const ordinal=['primera','segunda','tercera'][c]
  const mark=['●','▲','■','★'][k]

  visual(0,'Tablero '+mark+': ¿hacia dónde apunta la flecha de la '+ordinal+' columna en la fila '+(r+1)+'?',arrowsImage,directions[matrix[p]],directions,'Cuenta desde arriba y desde la izquierda.')
  const turns=[1,2,3,5][k]
  visual(1,'Gira la flecha de '+point+' en sentido horario '+(90*turns)+'°. ¿Adónde apunta?',arrowsImage,directions[(matrix[p]+turns)%4],directions,'Cuenta un cuarto de vuelta por cada 90°.')
  const v=i+2,w=3+i%7
  visual(2,'Si la primera suma vale '+(2*v+w)+' y la segunda '+(v+w)+', ¿cuánto vale el triángulo?', '● + ● + ▲ = '+(2*v+w)+'\n● + ▲ = '+(v+w),w,[w+2,w-1,w+1],'Resta la segunda ecuación a la primera para hallar el círculo.')
 }
 for(let i=0;i<36;i++){
  const a=i+2,b=(i*7)%17+1,c=a+b
  visual(0,'¿Qué número falta para llegar a '+c+' desde '+a+'?',a+' + ? = '+c,b,[b+1,b+2,b-1],'Busca la diferencia entre los números.')
  visual(1,'¿Qué número sigue al duplicar cada término desde '+a+'?',a+' · '+a*2+' · '+a*4+' · ?',a*8,[a*6,a*7,a*9],'Suma el último número consigo mismo.')

  visual(2,'Completa el patrón de productos de la tabla que empieza por '+a+'.',a+'   '+b+'   '+a*b+'\n'+(a+1)+'   '+(b+2)+'   '+((a+1)*(b+2))+'\n'+(a+2)+'   '+(b+4)+'   ?', (a+2)*(b+4),[a*(b+4),(a+2)*(b+3),(a+1)*(b+4),(a+2)*(b+4)+1],'Multiplica las dos primeras columnas de cada fila.')
 }
}
expandCatalog()
