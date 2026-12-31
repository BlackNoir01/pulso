# Historial de Pulso

[Inicio](../../README.md)

Las notas reflejan el comportamiento de cada versión en su fecha de publicación.

| Versión | Cambio principal |
| --- | --- |
| [2.7](#v27) | Controles del anfitrión y respuesta oculta |
| [2.65](Pulso_v2.65.md) | Actualizaciones y pantalla completa |
| [2.64](#v264) | QR de TV, cabecera y colores |
| [2.63](Pulso_v2.63.md) | TV, reconexión y zonas seguras |
| [2.62](#v262) | Entrada directa con QR |
| [2.61](Pulso_v2.61.md) | Lector de QR y cierre de sala |
| [2.6](Pulso_v2.6.md) | Interfaz y espera de conexión |
| [2.52](Pulso_v2.52.md) | Sincronización del pulsador |
| [2.51](Pulso_v2.51.md) | Cloudflare TURN |
| [2.5](Pulso_v2.5.md) | PWA instalable |
| [2.2](Pulso_v2.2.md) | Diseño y reglas iniciales |

## v2.64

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

## v2.62

- v2.62, build 262, commit `b37801f` en ambas ramas. Con nombre, leer el QR
  entra directamente. Sin nombre se conserva el código y se admite Intro.
  En Edge se verificaron ambos casos con cámara simulada, la actualización
  desde v2.61, la partida y el cierre de sala. Pasaron las pruebas de Node.

## v2.7

El anfitrión abre los pulsadores con el botón circular. Incorrecto pasa el turno y Omitir termina la pregunta. Ambos modos locales ocultan la respuesta al cambiar de pregunta.

En Edge se revisaron lectura y evaluación con un anfitrión simulado a 320, 360 y 430 px. Tras activar la caché nueva se recargó sin red una pestaña mientras otra conservaba v2.65. En Pregunta rápida se reveló la respuesta y se comprobó que la siguiente quedó oculta. Pasaron las pruebas de lógica y sintaxis. Queda probar una partida en móviles reales.

El menú y los controles de ronda usan teclas con relieve y respuesta al pulsar. Se reutilizan las fuentes e iconos locales. En Edge se comprobaron el menú a 360 px y los controles del anfitrión a 320, 360 y 430 px sin desbordamiento horizontal en los botones. Falta validar la sensación táctil en teléfonos.

La revisión de diseño unifica el lobby, las herramientas, las tarjetas, el marcador y los menús. Con participantes asigna avatares al registrar nombres y comparte reloj, evaluación y podio con online. Pregunta rápida mantiene la respuesta oculta y el avance manual.

En Edge se revisaron vistas simuladas del lobby, ajustes, anfitrión, jugador, TV y podio. Se probó una partida local de diez rondas con pausa, fallo, acierto, resultados y revancha. A 320 px con movimiento reducido se comprobó la actualización manual desde v2.65 con dos pestañas, la recarga sin red y los nombres largos. Quedan por validar en dispositivos reales la interacción táctil, los temas desbloqueables y una partida en red con TV.

Se retiraron las interrogaciones de las tarjetas y herramientas. En Edge a 360 px se abrieron y cerraron los 23 ajustes de los tres modos. Se conserva la ayuda general y las indicaciones dentro de cada ajuste.

Los tres modos comparten 43 ilustraciones de [Fluent Emoji de Microsoft](https://github.com/microsoft/fluentui-emoji/tree/1ffb34c752ecf5d402f04cfb4b392c77f57c54bc) en un WebP de 93.688 bytes. Licencia MIT en client/assets/settings-3d-license.txt. Se probaron en Edge los 23 accesos de configuración y las 15 categorías en pantallas simuladas de 320 y 360 px.

### Conexión de v2.7

Se reprodujo SIG-03 con dos instancias de Edge, tanto con el JavaScript de v2.65 como con el de v2.7. Al enviar ANSWER con campos propios se cerraba el WebSocket con 1008. Con la respuesta estándar se verificaron entrada, conservación del código al cambiar de pestaña e inicio de ronda. La versión se recibe en el tablero y una ruta incompatible se redirige por el canal de datos sin admitir al jugador. Si el canal inicial no llega a abrirse, el jugador aún no conoce la política y puede intentar TURN en Automático. El anfitrión sigue rechazando rutas incompatibles. Se probaron las redirecciones en simulación. Falta repetir TURN con el origen público autorizado.

Los comodines comparten ilustraciones y colores con la configuración. En Edge se revisó la vista online simulada a 600 px y, sin red a 320 px, se canceló y volvió a abrir el selector en ambos modos locales. Se verificó Primera letra y Correcto +1 con participantes.

La [revisión de preguntas de v2.7](Pulso_v2.7_preguntas.md) documenta las 15 categorías, las reglas de redacción, los comodines y las comprobaciones de las variantes.

La [guía de pantalla completa en la PWA](Pulso_v2.7_pwa.md) explica la apertura desde el icono, los límites del sistema y las pruebas en móviles.
