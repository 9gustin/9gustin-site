---
titulo: Cómo vibecodear una idea sin armar basura
resumen: El flujo con el que armo broti junto a Claude, con las reglas, los tests, las propuestas visuales y los permisos que evitan que se convierta en un desastre.
fecha: 2026-12-27
tags: [ia, ingeniería, producto]
planta:
  imagen: /plates/coffea.jpg
  nombre: Coffea arabica
  fuente: Köhler, 1887
  porQue: El café. Hacerlo lleva dos minutos, pero si te salteás un paso se nota en la taza.
---

Pedirle una app a una IA y que ande es fácil. Lo difícil viene después: que siga andando en el cambio número cien, que las pantallas parezcan de la misma app y que vos entiendas qué hay adentro.

[broti](/proyectos/broti) es mi asistente personal, y casi todo el código lo escribe Claude. Empezó el 18 de noviembre y va por la versión 0.0.153. Este es el flujo que usamos para que no se vuelva basura.

La idea de fondo es una sola: **lo que me importa queda escrito, y lo que se puede chequear lo chequea una máquina.**

## El ciclo

1. **Idea.** Cuento lo que quiero, como me sale.
2. **Propuestas.** Claude me arma varias opciones para mirar, sin tocar el código.
3. **Iterar.** Digo qué me gusta, qué me molesta y volvemos a mirar.
4. **Plan.** Lo elegido se parte en etapas chicas.
5. **Implementar.** Una etapa por vez, con sus tests.
6. **Verificar.** Tests, performance, fotos y mirarlo andar.
7. **Publicar.** Versión, changelog y a producción.

Después lo uso, veo qué no me gustó y vuelvo al paso 1.

## Primero lo miro, después se programa

Es la parte que más me sirve. Antes de implementar algo grande le pido un **artifact**: una página donde se ven varias propuestas, una al lado de la otra. Cambiar de idea ahí sale barato. Con el código hecho, no.

La última vez quería dos cosas: que la gente descubriera todo lo que broti sabe hacer, y poder planificar el año. Pedí propuestas para las dos. Esto les fui contestando:

> La puerta siguiente me parece medio molesto.

Esa quedó afuera. Era una sugerencia que aparecía después de cada cosa que hacías. Solo sobrevivió un pedacito, en los gastos fijos.

> Siento que es mucha info, pero es la forma de conseguir que el usuario use todo, hay que darle una vuelta.

Eso era sobre mostrar siempre los temas que todavía no usaste. Pedí opciones sobre *cuándo* mostrarlos. Ahora aparece uno solo, y únicamente si tenés un día tranquilo.

> No quiero que se pierda con las funcionalidades que ya tenemos, todo tiene que estar en una misma fuente de datos.

Y esa frase definió cómo se programó lo del año: un objetivo no guarda ningún avance. Lo calcula con las rutinas y los gastos que ya anotabas.

Recién cuando la maqueta me cerró dije "implementá todo esto". Ninguna de esas tres decisiones la podía tomar la IA por mí.

## Dónde vive cada regla

Una charla se termina y lo que dijiste se pierde. Por eso las reglas están en el repo:

```text
CLAUDE.md          cómo se trabaja (lo primero que lee)
CHANGELOG.md       qué cambió, para quien usa la app
docs/
  SPEC.md          qué es el producto y qué no
  ARQUITECTURA.md  las capas y cómo sumar algo
  DISENO.md        colores, letras, la voz del gato
  PERFORMANCE.md   qué se mide y qué hace fallar
  plan/            cada tanda, con sus decisiones
perf/              el presupuesto de cada pantalla
tests/             lo que no se negocia
```

`CLAUDE.md` es corto a propósito: 12 reglas y links a lo demás. Algunas:

- **Una tarea por vez.** No se adelanta trabajo de otra.
- **Si cambia el alcance, primero se actualiza el documento** y después el código.
- **Si con las herramientas que hay no alcanza, no se programa.** Primero me trae una propuesta y lo decidimos.
- **Nunca un desvío para salir del paso:** ni copias, ni un `if` para un caso puntual.
- **Los pasos que me tocan a mí van marcados** con 👤. La IA los pide y espera, no los simula.

Lo que surge charlando, como "que nada espere al servidor", queda en la memoria de Claude o pasa a uno de esos documentos.

## Una regla que nadie verifica es un deseo

Podés escribir "respetá la arquitectura" y un día no se va a respetar. Entonces, cada vez que puedo, la regla también es un test:

- **La arquitectura.** `tests/arquitectura.test.ts` lee los imports de todo el código y falla si una capa importa para arriba o si hay un círculo.
- **El diseño.** `tests/escalas.test.ts` falla si aparece un tamaño de letra o un color que no está en la escala.
- **La accesibilidad.** `tests/contraste.test.ts` calcula que la letra se lea sobre su fondo, en cada paleta, en claro y en oscuro.
- **Las decisiones que se olvidan.** Si sumás una acción y no decidís cómo se mide su uso, falla.

El de las letras es así de simple:

```ts
const LETRAS = [11, 12, 13, 14, 15, 17, 20, 22, 28, 32, 44, 52];

it("no suma tamaños de letra sueltos", () => {
  const sueltos = archivos.flatMap(({ ruta, texto }) =>
    [...texto.matchAll(/text-\[([\d.]+)px\]/g)]
      .filter(([, px]) => ![...LETRAS, ...DIBUJOS].includes(Number(px)))
      .map(([clase]) => `${ruta}: ${clase}`),
  );
  expect(sueltos).toEqual([]);
});
```

Con la pantalla del año, Claude había puesto un número en 34 px. La escala dice 32. Dos píxeles que a ojo se me pasan, y el test los marcó solo.

## Qué se corre antes de subir

**`pnpm check`** es el lint, los tipos y los tests. Hoy son casi 1.400, y más de la mitad corre contra una base de datos de verdad, local. También corre en GitHub con cada push.

**`pnpm perf`** compara cada pantalla con su presupuesto: cuánto JavaScript baja, cuántas consultas hace y cuánto tarda el inicio en un celu simulado. Al sumar lo del año, el inicio engordó 3,6 KB, porque traía todos los textos de una pantalla que todavía no habías abierto. Se separaron y quedó en 0,7.

**`pnpm fotos`** saca 96 capturas, en claro y en oscuro, y las compara con las guardadas. Sirve para lo que rompés sin querer: tocás un botón acá y se corre algo en otra pantalla.

**`pnpm eval:asistente`** prueba al asistente con frases reales y revisa qué quedó guardado. No alcanza con que "quiero ahorrar 2 millones" cree un objetivo. "Este mes no quiero gastar más de 100 mil en súper" *no* tiene que crearlo, porque eso es un presupuesto. Como cada corrida usa la API y se paga, solo se corren los casos de la parte que se tocó. Los 54 de la última salieron unos 8 centavos de dólar.

## Todo verde no alcanza

En la última versión pasaron dos cosas que explican por qué además hay que mirar.

**La eval que pasaba y mentía.** Dije "mi objetivo es aprender a tocar la guitarra". Hizo lo correcto: no guardó nada y preguntó cada cuánto. El caso dio bien. Pero la respuesta arrancaba con "Anoté tu objetivo", y no había anotado nada. Se corrigió, y ahora el caso también revisa eso.

**El inicio que no se enteraba.** Con todos los tests en verde, abrimos la app y cambiamos por chat un objetivo de 500 a 650 km. El chat contestó perfecto. Atrás, el inicio seguía diciendo 500.

Por eso cada feature se prueba en el navegador antes de subir: en un celu de 390 px, con el servidor lento, con una falla a propósito, en oscuro y en los tres idiomas. La lista está en `docs/DISENO.md` y arranca con tres preguntas: qué se ve al tocar, qué se ve al cargar y qué pasa si falla.

## Cambios chicos, siempre publicados

Cada etapa termina en producción, con su número de versión, su tag y su entrada en el changelog. Lo del año fueron cuatro: descubrir funciones, ordenar los ajustes, los objetivos y, al final, manejarlos por chat.

Así, si algo se rompe, sé en qué cambio buscar. Y si en el medio se me ocurre algo, entra sin tirar nada. Con lo del año ya en marcha pedí sumar la plata, y fue una parte más.

El changelog se escribe para quien usa la app. "Lo que tocás se ve hecho en el momento" dice mucho más que "refactor de mutaciones optimistas". Y si no puedo explicar un cambio en una línea, probablemente eran dos.

## Darle permisos, con el ambiente preparado

Claude puede hacer commits, publicar versiones y subir a producción. Me animo porque el ambiente está armado para eso:

- **Local y producción están separados.** La base local corre en Docker con datos inventados, y tiene su propia clave de cifrado.
- **Por defecto, todo apunta a lo local.** Para tocar la base de producción hay que pedirlo explícitamente.
- **Las claves no están en el repo.** Hay un `.env.example` que dice cuáles hacen falta y para qué.
- **Subir es un push.** Vercel publica y GitHub vuelve a correr los chequeos.
- **Lo que no es suyo no se toca.** Si tengo cambios míos sin commitear, quedan afuera de sus commits.
- **Subir lo digo yo.** Le doy el ok a una tanda de trabajo, y esa tanda llega hasta producción.

El permiso va al final. Primero los tests, los ambientes separados y una forma de volver atrás.

## Si arrancás hoy

No hace falta todo esto el primer día. Yo empezaría así:

1. Escribí una página con qué es tu idea, para quién y **qué no va a ser**.
2. Pedí tres propuestas para mirar antes de la primera línea de código.
3. Armá un `CLAUDE.md` con cinco reglas. Cada vez que corrijas lo mismo dos veces, sumá una.
4. Partí el trabajo en etapas que puedas probar en cinco minutos.
5. Poné lint, tipos y tests en un solo comando, y que nada suba si falla.
6. Cuando algo se rompa, además de arreglarlo, dejá un test.
7. Usalo vos, todos los días.

La IA escribe el código muy rápido. Decidir qué vale la pena, qué molesta y qué sacar sigue siendo mi parte.
