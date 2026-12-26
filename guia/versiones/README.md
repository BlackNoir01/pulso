# Historial de Pulso

[Inicio](../../README.md) · [Instrucciones vigentes](../../AGENTS.md)

Las notas reflejan el comportamiento de cada versión en su fecha de publicación.

| Versión | Cambio principal |
| --- | --- |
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
