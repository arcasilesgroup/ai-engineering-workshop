# Contexto

El contexto es todo lo que el modelo tiene delante en este momento: las instrucciones, la conversación y los archivos que se le han dicho que lea. Es la mesa de trabajo del modelo. Lo que no está en la mesa, no lo sabe.

El contexto no es el modelo ni el código: es lo que se le entrega para esta tarea, y nada más.

## La analogía

El resumen de una página antes de una reunión.

Nadie se lee el archivo entero de la empresa para entrar a una reunión. Se lee la página que importa: qué se decide, con qué datos y qué se espera de ti. Con eso se trabaja mejor que con el archivo completo, porque la atención no se reparte entre cosas que no vienen al caso.

El resumen caduca: la reunión de la semana pasada no sirve para la de hoy.

## Qué se le entrega en este taller

Antes de tocar nada, quien trabaja recibe esto:

- `AGENTS.md`: las reglas del proyecto y, en la sección de configuración, los comandos reales (cómo se prueba, cómo se compila).
- `LEARNINGS.md`: la sección **Rules** y las entradas del registro que tienen relación con el trabajo.
- La rebanada de la parada: una sola parada con su meta, sus tareas y su criterio de aceptación. No el plan entero.
- Los archivos que puede tocar, y dos o tres vecinos parecidos, para que copie el estilo de la casa.
- La marca de la parada y la etapa, que es lo que le dice dónde está.

Todo eso cabe en una página o dos. Ese es el punto.

## En qué se diferencia de la memoria

El contexto es lo de ahora: vive mientras dura la tarea y se va con ella. La [memoria](./memoria.md) es lo que queda escrito en disco después. Se conectan en un solo sentido: la memoria solo sirve si vuelve a entrar en el contexto de la siguiente tarea.

## Por qué un contexto pequeño y preciso gana

1. Atención: el modelo se reparte entre todo lo que tiene delante. Cuatrocientas líneas relevantes se leen mejor que cuatro mil mezcladas.
2. Coste: se paga por lo que entra. Un contexto gordo cuesta más y no da mejores decisiones.
3. Verdad: un contexto grande arrastra cosas que ya no son ciertas. La parte que sobra es la que engaña.
4. Precisión: un trabajador que sabe qué archivo tocar y qué comando ejecutar no gasta turnos adivinando.

## Pruébalo

Mide de verdad lo que se le entrega a un trabajador antes de empezar.

```bash
wc -l AGENTS.md LEARNINGS.md DECISIONS.md
```

Resultado esperado: tres recuentos y un total. En un repositorio gobernado se parece a esto.

```text
      91 AGENTS.md
      35 LEARNINGS.md
      23 DECISIONS.md
     149 total
```

Ciento cuarenta y nueve líneas: eso es el contexto que se le da a quien empieza, antes de la rebanada de su parada. Los números cambian cuando el proyecto crece, y esa es justo la señal a vigilar: un `AGENTS.md` que se hincha es un modelo al que se le está llenando la mesa.

## Seguir

El siguiente concepto es la [memoria](./memoria.md): lo que queda cuando la sesión termina.
