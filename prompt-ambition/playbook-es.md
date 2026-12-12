# Playbook: prompts ambiciosos para agentes de código

Compilado el 2026-12-12 de fuentes primarias de Lauren Tan (@poteto, autora de pstack) y Theo Browne (@theo, t3dotgg). Las citas van en su idioma original; lo que no está entre comillas es resumen mío.

## Tesis

1. Los agentes actuales fallan más por lo poco que se les pide que por lo mucho: pide un orden de magnitud, no un retoque.
2. La ambición solo funciona atada a algo que el agente pueda ejecutar y medir (benchmark, test, invariante, prueba).
3. Un intento fallido o gigante no se pierde: sirve de referencia, o se revierte barato.
4. Ambos dicen lo mismo con un freno: ambición lúcida, con verificación y alcance acotado.

Claves: `L#` = Lauren, `T#` = Theo, `A#` = tercero (ver Fuentes). Las citas de vídeo salen de los subtítulos automáticos de YouTube (pueden fallar nombres de modelos) y el minuto es el del inicio del fragmento, con margen de unos 15 s.

## 1. Pide un orden de magnitud o un número arbitrario, y que no pare hasta llegar

Regla: nombra una cifra que parezca excesiva y exige iterar hasta cumplirla.

- Lauren, 2026-11-28 [L1]: "your prompts should feel a little delusional / make this 100x faster / delete half the codebase without breaking anything / turn every bug we've ever fixed into a property test / find all implicit invariants, formally prove them or find counterexamples".
- Theo, 2026-12-09, [T2] 12:39: "ask Neon to find things that could be faster and to not stop until it hits some crazy arbitrary number. Tell it that it needs to be 50% faster. Tell it it needs to be 20 times faster. I don't care. Tell it to go do it. It will figure something out."
- Theo, 2026-12-03 [T4]: "I wanted to make T3 Code's mobile apps open threads 50% faster. I asked Opus to do it. It tapped out at 8% improvement. [...] I asked Gemini 4 Neon to do it. Ran for 12 hours. Came back with an 86% improvement."
- Theo, 2026-12-11, [T3] 20:44: "I wanted to see how much code I could get deleted from T3 Code. [...] I had set a strict goal. I want 50%. Astra tapped out under 10%, Neon got all the way to 35%".
- Theo, 2026-10-10, [T7] 43:10: "it needed a better end state. So I told it with a new goal, 'Our target is minimum 2x faster than the go build. Continue iterating until we get there.'"

Prompts de ejemplo (de las fuentes):
- "Make this 100x faster." [L1]
- "I'm thinking by like 80% or so. I want you to iterate until you manage to get there." (Theo, [T1] 8:42, sobre datos de carga)
- "slash goal, iterate on TS Rust until two things are true. First, the bundle and binary size is half the size of the current Go version." (Theo, [T1] 12:15, leyendo su prompt)

## 2. Ata la ambición a una medida ejecutable (primero el banco, luego el salto)

Regla: antes del ask delirante, que el agente pueda medir, ejecutar y probar; si no, no empieces.

- Theo, [T1] 16:10: "I often start these types of delusional explorations with finding a way to measure the thing, because the agent will gladly work indefinitely on crazy things as long as there's some end goal that it can validate against."
- Theo, [T1] 5:48: "As you start getting into bigger and bolder prompts, it's really important that you have your project set up so that your agents have everything they need to verify the work."
- Theo, [T2] 11:47: "the first step it made was to build an environment where it could actually measure the things."
- Lauren, 2026-11-29 [L2]: "it's kind of a cheat code to sprinkle in "empirical(ly)" into your prompts / be empirical / prove empirically".
- Lauren, 2026-12-03 [L3], prompt completo: "Audit all unstructured agent-facing text in this repo [...] and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window." Pide una regla de poda preregistrada y réplicas ciegas.
- Lauren, 2026-10-16 [L10]: "answer open questions with prototyping rather than defer to me, and back the plan with real data."
- Lauren, pstack hillclimb [L24]: la parada es "a target with a floor on attempts so a lucky early win can't end the run".

Prompts de ejemplo: [L3] entero; [L10] y [L9] (rearquitecta el repo con `/correct` y `/architect` y vuelve con un plan "backed by real data").

## 3. Pide borrar y rehacer, no solo añadir

Regla: la ambición más barata de verificar suele ser quitar o reescribir con la suite como red.

- Theo, [T1] 4:02, su prompt de purga: "I want to do a purge. I want to remove every single test that is not giving useful clear signals. I'd estimate at least half of the tests in this repo can be deleted [...] Don't come back to me until you have a PR ready to go with a massive reduction in tests." Resultado ([T1] 5:13): "I deleted almost 260,000 lines of code from this codebase with no issues at all."
- Theo, [T1] 5:31: "if you do something like this and it goes fine, you can lean more in. If you do something like this and it causes problems, you can revert, learn from it, and adjust accordingly."
- Theo, [T6] 25:05, citando un marco de Sawyer que respalda: "You need to be more ambitious than you have been before. Ask the model to rewrite your entire production app from scratch. [...] Raise your bar."
- Theo, 2026-10-07 [T8]: "my complete rewrite of the Typescript compiler [...] I have not read a single line of the code." En [T7] 0:37: "I decided to reach for something a bit bolder. Not a bit bolder, like just impossible."
- Lauren, 2026-11-14 [L6]: "sometimes you want it to fix the root cause instead even if it's more invasive". En [L15]: "refactor/rewrite your code such that agent anti-patterns become categorically impossible".
- pstack: [L28] "Remove complexity first, then build"; [L27] "Intermediate breakage is acceptable when it is planned, scoped, and reversible".

Prompts de ejemplo: "delete half the codebase without breaking anything" [L1]; el de purga de [T1].

## 4. Da permiso explícito de explorar y de tirar lo existente

Regla: el agente asume que lo razonable es poco; dile que esto es exploratorio y que puede descartar lo hecho.

- Theo, [T1] 18:12: "your agents probably don't know just how far they can go, because let's be real, the data they're trained on is from a world before most of this was possible. These types of crazy rewrites just didn't make sense when a team had to maintain them. Now that agents can maintain them overnight, things are quite different."
- Theo, [T1] 18:46, su prompt: "Let's explore lots of other options and really not be scared of boiling the ocean." Después ([T1] 19:04): "These types of pieces let the model know this is exploratory. We can go a bit further here."
- Theo, [T1] 14:56: "If it liked it, use it. If it didn't, throw it away and start its own thing." (el intento tras el que Neon llegó a 86%).
- Theo, [T2] 3:49: pidió "to aim for a 50% reduction and to make PRs as it goes", con una etiqueta en los títulos para cerrar todo fácil si salía mal.
- Lauren, 2026-11-14 [L7]: "don't ask if you should do the thing. do it, then come back with a demo or something tangible".
- Lauren, pstack [L24] paso 6: "On a stall, several rejects in a row, pivot category, combine near-misses, re-read the source, or try something more radical before concluding the hill is climbed."

Prompts de ejemplo: "told it to be bolder and try crazier things" ([T4], techo en 30%); el de worktrees de [T1] 18:46.

## 5. Un resultado gigante e inmergible sigue sirviendo

Regla: si el PR de la exploración es enorme, úsalo como prueba de que se puede y recórtalo en PRs pequeños.

- Theo, [T1] 16:46: "The PR was exploratory. It was to see what could be done. And now I have a reference point that I can throw other agents at."
- Theo, [T1] 17:55: "simply proving to your agents that it is possible to get the wins you're looking for helps steer them towards the place that you want to end up long term."
- Theo, [T2] 12:22: "you say it's not possible, here's proof it is. Do whatever they did, but make it cleaner or more reliable".
- Cuando un modelo se rinde, pasa el ask a otro: [T1] 10:31, "when one model fails to find the opportunities, another often can."

## 6. Paraleliza, deja correr horas o días, orquesta

Regla: más agentes y más tiempo, pero solo cuando cada uno pueda verificarse solo.

- Lauren, 2026-08-19 [L11]: "i shipped 1000 PRs last month [...] i make heavy use of /goal, /loop, and /swarm inside of pstack to run my Full Autopilot playbook [...] everything runs on cloud agents, so my bots work 24/7".
- Lauren, 2026-08-13 [L12]: "they've allowed me to massively orchestrate swarms of agents, all with their own computer."
- Lauren, 2026-10-10 [L13]: "i have so many cursor Projects running in parallel (16 right now)".
- Lauren, 2026-11-01 [L14]: juego de lado, "started working on the game as a side project 4 days ago, landing ~1,150 PRs".
- Lauren, 2026-10-08 [L8]: "a single engineer with agents can do the work of tens if not hundreds of engineers".
- pstack [L26]: "dozens to hundreds of subagents, the human checking in twice a day".
- Theo, [T7] 42:52: "Multiple workflows and sub-agents should be running at all times to maximize parallelism." Y 2026-08-08 [T11]: "I have over 40 Claude agents/subagents running right now". Y 2026-05-20 [T10]: "We're not tokenmaxxing hard enough."
- Theo, [T6] 28:36: "When I went into these things excited to push the limits of what I could do and build, I came out with my own custom cloud."

Prompts de ejemplo: "Tell Codex to maintain your repos. Wake up every 5 minutes and direct work to threads." (Theo, [T6] 24:14, flujo de Pete según Theo); la plantilla de noche de [L25].

## 7. Apunta a lo que antes no tenía sentido construir

Regla: no uses el agente para automatizar lo de siempre.

- Theo, [T5] 22:19: "I don't think we're building big enough right now as an industry. Developers are still trying to use these tools to automate the existing work they did before."
- Theo, [T5] 22:54: "find one of those ideas in the back of your mind, something that sounds like it shouldn't be possible, and push until you hit the wall. I think you'll be surprised just how far off that wall is."
- Theo, [T9] 24:23: "We need to be a little bit more willing to boil the ocean and do these crazy things that don't really make sense."
- Theo, [T1] 23:11: "it is irresponsible of us to not take more advantage of it."
- Lauren, 2026-09-25 [L18]: "What I used to be limited in by my own ability, I can now will into existence if I can figure out the right incantations, the right prompts and context, to drive an agent towards the vision I see so clearly in my head."
- Lauren, 2026-02-25 [L16]: "the new tech is not about shipping the same stuff faster. its about building stuff that wasn't possible before."

## 8. Amplía lo que eres capaz de pedir

Regla: no puedes pedir lo que no sabes nombrar.

- Lauren, 2026-11-24 [L5]: "you can only prompt what you can imagine" (skill `/reframe`). 2026-12-02 [L4]: "learn new words. you can only ask for what you can imagine" (p. ej. linearizability, liveness).
- Lauren, 2026-09-29 [L19]: "restate in your own words what you think my goals are and what the problem i'm trying to solve is".
- Matiz de pstack [L23]: `/sharpen` busca "a deeper version of this task, not a bigger one".

## 9. Frenos: ambición lúcida

- Lauren, [L17] 2026-05-25: "As you dial up the trust [...] you can start tackling more ambitious problems. Trying to parallelize agents you don't trust yet is a huge waste of tokens and introduces more slop". README [L22]: "if you want to go fast, go deep first."
- Lauren, 2026-11-05 [L20]: la verificación formal "cannot guarantee your code is bug free, only that it matches the spec under certain assumptions". 2026-11-03 [L21]: gastar tokens "on empirical combined with formal verification" mejor que en reviews adversariales.
- Theo, [T1] 22:02: antes de lo disparatado pregunta "how insane is this?"; "when the agent shows you real trade-offs, I actually back off and cut scope."
- Theo, [T1] 5:31: empieza por un caso de bajo riesgo ("tests are tests"). 2026-12-07 [T13]: "Happened again. This time it went from 800 lines to 61,000 lines and ran for 2+ days without me noticing" (scope creep inducido por un revisor).
- Theo, [T7] 43:28: "the things I did here were not around the prompts. It was around the environment and setup".
- Tercero, quote-tweet de [L1]: Addy Osmani, 2026-11-28 [A1]: "aim higher with agents than feels reasonable."

## 10. Borra el texto no estructurado: que el código lo diga

Regla: cada regla en prosa para agentes (AGENTS.md, skills, reglas, ADRs, docs de spec) es un pasivo hasta que un eval demuestre que gana su sitio; conviértela en tipos, lints o tests y borra el resto.

- Lauren, 2026-12-03 [L29]: "increasingly feel like most if not all of the unstructured text you have in your codebase is a liability / if you're being disciplined about it you should run evals. you may be surprised to see that it can hurt model performance / much better to make it obvious in code so no text is needed".
- Lauren, 2026-12-10 [L30], en respuesta a un post contra los ADRs [A2] ("I still don't get why people maintain ADRs in their repos. Your agent has all of the code, it doesn't need more context."): "100%. delete as much unstructured text in your repo as possible", enlazando [L3]. Ella no escribe "ADR"; respalda el post.
- Lauren, 2026-10-12 [L15]: "your codebase is memory"; "forget rules and skills. you can add those later."

Prompt de ejemplo: [L3] entero (citado en la jugada 2); su post sigue con inventario por tamaño, clasificar cada afirmación en borrar, forzar o criterio, y una ablación a ciegas.

## Interacciones entre ambos

- El vídeo de Theo [T1] (2026-12-05) parte del tweet de Lauren: su descripción lista como fuente https://x.com/poteto/status/2126754224843473374 y a [0:18] lo lee. No encontré respuesta ni cita de Theo en X al tweet.
- Theo defiende el gasto de Lauren en [T16] (2026-10-07: "She is exploring what happens when you ignore the cost of intelligence.") y en [T15] 31:32 (2026-10-27). Lauren enlaza ese tweet de Theo en [L8] (2026-10-08).
- Theo, [T14] 0:51 (2026-11-16): "I'm incredibly inspired by things like P Stack [...] a set of skills to make working across models on increasingly bold tasks much more viable".

## Checklist / plantilla

1. Objetivo: una frase; pide que el agente la reformule ([L19]).
2. Cifra: un número que dé algo de vergüenza (10x, 50%, mitad del código) y "no vuelvas hasta que...".
3. Medida: qué comando la mide hoy (banco o test); si no existe, ese es el primer paso.
4. Invariante y prueba: qué no puede romperse; pide contraejemplos o una prueba.
5. Permiso: es exploratorio, puede tirar lo existente, no tenga miedo de cambiar mucho.
6. Salida: PRs pequeños, o un PR de referencia que luego se recorta.
7. Escalada: si toca techo, otro modelo o "sé más audaz"; sin relajar la cifra.
8. Texto: la regla que añadirías en prosa, conviértela en test, tipo o lint ([L29]).
9. Frenos: caso de bajo riesgo primero, deja un registro, revierte si no mejora, vigila el scope creep.

Plantilla: "[Objetivo]. Hazlo [N]x mejor en [métrica], medido con [comando]. No rompas [invariante]; demuéstralo con [test/prueba]. Es exploratorio: puedes descartar lo que hay y rehacerlo. Itera hasta cumplir y no vuelvas hasta tener PRs listos. Sé empírico."

## Fuentes

X vía el endpoint de syndication de Twitter y la API de fxtwitter (texto idéntico al original). Vídeos: transcripciones automáticas con yt-dlp, enlazo el inicio.

Lauren (X, UTC):
[L1] 2026-11-28 · [L2] 2026-11-29 · [L3] 2026-12-03 · [L4] 2026-12-02 · [L5] 2026-11-24 · [L6] 2026-11-14 · [L7] 2026-11-14 · [L8] 2026-10-08 · [L9] 2026-10-04 (rearquitectar) · [L10] 2026-10-16 · [L11] 2026-08-19 · [L12] 2026-08-13 · [L13] 2026-10-10 · [L14] 2026-11-01 · [L15] 2026-10-12 · [L16] 2026-02-25 · [L17] 2026-05-25 (artículo "How I Use Cursor") · [L18] 2026-09-25 (artículo "Coding is dead, long live Coding") · [L19] 2026-09-29 · [L20] 2026-11-05 · [L21] 2026-11-03 · [L29] 2026-12-03 · [L30] 2026-12-10.
pstack (locales, autoría confirmada por `plugin.json` "author: Lauren Tan" y README "i'm poteto"; versión 0.15.48 en `~/.claude/plugins/cache/cursor-plugins/pstack/`): [L22] `README.md`; [L23] `skills/sharpen/SKILL.md`; [L24] `skills/poteto-mode/playbooks/hillclimb.md`; [L25] `docs/guide/07-overnight.md`; [L26] `~/.agents/skills/pstack-poteto-mode/playbooks/orchestrate.md`; [L27] `skills/principle-outcome-oriented-execution/SKILL.md`; [L28] `skills/principle-subtract-before-you-add/SKILL.md`.

Theo (vídeo = YouTube t3dotgg; tweets UTC):
[T1] 2026-12-05 vídeo "Your prompts should feel delusional" · [T2] 2026-12-09 "I think I'm addicted to Neon" · [T3] 2026-12-11 "holy sh*t, they're back" · [T4] 2026-12-03 tweet · [T5] 2026-06-20 vídeo "It's time to go bigger" · [T6] 2026-06-12 "Mythos is here, it's time to start tokenmaxxing" · [T7] 2026-10-10 "You can rewrite typescript in rust for $420k" · [T8] 2026-10-07 tweet · [T9] 2026-10-20 "Opus 5.5 is proof that we do need smarter models" · [T10] 2026-05-20 tweet · [T11] 2026-08-08 tweet · [T12] 2026-02-17 tweet (3+ agentes en paralelo, "I am literally trying to hit the limits and still can't") · [T13] 2026-12-07 tweet · [T14] 2026-11-16 "Stop Searching For the Perfect Model" · [T15] 2026-10-27 "the hard truth about token spend" · [T16] 2026-10-07 tweet.
Terceros: [A1] Addy Osmani 2026-11-28 · [A2] Ronan Berder 2026-12-08 (contra los ADRs).

## Sin verificar y límites

- Respuestas bajo el tweet [L1] (1.188 en la conversación) y posibles replies de Theo: no pude listarlas, solo hay tweets individuales por ID.
- El tweet original de Sawyer (citado por Theo en [T6]) y el prompt de byte-minimization de Patrick (DeepMind, usado en [T2]): solo vistos a través de Theo.
- Tweet o hilo de Theo con la purga de tests y el que anuncia el vídeo [T1]: no localizados.
- Resúmenes de terceros (daily.dev, ZeroNoise, aicoder, claudecodehq, poteto.fyi, artículos chinos): solo punteros; la cifra "13.7x a 2.8x en una réplica justa" de daily.dev no la confirmé.
- `be-delusional` (skill de terceros): no usada como fuente.
- x.com directo y xcancel (451), nitter.net (caído), oEmbed (sin cuerpo útil) no sirvieron; el texto salió de syndication.twimg.com y fxtwitter. Los tweets largos de Lauren (notes) se leyeron por fxtwitter.
- No hay búsqueda de X por palabra: la cobertura se basa en el índice de poteto.fyi (39 posts), búsquedas web y 26 transcripciones de vídeos de Theo; pudo quedar material fuera.

[L1]: https://x.com/poteto/status/2126754224843473374
[L2]: https://x.com/poteto/status/2127183911050690606
[L3]: https://x.com/poteto/status/2128595523787431957
[L4]: https://x.com/poteto/status/2128224903812006072
[L5]: https://x.com/poteto/status/2125029185379008573
[L6]: https://x.com/poteto/status/2121646643124809848
[L7]: https://x.com/poteto/status/2121417335055831368
[L8]: https://x.com/poteto/status/2108290818746528017
[L9]: https://x.com/poteto/status/2106542593656111276
[L10]: https://x.com/poteto/status/2111133080526495985
[L11]: https://x.com/poteto/status/2090141955695198633
[L12]: https://x.com/poteto/status/2087977008253071816
[L13]: https://x.com/poteto/status/2109024196760305861
[L14]: https://x.com/poteto/status/2117043478140276847
[L15]: https://x.com/poteto/status/2109699980248408574
[L16]: https://x.com/poteto/status/2026689237526229276
[L17]: https://x.com/poteto/status/2058975157503570132
[L18]: https://x.com/poteto/article/2103571281014861957
[L19]: https://x.com/poteto/status/2104744961904394699
[L20]: https://x.com/poteto/status/2118416074601545968
[L21]: https://x.com/poteto/status/2117437607940681849
[L29]: https://x.com/poteto/status/2128593148456898836
[L30]: https://x.com/poteto/status/2130894980352983076
[A1]: https://x.com/addyosmani/status/2126789804600029549
[A2]: https://x.com/hunvreus/status/2130297981928886638
[T1]: https://www.youtube.com/watch?v=DkNUoPbqdQ4
[T2]: https://www.youtube.com/watch?v=fpjDwg-1ATA
[T3]: https://www.youtube.com/watch?v=yvVo3eq0UKE
[T4]: https://x.com/theo/status/2128344768203927826
[T5]: https://www.youtube.com/watch?v=WBT-z_-OPhw
[T6]: https://www.youtube.com/watch?v=3sTu8sSLVfg
[T7]: https://www.youtube.com/watch?v=ND_kRgU_WlY
[T8]: https://x.com/theo/status/2107789940482621795
[T9]: https://www.youtube.com/watch?v=3OshsLm3_OQ
[T10]: https://x.com/theo/status/2057234073966596397
[T11]: https://x.com/theo/status/2086010873576112479
[T12]: https://x.com/theo/status/2023718038198251904
[T13]: https://x.com/theo/status/2130066901783236650
[T14]: https://www.youtube.com/watch?v=TWoS5Nmyoc8
[T15]: https://www.youtube.com/watch?v=FHGfSjDGUIw
[T16]: https://x.com/theo/status/2107924138094703084
