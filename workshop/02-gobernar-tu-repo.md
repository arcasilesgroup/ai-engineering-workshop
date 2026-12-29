# Gobernar tu repositorio

Aquí conviertes tu propio proyecto en un workspace gobernado: reglas escritas en archivos que tu agente lee, y una comprobación de `ai-eng` antes de cada llamada y en cada commit.

Si `ai-eng` todavía no está instalado, empieza por [01-instalar-ai-eng.md](./01-instalar-ai-eng.md). Esta página no repite ese comando.

## Paso 1: entrar en tu repositorio

Abre la terminal en la carpeta de tu proyecto:

```bash
cd ruta/a/tu-proyecto
```

Resultado esperado: `pwd` imprime la carpeta donde está tu código y `git status` responde sin error.

Si esa carpeta todavía no es un repositorio de git, `ai-eng init` te ofrece crearlo en el paso siguiente. Acepta, porque sin repositorio no hay hooks de git y los commits se quedan sin comprobar.

Si llegaste sin proyecto propio, la sección siguiente lo crea en tres comandos y sigues desde dentro.

## Si llegas sin repositorio

Crea el repositorio de práctica antes del paso 2, en lugar del `cd` del paso 1. Es desechable: lo creas, lo gobiernas, lo rompes y lo borras.

```bash
mkdir taller-practica
cd taller-practica
git init
```

Resultado esperado: el último comando imprime `Initialized empty Git repository in .../taller-practica/.git/`.

Desde ahí esta misma página vale igual. El paso [05](./05-crea-el-proyecto.md) construye el proyecto del taller dentro de `taller-practica`.

Para borrarlo cuando termines, sal de la carpeta y bórrala entera:

```bash
cd .. && rm -rf taller-practica
```

En PowerShell el equivalente es `cd ..; Remove-Item -Recurse -Force taller-practica`.

## Paso 2: ejecutar ai-eng init

```bash
ai-eng init
```

Lo primero que hace, sin preguntar, es preparar tu máquina: guarda las skills y los agentes en `~/.ai-engineering/` y enlaza las skills en las carpetas de tus agentes. Después te hace dos preguntas:

1. `Which agent surfaces is this project governed on?`: en qué agentes gobiernas el proyecto. Marca con la barra espaciadora los que usas de verdad y confirma con enter. Hay que marcar al menos uno. Si el repositorio ya tiene la carpeta de alguno, como `.claude` o `.cursor`, ese viene marcado.
2. `Where does this project's CI run?`: dónde corre tu integración continua. Elige GitHub Actions, Azure Pipelines o ninguna.

Si tu proyecto ya tiene un `AGENTS.md`, `init` te pregunta antes de sustituirlo. Por defecto se queda el tuyo.

Si no quieres preguntas, por ejemplo dentro de un guion de instalación, usa la ruta no interactiva:

```bash
ai-eng init --yes
```

`--yes` gobierna siempre `claude-code`. Para gobernar otros agentes, nómbralos tú con `--surface`:

```bash
ai-eng init --yes --surface claude-code,cursor
```

Resultado esperado: verás las secciones `Your contract files` y `Scaffolded` con los archivos escritos, la línea `Nothing committed.` y el cierre `Next: ai-eng doctor`.

Puedes repetir `ai-eng init`: en un repositorio ya gobernado te ofrece poner al día sus archivos, cambiar los ajustes o salir, y no toca tu trabajo.

## Paso 3: lo que escribió

Estos son los archivos que aparecen en tu repositorio y para qué sirve cada uno.

| Archivo | Para qué sirve |
| --- | --- |
| `AGENTS.md` | las reglas que lee tu agente antes de trabajar |
| `DECISIONS.md` | las decisiones del proyecto, con su motivo |
| `.gitignore` | lo que queda fuera del control de versiones |
| `.ai-engineering/config.toml` | los agentes gobernados y los ajustes |
| `.ai-engineering/overrides.toml` | las excepciones, cada una con su motivo y su fecha de fin |
| `.ai-engineering/ai-eng.lock` | la lista de lo que instaló `ai-eng` |
| `.github/workflows/ai-eng-check.yml` | la comprobación automática en cada push y pull request, si elegiste GitHub Actions |

Además instala los hooks de git en `.git/hooks/`: `pre-commit`, `commit-msg` y `pre-push`. Por ellos pasa cada commit y cada push, tuyo o del agente.

`AGENTS.md`, `DECISIONS.md` y `.gitignore` son tuyos: se escriben una sola vez y `ai-eng` no los vuelve a tocar. Los demás son de `ai-eng`, y `ai-eng update` los pone al día.

Si tu proyecto ya tiene un `CLAUDE.md`, Claude Code lee ese archivo y se salta `AGENTS.md`. Para que lea los dos, añade a tu `CLAUDE.md` una línea que diga `@AGENTS.md`.

Algunos agentes leen sus hooks desde el repositorio, así que añaden un archivo más: `.cursor/hooks.json` con Cursor y `.github/hooks/ai-eng.json` con GitHub Copilot. Claude Code los lee desde tu máquina, en `~/.claude/settings.json`.

Resultado esperado: `git status --short` muestra esos archivos como nuevos y `ls .ai-engineering` muestra `config.toml`.

## Paso 4: guardar el gobierno en un commit

`init` no hace ningún commit. Hazlo tú, para que las reglas viajen con el repositorio:

```bash
git add AGENTS.md DECISIONS.md .gitignore .ai-engineering
git add .github
git commit -m "chore: gobierno de ai-eng"
```

La segunda línea depende de lo que elegiste en `init`:

- GitHub Actions o GitHub Copilot: déjala como está.
- Azure Pipelines: escribe `git add .azure-pipelines`.
- Ninguna integración continua: quítala, porque no hay carpeta que añadir.
- Cursor: añade además `git add .cursor`.

Resultado esperado: `git log --oneline -1` muestra `chore: gobierno de ai-eng`. Ese commit es tu botón de deshacer: `git revert` quita los archivos que añadió, y `ai-eng uninstall` quita lo que instaló `ai-eng` y conserva tus tres archivos.

Este commit ya pasa por los hooks. Si lo rechazan, el mensaje dice qué falta:

- `gitleaks is not installed`: instala gitleaks con el paso 4 de [01-instalar-ai-eng.md](./01-instalar-ai-eng.md).
- `does not follow the Conventional Commits convention`: el mensaje del commit empieza por un tipo, como `feat:`, `fix:`, `docs:` o `chore:`.
- `Please tell me who you are`: git no sabe quién eres. Configura `user.name` y `user.email` con los dos comandos que imprime.

## Paso 5: confiar el workspace en tu agente

Este es el paso que `ai-eng` no puede hacer por ti. Hasta que tu agente no confía en la carpeta, los hooks pueden no ejecutarse: las reglas están escritas, pero apagadas.

1. Abre la carpeta de tu proyecto en tu agente.
2. Acepta la pregunta de confianza sobre esa carpeta. En Claude Code aparece al abrir un proyecto nuevo. En Codex tienes que abrir `/hooks` una vez y confiar cada hook, porque su confianza va atada al contenido del hook.

Resultado esperado: al volver a abrir la carpeta, el agente ya no pregunta.

## Siguiente paso

Comprobar que todo responde: [03-doctor-en-verde.md](./03-doctor-en-verde.md).
