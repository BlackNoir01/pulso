# Pulso v2.3

En «Unirme a una sala», escribe el código y elige «Probar conexión sin entrar». Si falla, puedes copiar el informe para comparar dispositivos y redes.

[ Jugar en GitHub Pages ](https://blacknoir01.github.io/pulso/)

Trivia social multijugador con un anfitrión y dispositivos conectados mediante PeerJS y WebRTC. Las invitaciones y QR usan la URL actual, incluida la ruta /pulso/. No requieren ChatGPT Sites. La señalización pública de PeerJS y STUN siguen siendo servicios externos; la conexión entre ciertas redes puede requerir TURN.

## Desarrollo
- `src/`: lógica editable.
- `client/`: base compilada con bibliotecas y recursos.
- `docs/`: distribución estática que publica GitHub Pages (main).
- `Pulso_v2.2.md`: documentación histórica, UX/UI y reglas.
- `python3 build.py`: regenera la distribución web y el Worker histórico.
- `node test.mjs`: pruebas de la lógica (ejecutar después de build).
- `python3 -m http.server 8000 --directory docs`: prueba local.
