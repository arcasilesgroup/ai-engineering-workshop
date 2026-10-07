# Crea tu proyecto

Tienes el repositorio gobernado y el agente abierto sobre él. Esta página recorre el bucle que construye una app web dentro, con las skills que hacen el trabajo. El [camino corto](../referencia/skills/camino-corto.md) explica cada skill como referencia; aquí se aplican una vez, de principio a fin.

Trabaja en tu propio repositorio. Si llegaste al taller sin proyecto, el repositorio de [práctica](./02-gobernar-tu-repo.md) está hecho para esto.

## El proyecto: "¿Qué disco pongo hoy?"

Una app web de una sola página que recomienda un disco. Quien la abre pulsa un botón y ve un álbum con su artista, su año y su carátula.

Lleva esto y nada más:

- una lista corta de discos como datos: título, artista, año y un color de carátula;
- un botón que elige uno al azar;
- una tarjeta que lo enseña con una animación corta al aparecer;
- un botón de favorito, y los favoritos guardados en `localStorage`, que siguen ahí al recargar.

Sin backend, sin login y sin paso de compilación. Es pequeña a propósito: cabe en la sesión de 4 horas y se termina.

Si ya traes una idea propia, usa la tuya. El bucle es el mismo.

## Paso 1: fíjalo con `/ai-brainstorm`

Escríbela en el agente tal cual:

```text
/ai-brainstorm una app de una sola página que recomienda un disco: una lista de álbumes como datos, un botón que elige uno al azar, una tarjeta que lo enseña con una animación y favoritos en localStorage
```

Responde corto, sin irte por las ramas.

Resultado esperado: la entrevista queda en `.ai-engineering/brainstorm.html` y el agente espera tu sí. Responde `adelante`. Qué hace el paso, en el [camino corto](../referencia/skills/camino-corto.md), paso 3.

## Paso 2: pártelo y constrúyelo con `/ai-orchestrator`

```text
/ai-orchestrator la app de discos
```

Resultado esperado: el plan con los checkpoints numerados en `.ai-engineering/workflow/checkpoints/<slug>.json`, que apruebas para que arranque. El paso, en el [camino corto](../referencia/skills/camino-corto.md), paso 4.

## Paso 3: el veredicto con `/ai-verify`

```text
/ai-verify la app de discos
```

Resultado esperado: un veredicto con la salida de las pruebas de la app al lado. El paso, en el [camino corto](../referencia/skills/camino-corto.md), paso 6.

## Qué ves al final

- La app dentro de tu repositorio, con un commit por checkpoint.
- La sirves y la abres: desde la carpeta de la app, `python3 -m http.server 8765`, y después `http://localhost:8765`. Con `file://` no hay origen donde guardar los favoritos.
- Pulsas el botón y sale un disco; marcas uno como favorito y sigue ahí al recargar.
- La idea aprobada, escrita en `.ai-engineering/brainstorm.html`.
- Un veredicto con pruebas y la revisión sin hallazgos abiertos.

No esperes un producto terminado: la página hace las cuatro cosas de arriba y el bucle queda probado de punta a punta. Ese mismo bucle vale para una funcionalidad grande, así que repítelo con la primera idea de tu repositorio cuando la tengas.
