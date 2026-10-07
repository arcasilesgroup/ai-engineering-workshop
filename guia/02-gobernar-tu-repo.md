# Gobernar tu repositorio

Aquí conviertes tu propio proyecto en un workspace gobernado: reglas escritas en archivos que `ai-eng` revisa antes de cada acción de tu agente.

Si `ai-eng` todavía no está instalado, empieza por [01-instalar-ai-eng.md](./01-instalar-ai-eng.md). Esta página no repite ese comando.

## Paso 1: entrar en tu repositorio

Abre la terminal en la carpeta de tu proyecto:

```bash
cd ruta/a/tu-proyecto
```

Resultado esperado: `pwd` imprime la carpeta donde está tu código y `git status` responde sin error.

Si esa carpeta todavía no es un repositorio de git, `ai-eng init` te ofrece crearlo con `git init` en el paso siguiente. Acepta, porque sin repositorio no hay hooks y sin hooks no hay gobierno.

## Paso 2: ejecutar ai-eng init

```bash
ai-eng init
```

Es interactivo. Te pregunta en qué superficies de agente (Claude Code, Cursor, Codex, Copilot CLI, Zed y compañía) está gobernado el proyecto: marca solo las que usas de verdad con la barra espaciadora y confirma con enter. Las superficies que detecta en tu máquina vienen marcadas de antemano.

Si no quieres preguntas, por ejemplo dentro de un guion de instalación, usa la ruta no interactiva:

```bash
ai-eng init --yes
```

`--yes` gobierna las superficies que detecta y, si no detecta ninguna, elige `claude-code`. Para nombrarlas tú, añade `--surface`:

```bash
ai-eng init --yes --surface claude-code,cursor
```

Resultado esperado: el comando termina con la línea `Governance installed` y deja un commit llamado `chore(ai-eng): install governance 2.6.0`. Ese commit es tu botón de deshacer: `git revert` lo revierte entero.

`init` es idempotente: si lo repites en un repositorio ya gobernado, te ofrece reescribir sus archivos o cambiar las superficies, y nunca toca el trabajo que ya estaba en tu proyecto.

## Paso 3: lo que escribió

Estos son los archivos que aparecen en tu repositorio y para qué sirve cada uno.

| Archivo | Para qué sirve |
| --- | --- |
| `AGENTS.md` | las reglas que lee tu agente antes de trabajar |
| `DECISIONS.md` | las decisiones del proyecto, con su motivo |
| `FILEMAP.md` | dónde vive cada parte del repositorio |
| `LEARNINGS.md` | lo aprendido, para no repetir el mismo error |
| `PERMISSIONS.md` | lo que el agente puede hacer sin preguntarte |
| `CHANGELOG.md` | los cambios, en orden y con fecha |
| `.ai-engineering/config.toml` | las superficies gobernadas y los umbrales del motor |
| `.github/workflows/ai-eng-check.yml` | la comprobación automática en cada pull request |
| `.gitignore` | lo que queda fuera del control de versiones |

Además instala los hooks de git en `.git/hooks/`: `pre-commit`, `commit-msg` y `pre-push`. Son la puerta por la que pasa cada acción, tuya o del agente.

`AGENTS.md` y `DECISIONS.md` son tuyos: `ai-eng` no los reescribe. Los demás los regenera `ai-eng update`, así que una edición a mano se pierde.

Resultado esperado: `git log --oneline -1` muestra el commit de instalación y `ls .ai-engineering` muestra `config.toml`.

## Paso 4: confiar el workspace en tu agente

Este es el paso que `ai-eng` no puede hacer por ti. Los hooks no se ejecutan en una carpeta que tu agente no tiene confiada, así que hasta que no lo hagas, las reglas están escritas pero apagadas.

1. Abre la carpeta de tu proyecto en tu agente.
2. Acepta la pregunta de confianza sobre esa carpeta. En Claude Code aparece al abrir un proyecto nuevo. En Codex tienes que abrir `/hooks` una vez y confiar cada hook, porque su confianza va atada al contenido del hook.

Resultado esperado: al volver a abrir la carpeta, el agente ya no pregunta y trabaja dentro de tus reglas.

## Paso 5: comprobar que la cadena responde

Confiar la carpeta no prueba por sí solo que los hooks funcionen. La prueba es el comando de la página siguiente: [03-doctor-en-verde.md](./03-doctor-en-verde.md).
