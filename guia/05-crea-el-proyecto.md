# Crea tu proyecto

Tienes el repositorio gobernado y el agente abierto sobre él. Esta página recorre el bucle que construye algo dentro, con las skills que hacen el trabajo. El [camino corto](./skills/camino-corto.md) explica cada skill como referencia; aquí se aplican una vez, de principio a fin.

Trabaja en tu propio repositorio, en una rama de usar y tirar; si llegaste al taller sin proyecto, el de [práctica](./sesion/repo-de-practica.md) está hecho para esto.

## El ensayo

El sujeto del taller es tu repositorio. La pieza que ensaya el bucle es una idea pequeña para quien llegó sin proyecto propio: un script que cuente las palabras de un archivo de texto y lo diga por pantalla. Cabe en la sesión y no necesita ninguna dependencia. El lenguaje no importa: el que ya use tu repositorio, y si ya tienes tu propia idea, usa esa.

## Paso 1: fijar la idea con `/ai-brainstorm`

Escríbela en el agente tal cual:

```text
/ai-brainstorm quiero un script que cuente las palabras de un archivo de texto y lo diga por pantalla
```

Responde corto, sin irte por las ramas.

Resultado esperado: la entrevista queda en `.ai-engineering/brainstorm.html` y el agente espera tu sí. Responde `adelante`, porque sin ese sí el paso 2 no arranca; la definición, en el [camino corto](./skills/camino-corto.md), paso 3.

## Paso 2: partirla y construirla con `/ai-orchestrator`

```text
/ai-orchestrator el contador de palabras
```

Resultado esperado: el plan con tus checkpoints numerados en `.ai-engineering/workflow/checkpoints/<slug>.json`, que apruebas para que arranque; el paso, en el [camino corto](./skills/camino-corto.md), paso 4.

## Paso 3: el veredicto con `/ai-verify`

```text
/ai-verify el contador de palabras
```

Resultado esperado: un veredicto con la salida de las pruebas del contador al lado; el paso, en el [camino corto](./skills/camino-corto.md), paso 6.

## Qué ves al final

- El script y su prueba dentro del repositorio, con un commit por paso del checkpoint.
- La idea aprobada, escrita en `.ai-engineering/brainstorm.html`.
- Un veredicto con pruebas y la revisión sin hallazgos abiertos.

No esperes un producto terminado: la pieza hace una cosa. Lo que queda es una puerta en verde y este resumen, no una aplicación que entregar. Ese mismo bucle vale para una funcionalidad grande, así que repítelo con la primera idea de tu repositorio cuando la tengas.
