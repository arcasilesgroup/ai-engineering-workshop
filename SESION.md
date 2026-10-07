# Cómo se imparte la sesión

Esta página es para quien imparte el taller. El repositorio es autoservicio por defecto: el taller entero funciona sin nadie delante y la sesión en vivo solo acelera lo que ya está escrito. La agenda y el recorrido en solitario son el mismo camino, con reloj.

Aquí van la agenda de 4 horas y el escaparate de 45 minutos. Si algo se atasca en la sala, el síntoma, la causa y el arreglo están en [problemas frecuentes](referencia/problemas.md).

## Taller de 4 horas

Cada bloque enlaza a la página que lo explica, salvo la pausa. Aquí solo van el reloj, lo que hace la sala y el resultado que dice si el bloque terminó.

| Bloque | Minutos | Qué hace la sala | Resultado esperado |
| --- | --- | --- | --- |
| Apertura y meta | 15 | Se presenta la meta y cada persona abre un repositorio suyo; quien no trae ninguno crea el de [práctica](workshop/02-gobernar-tu-repo.md) | Cada persona tiene una terminal dentro de un repositorio y la línea de meta escrita |
| Instalar ai-eng | 20 | Se sigue [01-instalar-ai-eng.md](workshop/01-instalar-ai-eng.md), primero Bun y después ai-eng 2.6.0 | `ai-eng --version` responde `ai-eng 2.6.0` en cada máquina |
| Gobernar el repositorio | 30 | Se sigue [02-gobernar-tu-repo.md](workshop/02-gobernar-tu-repo.md), incluido confiar el workspace en el agente | El commit de instalación existe y el agente ya no pregunta por esa carpeta |
| Doctor en verde | 20 | Se ejecuta [ai-eng doctor](workshop/03-doctor-en-verde.md) y se lee el informe en voz alta | El informe cierra en `0 FAIL` |
| Conceptos en lenguaje llano | 30 | Cada participante explica uno de los [conceptos](referencia/conceptos/harness.md) con sus palabras | Alguien que no estaba explica qué decide un hook sin repetir la definición |
| Hooks en vivo | 20 | Se sigue [hooks.md](referencia/conceptos/hooks.md) y se lanza una llamada real que la cadena deniega, con la salida a la vista | La sala ve el `DENY` de `git commit -n` tal cual sale |
| Pausa | 15 | Café | |
| Camino corto, parte 1 | 35 | Se abre el agente con [04-abre-tu-ade.md](workshop/04-abre-tu-ade.md) y se recorren los pasos 3 y 4 del [camino corto](referencia/skills/camino-corto.md) con [05-crea-el-proyecto.md](workshop/05-crea-el-proyecto.md): brainstorm y plan | La idea está aprobada por su dueño y el plan de checkpoints está a la vista |
| Camino corto, parte 2 | 45 | Se cierra lo que dejó [05-crea-el-proyecto.md](workshop/05-crea-el-proyecto.md) con la verificación del paso 6 del [camino corto](referencia/skills/camino-corto.md), `/ai-verify`, y se lee el veredicto. El plan de pruebas (paso 5) y la revisión (paso 7) los conduce el orquestador | Un veredicto con la prueba al lado y la revisión sin hallazgos abiertos |
| Cierre | 10 | Repaso de las páginas y por dónde seguir cada uno, con el índice de [README.md](README.md) | Cada persona sabe qué página abrir al día siguiente |

Los 240 minutos son el techo, no el requisito: en solitario los bloques se estiran y se encogen sin que el orden cambie.

## Lo que hace falta en la sala

- Git y un agente de IA que ya se use a diario. No se supone ninguna teoría de harness.
- Bun 1.4 o superior, o npm, para instalar ai-eng. El detalle está en [01-instalar-ai-eng.md](workshop/01-instalar-ai-eng.md).
- Un repositorio por persona. Quien no lo traiga crea el de [práctica](workshop/02-gobernar-tu-repo.md) en dos comandos.

## Escaparate de 45 minutos

La versión corta. Nadie de la sala instala nada: la instalación de ai-eng 2.6.0 corre en tu máquina, sobre un repositorio desechable, y desde 0:18 se muestra un repositorio ya gobernado. Se enseña el camino que cualquiera puede repetir después, solo, con el material público.

La única idea que la sala se lleva: **tu agente puede trabajar bajo reglas que se comprueban antes de cada llamada, y eso se monta sobre el repositorio que ya tienes**. Si alguien sale creyendo eso, el escaparate hizo su trabajo.

| Minuto | Qué se enseña | Qué ve la sala |
| --- | --- | --- |
| 0:00 | Qué van a ver y qué se llevan | Las tres piezas de la idea: el harness, los hooks y el suelo de git |
| 0:03 | El problema en una llamada | Una llamada real que la cadena deniega antes de ejecutarse, con la salida a la vista |
| 0:08 | Instalar y gobernar en directo | La instalación de ai-eng 2.6.0 y un `ai-eng init --yes` escribiendo el contrato en un repositorio desechable, creado al momento en tu máquina; la sala no instala nada |
| 0:18 | Doctor en verde | El informe con `0 FAIL` y la línea `chain test` que contesta `DENY` a un `git commit -n` |
| 0:23 | Del harness al trabajo real | Una idea que se fija con `/ai-brainstorm` y el plan de checkpoints que para `/ai-orchestrator` antes de construir |
| 0:33 | Cómo seguirlo solo | El repositorio público y el [repositorio de práctica](workshop/02-gobernar-tu-repo.md) para quien llegue sin el suyo |
| 0:40 | Preguntas | Las que salgan, con el repositorio abierto en pantalla |

### Qué se demuestra y qué se cuenta

Se demuestra una cosa: que la cadena dice `DENY` antes de que la llamada corra. La salida se enseña tal cual, sin editarla, porque la prueba es la salida y no la promesa.

Se cuenta el resto: los siete pasos del [camino corto](referencia/skills/camino-corto.md) que se practican en el taller largo, y los [conceptos](referencia/conceptos/harness.md) que hay detrás. En 45 minutos no se practican; se ven en pantalla y se repiten después.

### Antes de empezar

- Un repositorio ya gobernado, con `ai-eng doctor` en verde antes de entrar a la sala, para los minutos 0:18 en adelante. Si falla en directo, el escaparate enseña lo contrario de lo que dice.
- Una carpeta vacía para el `git init` del minuto 0:08: ahí corre la instalación en tu máquina, no en la de la sala.
- La terminal con la letra grande y el agente abierto en la carpeta confiada.
- El repositorio público a mano para pegar el enlace en el chat: <https://github.com/arcasilesgroup/ai-engineering-workshop>.

### Después

Quien quiera repetirlo entra por [01-instalar-ai-eng.md](workshop/01-instalar-ai-eng.md) y termina en [03-doctor-en-verde.md](workshop/03-doctor-en-verde.md). El taller largo, con los ejercicios que no caben aquí, es el de arriba.

## Si la sesión se cae

El material no depende del directo. Quien se quede a medias retoma por el bloque que dejó, con las mismas páginas, y llega igual a `ai-eng doctor` en verde.
