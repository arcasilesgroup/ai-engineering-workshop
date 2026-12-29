# Memoria

La memoria es lo que queda cuando la sesión termina. En `ai-eng` no es conversación: son archivos escritos en tu repositorio. Cierras la terminal, borras la conversación, y siguen ahí.

Memoria aquí significa estado guardado en disco, no un modelo que recuerda. La diferencia importa y se explica más abajo.

## La analogía

El cuaderno de campo, no la cabeza.

La conversación es una pizarra: se borra al salir de la sala. El cuaderno se queda en la estantería con lo que anotaste: qué probaste, qué falló, por qué se decidió lo que se decidió. Al día siguiente nadie recuerda la reunión, y el cuaderno la cuenta igual.

## Dónde vive

Esto viaja con tu repositorio, porque está en git:

- `AGENTS.md`: las reglas que el agente lee al empezar.
- `DECISIONS.md`: lo que se decidió y por qué. La skill `/ai-note` añade aquí lo que costó encontrar.
- `docs/specs/`: los requisitos que aprobaste, si le pides a tu agente que los guarde, como hace el [paso 05](../../workshop/05-crea-el-proyecto.md).
- `.ai-engineering/config.toml` y `overrides.toml`: los ajustes y las excepciones, cada una con su motivo y su fecha de fin.
- `.ai-engineering/workflow/test-plans/`: los planes de pruebas de `/ai-test-planner`.
- El historial de git: cada cambio, con su mensaje.

Esto se queda en tu disco y no viaja:

- `.ai-engineering/receipts/`: un recibo por cada respuesta del harness, la pieza que decide antes de cada llamada ([su página](./harness.md)). Está fuera del control de versiones porque cuenta lo que pasó en tu máquina.

La ventaja de los archivos es que se leen, se revisan y se corrigen. Una conversación solo existe en tu pantalla.

## En qué se diferencia del contexto

El [contexto](./contexto.md) es lo que el modelo tiene delante ahora y desaparece con la conversación. La memoria es lo que queda en disco. La memoria solo ayuda cuando vuelve a entrar en el contexto: si el agente no abre el archivo, es como si no existiera.

## Lo que `ai-eng` no hace

`ai-eng` no recuerda conversaciones entre sesiones. No guarda lo que hablaste la semana pasada.

Tu agente puede tener su propia memoria, o puedes añadirle un servidor MCP que la dé, como Engram. Es una pieza aparte: `ai-eng` no la trae y no la necesita.

## Pruébalo

Mira el rastro que deja el taller en el repositorio de práctica.

```bash
git log --oneline
```

Resultado esperado: al terminar el paso 05, una línea por cada commit, del más reciente al más antiguo.

```text
7a90d82 docs: adaptar AGENTS.md al proyecto
1333321 feat: app de discos
599fb90 chore: gobierno de ai-eng
```

Los códigos de la izquierda serán otros. Lo que importa es que el rastro está en el repositorio y no en la cabeza de nadie, y por eso se puede enseñar, revisar y deshacer.

## Volver

Los siete conceptos empiezan en [harness.md](./harness.md) y el índice del taller está en el [README](../../README.md).
