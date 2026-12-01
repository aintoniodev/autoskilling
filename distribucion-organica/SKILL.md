---
name: distribucion-organica
description: >-
  Playbook empírico de distribución orgánica, marca, escritura en español con la
  voz de Antonio (@aintonio.dev), atención, storytelling, gusto, lanzamientos en X
  y GTM/tracción en tech y redes. Absorbe tweet-es (con su bucle automático de
  aprendizaje en ejemplos/) y el formato LinkedIn. Usar cuando pida un tweet, post
  de X, hilo, quote tweet, post de LinkedIn, email de producto con su voz, mejorar
  hooks/atención o storytelling, auditar gusto anti-slop, diseñar marca o
  infraestructura de marca, planificar un lanzamiento en X o ganar tracción desde cero.
---

# Distribución orgánica y escritura tech

Aplica este playbook modular a escritura con voz propia en español, atención, storytelling, gusto, marca, lanzamientos en X y tracción GTM. Este archivo enruta y fija los invariantes; el método, las reglas con grado de evidencia y las citas viven en `references/`.

## Ruta (carga bajo demanda)

Carga solo las referencias que la tarea pida:

| Tarea | Lee |
|---|---|
| Escribir tweet, post de X, hilo, quote tweet o email de producto con la voz de Antonio, o guardar una corrección suya | [voz-y-escritura-es](references/voz-y-escritura-es.md) y [ejemplos/](ejemplos/) |
| Mejorar hooks, atención en feed, storytelling en X o adaptar una nota/borrador a LinkedIn | [atencion-y-storytelling](references/atencion-y-storytelling.md) (+ [voz-y-escritura-es](references/voz-y-escritura-es.md) si lleva voz de Antonio) |
| Auditar gusto anti-slop, diseñar marca orgánica o marca como infraestructura | [gusto-y-marca](references/gusto-y-marca.md) |
| Distribución orgánica desde cero, canales, PMF, retención, pricing o diagnóstico GTM/tracción | [distribucion-y-traccion](references/distribucion-y-traccion.md) |
| Planificar lanzamiento en X, guion de vídeo de lanzamiento o coreografía Día D | [lanzamientos-virales](references/lanzamientos-virales.md) |
| Resolver choques entre autores, frente a la skill `hormozi` o revisar grados de evidencia | [conflictos-y-evidencia](references/conflictos-y-evidencia.md) |
| Comprobar la fuente primaria detrás de una regla (`S01` a `S10`) | [sources](references/sources.md) |

## Orden de trabajo

1. **Carga mínima.** Lee solo las filas de la tabla que apliquen a la petición. No cargues `references/sources/S*.md` salvo para verificar una cita concreta.
2. **Contexto antes de escribir.** Si redactas un post o email con la voz de Antonio, lee los archivos de `ejemplos/` del mismo formato y pregunta lo que falte (1 tanda, máx. 4 preguntas con la herramienta de preguntas del harness). No escribas sin tener al menos detonante y formato.
3. **Retención antes que volumen.** En estrategia, lanzamientos o tracción, diagnostica PMF, activación y retención real antes de recomendar más tráfico, anuncios o PR.
4. **Rigor sin jerga interna.** Respalda cada recomendación estratégica en las fuentes, separa siempre hechos verificables de métricas reportadas por autores o heurísticas y aplica el criterio por defecto de [conflictos-y-evidencia](references/conflictos-y-evidencia.md) ante choques. Escribe la respuesta al usuario en español directo, limpio y accionable: nombra al autor en prosa cuando aporte (p. ej. Andrew Chen en a16z, Paul Jun en Ramp, Borja Pérez) y aclara en lenguaje llano si una cifra es reportada por el autor; nunca pegues códigos internos (`S01`, `R49`, `M3`), nombres de archivos `.md`, avisos de "Referencias cargadas" ni tablas de trazabilidad al final.
5. **Aprendizaje automático.** Cuando Antonio devuelva su versión retocada de un borrador o diga que lo ha publicado, ejecuta sin que te lo pida el protocolo de `ejemplos/` en [voz-y-escritura-es](references/voz-y-escritura-es.md).

## Invariantes duros

- **Ámbito de voz:** aplica la voz personal de Antonio y `ejemplos/` solo cuando redactes en su nombre o pida su voz; en asesoría para otros founders escribe español natural directo sin mencionar a Antonio.
- **La voz de Antonio manda siempre:** español de España natural, primera persona, pretérito perfecto para lo de hoy, comillas inglesas `"así"`, 0 calcos de IA ("No es X, es Y" / "No se trata de X, sino de Y", "aprovechar"), 0 CTAs genéricos en imperativo. Ninguna táctica de growth en inglés puede pisar su voz.
- **Cero rayas largas (em-dash, U+2014) y cero epanortosis ("No es X, es Y")** en cualquier salida (posts, emails o estrategia). Usa comas, paréntesis o punto y seguido.
- **Cero invención:** solo hechos y cifras comprobados en la conversación, la máquina o `references/sources/`. Di las expectativas como expectativas.
- **Sin duplicar lo visible:** en un quote tweet o pieza con vídeo/captura, no repitas lo que el tweet citado o el vídeo ya enseñan.
