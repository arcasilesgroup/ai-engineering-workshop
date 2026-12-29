# Skills

Una skill es una receta escrita que tu agente sigue para un tipo de trabajo. Vive en una carpeta con un archivo `SKILL.md` dentro: un nombre, cuándo se usa y los pasos. El agente la lee y la cumple.

Skill significa habilidad. Aquí significa "este trabajo se hace así, y está escrito una vez para que salga igual siempre".

## La analogía

El recetario de una cocina.

El cocinero cocina lo que sabe, pero el recetario fija cómo se hace ese plato en esta casa: los ingredientes, el orden y el punto exacto. Un cocinero nuevo lee la receta y le sale igual que al de siempre.

El recetario no cocina: lee el cocinero.

## En qué se diferencia de un agente

Una skill dice cómo se hace un trabajo. Un [agente](./agentes.md) dice quién lo hace: es un papel con su encargo escrito. Se nota cuando se juntan: la skill `ai-review-ui` compara una pantalla con su prototipo, y para juzgarla llama a dos agentes, uno que mira el aspecto y otro que mira el comportamiento.

Una skill tampoco tiene contexto propio: la sigue quien está trabajando, con lo que tiene delante. Un agente sí tiene el suyo.

## Las 21

`ai-eng` instala 21 skills. Cada una hace un trabajo y termina ahí: ninguna planea ni dirige una construcción entera, porque eso lo hace tu agente.

Unas pocas, para que las reconozcas:

- `ai-refresh-project`: adapta `AGENTS.md` y la documentación a lo que hay en el repositorio.
- `ai-test-planner`: decide qué se prueba y en qué capa, y escribe las pruebas.
- `ai-verify`: da veredictos con pruebas, no impresiones.
- `ai-debug`: nombra la causa de un fallo antes de tocar el código.
- `ai-security`: la auditoría de seguridad en seis fases, con un verificador distinto del que encuentra.

No hace falta aprenderse la lista. Las tres que se practican están en el [camino corto](../skills/camino-corto.md) y todas las demás en el [mapa](../skills/mapa.md).

## Pruébalo

Cuenta las que tienes instaladas y mira una por dentro.

```bash
ls ~/.ai-engineering/skills | wc -l
ls ~/.ai-engineering/skills/ai-test-planner
```

Resultado esperado: `21` y `SKILL.md`. Cada carpeta es una skill y ese archivo es la receta. Algunas traen además una carpeta `references` con material que la receta consulta.

Si el primer número es menor que 21, la instalación está a medias: repite `ai-eng init`, el paso 2 de [02-gobernar-tu-repo.md](../../workshop/02-gobernar-tu-repo.md). Si es mayor, tienes [restos de una versión anterior](../problemas.md#aparecen-más-de-21-skills).

## Seguir

El siguiente concepto son los [agentes](./agentes.md): los papeles con su encargo escrito.
