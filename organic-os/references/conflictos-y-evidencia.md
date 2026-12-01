# Conflictos y grados de evidencia

Este archivo fija dos cosas: la escala de evidencia que usa toda la skill y qué regla por defecto se aplica cuando dos fuentes (o una fuente y la skill `hormozi`) se contradicen. Las fuentes `[S01]` a `[S10]` están indexadas en [sources.md](sources.md). La voz de Antonio está en [voz-y-escritura-es.md](voz-y-escritura-es.md) y los casos reales en `../ejemplos/`.

## 1. Escala de grados de evidencia

Toda afirmación táctica de la skill lleva uno de estos cuatro grados. Si falta el grado, se trata como `[heurística de autor]`.

| Grado | Qué significa | Cómo se usa |
|---|---|---|
| `[dato verificable]` | Mecánica documentada de plataforma, hecho público comprobable o publicación citada y verificada. | Se puede afirmar sin matiz. |
| `[experiencia reportada por autor]` | Caso, resultado o métrica que comunica el autor sin auditoría externa independiente. En S09 se escribe `[reportado por autor / fuente secundaria a16z]`, porque llega por un resumidor. | Se cita con el nombre de la fuente y se dice como hipótesis que a otro puede salirle distinto. |
| `[heurística de autor]` | Criterio de oficio, modelo mental o regla práctica sin respaldo experimental cuantitativo. | Se aplica como punto de partida y se mide con las métricas propias de Antonio. |
| `[regla de voz de Antonio]` | Preferencia empírica verificada en las correcciones reales de `../ejemplos/`. | Manda sobre los otros tres grados en cualquier choque de estilo. |

Reglas de uso:

- Un `[dato verificable]` no se degrada por venir de una fuente con interés comercial, pero la lectura de qué implica sí se marca como heurística.
- Una cifra de S01, S05, S06, S07 o S08 sobre su propio resultado es `[experiencia reportada por autor]`, aunque el digest la lleve sin etiqueta.
- Si dos fuentes de igual grado se contradicen, no se elige por autoridad: se aplica la regla por defecto de las secciones 2 y 3 y se mide.
- Orden en un choque: `[regla de voz de Antonio]`, luego `[dato verificable]`, luego `[experiencia reportada por autor]`, luego `[heurística de autor]`.

## 2. Conflictos entre las 10 fuentes

### 2.1 Marca como motor frente a indicador rezagado

- **Posiciones.** `[S06]` (@ryangrowthh) y `[S08]` (Paul Jun, Ramp) tratan la marca como palanca de crecimiento y como infraestructura. `[S09]` recoge a Andrew Chen: "great brand is the lagging indicator of success, not its cause", y que no hay que contar con marca ni prensa para impulsar el crecimiento. Chen añade que la marca sí cuenta para reclutar, levantar capital y cerrar alianzas, así que el choque es sobre usarla como motor de adquisición.
- **Cómo encajan.** `[S09]` habla de empresas de tracción ya probada. `[S08]` describe a Ramp, que ya tiene producto y mercado. `[S06]` habla de una marca que se sostiene sobre contenido regular. Las tres coinciden en que la señal personal pesa más que la marca abstracta.
- **Regla por defecto según fase.**
  - Pre-PMF: la marca no es la palanca. El foco es el producto, la demo real y la persona (cuenta de Antonio). Se mide uso y retención `[heurística de autor]`.
  - Post-PMF: la marca pasa a ser infraestructura (coherencia, sistema de piezas, calidad estable). Se invierte en ella con lo que ya funciona, no antes.
  - En ambos casos: nombres propios y casos reales antes que "construir marca".

### 2.2 Foco en 1-2 plataformas frente a presencia multicanal TOF/MOF/BOF

- **Posiciones.** `[S01]` pide 1-2 plataformas como máximo. `[S09]` (Ish Verduzco) va en la misma línea de foco. `[S06]` propone cuenta de fundador y cuenta de marca, newsletter desde el día uno y tres capas de embudo (TOF, MOF, BOF) a la vez.
- **Regla por defecto según tamaño de equipo.**
  - Solo-builder o equipo de 1-3 personas: una plataforma principal (X en español) más una captura propia (lista de correo) como segunda capa. Se añade una segunda plataforma solo cuando la primera tiene cadencia estable durante varias semanas `[heurística de autor]`.
  - Equipo con alguien dedicado a contenido: el esquema multicanal de `[S06]` es viable, empezando por la capa MOF y BOF que ya tiene público.
- Aviso: el digest de `[S01]` y el de `[S06]` señalan ellos mismos esta tensión. No es un error de lectura.

### 2.3 Volumen y cadencia frente a calidad y gusto

- **Posiciones.** `[S01]`, `[S06]` y `[S05]` empujan cadencia, repeticiones sobre outliers y acumulación de disparadores. `[S03]` pide recortar a 2-3 palancas. `[S08]` exige una barra de fiabilidad del 100 % y trata la calidad como infraestructura. `[S09]` fija el orden calidad, consistencia y cantidad, y sugiere empezar con 1 post al mes.
- **Regla por defecto.**
  1. Calidad mínima antes de cadencia: un post que pasa el filtro de la voz de Antonio y el test anti-slop de `[S03]` sale; si no pasa, no sale.
  2. Después, consistencia: una cadencia que Antonio pueda sostener sin dejar de construir.
  3. Cantidad solo cuando 1 y 2 estén estables.
  4. Cuando una pieza funciona, se reutiliza su estructura de `[S01]` (outliers) en lugar de abrir temas nuevos.
- `[S05]` se usa como filtro previo (MATT) y sus disparadores como palancas posibles, no como lista que cumplir entera.

### 2.4 Picos de HN, Product Hunt y lanzamientos virales frente a dopamina sin retención

- **Posiciones.** `[S07]` y `[S10]` tratan el lanzamiento (X, Hacker News, Product Hunt según producto) como pieza real del playbook. `[S09]` recoge a Andrew Chen, que desconfía de los picos de TechCrunch y HN por ser dopamina más que adquisición.
- **Regla por defecto.** El pico solo vale si se mide retención y uso real después. Un lanzamiento se da por bueno cuando hay usuarios que vuelven, no por visitas o alcance. `[S07]` lo dice a su manera: "Reach is not buyers". `[S10]` coincide: "Retener es lo más difícil de todo".
- Aviso: `[S07]` es de un proveedor que vende el servicio y sus cifras son `[experiencia reportada por autor]`. `[S10]` es B2C con bucle de compartir nativo, y el propio autor admite que las herramientas para empresas rara vez se comparten.

### 2.5 Cero paid frente a tope del 30-40 % de paid

- **Posiciones.** `[S10]` arranca con cero campañas de pago. `[S09]` admite paid hasta un 30-40 % del top-of-funnel tras PMF, y lo trata como regla de pulgar de partners (`[heurística de autor]`), con alarma al 50 %. `[S06]` excluye paid de su alcance.
- **Regla por defecto.** Antes de PMF y con presupuesto cero: solo orgánico. Después de PMF y con retención medida: paid se puede probar con tope por debajo del 30 % hasta tener datos propios, y se revisa si sube. Sin datos de retención, no hay paid.
- La cifra de `[S09]` es de escala de decenas o cientos de millones. No se importa como cifra de Antonio.

### 2.6 Hooks de incomodidad, curiosidad y negación frente a voz sobria en español

- **Posiciones.** `[S05]` (disparadores de pertenencia tribal, incomodidad productiva y negación de asunciones) y `[S04]` (aperturas con cifra y resultado decepcionante) construyen el primer golpe del feed con tensión. La voz de Antonio es sobria, con detalle propio y estado honesto. Los digests de `[S04]` y `[S05]` ya avisan del choque.
- **Regla por defecto.** La voz de Antonio manda siempre `[regla de voz de Antonio]`. De `[S04]` y `[S05]` se importa la mecánica (hecho concreto en la primera línea, causalidad, final en el hecho o la decisión), no el tono. Nada de cifras dramatizadas ni "fake alpha", nada de confrontación de identidad.
- Se traduce la idea, no la fórmula: un hook en español de España arranca con lo que le pasaba a Antonio, no con "Publiqué cada día durante 90 días".

### 2.7 Contradicciones internas notables

| Dónde | Contradicción | Cómo se lee |
|---|---|---|
| `[S01]` frente a `[S06]` | Duolingo aparece como ejemplo de voz viral en `[S01]` y como categoría única que "recently declined due to AI" en `[S06]`. | Ejemplo anecdótico en ambos. No se usa Duolingo como prueba de nada. |
| `[S07]` | Cada creador pertenece a un grupo de audiencia, pero recomienda una lista pequeña y afilada. | Una lista corta y afinada al nicho de Antonio, con test propio antes de ampliar a otros grupos. |
| `[S08]` | Pide 100 % de fiabilidad y a la vez admite borradores "slop" para peticiones sin skill. Y avisa de que dar herramientas a todos puede diluir al responsable, aunque su sistema busca el autoservicio. | Se toma el principio (codificar lo repetible, proteger el tiempo de decisión), no el stack. Las piezas públicas pasan por una persona. |

## 3. Conflictos frente a la skill `hormozi`

Las reglas de Hormozi proceden de `hormozi/references/content.md`, `brand.md` y `launches.md`. Sus cifras son `[reportado por autor]` (self-reported en esas referencias) y su contexto es info/servicios con audiencia masiva, no producto tech pequeño.

### 3.1 Volumen masivo frente a foco y gusto lean

- **Posiciones.** Hormozi: "volume negates luck", 450-700 piezas por semana `[reportado por autor]`, vídeo crudo de iPhone mejor que sobreproducción. Frente a él, `[S03]` (gusto anti-slop), `[S08]` (calidad como infraestructura) y `[S09]` (calidad, consistencia, cantidad).
- **Regla por defecto según modelo de negocio.**
  - Negocio basado en medios (info, servicios, audiencia como activo con equipo de edición): el volumen de Hormozi es aplicable, con captura de lo que ya se hace en vez de producir aparte.
  - Producto tech o SaaS con equipo pequeño: se sigue el orden de `[S09]`. Del lado Hormozi se conserva lo crudo (no sobreproducir) y la regla de que "the content is the container", pero no la cantidad.
- Aviso: Hormozi también pide un mínimo de "pulso" de 2-3 posts a la semana para quien está en fase inicial. Ese suelo es compatible con las dos posturas.

### 3.2 Packaging claro frente a hooks de curiosidad y tensión

- **Posiciones.** Hormozi (2026): pasar de vago a claro, no depender de misterio en títulos y miniaturas, la curiosidad solo dentro de la pieza. `[S05]` usa open loops y negación de asunciones en el primer golpe del feed.
- **Regla por defecto.** Claridad honesta en el qué y tensión real en el porqué. El título o primera línea dice qué es y qué sale de ello, con el hecho concreto. La tensión sale del problema real de Antonio, no de ocultar la respuesta. Un hook que miente o esconde lo esencial no sale.
- Aviso: las propias referencias de Hormozi registran un cambio de postura (el libro defendía retención por preguntas abiertas, 2026 pide claridad en el packaging). Se usa la versión de 2026.

### 3.3 Marca como asociación, como infraestructura y como indicador rezagado

- **Posiciones.** Hormozi: "Branding is a deliberate pairing of things through an outcome", asociación deliberada en la mente del comprador. `[S08]`: infraestructura operativa. `[S09]`: indicador rezagado del éxito.
- **Cómo encajan sin contradecirse.**
  1. Primero se resuelve un problema real (`[S09]`: la marca viene después del éxito).
  2. Luego se hace coherente en producto y contenido (`[S08]`: infraestructura).
  3. La asociación que ve el comprador (Hormozi) es el resultado de repetir ese resultado, no de decirlo.
- Resumen operativo: asociación deliberada en la mente del comprador, coherencia operativa en producto y contenido, y solo después de haber resuelto algo de verdad.

### 3.4 Lanzamiento con ads, afiliados, eventos y escasez frente a lanzamiento orgánico en X

- **Posiciones.** Hormozi: lanzamientos con ads, miles de afiliados, eventos y escasez real (cifras `[reportado por autor]`). `[S07]`, `[S09]` y `[S10]`: lanzamiento orgánico de un producto tech en X, con red previa, demo y cero o poco paid.
- **Regla por defecto.**
  - Usar el modelo Hormozi cuando hay high-ticket, libro o comunidad con audiencia masiva ya construida y presupuesto.
  - Usar el modelo orgánico de `[S07]`, `[S09]` y `[S10]` para SaaS o dev-tool self-serve con presupuesto cero.
- Filtro legal: si se usa escasez o urgencia comercial en España o la UE, se pasa por el filtro de `hormozi/references/critiques-and-law.md` (UCPD y LCD): solo escasez real, plazos y cupos demostrables, sin cuenta atrás falsa. Estado: investigación, no asesoría legal.

### 3.5 Vender antes de construir frente a PMF y producto real

- **Posiciones.** Hormozi: vender antes de entregar, construir la waitlist antes del producto, "you don't need a product to start, you need attention". `[S09]` y `[S10]`: enseñar una demo real que funcione ("show, don't pitch") y validar uso repetido.
- **Regla por defecto.** Se puede abrir una waitlist o test barato antes de construir, siempre que el pitch diga con claridad qué existe y qué no. No se cobra por algo no entregable (la propia regla de Hormozi lo prohíbe). La señal de éxito es uso repetido sobre algo funcionando, no apuntados. Para Antonio, un producto con demo real se enseña antes de cualquier promesa.

### 3.6 No anunciar el uso de IA

- **Posiciones.** Hormozi: "we use the tools to get the outcomes. We don't advertise the tools we use". En `../ejemplos/` Antonio nombra a Opus cuando el proceso con la IA es el tema (`2026-11-21-video-jubilacion.md`: "Le he pedido a Opus que lo reduzca") y lo quita cuando el tema es la herramienta (segunda pasada de `2026-11-24-deepify.md`: "Lo he convertido en una skill").
- **Regla por defecto.**
  - Ventas B2B y landing: se vende el resultado, sin presumir de IA.
  - Build-in-public técnico: se nombra la IA solo si aporta al relato real, y se quita cuando no lo es.
  - En cualquier caso, la IA se nombra sin rodeos si se usó. No se oculta ni se exagera. `[regla de voz de Antonio]`
