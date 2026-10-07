# Skills

Una skill es una receta escrita que tu agente sigue para un tipo de trabajo. Vive en una carpeta con un archivo `SKILL.md` dentro: un nombre, cuándo se usa y los pasos. El agente la lee y la cumple.

Skill significa habilidad. Aquí significa "este trabajo se hace así, y está escrito una vez para que salga igual siempre".

## La analogía

El recetario de una cocina.

El cocinero cocina lo que sabe, pero el recetario fija cómo se hace ese plato en esta casa: los ingredientes, el orden y el punto exacto. Un cocinero nuevo lee la receta y le sale igual que al de siempre.

El recetario no cocina: lee el cocinero. Y la receta no se cambia a mitad del servicio.

## En qué se diferencia de un agente

Una skill dice qué hacer. Un [agente](./agentes.md) dice quién lo hace: es un papel con su encargo escrito. La diferencia se nota cuando se juntan: la skill del bucle le dice al agente que reparta el trabajo entre trabajadores nuevos ([subagentes.md](./subagentes.md)).

Una skill tampoco tiene contexto propio: la ejecuta quien está trabajando, con lo que ese trabajador tiene delante. Un agente sí tiene el suyo.

## Las 30

`ai-eng` instala 30 skills. Una de ellas es el bucle, `ai-orchestrator`. Las demás corren a demanda, cuando el trabajo las pide.

Unas pocas, para que las reconozcas:

- `ai-brainstorm`: pregunta hasta que la idea se puede decir en lenguaje llano.
- `ai-verify`: da veredictos con pruebas, no impresiones.
- `ai-write`: escribe la documentación contra el árbol real del repositorio.
- `ai-adversarial-loop`: la revisión hostil, en rondas, hasta que el código queda limpio.
- `ai-security`: la auditoría de seguridad en seis fases, con un verificador distinto del que encuentra.

No hace falta aprenderse la lista. El mapa completo llega más adelante en el taller, y las demás se enseñan como mapa, nunca como ejercicio.

## Pruébalo

Cuenta las que tienes instaladas y mira el bucle de cerca.

```bash
ls ~/.ai-engineering/skills | wc -l
ls ~/.ai-engineering/skills/ai-orchestrator
```

Resultado esperado: `30` y `SKILL.md`. Cada carpeta es una skill y el archivo de dentro es la receta.

Si el primer número no es 30, tu canon global está a medias: repite `ai-eng init`, que es el paso 2 de [02-gobernar-tu-repo.md](../02-gobernar-tu-repo.md).

## Seguir

El siguiente concepto son los [agentes](./agentes.md): los papeles con su encargo escrito.
