# El camino corto

Siete pasos que se practican de principio a fin. Las demás skills no se aprenden aquí: se miran en el [mapa](./mapa.md), que las lista todas.

Si todavía no sabes qué es una skill, la explicación está en [skills.md](../conceptos/skills.md). Aquí no se repite: aquí se usa.

Los ejemplos están hechos con Claude Code, la ruta que seguimos. Qué agentes puedes gobernar está en [04-abre-tu-ade.md](../../workshop/04-abre-tu-ade.md).

## Si vienes de una versión anterior

La versión 6 dejó de planear. `ai-eng` conserva las comprobaciones y 21 skills; planear, repartir el trabajo y abrir la pull request vuelven a ser cosa de tu agente y de git. Si buscas una skill que usabas, esto es lo que hace ahora su trabajo:

| Ya no está | Qué usar ahora |
| --- | --- |
| `ai-brainstorm` | el modo plan de tu agente |
| `ai-orchestrator` | tu agente, a partir del plan que apruebas |
| `ai-adversarial-loop` | la revisión de un agente que no escribió el cambio; `ai-verify` da un veredicto, pero no arregla |
| `ai-code-review` | `ai-verify` |
| `ai-pr` | git y la web o el comando de tu plataforma, como `gh pr create` |
| `ai-config-to-project` y `ai-agents-md` | `ai-refresh-project` |
| `ai-git-cleanup` | `ai-refresh-project`, que te pregunta rama por rama |
| `ai-github-triage` | `ai-triage` |
| `ai-visual-recap` | la descripción de la pull request, con capturas de antes y después |
| `ai-codegraph` | las instrucciones que trae el servidor de CodeGraph |
| `ai-writing-behavior` | nada: enseñaba a escribir skills y ninguna otra la necesitaba |

El motivo está en la [decisión D-030](https://github.com/arcasilesgroup/ai-engineering/blob/main/DECISIONS.md#d-030-the-planner-leaves-and-21-skills-stay) de ai-engineering. Si las skills viejas siguen en tu máquina, [así se quitan](../problemas.md#aparecen-más-de-21-skills).

## Los siete, de un vistazo

| Orden | Paso | Quién lo hace | Para qué lo usas |
| --- | --- | --- | --- |
| 1 | `ai-eng init` | comando de `ai-eng` | gobernar tu repositorio |
| 2 | `ai-eng doctor` | comando de `ai-eng` | comprobar que el gobierno responde |
| 3 | `/ai-refresh-project` | skill | adaptar las reglas a tu código |
| 4 | `/plan` | tu agente | acordar qué se construye, y construirlo |
| 5 | `/ai-test-planner` | skill | probar de abajo arriba |
| 6 | `/ai-verify` | skill | un veredicto con pruebas |
| 7 | `git commit` | git, con los hooks de `ai-eng` | que el cambio pase la puerta |

Los comandos se escriben en la terminal. Las skills se invocan escribiendo su nombre en el agente, con la barra delante.

## Paso 1: `ai-eng init`, gobernar el repositorio

**Cuándo.** Una vez por repositorio, antes de todo lo demás. Sin él no hay hooks, y nada se comprueba.

```bash
cd ruta/a/tu-proyecto
ai-eng init
```

Te pregunta qué agentes gobiernas y dónde corre tu integración continua.

**Resultado esperado.** Aparecen las secciones `Your contract files` y `Scaffolded`, y el comando cierra con `Next: ai-eng doctor`. No hace ningún commit: lo haces tú. Qué escribe cada archivo está en [02-gobernar-tu-repo.md](../../workshop/02-gobernar-tu-repo.md).

## Paso 2: `ai-eng doctor`, comprobar que responde

**Cuándo.** Justo después de `init`, después de cambiar de agentes y cuando algo se comporte raro.

```bash
ai-eng doctor
```

**Resultado esperado.** El informe termina en `0 FAIL` y con la frase `Chain verified`. Cómo leer los OK, los WARN y los FAIL está en [03-doctor-en-verde.md](../../workshop/03-doctor-en-verde.md).

## Paso 3: `/ai-refresh-project`, adaptar las reglas a tu código

**Cuándo.** Después de `init` si el repositorio ya tiene código, y otra vez cuando cambie: una carpeta nueva, otra herramienta, una versión publicada. En un repositorio vacío, déjalo para cuando haya algo que leer.

```text
/ai-refresh-project
```

**Resultado esperado.** Va por fases: `AGENTS.md`, la documentación, los restos de `ai-eng`, las ramas olvidadas y los ajustes. En cada una propone y espera tu sí. Los ajustes los aplicas tú, a partir de la página que te deja en `.ai-engineering/config-proposal.html`.

## Paso 4: `/plan`, acordar y construir

**Cuándo.** Cuando tienes una idea y todavía no hay código. Es una función de tu agente, no de `ai-eng`: en Claude Code se abre con `/plan`, y otros agentes tienen su propio modo plan.

```text
/plan que el taller avise cuando un enlace muere. Cuando apruebe el plan, guárdalo como lista de requisitos en docs/specs/enlaces.md antes de escribir código
```

**Resultado esperado.** El agente pregunta lo que no está claro y propone un plan sin tocar tus archivos. Cuando lo apruebas, guarda los requisitos y construye. Pide siempre ese archivo: es lo que el paso 6 usa para comprobar si se hizo lo que pediste.

## Paso 5: `/ai-test-planner`, probar de abajo arriba

**Cuándo.** Cuando hay que probar algo y no está claro qué se prueba y en qué capa.

```text
/ai-test-planner las reglas de descuento
```

**Resultado esperado.** Un plan en `.ai-engineering/workflow/test-plans/`, ordenado de la capa más baja a la más alta: primero lo que se prueba sin navegador (lógica pura, API, restricciones de la base de datos, permisos) y al final la interfaz, solo para lo que las capas de abajo no alcanzan. Después escribe las pruebas, las ejecuta y da el recuento por capa.

## Paso 6: `/ai-verify`, un veredicto con pruebas

**Cuándo.** Cuando alguien pregunta si algo está hecho y la respuesta no puede ser una impresión. Sirve para una funcionalidad terminada, para un diff y para comprobar que se construyó lo que se pidió.

```text
/ai-verify comprueba que el aviso cumple docs/specs/enlaces.md
```

**Resultado esperado.** Un veredicto por requisito con la prueba al lado: el archivo y la línea, o el comando y su salida. Lo que no se puede comprobar lo marca aparte y dice qué haría falta. Informa y se detiene: qué se arregla lo decides tú.

## Paso 7: `git commit`, la puerta

**Cuándo.** Cuando el veredicto te vale.

```bash
git add -A
git commit -m "feat: aviso de enlaces muertos"
```

**Resultado esperado.** El commit entra. Antes, los hooks buscaron claves y contraseñas en los archivos y comprobaron que el mensaje empieza por un tipo, como `feat:` o `fix:`. Si algo no pasa, el commit no se hace y el mensaje dice qué arreglar. El agente pasa por la misma puerta: si intenta saltarse los hooks, `ai-eng` para la orden.

Los hooks no ejecutan tus pruebas. Que estén en verde lo comprueban los pasos 5 y 6.

## Seguir

El mapa completo, con las del camino corto marcadas: [mapa.md](./mapa.md).
