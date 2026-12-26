# Pulso v2.5 · build 250

[Entrar al juego](https://blacknoir01.github.io/pulso/) · [Código](https://github.com/BlackNoir01/pulso)

La etiqueta `v2.42` identifica la base d448219. Esta edición incorpora los ajustes locales posteriores. Conserva el pulsador, el marcador, los modos, avatares, preguntas, premios, comodines, TV, enlaces, QR y controles de sonido y pantalla completa. Los jugadores siguen sin necesitar cuentas ni instalaciones.

## Partida en línea

En **Configurar partida → Reglas avanzadas**, el anfitrión elige la política para las nuevas conexiones. Para cambiarla para todos, elígela antes de compartir el código. Si alguien ya entró, conserva su canal hasta que se reconecte.

- **Automático** empieza por la ruta directa. Con el servicio habilitado intenta TURN tras un fallo de enlace individual. Los demás jugadores mantienen su ruta. Sin servicio configurado conserva las alternativas directas de v2.42.
- **Competitivo** usa solo rutas directas. Si no hay una ruta válida, cambia de red o vuelve a Automático.
- **Compatibilidad** requiere TURN. La configuración impide guardar esta opción mientras falte el endpoint. El primer intercambio de señalización permite descubrir la política, sin admitir al jugador hasta que se abra el canal requerido. Utiliza v2.5 en todos los dispositivos.

Toca las barras junto al nombre para ver el ping y el tipo de enlace. La aplicación usa la ruta elegida por ICE cuando el navegador ofrece estadísticas y, mientras tanto, el modo negociado. Mantén al anfitrión en primer plano. El bloqueo de pantalla no impide todas las suspensiones.

### Autoridad, identidad y precisión

GitHub Pages entrega archivos estáticos. PeerJS registra el código y transmite las ofertas y respuestas. STUN ayuda a descubrir rutas. WebRTC transporta los datos entre los navegadores, con retransmisión opcional. El Worker solo emite credenciales. No guarda partidas ni decide resultados.

`src/net.js` coordina canales, intentos, pulsaciones y recuperación. La respuesta de señalización anuncia la política. En una conexión TURN el invitado usa `iceTransportPolicy: relay`. `src/relay.js` permite que el anfitrión aporte rutas TURN para esa oferta sin cambiar los canales directos. Depende del manejo síncrono de ofertas de la versión incluida de PeerJS. Repite las pruebas híbridas si cambias esa biblioteca.

La identidad local por sala permite sustituir un canal anterior sin sumar otro jugador. El anfitrión conserva puntos, avatar, progreso y comodines, con una copia de sesión en la misma pestaña. Borrar datos, cambiar de navegador, entrar en modo privado o cerrar la sala puede impedir la recuperación. El código depende de que PeerJS permita registrarlo de nuevo.

El anfitrión mide el viaje de ida y vuelta con su propio reloj. Usa seis muestras como máximo, descartando las de más de diez segundos para la compensación. Tras tres muestras recientes descuenta la mitad de la mediana menos la mitad de la diferencia entre máximo y mínimo, con un mínimo de cero y un máximo de 15, 30 o 50 ms. Por defecto se descuentan 0 ms. La marca del jugador solo ayuda a sincronizar la vista. El anfitrión valida turno, señal de apertura, plazo y duplicados antes de descontar. El margen de empate se aplica al orden ajustado, sin añadir espera. Se conserva el cierre al pulsar todos los habilitados o vencer el plazo.

La asimetría de red, la pantalla, el sistema táctil y la carga del navegador afectan la precisión. Retrasar respuestas al ping de forma deliberada podría sesgar la estimación hasta el tope elegido. Para jugar sin ese ajuste, desactívalo.

### Diagnóstico

Abre **Detalles técnicos** para copiar el informe. No compartas capturas que incluyan enlaces de sala. El informe incluye versión, etapa, tiempos, códigos y tipos de ruta, sin candidatos completos, tokens ni identidades.

| Código | Qué comprobar |
| --- | --- |
| WEB-01/02, RED-01 | WebRTC, WebSocket y disponibilidad de red. |
| SIG-01 a 05 | Servicio, registro, sesión y configuración de señalización. |
| SALA-01 a 03 | Código, anfitrión visible y admisión. |
| ICE-01 a 05 | Negociación, rutas locales y remotas, respuestas a las comprobaciones. ICE-05 por sí solo no identifica el filtro responsable. |
| P2P-01/03/04 | Negociación, apertura del canal o pérdida del contacto. |
| TURN-01/02/03 | Servicio o analítica no disponibles, credenciales inválidas o caducadas, autorización rechazada. |
| TURN-04/05/06 | Cuota preventiva, fallo de retransmisión o exceso de solicitudes. |

TURN no sustituye a la señalización ni mantiene despierto al anfitrión. Comprueba primero que ambos tengan acceso a Internet.

## Cloudflare opcional y coste

**Se entrega desactivado.** No hay una garantía de coste cero al activarlo. La [tarifa de Realtime](https://developers.cloudflare.com/realtime/turn/faq/) incluye 1.000 GB gratuitos compartidos con SFU y cobra 0,05 USD por GB adicional de salida. Comprueba de nuevo la tarifa, el ciclo y las condiciones de tu cuenta antes de activar. No continúes si aparece una tarjeta, una suscripción o un compromiso de pago sin autorización.

El Worker consulta [GraphQL de TURN](https://developers.cloudflare.com/realtime/turn/analytics/) antes de emitir. Suma la salida TURN de toda la cuenta desde el día 1 del mes UTC, sin contar SFU. Con 50.000.000.000 bytes registrados deniega nuevas emisiones. También las deniega si falla la consulta o faltan permisos. Los datos pueden retrasarse, las solicitudes pueden coincidir y las credenciales ya emitidas siguen utilizables. El límite no es un corte de facturación. No se ha validado la consulta contra una cuenta de producción. Si la cuenta limita el intervalo de consulta, el servicio se cerrará preventivamente.

### Configuración tras autorizar el riesgo

1. En Cloudflare revisa la cuenta, **Billing** y el nivel de Workers. Mantén Workers Free. Si el objetivo exige cero riesgo, deja vacía la dirección en `src/relay.js` y omite los pasos siguientes.
2. En Realtime TURN crea una [clave exclusiva](https://developers.cloudflare.com/realtime/turn/generate-credentials/) para Pulso. Guarda su identificador y el token de generación en el gestor de secretos. Crea aparte un token restringido a la lectura de Account Analytics de esa cuenta.
3. En Workers & Pages crea un Worker de módulos con `turn/worker.mjs`. No uses el antiguo `src/server.js`. Configura la variable `ACCOUNT_ID`, deja `ENABLED=no` y añade como secretos cifrados `TURN_KEY_ID`, `TURN_TOKEN` y `ANALYTICS_TOKEN`. No pegues valores en el repositorio, el HTML, capturas o informes.
4. Configura dos [bindings de limitación de solicitudes](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) con espacios numéricos distintos y libres. Si el panel no permite añadirlos, configura el despliegue mediante la herramienta de Cloudflare con estos parámetros. Sin ambos bindings el Worker no emite credenciales.

```json
{
  "ratelimits": [
    {"name":"PER_IP","namespace_id":"25001","simple":{"limit":90,"period":60}},
    {"name":"TOTAL","namespace_id":"25002","simple":{"limit":240,"period":60}}
  ]
}
```

5. Publica el Worker y verifica que un POST desde el origen de Pages a `https://<worker>.<subdominio>.workers.dev/turn` devuelve TURN-01 mientras esté apagado. El filtro de origen reduce uso accidental desde otras webs. Un cliente externo puede falsificarlo. Los contadores por dirección y por ubicación de Cloudflare son aproximados y varias personas pueden compartir dirección. No registres peticiones ni respuestas con datos sensibles.
6. Con autorización, establece `ENABLED=yes`. Escribe únicamente la URL pública completa terminada en `/turn` en `turnEndpoint` de `src/relay.js`. Actualiza la caché y recompila. Comprueba en una sala de prueba las barras de un jugador directo y otro retransmitido. Comprueba también el rechazo de emisiones con el interruptor apagado.
7. En Realtime TURN revisa el gráfico de salida y en Billing el uso total de Realtime. Puedes repetir la consulta de `usage()` en el explorador GraphQL de Cloudflare con el token de lectura. Las alertas avisan, no bloquean cargos. Para suspender, pon `ENABLED=no`, revoca las credenciales y la clave desde Cloudflare si procede y vuelve a publicar con el endpoint vacío. Usa Automático o Competitivo.

Las credenciales duran 30 minutos, se solicitan de nuevo al negociar otra conexión TURN y no se guardan en caché ni en almacenamiento local. Si vence una asignación activa puede haber una interrupción mientras se recupera el canal. No hay renovación transparente garantizada. El endpoint recibe solo POST y responde con `no-store`.

## Instalación y juego local

En Android o escritorio pulsa **Instalar Pulso** o usa el menú del navegador. En iPhone abre Safari, toca Compartir y elige Añadir a pantalla de inicio. El manifiesto usa la ruta relativa de Pages, modo independiente, iconos adaptativos y color de fondo. El sistema decide cómo presenta el inicio. Se oculta la instalación cuando se detecta la ejecución independiente o el navegador notifica la instalación.

Abre con Internet y espera el aviso de disponibilidad. Vuelve sin red desde el mismo navegador o la aplicación instalada. Pregunta rápida muestra la respuesta y Con participantes la oculta. El ojo alterna la visibilidad. Los ajustes son independientes y se comparte el banco personalizado. Recargar pierde la partida local. La actualización espera hasta cerrar las ventanas de Pulso. El navegador puede eliminar la caché por falta de espacio.

## Mantenimiento y comprobación

Actualiza `build.py`, `src/main.js`, `test.mjs`, las referencias de `client/index.html` y `src/sw.js` al cambiar de versión. Aumenta el nombre de caché y las URL de recursos en cada publicación. Genera `docs/` desde las fuentes. Pages sirve esa carpeta de main.

```sh
python build.py
node --check docs/assets/pulso10.js
node --check docs/sw.js
node test.mjs
git diff --check
```

- **Edge local**. Actualización de la caché de v2.42 tras cerrar la pestaña, apertura sin red de ambas modalidades, Pregunta rápida, pantalla de participantes, manifiesto y comprobación de instalabilidad en perfil normal. Con señalización PeerJS y TURN temporales locales se comprobaron ruta directa, retransmisión forzada, sala híbrida y reingreso sin duplicado. Para el paso automático se simuló el bloqueo de candidatos directos. Se sustituyeron las direcciones de prueba solo en memoria.
- **Simulación en Node**. Reglas, 32 jugadores, tiempos, empate, protección del plazo, respuestas del Worker, cuota, caducidad indicada por TTL, indisponibilidad y recuperación de señalización.
- **Pendiente**. Cloudflare real, vencimiento durante una sesión real, redes restrictivas externas, 32 equipos físicos, instalación completa y lanzamiento desde el sistema, Android e iPhone físicos. No se ha medido una reducción de ICE-05 en producción.

Para volver a v2.42 crea una rama desde la etiqueta y revisa la distribución antes de publicar una reversión. Cambia también el identificador de caché para distinguir esa entrega. Evita sobrescribir el historial de main.
