# Instalar ai-eng

Esta página deja `ai-eng` 2.6.0 instalado en tu máquina. Son dos instalaciones: primero Bun, una sola vez, y después ai-eng encima.

`ai-eng` ejecuta su código TypeScript con [Bun](https://bun.com), por eso Bun va primero. Necesitas Bun 1.4 o superior. Si ya lo tienes instalado, salta al paso 2.

Al final de cada paso tienes el resultado esperado: si lo que ves no coincide, el paso todavía no ha terminado.

## Paso 1: instalar Bun

### macOS

```bash
curl -fsSL https://bun.sh/install | bash
bun --version
```

Resultado esperado: el segundo comando responde con un número de versión, por ejemplo `1.4.2`. Vale cualquier número 1.4 o mayor.

### Linux

```bash
curl -fsSL https://bun.sh/install | bash
bun --version
```

Resultado esperado: el segundo comando responde con un número de versión 1.4 o mayor. Si el comando no aparece, cierra la terminal y ábrela otra vez, para que relea el `PATH`.

### Windows

Abre PowerShell y ejecuta:

```powershell
powershell -c "irm bun.sh/install.ps1|iex"
bun --version
```

Resultado esperado: el segundo comando responde con un número de versión 1.4 o mayor.

Alternativa en Windows si ya usas npm:

```powershell
npm install -g bun
bun --version
```

## Paso 2: instalar ai-eng

Los tres bloques hacen lo mismo: descargan el paquete y dejan el comando `ai-eng` disponible para tu usuario. Elige el de tu sistema.

### En macOS

```bash
bun add -g ai-engineering@latest
```

Resultado esperado: la instalación termina sin errores. El paso 3 comprueba que el comando existe.

### En Linux

```bash
bun add -g ai-engineering@latest
```

Resultado esperado: la instalación termina sin errores. El paso 3 comprueba que el comando existe.

### En Windows

```powershell
bun add -g ai-engineering@latest
```

Resultado esperado: la instalación termina sin errores. El paso 3 comprueba que el comando existe.

Si prefieres npm y ya lo tienes instalado, el comando equivalente en las tres plataformas es:

```bash
npm install -g ai-engineering@latest
```

## Paso 3: comprobar la versión

```bash
ai-eng --version
```

Resultado esperado: imprime exactamente `ai-eng 2.6.0`. Este taller usa esa versión.

Si imprime otra versión, repite el comando de instalación del paso 2. Si responde que `bun` no existe, vuelve al paso 1: el lanzador de `ai-eng` necesita Bun.

## Siguiente paso

Con `ai-eng` instalado, el siguiente paso es gobernar tu propio repositorio: [02-gobernar-tu-repo.md](./02-gobernar-tu-repo.md).
