# Pulso v2.4
[ Jugar en GitHub Pages ](https://blacknoir01.github.io/pulso/)
## Jugar sin conexión
Abre el juego con internet y espera el aviso de disponibilidad en «Jugar sin conexión». Vuelve desde la misma dirección y navegador. La caché guarda el juego, no la partida.

- Pregunta rápida inicia el reloj al mostrar cada pregunta.
- Con participantes admite de 2 a 32 nombres. El reloj empieza al seleccionar a quien pulsó. Tras un fallo o al agotarse el tiempo elige otro nombre. Cada acierto suma 2 puntos, o 1 con ayuda. Los empates se mantienen.
- Al actualizar los recursos web, cambia la versión de caché en src/sw.js antes de compilar.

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
