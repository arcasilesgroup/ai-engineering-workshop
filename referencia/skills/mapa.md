# Mapa de las 21 skills

`ai-eng` instala 21 skills. Esta página es el mapa, no un ejercicio: una línea por skill, para que sepas que existe y qué hace. Las tres que se practican van marcadas en la última columna, y su orden está en el [camino corto](./camino-corto.md).

Si no sabes qué es una skill, la explicación está en [skills.md](../conceptos/skills.md).

Los otros cuatro pasos del camino corto no aparecen en la tabla porque no son skills: dos comandos de `ai-eng`, el modo plan de tu agente y el commit.

| Skill | Qué hace | Camino corto |
| --- | --- | --- |
| `ai-architect` | Aconseja enfoque, tecnología y coste, y busca si alguien ya lo resolvió, antes de empezar a construir | no |
| `ai-audit-code` | Busca la solución más simple que funcione: menos código y menos dependencias | no |
| `ai-audit-design` | Mide una página ya construida, la compara con la guía de diseño del proyecto y arregla lo que encuentra | no |
| `ai-audit-docs` | Compara la documentación con el repositorio: enlaces muertos, afirmaciones falsas, versiones viejas | no |
| `ai-debug` | Nombra la causa raíz en `file:line` y escribe la prueba que falla por ese motivo antes del arreglo | no |
| `ai-design-md-planner` | Escribe un `DESIGN.md` como sistema de diseño y lo audita con su CLI hasta que pasa limpio | no |
| `ai-explore` | Responde dónde vive algo en el repositorio, anclado a `file:line` | no |
| `ai-geo-seo` | Ayuda a que buscadores y asistentes de IA encuentren y citen un producto. Los pasos que piden una cuenta te los deja a ti, con su dirección | no |
| `ai-issue-report` | Redacta un informe de fallo sin datos sensibles. Es un borrador local: nada se envía sin tu sí | no |
| `ai-note` | Guarda en `DECISIONS.md` un hallazgo que costó encontrar, con fecha para que se note cuándo envejece | no |
| `ai-prototype` | Construye el prototipo clicable de una pantalla o un flujo en un solo archivo HTML | no |
| `ai-read-docs` | Lee la documentación actual antes de depender de un comportamiento externo o de una versión | no |
| `ai-refresh-project` | Pone al día `AGENTS.md`, la documentación, los ajustes y las ramas según lo que hay en el repositorio | sí |
| `ai-research` | Responde desde fuera del repositorio con fuentes numeradas, o marca la afirmación como sin fuente | no |
| `ai-review-ui` | Captura la interfaz viva y su prototipo, y compara las dos buscando diferencias de aspecto y de comportamiento | no |
| `ai-security` | Auditoría de seguridad en seis fases: quien verifica un hallazgo no es quien lo encontró | no |
| `ai-stress-test` | Encuentra el punto de rotura bajo carga y dice qué carga lo provocó | no |
| `ai-test-planner` | Planea y escribe las pruebas de abajo arriba. El navegador, solo para lo que las capas de abajo no alcanzan | sí |
| `ai-triage` | Ordena un backlog de GitHub o Azure DevOps en un informe, sin cambiar nada en él | no |
| `ai-verify` | Comprueba el trabajo terminado al nivel que toca y da un veredicto con pruebas | sí |
| `ai-write` | Escribe documentación comprobada contra el repositorio, corrige borradores y redacta los textos de una pantalla | no |

## Cómo se lee

Las `sí` de la última columna son las tres que se practican; las otras 18 se consultan el día que el trabajo las pide, no antes. Cada una funciona sola: ninguna necesita que otra corra primero, y ninguna planea ni dirige el trabajo entero.

Para verlas en tu máquina, ejecuta `ls ~/.ai-engineering/skills`. La lista oficial, en inglés, está en la [página de skills de ai-engineering](https://github.com/arcasilesgroup/ai-engineering/blob/main/docs/skills.md).

Si vienes de una versión anterior y no encuentras una skill, el [camino corto](./camino-corto.md#si-vienes-de-una-versión-anterior) dice qué hace ahora su trabajo.
