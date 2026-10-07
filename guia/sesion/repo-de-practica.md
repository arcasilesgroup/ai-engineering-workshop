# Repositorio de práctica

Si llegas al taller sin un proyecto propio, este es tu repositorio. Es desechable: lo creas, lo gobiernas, lo rompes y lo borras sin dejar rastro. No depende de nada externo y no usa ninguna ruta de tu máquina.

## Paso 1: crearlo

Dos comandos, en la carpeta donde guardes tus cosas:

```bash
mkdir taller-practica
cd taller-practica && git init
```

Resultado esperado: el segundo comando imprime una línea del tipo `Initialized empty Git repository in .../taller-practica/.git/`.

## Paso 2: gobernarlo

Aquí puedes hacerlo sin preguntas, porque es un repositorio de práctica:

```bash
ai-eng init --yes
```

Resultado esperado: aparece `Governance installed` con el commit `chore(ai-eng): install governance 2.6.0`, que es el botón de deshacer de este repositorio. `--yes` gobierna siempre Claude Code; si usas otra superficie, nómbrala con `--surface`, y el detalle está en [02-gobernar-tu-repo.md](../02-gobernar-tu-repo.md).

Si el commit no se crea porque no tienes identidad de git configurada, sigue el paso del commit manual de [02-gobernar-tu-repo.md](../02-gobernar-tu-repo.md).

## Paso 3: comprobarlo

```bash
ai-eng doctor
```

Resultado esperado: el informe cierra en `0 FAIL`. Verás un `WARN` de arranque porque este repositorio no tiene código todavía: es el comportamiento normal y está explicado en [03-doctor-en-verde.md](../03-doctor-en-verde.md).

## Para qué sirve

- Recorrer el [camino corto](../skills/camino-corto.md) sin tocar tu repositorio de verdad.
- Probar una llamada que la cadena deniega, por ejemplo el `git commit -n` de [hooks.md](../conceptos/hooks.md).
- Ver qué escribe `ai-eng init` antes de ejecutarlo en tu proyecto.

## Borrarlo

Cuando termines, sal de la carpeta y bórrala entera:

```bash
cd .. && rm -rf taller-practica
```

En PowerShell el equivalente es `cd ..; Remove-Item -Recurse -Force taller-practica`.

Si algo no sale como aquí, el síntoma está en [problemas frecuentes](../problemas.md).
