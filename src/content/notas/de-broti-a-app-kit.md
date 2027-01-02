---
titulo: Cómo paso de un diseño a producción con IA sin estar en cada paso
resumen: Qué decido yo, qué delego en la IA y cómo verifico lo que llega a producción. El rediseño de Plata y el template que salió de ese trabajo.
fecha: 2027-01-01
tags: [ia, ingeniería, producto]
planta:
  imagen: /plates/juglans.jpg
  nombre: Juglans regia
  fuente: Köhler, 1887
  porQue: El nogal. De una nuez te podés llevar la semilla entera a otro lado. Con App Kit quería hacer algo parecido con la forma de trabajar.
---

El 31 de diciembre, después de mirar cómo iba a quedar el rediseño de [broti](/proyectos/broti), le escribí esto al agente que estaba coordinando el trabajo.

> yo me voy a festejar año nuevo, quiero todo en prod

Mientras yo estaba en otra, un agente abrió Plata en Chrome, entró a «Ver el mes», tocó la pestaña de pagos hechos y volvió para atrás. La URL era la correcta. El historial también. La pantalla seguía mostrando las tres pestañas.

Si la prueba terminaba en chequear la URL, ese cambio salía roto.

Me interesa contar cómo llegué a delegar hasta esa parte. Hace unos días escribí [cómo arrancaba una idea con Claude](/notas/vibecodear-sin-armar-basura). Desde entonces también empecé a trabajar con Codex. Y al cambiar de herramienta tuve que resolver algo bastante concreto. ¿Cómo le explico al que llega qué significa para mí que una feature esté terminada?

## Lo que hago yo todos los días

Uso broti. Es una agenda a la que le hablo. Si tengo un turno, le digo cuándo es y cuánto me sale. Después quiero abrir el celu y encontrar qué tengo que hacer hoy.

Por debajo hay una separación que me simplifica bastante el desarrollo. La IA interpreta lo que le digo. Una vez que entendió que tengo un turno el martes, guardarlo, mostrarlo en el día correcto y mandarme el aviso son tareas de la aplicación. Puedo probar esas tres cosas sin volver a preguntarle nada al modelo.

Con el tiempo fui sumando cosas. Gastos, compras, ejercicio, cuentas de la casa. Un día entré a Plata y me encontré con un listado interminable. Entré a Casa y seguía ahí un encabezado de una versión vieja. En el inicio ya habíamos resuelto cómo mostrar lo importante y dejar el resto a mano. En cada sección parecía que habíamos arrancado de cero.

Mi pedido fue bastante desprolijo. Quería que todas las secciones se parecieran al inicio, que el inicio quedara como estaba y que pudiera seguir hablándole a broti desde el mismo pie de pantalla.

La primera vez se entendió a medias. Tuve que insistir con que eso incluía también los lugares a los que llegás desde cada sección. **Esa discusión la quiero tener mirando un diseño.** Es bastante más fácil decir «cuando entré acá perdí el chat» tocando una pantalla que leyendo un plan de veinte puntos.

## Qué miro antes de dar el sí

Para cambios grandes pido varias alternativas en un HTML que pueda abrir en el navegador. Con datos de ejemplo, botones que funcionen y la posibilidad de entrar y volver. Si todas se ven lindas, intento hacer lo mismo en cada una.

En Plata, por ejemplo, quiero saber cuánto me falta pagar, abrir el próximo vencimiento y, si tengo una duda, encontrar algo que ya pagué.

La opción que elegí muestra el total pendiente y el pago más cercano. Para ver todo el mes hay que tocar una vez más. Ese toque extra me pareció un buen intercambio. Casi siempre entro por lo primero.

Esa decisión es mía. También decidir que el cambio es lo suficientemente importante como para hacerlo ahora. Una vez que me cierra el recorrido, la referencia queda guardada junto con el plan. Ahí puedo salir de la conversación un buen rato.

## Qué pasa mientras tanto

Hay una sesión que coordina. Cuando le doy el OK, divide el cambio en tareas que se puedan probar por separado. A quien implementa le pasa el diseño elegido, desde qué commit arrancar, qué archivos puede tocar y cómo comprobar que terminó.

Cada agente que escribe trabaja en una copia separada del repo, con su rama. En Git eso se llama *worktree*. Puedo tener a alguien trabajando en Casa mientras se revisa Plata sin que se pisen los archivos.

Aprendí a ponerle un límite a eso. En una entrega anterior llegué a tener cuatro agentes trabajando al mismo tiempo. Agoté el cupo de uso y tuve que repetir mediciones de rendimiento porque la máquina estaba ocupada midiendo y compilando varias cosas a la vez.

Ahora prefiero tareas chicas, un coordinador y alguien construyendo. Si hay plata, permisos o riesgo de perder datos, vale la pena otra mirada. Las pruebas pesadas se hacen sobre el cambio integrado. Solo quien coordina publica.

## Volvamos a esas tres pestañas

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

Separé lo reutilizable y lo subí a [App Kit](https://github.com/9gustin/app-kit). Es un template público que podés usar con Codex o Claude Code. Si lo abrís, hay varias carpetas que parecen hacer lo mismo. Así se reparten el trabajo.

### El contexto cuenta qué estamos haciendo

[El roadmap](https://github.com/9gustin/app-kit/blob/main/docs/ROADMAP.md) dice para quién es el producto, qué intenta resolver y qué dejamos afuera. [El tablero](https://github.com/9gustin/app-kit/blob/main/docs/plan/BOARD.md) dice dónde quedó el trabajo. [La ficha de una feature](https://github.com/9gustin/app-kit/blob/main/docs/plan/FEATURE.md) baja eso a un cambio que se pueda verificar.

Si mañana se corta la sesión, el agente que retoma puede contrastar esos archivos con las ramas y lo que está publicado. En broti me pasó varias veces.

### Las reglas y las skills cuentan cómo trabajamos

[AGENTS.md](https://github.com/9gustin/app-kit/blob/main/AGENTS.md) guarda los acuerdos comunes. Claude los lee desde CLAUDE.md. Por ejemplo, si el cambio es grande, primero quiero ver el diseño. Si es un bug, primero quiero poder reproducirlo.

Una *skill* es una receta para una tarea que se repite. En [las cinco que dejé](https://github.com/9gustin/app-kit/tree/main/.agents/skills), `research` compara alternativas, `design` arma las propuestas y `coordinate` organiza la entrega. Separé `review-bugs` de `fix-bugs` porque a veces quiero entender qué se rompió y decidir prioridades antes de que alguien empiece a tocar código.

### Los agentes reparten responsabilidades

En los perfiles de [Codex](https://github.com/9gustin/app-kit/tree/main/.codex/agents) y [Claude](https://github.com/9gustin/app-kit/tree/main/.claude/agents) repartí cinco responsabilidades. El investigador trae evidencia. El diseñador arma los recorridos. El planificador convierte la opción elegida en tareas. El constructor implementa una. El revisor busca cómo hacerla fallar.

Para arreglar un botón puedo resolver todo en la misma sesión. Para revisar quién puede ver las cuentas de una casa, me sirve que alguien que no escribió el cambio intente encontrarle un problema.

### Los scripts comprueban lo que se puede repetir

La base usa Next.js, React, TypeScript y Tailwind. Trae un cuaderno mínimo que funciona sin claves. Podés guardar una idea, recargar la página y encontrarla ahí. También hay un ejemplo aparte de permisos por cuenta con Supabase.

Con [`pnpm verify`](https://github.com/9gustin/app-kit/blob/main/scripts/browser.mjs) se revisa el código, se compila la app y se abre esa compilación en Chrome. El recorrido guarda una idea, cambia de idioma y hasta fuerza un error de almacenamiento para comprobar que conservás el borrador. Se comparan capturas y se miden tiempos. GitHub Actions vuelve a correr los controles y prueba los permisos en una base aislada.

Cuando reemplaces el cuaderno por tu producto, **cambiá también lo que prueba el navegador**. En una agenda me importa que un turno termine en el día correcto. En una app de gastos, que reintentar un pago no lo registre dos veces. Esa parte la tenés que definir vos.

## Al día siguiente

Vuelvo a abrir broti. Si para encontrar un pago tengo que pensar dónde lo habíamos puesto, ya tengo algo para la próxima iteración.

Puedo delegar que el botón funcione, que se pruebe y que llegue a producción. Para darme cuenta de que lo puse en el lugar equivocado me sigue sirviendo muchísimo usar la app.

[Usar App Kit como plantilla](https://github.com/9gustin/app-kit/generate) · [Leer la guía de configuración](https://github.com/9gustin/app-kit/blob/main/docs/START.md)
