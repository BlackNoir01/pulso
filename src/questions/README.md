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
  "q": "Con una mano se pisan las cuerdas y con la otra se mueve el arco. ¿Qué instrumento se apoya entre el hombro y la barbilla y es más agudo que la viola?",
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
`#inicial` muestra la primera letra de la solución. `requires` condiciona la
pregunta a que haya un dato en la columna indicada. Cambiar el texto base
puede afectar al historial y a las exclusiones que usan ese texto como clave.

Los formatos derivados viven en [variety.js](../variety.js). Antes de añadir
una fila, comprueba que también sea válida al preguntar en sentido inverso,
al comparar fechas o al buscar elementos en común. Corrige las pistas de la
misma fila si cambias un dato relacionado.

## Comprobar cambios

Desde la raíz ejecuta `python build.py` y luego `node test.mjs --variedad`.
Revisa una partida con la categoría y la dificultad modificadas. Para publicar
recuerda actualizar la caché en `src/sw.js` y las URL en `client/index.html`.
El contenido de `docs/` se regenera automáticamente.
