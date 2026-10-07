# Escaparate de 45 minutos

La versión corta del taller. Nadie de la sala instala nada: la instalación de ai-eng 2.6.0 corre en tu máquina, sobre un repositorio desechable, y desde 0:18 se muestra un repositorio ya gobernado. Se enseña el camino que cualquiera puede repetir después, solo, con el material público.

La única idea que la sala se lleva: **tu agente puede trabajar bajo reglas que se comprueban antes de cada llamada, y eso se monta sobre el repositorio que ya tienes**. Si alguien sale creyendo eso, el escaparate hizo su trabajo.

El guion entero vive en el repositorio que se enlaza al final. Lo que se muestra es el mismo camino del [taller de 4 horas](./workshop-4h.md), sin los tiempos largos.

## El guion

| Minuto | Qué se enseña | Qué ve la sala |
| --- | --- | --- |
| 0:00 | Qué van a ver y qué se llevan | Las tres piezas de la idea: el harness, los hooks y el suelo de git |
| 0:03 | El problema en una llamada | Una llamada real que la cadena deniega antes de ejecutarse, con la salida a la vista |
| 0:08 | Instalar y gobernar en directo | La instalación de ai-eng 2.6.0 y un `ai-eng init --yes` escribiendo el contrato en un repositorio desechable, creado al momento en tu máquina; la sala no instala nada |
| 0:18 | Doctor en verde | El informe con `0 FAIL` y la línea `chain test` que contesta `DENY` a un `git commit -n` |
| 0:23 | Del harness al trabajo real | Una idea que se fija con `/ai-brainstorm` y el plan de checkpoints que para `/ai-orchestrator` antes de construir |
| 0:33 | Cómo seguirlo solo | El repositorio público y el [repositorio de práctica](./repo-de-practica.md) para quien llegue sin el suyo |
| 0:40 | Preguntas | Las que salgan, con el repositorio abierto en pantalla |

## Qué se demuestra y qué se cuenta

Se demuestra una cosa: que la cadena dice `DENY` antes de que la llamada corra. La salida se enseña tal cual, sin editarla, porque la prueba es la salida y no la promesa.

Se cuenta el resto: los siete pasos del [camino corto](../skills/camino-corto.md) que se practican en el taller largo, y los conceptos que hay detrás, explicados en la [guía de conceptos](../conceptos/harness.md). En 45 minutos no se practican; se ven en pantalla y se repiten después.

## Antes de empezar

- Un repositorio ya gobernado, con `ai-eng doctor` en verde antes de entrar a la sala, para los minutos 0:18 en adelante. Si falla en directo, el escaparate enseña lo contrario de lo que dice.
- Una carpeta vacía para el `git init` del minuto 0:08: ahí corre la instalación en tu máquina, no en la de la sala.
- La terminal con la letra grande y el agente abierto en la carpeta confiada.
- El repositorio público a mano para pegar el enlace en el chat: <https://github.com/arcasilesgroup/ai-engineering-workshop>.

## Después

Quien quiera repetirlo entra por [01-instalar-ai-eng.md](../01-instalar-ai-eng.md) y termina en [03-doctor-en-verde.md](../03-doctor-en-verde.md). El taller largo, con los ejercicios que no caben aquí, está en [workshop-4h.md](./workshop-4h.md).
