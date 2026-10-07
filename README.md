# ai-engineering Workshop

> Taller autoservicio para convertir cualquier repositorio en un workspace gobernado con [ai-eng](https://github.com/arcasilesgroup/ai-engineering) 2.6.0.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Qué es

Material público para aprender, paso a paso, a poner tu repositorio bajo reglas que se comprueban solas: políticas, skills, agentes y runbooks versionados junto al código.

## La meta

Siguiendo el taller llegas a `ai-eng doctor` en verde sobre tu propio repositorio, con 0 FAIL en tu máquina, y construyes dentro una app web de una sola página con las skills del bucle.

## Cómo se sigue

El repositorio es autoservicio por defecto: el taller entero funciona sin nadie delante, y la sesión en vivo solo acelera lo que ya está escrito. El recorrido son los cinco pasos, en orden.

1. [Instalar ai-eng](workshop/01-instalar-ai-eng.md): Bun, ai-eng 2.6.0 y la comprobación de la versión.
2. [Gobernar tu repositorio](workshop/02-gobernar-tu-repo.md): `ai-eng init`, lo que escribe, el paso que no puede dar por ti y un repositorio de práctica si llegas sin uno.
3. [Doctor en verde](workshop/03-doctor-en-verde.md): leer el informe y llegar a 0 FAIL.
4. [Abrir tu ADE](workshop/04-abre-tu-ade.md): el agente sobre la carpeta gobernada, `/ai-config-to-project` y las skills disponibles.
5. [Crear tu proyecto](workshop/05-crea-el-proyecto.md): la app de discos, construida con `/ai-brainstorm`, `/ai-orchestrator` y `/ai-verify`.

## Referencia

Fuera del recorrido, para consultar cuando haga falta.

### Conceptos

Siete ideas que hacen posible el gobierno del repositorio, contadas en lenguaje llano y cada una con un ejemplo que puedes ejecutar:

1. [Harness](referencia/conceptos/harness.md): la pieza que decide antes de cada llamada.
2. [Hooks](referencia/conceptos/hooks.md): dónde se decide y las tres respuestas posibles.
3. [Skills](referencia/conceptos/skills.md): las recetas que el agente sigue.
4. [Agentes](referencia/conceptos/agentes.md): los papeles con su encargo escrito.
5. [Subagentes](referencia/conceptos/subagentes.md): los trabajadores que arrancan de cero.
6. [Contexto](referencia/conceptos/contexto.md): lo que el modelo tiene delante ahora.
7. [Memoria](referencia/conceptos/memoria.md): lo que queda cuando la sesión termina.

### Skills

Las 30 skills que `ai-eng` instala, en dos páginas. Qué es una skill está en [la página de conceptos](referencia/conceptos/skills.md).

1. [El camino corto](referencia/skills/camino-corto.md): los siete pasos que se practican, en orden, con el comando y el resultado esperado de cada uno.
2. [Mapa de las 30 skills](referencia/skills/mapa.md): la tabla completa, con las cinco skills del camino corto marcadas.

### Problemas frecuentes

[El síntoma, la causa y el arreglo](referencia/problemas.md), por plataforma.

## Para quien imparte

El taller es autoservicio. Si además lo impartes en directo, la agenda de 4 horas y el escaparate de 45 minutos están en [SESION.md](SESION.md).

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

`npm run check` revisa enlaces, rayas y cadenas prohibidas en el Markdown de autor, que `workshop/` sea exactamente los cinco pasos numerados 01 a 05 y nada suelto a su lado (ni carpeta, ni enlace, ni archivo que no sea un paso), que el nombre retirado no vuelva como carpeta en la raíz, que `referencia/conceptos/` conserve sus siete páginas y `referencia/skills/` sus dos, que `SESION.md` exista y esté enlazado desde este README, que cada página de conceptos lleve un ejemplo ejecutable (un bloque etiquetado con un shell de verdad), que las páginas numeradas vayan en orden consecutivo y cada una lleve su resultado esperado, que el camino corto enseñe exactamente siete pasos y el mapa liste las 30 skills, y que los dos bloques del abstract respeten sus límites de 400 y 1000 caracteres. No usa la red.
`npm run e2e` gobierna un repositorio temporal con ai-eng y comprueba que el doctor queda en verde. Necesita ai-eng y Bun globales.
`bash scripts/check.test.sh` prueba la comprobación contra sí misma sobre una copia temporal del árbol, sin escribir en la de trabajo: rompe a propósito un enlace, una raya, una cadena prohibida, un bloque de una página de conceptos, el camino corto (un elemento menos y un octavo paso de la CLI), el mapa (una fila menos), el orden de los pasos (un número que desaparece, otro que se repite y un sexto paso), un subdirectorio, un enlace y un archivo que no es un paso dentro de `workshop/`, una carpeta con el nombre viejo restaurada en la raíz, una página de referencia que falta, un `SESION.md` borrado y su enlace quitado del README, y el abstract (un bloque pasado de largo y una etiqueta que no cuadra con su texto), exige que la comprobación falle cada vez y deja el árbol de git como estaba.

## Licencia

[MIT](LICENSE). Puedes forkearlo, adaptarlo y enviar mejoras.
