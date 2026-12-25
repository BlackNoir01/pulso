# Pulso Fiesta · v2.2

**Documentación de producto, experiencia de juego, diseño y mantenimiento**  
[Aplicación pública](https://pulso-fiesta-112.valiantjuniper16.chatgpt.site/) · 24 de diciembre de 2026, hora de Lima · Revisión `abff0ba20d11539e308e6a7f3f855fc24f8ab1f3`

Pulso es una trivia para jugar en grupo, en persona, desde el navegador de cada teléfono. El anfitrión lee la pregunta y decide si la respuesta oral es correcta. Los jugadores compiten por el turno con un pulsador. El juego registra el orden, controla los tiempos y calcula el puntaje.

**Para jugar**, abre la aplicación pública y crea una sala. Comparte la invitación de esa sala con tus amigos. **Para modificar el proyecto**, empieza por [Arquitectura y archivos](#arquitectura-y-archivos). **Para revisar la interfaz**, consulta [Experiencia de usuario y diseño](#experiencia-de-usuario-y-diseño).

## Qué incluye la entrega

| Ubicación en el ZIP | Para qué sirve |
|---|---|
| `Pulso_v2.2.md` | Copia de esta guía. |
| `src/` y `client/` | Código editable, banco de preguntas, base compilada, fuentes, estilos e ilustraciones. Se necesitan ambas carpetas para recompilar. |
| `dist/` | Compilación original de Sites. El archivo de entrada es `dist/server/index.js`. |
| `web/` | Copia estática extraída de la compilación, con `index.html` y recursos finales. Se puede servir de forma independiente. |
| `build.py`, `package.json`, `preview.mjs`, `local.mjs`, `test.mjs` | Compilación, ejecución local y pruebas automatizadas. |
| `.openai/`, `drizzle/` | Configuración del proyecto de origen y esquema SQL heredado. |

La entrega corresponde al estado de la v2.2. El historial de cambios se resume aquí. Se excluyen el directorio privado de Git, credenciales, datos del navegador y partidas personales. El ZIP no modifica la publicación existente.

## Cómo se juega

1. **Crear sala.** El anfitrión obtiene un código de seis caracteres, un QR y un enlace. Conviene que todos estén en la misma red Wi-Fi con acceso a internet. Mantén la pantalla del anfitrión encendida y la pestaña en primer plano.
2. **Entrar.** El QR y el enlace de invitación contienen el código. Una invitación válida inicia automáticamente la conexión. Se usa el nombre guardado o se asigna uno como «Jugador 1». Se puede cambiar en la sala. El enlace general del juego abre el inicio y también permite introducir un código a mano.
3. **Preparar.** Todos eligen avatar. El anfitrión comprueba quién está conectado, elige las reglas y guarda los cambios. Puede proyectar la partida con un enlace de TV independiente.
4. **Leer y pulsar.** Tras la cuenta atrás de tres segundos, el anfitrión lee la pregunta y toca «Abrir pulsadores». El grupo dispone de hasta cinco segundos para pulsar. Si todos los participantes habilitados ya pulsaron, se puede resolver el orden antes.
5. **Responder.** El jugador con turno responde en voz alta. En una partida nueva tiene 30 segundos por defecto. El anfitrión puede conceder un comodín, marcar «Correcto» o pasar al siguiente. El reloj también puede agotar el turno.
6. **Cerrar la ronda.** Se revela la respuesta y cada jugador recibe información sobre su posición. El anfitrión revisa los puntos y puede deshacer una decisión mientras esté disponible.
7. **Terminar.** Todos ven el podio. Quien queda fuera puede consultar su puesto. El anfitrión puede lanzar una revancha o volver a la sala para cambiar las reglas.

### Qué ve cada persona

| Perfil | Durante la partida | Al finalizar |
|---|---|---|
| Anfitrión | Pregunta y solución, controles de ronda, cola y marcador individual completo con señal de conexión. | Podio, resultados, reconocimientos y controles de revancha. |
| Jugador | Pulsador y estado de turno. Al cierre de la ronda recibe información personal. En equipos se muestran totales de equipo y en apuestas el saldo necesario. | Podio compartido y posición personal o del equipo. |
| Espectador | Sigue la partida sin participar. Quien entra tarde espera como espectador. | Puede incorporarse cuando el anfitrión vuelve a la sala, si hay cupo. |
| TV | Vista para proyectar preguntas, reloj y marcador. Usa una invitación específica con acceso a puntuaciones. | Resultado compartido. |

El enlace de TV da acceso al marcador. Para invitar a jugar usa el QR principal. La opción de volver a la sala permite incorporar espectadores, mientras que una revancha directa conserva a los participantes conectados de la partida.

## Experiencia de usuario y diseño

### Decisiones principales

| Necesidad observada | Solución en la v2.2 | Cómo comprobarla |
|---|---|---|
| Reducir los pasos al llegar a una fiesta | La invitación conecta de inmediato y permite editar el apodo dentro de la sala. | Abrir un enlace válido en un navegador sin nombre guardado. |
| Evitar una configuración saturada | Ocho cuadros en dos columnas muestran la selección actual. Cada «?» explica una opción. | Abrir cada cuadro y volver sin perder los cambios provisionales. |
| Mantener un ritmo visual uniforme | Los submenús conservan la cuadrícula y el tamaño de los cuadros. Los iconos distinguen las opciones y una marca confirma la selección. | Comparar Modo, Comodines y Categoría en el mismo dispositivo. |
| Facilitar la pulsación con una mano | La vista de jugador da prioridad al botón y al mensaje de estado. El marcador completo queda en la pantalla del anfitrión y en TV. | Comprobar que el botón siga accesible con la barra del navegador visible. |
| Evitar distracciones durante la pregunta | Los mensajes de posición aparecen al terminar la ronda. | Comprobar una subida, una bajada y un empate. |
| Identificar a cada participante | Animal y color forman una combinación exclusiva. El nombre sigue visible. | Intentar seleccionar un avatar ocupado y comprobar las alternativas. |
| Evitar que los controles queden tapados | Se reserva espacio superior para la cámara y se usa la altura dinámica del navegador. | Probar en vertical y horizontal, con y sin pantalla completa. |

### Configurar partida

| Fila | Izquierda | Derecha |
|---|---|---|
| 1 | **Modo** · Clásico, Muerte súbita, Equipos, Contrarreloj, Apuesta o Eliminación | **Dificultad** · Mixta, Fácil, Media o Difícil |
| 2 | **Categoría** · Todas, selección múltiple o preguntas propias | **Reglas especiales** · multiplicadores, rachas, robo y desempate |
| 3 | **Rondas** · 5, 10, 15, 20 o una cantidad personalizada de 1 a 400 | **Tiempo para responder** · 5, 10, 15, 30 o 60 segundos |
| 4 | **Comodines** · tipos disponibles y máximo por jugador | **Reglas avanzadas** · penalización, margen de empate y editor de preguntas |

Las selecciones se mantienen como borrador al volver al panel. «Guardar cambios» aplica las reglas a la sala y recuerda las preferencias del navegador. Cerrar el panel principal sin guardar descarta el borrador. El contador avisa si el banco disponible es menor que el número de rondas. Si no hay preguntas compatibles, se bloquea el guardado.

En la sala, «Mi avatar», «Pantalla de TV» y «Reportadas» abren ventanas propias. Los controles de TV y reportes son del anfitrión. La ayuda global explica la dinámica y permite cambiar de tema.

### Identidad visual y comportamiento móvil

| Elemento | Especificación de referencia |
|---|---|
| Tipografía | Barlow Condensed para la identidad y Nunito Sans Variable para lectura y controles. Los archivos se incluyen localmente. |
| Fondo y superficies | Fondo profundo `#141128`, panel `#211C39`, borde `#463D68`. |
| Jerarquía | Amarillo `#FFDC41` para la acción principal, morado `#A38AFF` para acentos y `#BEB7D7` para texto secundario. |
| Señal | Verde `#5EF4B3`, amarillo `#FFDC41` y rosa `#FF879B`. Las cuatro barras también representan la intensidad mediante su altura y cantidad. |
| Cuadrícula | Dos columnas iguales, separación de 10 px y 7 px en pantallas de hasta 370 px. Altura común de los cuadros entre 110 y 126 px según la pantalla. |
| Ventanas | Hasta 450 px de ancho o el 95 % del ancho visible. Altura máxima de 92 dvh. La acción inferior permanece accesible al desplazarse. |
| Selección | Icono o número, texto, contorno y marca de verificación. Los botones de ayuda tienen nombre accesible. |
| Temas | Clásico al inicio, Mar tras una partida terminada y Fuego tras tres. El progreso se conserva en el navegador. |

El pulsador usa el inicio del contacto táctil. Un bloqueo evita enviar dos veces la misma pulsación. El estado de espera, la apertura, la pulsación registrada y la salida en falso se comunican con mensajes. El sonido, la vibración y la opción de mantener la pantalla encendida dependen del navegador y del dispositivo.

### Identidad y avatares

Hay **12 animales × 6 colores = 72 combinaciones**. La sala admite hasta 32 jugadores, además del anfitrión. La combinación del anfitrión también queda reservada. Si una persona usa el gato azul, se permite otro gato con distinto fondo o un animal diferente con fondo azul.

La sala comprueba la disponibilidad al entrar, al cambiar de avatar y al incorporar espectadores. Si la preferencia guardada ya está ocupada, primero busca otro color del mismo animal. Si se agotaron sus colores, elige otro animal disponible. Los colores ocupados muestran una ×. Si dos personas intentan reservar la misma combinación, el anfitrión valida las solicitudes en orden y rechaza la segunda. Una desconexión temporal conserva la identidad mientras el jugador continúe en la lista.

## Reglas y puntuación

### Modos

| Modo | Dinámica |
|---|---|
| Clásico | Gana quien acumula más puntos. |
| Muerte súbita | Tres vidas. Un fallo o una salida en falso cuesta una vida. Al perderlas se deja de competir. |
| Equipos | Los jugadores se distribuyen alternadamente entre Coral y Turquesa. Se suman los puntos de sus integrantes. |
| Contrarreloj | Límite de 1, 2, 3, 5 o 10 minutos. También termina si se agotan las preguntas. |
| Apuesta | Antes de mostrar la pregunta se pueden arriesgar de 0 a 3 puntos, sin superar el saldo. Gana la apuesta quien acierta y los demás pierden lo apostado. |
| Eliminación | Cada cinco rondas sale quien tiene menos puntos. En igualdad se consideran los aciertos y el tiempo medio de pulsación. |

Equipos, Muerte súbita y Eliminación necesitan al menos dos jugadores conectados. El modo Clásico permite probar la dinámica con un solo jugador.

### Valores iniciales y excepciones

- La configuración inicial usa 10 rondas, modo Clásico, todas las categorías y dificultad mixta. Una configuración guardada puede cambiar lo que aparece al crear la sala.
- Los **5 segundos para pulsar** son independientes del **tiempo para responder**. Con 30 segundos de respuesta, el reloj empieza cuando se asigna el turno.
- Un acierto vale 2 puntos. Si se usó un comodín, vale 1. Adelantarse deja al jugador fuera de esa ronda y resta 1 punto por defecto. Se puede elegir 0, 1 o 2 puntos de penalización.
- El margen de empate técnico admite 0, 10, 15, 30 o 50 ms. El valor inicial es 10 ms. Con 0 se respeta el orden de llegada. Si dos pulsaciones entran en el margen, se abre un desempate entre quienes están empatados.
- El desempate por el primer puesto al final de la partida es una regla independiente, activa por defecto. Puede generar una pregunta adicional.
- La pregunta dorada y la última ronda doble multiplican el valor base por dos. Los dos multiplicadores no se acumulan. La bonificación de racha añade 1 punto cada tres aciertos seguidos.
- Con robo activado, tras un fallo hay una ventana de tres segundos para reclamar el turno. Cada jugador puede robar una vez por partida si sigue habilitado.

**Ejemplo.** Un acierto con pista en una pregunta dorada vale 2 puntos. Si además completa una racha de tres con esa regla activa, suma 3 en total, antes de aplicar apuestas.

### Comodines

El jugador pide la ayuda en voz alta. El anfitrión abre el selector y el reloj se pausa mientras elige. Los tipos disponibles dependen de la pregunta y de los usos restantes. Cada tipo se puede usar una vez por jugador y solo se admite una ayuda por pregunta.

| Ayuda | Efecto |
|---|---|
| 4 alternativas | El anfitrión recibe la correcta y tres opciones falsas para leerlas. Requiere tres distractores. |
| Llamada a un amigo | Se conceden 45 segundos y después continúa el tiempo de respuesta restante. |
| Pista | Muestra la pista asociada cuando existe. |
| Primera letra | Revela el comienzo de la respuesta. |

Al cierre pueden aparecer reconocimientos por rapidez, aciertos, racha, tiempo medio, salidas en falso, aciertos con ayuda, remontada o precisión. La precisión requiere al menos tres intentos.

## Preguntas y contenido

La compilación incorpora **330 registros en 15 categorías**. El archivo `src/bank.json` aporta 275 y `src/extra.js` agrega 55. La distribución compilada es de 151 fáciles, 83 medias y 96 difíciles.

| Grupo | Cantidad |
|---|---|
| Perú, Cultura general, Cine y series, Deportes, Ciencia, Música, Videojuegos, Geografía, Historia, Animales y Gastronomía | 25 por categoría |
| Anime, Fútbol e Internet | 10 por categoría |
| Visuales | 25 |

La selección prioriza preguntas aún no vistas en ese navegador. Si la cantidad solicitada supera las disponibles, la partida se acorta. La dificultad de las preguntas base sin nivel explícito se calcula según la longitud del enunciado. Es una aproximación que conviene revisar editorialmente.

**Preguntas propias.** En Categoría → Crear preguntas o Reglas avanzadas → Mis preguntas se pueden añadir hasta 60. Escribe pregunta y respuesta, elige dificultad y añade opcionalmente una pista y tres alternativas falsas separadas por `|`. Guarda la configuración. Para jugar exclusivamente con ellas, selecciona solo «Mis preguntas». Los reportes llegan al anfitrión, que puede descartar el aviso, excluir la pregunta en próximas salas de su dispositivo o restaurar las exclusiones.

Ejemplo de registro para el banco editable, con nivel 0, 1 o 2 según la dificultad.

```json
{
  "category": "Ciencia",
  "q": "¿Qué instrumento mide la presión atmosférica?",
  "a": "Barómetro",
  "wrong": ["Anemómetro", "Higrómetro", "Termómetro"],
  "hint": "Su nombre empieza con B.",
  "level": 1
}
```

## Arquitectura y archivos

El navegador del anfitrión mantiene la partida y resuelve los cambios de estado. Los dispositivos se conectan mediante PeerJS y canales de datos WebRTC. El servicio de señalización facilita el contacto inicial. La sala usa canales directos para las pulsaciones y actualizaciones. El Worker publicado entrega los archivos de la aplicación.

| Archivo | Responsabilidad |
|---|---|
| `src/main.js` | Inicio, invitaciones, sala, marcador, pulsador, controles del anfitrión y podio. |
| `src/panel.js` | Cuadrícula, iconos, submenús, ayudas, validación y guardado de opciones. |
| `src/style.css` | Ajustes de estilo que se añaden al CSS original. |
| `src/cloud.js` | Adaptador actual `Direct`, perfil, preguntas propias, reportes, TV, temas y vistas de juego. El nombre del archivo se conserva por compatibilidad. |
| `src/net.js` | Clase `Room`, alta de participantes, identificación, mensajes, comprobación de conexión y reintentos. |
| `src/game.js` | Motor base, cola de pulsaciones, empates técnicos, reloj, comodines y respuesta personal. |
| `src/engine.js` | Clase `Party`, validación de reglas, modos, puntuación adicional, eliminación, premios y desempate final. |
| `src/actions.js` | `pickAvatar` reserva combinaciones, `modify` procesa acciones y `stateFor` prepara la vista correspondiente a cada perfil. |
| `src/bank.json` y `src/extra.js` | Preguntas, categorías adicionales, imágenes, animales, colores y descripciones de modos. |
| `src/server.js` | Respuesta HTTP del Worker a partir de los recursos incrustados. |
| `client/assets/pulso10.js` y `pulso10.css` | Base compilada y estilos iniciales. El JavaScript contiene React, React DOM, PeerJS, QRCodeSVG e iconos de Lucide. |
| `build.py` | Sustituye módulos de la base compilada, incorpora el banco y los estilos y genera el Worker. |
| `test.mjs` | Simula comunicaciones y verifica la lógica con aserciones. |

### Estados y sincronización

El recorrido habitual es `lobby → count → read → open → judge → result → final`. Desde `result` se puede iniciar otra pregunta. Según las reglas aparecen `bet` antes de leer, `tie` para resolver pulsaciones cercanas o `steal` al fallar. La pausa y la selección de ayuda modifican temporalmente el estado del reloj.

Cada pulsación identifica la ronda y la apertura correspondiente. El anfitrión comprueba que el jugador esté habilitado, que la pulsación corresponda a esa apertura y que no se haya registrado ya. El orden se calcula al recibir los mensajes. Los relojes de pantalla se sincronizan con intercambios de ida y vuelta. Las diferencias de red pueden influir en el resultado de pulsaciones muy cercanas.

| Barras | Tiempo de ida y vuelta medido |
|---|---|
| 4 | Menos de 100 ms |
| 3 | Desde 100 y menos de 200 ms |
| 2 | Desde 200 y menos de 400 ms |
| 1 | 400 ms o más |
| 0 | Sin medición disponible |

Las barras reflejan la latencia de la conexión con el anfitrión. El valor mostrado se obtiene de las muestras recientes y puede variar aunque el teléfono muestre máxima cobertura Wi-Fi.

### Datos y recuperación

- El navegador guarda preferencias como nombre, avatar, tema, sonido, reglas, preguntas propias, historial de preguntas, exclusiones y datos de reconexión. Borrar datos del sitio puede eliminar estas preferencias.
- El anfitrión conserva una instantánea en el almacenamiento de sesión para intentar recuperar la sala al recargar la misma pestaña. La recuperación depende de que se conserve la sesión y pueda restablecerse la conexión.
- La v2.2 conserva el esquema SQL y la referencia D1 de la etapa anterior. El Worker actual sirve recursos y la partida en vivo se gestiona en el dispositivo del anfitrión. El archivo `local.mjs` inicializa SQLite en memoria para el entorno de desarrollo.
- Una dirección pública, una sala abierta y una partida guardada son cosas distintas. La disponibilidad del sitio no mantiene una sala activa al cerrar el anfitrión. No hay una copia permanente de cada partida en este ZIP.
- El banco base forma parte del cliente descargable. El ocultamiento de la respuesta en pantalla sirve para el juego social. Conviene evitar preguntas confidenciales y usar apodos.

## Ejecución y mantenimiento

### Probar la copia estática

Con Python 3, dentro de la carpeta descomprimida, ejecuta lo siguiente.

```bash
python3 -m http.server 4173 --bind 127.0.0.1 --directory web
```

Abre [la vista local](http://127.0.0.1:4173/). La dirección de bucle local sirve para revisar la interfaz en esa computadora. Para jugar desde teléfonos usa la URL pública o un alojamiento HTTPS accesible para todos. Un QR creado desde una URL local apunta a esa misma dirección.

### Recompilar y verificar

Entorno comprobado para esta entrega · Linux, Python 3.12.16 y Node.js 24.24.0. El proyecto usa módulos de Node, incluido `node:sqlite` para la vista previa local. Las bibliotecas del navegador ya están incorporadas en la base compilada. Se recomienda Linux o WSL porque el proceso utiliza `/tmp/client2.js`.

Desde la raíz del proyecto extraído, ejecuta en este orden.

```bash
python3 build.py
node --check /tmp/client2.js
node test.mjs
node preview.mjs --port 4173
```

Abre [la vista local del Worker](http://127.0.0.1:4173/). Usa solo uno de los dos servidores a la vez. El servidor de desarrollo de Node escucha en todas las interfaces. Para detenerlo utiliza Ctrl+C.

Los comandos equivalentes del proyecto son `npm run build`, `npm test` y `npm run dev`. Compila antes de ejecutar las pruebas en una máquina nueva. El archivo temporal se genera al compilar.

**Importante para futuras versiones.** La carpeta `client/` contiene una base anterior y el proyecto usa sustituciones de módulos por texto. Servir esa carpeta directamente mostraría una versión anterior. Las modificaciones deben hacerse en los módulos de `src/`. Si se cambia la estructura del archivo base habrá que revisar los puntos de inserción en `build.py`. La entrega conserva el código realmente disponible, incluidas las dependencias ya compiladas, sin reconstruir un proyecto TypeScript original.

La compilación actualiza `dist/`. Para regenerar también la copia estática `web/` después de una modificación, ejecuta desde la raíz del proyecto el siguiente bloque en Bash.

```bash
python3 - <<'PY'
from pathlib import Path
import base64, json
worker = Path("dist/server/index.js").read_text()
assets = json.loads(worker.rsplit("const assets=", 1)[1].strip().removesuffix(";"))
root = Path("web").resolve()
for route, (_, payload) in assets.items():
    out = (root / route.lstrip("/")).resolve()
    if not out.is_relative_to(root):
        raise ValueError(route)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(base64.b64decode(payload))
PY
```

Para publicar una instancia separada, revisa el identificador de proyecto de `.openai/hosting.json`. Corresponde al sitio original. Recompilar o extraer la copia por sí solo no publica cambios. Para un alojamiento estático se usan los contenidos de `web/` y se debe conservar la estructura de rutas.

## Historial de cambios

| Versión | Revisión | Cambios principales |
|---|---|---|
| 1.12 | `c054f29` | Publicación inicial de esta línea de Pulso con sala, código, QR, pulsadores y puntuación. |
| 1.13 | `9c6faa6` | Marcador individual para el anfitrión, una fila por jugador y comentarios personales de posición. |
| 1.14 | `ba0cc13` | Más mensajes de progreso, espacio seguro superior y mayor protagonismo del pulsador al jugar en móvil. |
| 1.15 | `511ccca` | Indicador de cuatro barras unificado. Tiempo de respuesta predeterminado de 30 segundos y opción de 1 minuto. |
| 1.16 | `8444011` | Ventana independiente de 10 segundos para pulsar y presentación del podio final. |
| 1.17 | `0093054` | Ventana de pulsación reducida a 5 segundos. Podio para todos y posición personal fuera del podio. |
| 2.0 | `34c162d`, `f45d1f7` | Salas sincronizadas mediante servidor, nuevos modos, categorías, perfiles, TV, reportes, preguntas propias, reglas especiales y reconocimientos. |
| 2.1 | `838c47e` | Recuperación de la conexión directa para reducir el retraso observado. Configuración de dos columnas, ayudas contextuales, herramientas en ventanas y avatar del anfitrión. |
| 2.2 | `abff0ba` | Ocho cuadros uniformes, opciones internas con iconos, acceso automático por invitación y validación de combinaciones únicas de avatar. |

## Verificación y límites

**Comprobado al preparar el paquete.** Se recompiló el código, se validó la sintaxis del cliente y se ejecutaron las pruebas de los seis modos. La batería incluye selección de preguntas propias, TV, desempate, ayudas, reportes, podio, revancha, robo y deshacer. Una simulación con 32 jugadores y un anfitrión comprobó el rechazo de duplicados y el uso del mismo animal o del mismo color por separado. Los recursos finales recompilados coinciden con los de la compilación de referencia.

**Comprobado en navegador durante la publicación.** Se revisaron la creación de sala, la invitación, los cuadros y los submenús. Una invitación válida inició la conexión directa sin interacción adicional. Se comprobó que la dirección pública mostrara la versión 2.2.

**Pendiente de validación física.** La simulación no mide el retraso real ni acredita una partida simultánea con 32 teléfonos. El inicio automático de conexión se comprobó por enlace. Falta verificar el recorrido completo con cámaras, teléfonos Android y iPhone y diferentes redes.

### Pruebas de aceptación recomendadas

| Prueba | Resultado esperado |
|---|---|
| Abrir una invitación nueva desde la cámara y otra desde mensajería | Entra a la sala sin pulsar «Conectar». El apodo se puede editar después. |
| Elegir el gato azul con dos teléfonos a la vez | Solo uno conserva esa combinación. El otro puede usar un gato de otro color. |
| Abrir los ocho paneles en una pantalla estrecha | Los cuadros mantienen medidas uniformes y el usuario puede llegar a la última opción y al botón inferior. |
| Pulsar antes de la señal y luego en una ronda válida | Se aplica la penalización configurada en la primera y se registra una sola pulsación en la segunda. |
| Usar una llamada con el reloj en marcha | Se conceden 45 segundos y vuelve el tiempo restante de respuesta. |
| Revisar un marcador con cuatro jugadores | El anfitrión ve una fila por jugador. El cuarto clasificado ve el podio y su puesto al terminar. |
| Interrumpir temporalmente la red de un jugador | Al reconectar desde el mismo navegador conserva su identidad si la sala continúa activa. |
| Jugar con TV y un espectador | La TV muestra el marcador y el espectador no recibe un turno. |

### Diagnóstico rápido

| Síntoma | Qué revisar |
|---|---|
| La invitación lleva a una sala inexistente | Confirmar que el anfitrión mantiene la sala abierta y que el enlace contiene el código actual. |
| Se queda en «Abriendo la conexión directa» | Comprobar acceso a internet, red compartida y si el punto de acceso aísla los dispositivos. Una red de invitados puede impedir la comunicación directa. |
| Hay menos de cuatro barras | Revisar el tiempo de ida y vuelta, la saturación de red y si la pestaña del anfitrión está en segundo plano. |
| La versión local parece antigua | Comprobar que se sirve `web/` o el Worker generado y que se recompiló después de editar. |
| Hay menos rondas de las solicitadas | Revisar dificultad, categorías, exclusiones y cantidad de preguntas compatibles. |

## Ideas para próximas versiones

Estas propuestas siguen pendientes y no forman parte de la v2.2.

1. **Ronda de práctica** para comprobar los pulsadores y la conexión sin alterar las puntuaciones.
2. **Indicador «Estoy listo»** para saber quién terminó de ajustar su perfil.
3. **Configuraciones favoritas** para alternar entre varias combinaciones guardadas.
4. **Reacciones breves entre rondas** que desaparezcan antes de abrir los pulsadores.

Para una siguiente iteración, la primera prioridad sugerida es la ronda de práctica. Permitiría detectar problemas de conexión o de comprensión antes de que afecten a una partida con puntos.
