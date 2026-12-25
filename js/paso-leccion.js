// Una regla: verla, usarla enseguida y repetir solo lo fallado.

import { crear, icono, limpiar, formato, barajar, vibrar, plural } from "./piezas.js";
import { corregir, decir } from "./voz.js";
import * as R from "./repaso.js";
import { leccionDe } from "../contenido/indice.js";

// Un ejercicio con su hueco. alAcabar(como): "bien" | "tilde" | "mal"
export function ejercicio(g, x, alAcabar) {
  const [antes, despues] = x.frase.split("___");
  const el = crear(`<article class="carta ejercicio">
    <p class="frase hueca" lang="${g.lang}" tabindex="-1" data-foco>${limpiar(antes)}<b class="hueco">&nbsp;</b>${limpiar(despues)}</p>
    ${x.pista ? `<p class="aire">${formato(x.pista, g.lang)}</p>` : ""}
    ${x.opciones ? `<div class="opciones">${barajar(x.opciones).map((o) => `<button type="button" lang="${g.lang}">${limpiar(o)}</button>`).join("")}</div>`
      : `<form><input lang="${g.lang}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Lo que falta"><button class="principal">Comprobar</button></form>`}
    <div class="pie-ejercicio" aria-live="polite"></div></article>`);
  let hecho = false;
  const poner = (dicho) => {
    if (hecho) return;
    hecho = true;
    const como = corregir(dicho, x.bien), hueco = el.querySelector(".hueco");
    hueco.textContent = x.bien[0]; hueco.classList.add(como === "tilde" ? "tilde" : "bien");
    el.querySelectorAll(".opciones button").forEach((b) => { b.disabled = true; if (x.bien.includes(b.textContent)) b.classList.add("bien"); else if (b.textContent === dicho) b.classList.add("mal"); });
    el.querySelector("form")?.remove();
    if (como === "mal") vibrar(30);
    const dice = { bien: "Sí.", tilde: "Sí, pero mira la tilde.", mal: x.opciones ? "No." : `Tú: ${dicho || "nada"}.` }[como];
    const pie = el.querySelector(".pie-ejercicio");
    pie.innerHTML = `<p class="veredicto ${como}">${limpiar(dice)}${x.bien.length > 1 && como !== "bien" ? ` También vale: ${limpiar(x.bien.slice(1).join(", "))}.` : ""}</p><button type="button" class="principal">Sigue</button>`;
    const s = pie.querySelector("button"); s.onclick = () => alAcabar(como); s.focus({ preventScroll: true });
  };
  el.querySelector(".opciones")?.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) poner(b.textContent); });
  const form = el.querySelector("form");
  if (form) form.onsubmit = (e) => { e.preventDefault(); const v = form.querySelector("input").value.trim(); if (v) poner(v); };
  el.enfocar = () => { const i = el.querySelector("input"); if (i && !matchMedia("(pointer: coarse)").matches) i.focus({ preventScroll: true }); };
  return el;
}

export function leccion(p, ctx) {
  const g = leccionDe.get(p.id);
  const el = crear(`<section class="cartas"><div class="carta-hueco"></div></section>`), hueco = el.firstElementChild;
  const mios = R.erroresDe(g.id, g.lang).slice(0, 2).map(R.frase); // tus propios errores con esta regla
  const cola = barajar(g.ejercicios).map((x) => ({ x, primera: true }));
  let i = 0, bien = 0;
  const total = cola.length;

  function regla() {
    const c = crear(`<article class="carta regla">
      <h2 tabindex="-1" data-foco>${limpiar(g.titulo)}</h2>
      <p class="explica">${formato(g.regla, g.lang)}</p>
      <ul class="ejemplos">${g.ejemplos.map((e, k) => `<li><button type="button" data-e="${k}" lang="${g.lang}">${icono("oir")}<span>${limpiar(e)}</span></button></li>`).join("")}</ul>
      ${mios.length ? `<div class="mios"><h3>Tú dijiste</h3>${mios.map((f) => `<p>${limpiar(f.es.replace(/^No es /, ""))} <b lang="${g.lang}">${limpiar(f.txt)}</b></p>`).join("")}</div>` : ""}
      <p class="trampa">${formato(g.trampa, g.lang)}</p>
      <button type="button" class="principal">${plural(total, "hueco", "huecos")}</button></article>`);
    c.querySelector(".ejemplos").onclick = (e) => { const b = e.target.closest("button"); if (b) decir(g.lang, null, g.ejemplos[+b.dataset.e]); };
    c.querySelector(".principal").onclick = poner;
    hueco.replaceChildren(c);
  }
  function poner() {
    if (i >= cola.length) {
      const ok = bien / total;
      R.terminarLeccion(g.id, ok);
      mios.forEach((f) => R.responder(f.id, ok >= .8 ? 2 : 1));
      return ctx.terminar({ ok, n: total, dice: `${g.titulo}: ${bien} de ${total}${ok < .8 ? ". Vuelve en dos días" : ""}` });
    }
    ctx.avance(i / cola.length);
    const { x, primera } = cola[i];
    const c = ejercicio(g, x, (como) => {
      if (primera) { if (como !== "mal") bien++; else cola.push({ x, primera: false }); }
      i++; poner();
    });
    hueco.replaceChildren(c);
    c.enfocar();
  }
  regla();
  return el;
}
