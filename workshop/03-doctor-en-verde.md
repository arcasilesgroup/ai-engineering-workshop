# Doctor en verde

`ai-eng doctor` comprueba que el gobierno está instalado y que responde de verdad. Se ejecuta dentro de tu repositorio. Llegar a `0 FAIL` es la mitad del taller; la otra mitad es construir la app.

## Paso 1: ejecutar el comando

```bash
ai-eng doctor
```

Resultado esperado: sale un informe por capítulos y termina con una línea de recuento y la frase `Chain verified`. El comando devuelve el estado 0 cuando no hay ningún FAIL.

## Paso 2: leer la línea de recuento

La última línea antes del cierre es la que importa. Se parece a esta:

```text
17 checks: 17 OK · 0 WARN · 0 FAIL
```

Se lee así:

- `OK`: la comprobación pasó. Nada que hacer.
- `WARN`: algo pide atención, pero no es fatal. Lo decides tú, leyendo el detalle que aparece arriba con el símbolo `▲`.
- `FAIL`: algo está roto. La línea de cierre te manda a arreglarlo y el comando deja de devolver 0.

El objetivo es `0 FAIL`. El número total de comprobaciones puede cambiar entre versiones.

## Paso 3: reconocer los dos avisos más comunes

Los avisos salen bajo el capítulo `Attention`. Estos dos son los que más verás:

```text
▲ git floor · marker hooks in .git/hooks/ · gitleaks MISSING (HARD FAIL)
```

Falta gitleaks. `doctor` lo cuenta como `WARN`, pero no lo dejes pasar: sin gitleaks, los hooks rechazan todos tus commits. Se arregla con el paso 4 de [01-instalar-ai-eng.md](./01-instalar-ai-eng.md).

```text
▲ arch · no layer rules — run /ai-refresh-project to propose them
```

Tu repositorio ya tiene código y nadie ha escrito qué parte puede usar a cuál. No bloquea nada. El [paso 04](./04-abre-tu-ade.md) usa la skill que propone esas reglas. En el repositorio de práctica no aparece, porque todavía no hay código.

## Paso 4: mirar la prueba de la cadena

Busca la línea que empieza por `chain test`:

```text
✓ chain test · adversarial payload (git commit -n) → DENY in 4ms
```

`doctor` le pasa a `ai-eng` una orden que se salta los hooks, `git commit -n`, y espera que conteste `DENY`. La línea termina con el tiempo que tardó la respuesta.

Esta línea prueba que `ai-eng` responde bien cuando le preguntan. No prueba que tu agente le pregunte: eso lo compruebas en el paso 2 de [04-abre-tu-ade.md](./04-abre-tu-ade.md).

## Paso 5: repetirlo cuando cambies algo

Vuelve a ejecutar `ai-eng doctor` después de cambiar los agentes gobernados, después de `ai-eng update` y cuando algo se comporte raro.

La integración continua no lo repite. Si al ejecutar `init` elegiste GitHub Actions o Azure Pipelines, tienes un archivo `ai-eng-check.yml` que hace otra cosa: en cada push instala `ai-eng`, ejecuta las comprobaciones que tu proyecto declare en su `package.json` (`typecheck`, `lint`, `test` y `arch`) y busca secretos y fallos de seguridad.

## Siguiente paso

Con `0 FAIL`, abre tu agente sobre la carpeta: [04-abre-tu-ade.md](./04-abre-tu-ade.md).
