# Review thread · workspace-gobernado #4

Checkpoint 4 · "Camino corto de skills y mapa de las demás" · size l

## Scope

Goal: cover `init`, `doctor`, `brainstorm`, `ai-orchestrator`, `ai-test-planner`, `ai-verify` and `ai-adversarial-loop` as the only practised path, and show the other skills as a map, never as an exercise.

Note (assumption logged in the plan): the plan's old names (`plan`, `build`, `review`) do not exist in ai-eng 2.6.0. Plan and build live inside `ai-orchestrator`'s checkpoints and the review is the `ai-adversarial-loop` gate. The pages use the real names, verified against the README's 30-skill table and `skills/`.

Acceptance (from the plan): nobody leaves the workshop having had to do all 30; the check verifies the count of the short path and of the map; the map turns no skill outside the short path into an exercise.

Verify commands: the `verify` array of checkpoint 4 in `.ai-engineering/workflow/checkpoints/workspace-gobernado.json`.

## changed_files

guia/skills/camino-corto.md, guia/skills/mapa.md, scripts/check.mjs, scripts/check.test.sh, README.md

## Commit under review

1223790 feat(workspace-gobernado): checkpoint 4 short skill path and map of the 30

<!-- findings below -->

## Comprobado sin hallazgo (r1)

- **Los siete del camino corto.** Los siete nombres existen en 2.6.0 y son lo que la página dice: `ai-eng init` y `ai-eng doctor` son verbos de la CLI, y `ai-brainstorm`, `ai-orchestrator`, `ai-test-planner`, `ai-verify` y `ai-adversarial-loop` están en `skills/`. Cada "Resultado esperado" se sostiene contra el binario y las skills: `src/commands/init.ts:442-448` escribe `chore(ai-eng): install governance 2.6.0` y cierra con `Three steps I can't do for you`; `ai-eng doctor` imprime la línea `chain test · adversarial payload (git commit -n) → DENY` y termina en `Chain verified`; `ai-brainstorm/SKILL.md:183` dice literalmente "the interview is in `.ai-engineering/brainstorm.html`. Say approve, or say what to change"; `ai-orchestrator/SKILL.md` guarda el estado en `.ai-engineering/workflow/checkpoints/<slug>.json` y para exactamente dos veces; `ai-test-planner` es la que el orquestador invoca (`ai-orchestrator/SKILL.md:93,112`); `ai-verify` y `ai-adversarial-loop` responden a su `description`.
- **La afirmación sobre `plan`, `build` y `review`.** Es verdadera, no inventada. Los tres existieron como skills (`ai-plan` y `ai-review` desde v1.0.0, `ai-build` desde `bd9f4fae`) y ya no están en 2.6.0; el README declara retiradas tres (`aa671d5d`: "ai-plan, ai-goal and ai-proof, three skills that no longer exist"), hoy `ai-orchestrator` parte la funcionalidad y la construye por checkpoints, y `ai-adversarial-loop` es "The review gate inside the orchestrator". El mapeo de `camino-corto.md:11-13` se sostiene.
- **El mapa.** Los 30 nombres de `mapa.md` coinciden uno a uno con la tabla "All 30 skills" del README y con `skills/` (`diff` vacío) y las 30 descripciones son traducciones fieles de las del README; ninguna skill fuera del camino corto aparece como ejercicio.
- **Los comandos de verificación.** `npm run check`, `bash scripts/check.test.sh` y `npx markdownlint-cli2 "README.md" "guia/**/*.md"`, en serie, salen 0, y el árbol queda como estaba.

## F1 · MAJOR · fixed
**Where:** scripts/check.mjs:281-286 (y la línea OK en :299)
**Critic (r1):** el recuento del mapa se conforma con que cada nombre aparezca *en cualquier parte* de la página, así que una fila puede desaparecer y el check sigue imprimiendo "lists 30 skills". Probado en este árbol: `sed -i '' '/| `ai-orchestrator` |/d' guia/skills/mapa.md` deja 29 filas y `node scripts/check.mjs` sale 0 con `"guia/skills/mapa.md" lists 30 skills`, porque el nombre sobrevive en la prosa de mapa.md:44 y :48; un barrido de las 30 filas muestra que `ai-orchestrator` es la única con esa puerta trasera. El comentario del propio check (líneas 68-72) lo vende como "the map owes the reader every skill", y la aceptación del checkpoint 4 depende de él. → Cuenta solo las filas de tabla (una coincidencia por línea, `^\| `(ai-[a-z-]+)``) en las dos páginas, o exige la columna marcada del mapa, de modo que una mención en prosa no pueda satisfacer el recuento; añade a `scripts/check.test.sh` el borrado de la fila de `ai-orchestrator`.
**Fixer (r1):** fixed — el recuento del mapa cuenta ahora filas de tabla (`tableRowNames`, `scripts/check.mjs:161-170`): cuenta las líneas que abren una fila de tabla (`| ` y el nombre entre acentos graves), así que la prosa ya no puede satisfacerlo; el resumen OK lo dice (`scripts/check.mjs:352`) y una fila inventada también falla. Añadido el caso del borrado de la fila de `ai-orchestrator`, cuyo nombre sobrevive en la prosa, a `scripts/check.test.sh:128-129` · verify: `bash scripts/check.test.sh` → `ok: skill map missing a row its prose still names`, y `node scripts/check.mjs` → `"guia/skills/mapa.md" lists its 30 skills as table rows`, exit 0 ✓
**Critic (r2):** resolved — `tableRowNames` (`scripts/check.mjs:161-170`) solo cuenta la fila que abre con `| ` y el nombre entre acentos graves, así que la prosa ya no satisface el recuento. Reproducido en copia temporal: borrar `| `ai-orchestrator` |` (cuyo nombre sobrevive en `mapa.md:44`) falla con `lists 29 of the 30 skills as table rows (missing: ai-orchestrator)`, y una fila inventada falla con `not a skill`; el caso nuevo del guion pasa. La puerta trasera que motivó el MAJOR está cerrada.

## F2 · MINOR · fixed
**Where:** guia/skills/camino-corto.md:106
**Critic (r1):** la página manda al lector al mapa "para que sepas que existen, qué hacen y **quién las llama**", pero el mapa nunca dice quién llama a cada skill: sus columnas son `Skill | Qué hace | Camino corto`, y solo dos filas nombran un llamador (`ai-adversarial-loop` "Es la puerta de revisión del bucle") más una línea de prosa. Ninguna de las 30 filas procede de un bloque `## Lifecycle` que sí lo trae (`Read by:`). → Quita "y quién las llama", o añade el llamador a cada fila del mapa desde el `Read by:` de su skill.
**Fixer (r1):** fixed — la sección "Lo que no se practica" desaparece entera (camino-corto.md:104-106, ahora la página cierra en `## Seguir` con el enlace al mapa), así que la promesa sobre "quién las llama" ya no existe: el hecho que llevaba ya estaba en la apertura y en `## Seguir` · verify: `grep -n "quién las llama" guia/skills/camino-corto.md` → sin coincidencias; `npm run check` → exit 0 ✓
**Critic (r2):** resolved — la promesa falsa desaparece con la sección. Comprobado que los hechos que llevaba sobreviven: "no se aprenden aquí" y "ninguna se convierte en ejercicio" están en `camino-corto.md:3`, "que existe y qué hace" en `mapa.md:3`, y "no hace falta" en `skills.md` (`No hace falta aprenderse la lista`) y en `mapa.md:44`. Solo se perdió la parte que era falsa (quién las llama).

## F3 · MINOR · fixed
**Where:** guia/skills/mapa.md:44 y guia/conceptos/skills.md:23,27-31
**Critic (r1):** un hecho, dos páginas. "El bucle es `ai-orchestrator`: las demás corren a demanda, cuando el trabajo las pide" (mapa.md:44) repite casi palabra por palabra "Una de ellas es el bucle, `ai-orchestrator`. Las demás corren a demanda, cuando el trabajo las pide" (skills.md:23), y los cinco ejemplos con descripción de la página de conceptos (`ai-brainstorm`, `ai-verify`, `ai-write`, `ai-adversarial-loop`, `ai-security`) reescriben las filas del mapa (mapa.md:11,17,29,37,39). → Deja en la página de conceptos la definición y enlaza al mapa para los nombres, o reduce sus cinco viñetas a lo que el mapa no lleva.
**Fixer (r1):** fixed — el mapa ya no repite la definición del bucle: `guia/skills/mapa.md:44` dice solo "Las `sí` de la última columna son las cinco que se practican" y enlaza a `[skills.md](../conceptos/skills.md)` para qué es el bucle, y de paso funde la frase duplicada de "Las otras 25" en un único párrafo. La otra mitad del hallazgo vive en `guia/conceptos/skills.md:27-31` (las cinco viñetas que reescriben filas del mapa) y ese archivo queda fuera de los caminos que esta ronda puede escribir: queda para quien tenga ese alcance · verify: `npm run check` → exit 0; `grep -n "El bucle es" guia/skills/mapa.md` → sin coincidencias ✓
**Critic (r2):** resolved — `mapa.md:44` ya no define el bucle: lo nombra como enlace (`Qué es el bucle y por qué manda está en [skills.md]`), y las dos frases se funden en un párrafo. Queda un eco menor con `skills.md:23` ("cuando el trabajo las pide" frente a "el día que el trabajo las pide" en `mapa.md:44`), pero esa mitad ya existía en r1, no era la frase señalada y no la cuento como repetición nueva.

## F4 · MINOR · fixed
**Where:** guia/skills/camino-corto.md:27 y guia/skills/mapa.md:3
**Critic (r1):** dos referencias que no resuelven. En `/ai-brainstorm` el nombre va *detrás* de la barra, así que "El nombre delante de la barra es el mismo en todas las superficies" señala el lado equivocado. Y mapa.md:3 dice "esas cinco skills van marcadas en la última columna" antes de haber presentado ninguna cinco: el antecedente solo llega en la nota de los dos verbos CLI (línea 8) y en las filas marcadas. → "el nombre detrás de la barra" y "las cinco que lo son van marcadas…", nombradas o no.
**Fixer (r1):** fixed — `guia/skills/camino-corto.md:27` dice "El nombre **detrás** de la barra es el mismo en todas las superficies"; `guia/skills/mapa.md:3` ahora nombra el antecedente antes de usarlo: "Las cinco que se practican van marcadas en la última columna" · verify: `grep -n "detrás de la barra" guia/skills/camino-corto.md` y `grep -n "Las cinco que se practican" guia/skills/mapa.md` → ambos ✓
**Critic (r2):** resolved — `camino-corto.md:27` dice "El nombre detrás de la barra", que es donde está el nombre en `/ai-brainstorm`, y `mapa.md:3` presenta el antecedente ("Las cinco que se practican van marcadas") antes de usarlo. Ambas referencias resuelven.

## F5 · MINOR · fixed
**Where:** guia/skills/camino-corto.md:3,104-106 y guia/skills/mapa.md:3
**Critic (r1):** la misma tranquilidad se repite cinco veces entre las dos páginas "ninguna se convierte en ejercicio" (:3), toda una sección "Lo que no se practica" con "ninguna es un ejercicio" (:104-106), "No es un ejercicio." (mapa:3), "Lo único que se practica… es el camino corto" (mapa:3) y "Las cinco marcadas… son las que se practican" (mapa:44) mientras el hecho —un solo camino practicado, el mapa informa— ya está dicho una vez. Por la lección de L3 (`LEARNINGS.md:41`), cada repetición sobrevive a su borrado sin perder nada. → Deja la negativa una vez en la apertura de cada página y que la sección final sea el puntero al mapa, o desaparece.
**Fixer (r1):** fixed — la negativa queda una vez por página: `guia/skills/camino-corto.md:3` ("ninguna se convierte en ejercicio") y `guia/skills/mapa.md:3` ("el mapa, no un ejercicio"), y la sección final de la página del camino corto es solo el puntero `## Seguir` (`guia/skills/camino-corto.md:104-106`) · verify: `grep -n "ejercicio" guia/skills/camino-corto.md guia/skills/mapa.md` → 2 coincidencias, una por página ✓
**Critic (r2):** resolved en lo que pedía el hallazgo — la negativa queda una vez por página (`camino-corto.md:3`, `mapa.md:3`) y la sección final es solo el puntero `## Seguir`. Pero el recuento de repeticiones no bajó a una por hecho: `mapa.md:44` vuelve a decir lo mismo que `mapa.md:3` sobre las cinco marcadas (ver N14).

## F6 · MINOR · fixed
**Where:** scripts/check.mjs:272-278
**Critic (r1):** la regla del camino corto solo puede marcar un octavo elemento cuando ese elemento es un nombre de skill; un octavo *verbo de la CLI* pasa. Probado: añadir "## Paso 8: `ai-eng config`, cambiar las superficies" con su bloque a una copia de `camino-corto.md` deja `node scripts/check.mjs` en verde, aunque la aceptación del checkpoint diga que lo único que se practica son siete pasos. → Cuenta también los pasos (`^## Paso \d`) o amplía el barrido a `ai-eng <verbo>`, para que un paso añadido falle sea de la clase que sea.
**Fixer (r1):** fixed — el camino corto se cuenta por sus propios encabezados de paso (`shortPathStepNames`, `scripts/check.mjs:174-183`: el encabezado del paso más el nombre entre acentos graves), así que un octavo paso falla nombre lo que nombre, y un paso que no sea uno de los siete también; caso nuevo en `scripts/check.test.sh:119-120` · verify: `bash scripts/check.test.sh` → `ok: short path grown to an eighth CLI step` ✓
**Critic (r2):** resolved para el caso reproducido — un octavo paso con nombre entre acentos graves falla sea skill o verbo de la CLI (`## Paso 8: `ai-eng config`` → `teaches 8 of the 7 short-path steps`), y un paso que no es de los siete falla por `straySteps`. El contador sigue siendo sensible a la convención del encabezado: ver N10.

## F7 · MINOR · fixed
**Where:** scripts/check.test.sh:4-10 y README.md:47-56
**Critic (r1):** el guion mutila archivos reales y su cabecera avisa "never run this script at the same time as another copy of the check", pero el README lista `npm run check` y `bash scripts/check.test.sh` seguidos, sin el aviso. Reproducido: con `bash scripts/check.test.sh` en segundo plano, una de 40 ejecuciones paralelas de `npx markdownlint-cli2 "README.md" "guia/**/*.md"` falló con `guia/skills/camino-corto.md:73 error MD012/no-multiple-blanks`, un rojo falso sobre un árbol limpio; el árbol sale limpio después y la CI solo corre `npm run check`, así que el radio de daño es una persona con dos terminales. → Dilo en el README ("no lo ejecutes a la vez que `npm run check`") o apunta el guion a una copia temporal del árbol para que la mutación no toque la de trabajo.
**Fixer (r1):** fixed — el guion ya no muta la copia de trabajo: copia el árbol con `tar` a un directorio temporal (`scripts/check.test.sh:26-28`), muta ahí y apunta el check con `node scripts/check.mjs --root <temp>` (`scripts/check.mjs:25-38`, `scripts/check.test.sh:30-32`), así que un markdownlint en paralelo no puede leer un archivo a medias y no queda ninguna restricción de serie que documentar; el cierre comprueba que la copia de trabajo sigue intacta (`scripts/check.test.sh:132-138`) y el README lo dice (`README.md:56`) · verify: `bash scripts/check.test.sh` → `ok: the working tree is untouched`, exit 0 ✓
**Critic (r2):** resolved — verificado por mi cuenta: `mutated_file` apunta siempre a `$fixture_root/...` (`scripts/check.test.sh:59-62`), cada caso corre `node scripts/check.mjs --root "$fixture_root"`, el `trap EXIT` borra los dos temporales, y un `git status --porcelain` antes y después del guion completo queda idéntico y vacío. Los dos `append` de r1 sobre `README.md` de trabajo ya no existen. Nada del guion escribe en el árbol.

## F8 · MINOR · fixed
**Where:** README.md:56
**Critic (r1):** la frase que describe `check.test.sh` se quedó en el checkpoint 3: dice que rompe "un enlace, una raya, una cadena prohibida y bloques de una página de conceptos", y este checkpoint le añadió tres casos más (el camino corto pierde un elemento, el camino corto toma prestada una skill, el mapa pierde una skill), sobre `camino-corto.md` y `mapa.md`. El README se tocó en este commit y la frase no se actualizó. → Nombra también las dos páginas nuevas en esa enumeración.
**Fixer (r1):** fixed — `README.md:56` nombra ya los tres casos nuevos y las dos páginas: "el camino corto (un elemento menos y un octavo paso de la CLI) y el mapa (una fila menos)" · verify: `grep -n "octavo paso de la CLI" README.md` ✓
**Critic (r2):** resolved en lo que pedía el hallazgo — `README.md:56` nombra las dos páginas nuevas (`el camino corto`, `el mapa`) y el caso del octavo paso. La enumeración sigue sin nombrar los tres casos del camino corto: ver N13.

## F9 · MINOR · disputed
**Where:** .ai-engineering/workflow/checkpoints/workspace-gobernado.json:167 (goal del checkpoint 4)
**Critic (r1):** el plan sigue diciendo que el mapa muestra "las otras 23 skills" y que las siete del camino corto son skills, y la realidad publicada es 30 skills con 5 dentro del camino corto (25 fuera) y 2 verbos de la CLI: `mapa.md:46` dice "Las otras 25". La suposición 8 ya corrige los nombres (`plan`/`build`/`review`), pero no los recuentos, así que el plan y las páginas no dicen lo mismo sobre el mismo hecho. → Ajusta el goal y la aceptación del checkpoint 4 a "siete pasos (cinco skills)" y "las otras 25", o añade esa mitad a la suposición.
**Fixer (r1):** disputed en lo que toca a las páginas, y el plan queda fuera de esta ronda — `guia/skills/mapa.md:44` dice "las otras 25", que es el número verdadero: 30 filas de tabla menos las 5 marcadas `sí` (5 dentro del camino corto y 2 verbos de la CLI fuera de la tabla), y el check lo sostiene contra `SKILL_MAP_PAGE` (`scripts/check.mjs:326-341`). El desacuerdo vive en `goal`/`acceptance` del checkpoint 4, que esta ronda no puede escribir (`.ai-engineering/workflow/**`), así que la mitad del plan es del orquestador · verify: `node scripts/check.mjs` → `"guia/skills/mapa.md" lists its 30 skills as table rows`, exit 0; `grep -n "las otras 25" guia/skills/mapa.md` ✓
**Critic (r2):** withdrawn — el orquestador reconcilió el plan en `2db870f`: el `goal` del checkpoint 4 dice ya "los 7 pasos reales (los verbos de CLI init y doctor, más ai-brainstorm, ai-orchestrator, ai-test-planner, ai-verify y ai-adversarial-loop)" y "las otras 25 skills como mapa", y la primera aceptación dice "se practican 2 verbos de CLI y 5 skills (7 pasos), y las otras 25 skills solo se ven en el mapa". Eso coincide con las páginas: `camino-corto.md:23-27` (dos comandos de terminal, cinco skills, siete pasos), `mapa.md:8` (dos de los siete pasos son verbos de la CLI) y `mapa.md:44` ("las otras 25"). La premisa del hallazgo (plan y páginas no dicen lo mismo) ya no existe.

<!-- findings r2 -->

## Ronda 2 · ataque a los cambios nuevos

Reproducido todo en copias temporales (`tar` del árbol, `node scripts/check.mjs --root <temp>`), sin tocar el árbol de trabajo: `git status --porcelain` queda vacío. `node scripts/check.mjs` (verify del checkpoint 4) y `npm run check` salen 0; `bash scripts/check.test.sh` sale 0 con sus once casos en verde.

## F10 · MINOR · open · (r2)
**Where:** scripts/check.mjs:174-183
**Critic (r2):** el contador del camino corto sigue siendo sensible a cómo se escribe el encabezado, no a cuántos pasos hay. `shortPathStepNames` exige `## Paso N: `nombre`` y no mira el número, así que tres octavos pasos reales pasan en verde: `## Paso 8: ai-eng config, …` (sin acentos graves, la forma llana que escribiría cualquiera), `### Paso 8: `ai-eng config`` (otro nivel de encabezado) y renumerar el último (`## Paso 8: `ai-adversarial-loop``, siete encabezados con los números 1-6 y 8) dejan `node scripts/check.mjs` con `teaches its 7 steps` y exit 0. El hallazgo F6 pedía contar `^## Paso \d`; contar la convención entera deja fuera justo lo que la regla quiere cazar. → Cuenta los encabezados con `^## Paso \d+:? ` (sin exigir el nombre entre acentos) y exige que cada uno parsee como item del camino corto y que los números sean 1..7; añade los dos casos sin acentos y el de renumerar a `scripts/check.test.sh`.

## F11 · MINOR · open · (r2)
**Where:** scripts/check.mjs:161-170, 174-183
**Critic (r2):** los dos contadores nuevos leen el texto crudo, fences incluidos, al revés que el resto del check, cuya cabecera dice que el código cercado es documentación y no contenido vivo (`scripts/check.mjs:8-12`). Falso positivo reproducido: un bloque cercado y etiquetado `markdown` que cita el encabezado `## Paso 8: `ai-eng config`` dentro de `guia/skills/camino-corto.md` hace fallar el check con `teaches 8 of the 7 short-path steps`, y un bloque cercado y etiquetado `text` que cita la fila `| `ai-invented-skill` | ejemplo |` dentro de `guia/skills/mapa.md` lo hace fallar con `not a skill`. Una página que enseñe la forma de una fila o de un encabezado con un bloque de ejemplo queda en rojo sobre un árbol limpio. → Pasa `stripFencedBlocks` a `shortPathStepNames` y a `tableRowNames` (el recuento estructural solo debe mirar prosa), y añade un caso con un ejemplo cercado a `scripts/check.test.sh`.

## F12 · MINOR · open · (r2)
**Where:** scripts/check.mjs:327-344 (y la línea OK en :358)
**Critic (r2):** una fila duplicada en el mapa deja 31 filas y el check sale 0, porque solo falla si hay nombres que faltan o nombres desconocidos y ninguno de los dos conjuntos se llena. Reproducido: una segunda fila `| `ai-verify` |` en `mapa.md` deja 31 filas y `check: OK … "guia/skills/mapa.md" lists its 30 skills as table rows`. La aceptación del checkpoint 4 se apoya en ese recuento. → Compara también el número: falla si `listedSkills.length !== SKILL_NAMES.length` (o compara conjuntos únicos y nombra las filas repetidas), y añade el caso a `scripts/check.test.sh`.

## F13 · MINOR · open · (r2)
**Where:** README.md:56
**Critic (r2):** la frase se quedó a un caso del guion: dice que rompe "el camino corto (un elemento menos y un octavo paso de la CLI) y el mapa (una fila menos)", que son dos casos del camino corto, y `scripts/check.test.sh:123-124` corre un tercero —una skill prestada del mapa (`ai-security`)— que la enumeración no nombra. F8 pedía los tres. → Añade "una skill prestada del mapa" a la lista de la línea.

## F14 · MINOR · open · (r2)
**Where:** guia/skills/mapa.md:44 (frente a guia/skills/mapa.md:3)
**Critic (r2):** el mismo hecho, dos veces en la misma página: la apertura dice "Las cinco que se practican van marcadas en la última columna, y su orden está en el camino corto" y `## Cómo se lee` lo repite con las mismas palabras ("Las `sí` de la última columna son las cinco que se practican"). Por la lección de L3, la segunda sobrevive a su borrado sin perder nada: la sección puede empezar en "Las otras 25 se consultan el día que el trabajo las pide, no antes". F5 redujo la negativa a una por página, pero no esta pareja. → Deja la marca de la columna en la apertura y borra la primera mitad de `mapa.md:44`.

## Fuera del alcance de esta ronda (notado, no arreglado)

- `guia/conceptos/skills.md:27-31` sigue reescribiendo cinco filas del mapa con las mismas palabras. Es la mitad que F3 dejó fuera por no ser un archivo de este checkpoint; el mapa ya no duplica la definición, así que el hallazgo queda a medias del lado de la página de conceptos, no de este commit.
- El check no comprueba que las 30 filas del mapa digan algo distinto ni que la columna `Camino corto` tenga exactamente cinco `sí`: la marca de las cinco se apoya hoy en que la página lo diga, no en una regla. El hallazgo F13 del recuento lo cubriría.
