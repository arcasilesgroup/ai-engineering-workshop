# ai-engineering Workshop

> Taller autoservicio para convertir cualquier repositorio en un workspace gobernado con [ai-eng](https://github.com/arcasilesgroup/ai-engineering) 2.6.0.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Qué es

Material público para aprender, paso a paso, a poner tu repositorio bajo reglas que se comprueban solas: políticas, skills, agentes y runbooks versionados junto al código.

## Requisitos

- Git.
- Bun 1.4 o superior (o npm).
- ai-eng 2.6.0.

## Cómo empezar

```bash
npm install
npm run check
bash scripts/e2e.sh
ai-eng doctor
```

`npm run check` revisa enlaces, rayas y cadenas prohibidas en el Markdown de autor.
`bash scripts/e2e.sh` prueba la instalación de ai-eng en un repositorio temporal.
`ai-eng doctor` es la línea de meta: está en verde cuando no hay ningún FAIL.

## Índice

- [Licencia](LICENSE)

## Licencia

[MIT](LICENSE). Puedes forkearlo, adaptarlo y enviar mejoras.
