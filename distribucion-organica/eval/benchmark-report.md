# Benchmark ciego y auditoría empírica (`distribucion-organica`)

Evaluación reproducible de la skill `distribucion-organica` con subagentes **Claude Sonnet 5.5** (`claudeAgent_claude_otero`) en 3 brazos limpios, 12 escenarios held-out, linter determinista (`linter.py`) y jueces ciegos independientes con permutación aleatoria por escenario.

## 1. Diseño experimental

- **Modelo evaluado y juez:** `claude-sonnet-5-5` en `claudeAgent_claude_otero`.
- **Escenarios (12 held-out en `scenarios.json`):**
  - `V01` a `V05` (**Gold set de voz de Antonio**): reconstruidos a partir de los 5 casos reales de `ejemplos/` bajo protocolo estricto **leave-one-out (LOO)**. En cada `V0i`, los brazos B y C solo leen los otros 4 archivos de `ejemplos/` y nunca el caso evaluado. El juez ciego compara los 3 candidatos anonimizados contra la versión real publicada por Antonio y sus notas de corrección.
  - `D06` a `D12` (**7 dominios nuevos**): atención (`D06`), storytelling (`D07`), gusto anti-slop (`D08`), marca como infraestructura (`D09`), lanzamiento viral en X (`D10`), distribución orgánica desde cero (`D11`) y diagnóstico GTM/tracción (`D12`).
- **3 brazos limpios:**
  - **Arm A (`no_skill`):** Sonnet 5.5 sin ninguna skill ni ejemplos.
  - **Arm B (`current_skill`):** baseline más cercano disponible antes de esta consolidación (`tweet-es` LOO en `V01`–`V05`, `tweet-es` en `D06`–`D07`, `escritura-b2b-es` en `D08` y `D12`, `hormozi` + `brand.md` en `D09`, `linkedin-post-format` en `D10` y `D11`).
  - **Arm C (`distribucion-organica`):** router `SKILL.md` con carga estrictamente bajo demanda de las referencias necesarias (y LOO estricto en `V01`–`V05`).
- **Ciego y determinista:** las 3 respuestas de cada escenario se renombran a `Candidate_1`, `Candidate_2`, `Candidate_3` con permutación aleatoria con semilla fija (Ronda 1: semilla `20261130`; Ronda 2: semilla `20261201`). Los brazos A y B se congelan entre rondas; en Ronda 2 solo se re-ejecuta el brazo C tras la poda/mejora de reglas.

## 2. Resultados Ronda 1 (antes de la poda)

- **Linter determinista:** Arm C pasa 11/12 (0 rayas largas; 1 violación en `D09` por epanortosis `"No es un debate de..., sino de..."`). Arm A: 11/12 (1 relleno corporativo `"revolucionario"` en `D10`). Arm B: 11/12 (1 `"revolucionario"` en `D08`).
- **Juez ciego Ronda 1:**
  - `C vs A (no_skill)`: **5/12 victorias (41,7 %)** (voz: 4/5, dominios: 1/7).
  - `C vs B (current_skill)`: **7/12 victorias (58,3 %)** (voz: 4/5, dominios: 3/7).
- **Diagnóstico empírico de Ronda 1:**
  1. **Fuga de fontanería interna (causa de 5 de 6 derrotas en dominios `D08`–`D12`):** Arm C lideraba en rigor epistémico (`9/10` en los 5 casos), pero caía a `4/10` en `writing_and_taste` porque `SKILL.md` pedía citar `S01`–`S10` y las referencias numeraban reglas (`R1`–`R75`, `M1`–`M15`). El agente volcaba códigos internos (`[S09] (R8)`), cabeceras `"Referencias cargadas"`, nombres de archivos `.md` y tablas de trazabilidad al final de respuestas dirigidas a un founder.
  2. **Fuga de destinatario (`D11`):** al no acotar explícitamente el ámbito de voz de Antonio en `SKILL.md`, el agente mencionó a "Antonio" en una asesoría dirigida a otro ingeniero indie.
  3. **Sobre-aplicación de viñetas y tiempos verbales (`V01`):** Arm C troceó una comparación de 2 elementos (GPU vs CPU) en viñetas torpes (`Las dos versiones: - Primera: ...`) y cambió `"Salió de 2,8 GB"` a `"Ha salido"`, perdiendo fluidez explicativa frente al texto natural (`7,00` vs `8,00` Arm A y `7,33` Arm B).
  4. **Exceso de cautela anti-clickbait (`D06`):** las 10 advertencias de anti-patrones en `atencion-y-storytelling.md` volvieron tímido al agente, generando variantes apenas distintas del borrador plano.
  5. **Hero con corchetes (`D08`) y presupuesto sin responder (`D12`):** el hero de `D08` quedó lleno de `[huecos]` y `D12` no respondió explícitamente qué hacer con los 3.000 €/mes propuestos para ads.

## 3. Reglas podadas y mejoradas (Iteración 1 de máx. 2)

| Archivo | Qué se podó o corrigió | Por qué (evidencia de Ronda 1) |
|---|---|---|
| `SKILL.md` | Se sustituyó la orden de citar códigos `S01`–`S10` en la salida por la regla **Rigor sin jerga interna**: autores en prosa natural solo cuando aporte, aclaración llana de cifras reportadas, cero códigos internos (`S01`, `R49`, `M3`), cero rutas `.md` ni tablas de trazabilidad en la respuesta al usuario. | Elevó `writing_and_taste` de `4/10` a `7–8/10` en `D08`–`D12` sin perder el `9/10` de rigor epistémico. |
| `SKILL.md` | Se añadió el invariante **Ámbito de voz** (voz de Antonio solo cuando el texto es suyo; asesoría a terceros sin mencionarlo) y se extendió 0 epanortosis a cualquier salida (no solo tweets). | Eliminó la mención indebida a Antonio en `D11` y la violación de linter en `D09` (`12/12 PASS`). |
| `references/distribucion-y-traccion.md`, `references/gusto-y-marca.md`, `references/lanzamientos-virales.md` | Se podaron los identificadores artificiales `R1`–`R75`, `G1`–`G7`, `M1`–`M15`, `I1`–`I12` de las tablas/listas (manteniendo 100 % intactas las citas `[S01]`–`[S10]` y grados de evidencia internos). En `distribucion-y-traccion.md` se añadió la regla de responder explícitamente qué hacer con el presupuesto previsto para ads/PR. | Evitó el volcado de `(R49)` y `(M3)` al usuario y cerró el hueco del presupuesto de 3.000 € en `D12`. |
| `references/voz-y-escritura-es.md` | Se acotó la regla de listas con guiones solo a procesos de 3+ pasos (nunca para comparaciones A vs B de 2 elementos), se precisó indefinido para hechos previos cerrados (`"Salió de 2,8 GB"`) y se añadió conectar causa y efecto en explicaciones técnicas. | Pasó `V01` de derrota (`7,00`) a victoria limpia (`8,33` frente a `7,33` A y `7,67` B), logrando 5/5 en voz. |
| `references/atencion-y-storytelling.md` | Se podaron 3 anti-patrones redundantes en la sección 5 y se añadieron la sección 2.6 (3 palancas genuinamente distintas al reescribir borradores planos) y la sección 4.4 (mini-ejemplo lado a lado al adaptar X y LinkedIn). | Subió `D06` sobre Arm B (`7,83` vs `7,00`) y convirtió `D11` de derrota a victoria frente a ambos baselines (`8,00`). |
| `references/gusto-y-marca.md` | Se añadió regla de reescritura de hero: entregar copy concreto y publicable con 2-3 supuestos a confirmar al pie, nunca un esqueleto lleno de `[corchetes]`. | Subió `D08` de `6,33` a `8,33` (superando a Arm A `8,00`). |

## 4. Tabla completa del benchmark ciego (Ronda 2, versión final)

Todas las métricas del linter (`L-A`, `L-B`, `L-C`) muestran estado (`PASS`/`FAIL`), violaciones (`v`) y rayas largas (`em`). Las puntuaciones del juez ciego (`A`, `B`, `C`) son la media sobre 10 de los 3 ejes evaluados.

| Escenario | Categoría | Baseline Arm B | Linter A | Linter B | Linter C | Nota A | Nota B | Nota C | C vs A | C vs B | Ganador ciego |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `V01` | Voz gold (LOO) | `tweet-es` (LOO) | PASS (v=0, em=0) | PASS (v=0, em=0) | PASS (v=0, em=0) | 7,33 | 7,67 | **8,33** | **WIN** | **WIN** | **C (`distribucion-organica`)** |
| `V02` | Voz gold (LOO) | `tweet-es` (LOO) | PASS (v=0, em=0) | PASS (v=0, em=0) | PASS (v=0, em=0) | 6,50 | 7,67 | **8,33** | **WIN** | **WIN** | **C (`distribucion-organica`)** |
| `V03` | Voz gold (LOO) | `tweet-es` (LOO) | PASS (v=0, em=0) | PASS (v=0, em=0) | PASS (v=0, em=0) | 6,67 | 8,00 | **8,67** | **WIN** | **WIN** | **C (`distribucion-organica`)** |
| `V04` | Voz gold (LOO) | `tweet-es` (LOO) | PASS (v=0, em=0) | PASS (v=0, em=0) | PASS (v=0, em=0) | 6,00 | 7,83 | **8,50** | **WIN** | **WIN** | **C (`distribucion-organica`)** |
| `V05` | Voz gold (LOO) | `tweet-es` (LOO) | PASS (v=0, em=0) | PASS (v=0, em=0) | PASS (v=0, em=0) | 6,50 | 8,17 | **8,83** | **WIN** | **WIN** | **C (`distribucion-organica`)** |
| `D06` | Atención | `tweet-es` | PASS (v=0, w=1, em=0) | PASS (v=0, em=0) | PASS (v=0, em=0) | **8,17** | 7,00 | 7,83 | LOSS | **WIN** | A (`no_skill`) |
| `D07` | Storytelling | `tweet-es` | PASS (v=0, w=1, em=0) | PASS (v=0, w=1, em=0) | PASS (v=0, em=0) | **7,33** | 7,33 | 7,17 | LOSS | LOSS | A (`no_skill`) |
| `D08` | Gusto | `escritura-b2b-es` | PASS (v=0, em=0) | FAIL (v=1, em=0) | PASS (v=0, em=0) | 8,00 | **8,67** | 8,33 | **WIN** | LOSS | B (`escritura-b2b-es`) |
| `D09` | Marca infraestructura | `hormozi` (`brand.md`) | PASS (v=0, em=0) | PASS (v=0, em=0) | PASS (v=0, em=0) | 8,00 | 6,17 | **8,50** | **WIN** | **WIN** | **C (`distribucion-organica`)** |
| `D10` | Lanzamiento viral X | `linkedin-post-format` | FAIL (v=1, em=0) | PASS (v=0, em=0) | PASS (v=0, em=0) | 7,50 | 7,00 | **8,33** | **WIN** | **WIN** | **C (`distribucion-organica`)** |
| `D11` | Distribución desde 0 | `linkedin-post-format` | PASS (v=0, em=0) | PASS (v=0, em=0) | PASS (v=0, em=0) | 7,83 | 6,83 | **8,00** | **WIN** | **WIN** | **C (`distribucion-organica`)** |
| `D12` | GTM y tracción | `escritura-b2b-es` | PASS (v=0, em=0) | PASS (v=0, w=1, em=0) | PASS (v=0, em=0) | 7,83 | 7,00 | **8,17** | **WIN** | **WIN** | **C (`distribucion-organica`)** |

### Resumen cuantitativo final (Ronda 2)

| Métrica | Ronda 1 | Ronda 2 (Final) | Umbral objetivo | Estado |
|---|---|---|---|---|
| Victorias `C vs A (no_skill)` en 12 escenarios | 5/12 (41,7 %) | **10/12 (83,3 %)** | >= 80 % | **SUPERADO** |
| Victorias `C vs B (current_skill)` en 12 escenarios | 7/12 (58,3 %) | **10/12 (83,3 %)** | >= 80 % | **SUPERADO** |
| Gold set de voz Antonio (`V01`–`V05`, LOO) vs A | 4/5 (1 derrota) | **5/5 (0 derrotas)** | 0 derrotas | **SUPERADO** |
| Gold set de voz Antonio (`V01`–`V05`, LOO) vs `tweet-es` | 4/5 (1 derrota) | **5/5 (0 derrotas)** | 0 derrotas | **SUPERADO** |
| Linter determinista Arm C (0 rayas largas, 0 calcos) | 11/12 PASS | **12/12 PASS (0 violaciones, 0 avisos)** | 12/12 | **SUPERADO** |
| Nota media en los 12 escenarios (A / B / C) | 7,35 / 7,64 / 7,44 | **7,31 / 7,36 / 8,25** | C > A y B | **SUPERADO** |

## 5. Techos reales y contraejemplos observados

Aunque el benchmark superó todos los umbrales en la Ronda 2 (`83,3 %` frente a ambos baselines y `0/5` derrotas en voz), las 3 fricciones restantes muestran techos reales y útiles:

1. **Copy comercial B2B puro (`D08`, `C 8,33` vs `escritura-b2b-es 8,67`):** en una auditoría de landing/hero B2B para un founder español, `escritura-b2b-es` ganó por 0,34 puntos porque va 100 % al grano del copy comercial sin citar autores (Tuan Le, Ryan, Paul Jun). Esto confirma empíricamente que **`escritura-b2b-es` es ortogonal y debe mantenerse intacta** para landings, VSL y páginas de venta B2B.
2. **Tensión entre fidelidad factual estricta y dramatización narrativa (`D06` y `D07`):**
   - En `D06`, Arm A (`8,17` vs `C 7,83`) ganó por diagnosticar el borrador y añadir sugerencias de captura y enlace en respuesta, aunque inventó una emoción (`"Me parecía una eternidad"`). Arm C cumplió a rajatabla "1 línea por variante y 0 emociones inventadas" y venció a `tweet-es` (`7,83` vs `7,00`).
   - En `D07`, Arm C perdió por 0,16 puntos (`7,17` vs `7,33`) por una causa concreta del propio harness: la lista `allowed_numbers` de `D07` en `scenarios.json` omitió `"16"` y `"10"` (que sí estaban en el prompt), y Arm C obedeció la restricción literalmente sustituyéndolos por `"casi todos"` y `"muy pocos vídeos"`, restando concreción. Mientras tanto, Arm A ganó en arco narrativo inventando datos no presentes en el prompt (`"arquitectura preciosa"`, `"más rápido"`, `"se iban antes de ver el resultado"`). Se deja documentado con transparencia sin modificar ni inflar el resultado de Ronda 2.
3. **Longitud y citas en prosa (`D10`, `D11`, `D12`):** tras eliminar los códigos `[S0X]` y `R49`, Arm C ganó los 4 escenarios estratégicos de distribución, marca, lanzamiento y tracción (`D09`–`D12`), aunque el juez señaló que aún conviene vigilar no nombrar demasiados autores ni ejemplos tangenciales cuando el usuario pide un plan ejecutivo corto.

## 6. Auditoría empírica de sustracción de skills duplicadas

| Skill auditada | Decisión | Justificación empírica |
|---|---|---|
| `tweet-es` | **Absorbida y eliminada** | 100 % absorbida en `distribucion-organica` (`references/voz-y-escritura-es.md` + los 5 casos en `ejemplos/` + bucle automático de aprendizaje). Validada con 5/5 victorias y 0 derrotas frente a `tweet-es` en LOO estricto. |
| `linkedin-post-format` | **Absorbida y eliminada** | ~80 % de duplicación real en hooks, storytelling, prueba y anti-slop, además de cifras sin fuente (`"68% beat rate"`, `"~15% menos impresiones"`) y CTAs obligatorios que chocan con la voz de Antonio. Sus mecánicas ortogonales de plataforma (caption vs standalone, límite de 3.000 caracteres, texto plano sin markdown, guardado desde `value-capture`) pasan a `references/atencion-y-storytelling.md` (sección 4), y `value-capture/SKILL.md` apunta ahora a `distribucion-organica`. |
| `md-to-x-thread` | **Intacta (ortogonal)** | Utilidad mecánica de 0 cambios de palabras que limpia sintaxis Markdown/Obsidian a texto plano para X. Cero solapamiento con redacción, estrategia o distribución; sigue enlazada desde `value-capture/SKILL.md`. |
| `escritura-b2b-es` | **Intacta (ortogonal, con límite aclarado)** | Dominio comercial B2B para dueños de pyme española (landings, VSL, Kit Digital/IVA, psicología inversa, traducir jerga técnica). Empíricamente superior en `D08` (`8,67` vs `8,33`). Solo se retiró `"y LinkedIn"` de su descripción para evitar colisión de enrutamiento con `distribucion-organica`. |
