# Contexto

El contexto es todo lo que el modelo tiene delante en este momento: las instrucciones, la conversación y los archivos que ha leído. Es su mesa de trabajo. Lo que no está en la mesa, no lo sabe.

El contexto no es el modelo ni el código: es lo que se le entrega para esta tarea, y nada más.

## La analogía

El resumen de una página antes de una reunión.

Nadie se lee el archivo entero de la empresa para entrar a una reunión. Se lee la página que importa: qué se decide, con qué datos y qué se espera de ti. Con eso se trabaja mejor que con el archivo completo, porque la atención no se reparte entre cosas que no vienen al caso.

El resumen caduca: el de la reunión de la semana pasada no sirve para la de hoy.

## Qué tiene delante en este taller

Cuando le pides a tu agente que construya la app del [paso 05](../../workshop/05-crea-el-proyecto.md), trabaja con esto:

- `AGENTS.md`: las reglas del proyecto. Las que escribe `ai-eng init` son generales; los comandos de tu código (cómo se prueba, cómo se compila) entran cuando pasas `/ai-refresh-project`.
- Lo que le has pedido y lo que habéis hablado.
- `docs/specs/discos.md`: los requisitos que aprobaste.
- La skill que hayas llamado: su receta entra en la mesa cuando la invocas.
- Los archivos que va abriendo.

`DECISIONS.md` no entra solo: el agente lo abre cuando va a tocar algo que ya se decidió.

## En qué se diferencia de la memoria

El contexto es lo de ahora: vive mientras dura la conversación y se va con ella. La [memoria](./memoria.md) es lo que queda escrito en disco después. Se conectan en un solo sentido: la memoria solo sirve si vuelve a entrar en el contexto de la siguiente tarea.

## Por qué un contexto pequeño y preciso gana

1. Atención: el modelo se reparte entre todo lo que tiene delante. Cuatrocientas líneas relevantes se leen mejor que cuatro mil mezcladas.
2. Coste: se paga por lo que entra. Un contexto gordo cuesta más y no da mejores decisiones.
3. Verdad: un contexto grande arrastra cosas que ya no son ciertas. La parte que sobra es la que engaña.
4. Precisión: un agente que sabe qué archivo tocar y qué comando ejecutar no gasta turnos adivinando.

Por eso conviene empezar una conversación nueva en cada tarea. En Claude Code se hace con `/clear`.

## Pruébalo

Mide las instrucciones que tu repositorio le da al agente.

```bash
wc -l AGENTS.md DECISIONS.md
```

Resultado esperado: dos recuentos y un total. En el repositorio de práctica recién gobernado es este:

```text
      86 AGENTS.md
      23 DECISIONS.md
     109 total
```

Tu agente lee las 86 líneas de `AGENTS.md` al empezar cada conversación, antes de que escribas nada. Hay una excepción: si tu proyecto tiene un `CLAUDE.md`, Claude Code lee ese y no `AGENTS.md`, salvo que dentro escribas la línea `@AGENTS.md`.

El número crece con el proyecto, y esa es la señal a vigilar: un `AGENTS.md` que se hincha le quita mesa a todo lo demás.

## Seguir

El siguiente concepto es la [memoria](./memoria.md): lo que queda cuando la sesión termina.
