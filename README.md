# Pulso v2.7

Trivia multijugador para jugar con amigos en línea o desde un solo teléfono.

**[Jugar en GitHub Pages](https://blacknoir01.github.io/pulso/)** · [Historial de versiones](guia/versiones/README.md) · [Editar preguntas](src/questions/README.md)

## Actualizar y usar toda la pantalla

Pulso busca cambios al abrirse, al recuperar la conexión y al volver al primer plano. En el inicio puedes pulsar **Buscar actualizaciones** y después **Actualizar ahora**. Solo se recarga esa ventana. Termina la partida antes de recargar. Si aún ves la v2.65, abre Pulso con Internet y vuelve a cargar cuando termine la descarga.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) puede tardar hasta diez minutos en publicar. La descarga al dispositivo viene después.

Al abrir Pulso desde su icono instalado, la aplicación solicita pantalla completa automáticamente y oculta el botón manual. En una pestaña se conserva ese botón si el navegador admite la API. No se pide permiso para leer notificaciones.

- **Android.** En los navegadores compatibles se ocultan la barra de estado y la de navegación. Si un Galaxy reserva una banda negra, revisa [el ajuste del recorte de la cámara](https://www.samsung.com/in/support/mobile-devices/how-to-use-camera-cutout-in-galaxy-smartphones/).
- **iPhone.** En Safari usa Compartir → Añadir a pantalla de inicio y activa «Abrir como app web» si aparece. iOS controla los indicadores de estado. Pulso extiende el fondo detrás de ellos cuando el sistema lo permite y mantiene los controles en la zona segura.

Consulta la [guía de pantalla y pruebas en móviles](guia/versiones/Pulso_v2.7_pwa.md).

## Cómo jugar

En línea, pulsa **Abrir pulsadores** tras leer la pregunta. **Incorrecto** pasa el turno y **Omitir** termina la pregunta para todos.

En **Pantalla de TV**, escanea el QR grande desde otro dispositivo o copia el enlace para los espectadores. En **Configurar partida**, el icono y el color de modo, dificultad y categoría coinciden con la opción elegida.

La [v2.63](guia/versiones/Pulso_v2.63.md) separa pregunta, estado, reloj y marcador en TV. En la aplicación instalada, los botones respetan las zonas seguras de la pantalla. Al cerrar la ventana del anfitrión, los jugadores disponen de un margen de reconexión antes de volver al inicio.

En **Unirme a una sala**, escribe tu nombre o usa el que tienes guardado. Pulsa **Escanear QR** para entrar directamente. Si escaneas primero, el código se conserva y puedes escribir tu nombre y pulsar Intro. También puedes ingresar el código manualmente. El lector procesa la imagen en tu dispositivo. Cuando el anfitrión pulsa **Cerrar sala**, los jugadores conectados vuelven al inicio. Consulta [los cambios y pruebas de la v2.61](guia/versiones/Pulso_v2.61.md).

El banco incluye **5.587 preguntas** en 15 categorías. Cada categoría tiene al menos 100 preguntas por dificultad antes de las exclusiones personales. «Mis preguntas» conserva solo las que añadas.

Las preguntas se pueden jugar sin leer las alternativas. En Visuales se reconocen banderas, objetos y escenas en lugar de recorrer cuadrículas. Consulta el [análisis del banco y las pruebas](guia/versiones/Pulso_v2.7_preguntas.md).

Para editar el contenido abre [el archivo de cada categoría](src/questions/README.md). Pulso alterna formatos y espacia temas y respuestas repetidas incluso al elegir una sola categoría.

La v2.6 renueva la interfaz y simplifica la espera al crear, entrar o recuperar una sala. Si falla la conexión, abre **Detalles técnicos** para consultar el diagnóstico. Consulta [los cambios y pruebas](guia/versiones/Pulso_v2.6.md).

## Instalación y conexión

Usa **Instalar Pulso** o juega desde el navegador. En iPhone abre Safari, toca Compartir y elige Añadir a pantalla de inicio.

En **Configurar partida → Reglas avanzadas**, elige Automático, Competitivo o Compatibilidad. Toca las barras para consultar la ruta, el ping, su variación y la compensación. Las salas nuevas usan sincronización automática y compensación de hasta 50 ms. Se conservan las preferencias guardadas, incluido el ajuste desactivado.

La sincronización prepara la apertura común del pulsador con hasta 250 ms de anticipación en Automática o 450 ms en Precisa. El tiempo para pulsar sigue siendo de cinco segundos. Consulta [la guía de v2.52](guia/versiones/Pulso_v2.52.md).

**TURN en v2.51** usa el Worker de Cloudflare de Pulso. Automático mantiene la ruta directa y prueba TURN cuando falla el enlace. Compatibilidad comprueba si se pueden obtener credenciales antes de guardar. El Worker deniega nuevas emisiones si falta la lectura de consumo o se registran 50 GB en el mes UTC. Consulta [la guía de operación](guia/versiones/Pulso_v2.51.md).

## Jugar sin conexión
Abre el juego con internet y espera el aviso de disponibilidad en «Jugar sin conexión». Vuelve desde la misma dirección y navegador. La caché guarda el juego, no la partida.

- Ambos modos ocultan la respuesta al empezar cada pregunta. Toca el ojo para mostrarla o volver a ocultarla.
- Pregunta rápida permite jugar libremente, por rondas o contrarreloj. El anfitrión puede leer una ayuda por pregunta. Elegir rondas desde Libre activa Clásico.
- Con participantes admite de 2 a 32 nombres. Cada nombre recibe un avatar aleatorio que conserva en la revancha. El reloj empieza al seleccionar a quien pulsó. Tras un fallo o al agotarse el tiempo elige otro nombre. Cada acierto suma 2 puntos, o 1 con ayuda. Puedes activar una pregunta de desempate.
- Al actualizar los recursos web, cambia la versión de caché en src/sw.js antes de compilar.

Los dos modos locales guardan ajustes separados y comparten un banco local de preguntas personalizadas. Con participantes también hay equipos, muerte súbita, eliminación y premios especiales. No se miden pulsaciones, adelantos ni empates técnicos.

## Juego en línea

Pulso comprueba el acceso a la sala al volver al primer plano y reintenta la conexión con el mismo código. Mantén la pestaña del anfitrión visible. Si falla WebRTC al entrar, copia el enlace y ábrelo en otro navegador. En Android y iOS se ofrece una descarga oficial según el navegador detectado.

Trivia social multijugador con un anfitrión y dispositivos conectados mediante PeerJS y WebRTC. Las invitaciones y QR usan la URL actual, incluida la ruta /pulso/. No requieren ChatGPT Sites. La señalización pública de PeerJS y STUN siguen siendo servicios externos; la conexión entre ciertas redes puede requerir TURN.

## Desarrollo
- `src/`: lógica editable.
- `client/`: base compilada con bibliotecas y recursos.
- `docs/`: distribución estática que publica GitHub Pages (main).
- `guia/versiones/Pulso_v2.2.md`: documentación histórica, UX/UI y reglas.
- `python3 build.py`: regenera la distribución web y el Worker histórico.
- `node test.mjs`: pruebas de la lógica (ejecutar después de build).
- `python3 -m http.server 8000 --directory docs`: prueba local.
