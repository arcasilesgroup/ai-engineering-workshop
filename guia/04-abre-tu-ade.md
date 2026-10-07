# Abre tu ADE

Tu repositorio ya está gobernado y `ai-eng doctor` cierra en `0 FAIL`. Las reglas viven dentro de esa carpeta, así que el agente que las lee tiene que abrir esa misma carpeta y no otra.

ADE es el sitio donde vive tu agente: el programa con el que ya programas cada día. Qué es un agente, y en qué se diferencia de un subagente, está en [agentes.md](../referencia/conceptos/agentes.md).

## Paso 1: abrir el agente en la carpeta gobernada

Abre tu agente en la carpeta donde ejecutaste `ai-eng init`. Vale cualquiera de las ocho superficies que `ai-eng` gobierna, pero no todas guardan igual: Claude Code, Oh My Pi, OpenCode, Cursor y Pi deciden antes de cada llamada; Codex CLI y Copilot CLI deciden con menos garantías; y Zed solo recibe las skills, porque `ai-eng` no intercepta nada ahí. Las capturas de esta guía están hechas en Claude Code, que es la ruta del taller. Cuáles gobiernas se elige al instalar, en [02-gobernar-tu-repo.md](./02-gobernar-tu-repo.md).

Resultado esperado: el agente abre el repositorio y `git status` responde sin error.

Si el agente pregunta si confías en esa carpeta, contesta que sí. Ese paso es el 4 de [02-gobernar-tu-repo.md](./02-gobernar-tu-repo.md) y no se repite aquí.

## Paso 2: adaptar las reglas al árbol con `/ai-config-to-project`

`ai-eng init` escribe reglas genéricas. Esta skill lee tu árbol y propone adaptar a él el `AGENTS.md`, las reglas de arquitectura, la configuración y los ajustes. Es la puerta manual: la invocas tú, después de `init`, y cada pasada parte de lo que ya está en disco.

```text
/ai-config-to-project
```

Resultado esperado: escribe `.ai-engineering/config-proposal.html` con cada cambio en palabras que puedes rechazar, y se detiene. Cuando respondes `approve`, `ok` o `go`, ejecuta `ai-eng adapt apply`, que revisa la página y hace el commit con `Approved-by:`. Hasta ese sí, las reglas no cambian.

## Paso 3: comprobar que las skills del camino corto están disponibles

`ai-eng init` instaló el canon de las 30 skills en tu máquina. Compruébalo:

```bash
ls ~/.ai-engineering/skills
```

Resultado esperado: 30 carpetas con nombres `ai-*`. Entre ellas están las cinco que practica el taller. En el agente se invocan con la barra delante, `/ai-brainstorm`, y los nombres, el orden y el resultado de cada una están en el [camino corto](../referencia/skills/camino-corto.md).

## Sigue por aquí

Con el agente abierto y las reglas adaptadas a tu árbol, el paso que queda es construir: [05-crea-el-proyecto.md](./05-crea-el-proyecto.md).
