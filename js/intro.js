/* intro.js — Video de bienvenida de la Campaña (≈86 s).
   Es un video en pixel art con narración (video/intro-campana-720.mp4 o -480.mp4 en pantallas chicas). Encima
   se muestran los subtítulos (LINES, con el segundo en que empieza y termina cada frase) y una barra de avance.
   "Saltar video" solo aparece si la cuenta ya vio la intro completa una vez (eso lo decide app.js con opts.canSkip).

   Cómo se hizo el video (dic-2026): imágenes con Nano Banana y clips de 5 s con Seedance 2.5 (Higgsfield), una por
   escena; voz con ElevenLabs v3. Cada clip se ajustó al largo de su frase, se pasó por una grilla de 427×240
   (píxel nítido y parejo en todas las escenas) y se codificó en H.264. Si se cambia la voz, hay que rehacer LINES. */
(function () {
  "use strict";
  const SRC = { big: "video/intro-campana-720.mp4?v=20261216a", small: "video/intro-campana-480.mp4?v=20261216a" };
  const LINES = [
    [0.0, 6.9, "Videojuegos, motores gráficos, bolsas de valores... todo lo que necesita ser rápido tiene algo en común."],
    [7.4, 9.8, "Está escrito en C++."],
    [10.2, 17.0, "Nació en 1985, de la mano de Bjarne Stroustrup, y sigue más vigente que nunca."],
    [17.4, 21.0, "Su secreto: habla casi directo con la máquina."],
    [21.4, 24.2, "Tú decides qué pasa con cada byte de memoria."],
    [24.6, 29.5, "Por eso mueve navegadores, sistemas operativos... y hasta cohetes."],
    [29.9, 32.6, "En finanzas, la velocidad es dinero."],
    [32.9, 36.5, "Los bancos lo usan para ejecutar órdenes en millonésimas de segundo,"],
    [36.5, 40.8, "valorar bonos y opciones, y simular miles de escenarios de riesgo."],
    [41.1, 45.1, "Python y R son geniales para explorar datos y probar ideas."],
    [45.3, 51.5, "Pero cuando un modelo tiene que correr millones de veces, en tiempo real, se lleva a C++."],
    [51.9, 56.1, "Hoy, una inteligencia artificial escribe código en segundos."],
    [56.5, 63.0, "Pero alguien tiene que saber si ese código es correcto, eficiente... y si va a fallar con la plata de un cliente."],
    [63.3, 65.3, "Ese alguien entiende la máquina."],
    [65.5, 68.0, "Y eso es justo lo que vas a aprender aquí."],
    [68.4, 74.9, "Esta campaña te lleva paso a paso: estructuras, funciones, arreglos, memoria y objetos."],
    [75.0, 81.0, "Si es tu primera vez, parte por el Nivel 0, “Hola, C++”: ahí te guiamos desde cero."],
    [81.2, 85.0, "¿Listo? Empecemos."]
  ];
  const TOTAL = 86.0;

  const $ = id => document.getElementById(id);
  let video = null, raf = 0, onDone = null, running = false, canSkip = true;

  function pickSrc() {
    const small = window.matchMedia && window.matchMedia("(max-width: 900px)").matches;
    const save = navigator.connection && navigator.connection.saveData;
    return small || save ? SRC.small : SRC.big;
  }
  function subtitle(t) {
    const l = LINES.find(x => t >= x[0] && t < x[1]);
    const txt = l ? l[2] : "";
    if (txt !== $("camp-intro-sub").textContent) $("camp-intro-sub").textContent = txt;
  }
  function tick() {
    raf = 0; if (!running) return;
    const t = video.currentTime || 0, dur = video.duration || TOTAL;
    subtitle(t);
    $("camp-intro-prog").style.width = (Math.min(1, t / dur) * 100) + "%";
    raf = requestAnimationFrame(tick);
  }
  function setMuteIcon() {
    const m = video.muted;
    $("camp-intro-mute").textContent = m ? "🔇" : "🔊";
    $("camp-intro-mute").setAttribute("aria-label", m ? "Activar la voz" : "Silenciar la voz");
    $("camp-intro-mute").hidden = false;
  }
  function start() {
    const p = video.play();
    if (p && p.catch) p.catch(() => { $("camp-intro-tap").hidden = false; });   // el navegador pidió un toque
  }
  // opts.canSkip === false: primera vez de la cuenta, sin botón "Saltar video" ni Escape.
  function play(done, opts) {
    canSkip = !(opts && opts.canSkip === false);
    $("camp-intro-skip").hidden = !canSkip;
    onDone = done || null; running = true;
    $("camp-intro").hidden = false; document.body.classList.add("intro-on");
    $("camp-intro-sub").textContent = ""; $("camp-intro-tap").hidden = true; $("camp-intro-prog").style.width = "0";
    const src = pickSrc();
    if (video.getAttribute("src") !== src) video.src = src;
    video.preload = "auto";
    try { video.currentTime = 0; } catch (e) { /* aún sin metadatos */ }
    video.muted = !!(window.SFX && SFX.isMuted && SFX.isMuted());
    setMuteIcon(); start();
    if (canSkip) $("camp-intro-skip").focus({ preventScroll: true });
    raf = requestAnimationFrame(tick);
  }
  function finish(skipped) {
    if (!running) return;
    running = false; cancelAnimationFrame(raf); raf = 0;
    try { video.pause(); } catch (e) { /* nada */ }
    $("camp-intro").hidden = true; document.body.classList.remove("intro-on");
    const cb = onDone; onDone = null;
    if (cb) cb(!!skipped);
  }

  function bind() {
    video = $("camp-intro-video");
    video.addEventListener("ended", () => finish(false));
    // si el video no carga (sin conexión), no dejamos al jugador encerrado: la intro se cierra sola
    video.addEventListener("error", () => { if (running) finish(true); });
    $("camp-intro-skip").addEventListener("click", () => finish(true));
    $("camp-intro-mute").addEventListener("click", () => { video.muted = !video.muted; setMuteIcon(); });
    $("camp-intro-tap").addEventListener("click", () => {
      $("camp-intro-tap").hidden = true;
      video.play().catch(() => { video.muted = true; setMuteIcon(); video.play().catch(() => finish(true)); });
    });
    document.addEventListener("keydown", e => { if (running && canSkip && e.key === "Escape") { e.preventDefault(); finish(true); } });
    document.addEventListener("visibilitychange", () => {
      if (!running) return;
      if (document.hidden) video.pause(); else if ($("camp-intro-tap").hidden) video.play().catch(() => { $("camp-intro-tap").hidden = false; });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind); else bind();

  // Para revisar la intro sin pasar por el menú: cpparcade.cl/#intro
  window.addEventListener("load", () => { if (location.hash === "#intro") play(() => { history.replaceState(null, "", location.pathname); }); });

  window.Intro = { play, skip: () => finish(true), lines: LINES, total: TOTAL };
})();
