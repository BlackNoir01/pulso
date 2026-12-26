# Pulso v2.51 · build 251

Esta versión conecta el juego al Worker `pulso-turn.blacknoir01-pulso.workers.dev/turn`. El código del Worker está en `turn/worker.mjs`. Se despliega por separado de GitHub Pages. Las instrucciones de esta página sustituyen la sección de activación de [v2.5](Pulso_v2.5.md).

## Conexiones

- **Automático** comienza con PeerJS, WebRTC y STUN. Si el anfitrión responde y transcurren ocho segundos de comprobaciones ICE sin respuestas, entradas ni pares exitosos, se intenta TURN para ese jugador. Si hay actividad en las rutas alternativas se respeta el tiempo de negociación habitual. Ante un fallo del Worker se vuelve a probar la conexión directa.
- **Competitivo** solo usa el enlace directo. No solicita credenciales para entrar.
- **Compatibilidad** comprueba la emisión de credenciales al seleccionarla. Si falla, se bloquea el guardado de ese modo. Elige Automático para seguir jugando. Las pruebas de disponibilidad no garantizan que el navegador y la red puedan alcanzar el retransmisor.

Elige la política antes de compartir la sala. Los canales anteriores siguen conectados. El anfitrión puede tocar las barras para consultar la ruta y el ping. Los ajustes de compensación de v2.5 no cambian. Las credenciales temporales se piden de nuevo al renegociar. Si vencen durante una partida puede haber una interrupción.

## Operación de Cloudflare

En Workers & Pages abre **pulso-turn → Settings → Variables and Secrets**. Deben existir las variables ACCOUNT_ID y ENABLED y tres secretos cifrados. TURN_TOKEN y TURN_KEY_ID pertenecen a la clave exclusiva de Pulso. ANALYTICS_TOKEN requiere únicamente Account Analytics Read en la cuenta de Pulso. Para crearlo abre [Tokens de API](https://dash.cloudflare.com/profile/api-tokens), crea un token personalizado con ese permiso y guarda el valor como secreto directamente en el Worker. No lo envíes por chat ni lo guardes en Git.

Conserva los bindings PER_IP y TOTAL de 90 y 240 solicitudes por minuto respectivamente. Son límites por ubicación, no globales. La comprobación de origen solo admite el origen de Pages y no autentica a cada jugador. Las respuestas no se almacenan en caché. El Worker debe rechazar peticiones sin estadísticas válidas, con secretos ausentes o con ENABLED distinto de yes.

Consulta la salida mensual de TURN en [Cloudflare Realtime Analytics](https://developers.cloudflare.com/realtime/turn/analytics/) y el consumo compartido con SFU en Billing. El Worker consulta la salida de TURN de toda la cuenta desde el día 1 UTC antes de emitir. A partir de 50.000.000.000 bytes registrados responde TURN-04. Los datos pueden retrasarse y los accesos de 30 minutos emitidos anteriormente no se revocan automáticamente. [La tarifa](https://developers.cloudflare.com/realtime/turn/faq/) incluye 1.000 GB compartidos y cobra 0,05 USD por GB adicional. No hay garantía de coste cero.

Para suspender nuevas emisiones cambia ENABLED a no y guarda el despliegue. Para una revocación de emergencia revisa las credenciales y la clave en Realtime TURN. Usa Automático o Competitivo para continuar. Para una retirada permanente deja vacío turnEndpoint en src/relay.js, cambia la versión de caché y recompila.

## Comprobación

Ejecuta las pruebas del README. En una sala vacía elige Compatibilidad y verifica la disponibilidad. Guarda, entra desde otro navegador y comprueba TURN en las barras. Repite con Automático desde una red restrictiva y otra con conexión directa. No publiques códigos de sala, direcciones, tokens ni capturas de las respuestas del Worker.
