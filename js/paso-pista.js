// La pista para andar. El móvil va en el bolsillo: solo hacen falta los cascos.

import { crear, icono, limpiar, reloj, plural, avisar } from "./piezas.js";
import * as R from "./repaso.js";
import { elegir, montar } from "./paseo.js";

export function pista(p, ctx) {
  const el = crear(`<section class="pista">
    <div class="ahora"><p class="marca-carta" data-modo>Preparando tu pista</p><h2 tabindex="-1" data-es data-foco>…</h2><p class="frase" lang="${p.lang}" data-txt></p></div>
    <div class="onda" aria-hidden="true"><b></b></div>
    <p class="nota" data-nota>Con pocos segundos basta. Luego bloquea el móvil: sigue sonando.</p>
    <div class="mandos-pista">
      <button type="button" class="fallo" data-fallo disabled>No me ha salido</button>
      <button type="button" class="play" data-play disabled aria-label="Sonar o parar">${icono("video")}</button>
      <button type="button" class="suave" data-fin>Acabar</button>
    </div>
  </section>`);
  const $ = (s) => el.querySelector(s), audio = new Audio();
  const ids = elegir(p.lang, p.min), falladas = new Set(), sacadas = new Set();
  let marcas = [], ahora = -1, acabado = false;

  montar(p.lang, ids, (k) => { $(".onda b").style.width = `${k * 100}%`; }).then((r) => {
    if (acabado) return;
    marcas = r.marcas;
    audio.src = URL.createObjectURL(r.blob);
    $("[data-play]").disabled = $("[data-fallo]").disabled = false;
    $("[data-modo]").textContent = `${plural(ids.length, "frase", "frases")} · ${reloj(r.seg)}`;
    $("[data-es]").textContent = "Lista";
    $(".onda b").style.width = "0";
    $("[data-nota]").textContent = "Te la digo en español, hay un hueco, la dices tú, y te la digo bien. Si no te sale, pulsa «siguiente» en los cascos: volverá antes.";
    audio.play().catch(() => { /* espera a que toques */ });
  }).catch(() => { $("[data-es]").textContent = "No he podido cargar las voces"; $("[data-nota]").textContent = "Hace falta conexión la primera vez. Después se quedan guardadas."; });

  function sigue() {
    if (acabado) return; // el reproductor avisa una vez más al pararse
    const t = audio.currentTime;
    const i = marcas.findLastIndex((m) => m.t <= t);
    $(".onda b").style.width = `${t / audio.duration * 100}%`;
    ctx.avance(Math.min(1, t / audio.duration));
    if (i < 0) return;
    const m = marcas[i], f = R.frase(m.id), seVe = m.sol === 0 || t >= m.sol;
    if (i !== ahora) {
      if (ahora >= 0 && marcas[ahora].modo !== "ensenar") sacadas.add(marcas[ahora].id);
      ahora = i;
      $("[data-es]").textContent = f.es;
      $("[data-modo]").textContent = m.modo === "ensenar" ? "Nueva: repite encima" : "Dila antes que yo";
      el.classList.toggle("marcada", falladas.has(m.id));
      if ("mediaSession" in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: f.es, artist: p.lang === "fr" ? "Francés, andando" : "Inglés, andando", artwork: [{ src: "iconos/icono-512.png", sizes: "512x512", type: "image/png" }] });
    }
    $("[data-txt]").textContent = seVe ? f.txt : "";
  }
  audio.ontimeupdate = sigue;
  audio.onplay = () => { el.dataset.suena = 1; $("[data-play]").innerHTML = icono("pausa"); };
  audio.onpause = () => { delete el.dataset.suena; $("[data-play]").innerHTML = icono("video"); };
  audio.onended = () => fin();

  const fallar = () => {
    if (ahora < 0) return;
    falladas.add(marcas[ahora].id);
    el.classList.add("marcada");
  };
  const alternar = () => (audio.paused ? audio.play() : audio.pause());
  $("[data-play]").onclick = alternar;
  $("[data-fallo]").onclick = () => { fallar(); avisar("Apuntada: vuelve antes"); };
  $("[data-fin]").onclick = () => fin();
  if ("mediaSession" in navigator) {
    const m = navigator.mediaSession;
    m.setActionHandler("play", () => audio.play()); m.setActionHandler("pause", () => audio.pause());
    m.setActionHandler("nexttrack", fallar);
    m.setActionHandler("previoustrack", () => { audio.currentTime = marcas[Math.max(0, ahora - (audio.currentTime - (marcas[ahora]?.t ?? 0) < 3 ? 1 : 0))]?.t ?? 0; });
  }

  function fin() {
    if (acabado) return;
    acabado = true;
    audio.pause();
    // Andando nadie comprueba si la has dicho bien: cuenta, pero menos que en un repaso con la pantalla.
    for (const id of ids) {
      if (falladas.has(id)) R.responder(id, 0);
      else if (sacadas.has(id)) R.responder(id, (R.estado(id)?.c ?? 0) >= 2 ? 1 : 2);
    }
    const n = new Set([...sacadas, ...falladas]).size;
    ctx.terminar({ ok: n ? 1 - falladas.size / n : undefined, n, dice: n ? `Andando: ${plural(n, "frase", "frases")}${falladas.size ? `, ${falladas.size} que ${falladas.size === 1 ? "vuelve" : "vuelven"} mañana` : ""}` : "" });
  }
  el.alSalir = () => {
    if (!acabado && sacadas.size) fin();
    acabado = true; audio.pause();
    if (audio.src) URL.revokeObjectURL(audio.src);
    if ("mediaSession" in navigator) { navigator.mediaSession.metadata = null; ["play", "pause", "nexttrack", "previoustrack"].forEach((a) => navigator.mediaSession.setActionHandler(a, null)); }
  };
  if (!ids.length) { $("[data-es]").textContent = "No hay frases para esta pista"; }
  return el;
}
