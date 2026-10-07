# Memoria

La memoria es lo que queda cuando la sesión termina. En `ai-eng` no es conversación: son archivos escritos en tu repositorio. Cierras la terminal, borras la conversación, y el estado sigue ahí.

Memoria aquí significa estado durable en disco, no un modelo que recuerda. La diferencia importa y se explica al final de esta página.

## La analogía

El cuaderno de campo, no la cabeza.

La conversación es una pizarra: se borra al salir de la sala. El cuaderno se queda en la estantería con lo que anotaste: qué probaste, qué falló, por qué se decidió lo que se decidió. Al día siguiente nadie recuerda la reunión, y el cuaderno la cuenta igual.

El cuaderno tiene una virtud que la cabeza no tiene: se puede leer en voz alta delante de otro.

## Dónde vive

Todo esto está en tu repositorio y sobrevive a cualquier sesión:

- `.ai-engineering/`: la configuración, las reglas de arquitectura, las excepciones, el `PRD.html` y el plan del bucle en `workflow/checkpoints/<slug>.json`. El bucle lee ese archivo para saber dónde está y lo escribe después de cada paso, así que `/ai-orchestrator resume <slug>` continúa tras un corte o un `/clear`.
- `.ai-engineering/receipts/`: un recibo por cada decisión del harness, la pieza que decide antes de cada llamada ([su página](./harness.md)). En este repositorio están fuera del control de versiones, así que viven en tu disco y no viajan en el historial.
- `DECISIONS.md`: lo que se decidió y por qué.
- `LEARNINGS.md`: lo que falló y la lección. El registro es de solo añadir: una entrada no se edita ni se borra.
- `CHANGELOG.md`: lo que cambió, para quien lee después.
- Git: el historial es la última memoria, la que no se puede reescribir sin que se note.

Esa es la razón de fondo: el estado está en archivos que se leen y se revisan, no dentro de una conversación que solo existe en tu pantalla.

## En qué se diferencia del contexto

El [contexto](./contexto.md) es lo que el modelo tiene delante ahora y desaparece con la tarea. La memoria es lo que queda en disco. Se unen en un sentido: la memoria solo ayuda cuando vuelve a entrar en el contexto, y por eso el encargo de cada trabajador dice qué archivos leer primero.

## Lo que `ai-eng` no hace

Sería fácil prometer de más aquí, así que va dicho: `ai-eng` no recuerda conversaciones entre sesiones. No hay memoria de chat, no hay nada que sepa lo que hablaste la semana pasada.

Si quieres eso, se consigue con un servidor MCP opcional, por ejemplo Engram, que instalas y ejecutas tú. Es una pieza aparte: `ai-eng` no la trae, no la gobierna y no la necesita para funcionar. La memoria que sí trae es la de los archivos de arriba.

## Pruébalo

Mira el rastro que deja una función terminada.

```bash
git log --oneline -6
```

Resultado esperado: seis líneas con el trabajo y sus revisiones, de la más reciente a la más antigua.

```text
10f02f5 chore(workspace-gobernado): checkpoint 2 review gate passed
92805e3 fix(workspace-gobernado): checkpoint 2 round 2 findings (verified identity remedy, update scope, CI sentence)
9fe6834 fix(workspace-gobernado): checkpoint 2 review findings (verified binary behaviour)
934e3d5 feat(workspace-gobernado): checkpoint 2 real install path to doctor green
92d8096 chore(workspace-gobernado): checkpoint 1 review gate passed
aa47849 fix(workspace-gobernado): checkpoint 1 review findings (link forms, changelog, docs-only AGENTS)
```

Nada de eso está en la memoria de nadie: está en el repositorio, y por eso se puede mostrar, revisar y deshacer.

## Volver

Los siete conceptos empiezan en [harness.md](./harness.md) y el índice del taller está en el [README](../../README.md).
