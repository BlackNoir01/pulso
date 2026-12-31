# Editar las preguntas de Pulso

Cada categoría tiene un JSON. Por ejemplo, abre [Música](musica.json),
[Animales](animales.json), [Cultura general](cultura-general.json) o
[Fútbol](futbol.json). Guarda el archivo en UTF-8.

## Añadir una pregunta

Agrega un objeto a la lista `questions`, separado con coma del anterior.
Usa 0 para Fácil, 1 para Media y 2 para Difícil. Por ejemplo, en Música

```json
{
  "level": 0,
  "q": "¿Qué instrumento de arco se apoya en el hombro y es más agudo que la viola?",
  "a": "Violín",
  "wrong": ["Violonchelo", "Contrabajo", "Viola"],
  "hint": "La cuerda más aguda suele afinarse en mi.",
  "kind": "instrumentos"
}
```

Escribe una pregunta breve que tenga una sola respuesta incluso sin mostrar
las alternativas. Incluye tres respuestas incorrectas distintas y una pista
que ayude a deducir la solución. `kind` es opcional y sirve para espaciar
preguntas con una mecánica similar. Las fichas de Visuales usan también `image`.

## Corregir un dato compartido

Busca el nombre en `groups`. Cada tabla indica el orden de sus datos en
`columns`. Corrige el valor en `rows` o añade una fila con el mismo número de
campos. Una cadena vacía indica un dato ausente. Conserva el orden de las
columnas, ya que una fila alimenta varias preguntas y sus variantes.

Cada elemento de `patterns` indica la dificultad (`level`), el texto base
(`ask`) y la columna de la respuesta (`answer`). Las columnas empiezan en 0.
`#` y `#0` indican la primera, `#1` la segunda y así sucesivamente.
En algunas claves antiguas aparece `#inicial`. Se conserva para el historial.
No lo uses en una pregunta nueva. `requires` condiciona la pregunta a que
haya un dato en la columna indicada. Cambiar el texto de `ask` puede afectar
al historial y a las exclusiones. Para cambiar solo la redacción de una
ficha individual, conserva `q` y añade `prompt`.

[El catálogo](../catalog.js) genera la clave estable y los distractores.
En [variety.js](../variety.js), `oralQuestion` prepara la pregunta visible,
la posible segunda redacción y la pista. Si cambia la columna de respuesta,
`target` indica de qué columna salen la solución y los distractores.
`presentations` enumera todas las formas que pueden salir en una partida.

## Criterios para jugar con reloj

- Lee el texto en voz alta. Pide un solo dato y especifica la obra, el lugar o la fecha que lo hacen inequívoco. Procura usar 16 palabras o menos. Las pruebas admiten hasta 24 palabras y 120 caracteres.
- Evita enumerar opciones, dar iniciales, pedir cálculos entre datos o depender de la posición de símbolos en una cuadrícula. Reserva los distractores para «4 alternativas».
- Prueba la pista y la primera letra por separado. La pista debe aportar otro dato. Una respuesta de un solo carácter queda expuesta con el comodín de inicial.
- En Visuales, las claves `flag:0` a `flag:105` apuntan a un atlas de 10 columnas y 11 filas, de izquierda a derecha. Cada celda mide 160 × 120 píxeles. Conserva los índices al editar una bandera y actualiza la caché si tocas el atlas.
- Consulta los [ejemplos y las referencias de la revisión](../../guia/versiones/Pulso_v2.7_preguntas.md).

## Comprobar cambios

Desde la raíz ejecuta `python build.py` y luego `node test.mjs --variedad`.
Revisa una partida con la categoría y la dificultad modificadas. Para publicar
recuerda actualizar la caché en `src/sw.js` y las URL en `client/index.html`.
El contenido de `docs/` se regenera automáticamente.
