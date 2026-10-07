# ai-engineering Workshop

> Taller autoservicio para convertir cualquier repositorio en un workspace gobernado con [ai-eng](https://github.com/arcasilesgroup/ai-engineering) 2.6.0.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Qué es

Material público para aprender, paso a paso, a poner tu repositorio bajo reglas que se comprueban solas: políticas, skills, agentes y runbooks versionados junto al código.

## La meta

Siguiendo la guía llegas a `ai-eng doctor` en verde sobre tu propio repositorio: 0 FAIL en tu máquina, que es la prueba de que la cadena responde.

## Guía

1. [Instalar ai-eng](guia/01-instalar-ai-eng.md): Bun, ai-eng 2.6.0 y la comprobación de la versión.
2. [Gobernar tu repositorio](guia/02-gobernar-tu-repo.md): `ai-eng init`, lo que escribe y el paso que no puede dar por ti.
3. [Doctor en verde](guia/03-doctor-en-verde.md): leer el informe y llegar a 0 FAIL.

## Requisitos

- Git.
- Bun 1.4 o superior, o npm.

## Trabajar en este repositorio

```bash
npm install
npm run check
npm run e2e
```

`npm run check` revisa enlaces, rayas y cadenas prohibidas en el Markdown de autor. No usa la red.
`npm run e2e` gobierna un repositorio temporal con ai-eng y comprueba que el doctor queda en verde. Necesita ai-eng y Bun globales.

## Licencia

[MIT](LICENSE). Puedes forkearlo, adaptarlo y enviar mejoras.
