# Gobernar tu repositorio

Aquí conviertes tu propio proyecto en un workspace gobernado: reglas escritas en archivos que `ai-eng` revisa antes de cada acción de tu agente.

Si `ai-eng` todavía no está instalado, empieza por [01-instalar-ai-eng.md](./01-instalar-ai-eng.md). Esta página no repite ese comando.

## Si llegas sin repositorio

Si no traes un proyecto propio, crea uno de práctica antes de seguir. Es desechable: lo creas, lo gobiernas, lo rompes y lo borras sin dejar rastro.

```bash
mkdir taller-practica
cd taller-practica && git init
```

Resultado esperado: el segundo comando imprime `Initialized empty Git repository in .../taller-practica/.git/`.

A partir de aquí sigue esta misma página, con dos cambios: usa `ai-eng init --yes` para no responder preguntas, y nombra tus superficies con `--surface claude-code,cursor`. Todo lo demás vale igual, y el paso [05](./05-crea-el-proyecto.md) construye el proyecto del taller ahí dentro.

Para borrarlo cuando termines, sal de la carpeta y bórrala entera:

```bash
cd .. && rm -rf taller-practica
```

En PowerShell el equivalente es `cd ..; Remove-Item -Recurse -Force taller-practica`.

## Paso 1: entrar en tu repositorio

Abre la terminal en la carpeta de tu proyecto:

```bash
cd ruta/a/tu-proyecto
```

Resultado esperado: `pwd` imprime la carpeta donde está tu código y `git status` responde sin error.

Si esa carpeta todavía no es un repositorio de git, `ai-eng init` te ofrece crearlo con `git init` en el paso siguiente. Acepta, porque sin repositorio no hay hooks y sin hooks no hay gobierno.

## Paso 2: ejecutar ai-eng init

Antes que nada, `init` mira tu máquina. Si no encuentra el canon global (`~/.ai-engineering/skills`), pregunta `No global canon at ~/.ai-engineering/skills — install it now and I continue with the repo?`. Di que sí: escribe el canon de skills y los portadores de tu máquina fuera del repositorio (`~/.claude/settings.json` y los espejos de skills). Si dices que no, el comando termina con `Nothing installed` y tu repositorio se queda sin gobernar.

```bash
ai-eng init
```

Es interactivo. Después te pregunta en qué superficies de agente (Claude Code, Cursor, Codex, Copilot CLI, Zed y compañía) está gobernado el proyecto: marca solo las que usas de verdad con la barra espaciadora y confirma con enter. Las superficies que detecta en tu máquina vienen marcadas de antemano.

Si no quieres preguntas, por ejemplo dentro de un guion de instalación, usa la ruta no interactiva:

```bash
ai-eng init --yes
```

`--yes` no mira esa detección: gobierna siempre `claude-code`. Para que gobierne las demás superficies, nómbralas tú con `--surface`:

```bash
ai-eng init --yes --surface claude-code,cursor
```

Resultado esperado: verás la sección `Governance installed` con la línea `commit: chore(ai-eng): install governance 2.6.0 · git revert is the rollback`, y el comando cierra con `Three steps I can't do for you: …`. Ese commit es tu botón de deshacer: `git revert` lo revierte entero.

Ese commit necesita una identidad de git configurada (`user.name` y `user.email`). Si no la tienes, la misma línea dice `commit: contract commit pending (do it yourself with git)` y tu repositorio se queda sin commit. Configura la identidad y crea ese commit a mano; repetir `ai-eng init` no lo escribe, porque un repositorio ya gobernado solo te ofrece reescribir sus archivos o cambiar las superficies (lo que explica el párrafo siguiente).

```bash
git add -A && git commit -m "chore(ai-eng): install governance 2.6.0"
```

Resultado esperado: `git log --oneline -1` muestra `chore(ai-eng): install governance 2.6.0`, y ese commit es tu botón de deshacer: `git revert` lo revierte entero.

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
| `.github/workflows/ai-eng-check.yml` | la comprobación automática en cada push y pull request |
| `.gitignore` | lo que queda fuera del control de versiones |

Además instala los hooks de git en `.git/hooks/`: `pre-commit`, `commit-msg` y `pre-push`. Son la puerta por la que pasa cada acción, tuya o del agente.

`AGENTS.md`, `DECISIONS.md`, `FILEMAP.md`, `LEARNINGS.md`, `PERMISSIONS.md` y `CHANGELOG.md` son tuyos: se escriben una sola vez y `ai-eng` no los vuelve a tocar, así que una edición a mano se queda. `ai-eng update` sí vuelve a sincronizar lo que él mismo instala: los siete archivos de base (`.ai-engineering/overrides.toml`, `.ai-engineering/arch.rules.json`, `.ai-engineering/config.toml`, `.github/workflows/ai-eng-check.yml` y los hooks `.git/hooks/pre-commit`, `commit-msg` y `pre-push`) y un portador por cada superficie que lee desde el repositorio, como `.cursor/hooks.json` con `cursor` o `.github/hooks/ai-eng.json` con Copilot CLI. Tus ediciones en ellos también se quedan: `ai-eng update` te pregunta si prefieres conservar la tuya (por defecto) o tomar la versión nueva.

Resultado esperado: `git log --oneline -1` muestra el commit de instalación y `ls .ai-engineering` muestra `config.toml`.

## Paso 4: confiar el workspace en tu agente

Este es el paso que `ai-eng` no puede hacer por ti. Los hooks no se ejecutan en una carpeta que tu agente no tiene confiada, así que hasta que no lo hagas, las reglas están escritas pero apagadas.

1. Abre la carpeta de tu proyecto en tu agente.
2. Acepta la pregunta de confianza sobre esa carpeta. En Claude Code aparece al abrir un proyecto nuevo. En Codex tienes que abrir `/hooks` una vez y confiar cada hook, porque su confianza va atada al contenido del hook.

Resultado esperado: al volver a abrir la carpeta, el agente ya no pregunta y trabaja dentro de tus reglas.

## Paso 5: comprobar que la cadena responde

Confiar la carpeta no prueba por sí solo que los hooks funcionen. La prueba es el comando de la página siguiente: [03-doctor-en-verde.md](./03-doctor-en-verde.md).
