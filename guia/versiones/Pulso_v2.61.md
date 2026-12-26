# Pulso v2.61

El banco conserva 5.605 fichas. Para editar una categoría, sigue la [guía del banco](../../src/questions/README.md). La baraja intercala temas, respuestas y formas de preguntar. Puede pedir identificar una obra por su argumento, comparar fechas o deducir una dirección. Las exclusiones y el historial siguen asociados a la ficha original.

## Entrar y salir

En **Unirme a una sala**, pulsa **Escanear QR** y apunta al código del anfitrión. Revisa el código y entra con tu nombre. La cámara requiere HTTPS o localhost y permiso del navegador. Puedes escribir el código si no hay cámara o prefieres denegar el permiso.

El lector usa [jsQR 1.4.0](https://github.com/cozmo/jsQR) con licencia Apache 2.0 incluida en el archivo. Procesa los fotogramas localmente y extrae el código sin abrir enlaces.

Al pulsar **Cerrar sala**, el anfitrión envía un aviso a los participantes conectados. Quienes lo reciben vuelven al inicio. Una desconexión o el cierre de una pestaña puede impedir la entrega del aviso. Se conserva la recuperación ante cortes.

## Verificación local

- Compilación y comprobaciones de sintaxis de los scripts del juego, el lector y el service worker.
- `node test.mjs --variedad` verifica las 45 combinaciones de categoría y dificultad. Compara diez partidas de 100 rondas por combinación con una mezcla simple. Cuenta coincidencias consecutivas de las dos primeras palabras. Esta medida no detecta todas las similitudes de significado.
- En Edge se probó la actualización desde v2.6, la denegación del permiso y la lectura de un QR de sala mediante una cámara simulada. Se comprobó la entrada, el inicio de partida y el regreso al inicio al cerrar la sala. Queda pendiente probar el enfoque y la lectura con cámaras físicas.
