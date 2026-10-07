# Taller de 4 horas

Esta es la agenda de la sesión larga. El repositorio es autoservicio por defecto: los mismos bloques, en el mismo orden, funcionan sin nadie delante. La sala solo acelera lo que ya está escrito, así que la agenda y el recorrido en solitario no son dos caminos distintos.

Cada bloque enlaza a la página que lo explica, salvo la pausa. Aquí solo van el reloj, lo que hace la sala y el resultado que dice si el bloque terminó. Si algo se atasca, el síntoma, la causa y el arreglo están en [problemas frecuentes](../problemas.md).

## La agenda

| Bloque | Minutos | Qué hace la sala | Resultado esperado |
| --- | --- | --- | --- |
| Apertura y meta | 15 | Se presenta la meta y cada persona abre un repositorio suyo; quien no trae ninguno crea el de [práctica](./repo-de-practica.md) | Cada persona tiene una terminal dentro de un repositorio y la línea de meta escrita |
| Instalar ai-eng | 20 | Se sigue [01-instalar-ai-eng.md](../01-instalar-ai-eng.md), primero Bun y después ai-eng 2.6.0 | `ai-eng --version` responde `ai-eng 2.6.0` en cada máquina |
| Gobernar el repositorio | 30 | Se sigue [02-gobernar-tu-repo.md](../02-gobernar-tu-repo.md), incluido confiar el workspace en el agente | El commit de instalación existe y el agente ya no pregunta por esa carpeta |
| Doctor en verde | 20 | Se ejecuta [ai-eng doctor](../03-doctor-en-verde.md) y se lee el informe en voz alta | El informe cierra en `0 FAIL` |
| Conceptos en lenguaje llano | 30 | Cada participante explica un concepto de [guía de conceptos](../conceptos/harness.md) con sus palabras | Alguien que no estaba explica qué decide un hook sin repetir la definición |
| Hooks en vivo | 20 | Se sigue [hooks.md](../conceptos/hooks.md) y se lanza una llamada real que la cadena deniega, con la salida a la vista | La sala ve el `DENY` de `git commit -n` tal cual sale |
| Pausa | 15 | Café | |
| Camino corto, parte 1 | 35 | Se abre el agente con [04-abre-tu-ade.md](../04-abre-tu-ade.md) y se recorren los pasos 3 y 4 del [camino corto](../skills/camino-corto.md) con [05-crea-el-proyecto.md](../05-crea-el-proyecto.md): brainstorm y plan | La idea está aprobada por su dueño y el plan de checkpoints está a la vista |
| Camino corto, parte 2 | 45 | Se recorren los pasos 5, 6 y 7 del [camino corto](../skills/camino-corto.md) sobre lo que dejó [05-crea-el-proyecto.md](../05-crea-el-proyecto.md): pruebas, verificación y revisión | Un veredicto con la prueba al lado y la revisión sin hallazgos abiertos |
| Cierre | 10 | Repaso de las páginas y por dónde seguir cada uno, con el índice de [README.md](../../README.md) | Cada persona sabe qué página abrir al día siguiente |

Los 240 minutos son el techo, no el requisito: en solitario los bloques se estiran y se encogen sin que el orden cambie.

## Lo que hace falta en la sala

- Git y un agente de IA que ya se use a diario. No se supone ninguna teoría de harness.
- Bun 1.4 o superior, o npm, para instalar ai-eng. El detalle está en [01-instalar-ai-eng.md](../01-instalar-ai-eng.md).
- Un repositorio por persona. Quien no lo traiga crea el de [práctica](./repo-de-practica.md) en dos comandos.

## Si la sesión se cae

El material no depende del directo. Quien se quede a medias retoma por el bloque que dejó, con las mismas páginas, y llega igual a `ai-eng doctor` en verde. La versión corta, para enseñar el taller sin impartirlo, está en [showcase-45min.md](./showcase-45min.md).
