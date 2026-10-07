# Doctor en verde

`ai-eng doctor` es la línea de meta de este taller: comprueba que el gobierno está instalado y que la cadena responde de verdad. Se ejecuta dentro de tu repositorio.

## Paso 1: ejecutar el comando

```bash
ai-eng doctor
```

Resultado esperado: sale un informe por capítulos y termina con una línea de recuento y la frase `Chain verified`. El comando devuelve el estado 0 cuando no hay ningún FAIL.

## Paso 2: leer la línea de recuento

La última línea antes del cierre es la que importa. Se parece a esta:

```text
16 checks: 15 OK · 1 WARN · 0 FAIL
```

Se lee así:

- `OK`: la comprobación pasó. Nada que hacer.
- `WARN`: algo pide atención, pero no es fatal. Lo decides tú, leyendo el detalle que aparece arriba con el símbolo `▲`.
- `FAIL`: algo está roto. La línea de cierre lo dice en voz alta y el comando deja de devolver 0.

El objetivo es `0 FAIL`. Los WARN no bloquean: son avisos con detalle para que decidas.

## Paso 3: reconocer el aviso de arranque

Cuando el repositorio todavía no tiene código, aparece este aviso bajo el capítulo `Attention`:

```text
▲ arch · bootstrap mode
```

El detalle de esa misma línea dice `src/ empty`. No es un problema: un repositorio de documentación no tiene carpeta `src/`, así que las reglas de arquitectura se quedan esperando en vez de fallar sobre un árbol vacío. Este repositorio del taller vive así, con un WARN y cero FAIL. El aviso se va solo cuando aparece `src/`.

## Paso 4: mirar la prueba de la cadena

Busca la línea que empieza por `chain test`:

```text
✓ chain test · adversarial payload (git commit -n) → DENY
```

`doctor` lanza una llamada real y peligrosa, un `git commit -n` que se salta los hooks, y espera que la cadena conteste `DENY`. La línea termina con el tiempo que tardó la respuesta. Si no aparece, los hooks no están corriendo: vuelve al paso de confiar el workspace en [02-gobernar-tu-repo.md](./02-gobernar-tu-repo.md), confíalo y repite `ai-eng doctor`.

## Paso 5: repetirlo cuando cambies algo

Vuelve a ejecutar `ai-eng doctor` después de cambiar las superficies, después de `ai-eng update` y cuando algo se comporte raro. Es la prueba local de que la cadena responde. La integración continua no lo repite: en cada push y pull request se instala el gobernador y el canon, se ejecutan las comprobaciones que tu proyecto declare (`typecheck`, `lint`, `test`, `arch`) y corre un trabajo de seguridad con gitleaks, semgrep y trivy.
