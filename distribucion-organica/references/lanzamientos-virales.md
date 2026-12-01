# Lanzamientos virales: vídeo directo, coreografía en X y métricas reales

Playbook operativo para planificar, producir y distribuir un lanzamiento en X (con vídeo o demo directa) y en canales tech, pensado para un solo-founder con presupuesto cercano a cero.

## Cómo leer este archivo

Fuentes: `[S01]` (Ryan, distribución 101), `[S07]` (Ganimate, lanzamiento viral en X), `[S09]` (@kidpakerot resumiendo a16z), `[S10]` (Borja Pérez, how to gain traction).

Grados de evidencia usados en cada regla:

- `[heurística de autor]`: consejo del autor sin dato que lo sustente. Hipótesis a testear, no ley.
- `[heurística de ponente]`: equivalente de lo anterior para consejos que `[S09]` atribuye a partners de a16z (paráfrasis de un tercero, no cita literal).
- `[experiencia reportada por autor]`: lo que el autor cuenta que le pasó. Sin auditoría externa.
- `[reportado por autor / fuente secundaria a16z]`: cifra o caso atribuido por un tercero que resume a a16z. No contrastado.
- `[dato verificable, no verificado aquí]`: hecho comprobable en principio (p. ej. aritmética de ejemplo o enlace público), pero no comprobado en la extracción.
- `[síntesis operativa]`: combinación mía de varias fuentes. Nunca es una fórmula validada con A/B.

Aviso general de sesgo:

- `[S07]` es de un proveedor que vende el servicio que recomienda (vídeo + curación de creadores de pago). Sus cifras son autoinformadas.
- `[S09]` es de segunda mano: un tercero parafrasea a partners de a16z, que hablan de empresas con capital y audiencia previa.
- `[S10]` es evidencia de un solo autor con tres productos B2C, con sesgo de supervivencia, y rechaza ser un framework ("Framework no hay").

Ninguna de las tres es un estudio. Todo lo que sigue es material de partida para experimentos propios.

---

## 1. Por qué ir directo con vídeo o demo en vez de PR tradicional

### 1.1 No pedir permiso (show, don't pitch)

| # | Regla | Fuente | Evidencia |
|---|-------|--------|-----------|
| 1.1.a | Un vídeo de lanzamiento no necesita permiso del programa, la sección o el op-ed de nadie. Se publica en tu canal. | `[S09]` | `[heurística de autor]` (a16z New Media, vía resumen) |
| 1.1.b | En IA, "show, don't pitch": la PR tradicional puede ser lenta y "sanitized"; una demo enseña el producto funcionando. | `[S09]` | `[heurística de autor]` (Bryan Kim, vía resumen) |
| 1.1.c | Caso Manus: demo reel de 4 minutos publicado en X y YouTube con más de medio millón de vistas. | `[S09]` | `[reportado por autor / fuente secundaria a16z]` |
| 1.1.d | El comprador de productos de IA (founders, ingenieros, inversores) bloquea anuncios y no lee prensa del sector ni cold email; la puerta abierta son las cuentas que ya sigue. | `[S07]` | `[experiencia reportada por autor]` |
| 1.1.e | Para ir directo hay que ser interesante: la gente confiere señal, no las marcas. | `[S09]` | `[heurística de autor]` (a16z New Media, vía resumen) |
| 1.1.f | Un lanzamiento empieza bastante antes de publicar; no hace falta audiencia enorme, ni campañas de pago, ni salir primero en Product Hunt, pero sí pensar cómo llegarán los primeros usuarios antes de terminar de construir. | `[S10]` | `[heurística de autor]` |

Lectura para un solo-founder:

- "Ir directo" no significa "sin red". Sin una cuenta con algo de audiencia, el vídeo directo se queda en unos cientos de vistas (`[S07]`, `[heurística de autor]`). La parte barata de este capítulo es el vídeo propio; la parte cara es la confianza previa.
- El caso Manus es de una empresa con atención previa y capital. No lo uses como expectativa de resultado.
- Contradicción aparente con `[S10]`: `[S09]` desaconseja contar con prensa y marca como motor de crecimiento, y `[S10]` no desprecia prensa/comunidades pero exige medir uso real. Se concilian: la atención externa es combustible puntual, la tracción se mide por uso (ver sección 4).

### 1.2 Las 3 funciones del vídeo y el producto en el primer tercio

Según `[S07]`, el vídeo de lanzamiento cumple tres funciones a la vez:

1. **Frenar el scroll.** El primer frame es el gancho, no un logo. `[heurística de autor]`
2. **Transmitir el mensaje a alguien sin contexto tras un solo visionado.** Los productos de IA son difíciles de explicar. `[heurística de autor]`
3. **Retener.** Mostrar el producto pronto, cortar lo lento, que cada segundo se gane el siguiente. `[heurística de autor]`

Regla asociada: **mostrar el producto dentro del primer tercio del vídeo**. `[S07]`, `[heurística de autor]`.

Razón que da el autor: "si la gente se va en el segundo cinco, ningún creador lo salva", y un buen creador no arriesga la confianza de su audiencia con un vídeo débil. `[heurística de autor]`

### 1.3 Nota de rigor sobre qué contiene `[S07]` y qué no

- `[S07]` **NO contiene un guion plano a plano** ni fases temporales detalladas del vídeo. Contiene una arquitectura de funciones (las 3 de arriba), dos reglas de ritmo (producto en el primer tercio, primer frame como gancho) y un calendario de distribución del día de lanzamiento.
- Cualquier división por segundos que veas más abajo es mía (`[síntesis operativa]`), no del autor.
- `[S07]` no nombra ningún caso de cliente verificable: solo agregados sin auditar (ver sección 3.2).

---

## 2. Estructura práctica de vídeo de lanzamiento lean (60 a 90 s para solo-founder)

`[síntesis operativa a partir de S01, S07 y S09]`. No es una fórmula verificada con A/B. Es un esqueleto razonable para producir con captura de pantalla y sin presupuesto, que respeta las reglas de las tres fuentes y que deberías testear contra tus propias retenciones.

Principios de entrada, con su fuente:

| Principio | Fuente | Evidencia |
|-----------|--------|-----------|
| Los primeros 3 segundos de un vídeo son visuales y presentación, no solo palabras; fondo/montaje limpio y texto en pantalla que refuerce el hook. | `[S01]` | `[heurística de autor]` |
| El packaging merece cerca de 50/50 con el contenido, no 5/95. | `[S01]` | `[experiencia reportada por autor]` |
| Primer frame como gancho, no un logo; el producto en el primer tercio. | `[S07]` | `[heurística de autor]` |
| Contar toda la historia en un par de minutos. | `[S09]` | `[heurística de autor]` (a16z New Media, vía resumen) |
| Enseñar el producto haciendo lo que hace de verdad: grabación de pantalla real, sin intro ni logo. | `[S10]` | `[heurística de autor]` |

### Esquema temporal

| Tramo | Qué pasa en pantalla | Reglas que lo sostienen |
|-------|----------------------|-------------------------|
| **0 a 3 s** | Gancho visual: el problema reconocible o el resultado final ya en pantalla real. Sin logo, sin "hola, he construido esto". Texto breve en pantalla que refuerce. | `[S01]` 3 segundos y empaquetado limpio; `[S07]` primer frame como gancho; `[S10]` el primer frame ya enseña el resultado |
| **Primer tercio (3 a 25 s)** | El producto real en uso: una sola funcionalidad, la mejor, haciendo el trabajo. Nada de diapositivas abstractas. | `[S07]` producto en el primer tercio; `[S10]` grabación de pantalla real, una pieza una idea; `[S09]` show, don't pitch |
| **Medio (25 a 65 s)** | Contraste antes/después con un caso concreto real: la tarea manual o el resultado sin el producto frente al resultado con él. Cifras solo si las has medido tú; si no, no las pongas. | `[S07]` afirmar un resultado y empezar por lo que alguien deja de tener que hacer; `[S10]` "lo que ganas tú" antes que "lo que hemos hecho" |
| **Cierre (65 a 90 s)** | Estado real del producto (beta, gratis, waitlist o abierto) e invitación clara y única a la acción. Sin hype. | `[S10]` una forma clara de levantar la mano; `[S07]` anunciar una sola cosa |

### Reglas de producción complementarias

| # | Regla | Fuente | Evidencia |
|---|-------|--------|-----------|
| 2.a | Subtítulos y que se entienda sin sonido: así lo va a ver casi todo el mundo. | `[S10]` | `[heurística de autor]` |
| 2.b | Una pieza, una idea. Si una demo enseña seis funcionalidades, nadie recuerda ninguna. | `[S10]` | `[heurística de autor]` |
| 2.c | Variantes cortas derivadas del vídeo largo (un problema, una funcionalidad, un resultado) sirven como material para las oleadas del día D. | `[S10]` | `[heurística de autor]` |
| 2.d | Terminar el vídeo antes del día D (el autor dice 3 días para que cuentas deseadas puedan planificar; para un solo-founder, el equivalente es tenerlo cerrado antes de avisar a nadie). | `[S07]` | `[heurística de autor]` |
| 2.e | El vídeo de lanzamiento de una funcionalidad puede ser "una grabación de pantalla y ya". | `[S10]` | `[experiencia reportada por autor]` |
| 2.f | Contar la misma historia en todas partes: vídeo, post del founder y cada post de creador. Elegir antes la historia (¿qué piensa quien ve esto?); "this looks cool" no es historia. | `[S07]` | `[heurística de autor]` |

Tensión a resolver con test propio:

- `[S09]` pide "toda la historia en un par de minutos" y `[S10]` pide menos de 30 segundos por pieza. Se resuelve por formato: pieza larga (60 a 90 s, historia completa, canal principal y YouTube) más piezas cortas de una idea para oleadas y respuestas. No hay evidencia de cuál rinde más.

---

## 3. Coreografía de lanzamiento en X (48 h antes, Día D, 48 h después)

### 3.1 Preparación (hasta 48 h antes y las semanas previas)

| # | Regla | Fuente | Evidencia |
|---|-------|--------|-----------|
| 3.1.a | Lista pequeña y afilada de builders creíbles, no un pico de influencers. Dar acceso temprano a builders creíbles; los picos de tráfico de influencers rara vez convierten. | `[S09]` (Bryan Kim) | `[heurística de autor]` (vía resumen) |
| 3.1.b | Una lista curada, pequeña y afilada, gana a una grande y aleatoria. Mejor menos apuestas, más grandes, en la audiencia correcta; "more money doesn't mean more views". | `[S07]` | `[heurística de autor]` |
| 3.1.c | Las vistas más baratas suelen venir de una cuenta pequeña con la audiencia correcta; el número de seguidores no decide. | `[S07]` | `[experiencia reportada por autor]` |
| 3.1.d | Un puñado de personas que entienden el producto vale más que una lista enorme de contactos con el mismo mensaje. | `[S10]` | `[heurística de autor]` |
| 3.1.e | Avisar a la red la semana anterior, no la misma mañana; el autor dice 50 personas o más. Dar a cada persona una tarea concreta, no "apoya el lanzamiento". | `[S07]` | `[heurística de autor]` |
| 3.1.f | Beta con un grupo pequeño: ensayo general para ver dónde se atasca la gente, quiénes son los más activos (futuros testimonios) y llegar el día D "con 30 personas dentro" en vez de desde cero. El 30 es ilustrativo, no un benchmark. | `[S10]` | `[heurística de autor]` |
| 3.1.g | No lances a una sala vacía: siembra tú la primera actividad para que el primer usuario encuentre algo vivo. | `[S10]` | `[heurística de autor]` |
| 3.1.h | No aparezcas solo cuando necesitas algo: "si la primera conversación es para pedirle que te comparta, llegas tarde". | `[S10]` | `[heurística de autor]` |
| 3.1.i | No mandes un copy para pegar. Da ángulo y material (enlace, captura, vídeo corto, frase), no guion; si cinco cuentas publican las mismas palabras, parece campaña. | `[S10]`, `[S07]` | `[heurística de autor]` |
| 3.1.j | Los mensajes importantes, uno a uno y personalizados. "Escribes a veinte y te responden cuatro": cuenta con que la mayoría no contesta. | `[S10]` | `[experiencia reportada por autor]` (orden de magnitud, sin método) |
| 3.1.k | Tener reservas el día anterior por si un rival lanza justo antes (si lanza la misma semana: ir primero o esperar un par de semanas según su tamaño). | `[S07]` | `[heurística de autor]` |
| 3.1.l | Etiquetar si hay pago: "People forgive paid. They don't forgive hidden." | `[S07]` | `[heurística de autor]` |
| 3.1.m | El día antes, entrar como usuario nuevo en navegador limpio (registro, email de bienvenida, enlaces, pagos, analítica): "el hype solo se gasta una vez". | `[S10]` | `[heurística de autor]` |

Tabla de segmentación de contactos (literal de `[S10]`, `[heurística de autor]`):

| Grupo | Quiénes son | Qué se les pide |
|-------|-------------|-----------------|
| Beta users | Ya han probado el producto | Avisarles primero, sin pedir que compartan: "ya está abierto y ya" |
| Comunidad | Te sigue, participa contigo o está cerca del proyecto | Contexto y material para que compartan si quieren |
| Cuentas relevantes | Personas o medios cuya audiencia encaja | Mensaje personalizado y, si procede, acceso anticipado |
| Amigos del proyecto | Gente que sabes que va a querer ayudarte | Una tarea concreta en la ventana de lanzamiento |

Adaptación a solo-founder con presupuesto cercano a cero (`[síntesis operativa a partir de S07, S09 y S10]`):

- Pagar a creadores (`[S07]`) normalmente queda fuera de presupuesto. El equivalente barato es acceso anticipado a pocos builders creíbles (`[S09]`) más amigos del proyecto y beta users (`[S10]`).
- Si no hay red previa de 50 personas, el trabajo de las semanas previas es construirla participando y ayudando en comunidades (`[S10]`, `[heurística de autor]`). No hay atajo en ninguna de las fuentes.
- Los casos de `[S07]` y `[S10]` presuponen producto con un comprador identificable en X (founder/ingeniero/inversor) o un loop de compartición nativo (B2C). Para B2B puro, `[S10]` admite que "las herramientas para empresas rara vez se comparten".

### 3.2 Día D

Advertencia de rigor antes de nada:

- Las afirmaciones de `[S07]` sobre cómo reparte X los posts (grupos de gente que interactúa con el mismo contenido), sobre las señales de bots que hunden el alcance y sobre la jerarquía quote > reply > like están `[reportado por autor]` sin auditoría ni prueba. Trátalas como hipótesis a testear, no como mecánica verificada del algoritmo.
- Las cifras de `[S07]` (74 millones de vistas acumuladas en vídeos hechos por el autor; 200K+ vistas orgánicas en lanzamientos propios "before any paid push") son `[reportado por autor]`, sin desglose, sin clientes nombrados y sin auditoría externa. El propio artículo de `[S07]` capturó 4.297 vistas, 84 likes y 132 bookmarks, lo que contrasta con esa promesa (`[dato verificable]` capturado de la plataforma).

Secuencia operativa (`[síntesis operativa a partir de S07 y S10]`):

| Momento | Acción | Fuente | Evidencia |
|---------|--------|--------|-----------|
| Antes de publicar | Avisar primero a los más cercanos (beta, usuarios activos), sin pedir que compartan. | `[S10]` | `[heurística de autor]` |
| Hora H | Publicar el post principal en tu canal con una sola cosa que anunciar: qué has hecho, para quién, qué consigue y dónde probarlo. Las otras novedades van en el hilo. | `[S07]`, `[S10]` | `[heurística de autor]` |
| Misma ventana | Que la red actúe a la vez: el momento importa. Hipótesis del autor: los primeros 20 minutos deciden si lo ven desconocidos. | `[S07]` | `[heurística de autor]` (sin prueba externa) |
| Misma ventana | DMs a gente que tiene el problema, usuarios anteriores y cuentas relevantes. "Unos pocos mensajes con contexto funcionan mejor que cien idénticos." | `[S10]` | `[heurística de autor]` |
| Primera hora | Responder tú mismo a cada comentario. | `[S07]` | `[heurística de autor]` |
| Oleada 2 (unas horas después) | Una demo concreta (pieza corta de una idea). | `[S10]` | `[heurística de autor]` |
| Oleada 3 (más tarde) | Un caso de uso, un resultado o la reacción de un usuario. | `[S10]` | `[heurística de autor]` |
| Quotes con contexto nuevo | Citar el post propio o de otros con un ángulo o dato nuevo, no repetir el post. | `[S07]` (quote > reply, hipótesis), `[S10]` (cada pieza da razón nueva) | `[heurística de autor]` |
| Hilo técnico de seguimiento | Debajo del post: detalles, otras novedades, decisiones técnicas. | `[S07]` | `[heurística de autor]` |
| Todo el día | Agenda libre: contestar, arreglar, hablar con usuarios, entrar a las conversaciones si alguien importante lo comparte. | `[S10]` | `[heurística de autor]` |

Reglas de contenido del post principal:

- Empezar por lo que alguien deja de tener que hacer, no por lo que construiste (`[S07]`, `[heurística de autor]`).
- Si un colega no puede repetirlo en una frase, reescribir (`[S07]`, `[heurística de autor]`).
- Post anclado sobre un dolor real con vídeo del producto funcionando (post de lanzamiento de ATSKiller) (`[S10]`, `[experiencia reportada por autor]`).
- Un lanzamiento que se rompe y no se puede arreglar por agenda llena es un error evitable (`[S10]`, `[experiencia reportada por autor]`).

### 3.3 Después del Día D (hasta 48 h y la primera semana)

| Momento | Acción | Fuente | Evidencia |
|---------|--------|--------|-----------|
| Día 1 | Observar antes de concluir: qué entra, qué se rompe, qué preguntas salen. Contestar y arreglar bloqueos. | `[S10]` | `[heurística de autor]` |
| Día siguiente | Primera oleada de seguimiento con números, aprendizajes o cómo ha ido. | `[S10]` | `[heurística de autor]` |
| Días 2 y 3 | Volver a distribuir con algo nuevo (demo de la funcionalidad que más interés generó, caso de uso, pregunta repetida, resultado de un usuario); no repetir el post. | `[S10]` | `[heurística de autor]` |
| 48 h | Puntuar a cada creador o ayudante y repetir con los cuyos posts viajaron. | `[S07]` | `[heurística de autor]` |
| Días 3 a 7 | Empujar lo que funciona: "si encuentras una fuente de tracción, exprímela". | `[S10]` | `[heurística de autor]` |
| Siempre | Convertir lo que pasa en piezas (reacción buena = testimonio, pregunta repetida = demo, uso inesperado = post) y pedir permiso antes de usar mensajes o capturas de nadie. | `[S10]` | `[heurística de autor]` |

### 3.4 Tácticas virales en consumer AI y dev-tools

Fuente: `[S09]` (Bryan Kim, vía resumen). Los ejemplos son `[reportado por autor / fuente secundaria a16z]` y no están contrastados.

| Táctica | Ejemplo citado | Evidencia |
|---------|----------------|-----------|
| Hackathon que produce una demo viral | ElevenLabs: hackathon donde Gibberlink (dos IAs hablando) despegó en redes | `[reportado por autor / fuente secundaria a16z]` |
| Reto público para romper el agente | Genspark: retos para romper su Super Agent con pool de $10.000 para los fallos | `[reportado por autor / fuente secundaria a16z]` |
| Hackathon a escala récord | Bolt: aspirar al récord Guinness de mayor hackathon con premio de $1 millón | `[reportado por autor / fuente secundaria a16z]` |
| Demos raras hechas por un builder | Contratar un builder como head of growth para hacer demos raras con opción de viral | `[heurística de autor]` (Bryan Kim, vía resumen) |
| Acceso temprano a builders creíbles | Antes que picos de influencers que no convierten | `[heurística de autor]` (Bryan Kim, vía resumen) |

Lectura para solo-founder:

- Los premios de $10.000 y $1 millón y los hackathons de escala récord requieren capital. Lo que sí es gratis: ser tú mismo el builder que hace demos raras con tu producto (`[S09]`) y abrir un reto público sin premio económico (sin evidencia de que funcione sin premio).
- Estos casos son de empresas con financiación; hay sesgo de supervivencia. Úsalos como inspiración de formato, no como previsión de resultados.
- El propio texto de `[S09]` recuerda que "every marketing channel sucks right now" para consumer AI: la ventana de cualquier táctica es temporal.

### 3.5 Canales complementarios: HN, Product Hunt y comunidades

La postura difiere entre fuentes y conviene verla en tensión:

| Fuente | Postura | Evidencia |
|--------|---------|-----------|
| `[S09]` | Un pico de TechCrunch o Hacker News sube la dopamina más que la adquisición; no contar con prensa ni marca como motor. | `[heurística de autor]` (Andrew Chen, vía resumen) |
| `[S10]` | Product Hunt, HN, Reddit, LinkedIn, X, TikTok, comunidades y newsletters son canales válidos según dónde habla ya la gente con el problema; "no todos los productos tienen que estar en todos los canales". | `[heurística de autor]` |

Cuándo aportan usuarios reales y cuándo solo dopamina (`[síntesis operativa a partir de S09 y S10]`):

| Aportan usuarios reales cuando... | Solo dopamina cuando... |
|-----------------------------------|--------------------------|
| El producto es una dev-tool o encaja con la audiencia técnica del canal (`[S10]`: herramienta de developers en X, HN, Reddit o comunidad técnica). | Se publica por costumbre o por ego sin saber qué usuario se espera encontrar ahí (`[S10]`: "sé por qué lanzo en cada canal y qué tipo de usuario espero"). |
| Una comunidad pequeña y afilada encaja con el cliente ideal ("2.000 personas correctas valen más que 100.000 impresiones", ilustrativo). | El pico trae visitas que no usan el producto (el ejemplo de `[S10]`, 2.000 visitas y casi ningún activo frente a 100 visitas con 30 que vuelven, es hipotético). |
| Mides después qué canal trae gente que usa el producto, no solo visitas (`[S10]`). | Solo se mide el pico de visitas, sin ver activación (`[S09]`, dopamina frente a adquisición). |
| Hay buena preparación: producto probado, no vacío, listo para el pico (`[S10]`). | El producto se rompe o está vacío cuando llega el pico (`[S10]`, hype que solo se gasta una vez). |

Regla práctica sin evidencia dura: elegir un canal principal y hacer "mucho ruido en un sitio que importa" antes que repartir el mismo mensaje por diez (`[S10]`, `[heurística de autor]`; coincide con `[S09]`, una o dos plataformas bien hechas antes de ramificar).

---

## 4. Post-lanzamiento y métricas reales

### 4.1 Un lanzamiento bueno no se mide por impresiones

| # | Regla | Fuente | Evidencia |
|---|-------|--------|-----------|
| 4.1.a | Visitas, likes, registros e impresiones cuentan parte de la historia, pero ninguno demuestra tracción por sí solo. Pregunta: ¿qué hizo la gente después de llegar? | `[S10]` | `[heurística de autor]` |
| 4.1.b | Cuatro capas: atención (impresiones, visitas), activación (¿completan la acción principal?), retención (¿vuelven?), referral o revenue. | `[S10]` | `[heurística de autor]` |
| 4.1.c | "Reach is not buyers": un lanzamiento puede dar millones de vistas y no vender nada. Planificar hacia atrás desde el resultado (registros, llamadas, ronda). | `[S07]` | `[heurística de autor]` |
| 4.1.d | Elegir una métrica pegada al valor (completar un análisis, una transacción, seguir usándolo semanas después); cuanto más cerca del valor, más difícil engañarse con números gordos. | `[S10]` | `[heurística de autor]` |
| 4.1.e | Retención: "un lanzamiento fuerte puede tapar una mala retención durante unos días"; "retener es lo más difícil de todo". | `[S10]` | `[heurística de autor]` |
| 4.1.f | Arreglar retención antes de escalar adquisición; paid y loops virales funcionan con engagement. Retención por cohortes con mes 1 como 100 %. | `[S09]` | `[heurística de ponente]` (Chen, Jordan, vía resumen) |
| 4.1.g | La viralidad no es efecto de red: sin valor añadido, los hits virales pueden "flame out". | `[S09]` | `[heurística de ponente]` (vía resumen) |
| 4.1.h | Prueba final: imaginar que mañana dejas de publicar (ni DMs, ni campañas). ¿Seguiría pasando algo? Si todo se para, aún dependes de distribución externa. | `[S10]` | `[heurística de autor]` |

### 4.2 Qué medir (solo-founder, sin equipo de datos) 

`[síntesis operativa a partir de S10 y S09]`, no un estándar validado:

| Señal | Qué contar | Por qué (fuente) |
|-------|------------|------------------|
| Activación | Porcentaje de visitantes que completan la acción principal del producto (la que da valor) | `[S10]` capa 2 |
| Vuelta en semana 2 | Cuántos de los que activaron en la semana 1 vuelven a usarlo en la semana 2 (adaptar la definición de "volver" a tu caso) | `[S10]` capa 3; `[S09]` cohortes |
| Feedback accionable | Preguntas repetidas, pasos en los que nadie termina, uso inesperado; patrón de cinco personas distintas sobre el mismo problema | `[S10]` ("si diez personas te preguntan dónde está un botón, mueve el botón"; "cinco personas distintas señalan el mismo problema") |
| Calidad por canal | Usuarios activos por canal, no visitas | `[S10]` post-mortem |

Umbrales: ninguna fuente da un umbral numérico fiable para solo-founders. `[S09]` cita referencias de escala (DAU/MAU, LTV/CAC) que son `[reportado por autor / fuente secundaria a16z]` de empresas grandes, y `[S10]` dice explícitamente que no hay número mágico. Define tu propio criterio antes del lanzamiento y escríbelo.

### 4.3 Post-mortem de una página

Estructura de `[S10]` (`[heurística de autor]`):

1. Qué pasó (números: llegaron, activaron, volvieron, pagaron o recomendaron, por canal).
2. Qué movió de verdad el lanzamiento (separar causa de coincidencia).
3. Qué salió mal.
4. Qué repetiría, qué cambiaría y qué dejaría de hacer.
5. Si hay algo que contar, contarlo: el post-mortem es contenido.

### 4.4 Un lanzamiento brillante no compone

- `[S09]`: "una gran pieza o un buen vídeo de lanzamiento no compone; hace falta calidad y cantidad". `[heurística de ponente]` (a16z New Media, vía resumen).
- `[S09]`: la cadencia de contenido prioriza calidad, luego consistencia, luego cantidad; empezar con un buen post al mes, luego dos, y diario si las métricas acompañan; estudiar los últimos 50 posts de cuentas que rinden. `[heurística de ponente]` (vía resumen).
- `[S10]`: "cuando encuentres algo que funciona, no tengas prisa por pasar a lo siguiente. Empújalo." `[heurística de autor]`.
- `[S07]` y `[S10]` tratan el lanzamiento como un evento y un punto de partida, no como la estrategia. Un solo evento es una tirada; el sistema viene de repetir, medir y aprender.

Conexión: la repetición y el sistema que hacen que la distribución componga se desarrollan en `distribucion-y-traccion.md`. Este archivo cubre el evento de lanzamiento; allí se trata la cadencia continua, los canales propios y los loops.

---

## Resumen de grados de evidencia por tema

| Tema | Mejor soporte disponible |
|------|--------------------------|
| Ir directo con vídeo/demo frente a PR | Heurística de autor (`[S09]`) más caso Manus reportado de segunda mano; sin evidencia causal |
| 3 funciones del vídeo, producto en el primer tercio | Heurística de autor (`[S07]`) |
| Estructura temporal 0 a 90 s | Síntesis operativa, sin validar con A/B |
| Coreografía 48 h antes, Día D, 48 h después | Heurísticas de autor (`[S07]`, `[S10]`); mecánica del algoritmo sin prueba |
| Tácticas virales consumer AI | Casos reportados de segunda mano, con capital |
| HN y Product Hunt | Opiniones enfrentadas (`[S09]` frente a `[S10]`); depende del producto |
| Métricas de activación y retención | Heurística de autor (`[S10]`), alineada con `[S09]`; sin umbrales numéricos fiables |

Si solo puedes hacer cinco cosas (`[síntesis operativa]`): producto real en el primer frame y primer tercio, una sola historia en todas partes, una lista corta de builders con acceso anticipado, respuesta propia a todo en la primera hora, y medir activación y vuelta en semana 2 antes de declarar éxito.
