# Pulso v2.52 · build 252

## Cómo elegir los ajustes

En Configurar partida → Reglas avanzadas hay tres decisiones independientes.

1. Mantén la conexión en Automático para que TURN solo intervenga cuando se necesite. Los ajustes del [Worker de Cloudflare](Pulso_v2.51.md) no cambian.
2. Empieza con sincronización Automática. Si el aviso llega tarde en algunos teléfonos, prueba Precisa. La preparación máxima antes del verde pasa de 250 a 450 ms. Desactivada permite comparar con la apertura al recibir la señal.
3. Empieza con 50 ms de compensación. Si hay dos barras amarillas (200–399 ms de ida y vuelta) y la conexión es estable, prueba 100 ms. El margen de empate sigue siendo independiente y se aplica a los tiempos ajustados.

Se respetan las preferencias anteriores, incluidos los límites de 15 y 30 ms. Si tenías la compensación desactivada, elige un límite para usarla. También puedes elegir 25 ms. Los modos de un solo teléfono no usan estos controles. Abre la misma versión en todos los dispositivos. Si aparece una anterior, cierra las ventanas de Pulso y vuelve a abrir con Internet.

## Qué ocurre al abrir

El anfitrión mide el tiempo de ida y vuelta con su reloj. Conserva hasta seis muestras de los últimos diez segundos. Tras las primeras tres muestras intenta medir cada 900 ms durante la lectura y antes del desempate, y cada 2,2 segundos en el resto de la partida. No reemplaza una medición pendiente hasta que pasen tres segundos. El teléfono estima la hora del anfitrión a partir de la muestra de menor latencia y mantiene el mismo desfase durante la apertura.

Para cada jugador habilitado se estima medio ping, más un margen de 32 ms en Automática o 75 ms en Precisa. Se suma la mitad de la variación hasta 40 ms o la variación completa hasta 90 ms, respectivamente. La variación es la diferencia entre el máximo y el mínimo recientes. Si aún no hay datos se estiman 100 ms de ida. Se elige el mayor tiempo de preparación dentro del límite del modo. Los espectadores, eliminados y participantes sin derecho a pulsar no aumentan la espera.

El anfitrión transmite el instante previsto. Cada dispositivo espera con su reloj sincronizado y muestra el verde, reproduce el sonido y solicita una vibración si el navegador lo permite. El anfitrión sigue validando turno, señal, pausa, plazo y duplicados. Una pulsación en rojo conserva la penalización. Una señal válida recibida antes de la apertura no se acepta. A los clientes antiguos se les envía la apertura al llegar el instante previsto.

Con tres muestras recientes se fija para cada jugador el descuento de esa ronda. Es la mitad de la diferencia entre ping mediano y variación, redondeada hacia abajo, entre cero y el máximo elegido. El dispositivo no declara su tiempo de reacción. El descuento no recupera pulsaciones fuera de plazo ni añade una espera para decidir el orden.

## Límites y comprobación

La sincronización no reduce el ping real. Las rutas asimétricas, una VPN, los cambios de red, la suspensión de pestañas, las pantallas y el procesamiento táctil pueden alterar los tiempos. Una demora estable provocada deliberadamente podría sesgar el descuento hasta su límite.

En Edge se probaron dos jugadores con WebRTC directo y después dos con Cloudflare TURN. Se introdujo retardo artificial en un canal y se midió el cambio de estado del navegador, sin medir físicamente la pantalla o el altavoz. En Precisa con límite de 100 ms y pulsaciones programadas se observó un empate técnico. Node cubre límites, pausas, desempates, estados anteriores y regresiones. Quedan por medir dispositivos físicos, incluida la VPN de Opera en la red del usuario.
