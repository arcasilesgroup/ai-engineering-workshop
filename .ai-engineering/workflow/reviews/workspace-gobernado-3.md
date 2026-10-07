# Review thread · workspace-gobernado #3

Checkpoint 3 · "Conceptos en lenguaje llano con ejemplo ejecutable" · size m

## Scope

Goal: explain harness, hooks, skills, agents, subagents, context and memory in plain Spanish for someone who programs but has never heard "harness", each with something runnable, and demonstrate the hooks with a real denial.

Acceptance (from the plan): the seven pages exist, each with a plain explanation and a runnable example; no page uses "harness" before explaining it; `npm run check` passes and fails when a concept page loses its executable block; the hooks demo shows a real denial, not a description.

Verify commands: the `verify` array of checkpoint 3 in `.ai-engineering/workflow/checkpoints/workspace-gobernado.json`.

## changed_files

guia/conceptos/harness.md, guia/conceptos/hooks.md, guia/conceptos/skills.md, guia/conceptos/agentes.md, guia/conceptos/subagentes.md, guia/conceptos/contexto.md, guia/conceptos/memoria.md, scripts/check.mjs, README.md

## Commit under review

6c2b135 feat(workspace-gobernado): checkpoint 3 concepts in plain language

<!-- findings below -->

## F1 · MAJOR · fixed
**Where:** guia/conceptos/harness.md:5
**Critic (r1):** the page that defines "harness" contradicts itself two lines after defining it. Line 3 says "En este taller el harness es `ai-eng`"; line 5 says "Aquí la pieza que sujeta es tu agente", which reads as "your agent is the harness" ("la pieza que sujeta" = the piece that holds). To mean the held piece the sentence needs "la pieza que [el arnés] sujeta" o "la pieza sujeta". A reader who has never heard the word finishes the second paragraph believing the harness is their agent, and that mis-reading survives into the product docs, which use "harness" for the host surface (ai-engineering README: "in this harness or in another"). → Rewrite line 5 so `ai-eng` stays the arnés and the agent stays the piece: "El nombre viene del banco de pruebas: el arnés sujeta la pieza y la conecta al resto sin que toque el suelo. Aquí el arnés es `ai-eng` y la pieza es tu agente."
**Fixer (r1):** fixed — guia/conceptos/harness.md:5 ahora dice "el arnés sujeta la pieza y la conecta al resto sin que toque el suelo. Aquí el arnés es `ai-eng` y la pieza es tu agente": `ai-eng` queda como arnés y tu agente como la pieza sujeta, sin sujeto ambiguo. · verify: `sed -n '5p' guia/conceptos/harness.md` ✓

## F2 · MAJOR · fixed
**Where:** guia/conceptos/subagentes.md:13 (same tic at guia/conceptos/skills.md:13, guia/conceptos/hooks.md:17, guia/conceptos/memoria.md:13)
**Critic (r1):** a rhetorical shape repeats page after page and carries no information: "Eso que parece una desventaja es la ventaja" (subagentes:13); "El recetario no cocina: lee el cocinero. Y la receta no se cambia a mitad del servicio." (skills:13); "Un hook no devuelve un texto bonito" (hooks:17); "El cuaderno tiene una virtud que la cabeza no tiene: se puede leer en voz alta delante de otro." (memoria:13). Each is an "X is not A, it is B" or a "looks like a flaw, is a virtue" flourish standing where the fact should be, and each survives deletion with nothing lost. → Replace each with the fact it hides: subagentes.md:13 → "Sin memoria de la conversación, el revisor juzga lo que ve y no lo que se decidió por el camino." · skills.md:13 → delete the second sentence, keep "El recetario no cocina: lee el cocinero." · hooks.md:17 → "El hook devuelve una de tres respuestas." · memoria.md:13 → delete.
**Fixer (r1):** fixed — subagentes.md:13 dice el hecho ("Sin memoria de la conversación, el revisor juzga lo que ve y no lo que se decidió por el camino"); skills.md:13 conserva solo "El recetario no cocina: lee el cocinero."; hooks.md:17 pasa a "El hook devuelve una de tres respuestas."; la frase de memoria.md:13 se borra y su párrafo queda con uno. Ninguna de las cuatro sobrevive ya sin hecho dentro. · verify: `grep -rn 'Eso que parece una desventaja\|no se cambia a mitad del servicio\|no devuelve un texto bonito\|virtud que la cabeza no tiene' guia/conceptos/` no devuelve nada ✓

## F3 · MINOR · fixed
**Where:** guia/conceptos/hooks.md:43-46
**Critic (r1):** the refusal itself is real — line 44 is the verbatim first line of the real denial (`printf '%s' '{"hook_event_name":"PreToolUse","session_id":"demo","tool_name":"Bash","tool_input":{"command":"git commit -n -m x"}}' | ai-eng chain PreToolUse` → exit 2), and the `· this exact call has been denied N times before` suffix is already covered on line 48. The gap is the transcript: "Resultado esperado" shows two lines, but the documented command prints three — the `[ai-eng] no-verify: …` line on stderr, then the JSON decision on stdout (`{"permission":"deny","continue":false,…}`), then `exit=2`. → Show the JSON line too, or add one sentence: "debajo sale además la decisión en JSON".
**Fixer (r1):** fixed — guia/conceptos/hooks.md:44-45 muestran ya las tres líneas: el mensaje de stderr, la decisión JSON en stdout (`"permission":"deny","continue":false`) y `exit=2`; el párrafo nuevo de la línea 49 nombra los cuatro campos que repiten la razón y separa stderr de stdout, y el de la 51 explica el `N` de las denegaciones previas (el contador sube en cada intento, así que se enseña como `N`, no como un número que caduca). · verify: `printf '%s' '{"hook_event_name":"PreToolUse","session_id":"demo","tool_name":"Bash","tool_input":{"command":"git commit -n -m x"}}' | ai-eng chain PreToolUse; echo "exit=$?"` imprime mensaje + JSON + `exit=2` ✓

## F4 · MINOR · fixed
**Where:** guia/conceptos/memoria.md:48-55
**Critic (r1):** the `git log --oneline -6` snapshot (memoria.md:42-55) stops at `10f02f5`, but HEAD on the branch that ships this page is `6c2b135` (the commit under review), so the "Resultado esperado" block is already stale at the moment of review. → Re-run `git log --oneline -6` and paste the current six lines, and add "los hashes cambian con cada commit" so the next commit does not invalidate it again.
**Fixer (r1):** fixed — guia/conceptos/memoria.md:47-52 pega los seis commits actuales con `6c2b135` arriba (la página queda al día con HEAD) y memoria.md:55 añade "Los hashes cambian con cada commit: lo que enseña este bloque es la forma del rastro, no esos seis códigos." · verify: `git log --oneline -6` comparado con el bloque ✓

## F5 · MINOR · fixed
**Where:** scripts/check.mjs:71
**Critic (r1):** `EXECUTABLE_FENCE` accepts any ASCII-letter tag, so a fence like ```` ```text ```` (an excerpt, not a command) satisfies a rule whose comment (line 68) and message (line 191, and the OK line) claim an "executable block". Every concept page happens to carry a ```` ```bash ```` block today, so nothing slips through yet, but the floor is weaker than what it announces. → Either narrow the tag to the shells the examples use, e.g. `/^\s{0,3}(?:`{3,}|~{3,})(?:bash|sh|zsh|powershell|console)\b/`, or keep any tag and reword the comment and the message to "a block that names its language".
**Fixer (r1):** fixed — scripts/check.mjs:71-72 exige un shell real: `/^\s{0,3}(?:`{3,}|~{3,})(?:bash|sh|shell|zsh|console|cmd|powershell)\b/`; el comentario (líneas 68-70), el mensaje de error (línea 193) y la línea OK dicen "shell code block" y enumeran las etiquetas aceptadas. Las siete páginas de conceptos llevan ` ```bash ` y siguen pasando, así que no hubo que retocar ninguna. · verify: `npm run check` ✓

## F6 · MINOR · fixed
**Where:** scripts/check.mjs:182
**Critic (r1):** the new rule has no regression test, and checkpoint 3's `verify` (the `for f in guia/conceptos/*.md; do grep -Eq '^```[a-z]' …` loop) never runs `node scripts/check.mjs`, so nothing in the repo fails if the rule is deleted. I checked the rule by mutation on a copy: a page stripped of its tags fails (`check: guia/conceptos/memoria.md: no code block with a language tag`, exit 1); fences indented 4 spaces or inside a blockquote also fail; a page whose block carries a tag passes; an empty `guia/conceptos/` fails twice (`no concept page found` plus the README links). → Add that mutation to the checkpoint's `verify` array: copy a concept page, strip its language tags, expect `npm run check` to exit non-zero, restore.
**Fixer (r1):** fixed — nuevo scripts/check.test.sh: seis casos (árbol limpio exit 0; enlace interno roto; raya insertada; cadena prohibida insertada; página de conceptos sin bloque de shell, conservando su bloque ` ```text `; fence que pierde la etiqueta), cada mutación con copia de seguridad previa, restauración tras el caso y `trap ... EXIT` para una muerte a medias; al final compara `git status --porcelain` con el de entrada y falla si quedó suciedad. El caso del bloque eliminado falla con el patrón ancho antiguo (`[A-Za-z]`), así que cubre también F5. No edité el plan ni el `verify`: es tuyo. · verify: `bash scripts/check.test.sh` (7 ok, exit 0) ✓

## F7 · MINOR · fixed
**Where:** guia/conceptos/hooks.md:3
**Critic (r1):** the definition says a hook is where the agent lets another program answer "antes de ejecutar", but the page's own analogy (hooks.md:11) names "otro al terminar la sesión" and the installed carrier registers `ai-eng chain PostToolUse` (~/.claude/settings.json), so "antes de ejecutar" describes only the pre-tool hook. → "Un hook es un punto fijo del ciclo de una llamada (o de la sesión) donde tu agente deja que otro programa conteste."
**Fixer (r1):** fixed — guia/conceptos/hooks.md:3 usa esa definición: el punto fijo pertenece al ciclo de la llamada o de la sesión, así que cubre el hook previo y el `PostToolUse` de la línea 11 sin prometer "antes de ejecutar" para todos. · verify: `sed -n '3p' guia/conceptos/hooks.md` ✓
