# Instalar ai-eng

Esta página deja la versión 6 de `ai-eng` instalada en tu máquina. Son tres instalaciones: primero Bun, después ai-eng encima y por último gitleaks.

`ai-eng` arranca con [Bun](https://bun.com), por eso Bun va primero. Necesitas Bun 1.4.4 o superior. Si ya lo tienes instalado, salta al paso 2.

Al final de cada paso tienes el resultado esperado: si lo que ves no coincide, el paso todavía no ha terminado.

## Paso 1: instalar Bun

### macOS y Linux

```bash
curl -fsSL https://bun.sh/install | bash
bun --version
```

Resultado esperado: el segundo comando responde con un número de versión 1.4.4 o mayor. Si el comando no aparece, cierra la terminal y ábrela otra vez, para que relea el `PATH`.

### Windows

Abre PowerShell y ejecuta:

```powershell
powershell -c "irm bun.sh/install.ps1|iex"
bun --version
```

Resultado esperado: el segundo comando responde con un número de versión 1.4.4 o mayor. Si el comando no aparece, cierra PowerShell y ábrelo otra vez, para que relea el `PATH`.

Alternativa en Windows si ya usas npm:

```powershell
npm install -g bun
bun --version
```

## Paso 2: instalar ai-eng

El comando es el mismo en macOS, Linux y Windows: descarga el paquete y deja `ai-eng` disponible para tu usuario. El `@6` pide la última versión 6 publicada, la que explica este taller.

```bash
bun add -g ai-engineering@6
```

Resultado esperado: la instalación termina sin errores. El paso 3 comprueba que el comando existe.

Si prefieres npm y ya lo tienes instalado, el comando equivalente en las tres plataformas es:

```bash
npm install -g ai-engineering@6
```

## Paso 3: comprobar la versión

```bash
ai-eng --version
```

Resultado esperado: imprime `Arcasiles AI Engineering` y un número que empieza por 6, por ejemplo `Arcasiles AI Engineering 6.0.1`.

Si el número empieza por otra cifra, repite el comando de instalación del paso 2. Si responde que `bun` no existe, vuelve al paso 1: `ai-eng` necesita Bun para arrancar.

Si `ai-eng` te avisa durante el taller de que hay una versión 7, déjala para cuando termines. `ai-eng update` instala la última publicada, y los pasos de aquí son los de la 6.

## Paso 4: instalar gitleaks

[gitleaks](https://github.com/gitleaks/gitleaks) busca contraseñas y claves en lo que vas a guardar en git. En un repositorio gobernado, `ai-eng` lo llama en cada commit y, si no lo encuentra, rechaza el commit. Necesitas la versión 8.19 o superior.

### macOS

Con [Homebrew](https://brew.sh):

```bash
brew install gitleaks
gitleaks version
```

### Linux

El `gitleaks` que instala `apt` en Ubuntu 24.04 y Debian 13 es el 8.16, demasiado antiguo para `ai-eng`. Descarga el programa de su página de versiones:

```bash
version=8.30.1
arch=$(uname -m | sed 's/x86_64/x64/; s/aarch64/arm64/')
mkdir -p ~/.local/bin
curl -sSfL "https://github.com/gitleaks/gitleaks/releases/download/v${version}/gitleaks_${version}_linux_${arch}.tar.gz" | tar -xz -C ~/.local/bin gitleaks
gitleaks version
```

### Windows

```powershell
winget install --id Gitleaks.Gitleaks -e
```

Abre PowerShell otra vez y ejecuta `gitleaks version`. Si tu empresa bloquea `winget`, la [guía de instalación de ai-eng](https://github.com/arcasilesgroup/ai-engineering/blob/main/docs/install.md#without-administrator-rights) explica cómo hacerlo sin permisos de administrador.

Resultado esperado en las tres plataformas: `gitleaks version` responde con un número 8.19 o mayor. Si el comando no aparece en Linux, añade `export PATH="$HOME/.local/bin:$PATH"` al final de `~/.bashrc` o `~/.zshrc` y abre una terminal nueva.

## Siguiente paso

Con `ai-eng` instalado, el siguiente paso es gobernar tu propio repositorio: [02-gobernar-tu-repo.md](./02-gobernar-tu-repo.md). Si llegas sin repositorio propio, ese paso empieza creando uno de práctica en tres comandos.
