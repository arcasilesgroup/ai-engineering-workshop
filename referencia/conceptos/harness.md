# Harness

Un harness es la pieza que se pone entre tu repositorio y el modelo: mira cada llamada que tu agente quiere hacer y decide si pasa antes de que se ejecute. En este taller el harness es `ai-eng`, y trabaja por debajo del agente que ya usas.

La palabra inglesa significa arnés: sujeta a quien trabaja en altura sin hacer el trabajo por él. Aquí el arnés es `ai-eng` y quien trabaja es tu agente.

## Para qué sirve

Tu agente puede pedir cualquier cosa. Sin nada en medio, la petición se convierte en acción y te enteras después. `ai-eng` para tres cosas antes de que pasen:

1. Enseñar una contraseña o una clave, por ejemplo al leer un archivo `.env` con valores.
2. Saltarse las comprobaciones del proyecto, como hace `git commit --no-verify`.
3. Forzar un push sobre `main` o `master`, que borraría lo que otros ya integraron.

Todo lo demás pasa sin ruido. A veces añade una nota para el agente, por ejemplo cuando una página trae texto que parece una orden, pero no lo para.

## La analogía

La aduana de un aeropuerto.

El viajero es el modelo: elige el destino, prepara el equipaje y decide qué lleva. La aduana no vuela el avión y no cambia el destino. Mira lo que entra, retiene lo que está en una lista corta y deja pasar el resto.

La lista está escrita: a dos viajeros con la misma maleta les contesta lo mismo.

## En qué se diferencia del modelo

| | El modelo | El harness |
| --- | --- | --- |
| Dónde vive | casi siempre, en la nube de un proveedor | en tu máquina |
| Qué hace | propone y escribe | decide antes de que se ejecute |
| Llama a un modelo | es el modelo | nunca |

Ese "nunca" es literal: `ai-eng` no le pide a ningún modelo que juzgue una llamada. Aplica reglas escritas y contesta en milisegundos.

El harness tampoco es el agente. El agente es quien trabaja: lee, edita y ejecuta. El harness es quien le contesta sí, no, o "así no".

## En qué se diferencia de los hooks

El harness es quien decide. Los [hooks](./hooks.md) son los puntos donde le dejan decidir. Si no hay hook, no hay decisión: tus reglas quedan escritas y apagadas.

## Lo que no hace

Si una comprobación falta, se rompe o no entiende la orden, la llamada se ejecuta y queda una nota. `ai-eng` prefiere no bloquearte por un fallo suyo. Por eso no es una caja fuerte: evita los atajos de un agente con prisa, no a alguien decidido a rodearlo.

## Pruébalo

Cada respuesta se guarda en un recibo, dentro de `.ai-engineering/receipts/`. Pide el último y léelo.

```bash
cat "$(ls -t .ai-engineering/receipts/*PreToolUse*.json | head -1)"
```

Resultado esperado: una línea de JSON con lo que pasó. Este es el recibo de un push forzado sobre `main`:

```json
{"schema":"urn:ai-eng:receipt:2","operation_id":"7c60c8fc","ts":"2026-12-29T15:02:35.779Z","event":"PreToolUse","surface":"claude-code","tool":"Bash","guards":{"ran":["no-verify","main-branch"],"denied_by":"main-branch"},"latency_ms":1,"outcome":"deny","session_id":"demo"}
```

Se lee así: la llamada era un `Bash`, la mandó Claude Code (`surface`), la miraron los guardianes `no-verify` y `main-branch`, y el segundo dijo que no (`denied_by`). La respuesta (`outcome`) fue `deny` y tardó un milisegundo.

Si el tuyo dice `"outcome":"allow"` y `"denied_by":null`, la llamada pasó. Es lo normal.

Si la carpeta todavía no existe, `ai-eng` aún no ha revisado nada en este repositorio: ejecuta `ai-eng doctor` y repite.

## Seguir

El siguiente concepto son los [hooks](./hooks.md): los puntos donde el harness decide.
