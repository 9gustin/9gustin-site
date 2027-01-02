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

Estoy desarrollando [broti](/proyectos/broti), una agenda personal a la que le hablo. Le puedo decir «el viernes vence el alquiler» y después, cuando abro la app, lo veo entre las cosas que tengo que hacer ese día.

También puedo entrar a **Plata**, la sección de broti donde llevo las cuentas del mes. Ahí veo cuánto me falta pagar, qué vence primero y qué pagos ya hice.

El 31 de diciembre estaba rediseñando esa pantalla junto con el resto de las secciones de la app. Revisé las propuestas que me habían armado los agentes de IA, elegí la que me cerraba y le escribí al que coordinaba el trabajo.

> yo me voy a festejar año nuevo, quiero todo en prod

A esa altura todavía faltaba terminar de programar, probar los cambios y publicar la nueva versión de broti.

¿Cómo hago para irme tranquilo con una instrucción tan corta? **La mayoría de las instrucciones ya se las había dado antes.** Las fui dejando por escrito en el proyecto cada vez que tuve que explicar cómo quería que se hiciera algo o que corregir algo que había salido mal.

En [la nota anterior](/notas/vibecodear-sin-armar-basura) conté cómo paso de una idea a un diseño. Esta vez quiero contar qué pasa después de que digo «sí, es eso».

## Qué significa para mí que esté terminado

En el inicio de broti veo lo más importante del día y abajo tengo una barra desde donde puedo escribirle, mandarle un audio o cambiar de sección. Me gustaba cómo había quedado. Pero entraba a Plata y me encontraba con una lista interminable de pagos.

Mi pedido fue que todas las secciones se sintieran como el inicio. Al ver la primera propuesta me di cuenta de que había algo que yo daba por sentado. Quería conservar esa misma barra incluso si entraba a una pantalla más adentro.

Para eso pido que antes de programar un cambio grande me armen varias opciones en un HTML que pueda abrir y tocar. En la que elegí, Plata me muestra cuánto me falta pagar y el próximo vencimiento. Si quiero buscar algo que ya pagué, toco «Ver el mes». Me pareció que valía la pena ese toque extra para tener lo más frecuente a mano.

Una vez elegido el diseño, el agente que coordina lo baja a un plan. Por ejemplo, de ese pedido salen tres cosas que se pueden comprobar en el navegador.

- Si entro a Plata, veo el total pendiente sin recorrer la lista entera.
- Si abro «Ver el mes», busco un pago y vuelvo atrás, veo otra vez el resumen.
- Si empiezo a escribirle a broti y cambio de sección, lo que escribí sigue ahí.

Yo no tuve que redactar cada caso de prueba. Mi parte fue explicar qué quería poder hacer y revisar el recorrido. El segundo punto terminó siendo bastante más interesante de lo que parecía.

## Cómo se reparte el trabajo

Cuando empecé a usar Orca con varios agentes a la vez, me di cuenta de cuánto del proceso seguía estando en mi cabeza. Si a uno le explicaba cómo quería que funcionara Plata y a otro le pedía que rediseñara Casa, la sección de compras y gastos compartidos, ¿cómo se enteraba el segundo de que quería el mismo pie de pantalla en las dos?

Lo que vale para toda la app queda escrito en las reglas del proyecto. Lo que decidí para una pantalla queda en el diseño y en el plan de esa tarea. Un agente coordina la entrega y le pasa a cada uno el contexto que necesita, desde qué commit arrancar, qué archivos puede tocar y cómo comprobar que terminó.

Cada agente que escribe trabaja en una copia separada del repo, con su rama. En Git eso se llama *worktree*. Puedo tener a alguien trabajando en Casa mientras se revisa Plata sin que se pisen los archivos.

Aprendí a ponerle un límite a eso. En una entrega anterior llegué a tener cuatro agentes trabajando al mismo tiempo. Agoté el cupo de uso y tuve que repetir mediciones de rendimiento porque la máquina estaba ocupada midiendo y compilando varias cosas a la vez.

Ahora prefiero tareas chicas, un coordinador y alguien construyendo. Si hay plata, permisos o riesgo de perder datos, vale la pena otra mirada. Las pruebas pesadas se hacen sobre el cambio integrado. Solo quien coordina publica.

## Una prueba que parecía pasar

Durante la revisión, el agente abrió Plata en Chrome, entró a «Ver el mes», tocó la pestaña de pagos hechos y volvió para atrás. La URL era la correcta. El historial también. Pero las tres pestañas del detalle seguían en pantalla.

Si la prueba terminaba en chequear la URL, ese cambio salía roto.

El diseño decía que al volver tenía que aparecer otra vez el resumen de Plata. El navegador había retrocedido, pero el estado que mantenía abierto el detalle seguía ahí.

El primer arreglo tampoco funcionó. Se repitió el recorrido y Chrome seguía encontrando tres pestañas. Después de estabilizar la función que cerraba el detalle, se volvió a probar. Esta vez el resumen quedó a la vista y el contador dio cero.

Otra prueba arrancó en Casa. Se escribió un mensaje y se simuló un error del servidor. Había dos cosas para mirar. Que saliera una sola solicitud y que el texto quedara ahí para reintentarlo. Las dos pasaron.

Son las preguntas que haría yo si tuviera el celu en la mano. **¿Volví a donde esperaba? ¿Se perdió lo que escribí? ¿Lo mandé dos veces?** Cuando puedo convertir una de esas preguntas en una prueba repetible, hay una cosa menos que tengo que acordarme de revisar la próxima vez.

## Qué me da confianza para publicar

Hay controles que corren siempre y otros que dependen de lo que cambió.

- **El código.** Se revisan tipos, reglas de arquitectura y casos de negocio. Para datos privados me interesa especialmente qué pasa cuando una segunda cuenta intenta acceder a lo de la primera.
- **Lo que se ve.** Se sacan capturas con los mismos datos en claro y oscuro. Al mirarlas apareció, por ejemplo, que Ejercicio hacía dos veces la misma pregunta cuando todavía no habías cargado nada.
- **Lo que tarda.** En el celular simulado, antes del rediseño podías escribir a los 499 ms. Después, a los 522. El contenido de hoy, en cambio, pasó de 614 a 581 ms. Con esos números seguimos. Si cada diferencia de unos milisegundos frena la entrega, termino trabajando para el medidor.
- **Lo que llegó.** El agente comprueba que GitHub haya validado el mismo commit que Vercel está sirviendo en el dominio y que el sitio responda. Así llegó la 0.0.192 a [heybroti.com](https://heybroti.com/).

El informe también me tiene que decir qué quedó sin probar. En esa entrega faltaba comprobar en un iPhone real el teclado, la grabación y los avisos con la pantalla bloqueada. Y dos pruebas de transcripción se habían salteado porque faltaba una clave. Eso me sirve bastante más que recibir un «todo verde».

## Qué me llevé a App Kit

Para el próximo proyecto quiero conservar casi todas esas decisiones. Hasta la de cuántos agentes poner a trabajar juntos.

Separé lo reutilizable y lo subí a [App Kit](https://github.com/9gustin/app-kit). Es un template público. Si querés ver dónde termina escrita una instrucción como «antes de programar, mostrame cómo va a quedar», hay varias piezas que trabajan juntas.

### El contexto cuenta qué estamos haciendo

[El roadmap](https://github.com/9gustin/app-kit/blob/main/docs/ROADMAP.md) dice para quién es el producto, qué intenta resolver y qué dejamos afuera. [El tablero](https://github.com/9gustin/app-kit/blob/main/docs/plan/BOARD.md) dice dónde quedó el trabajo. [La ficha de una feature](https://github.com/9gustin/app-kit/blob/main/docs/plan/FEATURE.md) baja eso a un cambio que se pueda verificar.

Si mañana se corta la sesión, el agente que retoma puede contrastar esos archivos con las ramas y lo que está publicado. En broti me pasó varias veces.

### Las reglas y las skills cuentan cómo trabajamos

[AGENTS.md](https://github.com/9gustin/app-kit/blob/main/AGENTS.md) guarda los acuerdos comunes. Por ejemplo, si el cambio es grande, primero quiero ver el diseño. Si es un bug, primero quiero poder reproducirlo.

Una *skill* es una receta para una tarea que se repite. En [las cinco que dejé](https://github.com/9gustin/app-kit/tree/main/.agents/skills), `research` compara alternativas, `design` arma las propuestas y `coordinate` organiza la entrega. Separé `review-bugs` de `fix-bugs` porque a veces quiero entender qué se rompió y decidir prioridades antes de que alguien empiece a tocar código.

### Los agentes reparten responsabilidades

En los [perfiles de agentes](https://github.com/9gustin/app-kit/tree/main/.codex/agents) repartí cinco responsabilidades. El investigador trae evidencia. El diseñador arma los recorridos. El planificador convierte la opción elegida en tareas. El constructor implementa una. El revisor busca cómo hacerla fallar.

Para arreglar un botón puedo resolver todo en la misma sesión. Para revisar quién puede ver las cuentas de una casa, me sirve que alguien que no escribió el cambio intente encontrarle un problema.

### Los scripts comprueban lo que se puede repetir

La base usa Next.js, React, TypeScript y Tailwind. Trae un cuaderno mínimo que funciona sin claves. Podés guardar una idea, recargar la página y encontrarla ahí. También hay un ejemplo aparte de permisos por cuenta con Supabase.

Con [`pnpm verify`](https://github.com/9gustin/app-kit/blob/main/scripts/browser.mjs) se revisa el código, se compila la app y se abre esa compilación en Chrome. El recorrido guarda una idea, cambia de idioma y hasta fuerza un error de almacenamiento para comprobar que conservás el borrador. Se comparan capturas y se miden tiempos. GitHub Actions vuelve a correr los controles y prueba los permisos en una base aislada.

Cuando reemplaces el cuaderno por tu producto, **cambiá también lo que prueba el navegador**. En una agenda me importa que un turno termine en el día correcto. En una app de gastos, que reintentar un pago no lo registre dos veces. Esa parte la tenés que definir vos.

## Qué quiero decidir yo

Que el botón de volver funcione lo puedo comprobar con una prueba. Decidir si vale la pena esconder parte del mes detrás de ese botón requiere usar broti y ver si así me resulta más cómodo pagar mis cuentas.

Ahí es donde quiero poner mi tiempo. Y si mañana encuentro algo que se rompió, además de pedir que lo arreglen, me queda una pregunta. ¿Qué instrucción o qué prueba faltó para que tuviera que descubrirlo yo?

[Usar App Kit como plantilla](https://github.com/9gustin/app-kit/generate) · [Leer la guía de configuración](https://github.com/9gustin/app-kit/blob/main/docs/START.md)
