# Problemas frecuentes

Estos son los fallos que aparecen de verdad al seguir el taller: lo que se ve en pantalla, por qué pasa y qué lo arregla. Si tu caso no está aquí, la página que falla suele nombrar el archivo o el comando que hay que mirar.

## En macOS, Linux y Windows

### `ai-eng` no aparece después de instalarlo

**Síntoma.** Después de `bun add -g ai-engineering@latest`, la terminal contesta `ai-eng: command not found` en macOS y Linux, o `The term 'ai-eng' is not recognized` en PowerShell.

**Causa.** La instalación global dejó el ejecutable en una carpeta que tu `PATH` todavía no mira, `~/.bun/bin`. La terminal que tienes abierta no relee el `PATH` después de instalarlo.

**Arreglo.** Añade la carpeta al `PATH` y abre una terminal nueva:

- macOS y Linux: añade `export PATH="$HOME/.bun/bin:$PATH"` al final de `~/.zshrc` o `~/.bashrc`, y vuelve a abrir la terminal.
- Windows: cierra PowerShell y ábrelo otra vez, para que relea el `PATH` que dejó el instalador de Bun.
- Comprueba con `ai-eng --version`.

### `ai-eng` dice que no encuentra Bun

**Síntoma.** `ai-eng --version` responde `ai-eng: no bun runtime on PATH to run the source.` y debajo `install bun: https://bun.com`.

**Causa.** El paquete instala el lanzador, pero el programa corre sobre Bun. Un `npm install -g` de ai-eng no trae Bun consigo.

**Arreglo.** Instala Bun 1.4 o superior con el paso 1 de [01-instalar-ai-eng.md](../workshop/01-instalar-ai-eng.md) y abre una terminal nueva.

### Los hooks no se ejecutan en tu agente

**Síntoma.** El agente edita archivos y hace commits sin que las reglas paren nada; una llamada que debería ser `DENY` pasa.

**Causa.** La carpeta no está confiada en tu agente. Los hooks no corren en una carpeta que el cliente no tiene confiada, así que las reglas están escritas pero apagadas.

**Arreglo.** Confía el workspace, que es el paso 4 de [02-gobernar-tu-repo.md](../workshop/02-gobernar-tu-repo.md). En Codex hay que abrir `/hooks` y confiar cada hook. Después repite `ai-eng doctor` y busca la línea `chain test`.

### `doctor` falla en el suelo de git

**Síntoma.** `ai-eng doctor` marca un `FAIL` con la línea `✗ git floor · marker hooks missing from .git/hooks/ — run ai-eng init`.

**Causa.** Los hooks del suelo viven en `.git/hooks/`, y esa carpeta no se versiona, así que el clon no los hereda del repositorio. Arrancan sin suelo la máquina que nunca ejecutó `ai-eng init` (no tiene `init.templateDir`), el checkout de CI que no lo ejecuta y el repositorio cuyos hooks se borraron. Doctor busca tres marcadores (`pre-commit`, `commit-msg` y `pre-push`) y no los encuentra. Lo que sí heredan los clones es el `init.templateDir` global: cuando `ai-eng init` ha corrido en tu máquina, deja ahí los tres hooks, y todo repositorio que crees después nace ya con el suelo.

**Arreglo.** Ejecuta `ai-eng init` otra vez dentro del repositorio: es idempotente sobre un repositorio ya gobernado y vuelve a escribir el suelo. Si tienes `core.hooksPath` apuntando a otra carpeta (husky, pre-commit), git ignora `.git/hooks`: recupera ese ajuste o llama a `ai-eng git pre-commit` desde tu propio hook, como avisa `init`.

### La app pierde los favoritos al recargar

**Síntoma.** Abres la página con doble clic, marcas un disco como favorito y al recargar ya no está. En Safari la consola corta la primera escritura con un `SecurityError`.

**Causa.** Con `file://` la página no tiene origen HTTP: Safari no deja escribir en `localStorage` y los demás navegadores guardan por archivo, así que el favorito no sobrevive a la recarga.

**Arreglo.** Sirve la carpeta y abre la dirección que responde: desde la carpeta de la app, `python3 -m http.server 8765`, y después `http://localhost:8765`. Si tu máquina no tiene Python, `npx -y serve .` sirve la misma carpeta. El paso está en [05-crea-el-proyecto.md](../workshop/05-crea-el-proyecto.md).

### Doctor enseña `arch · bootstrap mode`

**Síntoma.** Bajo `Attention` aparece `▲ arch · bootstrap mode` con el detalle `src/ empty`, aunque el resto esté en verde.

**Causa.** El repositorio todavía no tiene código en `src/`, así que las reglas de arquitectura esperan en vez de juzgar un árbol vacío.

**Arreglo.** Ninguno: es un `WARN` esperado y se va solo cuando aparece `src/`. La explicación completa está en [03-doctor-en-verde.md](../workshop/03-doctor-en-verde.md).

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
