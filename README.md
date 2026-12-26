# Pulso v2.64

La aplicación instalada solicita pantalla completa. Si aún ves las barras del sistema, cierra todas las ventanas de Pulso y vuelve a abrirla desde el icono. En modo independiente, usa el botón de pantalla completa si el navegador lo admite. La visibilidad de las barras depende del dispositivo y del navegador.

En **Pantalla de TV**, escanea el QR grande desde otro dispositivo o copia el enlace para los espectadores. En **Configurar partida**, el icono y el color de modo, dificultad y categoría coinciden con la opción elegida.

La [v2.63](Pulso_v2.63.md) separa pregunta, estado, reloj y marcador en TV. En la aplicación instalada, los botones respetan las zonas seguras de la pantalla. Al cerrar la ventana del anfitrión, los jugadores disponen de un margen de reconexión antes de volver al inicio.

En **Unirme a una sala**, escribe tu nombre o usa el que tienes guardado. Pulsa **Escanear QR** para entrar directamente. Si escaneas primero, el código se conserva y puedes escribir tu nombre y pulsar Intro. También puedes ingresar el código manualmente. El lector procesa la imagen en tu dispositivo. Cuando el anfitrión pulsa **Cerrar sala**, los jugadores conectados vuelven al inicio. Consulta [los cambios y pruebas de la v2.61](Pulso_v2.61.md).

El banco incluye **5.605 preguntas** en 15 categorías. Cada categoría tiene al menos 100 preguntas por dificultad antes de las exclusiones personales. «Mis preguntas» conserva solo las que añadas.

Para editar el contenido abre [el archivo de cada categoría](src/questions/README.md). Pulso alterna formatos y espacia temas y respuestas repetidas incluso al elegir una sola categoría.

La v2.6 renueva la interfaz y simplifica la espera al crear, entrar o recuperar una sala. Si falla la conexión, abre **Detalles técnicos** para consultar el diagnóstico. Consulta [los cambios y pruebas](Pulso_v2.6.md).

[ Jugar en GitHub Pages ](https://blacknoir01.github.io/pulso/)
## Instalación y conexión

Usa **Instalar Pulso** o juega desde el navegador. En iPhone abre Safari, toca Compartir y elige Añadir a pantalla de inicio. Cierra todas las ventanas del juego al terminar para aplicar actualizaciones.

En **Configurar partida → Reglas avanzadas**, elige Automático, Competitivo o Compatibilidad. Toca las barras para consultar la ruta, el ping, su variación y la compensación. Las salas nuevas usan sincronización automática y compensación de hasta 50 ms. Se conservan las preferencias guardadas, incluido el ajuste desactivado.

La sincronización prepara la apertura común del pulsador con hasta 250 ms de anticipación en Automática o 450 ms en Precisa. El tiempo para pulsar sigue siendo de cinco segundos. Consulta [la guía de v2.52](Pulso_v2.52.md).

**TURN en v2.51** usa el Worker de Cloudflare de Pulso. Automático mantiene la ruta directa y prueba TURN cuando falla el enlace. Compatibilidad comprueba si se pueden obtener credenciales antes de guardar. El Worker deniega nuevas emisiones si falta la lectura de consumo o se registran 50 GB en el mes UTC. Consulta [la guía de operación](Pulso_v2.51.md).

## Jugar sin conexión
Abre el juego con internet y espera el aviso de disponibilidad en «Jugar sin conexión». Vuelve desde la misma dirección y navegador. La caché guarda el juego, no la partida.

- Pregunta rápida empieza con la respuesta visible y Con participantes la oculta. Toca el ojo para mostrarla o volver a ocultarla.
- Pregunta rápida permite jugar libremente, por rondas o contrarreloj. El anfitrión puede leer una ayuda por pregunta. Elegir rondas desde Libre activa Clásico.
- Con participantes admite de 2 a 32 nombres. El reloj empieza al seleccionar a quien pulsó. Tras un fallo o al agotarse el tiempo elige otro nombre. Cada acierto suma 2 puntos, o 1 con ayuda. Puedes activar una pregunta de desempate.
- Al actualizar los recursos web, cambia la versión de caché en src/sw.js antes de compilar.

Los dos modos locales guardan ajustes separados y comparten un banco local de preguntas personalizadas. Con participantes también hay equipos, muerte súbita, eliminación y premios especiales. No se miden pulsaciones, adelantos ni empates técnicos.

## Juego en línea

Pulso comprueba el acceso a la sala al volver al primer plano y reintenta la conexión con el mismo código. Mantén la pestaña del anfitrión visible. Si falla WebRTC al entrar, copia el enlace y ábrelo en otro navegador. En Android y iOS se ofrece una descarga oficial según el navegador detectado.

Trivia social multijugador con un anfitrión y dispositivos conectados mediante PeerJS y WebRTC. Las invitaciones y QR usan la URL actual, incluida la ruta /pulso/. No requieren ChatGPT Sites. La señalización pública de PeerJS y STUN siguen siendo servicios externos; la conexión entre ciertas redes puede requerir TURN.

## Desarrollo
- `src/`: lógica editable.
- `client/`: base compilada con bibliotecas y recursos.
- `docs/`: distribución estática que publica GitHub Pages (main).
- `Pulso_v2.2.md`: documentación histórica, UX/UI y reglas.
- `python3 build.py`: regenera la distribución web y el Worker histórico.
- `node test.mjs`: pruebas de la lógica (ejecutar después de build).
- `python3 -m http.server 8000 --directory docs`: prueba local.
