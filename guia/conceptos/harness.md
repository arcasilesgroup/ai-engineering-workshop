# Harness

Un harness es la pieza que se pone entre tu repositorio y el modelo: lee cada llamada que tu agente quiere hacer, decide si se permite, y solo entonces la deja pasar. En este taller el harness es `ai-eng`, y trabaja por debajo del agente que ya usas.

El nombre viene del banco de pruebas: el arnés que sujeta la pieza y la conecta al resto sin que la pieza toque el suelo. Aquí la pieza que sujeta es tu agente.

## Para qué sirve

Tu agente puede pedir cualquier cosa: saltarse un hook, silenciar un linter, borrar una carpeta, leer una página que trae instrucciones escondidas. Sin nada en medio, la petición se convierte en acción y te enteras después. El harness existe para que te enteres antes.

También sirve para lo contrario: para dejar pasar sin ruido lo que sí quieres. Una regla que siempre da la misma respuesta es código, no un recordatorio que hay que tener presente en cada llamada.

## La analogía

La aduana de un aeropuerto.

El viajero es el modelo: elige el destino, prepara el equipaje y decide qué lleva. La aduana no vuela el avión y no cambia el destino. Solo mira lo que entra y decide si pasa.

El viajero no puede rodear la aduana: la puerta es la aduana. Y la aduana no es un viajero más: no compra billetes ni opina del destino.

## En qué se diferencia del modelo

| | El modelo | El harness |
| --- | --- | --- |
| Dónde vive | en la nube del proveedor | en tu máquina, dentro del repositorio |
| Qué hace | propone y escribe | decide antes de que se ejecute |
| Llama a un modelo | es el modelo | nunca, cero llamadas |

Ese "nunca" es literal: `ai-eng` no le pide a ningún modelo que juzgue una llamada. Aplica reglas escritas y contesta en milisegundos. Una decisión que dependiera de la red sería lenta y frágil, y aquí no hay red.

El harness tampoco es el agente. El agente es quien trabaja: lee, edita y ejecuta. El harness es quien le contesta sí, no, o "así no".

## En qué se diferencia de los hooks

El harness es quien decide. Los [hooks](./hooks.md) son los puntos donde le dejan decidir. La casa pone los enchufes; el harness es la corriente que pasa por ellos. Si no hay hook, no hay decisión: tus reglas quedan escritas y apagadas.

## Pruébalo

Cada decisión se guarda en un recibo, dentro de `.ai-engineering/receipts/`. Pide el último y léelo.

```bash
cat "$(ls -t .ai-engineering/receipts/*PreToolUse*.json | head -1)"
```

Resultado esperado: una línea de JSON con lo que pasó. Se parece a esto:

```json
{"schema":"urn:ai-eng:receipt:2","operation_id":"cd5e52b4","ts":"2026-10-07T08:58:05.482Z","event":"PreToolUse","surface":"claude-code","tool":"Bash","guards":{"ran":["self-protect","no-verify"],"denied_by":"no-verify"},"latency_ms":9,"outcome":"deny","session_id":"demo"}
```

Se lee así: la llamada era un `Bash`, la mandó la superficie `claude-code`, corrieron los guardianes `self-protect` y `no-verify`, y `no-verify` dijo que no (`denied_by`). Tardó 9 milisegundos. Nada de ahí llamó a un modelo.

Si la carpeta todavía no existe, tu repositorio aún no ha decidido nada: repite el ejemplo después de trabajar un rato con tu agente.

## Seguir

El siguiente concepto son los [hooks](./hooks.md): los puntos donde el harness decide.
