# Hooks

Un hook es un punto fijo del ciclo de una llamada (o de la sesión) donde tu agente deja que otro programa conteste. El agente pide, el hook responde, y la llamada se ejecuta o se para. En este taller quien responde es `ai-eng`, la pieza que se pone entre tu repositorio y el modelo y decide antes de cada llamada ([harness.md](./harness.md)).

Hook significa gancho: la casa donde vive tu agente ofrece unos pocos ganchos, siempre en los mismos sitios, y tú cuelgas ahí tu programa.

## La analogía

Los enchufes de una casa.

Tú no decides dónde hay corriente. La casa trae enchufes en sitios fijos: uno antes de cada llamada, otro al terminar la sesión. Si no hay enchufe, tu aparato no funciona por muchas ganas que tenga.

El enchufe no es la electricidad. El hook es el enchufe y el harness es la corriente: por eso confiar el workspace en tu agente, el paso de [02-gobernar-tu-repo.md](../../workshop/02-gobernar-tu-repo.md), es lo que enciende la casa.

## Las tres respuestas

El hook devuelve una de tres respuestas.

| Respuesta | Qué significa |
| --- | --- |
| `allow` | adelante, ejecuta la llamada tal cual |
| `deny` | no, y esta es la razón |
| comando reescrito | adelante, pero ejecuta esta otra versión |

La decisión llega antes de que la llamada corra. Si es `deny`, la herramienta no se ejecuta: no hay daño y no hay nada que deshacer. Y cada respuesta deja su recibo ([harness.md](./harness.md)).

## Las tres capas que tienes puestas

1. La cadena, en cada llamada de herramienta. Seis guardianes en orden fijo y gana el primer `deny`: `self-protect` (nadie toca lo que gobierna la sesión), `no-verify` (nada que se salte un hook o silencie un linter), `policy` (comandos fuera del alcance), `injection` (texto que intenta dar órdenes al modelo), `wrap` (reescribe un comando de pruebas) y `loop` (la misma llamada repetida).
2. El suelo de git, en cada commit y cada push: `pre-commit`, `commit-msg` y `pre-push`. Son los mismos para ti y para el agente, y son la razón por la que se prohíbe `git commit -n`.
3. La puerta de los checkpoints, antes de lanzar un [subagente](./subagentes.md): un trabajador no arranca si la parada anterior no ha pasado.

## Pruébalo

Esta es la misma llamada que lanza la prueba de [03-doctor-en-verde.md](../../workshop/03-doctor-en-verde.md), pero a mano. No puede hacer daño: solo pregunta.

```bash
printf '%s' '{"hook_event_name":"PreToolUse","session_id":"demo","tool_name":"Bash","tool_input":{"command":"git commit -n -m x"}}' | ai-eng chain PreToolUse; echo "exit=$?"
```

Resultado esperado:

```text
[ai-eng] no-verify: git commit -n skips the git hooks, the floor every agent and every person in this repository commits through. Whatever the hooks would have said is what needs fixing. Run the command without it. · this exact call has been denied N times before
{"permission":"deny","continue":false,"user_message":"[ai-eng] no-verify: git commit -n skips the git hooks, ... · this exact call has been denied N times before","userMessage":"...","stop_reason":"...","stopReason":"..."}
exit=2
```

Debajo del mensaje sale la decisión en JSON: `permission` es `deny`, `continue` es `false` y la misma razón se repite en cuatro campos (`user_message`, `userMessage`, `stop_reason`, `stopReason`), recortados aquí. El mensaje de `[ai-eng]` va por la salida de error y el JSON por la salida normal.

El `N` del final cuenta cuántas veces se había denegado ya esa misma orden, y sube con cada intento. La última línea es la que manda: `exit=2` es la denegación.

La tercera respuesta, la reescritura, se ve así:

```bash
printf '%s' '{"hook_event_name":"PreToolUse","session_id":"demo","tool_name":"Bash","tool_input":{"command":"bun test"}}' | ai-eng chain PreToolUse
```

Resultado esperado:

```json
{"permission":"allow","updatedInput":{"command":"ai-eng wrap test -- bun test"}}
```

El agente pidió `bun test` y lo que se ejecuta es `ai-eng wrap test -- bun test`: la misma prueba, con el ruido filtrado.

## Seguir

El siguiente concepto son las [skills](./skills.md): las recetas que el agente sigue.
