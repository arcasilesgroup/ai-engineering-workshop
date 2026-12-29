# Hooks

Un hook es un punto fijo del trabajo donde tu agente, o git, deja que otro programa conteste antes de seguir. El agente pide, el hook responde, y la llamada se ejecuta o se para. En este taller quien responde es `ai-eng` ([harness.md](./harness.md)).

Hook significa gancho: el programa donde vive tu agente ofrece unos pocos ganchos, siempre en los mismos sitios, y tú cuelgas ahí el tuyo.

## La analogía

Los enchufes de una casa.

Tú no decides dónde hay corriente. La casa trae enchufes en sitios fijos: uno antes de cada llamada, otro al terminar el turno del agente. Si no hay enchufe, tu aparato no funciona por muchas ganas que tenga.

El hook es el enchufe y el harness es el aparato que enchufas. Confiar el workspace en tu agente, el paso 5 de [02-gobernar-tu-repo.md](../../workshop/02-gobernar-tu-repo.md), es lo que da la luz.

## Las tres respuestas

Antes de una llamada, el hook devuelve una de tres respuestas.

| Respuesta | Qué significa |
| --- | --- |
| adelante | ejecuta la llamada tal cual |
| no | la llamada no se ejecuta, y esta es la razón |
| comando reescrito | adelante, pero ejecuta esta otra versión |

La decisión llega antes de que la llamada corra. Si es un no, no hay nada que deshacer. Y cada respuesta deja su recibo ([harness.md](./harness.md#pruébalo)).

## Las tres capas que tienes puestas

1. **Antes de cada llamada del agente.** Cinco guardianes en orden fijo, y manda el primer no. Tres pueden parar la llamada: `no-verify` (saltarse las comprobaciones), `main-branch` (forzar un push sobre `main` o `master`) y `spoken-secret` (enseñar una clave). Los otros dos no paran nada: `injection` avisa de que un texto parece una orden y `wrap` reescribe el comando de pruebas para que solo salgan los fallos.
2. **Al final del turno del agente.** `stop-checks` ejecuta las comprobaciones de los archivos que cambiaron y le devuelve al agente lo que falle, para que lo arregle quien lo escribió.
3. **En cada commit y cada push.** Son los hooks de git: `pre-commit`, `commit-msg` y `pre-push`. Buscan claves en lo que vas a guardar y miran la forma del mensaje. Son los mismos para ti y para el agente.

## Pruébalo

Haz a mano la pregunta que hace tu agente antes de ejecutar `git commit -n`. No puede hacer daño: solo pregunta, no ejecuta nada.

```bash
printf '%s' '{"hook_event_name":"PreToolUse","session_id":"demo","tool_name":"Bash","tool_input":{"command":"git commit -n -m x"}}' | ai-eng chain PreToolUse; echo "exit=$?"
```

Resultado esperado:

```text
[ai-eng] no-verify: `git commit -n` skips the git hooks, which every commit here goes through. Run the command without it and fix what the hooks report.
exit=2
```

La primera línea es la razón, y la lee el agente. La última es la que manda: `exit=2` es el no.

El comando reescrito se ve así:

```bash
printf '%s' '{"hook_event_name":"PreToolUse","session_id":"demo","tool_name":"Bash","tool_input":{"command":"bun test"}}' | ai-eng chain PreToolUse
```

Resultado esperado:

```json
{"permission":"allow","updatedInput":{"command":"ai-eng wrap test --base64 YnVuIHRlc3Q"}}
```

El agente pidió `bun test`. Lo que se ejecuta son las mismas pruebas a través de `ai-eng`, que solo le enseña los fallos y un resumen. `YnVuIHRlc3Q` es `bun test` escrito en base64.

Estos ejemplos son para bash o zsh. En Windows, pégalos en Git Bash.

## Seguir

El siguiente concepto son las [skills](./skills.md): las recetas que el agente sigue.
