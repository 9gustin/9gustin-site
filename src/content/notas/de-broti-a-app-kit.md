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

En Orca trabajo con varios agentes. Uno coordina la entrega. Divide el cambio en tareas y le pasa a quien va a programar cada una el diseño, los archivos que puede tocar y cómo comprobar que terminó.

Ahí hay un paso que me parece clave. **¿Cómo convertís «me gusta más esta pantalla» en algo que se pueda probar?**

En Plata, por ejemplo, de la opción que elegí salían tres condiciones.

- Al entrar tengo que ver cuánto me falta pagar sin recorrer toda la lista.
- Desde «Ver el mes» tengo que poder encontrar un pago que ya hice.
- Si vuelvo atrás, tengo que ver otra vez el resumen.

La tercera parece una pavada. Fue la que falló.

## Cómo se valida una entrega

Hay controles que corren siempre y otros que dependen de lo que cambiamos. Así los usamos en broti.

### 1. Probar cada cambio por separado

El agente que programa corre primero las pruebas de lo que tocó. Si cambia cómo se calcula el total pendiente, por ejemplo, me interesa que un pago deje de sumar cuando lo tildo y vuelva a sumar si lo deshago.

Cuando hay plata o datos compartidos, pido otra mirada. En una revisión de Casa, la sección que uso para dividir gastos, apareció un caso que se nos había escapado. Si convivía con una Marta y tenía agendada a otra Marta, broti podía ofrecerme el alias de la persona equivocada para hacer una transferencia. El nombre coincidía. La cuenta, vaya uno a saber.

### 2. Juntar todo y usar la app en Chrome

Una vez integrados los cambios, se revisan los tipos, las reglas de arquitectura y la suite completa de tests. Después se compila la app como para producción y el agente la abre en Chrome con datos de prueba.

Ahí apareció el problema de Plata. El agente entró a «Ver el mes», tocó la pestaña de pagos hechos y volvió atrás. La dirección del navegador era la correcta. El historial también. Pero seguían abiertas las tres pestañas del detalle.

**Si la prueba terminaba en chequear la URL, ese cambio salía roto.**

El primer arreglo tampoco funcionó. Se repitió el recorrido y Chrome seguía encontrando las tres pestañas. Recién después del segundo cambio desaparecieron y volvió a quedar a la vista el resumen.

También se probó qué pasaba si mandabas un mensaje desde Casa y el servidor fallaba. El agente provocó el error y comprobó dos cosas. Que saliera una sola solicitud y que el mensaje quedara ahí para reintentarlo.

### 3. Mirar lo que cambió

En broti tenemos capturas de referencia de las pantallas. Un script carga siempre los mismos datos, saca las fotos en modo claro y oscuro y marca las diferencias con la versión anterior.

En un rediseño obviamente cambia casi todo. Ahí entra el criterio de quien revisa. Hay que mirar las capturas nuevas al lado del diseño elegido. Así apareció que, si todavía no habías cargado ninguna actividad, Ejercicio te hacía dos veces la misma pregunta. Todos los botones andaban perfecto.

### 4. Medir si se siente más lenta

En el inicio me importan dos momentos. Cuándo puedo empezar a escribirle a broti y cuándo aparece lo que tengo que hacer hoy.

Para medirlos simulamos un celular con la CPU cuatro veces más lenta y conexión 4G. Antes del rediseño podía escribir a los 499 milisegundos. Después, a los 522. En cambio, lo que tenía que hacer ese día apareció antes. Pasó de 614 a 581 milisegundos.

También medimos cuánto JavaScript descarga cada pantalla y cuántas consultas hace a la base. Si un número se dispara, el agente tiene que investigar qué cambió. Con esos 23 milisegundos de diferencia al escribir, seguimos adelante.

### 5. Comprobar qué llegó a producción

GitHub Actions vuelve a correr los controles de código y los tests. El agente que coordina compara el identificador del commit que pasó esas pruebas con el que Vercel está sirviendo en [heybroti.com](https://heybroti.com/). Después abre el sitio y comprueba que responda.

El informe de esa noche también decía que dos pruebas de transcripción se habían salteado porque faltaba una clave. Y que quedaba probar en un iPhone real el teclado, la grabación de audio y los avisos con la pantalla bloqueada.

Esa parte del informe es la que me permite saber **dónde todavía tengo que meter mano yo**.

## Lo que me llevo al próximo proyecto

Junté esta forma de trabajar en [App Kit](https://github.com/9gustin/app-kit), un template público.

El [plan](https://github.com/9gustin/app-kit/blob/main/docs/plan/FEATURE.md) guarda qué decidimos y cómo probarlo. Las [reglas](https://github.com/9gustin/app-kit/blob/main/AGENTS.md) y las [skills](https://github.com/9gustin/app-kit/tree/main/.agents/skills) explican cómo repetir el proceso. Los agentes se reparten el diseño, la implementación y la revisión. Y los [scripts](https://github.com/9gustin/app-kit/blob/main/scripts/browser.mjs) ejecutan los controles que se pueden automatizar.

Si querés verlo andando, el ejemplo es un cuaderno. Con `pnpm verify` se compila la app, se abre en Chrome, se guarda una idea y se recarga la página para ver si sigue ahí. Hasta se fuerza un error de almacenamiento para comprobar que no pierdas lo que estabas escribiendo.

Cuando cambies el cuaderno por tu producto, cambiá también lo que prueba el navegador. A mí me sirve empezar por una pregunta que me hago cada vez que encuentro algo roto en broti.

**¿Qué instrucción o qué prueba faltó para que tuviera que descubrirlo yo?**
