# Presentación del diario de tuitai en X (abre un hilo con un tweet por versión)

## Contexto

- tuitai es el proyecto de Antonio para entrenar un modelo que escriba tweets en español de España que suenen a persona. Replica lo que hizo poseljacob en inglés: un LoRA pequeño sobre Inkling-2-Mini que suena más a persona que Opus 5.5.
- El diario es un hilo en X con un tweet por hito. Cada tweet lo escribe el propio modelo, se publica sin retocar y lleva la versión entre corchetes. El primero es v0, el modelo base sin entrenar.
- Antonio eligió el tweet de v0 y preguntó si antes debía ir algo que explicara el hilo. Pidió esa presentación con esta skill.
- Formato: tweet que abre el hilo. El de v0 va como respuesta.
- No hubo tanda de preguntas (la sesión venía de un resumen de contexto). El agente supuso el detonante (el resultado de poseljacob), no mencionó a poseljacob con @ y dejó fuera que el código lo escriben agentes de Claude. Dio dos versiones y avisó de las tres suposiciones.

## Borrador del agente

Corta (276 caracteres):

He empezado tuitai, un modelo que aprenda a escribir tweets en español de España que suenen a persona. Lo mismo que hizo poseljacob en inglés.

En este hilo iré dejando un tweet por cada hito, escrito por el propio modelo y sin retocar. Debajo va el primero, v0, sin entrenar.

Larga:

poseljacob ha conseguido que un LoRA pequeño sobre Inkling-2-Mini escriba tweets en inglés que suenan más a persona que los de Opus 5.5.

He empezado tuitai para intentar lo mismo en español de España.

En este hilo iré dejando un tweet por cada hito, desde v0 hasta que escriba con mi voz. Los escribe el propio modelo y los publico sin retocar, con la versión entre corchetes.

Debajo va el primero, v0, el modelo base sin entrenar. Veremos qué tal.

## Versión de Antonio

Eligió la larga y dijo "hecho" sin pasar cambios, así que se toma como publicada tal cual. Debajo, como respuesta, el tweet de v0:

[v0] arranco tuitai, un modelo que escribe tweets en español que suenen a persona real. este va sin entrenar

## Qué cambió y por qué

- Nada en el texto.
- Prefirió la larga a la de 280 caracteres. Para abrir un hilo que va a durar semanas, contar de dónde viene la idea (poseljacob, Opus 5.5) y las reglas del diario (sin retocar, versión entre corchetes) pesó más que caber en un tweet.
- No corrigió ninguna de las tres suposiciones (detonante, sin @ a poseljacob, sin mencionar a los agentes).
