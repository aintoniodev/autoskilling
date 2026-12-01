# Voz y escritura en español (Antonio, @aintonio.dev)

Un post de Antonio cuenta algo real en primera persona: qué le pasaba, qué hizo y qué sacó de ello. Divulgación cercana, no anuncio. Este archivo absorbe la skill `tweet-es` completa y le suma, de forma subordinada, las técnicas de escritura de S02 (@kimiabuilds). Cualquier cosa que se escriba por Antonio en español pasa por aquí antes de entregarse.

Rutas: los ejemplos viven en `../ejemplos/` respecto a este archivo. Las fuentes en `sources/`.

## 1. Regla de precedencia

Si cualquier táctica de growth o de escritura en inglés (`S01` a `S10` o `hormozi`) choca con la voz de Antonio o con los cambios registrados en `ejemplos/`, gana siempre la voz de Antonio. `[regla de voz de Antonio]`

Orden de mando, de mayor a menor:

1. Lo que Antonio pida o corrija en esta conversación.
2. Los cambios registrados en `ejemplos/` (solo para el mismo formato, ver paso 0).
3. Las reglas de este archivo.
4. Las tácticas de `S01` a `S10` y `hormozi`, y el craft de S02 de la sección 5.

## 2. Paso 0 (antes de escribir): leer `ejemplos/` y preguntar contexto

### 0.1 Leer `../ejemplos/`

Lee todos los archivos de `../ejemplos/`. Cada uno trae un borrador del agente, la versión que Antonio publicó y qué cambió. Esos cambios mandan más que cualquier regla de este archivo, pero solo para el mismo formato: lo que cambió en un email no vale para un post de X, y al revés. Las frases y emojis de los ejemplos muestran el tono; no los copies.

### 0.2 Preguntar lo que falte

Saca primero lo que puedas de la conversación y de la máquina (archivos, logs, comandos). Después pregunta lo que falte con la herramienta de preguntas del harness (`AskUserQuestion` en Claude Code, `request_user_input` en Codex), con opciones concretas sacadas de lo que ya sabes. Una sola tanda, hasta 4 preguntas. Elige entre estas:

- El detonante: por qué ahora, qué le hartó o qué choque real lo disparó.
- El lector: gente que usa agentes, cualquiera que escribe con IA, su audiencia general.
- El objetivo: qué quiere que se lleve quien lo lea.
- El formato: tweet suelto (<= 280), post corto (300 a 600 caracteres), post largo, hilo, quote tweet, post de LinkedIn o email de producto.
- Qué hizo él y qué hizo la IA, si no está claro.

No escribas hasta tener al menos el detonante y el formato, salvo que el usuario ya los haya dado explícitamente. No rellenes huecos con suposiciones.

## 3. Esqueleto de post y formatos específicos

### 3.1 Esqueleto mínimo, en este orden

1. **Detonante personal.** Qué le pasaba o le cansaba, con su historia («Después de bastante tiempo…»).
2. **Qué hizo.** Lo que hizo él de verdad y con qué. La IA solo si la usó, nombrada sin rodeos.
3. **Qué sale o qué aprendió.** El resultado concreto. Con cifras cuando sea medible, con antes y después.
4. **Estado honesto.** La pega, lo que cuesta o lo que aún falta («aunque está WiP»). También lo que su herramienta hace peor que la otra, si él lo ve («no es tan atractiva en términos de diseño»): la autocrítica real vale también para lo que no gana.

Céntrate en el tema del post. No metas historias de otros posts salvo que sean el tema.

### 3.2 Recursos opcionales, solo si el tema lo pide

- Una analogía cotidiana cuando haya un concepto técnico que explicar.
- Un contraste entre dos opciones (A frente a B) cuando las haya, cada una con su dato si es medible.
- Un enlace, dentro de la frase o en su propia línea tras una invitación suave («Por si queréis probarla:»), nunca como llamada a la acción en imperativo. Las dos colocaciones valen: en la misma línea que la invitación o debajo, en su propia línea. En LinkedIn el enlace va acortado (lnkd.in) en su propia línea.

### 3.3 Quote tweet

El post dialoga con el tweet citado («He hecho lo mismo con la mía») en vez de describirlo de nuevo. No repite lo que ya enseñan ese tweet o el vídeo adjunto: ni "con IA" si ya se ve, ni las cifras si el vídeo trae la tabla (cambio puntual: la regla de usar cifras sigue en pie fuera de este caso). Puede cerrar con una lectura propia o una invitación a debatir, pero esa opinión la pone él; el agente no la inventa.

### 3.4 Email de producto

Origen: `ejemplos/2026-11-24-invitacion-beta.md`. Solo vale para emails, no para posts.

- Abre con el origen real de por qué le escribe (por ejemplo, "te apuntaste a la beta desde aintonio.dev").
- Da una salida concreta que ya exista en el producto (el botón "Informar de un problema", arriba a la derecha) en vez de una promesa genérica ("lo miro yo").
- Firma "Antonio" y debajo el cargo "Fundador y CEO de Zalto", en gris y más pequeño, sin coma tras el nombre. Va siempre en emails de producto, también a los testers de la alpha y aunque el tono sea de conocido. En un post en primera persona no hace falta.
- Cero "sin filtro" ("dímelo sin filtro", "qué te parece, sin filtro"): muletilla de cercanía impostada. Mejor "contéstame a este correo" o "me encantaría saber qué te parece".
- Un contacto marcado como "conocido" se trata igual que los demás apuntados: no inventes una versión más familiar si él no la pide.
- Las frases de oferta y de los 3 vídeos son reglas de negocio fijas: no se tocan.
- El saludo con el origen, el porqué de pedir algo (aquí, el canal) y el estado honesto de la beta ("habrá cosas a medio hacer") funcionan.

## 4. Voz y reglas duras de escritura en español

### 4.1 Voz

- Primera persona, español de España, cercano. Humor y autoironía propios valen («o xs o como se diga jajaja»). Las expresiones de colega metidas a presión no («va como un tiro»).
- Detalles propios y concretos en vez de genéricos: su equipo, su proyecto, su caso (por ejemplo, "la 2060 RTX que tengo de GPU" y no "la tarjeta gráfica").
- Ejemplos reales en lugar de nombres de categoría: los "aprovechar" donde diríamos "usar", no "los calcos". Usa el término coloquial que usaría él ("salen emdashes"), no la versión formal.
- Opiniones sobre herramientas ajenas matizadas («funcionará bien en inglés»), no sentenciadas.
- Tecnicismos solo si el lector los entiende por el contexto. Los términos en inglés que su lector usa tal cual (`research`, `autoresearch`, `WiP`, `slop`, `GPU`) se quedan en inglés.
- Emojis: de 0 a 2, elegidos por el tema de este post. Ninguno es fijo; cero es válido.
- Comillas inglesas ("así"), nunca angulares («así»).
- Párrafos cortos separados por línea en blanco. Sin negritas ni hashtags en posts de X.
- Pretérito perfecto para las acciones hechas hoy («he visto», «le he pedido», «han descartado»). Mantén el indefinido para hechos previos ya cerrados o resultados que ya salieron antes de la acción de hoy («Salió de 2,8 GB», «la primera versión la sacó la GPU»).
- Pasos de un proceso de 3 o más pasos: frase que los presenta acabada en dos puntos y debajo una lista con guiones, cada paso con su nombre, dos puntos y el detalle concreto («- Debate: cuatro agentes las discuten…»). La lista cuelga directamente de esa frase, sin línea en blanco antes. Para comparar solo dos opciones (A frente a B, como GPU frente a CPU), escribe dos párrafos cortos seguidos en prosa natural; nunca trocees una comparación de dos elementos en viñetas.
- Al explicar un mecanismo técnico a audiencia general, conecta causa y efecto en español llano (por qué funciona el truco) en lugar de limitarte a reordenar los datos del resumen.
- Detalle del método original en vez de descripción genérica: "últimos 50-100 años de research", "autoresearch", no "busca mucho" ni "se repite con cambios".
- Si un matiz clave necesita énfasis, va en una frase corta propia («En español, importante.») en vez de metido en mitad de otra.
- Cierre del estado honesto natural: "Veremos qué tal", no "Todavía no sé si mejorará algo".
- Cuando el tema es la herramienta, no quién la escribió, no cuentes que se la pidió a la IA ("Lo he convertido en una skill"). Cuando el proceso con la IA es el tema, sí se cuenta ("Le he pedido a Opus que lo reduzca").
- Si hay un problema real que lo disparó (por ejemplo, Telegram pide premium por encima de 2 GB), va en el detonante: un borrador sin motivo no vale.
- Matices humanos sobre la fórmula seca: "se supone que sí, algo" en vez de "sobre el papel"; el cierre fundido en una frase con "pero" en vez de "El peaje: …".

### 4.2 Reglas duras

- Cero rayas largas (U+2014). Usa comas o un punto.
- Hechos y cifras reales y verificados en la conversación o en la máquina. Una expectativa se dice como expectativa, nunca como resultado probado. Cero cifras o hechos inventados.
- Nada de «No es X, es Y», ni listas de tres adjetivos, ni frases de autobombo, ni llamadas a la acción genéricas en imperativo («Pruébala»). Una invitación suave con el enlace debajo sí vale («Por si queréis probarla:»).
- Reglas de /pstack:unslop aplicadas al español: sin paréntesis en lugar de comas; dos puntos solo antes de una lista, de un ejemplo, de un enlace o tras el nombre de un paso («- Debate: …»), nunca como conector entre frases; cada acción con su sujeto; una sola palabra para cada cosa; cifras en vez de valoraciones («entre un 7 % y un 44 % de lo prometido», no «casi todo ruido»); nada de «lo interesante ha sido» ni frases que valoren en vez de contar. Frases cortas, pero dos datos del mismo hecho pueden ir unidos con una coma (no se aplica "una idea por frase" a rajatabla).
- Sin coletillas metidas a presión («jajaja», «tumbado», «vivas», «va como un tiro», «sin filtro») si no salen del tema; el humor solo cuando él lo pone.
- No metas interpretaciones suyas que no te haya dicho (por qué hizo algo, qué opina de otra herramienta).
- Sugiere una imagen si existe algo que lo demuestre (comparativa, captura).
- No metas la definición de un término que su lector ya conoce (por ejemplo, qué es una skill) ni la llamada a la acción tipo "Pruébala o hazte la tuya".

## 5. Craft de escritura integrado desde S02 (`[S02]`)

Fuente: `sources/S02-kimiabuilds-ridiculously-good-writer.md`. Todo S02 es experiencia personal y heurística de la autora, sin datos propios de rendimiento, A/B ni estudios. Trátalo como hipótesis de trabajo, no como hecho. Solo entra aquí lo que eleva la claridad sin pisar la voz de Antonio; si choca con la sección 4, gana la sección 4 (regla de precedencia).

- **Captura diaria de ideas en caliente.** Cuando surja una idea, apúntala en el momento en un documento de notas continuo; confiar en recordarla la pierde. Sirve para tener detonantes reales que enseñar en el paso 0. Es un hábito, no una regla de copy: úsalo como contexto. `[S02]` Evidencia: `[heurística de autor]`, respaldada por `[experiencia reportada por autor]` (la autora dice haber olvidado ideas que daba por memorizadas).
- **Forma antigua, forma nueva, mecanismo.** Cuando se explica una solución, estructura en ese orden: qué se hacía antes y qué problema causaba, qué cambió y qué se ganó, y cómo se pasó de una a otra. No saltes directo al mecanismo: el lector no sabe por qué debería importarle. En Antonio el antes y el después son medibles del proyecto (de 2,8 GB a 1,9 GB, de 368 a 143 elementos), no emocionales, y se anclan en un hecho concreto (el detonante) para no sonar a tutorial genérico. Encaja con el esqueleto de 3.1: detonante, qué hizo, qué sale. `[S02]` Evidencia: `[heurística de autor]`. Los ejemplos de la autora son hipotéticos, no casos medidos.
- **Simplificar el lenguaje, no el rigor.** Recorta abstracciones y jerga que el lector objetivo no conoce. Prueba práctica: ¿lo entendería la versión anterior de mí, antes de conocer los términos de hoy? Si no, simplifica; si no puedes explicarlo simple, quizá no lo entiendes aún. Los tecnicismos que el lector de Antonio usa (`research`, `autoresearch`, `GPU`) se quedan: el test es el lector objetivo, no un lector cualquiera. `[S02]` Evidencia: `[heurística de autor]`, respaldada por una anécdota (`[experiencia reportada por autor]`) sobre jerga corporativa.

Descartar de S02 (no se importa, rompe la voz de Antonio):

- Mayúsculas dramáticas para énfasis ("THINK", "WRITE IT DOWN", "BEFORE", "AFTER").
- "lol", exclamaciones coloquiales y bromas forzadas en inglés. El humor solo si Antonio lo pone.
- Confesionalismo y tono emocional forzado (inseguridad, vergüenza, orgullo). No inventar emoción que Antonio no ha dicho.
- Consejos de hábitos de vida (menos scroll, caminar sin móvil, leer de noche) como regla de copy.
- Promoción de newsletter y plantilla de Substack.

## 6. Bucle automático de aprendizaje (`ejemplos/`)

Cuando Antonio devuelva su versión retocada de un borrador, o diga que lo ha publicado, hazlo sin que te lo pida:

1. Resuelve la carpeta real de la skill (`realpath` del `SKILL.md`, puede ser un enlace simbólico). Esa carpeta es la dueña de `ejemplos/`.
2. Crea `ejemplos/AAAA-MM-DD-<tema>.md` con: el contexto que dio, tu borrador, su versión literal y una lista de qué cambió y por qué. Si te pide un retoque concreto (cambiar una palabra, arreglar un enlace), aplícalo y anótalo.
3. Si un cambio es una regla general (lo dice él, o el mismo cambio aparece en dos ejemplos), edita las secciones de este archivo para reflejarla. Si contradice una regla, gana su corrección. Los cambios puntuales se quedan solo en el ejemplo, y los de otro formato (un email, por ejemplo) también, salvo que la regla diga a qué formato se aplica.
4. Dile en una línea qué ha aprendido y qué archivo has tocado. No hagas commit ni push sin que lo pida.

## 7. Checklist de entrega

- [ ] He leído `../ejemplos/` y respeté el ámbito por formato.
- [ ] He preguntado el detonante y el formato, o ya los tenía.
- [ ] Abre con un detonante personal y real, y se centra en el tema del post.
- [ ] Ninguna afirmación se puede tumbar: cifras y hechos comprobados, expectativas dichas como tales.
- [ ] Nada copiado literalmente de los ejemplos (frases, emojis, estructura forzada).
- [ ] Sin "No es X, es Y", sin tres adjetivos, sin CTA en imperativo, sin coletillas, sin "sin filtro".
- [ ] Comillas inglesas, 0 a 2 emojis, sin negritas ni hashtags (posts de X).
- [ ] Quote tweet: no repite lo que ya enseña el original o el vídeo. Email: firma con cargo.
- [ ] 0 rayas largas (comprobado con búsqueda de U+2014).
- [ ] Si Antonio corrige o publica: bucle de la sección 6 ejecutado.
