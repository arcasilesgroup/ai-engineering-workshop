# Agentes

Un agente es un papel con su encargo escrito: un nombre, para qué sirve, qué herramientas puede usar y qué tiene que hacer. Cuando el trabajo pide ese papel, el modelo lee ese encargo y trabaja como ese papel.

La palabra agente se usa para muchas cosas. Aquí significa solo eso: un papel guardado en un archivo.

## La analogía

La ficha de un puesto de trabajo.

El puesto existe aunque no haya nadie sentado: tiene su descripción, sus tareas y sus permisos. Cuando hace falta, llega alguien y trabaja según esa ficha. No hay que contratar a una persona distinta para cada puesto: la misma persona puede ocupar el puesto de revisor si lee su ficha.

Quien se sienta en el puesto es el [subagente](./subagentes.md). El papel es el agente; quien llega a trabajar es el subagente.

## En qué se diferencia de un subagente

| | Agente | Subagente |
| --- | --- | --- |
| Qué es | un papel, escrito en un archivo | un trabajador que ocupa ese papel ahora |
| Cuánto vive | mientras el archivo exista | una tarea: arranca y se va |
| Contexto | ninguno propio | uno nuevo, vacío al empezar |

## Los cinco papeles que instala ai-eng

- `checkpoint-planner`: parte una idea grande en paradas pequeñas y ordenadas, con sus pruebas.
- `adversarial-reviewer`: la última puerta antes de aceptar. Supone que el código está mal hasta que se demuestre lo contrario, y no escribió ese código.
- `fixer`: arregla lo que encontró la revisión, o discute el hallazgo con pruebas.
- `ui-behavior-reviewer`: compara la interfaz viva con su prototipo: estados, textos, etiquetas.
- `ui-visual-reviewer`: mira la interfaz con los ojos, comparando medidas y no opiniones.

No eliges el papel a mano en cada paso: la skill del bucle lanza el que toca. Y una regla que no se salta nunca: quien escribe el código no lo revisa.

## Pruébalo

Lista los papeles que tienes y lee la cabecera del revisor.

```bash
ls ~/.ai-engineering/agents
sed -n '1,6p' ~/.ai-engineering/agents/adversarial-reviewer.md
```

Resultado esperado: los cinco nombres, y después la cabecera de un encargo real.

```text
adversarial-reviewer.md
checkpoint-planner.md
fixer.md
ui-behavior-reviewer.md
ui-visual-reviewer.md
---
name: adversarial-reviewer
description: Hostile, isolated code review of a feature checkpoint's changes. Assumes the code is wrong until proven otherwise, ...
tools: Read, Glob, Grep, Bash, Edit, Write
model: opus
---
```

Eso es un agente: un nombre, un encargo y sus herramientas (la descripción va recortada aquí). Si miras la carpeta de agentes de tu superficie (en Claude Code, `~/.claude/agents`) verás más papeles: los que ya tenías tú.

## Seguir

El siguiente concepto son los [subagentes](./subagentes.md): los trabajadores que ocupan estos papeles.
