# Crea tu proyecto

Tienes el repositorio gobernado y el agente abierto sobre él. En esta página construyes una app web dentro. Tu agente la planea y la escribe; las skills de `ai-eng` la prueban y la comprueban; los hooks deciden si entra en git. El [camino corto](../referencia/skills/camino-corto.md) explica cada paso como referencia; aquí se aplican una vez, de principio a fin.

Trabaja en tu propio repositorio. Si llegaste al taller sin proyecto, el repositorio de [práctica](./02-gobernar-tu-repo.md) está hecho para esto.

## El proyecto: "¿Qué disco pongo hoy?"

Una app web de una sola página que recomienda un disco. Quien la abre pulsa un botón y ve un álbum con su artista, su año y su carátula.

Lleva esto y nada más:

- una lista corta de discos como datos: título, artista, año y un color de carátula;
- un botón que elige uno al azar;
- una tarjeta que lo enseña con una animación corta al aparecer;
- un botón de favorito, y los favoritos guardados en `localStorage`, que siguen ahí al recargar.

Sin backend, sin login y sin paso de compilación. Es pequeña a propósito: cabe en la sesión de 4 horas y se termina.

Si ya traes una idea propia, usa la tuya. Los pasos son los mismos.

## Paso 1: acuerda el plan con tu agente

`ai-eng` no planea por ti: lo hace tu agente, con su modo plan. En ese modo lee y propone, y no escribe código hasta que apruebas. En Claude Code se abre con `/plan`. La línea es larga, así que cópiala entera con el botón de la derecha:

```text
/plan una app de una sola página, en la carpeta app/, que recomienda un disco: una lista corta de álbumes como datos (título, artista, año y color de carátula), un botón que elige uno al azar, una tarjeta que lo enseña con una animación corta y un botón de favorito que se guarda en localStorage. HTML, CSS y JavaScript, sin dependencias ni compilación. Pregúntame lo que no esté claro. Cuando apruebe el plan, guárdalo como lista de requisitos en docs/specs/discos.md antes de escribir código
```

En otro agente, usa su modo plan con el mismo texto, sin el `/plan`. Si no tiene, añade al final: "No escribas ningún archivo hasta que te diga adelante".

Responde corto a lo que pregunte. Lee el plan y pide los cambios que quieras.

Resultado esperado: un plan que cubre los cuatro puntos de arriba, y `git status --short` sigue sin mostrar archivos nuevos.

## Paso 2: apruébalo y deja que construya

Aprueba el plan en tu agente. En Claude Code eliges la opción que acepta y empieza a trabajar; en otro, responde `adelante`.

Resultado esperado: aparecen `docs/specs/discos.md`, con los requisitos, y la carpeta `app/`, con la página. Es normal que el agente trabaje en una rama nueva, como `discos`, porque `AGENTS.md` le pide una por tarea.

Sirve la página para verla:

```bash
cd app
python3 -m http.server 8765
```

Si tu máquina no tiene Python, cambia la segunda línea por `bun x serve -l 8765`. Usa el Bun que instalaste en el paso 01 y descarga un servidor pequeño la primera vez.

Abre `http://localhost:8765` en el navegador, pulsa el botón y sale un disco. Ábrela así y no con doble clic: desde un archivo suelto, el navegador puede no cargar el código o no guardar los favoritos. Para parar el servidor, pulsa `Ctrl+C` en esa terminal y vuelve a la raíz del repositorio con `cd ..`.

## Paso 3: las pruebas con `/ai-test-planner`

```text
/ai-test-planner la app de discos, con bun test
```

La skill decide qué se prueba y en qué capa, escribe las pruebas y las ejecuta. Empieza por la lógica, que se prueba sin navegador: elegir un disco, añadir y quitar un favorito.

Si te pide instalar Playwright para probar en el navegador, contesta que no: esa parte la miras tú en el paso 6.

Las pruebas pueden descubrir un fallo en la app. La skill te lo cuenta y no lo arregla, porque le has pedido pruebas. Contesta `arréglalo`.

Resultado esperado: un plan en `.ai-engineering/workflow/test-plans/`, un recuento por capa en la respuesta del agente y `bun test` en la raíz del repositorio terminando en `0 fail`.

Míralo antes de seguir. Los hooks de git no ejecutan tus pruebas, así que un commit con una prueba en rojo entraría igual.

## Paso 4: el veredicto con `/ai-verify`

```text
/ai-verify comprueba que la app cumple docs/specs/discos.md
```

Si te propone instalar algo para probar la app en un navegador, contesta que no, por lo mismo que en el paso 3.

Resultado esperado: una tabla con cada requisito, su veredicto y la prueba al lado, en forma de archivo y línea. `MET` es cumplido, `PARTIAL` es a medias, `MISSING` es que falta y `UNVERIFIABLE` es que ahí no se puede comprobar. Tu agente puede traducir esas palabras.

La skill informa y se detiene. Si algo no está cumplido, decide si cambias la app o el requisito, díselo al agente y repite el comando.

## Paso 5: el commit

Mira la lista de archivos con `git status --short`. Si en tu repositorio tenías otro trabajo a medias, nombra los archivos de la app en lugar de escribir `-A`, que los añade todos.

```bash
git add -A
git commit -m "feat: app de discos"
```

Resultado esperado: `git log --oneline -1` muestra `feat: app de discos`. Antes de aceptarlo, los hooks buscaron claves en los archivos y miraron la forma del mensaje.

Esa puerta es la misma para tu agente. Si intentara saltársela con `git commit --no-verify`, `ai-eng` pararía la orden antes de que se ejecutara. Puedes verlo sin riesgo en [hooks.md](../referencia/conceptos/hooks.md#pruébalo).

## Paso 6: mírala con tus ojos

Sirve la app otra vez, como en el paso 2, y comprueba las cuatro cosas:

1. Al pulsar el botón sale un disco con su título, su artista, su año y su carátula.
2. La tarjeta aparece con una animación.
3. Marcas un disco como favorito.
4. Recargas la página, pulsas hasta que vuelve a salir ese disco y sigue marcado.

Resultado esperado: las cuatro se cumplen. Si falla alguna, descríbesela al agente tal como la ves y repite desde el paso 3.

## Paso 7: adapta las reglas al código nuevo

Tu repositorio tiene ahora una app que las reglas no conocen. Llama a la skill del [paso 04](./04-abre-tu-ade.md#paso-4-adaptar-las-reglas-a-tu-código-con-ai-refresh-project), tanto si allí la saltaste como si ya la usaste:

```text
/ai-refresh-project
```

Resultado esperado: avanza por fases y espera tu sí en cada una. Propone poner en `AGENTS.md` el comando de pruebas y las rutas de la app, y quitar lo que aquí sobra. Las fases sin cambios lo dicen y siguen.

Guarda lo que apruebes en otro commit. Vale lo mismo que en el paso 5: mira antes la lista.

```bash
git add -A
git commit -m "docs: adaptar AGENTS.md al proyecto"
```

Si el agente trabajó en una rama, únela a la principal. Con la rama `discos` y la principal `main`:

```bash
git switch main
git merge discos
```

Resultado esperado: `git status` dice `On branch main` y `nothing to commit, working tree clean`, y la carpeta `app/` sigue ahí.

## Qué tienes al final

- La app dentro de tu repositorio, con sus pruebas.
- Los requisitos que aprobaste, en `docs/specs/discos.md`.
- Un veredicto por requisito, con su prueba.
- Un historial de git en el que cada commit pasó por los hooks.

No esperes un producto terminado: la página hace las cuatro cosas de arriba y nada más. Los mismos pasos valen para una funcionalidad grande, así que repítelos con la primera idea de tu repositorio cuando la tengas.
