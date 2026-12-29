# Subagentes

Un subagente es un trabajador que tu agente lanza para una sola tarea. Arranca de cero: contexto nuevo, sin memoria de vuestra conversación, con un encargo escrito que se explica solo. Hace el trabajo, devuelve un resumen y desaparece.

Sub significa por debajo: el subagente trabaja por debajo de quien lo lanzó, le contesta a él y no a ti, y no decide el plan.

## La analogía

Contratar a alguien por un día para una tarea y pedirle un informe de una página.

Quien contrata escribe el encargo: qué leer, qué hacer y qué devolver. El trabajador del día no conoce la oficina, así que lo que no está escrito no lo sabe. Cuando entrega el informe, se va.

## En qué se diferencia de un agente

El [agente](./agentes.md) es el papel; el subagente es quien lo ocupa hoy. El papel de revisor existe siempre; el trabajador que revisa este cambio vive lo que dura la revisión.

## Para qué sirve

1. **No llenar la mesa.** Buscar algo en cien archivos ocupa mucho sitio. El subagente los lee y a tu agente le llega solo la respuesta.
2. **Trabajar a la vez.** Dos encargos que no se pisan, como las pruebas de la lógica y las de la API, avanzan en paralelo.
3. **Revisar con ojos nuevos.** Quien no vio las decisiones del camino juzga lo que hay, no lo que se quería hacer. Por eso conviene que quien escribe el código no sea quien lo revisa.

Quién reparte el trabajo es tu agente, no `ai-eng`. Algunas skills le dicen cuándo hacerlo.

## Lo que `ai-eng` hace con ellos

En Claude Code, las órdenes de un subagente pasan por los mismos [hooks](./hooks.md) que las de tu agente. Y los commits que haga pasan por los mismos hooks de git que los tuyos. Repartir el trabajo no abre una puerta trasera.

## Pruébalo

Mira cómo una skill reparte el trabajo.

```bash
grep -n "subagent" ~/.ai-engineering/skills/ai-test-planner/SKILL.md
```

Resultado esperado: unas pocas líneas numeradas. Entre ellas están estas, recortadas aquí:

```text
9:**If you're running as a subagent**, you can't launch subagents. Do the steps marked "subagent" yourself, ...
26:## 1. Map the feature with a subagent
59:## 3. Write the tests with parallel subagents
```

La línea 26 manda a un trabajador a leer el código. La 59 lanza uno por cada capa de pruebas. La 9 es un seguro: si quien lee la receta ya es un subagente, no reparte más y lo hace todo él.

Los números de línea pueden cambiar entre versiones.

## Seguir

El siguiente concepto es el [contexto](./contexto.md): lo que el modelo tiene delante en cada momento.
