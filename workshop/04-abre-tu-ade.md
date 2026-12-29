# Abre tu ADE

Tu repositorio ya está gobernado y `ai-eng doctor` cierra en `0 FAIL`. Las reglas viven dentro de esa carpeta, así que el agente que las lee tiene que abrir esa misma carpeta y no otra.

ADE es el sitio donde vive tu agente: el programa con el que ya programas cada día. Qué es un agente, y en qué se diferencia de un subagente, está en [agentes.md](../referencia/conceptos/agentes.md).

## Paso 1: abrir el agente en la carpeta gobernada

Abre tu agente en la carpeta donde ejecutaste `ai-eng init`. Vale cualquiera de los que `init` te dejó marcar: Claude Code, Oh My Pi, OpenCode, Cursor, Codex CLI, GitHub Copilot y Pi. En todos, `ai-eng` puede parar una llamada antes de que se ejecute; en Codex CLI está conectado, pero sus autores aún no lo han probado en vivo. Zed y Antigravity CLI no aparecen en esa lista, porque ahí `ai-eng` no puede parar nada. Los ejemplos de este taller usan Claude Code.

Resultado esperado: el agente abre el repositorio y `git status` responde sin error.

Si el agente pregunta si confías en esa carpeta, contesta que sí. Es el paso 5 de [02-gobernar-tu-repo.md](./02-gobernar-tu-repo.md).

## Paso 2: comprobar que el agente pregunta antes de actuar

Pídele al agente algo que no rompe nada:

```text
Ejecuta git status y dime qué ves
```

`ai-eng` guarda un recibo de cada llamada que revisa. Mira el último en la terminal:

```bash
cat "$(ls -t .ai-engineering/receipts/*PreToolUse*.json | head -1)"
```

En PowerShell: `Get-ChildItem .ai-engineering\receipts\*PreToolUse*.json | Sort-Object LastWriteTime | Select-Object -Last 1 | Get-Content`.

Resultado esperado: una línea de JSON con la hora de ahora (en UTC), `"tool":"Bash"` y `"surface"` con el nombre de tu agente, por ejemplo `claude-code`. Cómo se lee entera está en [harness.md](../referencia/conceptos/harness.md).

Si el último recibo es de `doctor` (su `session_id` empieza por `doctor-`), tu agente no está llamando a `ai-eng`. El arreglo está en [problemas.md](../referencia/problemas.md#los-hooks-no-se-ejecutan-en-tu-agente).

## Paso 3: comprobar que las skills están disponibles

`ai-eng init` instaló 21 skills en tu máquina. Compruébalo:

```bash
ls ~/.ai-engineering/skills
```

Resultado esperado: 21 carpetas con nombres `ai-*`. En el agente se invocan con la barra delante, como `/ai-verify`. Las tres que practica el taller están en el [camino corto](../referencia/skills/camino-corto.md) y todas las demás en el [mapa](../referencia/skills/mapa.md).

Si ves más de 21, tienes restos de una versión anterior: [cómo quitarlos](../referencia/problemas.md#aparecen-más-de-21-skills).

## Paso 4: adaptar las reglas a tu código con `/ai-refresh-project`

Si estás en el repositorio de práctica, salta este paso: todavía no hay código que leer, y lo harás al final del [paso 05](./05-crea-el-proyecto.md).

`ai-eng init` escribe un `AGENTS.md` genérico. Esta skill lee tu repositorio y propone adaptarlo: los comandos reales, las rutas, la documentación que se quedó vieja y las reglas de arquitectura. Solo corre cuando la llamas tú.

```text
/ai-refresh-project
```

Resultado esperado: el agente avanza por fases, enseña cada cambio y espera tu sí antes de escribir. Los ajustes de `.ai-engineering/` no los toca: si propone alguno, lo deja en `.ai-engineering/config-proposal.html` para que lo apliques tú.

Guarda en un commit lo que aprobaste, y solo eso. Mira primero qué cambió:

```bash
git status --short
```

Si solo cambió `AGENTS.md`, sigue con estas dos líneas. Si aprobaste más archivos, añade también sus nombres a la primera:

```bash
git add AGENTS.md
git commit -m "docs: adaptar AGENTS.md al proyecto"
```

## Siguiente paso

Con el agente abierto y las reglas encendidas, queda construir: [05-crea-el-proyecto.md](./05-crea-el-proyecto.md).
