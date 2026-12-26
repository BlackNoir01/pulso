# Guía de trabajo de Pulso

Responde en español. Al retomar el proyecto, lee `README.md`, revisa
`git status -sb` y `git log -1 --oneline`. Conserva los cambios del usuario.
Si el código ha avanzado, actualiza esta guía con las decisiones que sigan vigentes.

## Diseño y usabilidad

Usa la skill `universal-app-design` como referencia permanente y la alternativa
instalada `ui-ux-pro-max` (UI UX Pro Max) al diseñar,
desarrollar, modificar y evaluar las aplicaciones del proyecto. Si no está
disponible, indícalo y aplica los criterios siguientes.

- Antes de implementar, analiza las funciones y los flujos existentes. Conserva
  las reglas, la arquitectura y la identidad visual salvo petición expresa.
- Prioriza la facilidad de uso en móviles, la jerarquía visual, la consistencia,
  la accesibilidad WCAG 2.2 y la reducción de pasos y carga cognitiva. Adapta
  las heurísticas de Nielsen, la psicología cognitiva, el diseño responsive,
  el sistema de diseño y los patrones de interacción al contexto de cada tarea.
  Evita cambios que no aporten una mejora concreta.
- Después de implementar, comprueba el aspecto, el funcionamiento, el rendimiento,
  la accesibilidad y las posibles regresiones. Corrige los problemas detectados
  y documenta las pruebas, incluidas las de usabilidad, y lo pendiente de validar.

## Estado de referencia

- v2.64, build 264. El manifiesto de client solicita fullscreen. Detecta
  también ese modo en src/offline.js y conserva el botón manual si la PWA
  abre en standalone y admite la API. En src/theme.css el código queda a
  la izquierda y los controles a la derecha con zonas seguras. Mantén el
  tamaño explícito de .tvInvite svg para evitar que vuelva a medir 21 px.
  El QR de TV es para espectadores y se abre con la cámara del dispositivo.
  En src/panel.js comparte tileColor entre las opciones y su resumen.
  Se probó en Edge la actualización desde v2.63. Con datos de prueba se
  verificaron los colores, la cabecera con márgenes simulados y la lectura
  del QR con jsQR en cuatro tamaños. Falta validar las barras del sistema
  en el S24 y la lectura con cámara física. No se midió el rendimiento en móvil.

- v2.63, build 263, commit `58b7f2d` en `origin/main` y `origin/Update`.
  GitHub Pages publicó la versión y los nueve archivos verificados coincidieron
  con la compilación local. Ver `Pulso_v2.63.md`. La pantalla de TV está en
  `src/tv.js`. Tras recibir un tablero, cuatro errores consecutivos
  `peer-unavailable` terminan la sesión del participante. No interpretar
  el paso a segundo plano o un timeout como cierre definitivo.
  El aviso de salida dura 6,5 segundos y se puede cerrar con la X. El marcador
  de TV rota grupos de seis cada ocho segundos. Los iconos de configuración
  siguen las selecciones en `src/panel.js`. La PWA oculta pantalla completa
  en modo independiente y respeta las zonas seguras en `src/theme.css`.
  Pasaron las pruebas de Node y de Edge con recarga y cierre del anfitrión.
  Se simularon los márgenes de pantalla. Falta probar en móviles y TV físicos.

- v2.62, build 262, commit `b37801f` en ambas ramas. Con nombre, leer el QR
  entra directamente. Sin nombre se conserva el código y se admite Intro.
  En Edge se verificaron ambos casos con cámara simulada, la actualización
  desde v2.61, la partida y el cierre de sala. Pasaron las pruebas de Node.

- v2.61, build 261, commit `6debb4a` en `origin/main` y `origin/Update`.
  Consulta `Pulso_v2.61.md`. El lector de `src/scanner.js` usa la cámara solo
  para leer el QR localmente con jsQR. Conserva el ingreso manual.
  Un aviso de cierre explícito devuelve al inicio. Preserva los reintentos
  ante un corte de red. Prueba la variedad con `node test.mjs --variedad`.

- v2.6 publicada el 26 de diciembre de 2026, build 260, commit `c00f721` en
  `origin/main` y `origin/Update`. Se verificaron ocho archivos en Pages.
  Edita la vista de espera en `src/connection-view.js` y los estilos compartidos
  en `src/theme.css`, que se carga después de los estilos locales. Consulta
  `Pulso_v2.6.md` para las comprobaciones y limitaciones.

- Como referencia anterior se publicó **v2.52**, build **252**, commit
  `c3db7d7` en `origin/main` y `origin/Update`. Se comprobó que los ocho
  archivos revisados en Pages coincidían con la compilación local.
  La etiqueta de restauración `v2.42` apunta a `d448219`. Comprueba ambas
  ramas antes de integrar cambios y verifica Pages por separado.
- [Repositorio](https://github.com/BlackNoir01/pulso) y [juego](https://blacknoir01.github.io/pulso/).
- El usuario prefiere cambios menores de versión para mejoras pequeñas,
  soluciones gratuitas y una interfaz sencilla en móviles. Respeta la versión
  que indique explícitamente. Mantén las simulaciones fuera de la interfaz de juego.

## Arquitectura y archivos

Pulso es una trivia multijugador. El navegador anfitrión mantiene el estado,
las reglas y los tiempos. PeerJS usa señalización pública para reunir a los
participantes. WebRTC transporta los datos por canales directos o mediante TURN.
Compartir Wi-Fi no elimina la dependencia de Internet para la señalización.

- `src/net.js` gestiona las salas, los canales, los reintentos y la recuperación.
- `src/cloud.js` adapta la sala a la interfaz y guarda la sesión del anfitrión.
- `src/main.js`, `src/panel.js` y `src/style.css` contienen la interfaz y sus estilos.
- `src/game.js`, `src/engine.js`, `src/actions.js` y `src/extra.js` contienen lógica del juego.
  Las preguntas están en `src/questions/`, un JSON por categoría. Revisa
  `src/questions/README.md`. El banco se expande en `src/catalog.js` y
  `src/variety.js` alterna formatos en la baraja del anfitrión. Conserva
  `q` como clave estable y usa `prompt` para mostrar la variante. Mantén al menos 100 enunciados distintos por categoría y
  dificultad. Comprueba las 45 combinaciones con `node test.mjs`.
- `build.py` combina las fuentes con `client/assets/pulso10.js`. Parte del diagnóstico,
  la selección de navegador y los enlaces de tienda siguen en esa plantilla.
  Revisa los delimitadores que usa el compilador antes de modificarla.
- `docs/` es la distribución generada para GitHub Pages. Edita las fuentes
  y regenera la distribución. El Worker de `src/server.js` es histórico.
  `Pulso_v2.2.md` documenta una versión anterior.

## Avances de v2.5 a v2.52

- **v2.5** incorporó la PWA instalable, los iconos y el aviso de actualización.
  La actualización espera a que se cierren las ventanas del juego. Consulta
  `Pulso_v2.5.md` para la PWA y `Pulso_v2.51.md` para la activación actual de TURN.
- **v2.51** activó Cloudflare TURN. En Automático se prioriza la conexión
  directa y cada jugador puede pasar a TURN por separado. Competitivo solo
  admite conexión directa. Compatibilidad exige TURN y comprueba la emisión
  de credenciales antes de guardar. Toca las barras para ver los detalles.
- **v2.52** programa el verde, sonido y vibración con el reloj del anfitrión.
  Automática prepara hasta 250 ms y Precisa hasta 450 ms. Se puede desactivar.
  Solo influyen los jugadores habilitados. Se mantienen cinco segundos para
  pulsar, las penalizaciones y el margen de empate configurable.
- La compensación de regreso se fija al abrir con muestras recientes tomadas
  por el anfitrión. Se reduce con la variación del ping. El límite inicial es
  50 ms. Se admiten 0, 25, 50 y 100 ms y se respetan valores previos de 15 y
  30 ms. Conserva las preferencias guardadas. Consulta `Pulso_v2.52.md`,
  `src/relay.js`, `src/net.js` y `src/cloud.js`.
- Se verificaron en Edge la actualización desde v2.51, ambos modos locales
  sin red y una partida pública con TURN real, retardo artificial y empate
  técnico. La prueba de 32 jugadores fue simulada. Falta medir la sincronía
  física entre móviles. El usuario pudo entrar con TURN y la VPN de Opera
  con dos barras amarillas. Sin VPN observó cuatro verdes. No se aisló el
  efecto de la VPN frente al de TURN.
- En Windows, el usuario bloqueó UDP saliente del navegador del jugador con
  `tools/ice/Probar-ICE.cmd`. Competitivo mostró ICE-05 y Automático logró
  entrar por TURN con 35–60 ms de ping, similar a la ruta directa sin bloqueo.
  Esta prueba no identifica la causa original en Opera. Para repetirla y
  retirar la regla del firewall, consulta `tools/ice/README.md`.

## Cloudflare y consultas de consumo

- El usuario prefiere consultar el consumo por chat cuando lo necesite.
  No crear un panel administrativo ni programar informes por iniciativa propia.
- Usa la integración de Cloudflare y la consulta de `usage()` de
  `turn/worker.mjs`. En GraphQL, consulta `callsTurnUsageAdaptiveGroups`
  desde el día 1 UTC hasta hoy. Compara `sum.egressBytes` con 50.000.000.000
  bytes. Informa el período y el porcentaje. Separa `ingressBytes` si se
  solicita. Las solicitudes del Worker no miden el tráfico retransmitido.
- Como referencia histórica, del 1 al 26 de diciembre de 2026 se registraron
  234.364 bytes de salida TURN de la cuenta. No extrapoles ese dato como
  consumo mensual típico ni como coste por partida. Las rutas directas no
  consumen tráfico TURN.
- El Worker `pulso-turn` se despliega aparte de Pages. Emite credenciales de
  30 minutos. Si faltan estadísticas válidas o se alcanzan 50 GB, bloquea
  nuevas emisiones. Para suspenderlas manualmente usa `ENABLED=no`. El retraso
  estadístico y las credenciales vigentes impiden garantizar un tope exacto.
- La [tarifa de Realtime](https://developers.cloudflare.com/realtime/pricing/)
  al 26 de diciembre de 2026 incluye 1.000 GB al mes compartidos entre TURN y
  SFU. Verifica la tarifa vigente antes de estimar cargos. El usuario autorizó
  TURN con riesgo residual, sin tarjeta, alta de facturación ni planes de pago.
  Mantén los secretos en Cloudflare. Nunca los imprimas ni los pidas por chat.

## Juego sin conexión en un teléfono

Desde v2.4, «Jugar sin conexión» abre `src/offline.js` desde `src/main.js`.
Usa `src/offline.css` para los estilos y `Rules` de `src/panel.js` para los
ajustes. Las dos modalidades guardan preferencias separadas desde v2.41
y comparten el banco local de preguntas personalizadas.

- Desde v2.5, Pregunta rápida muestra la respuesta y Con participantes la oculta. El botón de ojo permite mostrarla y ocultarla. Conserva
  el botón morado de participantes y los radios simétricos de los ajustes.
- **Pregunta rápida** permite una
  ayuda por pregunta. Admite Libre, Clásico y Contrarreloj. Elegir rondas
  en Libre activa Clásico. Desde v2.42, mantén los ajustes junto al botón
  de Pregunta rápida.
- **Con participantes** admite de 2 a 32 nombres. El anfitrión elige quién
  responde y así inicia el reloj. Tras un fallo o al agotarse el tiempo,
  elige otro nombre. Un acierto suma 2 puntos o 1 con ayuda. Hay equipos,
  muerte súbita, eliminación, premios especiales y desempate opcional.
  El teléfono no mide pulsaciones, adelantos ni empates técnicos.
- Al cambiar de ronda, etapa o participante, llama a `window.scrollTo(0,0)`
  dentro de un bloque en `useEffect`. Evita devolver su resultado a React.

## Caché y pruebas sin conexión

Abre el juego con Internet y espera el aviso de disponibilidad en «Jugar
sin conexión». Desconecta la red y vuelve a abrir la misma dirección en el
mismo navegador. Comprueba ambos modos y sus ajustes. La caché conserva
los recursos del juego. La partida en curso se pierde al recargar.

Al modificar recursos web, incrementa la versión de caché en `src/sw.js`
(actualmente `pulso-2.64-1`). Sincroniza las URL de JS y CSS de ese archivo
con `client/index.html` (actualmente `?v=2641`). El compilador copia el
service worker a `docs/sw.js`. Comprueba también la actualización desde
un navegador que ya tenga la versión anterior en caché.

## Diagnóstico de conexión en línea

Identifica primero la etapa y el código del informe. Separa las observaciones
de las hipótesis. Evita incluir IP, nombres, códigos de sala o tokens en informes.

| Etapa | Qué revisar |
| --- | --- |
| Señalización | Internet, WebSocket y disponibilidad de PeerJS. |
| Anfitrión | Código vigente, pestaña visible, pantalla encendida y registro de la sala. |
| Enlace directo | Negociación ICE, VPN, proxy, aislamiento de clientes y filtros de red. |
| Entrada a la sala | Confirmación del anfitrión, capacidad y estado del jugador. |

Experiencias del usuario y decisiones de v2.31:

- La VPN de Opera coincidió con fallos de enlace directo en móvil y escritorio.
  Al desactivarla pudo entrar. VeePN en Chrome funcionó en su prueba.
  Bloquear «Red local» en Chrome tampoco impidió entrar. Ninguna de estas
  observaciones demuestra la causa de todos los fallos originales.
- Al minimizar el anfitrión fallaba la etapa «Anfitrión», antes con ahorro de energía.
  El navegador puede suspender la pestaña. El bloqueo de pantalla solicitado
  por la aplicación no garantiza ejecución en segundo plano.
- Al volver al primer plano o recuperar Internet, Pulso comprueba la señalización
  y procura conservar el código y los canales existentes. La comprobación del
  anfitrión no garantiza que cada jugador pueda abrir un canal WebRTC.
  Hay hasta siete intentos iniciales en determinados fallos de anfitrión ausente.
- Ante errores de WebRTC, ofrece copiar el enlace y descargar Chrome o, si ya
  usa Chrome, Firefox desde Google Play o App Store. La detección es aproximada.
  Cambiar de navegador crea otra identidad. No prometas que resolverá un bloqueo.
  El juego no necesita cámara ni micrófono para intercambiar datos.
- Se usa STUN y se admite TURN opcional, mediante pulso-turn. TURN podría ayudar cuando no hay ruta
  directa. La suspensión del anfitrión requiere otra solución. No incluyas
  credenciales permanentes en el cliente público.

## Compilar y comprobar

En Windows, desde la raíz del repositorio, ejecuta en este orden:

```powershell
python build.py
node --check docs/assets/pulso10.js
node --check docs/sw.js
node test.mjs
git diff --check
```

Usa `python3` si corresponde al entorno. Las pruebas leen el JavaScript generado.
Para probar localmente ejecuta `python -m http.server 8000 --bind 127.0.0.1 --directory docs`
y abre http://127.0.0.1:8000/ en dos navegadores. Esa dirección solo sirve en el mismo equipo.

Cuando cambie la conexión, prueba la entrada normal, el regreso del anfitrión
desde segundo plano y la conservación del código. Para comparar una VPN,
cambia una sola variable por prueba. Verifica en móviles reales cuando sea
posible. Los enlaces de tienda se probaron con identificadores simulados.
Los antiguos botones de simulación de `?pruebas=1` se retiraron en v2.31.

## Versiones y publicación

1. Trabaja en `Update` salvo indicación distinta. Distingue entre hacer un
   commit local, subir la rama y publicar el juego.
2. Para cambiar la versión, revisa `build.py` (build y equivalencias de versiones),
   `src/main.js`, `README.md` y las comprobaciones de `test.mjs`. Conserva el
   reconocimiento de versiones anteriores. Regenera y revisa `docs/`.
3. Si se solicita publicar, verifica el remoto y los cambios entrantes. Sube
   `Update` e integra los cambios en `main`, desde donde Pages sirve `docs/`.
   Evita sobrescribir trabajo remoto. Si Git devuelve 403, comprueba la cuenta
   activa y el acceso del conector de GitHub al repositorio.
4. Comprueba que el JavaScript servido por Pages coincide con la compilación
   probada. Un HTTP 200 puede seguir entregando la versión anterior. Informa
   del commit remoto, enlace público, pruebas realizadas y limitaciones pendientes.
