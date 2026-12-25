// Pasos de sentarse: ver un vídeo con algo que buscar, y escribir como en el examen.

import { crear, icono, limpiar, formato, mandar, elegir, plural, enMovil, reloj } from "./piezas.js";
import { devolver, cazar } from "./devolver.js";
import { mensajes } from "./claude.js";
import { datos, guardar, dia, nuevoId } from "./datos.js";
import { videoDe, unidadDe } from "../contenido/indice.js";
import { plantillas } from "../contenido/plan.js";

export function video(p, ctx) {
  const v = videoDe.get(p.id);
  const el = crear(`<section class="video">
    <div class="cine"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?rel=0&hl=${v.lang}&cc_lang_pref=${v.lang}&playsinline=1" title="${limpiar(v.titulo)}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
    <div class="ficha">
      <h2 tabindex="-1" data-foco>${limpiar(v.titulo)}</h2>
      <p class="marca-carta">${limpiar(v.canal)} · ${v.min} min · <a href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Abrir en YouTube</a></p>
      <p class="explica">${limpiar(v.por)}</p>
      <div class="busca"><small>Busca</small><p>${limpiar(v.caza)}</p></div>
      <button type="button" class="principal">Visto</button>
    </div></section>`);
  const ficha = el.querySelector(".ficha");
  el.dataset.suena = 1;
  ficha.querySelector(".principal").onclick = () => {
    let n = 0;
    ctx.avance(.7);
    const c = crear(`<div class="ficha">
      ${v.dudas.length ? `<h2 tabindex="-1">Sin volver a verlo</h2><div class="dudas">${v.dudas.map((d) => { const [q, r] = d.split("|").map((x) => x.trim()); return `<details><summary>${formato(q, v.lang)}</summary><p>${formato(r, v.lang)}</p></details>`; }).join("")}</div>` : ""}
      <label class="campo"><span>${limpiar(v.caza)}</span><textarea rows="3" lang="${v.lang}" spellcheck="false" placeholder="${v.lang === "fr" ? "J'ai entendu…" : "I noticed…"}">${limpiar(datos.videos[v.id]?.caza ?? "")}</textarea></label>
      <h3>Quédate una frase</h3><ol class="cazadas"></ol><div data-cazar></div>
      <button type="button" class="principal">Sigue</button></div>`);
    c.querySelector("[data-cazar]").append(cazar(v.lang, "vídeo", (t) => { n++; c.querySelector(".cazadas").append(crear(`<li lang="${v.lang}">${limpiar(t)}</li>`)); }));
    c.querySelector(".principal").onclick = () => {
      datos.videos[v.id] = { u: dia(), caza: c.querySelector("textarea").value.trim() };
      guardar();
      ctx.terminar({ dice: `Visto: ${v.titulo}${n ? `. ${plural(n, "frase", "frases")} al repaso` : ""}` });
    };
    el.querySelector(".cine").remove(); // se recuerda sin tenerlo delante
    ficha.replaceWith(c);
    el.scrollIntoView({ block: "start" });
    c.querySelector("h2")?.focus({ preventScroll: true });
  };
  return el;
}

// ---------- Escribir ----------

const TAREAS = {
  fr: [["largo", "Texto", "Escribir", 120, 130, 30], ["corto", "Mensaje", "Contestar un mensaje", 50, 60, 15], ["mediar", "Mediación", "Mediar (oral y escrito)", 60, 70, 15]],
  en: [["largo", "Informe o artículo", "Informe o artículo", 180, 190, 40], ["corto", "Carta", "Carta o correo", 90, 100, 20], ["mediar", "Mediación", "Mediar", 100, 110, 15]],
};
const cuantas = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);

export function escribir(p, ctx) {
  const u = unidadDe.get(p.id), lang = u.lang, el = crear(`<section class="cartas"><div class="carta-hueco"></div></section>`);
  const id = nuevoId("x"), empieza = Date.now();
  let cual = lang === "fr" && u.n < 9 ? "corto" : "largo", nota;
  const c = crear(`<article class="carta regla escribe">
    ${elegir("tarea", TAREAS[lang].map(([k, t]) => [k, t]), cual, "Tarea")}
    <h2 tabindex="-1" data-foco lang="${lang}">${limpiar(u.mono.titulo)}</h2>
    <p class="marca-carta" data-pide></p>
    <details class="molde"><summary>El molde</summary><ol></ol></details>
    <div data-mediar hidden><button type="button" class="relieve fila-boton">${icono("claude")}<span><b>Pedirle el texto a Claude</b><small>Te da la situación y te corrige allí mismo</small></span></button></div>
    <textarea rows="9" lang="${lang}" spellcheck="false" aria-label="Tu texto" placeholder="${limpiar(u.mono.arranque)}"></textarea>
    <p class="cuenta"><b>0</b> <span></span></p>
    <button type="button" class="relieve fila-boton" data-mandar>${icono("claude")}<span><b>Que lo corrija Claude</b><small>${enMovil() ? "Se abre compartir: elige Claude" : "Se copia: pégalo en Claude"}</small></span></button>
    <div data-vuelta></div><button type="button" class="principal">Sigue</button></article>`);
  const area = c.querySelector("textarea"), tarea = () => TAREAS[lang].find((x) => x[0] === cual);
  const contar = () => {
    const n = cuantas(area.value), [, , , a, b] = tarea();
    c.querySelector(".cuenta b").textContent = n;
    c.querySelector(".cuenta span").textContent = `de ${a}–${b} palabras · ${reloj((Date.now() - empieza) / 1000)}`;
    c.querySelector(".cuenta").classList.toggle("bien", n >= a && n <= b * 1.1);
    ctx.avance(Math.min(.8, n / a * .8));
  };
  const salvar = () => {
    const t = area.value.trim();
    if (t) datos.textos[id] = { lang, tipo: cual, tema: u.mono.titulo, d: dia(), texto: t, ...(nota !== undefined && { nota }) };
    else delete datos.textos[id];
    guardar();
  };
  const pintar = () => {
    const [, , molde, a, b, min] = tarea(), m = plantillas.find((x) => x.lang === lang && x.tarea === molde);
    c.querySelector("[data-pide]").textContent = `${a}–${b} palabras · ${min} min en el examen`;
    c.querySelector(".molde ol").innerHTML = m.pasos.map((x) => `<li>${limpiar(x)}</li>`).join("");
    c.querySelector("[data-mediar]").hidden = cual !== "mediar"; c.querySelector("h2").hidden = cual === "mediar";
    contar();
  };
  c.onchange = (e) => { if (e.target.name === "tarea") { cual = e.target.value; pintar(); } };
  let lento;
  area.oninput = () => { contar(); clearTimeout(lento); lento = setTimeout(salvar, 1500); }; // se guarda solo mientras escribes
  c.querySelector("[data-mediar] button").onclick = () => mandar(mensajes.mediar(lang));
  c.querySelector("[data-mandar]").onclick = () => { salvar(); mandar(mensajes.escrito(lang, tarea()[2], u.mono.titulo, area.value.trim())); };
  c.querySelector("[data-vuelta]").append(devolver({ de: "Texto", alGuardar: (r) => { nota = r.nota; salvar(); } }));
  c.querySelector(":scope > .principal").onclick = () => { clearTimeout(lento); salvar(); const n = cuantas(area.value); ctx.terminar({ ok: nota === undefined ? undefined : nota / 100, dice: n ? `Has escrito ${plural(n, "palabra", "palabras")}` : "" }); };
  pintar();
  el.firstElementChild.append(c);
  el.alSalir = () => { clearTimeout(lento); if (area.value.trim()) salvar(); };
  return el;
}
