# Problemas frecuentes

Estos son los fallos que aparecen de verdad al seguir el taller: lo que se ve en pantalla, por qué pasa y qué lo arregla. Si tu caso no está aquí, la página que falla suele nombrar el archivo o el comando que hay que mirar.

## En macOS, Linux y Windows

### `ai-eng` no aparece después de instalarlo

**Síntoma.** Después de `bun add -g ai-engineering@6`, la terminal contesta `ai-eng: command not found` en macOS y Linux, o `The term 'ai-eng' is not recognized` en PowerShell.

**Causa.** La instalación global dejó el ejecutable en una carpeta que tu `PATH` todavía no mira, `~/.bun/bin`. La terminal que tienes abierta no relee el `PATH` después de instalarlo.

**Arreglo.** Añade la carpeta al `PATH` y abre una terminal nueva:

- macOS y Linux: añade `export PATH="$HOME/.bun/bin:$PATH"` al final de `~/.zshrc` o `~/.bashrc`, y vuelve a abrir la terminal.
- Windows: cierra PowerShell y ábrelo otra vez, para que relea el `PATH` que dejó el instalador de Bun.
- Comprueba con `ai-eng --version`.

### `ai-eng` dice que no encuentra Bun

**Síntoma.** `ai-eng --version` responde `env: bun: No such file or directory`.

**Causa.** `ai-eng` corre sobre Bun, y la terminal no lo encuentra. Pasa sobre todo con `npm install -g`, que instala `ai-eng` pero no trae Bun.

**Arreglo.** Instala Bun 1.4.4 o superior con el paso 1 de [01-instalar-ai-eng.md](../workshop/01-instalar-ai-eng.md) y abre una terminal nueva.

### El commit se rechaza porque falta gitleaks

**Síntoma.** `git commit` termina con este mensaje y el commit no se hace:

```text
gitleaks is not installed — HARD FAIL: the commit is not scanned for secrets, so it is refused.
```

**Causa.** Los hooks buscan claves y contraseñas en cada commit con gitleaks. Sin él no pueden mirar, y prefieren no dejar pasar nada.

**Arreglo.** Instálalo con el paso 4 de [01-instalar-ai-eng.md](../workshop/01-instalar-ai-eng.md) y repite el commit. No hace falta volver a ejecutar `ai-eng init`.

### Todos los commits se rechazan con `unknown command "dir" for "gitleaks"`

**Síntoma.** gitleaks está instalado y `ai-eng doctor` lo da por bueno, pero cualquier commit se bloquea y el mensaje incluye `unknown command "dir" for "gitleaks"`.

**Causa.** Tu gitleaks es anterior a la versión 8.19, que añadió el comando que `ai-eng` usa. Le pasa a quien lo instaló con `apt`: Ubuntu 24.04 y Debian 13 traen la 8.16.

**Arreglo.** Quítalo con `sudo apt remove gitleaks` e instala la versión actual con el bloque de Linux del paso 4 de [01-instalar-ai-eng.md](../workshop/01-instalar-ai-eng.md). Comprueba con `gitleaks version`.

### El commit se rechaza por el mensaje

**Síntoma.** El commit se para con `the message does not follow the Conventional Commits convention`.

**Causa.** El mensaje tiene que empezar por un tipo que diga qué clase de cambio es, seguido de dos puntos.

**Arreglo.** Escríbelo con esa forma: `feat: app de discos` para algo nuevo, `fix:` para un arreglo, `docs:` para documentación o `chore:` para mantenimiento.

### Los hooks no se ejecutan en tu agente

**Síntoma.** El agente trabaja y en `.ai-engineering/receipts/` no aparecen recibos nuevos, o el último es de `doctor`: su `session_id` empieza por `doctor-`.

**Causa.** Tu agente no está llamando a `ai-eng`. Lo normal es que la carpeta no esté confiada, que el agente estuviera abierto desde antes de `ai-eng init`, o que no lo marcaras cuando `init` te preguntó.

**Arreglo.** En este orden, hasta que aparezca un recibo:

1. Cierra tu agente y ábrelo otra vez en la carpeta.
2. Confía la carpeta: es el paso 5 de [02-gobernar-tu-repo.md](../workshop/02-gobernar-tu-repo.md). En Codex hay que abrir `/hooks` y confiar cada hook.
3. Ejecuta `ai-eng init`, elige cambiar los ajustes y comprueba que tu agente está marcado.

Después repite el paso 2 de [04-abre-tu-ade.md](../workshop/04-abre-tu-ade.md).

### `doctor` falla en el suelo de git

**Síntoma.** `ai-eng doctor` marca un `FAIL` con la línea `✗ git floor · marker hooks missing from .git/hooks/ — run ai-eng init`.

**Causa.** Los hooks de git viven en `.git/hooks/`, y git no copia esa carpeta al clonar. Le pasa a todo clon nuevo, aunque el repositorio ya esté gobernado y `ai-eng` esté instalado en tu máquina.

**Arreglo.** Ejecuta `ai-eng init` dentro del clon: vuelve a instalar los tres hooks y no toca tu trabajo.

Si la línea nombra `core.hooksPath`, otra herramienta, como husky, ha movido los hooks a su carpeta. Tienes dos salidas y las dos vienen en el mensaje: quitar ese ajuste con `git config --unset core.hooksPath` y ejecutar `ai-eng init`, o llamar a `ai-eng` desde los hooks de esa herramienta.

### Aparecen más de 21 skills

**Síntoma.** `ls ~/.ai-engineering/skills` enseña más de 21 carpetas, o tu agente te ofrece `/ai-brainstorm` y `/ai-orchestrator`.

**Causa.** Tenías una versión anterior. La 6 actualiza sus 21 skills, pero no borra las que dejó de traer.

**Arreglo.** Borra de `~/.ai-engineering/skills` estas carpetas, las que tengas. Son las doce de la versión 2.6.0 que la 6 ya no trae:

- `ai-adversarial-loop`
- `ai-agents-md`
- `ai-brainstorm`
- `ai-code-review`
- `ai-codegraph`
- `ai-config-to-project`
- `ai-git-cleanup`
- `ai-github-triage`
- `ai-orchestrator`
- `ai-pr`
- `ai-visual-recap`
- `ai-writing-behavior`

Después ejecuta `ai-eng update` dentro de tu repositorio, para que quite también los enlaces que tus agentes tenían a esas carpetas. Si te ofrece instalar una versión 7, contesta que no.

Qué usar en lugar de cada una está en el [camino corto](./skills/camino-corto.md#si-vienes-de-una-versión-anterior).

### La app pierde los favoritos al recargar

**Síntoma.** Abres la página con doble clic, marcas un disco como favorito y al recargar ya no está. En Safari la consola corta la primera escritura con un `SecurityError`.

**Causa.** Con `file://` la página no tiene origen HTTP: Safari no deja escribir en `localStorage` y los demás navegadores guardan por archivo, así que el favorito puede no sobrevivir a la recarga.

**Arreglo.** Sirve la carpeta y abre la dirección que responde: desde la carpeta de la app, `python3 -m http.server 8765`, y después `http://localhost:8765`. Si tu máquina no tiene Python, `bun x serve -l 8765` sirve la misma carpeta en la misma dirección. El paso está en [05-crea-el-proyecto.md](../workshop/05-crea-el-proyecto.md).

### Doctor enseña `arch · no layer rules`

**Síntoma.** Bajo `Attention` aparece `▲ arch · no layer rules — run /ai-refresh-project to propose them`, aunque el resto esté en verde.

**Causa.** Tu repositorio tiene código y nadie ha escrito qué parte puede usar a cuál.

**Arreglo.** Ninguno urgente: es un `WARN` y no bloquea nada. Cuando quieras esas reglas, `/ai-refresh-project` las propone; es el paso 4 de [04-abre-tu-ade.md](../workshop/04-abre-tu-ade.md).

## Windows y PowerShell

### El bloque de macOS no funciona en PowerShell

**Síntoma.** Pegar `curl -fsSL https://bun.sh/install | bash` o una línea con `&&` en PowerShell da un error de análisis.

**Causa.** En PowerShell, `curl` es un alias de `Invoke-WebRequest`, no la herramienta de macOS, y la versión 5.1 no entiende `&&`.

**Arreglo.** Usa el bloque de Windows de [01-instalar-ai-eng.md](../workshop/01-instalar-ai-eng.md), que arranca con `powershell -c "irm bun.sh/install.ps1|iex"`. Donde el bloque de macOS usa `&&`, escribe `;`, o sube a PowerShell 7.

### Las comillas de `powershell -c` se comen el comando

**Síntoma.** Al pegar `powershell -c "irm bun.sh/install.ps1|iex"` sin las comillas, PowerShell ejecuta solo `irm bun.sh/install.ps1` y trata el resto como otra cosa.

**Causa.** La barra `|` es un operador de PowerShell. Las comillas dobles dicen que todo eso es un argumento de `-c`; sin ellas, la barra parte el comando en dos.

**Arreglo.** Mantén las comillas dobles tal cual y pega la línea entera. Si tu terminal las convierte en comillas tipográficas, escríbela a mano.

### Una ruta con espacios deja de ser una ruta

**Síntoma.** `cd C:\Users\Tu Nombre\proyecto` falla porque PowerShell corta la ruta en el espacio.

**Causa.** El espacio separa argumentos, y una ruta con espacios tiene que llegar como un solo argumento.

**Arreglo.** Pon la ruta entre comillas: `cd "C:\Users\Tu Nombre\proyecto"`.
