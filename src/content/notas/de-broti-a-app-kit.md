---
titulo: Cómo aprendí a confiar en los agentes para llevar cambios a producción
resumen: En broti reviso el diseño y dejo que los agentes implementen, prueben y publiquen. Qué instrucciones les doy y cómo compruebo que hicieron lo que pedí.
fecha: 2027-01-01
tags: [ia, ingeniería, producto]
planta:
  imagen: /plates/juglans.jpg
  nombre: Juglans regia
  fuente: Köhler, 1887
  porQue: El nogal. De una nuez te podés llevar la semilla entera a otro lado. Con App Kit quería hacer algo parecido con la forma de trabajar.
---

Estoy desarrollando [broti](/proyectos/broti), una agenda a la que le hablo. Le digo «el viernes vence el alquiler» y ese día me aparece entre las cosas que tengo que hacer.

El 31 de diciembre estaba rediseñando varias pantallas de la app con agentes de IA. Miré las propuestas, elegí la que más me gustaba y le escribí al agente que coordinaba el trabajo.

> yo me voy a festejar año nuevo, quiero todo en prod

Todavía faltaba programar, probar y publicar. ¿Cómo me fui tranquilo con una instrucción tan corta?

**La mayoría de las instrucciones ya se las había dado antes.**

## Qué decido yo

En Plata, la sección de broti donde llevo las cuentas del mes, tenía que recorrer una lista interminable de pagos. Yo casi siempre entraba por dos cosas. ¿Cuánto me falta pagar? ¿Qué vence primero?

Para cambios así les pido a los agentes que me armen varias opciones en un HTML que pueda abrir y tocar. Elegí una que dejaba esas dos respuestas a la vista. Para buscar algo que ya pagué tenía que tocar «Ver el mes». Ese toque extra me pareció un buen intercambio.

Ahí termina buena parte de mi intervención. El diseño elegido queda en el proyecto junto con las reglas que fui escribiendo a medida que construía broti.

## Qué pasa después del OK

En Orca trabajo con varios agentes. Uno coordina, reparte las tareas y comprueba que lo que se publica coincida con lo que elegí. Para eso tiene instrucciones de probar los recorridos en Chrome, comparar capturas y medir cuánto tarda la app en responder.

Esa noche, por ejemplo, abrió «Ver el mes», entró a los pagos hechos y volvió atrás. La dirección del navegador era la correcta. Pero en la pantalla seguían abiertas las tres pestañas de pagos.

El primer arreglo tampoco funcionó. El agente repitió el recorrido hasta comprobar que al volver aparecía el resumen de Plata. Después verificó que la versión que pasó los controles en GitHub fuera la misma que llegó a [heybroti.com](https://heybroti.com/).

También me dejó dicho qué faltaba probar en un iPhone real, como grabar un audio y recibir avisos con la pantalla bloqueada.

## Lo que me llevo al próximo proyecto

Junté esa forma de trabajar en [App Kit](https://github.com/9gustin/app-kit), un template público. El plan guarda lo que decidimos, las *skills* explican cómo repetir una tarea, los agentes se reparten el trabajo y los tests comprueban que lo que ya funcionaba siga andando.

Cada vez que usando broti encuentro algo que se rompió, además de pedir que lo arreglen, me hago una pregunta. **¿Qué instrucción o qué prueba faltó para que tuviera que descubrirlo yo?**
