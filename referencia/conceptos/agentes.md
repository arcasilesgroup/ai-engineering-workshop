# Agentes

Un agente es un papel con su encargo escrito: un nombre, para qué sirve, qué herramientas puede usar y qué tiene que hacer. Cuando el trabajo pide ese papel, el modelo lee ese encargo y trabaja como ese papel.

La palabra se usa también para el programa con el que programas, como Claude Code, y así la usa el resto del taller. En esta página significa solo lo primero: un papel guardado en un archivo.

## La analogía

La ficha de un puesto de trabajo.

El puesto existe aunque no haya nadie sentado: tiene su descripción, sus tareas y sus permisos. Cuando hace falta, llega alguien y trabaja según esa ficha. No hay que contratar a una persona distinta para cada puesto: la misma persona puede ocupar el puesto de revisor si lee su ficha.

Quien se sienta en el puesto es el [subagente](./subagentes.md). El papel es el agente; quien llega a trabajar es el subagente.

## En qué se diferencia de un subagente

| | Agente | Subagente |
| --- | --- | --- |
| Qué es | un papel, escrito en un archivo | un trabajador que ocupa ese papel ahora |
| Cuánto vive | mientras el archivo exista | una tarea: arranca y se va |
| Contexto | ninguno propio | uno nuevo, sin tu conversación |

## Los dos papeles que instala ai-eng

- `ui-behavior-reviewer`: comprueba si la pantalla se comporta como su prototipo: estados, textos, etiquetas e interacciones.
- `ui-visual-reviewer`: compara capturas de la pantalla y del prototipo: tamaños, espacios, tipografía y color.

Los llama la skill `ai-review-ui`; no tienes que elegirlos tú. Los dos solo leen: ninguno tiene permiso para cambiar un archivo, así que quien revisa no puede arreglar a escondidas lo que encuentra.

## Pruébalo

Lista los papeles que tienes y lee la cabecera de uno.

```bash
ls ~/.ai-engineering/agents
sed -n '1,6p' ~/.ai-engineering/agents/ui-visual-reviewer.md
```

Resultado esperado: los dos nombres, y después la cabecera de un encargo real, con la descripción recortada aquí.

```text
ui-behavior-reviewer.md
ui-visual-reviewer.md
---
name: ui-visual-reviewer
description: Compares state-matched screenshot pairs (prototype vs live) for layout, spacing, ...
tools: Read, Glob, Grep
model: opus
---
```

Eso es un agente: un nombre, un encargo y sus herramientas. En `tools` no hay ninguna que escriba.

Si ves más de dos, son de una versión anterior y no molestan. En la carpeta de tu programa (en Claude Code, `~/.claude/agents`) pueden aparecer otros: los que ya tenías tú.

## Seguir

El siguiente concepto son los [subagentes](./subagentes.md): los trabajadores que ocupan estos papeles.
