# C++ Arcade

**Un arcade para entender el lenguaje C++ de forma alternativa y complementaria.**

### [▶ Jugar en cpparcade.cl](https://cpparcade.cl)

![Menú de inicio de C++ Arcade, con duelos animados de conceptos de C++ en el fondo](docs/menu.png)

<p align="center">
  <img src="docs/modes.png" width="31%" alt="Pantalla de modos de juego en el celular">
  <img src="docs/play.png" width="31%" alt="Nivel de disparos: elegir el máximo de un unsigned char">
  <img src="docs/explain.png" width="31%" alt="Explicación después de acertar una pregunta">
</p>

![Modo Arcade: el trader en la taberna El Heap explica el caso antes de mostrar su computador](docs/arcade.png)

C++ Arcade enseña **conceptos** de C++, no a escribir código: qué hace el preprocesador, el compilador y el enlazador, cuánto mide cada tipo, qué pasa al pasar por valor o por referencia, cuándo una recursión se queda sin caso base, por qué `arr[10]` se sale de un arreglo de 10. Cada pregunta se responde jugando, y cada respuesta viene con una explicación corta.

Lo creé como herramienta de estudio para el curso *Programación en Finanzas* (C++), y el temario de cada nivel lo armé en base al curso del profesor Jacques Burrus. Por eso varios ejemplos usan bonos, forwards y opciones.

## Cómo se juega

- **Campaña**: tres secciones, cada una con un jefe al final de cada bloque y un jefe final.
  - **Estructuras y Funciones**: un Nivel 0 guiado para quien nunca vio C++ (10 lecciones cortas, sin perder vidas) y 16 niveles en 4 bloques.
  - **Gestión de memoria**: 16 niveles en 5 bloques (punteros, arreglos y aritmética, punteros especiales, new/delete y malloc/free, y el bono).
  - **Programación orientada a objetos**: 16 niveles en 5 bloques (estructuras, clases, uniones y herencia, polimorfismo, amistad y el bono con las clases Coupon y Bond).
- **Arcade**: en la taberna El Heap, un trader cansado te pide ayuda con un caso (compra o venta de un bono, un forward o valorar la acción de una empresa ficticia). Resuelves en su computador preguntas de C++ aplicado: predecir la salida, completar la línea que falta o encontrar el bug. Tres dificultades (fácil, intermedio y leyenda, con reloj) y dos finales: lo ascienden o lo despiden.

Hay tres mecánicas:

| Mecánica | Qué haces |
|---|---|
| **Clasificador** | Cae una pieza de código y la guías a la caja correcta (por ejemplo: ¿lo resuelve el preprocesador, el compilador o el enlazador?). |
| **Disparos** | Disparas a la respuesta correcta entre varias que bajan por la pantalla. |
| **Carrera** | Te cambias al carril de la respuesta correcta antes de chocar con las demás. |

Los jefes mezclan preguntas de todo su bloque y atacan de formas distintas. Las preguntas de punteros y de control de flujo se generan al azar, así que cada partida es distinta. Después de cada respuesta el juego se pausa con una explicación hasta que aprietas **OK**, y los errores quedan guardados en **Repasar errores**.

Cada vez que abres la campaña parte una intro animada de 79 segundos, con narración, que cuenta qué es C++ y para qué se usa, de las finanzas al análisis de datos. La primera vez se ve completa; desde la segunda, cada cuenta puede saltarla con **Saltar video** o con Esc.

## Niveles de la campaña

| Bloque | Nivel | Mecánica |
|---|---|---|
| 1 · Bases | Estructura de un programa: preprocesador, compilador o enlazador | Clasificador |
| | Variables y ámbito | Carrera |
| | Tipos y literales (sizeof, rangos, octal, hex, binario) | Disparos |
| | Texto y constantes (char, escapes, string, const vs #define) | Carrera |
| | **Jefe: Overflow** | Jefe, ataque dirigido |
| 2 · Operadores y archivos | Operadores aritméticos y asignación | Carrera |
| | Lógica, bits, conversiones y precedencia | Disparos |
| | Entrada, salida y stringstream | Carrera |
| | Header y .cpp | Clasificador |
| | **Jefe: Undefined Reference** | Jefe, abanico |
| 3 · Funciones | Funciones: definición y llamadas | Carrera |
| | Paso por valor y por referencia | Disparos |
| | Interfaces: void, sobrecarga, defaults, prototipos, inline (¿compila?) | Clasificador |
| | Recursión | Carrera |
| | **Jefe: Stack Overflow** | Jefe, lluvia de marcos |
| 4 · Control y arreglos | Selección e iteración | Carrera |
| | Saltos y switch | Disparos |
| | Arreglos | Disparos |
| | Cadenas estilo C | Carrera |
| | **Jefe final: Segmentation Fault** | Jefe, ataques mixtos |

Los niveles normales están siempre abiertos, para estudiar el tema que quieras. Cada jefe se desbloquea al completar su bloque, y el final pide además vencer a los otros tres.

## Controles

- **Teclado**: `◀ ▶` o `A`/`D` para moverte, `▲ ▼` o `W`/`S` para avanzar y retroceder en la carrera, `Espacio` para soltar o disparar, `Enter` para cerrar una explicación, `Esc` o `P` para pausar, `M` para el sonido.
- **Celular**: botones en pantalla debajo del juego, y el parlante arriba a la derecha para el sonido.

## Tu avance

- **Con cuenta** (Google o correo): el avance se guarda en la nube y se sigue desde cualquier equipo. Al crear la cuenta puedes traer el avance de un perfil del navegador.
- **Sin cuenta**: perfiles guardados en el navegador, con PIN opcional. Para llevarlos a otro equipo está **Exportar partida** (código o archivo `.json`).

## Cómo está hecho

- **HTML, CSS y JavaScript puro**, sin frameworks ni compilación.
- **Canvas 2D** con tres motores de juego propios (clasificador, disparos y carrera) y jefes con patrones de ataque.
- **Web Audio**: todos los efectos de sonido se sintetizan en el navegador, sin archivos de audio.
- **Firebase Authentication y Firestore** para las cuentas. Las [reglas de seguridad](firestore.rules) dejan que cada jugador lea y escriba solo su propio documento y validan los campos que se guardan.
- **GitHub Pages** con dominio propio y diseño adaptado a celular.

```
index.html             pantallas (inicio, modos, juego, resultado, repaso)
css/style.css          estilos
js/questions.js        contenido de los niveles y generadores de preguntas (sección 1)
js/memory.js           niveles de la sección 2, Gestión de memoria
js/poo.js              niveles de la sección 3, Programación orientada a objetos
js/arcade-cases.js     casos y preguntas del modo Arcade, por dificultad y tema
js/arcade-scene.js     escena pixel art de la taberna: personajes, luces, cámara y partículas
js/arcade.js           modo Arcade: guion de la escena, computador del trader y finales
js/intro.js            intro animada de la campaña (qué es C++ y para qué sirve), con subtítulos; se ve en cpparcade.cl/#intro
js/intro-voice.js      tiempos de la narración (frase por frase y palabra por palabra)
audio/intro-campana.mp3  narración de la intro (ElevenLabs)
js/engines.js          motores de juego (clasificador, disparos, carrera, jefes)
js/app.js              navegación entre pantallas y controles
js/storage.js          perfiles locales, exportar e importar
js/cloud.js            cuentas en la nube (Firebase)
js/firebase-config.js  configuración pública del proyecto de Firebase
js/sound.js            efectos de sonido sintetizados
js/bg.js               duelos animados del menú de inicio
js/egg.js              animación sorpresa del título
js/audio-test.js       prueba de sonido (se abre con cpparcade.cl/#audio)
firestore.rules        reglas de seguridad de la base de datos
```

Para correrlo en tu computador basta un servidor estático, por ejemplo `python3 -m http.server` en esta carpeta, y abrir `http://localhost:8000`. Para agregar preguntas, edita `js/questions.js` (sección 1), `js/memory.js` (sección 2) o `js/poo.js` (sección 3); para el Arcade, `js/arcade-cases.js`.

## In English

**C++ Arcade** is a browser arcade game for learning C++ *concepts* (compilation stages, types and ranges, pass by value vs. reference, recursion, arrays) rather than syntax drills. A campaign of three sections (48 levels, 14 bosses and a guided Level 0) uses three mechanics (sort, shoot, lane runner), and every answer comes with a short explanation. An Arcade mode sets applied C++ questions (predict the output, fill the missing line, spot the bug) inside a pixel-art tavern where a tired trader needs help pricing a bond, a forward or a made-up stock. Built with vanilla JavaScript and Canvas 2D, synthesized Web Audio sound effects, and Firebase Authentication + Firestore for cross-device progress. Play it at **[cpparcade.cl](https://cpparcade.cl)** (Spanish).

## Sobre el proyecto

Diseñé y desarrollé C++ Arcade entre octubre y diciembre de 2026: la idea, la selección del temario, las mecánicas, las preguntas y sus explicaciones, la lógica del juego, las cuentas y la publicación. Para las animaciones (los duelos del menú, la taberna y la intro) me apoyé en Claude, un asistente de IA, que escribió el código de dibujo a partir de mis indicaciones.

La bitácora del desarrollo, paso a paso y con las decisiones de diseño, está en [docs/bitacora](docs/bitacora/bitacora.md). La misma carpeta tiene el R Markdown original y una versión HTML.

Felipe · [favendano03](https://github.com/favendano03)

## Licencia

[MIT](LICENSE). El SDK de Firebase incluido en `js/vendor/firebase/` es Apache-2.0.
