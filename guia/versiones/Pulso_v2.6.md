# Pulso v2.6 · Build 260

## Variedad por categoría · caché pulso-2.6-3

Las 5.605 fichas base se conservan en [15 archivos editables](../../src/questions/README.md).
El anfitrión mezcla la baraja y prioriza las fichas sin ver. Entre las siguientes
16 de la misma prioridad busca separar temas, respuestas y tipos de pregunta.
Escoge una presentación teniendo en cuenta hasta seis rondas recientes.
Las opciones y la pista se adaptan a la solución mostrada. Las exclusiones
y el historial siguen usando el enunciado base. Una variante no aumenta el
contador. Las preguntas personalizadas conservan su texto.

Se añadieron rasgos de animales, referencias a canciones y pistas de argumentos
literarios. La redacción toma como referencia las [pistas de QBWiki](https://www.qbwiki.com/wiki/Clue)
y la [guía de Berkeley](https://www.ocf.berkeley.edu/~quizbowl/qb-writing.html).

### Pruebas de variedad

Se compararon los enunciados, imágenes y respuestas base con la v2.6 publicada.
No faltó ninguna ficha. Se probaron 100 rondas para cada uno de los 45 filtros
y el respeto del historial y las exclusiones en los tres temas de referencia.

Con `node test.mjs --variedad` se simularon diez partidas de 100 rondas por
dificultad en cada uno de estos tres temas. Se contó cuántas veces dos preguntas
seguidas empezaron con las mismas dos palabras, de 2.970 pares por categoría.

| Categoría | Barajado simple | Con variantes |
| --- | ---: | ---: |
| Animales | 2.596 | 4 |
| Música | 2.181 | 2 |
| Cultura general | 1.799 | 6 |

Se mide la repetición del inicio. La variedad temática y la dificultad percibida
requieren valoración de jugadores. Puede haber repeticiones cuando queden pocas
fichas o se restrinja mucho el filtro.

En Edge se actualizó desde la caché publicada 2.6-2. Sin conexión, a 320 px,
se recorrieron 100 preguntas de dificultad media en cada uno de los tres temas,
con pista y cuatro alternativas, sin preguntas duplicadas ni desborde horizontal.

La revisión usa UI UX Pro Max y los criterios del
proyecto. Conserva los colores de Pulso, las fuentes locales y el pulsador.
No añade dependencias al navegador.

## Cambios

- Inicio con tres acciones alineadas. En móviles, el formulario de entrada
  deja espacio al teclado y asocia las instrucciones al campo de código.
- La espera distingue crear, entrar y recuperar. La barra indica actividad
  sin estimar porcentajes. Tras 6,5 segundos o un fallo aparece una indicación
  adicional. Al pausarse los reintentos se ofrece reintentar. Las etapas, el
  error original y el informe siguen disponibles en Detalles técnicos.
- La sala agrupa rondas, tiempo para pulsar y tiempo para responder.
  Los ajustes distinguen valores y etiquetas. Las preguntas, respuestas,
  puntuaciones y el podio comparten criterios de contraste y espaciado.
- Se mantienen el modo local, las preferencias y las reglas. No se modificaron
  el transporte, la compensación, el cálculo de resultados ni el Worker de TURN.

## Verificación local

- Se ejecutaron python build.py, node --check docs/assets/pulso10.js,
  node --check docs/sw.js, node test.mjs y git diff --check.
  La nueva prueba de la vista de conexión simula la espera, un reintento
  y una pausa por ICE-05. Comprueba la ubicación de los detalles técnicos.
- Edge con Playwright y servidor local. Se cargó primero v2.52, se actualizó
  el service worker y se cerró la pestaña. Una reapertura inmediata aún
  mostró v2.52. Tras dejar un segundo para la activación se verificaron
  v2.6 y la caché pulso-2.6-1 como única caché en el perfil temporal inicial.
- Se revisó el inicio a 320, 375, 768 y 1366 px. En móvil se inspeccionaron
  el formulario, los ajustes y ambos modos locales tras desconectar la red.
  Se inició Pregunta rápida y se añadieron dos jugadores en Con participantes.
  Se corrigieron las ayudas deformadas y el tamaño del valor Sin límite.
  La decoración de inicio excede la caja interna en móvil. A 375 px el ancho
  del documento coincide con el de la pantalla y no hay desplazamiento lateral.
- Dos sesiones de Edge en el mismo equipo crearon una sala y entraron
  por código. Se revisaron la cuenta atrás, la lectura, la apertura del
  pulsador a 320 px con movimiento reducido, el turno recibido y el podio
  al finalizar manualmente. No se forzó TURN.

Quedan pendientes las pruebas en teléfonos físicos, la revisión con lector
de pantalla, las pruebas de usabilidad con personas nuevas y la comprobación
visual de todas las combinaciones de reglas, TV y errores reales de red.
Estas comprobaciones no certifican conformidad completa con WCAG 2.2.

## Ampliación del banco · caché pulso-2.6-2

El banco pasa de 330 a 5.605 preguntas. La compilación incorpora las tablas y
plantillas de `src/questions/` a través de `src/catalog.js`. El módulo de juego las expande una sola vez.
Los modos locales y en línea leen el mismo banco, sin consultas externas.
Las cifras corresponden al banco de fábrica antes de excluir preguntas.

| Categoría | Fácil | Media | Difícil |
| --- | ---: | ---: | ---: |
| Perú | 115 | 163 | 171 |
| Cultura general | 123 | 113 | 114 |
| Cine y series | 122 | 110 | 108 |
| Deportes | 154 | 152 | 151 |
| Música | 113 | 158 | 184 |
| Ciencia | 119 | 111 | 111 |
| Videojuegos | 119 | 117 | 116 |
| Geografía | 114 | 113 | 116 |
| Historia | 122 | 108 | 128 |
| Animales | 132 | 109 | 122 |
| Gastronomía | 119 | 114 | 116 |
| Anime | 102 | 102 | 115 |
| Fútbol | 123 | 113 | 208 |
| Internet | 110 | 108 | 118 |
| Visuales | 119 | 115 | 115 |

Las pruebas comprueban las alternativas, pistas, filtros, 100 enunciados
distintos como mínimo en cada grupo y 4.500 rondas en el motor. Las imágenes
forman parte de la identidad de las preguntas visuales. En Edge se comprobó
la actualización desde v2.52 y se avanzaron sin red 100 rondas de Fútbol
en Difícil y 100 de Visuales en Difícil, estas últimas a 320 px. Se comprobó
que los ajustes locales cargan aunque falten preferencias de comodines.
El servidor local entregó el mismo JavaScript que la compilación probada.

Hay familias de preguntas con la misma estructura. La dificultad es editorial.
Quedan pendientes la revisión individual de los datos y de posibles respuestas
alternativas, así como la calibración de dificultad con jugadores.

### Procedencia de los datos

Se redactaron las preguntas en español a partir de hechos y tablas de consulta.
Para revisar los datos geográficos y científicos se usaron [Countries](https://github.com/mledoze/countries),
[UBIGEO Perú aumentado de JM Castañetto](https://github.com/jmcastagnetto/ubigeo-peru-aumentado)
y [Periodic Table JSON](https://github.com/Bowserinator/Periodic-Table-JSON).
Se consultaron [resultados olímpicos de Olympedia recopilados por Keith Galli](https://github.com/KeithGalli/Olympics-Dataset),
[finales de FIFA](https://inside.fifa.com/en/tournaments/mens/worldcup/qatar2022/news/the-finals-that-made-history),
[UEFA](https://www.uefa.com/uefachampionsleague/news/028e-1b07e18d875a-ba78e4b9d9fc-1000--highlights-report-madrid-win-champions-league/)
y [RSSSF](https://rsssf.org/tablesw/worldfinaltops.html).

Otras referencias fueron los [metadatos de anime de Mees van Dongen](https://github.com/meesvandongen/anime-dataset),
[fichas de películas de IMDb](https://huggingface.co/datasets/drossi/EDA_on_IMDB_Movies_Dataset),
[datos discográficos de TidyTuesday](https://github.com/rfordatascience/tidytuesday/tree/master/data/2024/2024-05-07),
[Nobel Prize](https://api.nobelprize.org/2.1/laureates), [IANA](https://www.iana.org/assignments/http-status-codes/)
y [elementos HTML de MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements).
