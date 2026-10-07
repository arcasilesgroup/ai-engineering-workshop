# El camino corto

Siete pasos que se practican de principio a fin. Las demás skills no se aprenden aquí: se miran en el [mapa](./mapa.md), que las lista todas, y ninguna se convierte en ejercicio. Nadie aprende treinta cosas en una tarde.

Si todavía no sabes qué es una skill, la explicación está en [skills.md](../conceptos/skills.md). Aquí no se repite: aquí se usa.

Las capturas de esta guía están hechas en Claude Code, que es la ruta que usamos en el taller. Cualquier superficie que `ai-eng` soporte sirve igual: el mismo canon y las mismas reglas juzgan la misma llamada, venga del cliente que venga. Las superficies se eligen al instalar, en [02-gobernar-tu-repo.md](../02-gobernar-tu-repo.md).

## Los nombres viejos ya no existen

Si vienes de una versión anterior de `ai-eng`, esto te ahorra media hora de búsqueda: `plan`, `build` y `review` ya no son skills. No hay `ai-plan`, ni `ai-build`, ni `ai-review`, y ningún comando los llama.

Ahora viven dentro de `ai-orchestrator`. Partir la funcionalidad y planear los checkpoints es lo que hacía `plan`, y tú apruebas ese plan en la primera parada. Construir cada checkpoint por sus puertas es lo que hacía `build`. Y `review` es la última puerta de cada checkpoint, la revisión adversarial, que se llama `ai-adversarial-loop`. No los busques sueltos: son fases del mismo bucle, no pasos que invocas aparte.

## Los siete, de un vistazo

| Orden | Nombre | Qué es | Para qué lo usas |
| --- | --- | --- | --- |
| 1 | `ai-eng init` | verbo de la CLI | gobernar tu repositorio |
| 2 | `ai-eng doctor` | verbo de la CLI | comprobar que el gobierno responde |
| 3 | `ai-brainstorm` | skill | fijar la idea en lenguaje llano |
| 4 | `ai-orchestrator` | skill | partir la funcionalidad y construirla por checkpoints |
| 5 | `ai-test-planner` | skill | planear las pruebas de abajo arriba |
| 6 | `ai-verify` | skill | un veredicto con pruebas |
| 7 | `ai-adversarial-loop` | skill | la revisión hostil hasta que quede limpio |

Los dos primeros son comandos de terminal y se escriben tal cual. Los cinco que son skills se invocan escribiendo su nombre en el agente, con la barra delante: `/ai-brainstorm`. El nombre delante de la barra es el mismo en todas las superficies.

## Paso 1: `ai-eng init`, gobernar el repositorio

**Cuándo.** Una vez por repositorio, antes de todo lo demás. Sin gobierno no hay hooks, y sin hooks las skills trabajan sin reglas que las paren.

```bash
cd ruta/a/tu-proyecto
ai-eng init
```

Es interactivo: te pregunta en qué superficies de agente está gobernado el proyecto. Marca las que usas de verdad.

**Resultado esperado.** Aparece la sección `Governance installed` con el commit `chore(ai-eng): install governance 2.6.0`, que es tu botón de deshacer, y el comando cierra con `Three steps I can't do for you`. Qué escribe cada archivo está en [02-gobernar-tu-repo.md](../02-gobernar-tu-repo.md).

## Paso 2: `ai-eng doctor`, comprobar que la cadena responde

**Cuándo.** Justo después de `init`, después de cambiar de superficies y cuando algo se comporte raro. Es la prueba local, no una impresión.

```bash
ai-eng doctor
```

**Resultado esperado.** El informe termina en `0 FAIL` y con la frase `Chain verified`. Busca la prueba real, la línea que empieza por `chain test`: un `git commit -n` de mentira recibe `DENY`. Cómo leer los OK, los WARN y los FAIL está en [03-doctor-en-verde.md](../03-doctor-en-verde.md).

## Paso 3: `ai-brainstorm`, fijar la idea en lenguaje llano

**Cuándo.** Cuando tienes una idea a medias y todavía no sabes pedirla bien. Antes de construir nada, nunca después.

```text
/ai-brainstorm quiero que el taller avise cuando un enlace muere
```

**Resultado esperado.** Te pregunta de una en una hasta que la idea se puede contar en lenguaje llano, escribe la entrevista en `.ai-engineering/brainstorm.html` y se detiene ahí. Su última línea te dice que digas aprobar o qué cambiar. Esa parada es la puerta del brainstorm: el bucle no arranca sin ella.

## Paso 4: `ai-orchestrator`, partir y construir por checkpoints

**Cuándo.** Cuando la idea ya está aprobada y quieres el trabajo hecho de principio a fin. También cuando vuelves a una funcionalidad a medias: `resume` retoma desde el checkpoint donde se quedó.

```text
/ai-orchestrator el aviso de enlaces muertos
```

**Resultado esperado.** Primero para y te enseña el plan: la funcionalidad partida en checkpoints numerados, cada uno con sus puertas de comportamiento, de interfaz y de revisión. Ahí apruebas o corriges, y es la primera de las dos paradas. El estado vive en `.ai-engineering/workflow/checkpoints/<slug>.json`, así que se puede retomar tras un corte.

Después construye checkpoint a checkpoint, cada uno con sus pruebas y sus puertas, y no pasa al siguiente hasta que el anterior está en verde. Al final para otra vez, en la revisión de la app: la segunda parada. Dos paradas, y ninguna más.

## Paso 5: `ai-test-planner`, planear las pruebas de abajo arriba

**Cuándo.** Cuando hay que probar algo y todavía no está claro qué se prueba y en qué capa. Va antes de escribir la prueba, y el bucle aplica sus pasos en cada checkpoint para escribir las pruebas por capas.

```text
/ai-test-planner las reglas de descuento
```

**Resultado esperado.** Un plan ordenado por capas, de la más baja a la más alta: primero lo que se prueba sin navegador (lógica pura, endpoints, restricciones de la base de datos, permisos), y el extremo a extremo de interfaz al final y solo para lo que las capas de abajo no alcanzan.

## Paso 6: `ai-verify`, un veredicto con pruebas

**Cuándo.** Cuando alguien pregunta si algo está hecho y la respuesta no puede ser una impresión. Sirve para una funcionalidad terminada, para un diff y para comprobar que se construyó lo que se pidió.

```text
/ai-verify revisa el diff de este checkpoint
```

**Resultado esperado.** Un veredicto con la prueba al lado: elige el nivel de verificación que toca, ejecuta las comprobaciones y enumera qué se cumple y qué falta, cada punto con el comando y la salida que lo demuestran. Lo que no se puede probar lo dice en voz alta, no lo rellena con una opinión.

## Paso 7: `ai-adversarial-loop`, la revisión hostil

**Cuándo.** Cuando el trabajo está listo y quieres que alguien intente romperlo antes que tus usuarios. En el bucle es automático: es la última puerta de cada checkpoint.

```text
/ai-adversarial-loop los cambios del checkpoint 2
```

**Resultado esperado.** Dos papeles, un crítico que da por hecho que todo está mal y un arreglador que corrige o discute con pruebas, hablan en rondas hasta que no queda ningún hallazgo abierto. Lo que no se arregla queda escrito con su motivo, y las rondas terminan. Si los dos se atascan, el bucle lo dice en vez de fingir que está limpio.

## Lo que no se practica

Las demás skills no se aprenden aquí. Están en el [mapa](./mapa.md), con una línea cada una, para que sepas que existen, qué hacen y quién las llama. Ninguna hace falta para llegar al final del taller y ninguna es un ejercicio.

## Seguir

El mapa completo, con las del camino corto marcadas: [mapa.md](./mapa.md).
