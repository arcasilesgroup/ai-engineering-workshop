# ai-engineering Workshop

> Taller autoservicio para convertir cualquier repositorio en un workspace gobernado con [ai-eng](https://github.com/arcasilesgroup/ai-engineering) 6.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Qué es

Material público para aprender, paso a paso, a poner tu repositorio bajo reglas que se comprueban solas. Tu agente las lee antes de trabajar, y `ai-eng` mira cada llamada del agente y cada commit.

La meta: llegar a `ai-eng doctor` en verde sobre tu propio repositorio y construir dentro una app pequeña, con pruebas y con un veredicto por requisito.

## Para qué versión

Para la versión 6 de `ai-eng`. El paso 1 instala la última 6 publicada, y los pasos se han probado con la 6.0.1. Si durante el taller te ofrece pasar a una versión 7, déjala para después.

¿Hiciste el taller con la 2.6.0? La 6 quitó las skills que planeaban y dirigían la construcción. El camino corto cuenta [qué hace ahora su trabajo](referencia/skills/camino-corto.md#si-vienes-de-una-versión-anterior).

## Para quién

Para quien programa con un agente de IA y quiere reglas escritas que se cumplan de verdad. No hace falta experiencia previa con `ai-eng`: el taller es autoservicio y cada paso trae su comando y su resultado esperado.

## Antes de empezar

- Git.
- Permiso para instalar programas en tu máquina. El paso 1 instala Bun, `ai-eng` y gitleaks.
- Un agente de IA de los que ya usas. Los ejemplos son de Claude Code.

## El recorrido

Cinco pasos, en orden.

1. [Instalar ai-eng](workshop/01-instalar-ai-eng.md): Bun, `ai-eng` y gitleaks, el programa que busca claves en cada commit.
2. [Gobernar tu repositorio](workshop/02-gobernar-tu-repo.md): `ai-eng init`, lo que escribe, el primer commit y un repositorio de práctica si llegas sin uno.
3. [Doctor en verde](workshop/03-doctor-en-verde.md): leer el informe y llegar a 0 FAIL.
4. [Abrir tu ADE](workshop/04-abre-tu-ade.md): el agente sobre la carpeta gobernada, la prueba de que las reglas responden y `/ai-refresh-project`.
5. [Crear tu proyecto](workshop/05-crea-el-proyecto.md): la app de discos. Tu agente la planea y la construye; `/ai-test-planner` y `/ai-verify` la prueban y la comprueban.

## Referencia

Fuera del recorrido, para consultar cuando haga falta.

### Conceptos

Siete ideas que hacen posible el gobierno del repositorio, contadas en lenguaje llano y cada una con un ejemplo que puedes ejecutar:

1. [Harness](referencia/conceptos/harness.md): la pieza que mira cada llamada antes de que se ejecute.
2. [Hooks](referencia/conceptos/hooks.md): dónde se decide y las tres respuestas posibles.
3. [Skills](referencia/conceptos/skills.md): las recetas que el agente sigue.
4. [Agentes](referencia/conceptos/agentes.md): los papeles con su encargo escrito.
5. [Subagentes](referencia/conceptos/subagentes.md): los trabajadores que arrancan de cero.
6. [Contexto](referencia/conceptos/contexto.md): lo que el modelo tiene delante ahora.
7. [Memoria](referencia/conceptos/memoria.md): lo que queda cuando la sesión termina.

### Skills

Las 21 skills que `ai-eng` instala, en dos páginas. Qué es una skill está en [la página de conceptos](referencia/conceptos/skills.md).

1. [El camino corto](referencia/skills/camino-corto.md): los siete pasos que se practican, en orden, con el comando y el resultado esperado de cada uno.
2. [Mapa de las 21 skills](referencia/skills/mapa.md): la tabla completa, con las tres skills del camino corto marcadas.

### Problemas frecuentes

[El síntoma, la causa y el arreglo](referencia/problemas.md), por plataforma.

## Licencia

[MIT](LICENSE). Puedes forkearlo, adaptarlo y enviar mejoras.
