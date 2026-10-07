# Mapa de las 30 skills

`ai-eng` instala 30 skills. Esta página es el mapa, no un ejercicio: una línea por skill, para que sepas que existe y qué hace. Las cinco que se practican van marcadas en la última columna, y su orden está en el [camino corto](./camino-corto.md).

Si no sabes qué es una skill, la explicación está en [skills.md](../conceptos/skills.md).

Dos de los siete pasos del camino corto son verbos de la CLI y no aparecen en la tabla, porque la tabla es de skills: `ai-eng init` gobierna el repositorio y `ai-eng doctor` comprueba que el gobierno responde.

| Skill | Qué hace | Camino corto |
| --- | --- | --- |
| `ai-adversarial-loop` | Debate por rondas entre un crítico y un arreglador hasta que el código queda limpio. Es la puerta de revisión del bucle | sí |
| `ai-agents-md` | Crea, audita y mantiene el `AGENTS.md` que un repositorio debe a sus agentes | no |
| `ai-architect` | Investiga y aconseja enfoque, tecnología y coste antes de empezar a construir | no |
| `ai-audit-code` | Fuerza la solución más vaga que funcione: la más simple, la más corta, la de menos dependencias | no |
| `ai-audit-design` | Busca y arregla defectos visuales en una página ya renderizada, con medidas y no con opiniones | no |
| `ai-audit-docs` | Audita la documentación contra el repositorio: enlaces muertos, afirmaciones falsas, versiones viejas | no |
| `ai-brainstorm` | Interroga una idea difusa hasta que se puede decir en lenguaje llano, y la para para que la apruebes | sí |
| `ai-code-review` | Revisa un diff buscando sobreingeniería y contra las reglas de estilo del repositorio | no |
| `ai-codegraph` | Inteligencia semántica del código: cadenas de llamadas, radio de impacto, relaciones entre archivos | no |
| `ai-config-to-project` | Adapta las reglas de arquitectura, la configuración, los ajustes y el `AGENTS.md` a este árbol después de `init` | no |
| `ai-debug` | Nombra la causa raíz en `file:line` y escribe la prueba que falla por ese motivo antes del arreglo | no |
| `ai-design-md-planner` | Escribe un `DESIGN.md` como sistema de diseño y lo audita con su CLI hasta que pasa limpio | no |
| `ai-explore` | Responde dónde vive algo en el repositorio, anclado a `file:line` | no |
| `ai-git-cleanup` | Borra ramas ya mezcladas y copias de trabajo muertas en una pasada. Nunca fuerza el borrado | no |
| `ai-github-triage` | Ordena todo el backlog abierto en una página, cada afirmación atada a un commit | no |
| `ai-issue-report` | Redacta un informe de fallo gobernado: campos limpios, borrador local, nada enviado sin confirmar | no |
| `ai-note` | Guarda un hallazgo difícil como Markdown versionado, con fecha para que se note cuándo envejece | no |
| `ai-orchestrator` | Construye una funcionalidad de principio a fin en checkpoints con puertas. Apruebas el plan y luego la app | sí |
| `ai-pr` | El bucle de la pull request: cortar, subir, abrir, vigilar la integración continua, mezclar. Tu verbo decide hasta dónde llega | no |
| `ai-prototype` | Construye el prototipo clicable de una pantalla o un flujo en un solo archivo HTML | no |
| `ai-read-docs` | Fuerza una pasada de documentación antes de depender de un comportamiento externo o versionado | no |
| `ai-research` | Responde desde fuera del repositorio con citas numeradas, o marca la afirmación como sin fuente | no |
| `ai-review-ui` | Captura la interfaz viva y su prototipo, y compara las dos buscando huecos visuales y de comportamiento | no |
| `ai-security` | Auditoría de seguridad en seis fases, validada de forma adversarial: quien verifica no es quien encuentra | no |
| `ai-stress-test` | Encuentra el punto de rotura bajo carga y reporta la carga que lo provocó | no |
| `ai-test-planner` | Planea y escribe las pruebas de abajo arriba. El extremo a extremo de interfaz, solo para lo que las capas de abajo no alcanzan | sí |
| `ai-verify` | Verifica el trabajo en el nivel que toca y produce veredictos con pruebas, no con impresiones | sí |
| `ai-visual-recap` | Convierte un diff en un resumen interactivo: diagramas, mapa de archivos, diff anotado | no |
| `ai-write` | Escribe el README, la página de la wiki o la documentación de la API, comprobados contra el árbol real | no |
| `ai-writing-behavior` | Escribe especificaciones `BEHAVIOR.md` para conductas de agente que se repiten y se pueden juzgar | no |

## Cómo se lee

Las `sí` de la última columna son las cinco que se practican; las otras 25 se consultan el día que el trabajo las pide, no antes, y cada una vive al lado de las que ya tienes, en esta superficie o en otra. Un `no` no significa que nunca la uses: `ai-config-to-project` queda fuera del camino corto, pero el paso 04 de [04-abre-tu-ade.md](../../workshop/04-abre-tu-ade.md) la invoca en cada repositorio. Qué es el bucle y por qué manda está en [skills.md](../conceptos/skills.md).

Un aviso para quien venga de una versión anterior: `plan`, `build` y `review` no están en esta tabla porque ya no son skills. Viven dentro de `ai-orchestrator`, y el detalle está en el [camino corto](./camino-corto.md).
