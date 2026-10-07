# Subagentes

Un subagente es un trabajador que el bucle lanza para una sola tarea. Arranca de cero: contexto nuevo, sin memoria de la conversación, con un encargo escrito que se explica solo. Hace el trabajo y devuelve unas pocas líneas. Después desaparece.

Sub significa por debajo: el subagente trabaja por debajo de quien lo lanzó, no habla contigo y no decide el plan.

## La analogía

Contratar a alguien por un día para una tarea y pedirle un informe de quince líneas.

Quien contrata escribe el encargo: qué leer, qué hacer y qué devolver. El trabajador del día no conoce la oficina, así que no puede preguntar por lo que no está escrito. Cuando entrega el informe, se va.

Eso que parece una desventaja es la ventaja: llega sin ideas previas sobre el código, no arrastra la conversación de ayer y no se cansa de lo que ya leyó otro.

## En qué se diferencia de un agente

El [agente](./agentes.md) es el papel; el subagente es quien lo ocupa hoy. El papel de revisor existe siempre; el trabajador que revisa esta parada vive lo que dura la revisión.

Dos reglas que se cumplen siempre:

- Quien escribe el código no lo revisa. El revisor es otro trabajador, lanzado después, que no vio las decisiones que se tomaron por el camino.
- Un subagente no lanza subagentes. El reparto lo hace quien coordina, que es la skill del bucle.

## La puerta que los controla

Cada encargo a un subagente empieza con una marca: `[checkpoint <slug>#<id> <stage>]`. La etapa dice qué momento es: `tests`, `implement`, `behavior`, `ui`, `review` o `fix`. La marca la lee el hook `checkpoint-gate` antes de lanzar al trabajador, y deniega la llamada con salida 2 cuando:

- una parada anterior no ha pasado;
- esa parada ya había pasado;
- la puerta anterior de esa misma parada no ha pasado.

La denegación es literal, y se lee entera. Si pides arrancar la parada 4 con la 3 abierta, contesta esto:

```text
checkpoint-gate: can't start #4 (implement): checkpoint(s) [3] haven't passed. Finish them first.
```

La marca es también el seguro contra el atajo: si el estado no cuadra, no hay trabajador que lo arregle, hay que arreglar el estado.

## Pruébalo

Lanza la puerta con un plan que no existe.

```bash
printf '%s' '{"hook_event_name":"PreToolUse","tool_name":"Agent","tool_input":{"prompt":"[checkpoint taller#1 implement] escribe la guia"}}' | python3 ~/.ai-engineering/scripts/checkpoint-gate.py --surface claude-code; echo "exit=$?"
```

Resultado esperado: un rechazo y `exit=2`. Se ve así, con la ruta acortada.

```text
checkpoint-gate: can't read <tu-repositorio>/.ai-engineering/workflow/checkpoints/taller.json: [Errno 2] No such file or directory: '<tu-repositorio>/.ai-engineering/workflow/checkpoints/taller.json'
exit=2
```

La ruta larga que verás es la de tu repositorio. El sentido es el importante: sin plan aprobado no hay trabajador. Falla cerrado, que es lo contrario de fallar en silencio.

## Seguir

El siguiente concepto es el [contexto](./contexto.md): lo que el modelo tiene delante en cada momento.
