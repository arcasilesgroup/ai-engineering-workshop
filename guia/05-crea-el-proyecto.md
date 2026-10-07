# Crea tu proyecto

Tienes el repositorio gobernado y el agente abierto sobre él. Esta página recorre el bucle que construye algo dentro, con las skills que hacen el trabajo. El [camino corto](./skills/camino-corto.md) explica cada skill como referencia; aquí se aplican una vez, de principio a fin.

Trabaja en tu propio repositorio. Si llegaste al taller sin proyecto, el de [práctica](./sesion/repo-de-practica.md) está hecho para esto.

## El ejemplo

La idea: un script que cuente las palabras de un archivo de texto y lo diga por pantalla. Cabe en la sesión y no necesita ninguna dependencia. El lenguaje no importa: el que ya use tu repositorio.

## Paso 1: fijar la idea con `/ai-brainstorm`

Escríbela en el agente tal cual:

```text
/ai-brainstorm quiero un script que cuente las palabras de un archivo de texto y lo diga por pantalla
```

La skill pregunta de una en una hasta que la idea se puede contar en lenguaje llano. Responde corto, sin irte por las ramas.

Resultado esperado: la idea queda escrita y el agente espera tu aprobación. Responde `aprobar`, porque sin ese sí el paso 2 no arranca. Cómo funciona el paso está en el [camino corto](./skills/camino-corto.md), paso 3.

## Paso 2: partirla y construirla con `/ai-orchestrator`

```text
/ai-orchestrator el contador de palabras
```

Resultado esperado: primero para y te enseña el plan, la funcionalidad partida en checkpoints numerados, cada uno con sus puertas. El plan decide cuántos hacen falta y tú los apruebas. Al aprobarlo, construye el primero y lo pasa por sus pruebas y por la revisión hostil, y no abre el siguiente hasta que el anterior está en verde. Al terminar para otra vez, en la revisión de la app. Las dos paradas y el estado que permite retomarlo están en el [camino corto](./skills/camino-corto.md), paso 4.

## Paso 3: el veredicto con `/ai-verify`

```text
/ai-verify el contador de palabras
```

Resultado esperado: un veredicto sobre el contador, con la salida de sus pruebas al lado. Dice qué se cumple y qué falta, y lo que no se puede probar lo dice en voz alta en vez de rellenarlo con una opinión. El paso, en el [camino corto](./skills/camino-corto.md), paso 6.

## Qué ves al final

- El script y su prueba dentro del repositorio, con un commit por checkpoint.
- La idea aprobada, escrita en `.ai-engineering/brainstorm.html`.
- Un veredicto con pruebas y la revisión sin hallazgos abiertos.

No esperes un producto terminado. El script cuenta palabras y hace una cosa; lo que has practicado es el bucle, y ese mismo bucle vale para una funcionalidad grande. Repite los tres pasos con la primera idea de tu repositorio de verdad.
