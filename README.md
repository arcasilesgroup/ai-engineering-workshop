# ai-engineering Workshop

> Taller autoservicio para convertir cualquier repositorio en un workspace gobernado con [ai-eng](https://github.com/arcasilesgroup/ai-engineering) 2.6.0.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Qué es

Material público para aprender, paso a paso, a poner tu repositorio bajo reglas que se comprueban solas: políticas, skills, agentes y runbooks versionados junto al código.

## La meta

Siguiendo la guía llegas a `ai-eng doctor` en verde sobre tu propio repositorio, con 0 FAIL en tu máquina, y creas en él una primera funcionalidad con las skills del bucle.

## Cómo se sigue

El repositorio es autoservicio por defecto: la guía entera funciona sin nadie delante, y la sesión en vivo solo acelera lo que ya está escrito. El recorrido es el mismo en los dos casos.

1. [Taller de 4 horas](guia/sesion/workshop-4h.md): la agenda completa, bloque a bloque, con lo que hace la sala y el resultado esperado de cada uno.
2. [Escaparate de 45 minutos](guia/sesion/showcase-45min.md): la versión corta y la única idea que la sala se lleva.
3. [Repositorio de práctica](guia/sesion/repo-de-practica.md): si llegas sin proyecto propio, uno desechable en dos comandos.
4. [Problemas frecuentes](guia/problemas.md): el síntoma, la causa y el arreglo, por plataforma.

## Guía

1. [Instalar ai-eng](guia/01-instalar-ai-eng.md): Bun, ai-eng 2.6.0 y la comprobación de la versión.
2. [Gobernar tu repositorio](guia/02-gobernar-tu-repo.md): `ai-eng init`, lo que escribe y el paso que no puede dar por ti.
3. [Doctor en verde](guia/03-doctor-en-verde.md): leer el informe y llegar a 0 FAIL.
4. [Abrir tu ADE](guia/04-abre-tu-ade.md): el agente sobre la carpeta gobernada, `/ai-config-to-project` y las skills disponibles.
5. [Crear tu proyecto](guia/05-crea-el-proyecto.md): el bucle con `/ai-brainstorm`, `/ai-orchestrator` y `/ai-verify` sobre un ejemplo pequeño.

## Conceptos

Siete ideas que hacen posible el gobierno del repositorio, contadas en lenguaje llano y cada una con un ejemplo que puedes ejecutar:

1. [Harness](guia/conceptos/harness.md): la pieza que decide antes de cada llamada.
2. [Hooks](guia/conceptos/hooks.md): dónde se decide y las tres respuestas posibles.
3. [Skills](guia/conceptos/skills.md): las recetas que el agente sigue.
4. [Agentes](guia/conceptos/agentes.md): los papeles con su encargo escrito.
5. [Subagentes](guia/conceptos/subagentes.md): los trabajadores que arrancan de cero.
6. [Contexto](guia/conceptos/contexto.md): lo que el modelo tiene delante ahora.
7. [Memoria](guia/conceptos/memoria.md): lo que queda cuando la sesión termina.

## Skills

Las 30 skills que `ai-eng` instala, en dos páginas. Qué es una skill está en [la página de conceptos](guia/conceptos/skills.md).

1. [El camino corto](guia/skills/camino-corto.md): los siete pasos que se practican, en orden, con el comando y el resultado esperado de cada uno.
2. [Mapa de las 30 skills](guia/skills/mapa.md): la tabla completa, con las cinco skills del camino corto marcadas.

## Requisitos

- Git.
- Bun 1.4 o superior, o npm.

## Trabajar en este repositorio

```bash
npm install
npm run check
npm run e2e
bash scripts/check.test.sh
```

`npm run check` revisa enlaces, rayas y cadenas prohibidas en el Markdown de autor, que cada página de conceptos lleve un ejemplo ejecutable (un bloque etiquetado con un shell de verdad), que las páginas numeradas de la guía vayan en orden consecutivo desde el 01, sin huecos ni repeticiones, y cada una lleve su resultado esperado, que existan las páginas de sesión, la de problemas y el abstract, y que los dos bloques del abstract respeten sus límites de 400 y 1000 caracteres. No usa la red.
`npm run e2e` gobierna un repositorio temporal con ai-eng y comprueba que el doctor queda en verde. Necesita ai-eng y Bun globales.
`bash scripts/check.test.sh` prueba la comprobación contra sí misma sobre una copia temporal del árbol, sin escribir en la de trabajo: rompe a propósito un enlace, una raya, una cadena prohibida, un bloque de una página de conceptos, el camino corto (un elemento menos y un octavo paso de la CLI), el mapa (una fila menos), el orden de la guía (un número que desaparece y otro que se repite), una página de sesión y el abstract (un bloque pasado de largo y una etiqueta que no cuadra con su texto), exige que la comprobación falle cada vez y deja el árbol de git como estaba.

## Licencia

[MIT](LICENSE). Puedes forkearlo, adaptarlo y enviar mejoras.
