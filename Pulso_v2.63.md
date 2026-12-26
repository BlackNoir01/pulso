# Pulso v2.63

- **Sala**. El aviso de salida se cierra con la X o a los 6,5 segundos. Cerrar sala envía el aviso directamente. Si desaparece el anfitrión, los clientes que ya recibieron un tablero regresan al inicio tras cuatro respuestas consecutivas de sala inexistente. Otros errores interrumpen la cuenta. La duración depende de la red y de cuándo se ejecute el navegador.
- **Televisor**. En horizontal, la pregunta y el marcador se muestran lado a lado con paneles separados para el estado y el reloj. En vertical, el marcador pasa debajo. Se alternan grupos de seis posiciones cada ocho segundos. Se conserva el podio final.
- **Configuración**. Los iconos reflejan el modo, la dificultad y la categoría individual seleccionados.
- **PWA**. Se oculta el control de pantalla completa en modo independiente. Los márgenes usan las zonas seguras que comunica el dispositivo.

## Pruebas locales

Pasaron la compilación, las comprobaciones de sintaxis, `node test.mjs` y la revisión de espacios de Git. La prueba de red simula también una interrupción entre respuestas de sala inexistente y mantiene los siete intentos para una entrada inicial.

En Edge se comprobó la actualización desde v2.62, la entrada con dos jugadores, el cambio de icono de Clásico a Equipos, la vista TV en 1280 × 720, 844 × 390 y 375 × 812, el reloj, la salida explícita y ambas formas de cerrar el aviso. Recargar conservó el código y permitió recuperar la sala. Tras cerrar la ventana del anfitrión el jugador volvió al inicio en unos 27 segundos en una prueba.

Se simuló el modo independiente y se midieron los botones superiores con márgenes de 59 y 40 píxeles arriba y 59 píxeles a ambos lados en horizontal. Queda pendiente la prueba en teléfonos físicos con recortes de pantalla y en televisores reales. Si el sistema suspende la aplicación, la detección puede retrasarse.
