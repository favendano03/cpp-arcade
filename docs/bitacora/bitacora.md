Cómo hicimos C++ Arcade
================
Felipe
16 de diciembre de 2026

- [Resumen](#resumen)
- [Paso 1 · La idea: un juego en vez de otra
  guía](#paso-1--la-idea-un-juego-en-vez-de-otra-guía)
- [Paso 2 · Primera versión (2 de
  noviembre)](#paso-2--primera-versión-2-de-noviembre)
- [Paso 3 · Los tres motores de
  juego](#paso-3--los-tres-motores-de-juego)
- [Paso 4 · Las preguntas: generadores al
  azar](#paso-4--las-preguntas-generadores-al-azar)
- [Paso 5 · Verificar que ninguna respuesta esté
  mala](#paso-5--verificar-que-ninguna-respuesta-esté-mala)
- [Paso 6 · La campaña por secciones y
  jefes](#paso-6--la-campaña-por-secciones-y-jefes)
- [Paso 7 · Guardar el avance: perfiles y
  cuentas](#paso-7--guardar-el-avance-perfiles-y-cuentas)
- [Paso 8 · Publicarlo con dominio
  propio](#paso-8--publicarlo-con-dominio-propio)
- [Paso 9 · Sonido sin archivos de
  audio](#paso-9--sonido-sin-archivos-de-audio)
- [Paso 10 · El modo Arcade: la taberna El Heap (10 de
  noviembre)](#paso-10--el-modo-arcade-la-taberna-el-heap-10-de-noviembre)
- [Paso 11 · Rediseño visual (13 de
  noviembre)](#paso-11--rediseño-visual-13-de-noviembre)
- [Paso 12 · Intro animada con voz y Nivel 0 (15 de
  noviembre)](#paso-12--intro-animada-con-voz-y-nivel-0-15-de-noviembre)
- [Paso 13 · Programación orientada a objetos (20 de
  noviembre)](#paso-13--programación-orientada-a-objetos-20-de-noviembre)
- [Paso 14 · Respuestas que no caben (15 de
  diciembre)](#paso-14--respuestas-que-no-caben-15-de-diciembre)
- [Paso 15 · Saltar la intro solo cuando ya se vio (15 de
  diciembre)](#paso-15--saltar-la-intro-solo-cuando-ya-se-vio-15-de-diciembre)
- [Paso 16 · Una intro nueva que descarté y la revisión final (16 de
  diciembre)](#paso-16--una-intro-nueva-que-descarté-y-la-revisión-final-16-de-diciembre)
- [Cronología](#cronología)
- [Cómo trabajé](#cómo-trabajé)
- [En qué me ayudó Claude](#en-qué-me-ayudó-claude)
- [Lo que aprendí](#lo-que-aprendí)
- [Para correrlo localmente](#para-correrlo-localmente)

# Resumen

**C++ Arcade** ([cpparcade.cl](https://cpparcade.cl)) es un juego web
que enseña *conceptos* de C++, no a escribir código: qué hace el
preprocesador, cuánto mide un `int`, qué pasa al pasar por valor o por
referencia, por qué `arr[10]` se sale de un arreglo de 10. Nació como
herramienta de estudio para el curso *Programación en Finanzas* y lo
desarrollé entre el **25 de octubre y el 16 de diciembre de 2026**.

Lo desarrollé de principio a fin. La idea fue mía, al igual que la
selección del temario, en base al curso del profesor Jacques Burrus, el
diseño de los modos de juego y la historia del Arcade. Escribí las
preguntas con sus explicaciones, programé los motores, los menús y el
guardado, resolví la configuración de Firebase, del dominio y del audio
en iPhone, y probé el juego en muchas partidas para encontrar errores.
Donde me apoyé en Claude (un asistente de IA) fue principalmente en las
**animaciones**: los duelos del menú, el monito de la C, la taberna y la
intro. Ahí yo definía qué quería y cómo debía verse, y Claude escribía
el código. Lo detallo más abajo, en *En qué me ayudó Claude*.

Este documento cuenta, en orden, cómo lo armé: las decisiones de diseño,
la tecnología, cómo verifico las preguntas y cómo lo publiqué.

<figure>
<img src="img/menu.png"
alt="Menú de inicio, con duelos animados de conceptos de C++ en el fondo" />
<figcaption aria-hidden="true">Menú de inicio, con duelos animados de
conceptos de C++ en el fondo</figcaption>
</figure>

En números, el juego hoy tiene:

| Elemento                                   | Cantidad |
|:-------------------------------------------|---------:|
| Secciones de la campaña                    |        3 |
| Niveles de campaña (sin contar el Nivel 0) |       48 |
| Jefes                                      |       14 |
| Mecánicas de juego                         |        3 |
| Casos del modo Arcade                      |        3 |
| Dificultades del Arcade                    |        3 |
| Líneas de código propio (JS + HTML + CSS)  |   13.112 |
| Commits en el repositorio                  |       56 |

# Paso 1 · La idea: un juego en vez de otra guía

Me di cuenta de que el profesor evalúa con **preguntas cortas de
entendimiento conceptual**, no pidiendo programar. Ya teníamos guías y
resúmenes en PDF, pero repasar leyendo cansa. Mi idea fue convertir cada
tema del PPT en preguntas rápidas que se responden jugando, con una
explicación corta después de cada respuesta.

Antes de partir me puse tres reglas:

1.  **El temario manda.** Cada pregunta tiene que salir de los PPT del
    curso (“Fundamentos de C++”, “Estructuras de programación”, gestión
    de memoria y POO). Lo que el curso no ve (por ejemplo códigos ASCII,
    `strcmp`, `const&`) queda fuera.
2.  **Siempre hay una explicación.** Al responder, el juego se pausa y
    muestra por qué la respuesta es esa, hasta que aprieto **OK**.
3.  **Que funcione en el celular.** Para poder estudiar en cualquier
    parte.

# Paso 2 · Primera versión (2 de noviembre)

La primera versión se llamaba **“Stack & Heap”** y era un solo sitio
estático: HTML, CSS y JavaScript puro, sin frameworks y sin servidor. La
probé primero como página privada en el navegador.

¿Por qué elegí JavaScript puro y no un motor de juegos?

- No hay que compilar nada: se abre el `index.html` y funciona.
- Se puede alojar gratis en GitHub Pages.
- El dibujo se hace con **Canvas 2D**, que basta para un juego 2D
  sencillo.

La estructura de archivos quedó así (y se mantuvo hasta hoy):

    index.html             pantallas (inicio, modos, juego, resultado, repaso)
    css/style.css          estilos
    js/questions.js        niveles y generadores de preguntas (sección 1)
    js/memory.js           sección 2, Gestión de memoria
    js/poo.js              sección 3, Programación orientada a objetos
    js/engines.js          motores de juego (clasificador, disparos, carrera, jefes)
    js/app.js              navegación entre pantallas y controles
    js/storage.js          perfiles locales, exportar e importar
    js/cloud.js            cuentas en la nube (Firebase)
    js/sound.js            efectos de sonido sintetizados
    js/arcade*.js          modo Arcade (casos, escena y guion)
    js/intro*.js           intro animada con narración

# Paso 3 · Los tres motores de juego

Para que no fuera siempre lo mismo, decidí que cada nivel usara una de
tres mecánicas:

| Mecánica         | Qué haces                                                                                       |
|------------------|-------------------------------------------------------------------------------------------------|
| **Clasificador** | Cae un trozo de código y lo guías a la caja correcta (¿preprocesador, compilador o enlazador?). |
| **Disparos**     | Disparas a la respuesta correcta entre varias que bajan por la pantalla.                        |
| **Carrera**      | Te cambias al carril de la respuesta correcta antes de chocar con las demás.                    |

Las programé con una clase base, `BaseGame`, que lleva el puntaje, las
vidas, la racha y qué pasa al acertar o fallar, y cada motor solo
implementa `update(dt)` (mover cosas) y `draw(ctx)` (dibujarlas). Es la
misma idea de **herencia y polimorfismo** que vimos en C++, pero en
JavaScript:

``` js
class BaseGame {
  constructor(level, data, ui) {
    this.score = 0; this.streak = 0; this.lives = 3;
    this.blocking = false;   // true mientras se muestra una explicación
  }
  get mult() { return Math.min(4, 1 + Math.floor(this.streak / 3)); }

  // Respuesta correcta: suma puntos y pausa mostrando la explicación hasta OK.
  right(x, y, item, bonus, then) {
    this.streak++;
    this.score += Math.round((100 + (bonus || 0)) * this.mult);
    this.blocking = true;
    this.ui.explain("¡Correcto!", item.explain, () => { this.blocking = false; then(); });
  }

  frame(ctx, dt) {
    // En pausa o con una explicación abierta no se mueve nada.
    if (!this.blocking && !this.done && dt > 0) this.update(dt);
    this.draw(ctx);
  }
}

class Sorter  extends BaseGame { update(dt) { /* ... */ } draw(ctx) { /* ... */ } }
class Shooter extends BaseGame { update(dt) { /* ... */ } draw(ctx) { /* ... */ } }
class Runner  extends BaseGame { update(dt) { /* ... */ } draw(ctx) { /* ... */ } }
class Guided  extends Runner   { /* Nivel 0: sin perder vidas */ }
```

El multiplicador de puntaje sube con la racha: cada 3 aciertos seguidos
suma 1, con un máximo de ×4. Al terminar, las estrellas dependen del
porcentaje de aciertos:

``` r
estrellas <- function(acierto, completado = TRUE) {
  if (!completado) return(0)
  if (acierto >= 0.9) 3 else if (acierto >= 0.7) 2 else 1
}
multiplicador <- function(racha) pmin(4, 1 + floor(racha / 3))

data.frame(racha = 0:12, multiplicador = multiplicador(0:12)) |>
  t() |> knitr::kable()
```

|               |     |     |     |     |     |     |     |     |     |     |     |     |     |
|:--------------|----:|----:|----:|----:|----:|----:|----:|----:|----:|----:|----:|----:|----:|
| racha         |   0 |   1 |   2 |   3 |   4 |   5 |   6 |   7 |   8 |   9 |  10 |  11 |  12 |
| multiplicador |   1 |   1 |   1 |   2 |   2 |   2 |   3 |   3 |   3 |   4 |   4 |   4 |   4 |

**Tiempo para pensar.** Jugándolo noté que el tiempo no alcanzaba, así
que lo ajusté: cada pregunta tiene 5 segundos extra, y 4 más si el
código mostrado tiene 4 líneas o más:

``` js
const THINK = 5;
const codeBonus = code => (code && code.split("\n").length >= 4 ? 4 : 0);
```

<img src="img/play.png" style="width:40.0%"
alt="Nivel de disparos: elegir el máximo de un unsigned char" />
<img src="img/explain.png" style="width:40.0%"
alt="Explicación después de acertar" />

# Paso 4 · Las preguntas: generadores al azar

Escribir preguntas fijas tiene un problema: al repetir un nivel uno se
memoriza la respuesta en vez de entenderla. Por eso escribí casi todas
las preguntas como **generadores**: funciones que inventan valores y
nombres de variables al azar cada vez.

Ejemplo real del nivel *Variables y ámbito*:

``` js
function () {
  const a = rnd(3, 9), b = rnd(1, a - 1);
  return mkQ("¿Cuánto vale `result`?",
    `int a = ${a};\nint b = ${b};\na = a + 1;\nint result = a - b;`,
    a + 1 - b,                    // respuesta correcta
    [a - b, a + 1 + b],           // distractores (errores típicos)
    `Traza: a = ${a}, b = ${b}; luego a = ${a + 1}; result = ${a + 1 - b}.`, 3);
}
```

Los distractores no son números cualquiera: son **los errores que uno
cometería** (olvidar el `a = a + 1`, sumar en vez de restar). Así, al
equivocarse uno ve cuál fue el error.

**Variedad (10 de noviembre).** Noté que al repetir niveles ya me sabía
las respuestas, así que cambié dos cosas:

- Amplié cada nivel a **20 a 26 tipos de caso** distintos.
- Escribí una función, `freshIdx`, que recuerda en el navegador qué
  casos salieron y cada partida parte por los que no se han visto.

El efecto se puede simular. Con un banco de 24 tipos de caso y 10
preguntas por partida, sacar al azar repite muchos casos entre partidas
seguidas; priorizar los no vistos casi no repite:

``` r
set.seed(2026)
total <- 24; n <- 10; reps <- 2000

azar <- replicate(reps, {
  p1 <- sample(total, n); p2 <- sample(total, n)
  mean(p2 %in% p1)
})

no_vistos <- replicate(reps, {
  p1 <- sample(total, n)
  pendientes <- setdiff(1:total, p1)           # primero los que no salieron
  p2 <- c(sample(pendientes), sample(p1))[1:n]
  mean(p2 %in% p1)
})

barplot(c("Al azar" = mean(azar), "Priorizando no vistos" = mean(no_vistos)) * 100,
        col = c("#ff6b6b", "#7ee08a"), ylab = "% de preguntas repetidas",
        ylim = c(0, 50), border = NA)
```

<div class="figure" style="text-align: center">

<img src="bitacora_files/figure-gfm/simulacion-1.png" alt="Casos repetidos entre dos partidas seguidas (simulación, 2.000 pares de partidas)"  />
<p class="caption">
Casos repetidos entre dos partidas seguidas (simulación, 2.000 pares de
partidas)
</p>

</div>

En el juego real medí lo mismo: antes se repetía entre 12 % y 100 % de
las preguntas, después entre 0 % y 1 %.

# Paso 5 · Verificar que ninguna respuesta esté mala

Si una respuesta del juego está mala, uno termina aprendiendo algo
equivocado. Por eso cada banco de preguntas pasa por esta revisión antes
de publicarlo:

1.  **Correr cada generador miles de veces** y revisar que no salgan
    opciones repetidas, `NaN` ni `undefined`.
2.  **Compilar el código de las preguntas con g++.** Cada fragmento se
    envuelve en un `main` y se compara la salida real con la respuesta
    que da el juego.
3.  **“¿Compila o no compila?”** se verifica con
    `g++ -fsyntax-only -pedantic-errors`.
4.  **Errores de memoria** (fuga, puntero colgante, doble `delete`) se
    verifican ejecutando con `-fsanitize=address`.

Por ejemplo, para una pregunta “¿Qué imprime?” el verificador arma algo
así:

``` cpp
#include <iostream>
#include <cmath>
using namespace std;
int main() {
    int a = 7;
    int b = 3;
    a = a + 1;
    int result = a - b;
    cout << result;      // el juego dice 5: g++ tiene que imprimir 5
}
```

Detalles que aparecieron en esta revisión: `cout` muestra los `double`
con 6 cifras significativas (agregué una función `cout6` para que el
juego muestre lo mismo), y `-w` no sirve porque esconde errores de
*narrowing*.

**Auditoría contra el temario (10 al 13 de noviembre).** Revisé pregunta
por pregunta contra los PPT y saqué lo que el curso no ve:
`strlen/strcmp/strcat`, `const&`, literales `0b`, inicialización con
llaves y, después de que el profesor lo confirmara, todas las preguntas
de códigos ASCII. A la vez completé todo lo de arreglos y cadenas del
PPT (PR \#2).

# Paso 6 · La campaña por secciones y jefes

Organicé la campaña siguiendo el orden del curso. Cada sección tiene
bloques de 4 niveles, y al final de cada bloque hay un **jefe** que
mezcla preguntas de esos niveles y ataca de una forma distinta. El jefe
final pide vencer a los demás.

| Sección                              | Publicada | Niveles | Jefes | Temas                                                                                            |
|:-------------------------------------|:----------|--------:|------:|:-------------------------------------------------------------------------------------------------|
| 1 · Estructuras y Funciones          | 5-nov     |      16 |     4 | Estructura, variables, tipos, operadores, E/S, funciones, recursión, control, arreglos y cadenas |
| 2 · Gestión de memoria               | 10-nov    |      16 |     5 | Punteros, aritmética, punteros especiales, new/delete y malloc/free, bono                        |
| 3 · Programación orientada a objetos | 20-nov    |      16 |     5 | Estructuras, clases, uniones, herencia, polimorfismo, amistad, bono (Coupon y Bond)              |

Los niveles normales están siempre abiertos, para estudiar el tema que
uno quiera; los jefes se desbloquean al completar su bloque.

Un detalle de la sección de memoria: me confundí con una pregunta que
imprimía `cout << (p == &m)` y pensé que el `1` era una dirección. Desde
entonces, toda pregunta que compara punteros muestra la dirección
ilustrativa de cada variable y la explicación aclara que `cout` imprime
`1` o `0`.

# Paso 7 · Guardar el avance: perfiles y cuentas

**Perfiles locales.** Al principio el avance se guardaba en el
`localStorage` del navegador, con un PIN opcional por perfil y la opción
de exportar la partida como código o archivo `.json`.

**Cuentas en la nube (5 de noviembre).** Quería seguir desde el celular
o el computador, así que creé un proyecto en **Firebase** y lo
configuré:

- *Authentication* con Google o correo y contraseña.
- *Firestore* (base de datos) en Santiago, con un documento por jugador:
  `users/{uid}`.

Lo importante fueron las **reglas de seguridad**: cada jugador solo
puede leer y escribir su propio documento, y la base rechaza campos
extraños o valores fuera de rango:

``` js
match /users/{uid} {
  allow read, delete: if request.auth != null && request.auth.uid == uid;
  allow create, update: if request.auth != null && request.auth.uid == uid
    && request.resource.data.keys().hasOnly(['v','name','xp','levels','missed',
                                              'created','lastPlayed','updatedAt'])
    && request.resource.data.name.size() <= 16
    && request.resource.data.missed.size() <= 60;
}
```

Las probé “atacando” la base directamente: leer el propio documento
funciona, y leer uno ajeno, mandar un campo extra o escribir sin sesión
devuelve error 403.

# Paso 8 · Publicarlo con dominio propio

1.  Creé el repositorio público `favendano03/cpp-arcade` en GitHub con
    licencia MIT.
2.  Activé **GitHub Pages**: cada `push` a `main` publica el sitio solo.
3.  Compré el dominio **cpparcade.cl** en NIC Chile y manejé el DNS en
    Cloudflare (solo DNS, sin proxy), apuntando a los servidores de
    GitHub Pages.
4.  Activé **HTTPS** y autoricé el dominio en Firebase.

Cosas que me costaron:

- Safari necesita un `favicon.ico` en la raíz para mostrar el ícono.
- Safari guarda los scripts en caché: al publicar se sube un `?v=` en
  cada `<script>` para forzar la recarga.
- El archivo `CNAME` del repositorio no se puede borrar, o el dominio se
  desconecta.

# Paso 9 · Sonido sin archivos de audio

Decidí **sintetizar** todos los efectos con Web Audio: un oscilador con
una envolvente de volumen, sin ningún `.mp3`. Por ejemplo, un tono:

``` js
function tone(f, dur, opt) {
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = "square";
  osc.frequency.setValueAtTime(f, t0);
  g.gain.exponentialRampToValueAtTime(0.5, t0 + 0.008);     // ataque
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);    // caída
  osc.connect(g); g.connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
}
```

Lo difícil fue el iPhone: iOS solo deja sonar audio después de
**terminar** un toque (no al apoyar el dedo) y no suena en modo
silencio. Lo resolví reproduciendo un WAV vacío de 0,05 s en el primer
toque y pidiendo la sesión de audio “playback”. Por eso la pantalla de
inicio pide elegir “Iniciar sesión” o “Continuar sin iniciar sesión”:
ese clic es el que habilita el sonido.

Del mismo día es un pequeño secreto que se me ocurrió: al tocar la **C**
del título sale un monito que baila y escribe un cartel de
agradecimiento letra por letra. Yo definí cómo debía moverse y sonar
(baile de 5 segundos, música tranquila, teclado y pitidos de terminal),
y Claude programó la animación siguiendo esas indicaciones.

# Paso 10 · El modo Arcade: la taberna El Heap (10 de noviembre)

La campaña es repaso de conceptos. Quería además un modo con **C++
aplicado a finanzas**, y lo diseñé así:

- Una taberna en pixel art, *El Heap*. Un trader de 50 años, cansado,
  pide ayuda: si falla, pierde el empleo.
- La cámara se acerca a su computador y ahí se resuelve el caso.
- Tres casos: **comprar o vender un bono**, **armar un forward** y
  **valorar la acción de una empresa ficticia** de nombre cómico.
- Tres dificultades sobre el mismo caso: fácil (6 preguntas, 3 errores),
  intermedio (7 preguntas, 2 errores) y leyenda (8 preguntas, 2 errores
  y reloj de 45 s).
- Preguntas de tres tipos: predecir la salida, completar la línea que
  falta y encontrar el bug.
- Dos finales animados: **¡ASCENDIDO!** o **DESPEDIDO**.

<figure>
<img src="img/arcade.png"
alt="El trader explica el caso antes de mostrar su computador" />
<figcaption aria-hidden="true">El trader explica el caso antes de
mostrar su computador</figcaption>
</figure>

Cada pregunta lleva una **etiqueta de tema** (`tipos`, `cmath`, `for`,
`punteros`, `dinamica`…) para poder sumar materia nueva después sin
tocar la escena. Un ejemplo del caso del bono, que mezcla finanzas con
un error típico de C++:

``` cpp
int nominal = 100;
double cupon = nominal * 5 / 100 / 2;   // ¿qué imprime?
cout << cupon;                          // 2, no 2.5: la división es entera
```

La matemática del caso es la del ramo de derivados. Por ejemplo, el
precio de un bono cero cupón es $P = N / (1 + r)^T$, y el juego pregunta
qué imprime el programa que lo calcula:

``` r
precio_cero_cupon <- function(N, r, T) N / (1 + r)^T
signif(precio_cero_cupon(N = 1000, r = 0.05, T = 3), 6)   # lo que mostraría cout
```

    ## [1] 863.838

# Paso 11 · Rediseño visual (13 de noviembre)

Con todo funcionando, decidí rehacer la interfaz completa (colores,
tipografía, menús) y la escena animada de la taberna. Yo diseñé la
escena y di las ideas (ambiente, cámara, reacciones del trader, letreros
finales); la animación en sí (luces, cámara, partículas y personajes) la
programó Claude bajo mis directrices. La escena quedó separada del
guion:

- `js/arcade-scene.js`: dibujo de la taberna, luces, cámara y
  partículas.
- `js/arcade.js`: guion de la escena, computador del trader y finales.

Probé el recorrido completo con **Playwright** (un navegador
automatizado) en escritorio y en celular, sacando capturas de antes y
después. Esa revisión encontró que en el celular ~80 % de las preguntas
escondían parte del código a la derecha; se arregló haciendo que el
código baje de línea con sangría.

# Paso 12 · Intro animada con voz y Nivel 0 (15 de noviembre)

**Intro.** Quise que al abrir la campaña partiera un video de 79
segundos, en pixel art, que explica qué es C++ y para qué sirve: de las
finanzas al análisis de datos, y por qué vale la pena frente a Python o
R. Definí el guion, el estilo pixel art cálido (con imágenes de
referencia que elegí) y el búho como mascota; la animación, dibujada en
un canvas de 320×180, la programó Claude siguiendo esas directrices.

La narración la generé con **ElevenLabs** desde mi Mac, con un script en
Python. Probé primero una voz masculina, la encontré robótica y la
cambié por “Sarah” (modelo `eleven_v3`), más natural. La API devuelve
los tiempos de cada palabra, con los que se sincronizan los subtítulos.
Dos detalles:

- “C++” se le manda a la voz como “C más más”.
- El audio se aceleró 4 % con `ffmpeg` para que durara 79 s, y todos los
  tiempos se dividieron por 1,04.

**Nivel 0 “Hola, C++”.** Pensando en compañeros que parten de cero,
agregué un tutorial muy guiado para quien nunca vio C++: 10 lecciones
cortas (qué es un programa, compilar, `main`, `cout`, variables, tipos y
`cin`). Usa el motor de carrera, más lento y **sin perder vidas**: si te
equivocas, te explica y te da una pregunta parecida.

# Paso 13 · Programación orientada a objetos (20 de noviembre)

Armé la tercera sección siguiendo el PPT de POO: estructuras, clases,
`struct`/`class`/`union`, herencia, polimorfismo, amistad y un bono
final con las clases `Coupon` y `Bond`. Cada pregunta con código trae su
verificación (`g++ -pedantic-errors` más los sanitizadores de memoria).
Al mismo tiempo saqué unos niveles “extra” de clases que tenían
contenido fuera del PPT (`static`, `const`, archivos `.h`).

# Paso 14 · Respuestas que no caben (15 de diciembre)

Jugando la sección de POO noté que varias respuestas se salían de su
caja. En esta sección las alternativas son más largas que en las otras
(“Que delete llame al destructor derivado”,
`Rectangle::duplicate(rect)`), y el juego las dibujaba en una sola
línea: la función que ajustaba el texto probaba una o dos líneas y, si
no alcanzaba, lo dejaba tal cual aunque se pasara del borde. En
Disparos, con cuatro alternativas, cada caja mide apenas 80 px de ancho.

Antes de tocar nada medí el problema: un script con Playwright generó 80
partidas de cada nivel de POO y midió cada alternativa con el mismo
canvas del juego. Unas 100 respuestas distintas no cabían. Después
cambié el dibujo de las respuestas en `js/engines.js`:

- El texto se reparte en hasta **4 líneas** en Disparos y 3 en la
  Carrera, y la caja **crece** hacia abajo según lo que necesite. Las
  líneas quedan parejas en vez de dejar una palabra sola al final.
- Las frases usan la fuente del panel (Chakra Petch), más angosta que la
  monoespaciada; el código sigue en JetBrains Mono.
- El código se corta donde se lee natural: alrededor de `->` y `.`,
  después de `::` y de `(`. Así queda `pfriend->` / `favorite_movie` /
  `->year`, nunca a mitad de un nombre.
- Las cuatro respuestas de una pregunta usan el **mismo tamaño de
  letra** y el mismo alto de caja, para que ninguna destaque por verse
  distinta.
- Si las alternativas son largas se suman 2 segundos a la pregunta,
  porque hay más que leer.

Repetí la medición con todas las secciones (29.600 preguntas): ninguna
respuesta se sale de su caja ni se corta a mitad de palabra, y la letra
nunca baja de 10 px. De paso encontré una alternativa vacía en *Orden de
construcción* (representaba que el programa no imprime nada) y ahora
dice “Nada”. También lo revisé jugando en escritorio y a 390 px de
ancho.

<figure>
<img src="img/respuestas-antes-despues.png"
alt="Las mismas respuestas antes y después del cambio" />
<figcaption aria-hidden="true">Las mismas respuestas antes y después del
cambio</figcaption>
</figure>

# Paso 15 · Saltar la intro solo cuando ya se vio (15 de diciembre)

La intro de la Campaña tenía desde el principio un botón “Saltar video”,
visible siempre. Eso hacía que mucha gente se la saltara sin haberla
visto nunca, y la intro es justamente la que explica por qué vale la
pena aprender C++. Lo cambié así:

- La **primera vez** que una cuenta abre la Campaña, la intro se ve
  completa: no aparece el botón y la tecla Escape no la cierra.
- Cuando termina, el juego guarda una marca `intro-campana` dentro de
  `levels` del perfil. Usé `levels` y no un campo nuevo porque las
  reglas de Firestore solo aceptan los campos que ya existían en el
  documento; así funciona igual en perfiles locales y en cuentas.
- Desde la **segunda vez** aparece “Saltar video” en la esquina inferior
  derecha como marca de agua: semitransparente, y se ilumina al pasar el
  mouse o con el teclado.

Lo probé con Playwright: en un perfil nuevo el botón no está y Escape no
cierra; al terminar queda guardada la marca, y al volver a entrar el
botón aparece y salta el video.

# Paso 16 · Una intro nueva que descarté y la revisión final (16 de diciembre)

Intenté rehacer la intro con un video generado con IA (Higgsfield) y
otra voz. Armé las escenas en pixel art con los colores del juego, pero
al verlo terminado no me gustó: se veía demasiado pixelado y la voz
tampoco me convenció. Por eso la intro sigue siendo la de noviembre. El
trabajo quedó guardado en una rama aparte por si lo retomo.

Antes de cerrar el proyecto hice una revisión completa:

- Comparé el sitio publicado con lo que hay en `main`, archivo por
  archivo, y está igual. Carga sin errores, con HTTPS, y entrando por
  `www`, por `http` o por la dirección de GitHub Pages se llega a
  cpparcade.cl.
- Generé 300 partidas de cada uno de los 63 niveles (unas 188.000
  preguntas) y 200 de cada caso y dificultad del Arcade. No apareció
  ninguna pregunta con `NaN`, `undefined` ni alternativas repetidas.
- Recorrí con Playwright el inicio, la campaña, un nivel de POO y el
  Arcade, en el computador y en un ancho de celular.
- El README todavía decía que la intro se podía saltar siempre, así que
  lo corregí, y agregué esta bitácora al repositorio, en
  `docs/bitacora/`.

# Cronología

``` r
commits <- data.frame(
  fecha = as.Date(c("2026-11-05", "2026-11-06", "2026-11-10", "2026-11-12",
                    "2026-11-13", "2026-11-15", "2026-11-18", "2026-11-20",
                    "2026-12-15", "2026-12-16")),
  n = c(29, 3, 4, 2, 5, 5, 1, 3, 2, 2),
  hito = c("Publicación\ny cuentas", "Mecánicas", "Memoria\n+ Arcade",
           "Arreglos\n(PR #2)", "Rediseño\n(PR #3)", "Intro +\nNivel 0",
           "Punteros", "POO\n(PR #6)", "Respuestas largas\ny saltar intro", "Revisión\nfinal")
)
par(mar = c(5, 4, 2, 1))
mes <- c("11" = "nov", "12" = "dic")[format(commits$fecha, "%m")]
b <- barplot(commits$n, names.arg = paste0(as.integer(format(commits$fecha, "%d")), "-", mes),
             col = "#ffb547", border = NA, ylim = c(0, 36), ylab = "Commits")
text(b, commits$n + 2.5, commits$hito, cex = 0.75)
```

<div class="figure" style="text-align: center">

<img src="bitacora_files/figure-gfm/cronologia-1.png" alt="Commits por día en el repositorio (5 de noviembre al 16 de diciembre de 2026)"  />
<p class="caption">
Commits por día en el repositorio (5 de noviembre al 16 de diciembre de
2026)
</p>

</div>

| Fecha  | Hito                                                                                                                                 |
|--------|--------------------------------------------------------------------------------------------------------------------------------------|
| 2-nov  | Primera versión, “Stack & Heap”, como *artifact*                                                                                     |
| 5-nov  | Nombre **C++ Arcade**, repositorio en GitHub, cuentas con Firebase, dominio cpparcade.cl con HTTPS, sonido en iPhone, monito de la C |
| 6-nov  | Pausa sin trampa, carrera con avance y retroceso                                                                                     |
| 10-nov | 20+ tipos de caso por nivel, sección Gestión de memoria, modo Arcade, auditoría del temario                                          |
| 12-nov | Arreglos y cadenas completos (PR \#2)                                                                                                |
| 13-nov | Rediseño visual y nueva escena del Arcade (PR \#3); fuera las preguntas de ASCII                                                     |
| 15-nov | Intro con narración (PR \#4) y Nivel 0 (PR \#5)                                                                                      |
| 18-nov | Direcciones visibles en preguntas de punteros                                                                                        |
| 20-nov | Sección de Programación orientada a objetos (PR \#6)                                                                                 |
| 15-dic | Respuestas largas en varias líneas, sin salirse de la caja; “Saltar video” solo después de ver la intro una vez                      |
| 16-dic | Pruebo y descarto una intro con video generado; revisión completa del sitio y del repositorio                                        |

# Cómo trabajé

- **Primero pensar, después programar.** Antes de cada cambio tenía
  claro qué quería que hiciera. Cuando me encontraba con un problema que
  no podía resolver consultaba a Claude, pero nada se publicaba sin que
  yo lo revisara y lo probara jugando.
- **Un frente de trabajo por tarea.** Cada cambio grande (memoria,
  Arcade, rediseño, intro, POO) lo trabajé por separado, con su rama de
  Git y su *pull request*.
- **Cambios chicos directo a `main`; grandes por PR.** Así revisaba las
  capturas antes de publicar lo grande y yo aprobaba cada *merge*.
- **Probar como jugador.** Jugué cada nivel en el computador y en el
  celular; los cambios visuales además se recorrieron con Playwright a
  390 px de ancho.
- **El contenido se verifica con el compilador**, no “a ojo”.
- **Las mejoras salieron de mis pruebas:** más tiempo por pregunta,
  menos repetición, fuera ASCII, direcciones visibles en punteros, voz
  más natural, código legible en el celular, respuestas que caben en su
  caja.

# En qué me ayudó Claude

Para que quede claro qué fue de quién:

- **Las animaciones** son donde más pesó Claude. Yo pensaba la escena,
  el estilo, cómo se movía cada cosa y cómo sonaba, y le iba corrigiendo
  hasta que quedaba como me la imaginaba; el código de dibujo lo
  escribió él. Era la parte que menos sabía hacer, y aprender a animar
  en canvas me habría tomado semanas.
- **Los scripts de revisión** (Playwright y la compilación de muestras
  con g++). Yo decidía qué había que revisar y él me ayudaba a escribir
  el script.
- **Dudas puntuales** de JavaScript, sobre todo al principio, y algunos
  generadores de preguntas específicos.

El resto lo hice yo: qué enseña el juego y con qué temario, las
mecánicas, la campaña y el Arcade, casi todas las preguntas con sus
distractores, la lógica del juego, las cuentas, la publicación y el
dominio. Además, casi todas las mejoras salieron de mis propias pruebas
jugando: el tiempo que no alcanzaba, las preguntas que se repetían, el
ASCII que no entraba en la prueba, el código que no se leía en el
celular.

# Lo que aprendí

1.  Un banco de preguntas al azar obliga a entender: los distractores
    deben ser los errores que uno realmente comete.
2.  La herencia y el polimorfismo que vimos en C++ sirven igual en
    JavaScript: una clase base y tres motores que solo cambian `update`
    y `draw`.
3.  Publicar en internet tiene su propio temario: DNS, HTTPS, caché del
    navegador y reglas de seguridad de la base de datos.
4.  El celular cambia todo: tamaño del código en pantalla, audio en iOS
    y controles táctiles.

# Para correrlo localmente

``` bash
git clone https://github.com/favendano03/cpp-arcade.git
cd cpp-arcade
python3 -m http.server     # y abrir http://localhost:8000
```

Para agregar preguntas: `js/questions.js` (sección 1), `js/memory.js`
(sección 2), `js/poo.js` (sección 3) y `js/arcade-cases.js` (modo
Arcade).
