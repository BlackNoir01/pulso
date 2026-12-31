# Pulso 2.7 en la pantalla de inicio

## Qué cambia al instalar

El [manifiesto](../../client/manifest.webmanifest) ya solicitaba `display: fullscreen`. El juego usa el modo que concede el sistema. Al iniciarse desde el icono instalado, Pulso oculta el botón de pantalla completa en la cabecera compartida. En una pestaña compatible, el botón permite entrar y salir manualmente. Instalar la PWA desde una pestaña no cambia el tipo de esa ventana.

La [guía de diseño de PWA de web.dev](https://web.dev/learn/pwa/app-design/#fullscreen_experience) explica qué barras puede retirar Android. Si el sistema no admite el modo solicitado, puede abrir la aplicación en modo independiente. Los gestos del usuario y las políticas del teléfono pueden volver a mostrar barras. [La API manual](https://developer.mozilla.org/en-US/docs/Web/API/Element/requestFullscreen#security) necesita una acción del usuario. No se invoca al cargar. No se necesita acceso a notificaciones ni a la cámara para calcular los márgenes.

En iPhone, [Apple explica cómo abrir un sitio como app](https://support.apple.com/es-es/guide/iphone/iphea86e5236/ios). El modo de [barra translúcida](https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariHTMLRef/Articles/MetaTags.html) permite extender el contenido bajo los indicadores cuando iOS lo admite. La PWA carece de un control para obligar al sistema a ocultarlos. Hay [diferencias documentadas entre versiones de WebKit](https://bugs.webkit.org/show_bug.cgi?id=301994).

## Cómo se leen los márgenes

[El HTML](../../client/index.html) mantiene `viewport-fit=cover` y `black-translucent`. El color de arranque y de las superficies del sistema que aceptan color ahora coincide con el morado superior de Pulso. [El tema](../../src/theme.css) recoge los cuatro valores CSS `env(safe-area-inset-*)` que proporciona el navegador. Cambian con la orientación. El fondo puede ocupar todo el espacio disponible. La cabecera, los diálogos y el aviso de fin de sala respetan esos márgenes. Un valor cero indica que el navegador no comunica una reserva adicional en ese borde. La aplicación no recibe la forma exacta de la cámara ni puede pintar fuera del área que le asigna el sistema. Véase la [guía de WebKit sobre zonas seguras](https://webkit.org/blog/7929/designing-websites-for-iphone-x/).

## Comprobación en el teléfono

- En Android, abre el sitio en Chrome, elige instalar y arranca desde el icono. Para probar la compilación sin publicarla, Chrome permite [reenviar por USB el puerto local del equipo](https://developer.chrome.com/docs/devtools/remote-debugging/local-server/#case-2-set-up-port-forwarding-through-usb-for-your-android-device). Reenvía el puerto 8000 a `127.0.0.1:8000` del equipo y entra por `http://localhost:8000/` en Chrome del teléfono.
- En iPhone, usa una dirección HTTPS de confianza con la compilación que deseas comprobar. En Safari elige Compartir → Añadir a pantalla de inicio. Activa «Abrir como app web» si se ofrece. Las direcciones locales del equipo no apuntan al equipo desde el teléfono.
- En ambos, comprueba el arranque desde el icono, los indicadores superiores, la posición del código de sala y la posibilidad de cerrar ayuda y guardar ajustes en ambas orientaciones. Prueba a salir y volver a la app. Para verificar futuras actualizaciones usa «Buscar actualizaciones» y «Actualizar ahora» al terminar la partida.

## Pruebas realizadas

En Edge con movimiento reducido se comprobaron los botones y la ayuda en seis disposiciones simuladas. Se revisaron los ajustes de Pregunta rápida con Dynamic Island en vertical y horizontal. El botón de una pestaña normal permitió entrar y salir de pantalla completa. En dos pestañas se simuló la transición de caché 2.7-8 a 2.7-9 y se probó la recarga sin red manteniendo la partida de la otra pestaña. Queda comprobar el comportamiento de las barras del sistema en Android e iPhone físicos.
