# Pulso v2.65

La PWA conserva el modo fullscreen del manifiesto y permite solicitar pantalla completa mediante un toque si el navegador admite la API. La zona que reserva Android alrededor de la cámara depende del dispositivo. En iOS se solicita una barra de estado translúcida.

El service worker comprueba que el HTML haga referencia al paquete esperado antes de activar la caché nueva. Los documentos abiertos siguen funcionando. El inicio muestra la opción de recargar cuando el controlador comunica una versión diferente. Si falla la descarga, la caché anterior sigue activa.

## Comprobaciones

- Compilación, sintaxis, pruebas de Node y revisión de diferencias.
- Edge con servidor local y caché de v2.64. Se comprobó el cambio a v2.65 tras la activación, la entrada y salida de pantalla completa y el inicio a 360 × 780.
- Con una revisión de prueba se actualizó una ventana desde el inicio mientras otra conservaba una pregunta. Se recargó sin red y se inició Pregunta rápida.
- Pendiente comprobar la franja de cámara en un Galaxy S24 físico, la barra de iOS y los tiempos de descarga con red móvil.
