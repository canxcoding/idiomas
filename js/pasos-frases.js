// Pasos con frases sueltas: repasar, aprender nuevas, escribir de oído y separar italiano de francés.

import { crear, icono, limpiar, formato, barajar, vibrar, avisar, plural } from "./piezas.js";
import { decir, escuchar, entiende, comparar, corregirDictado, FALLOS } from "./voz.js";
import * as R from "./repaso.js";
import listaIntrusos from "../contenido/intrusos.js";

// Un botón de altavoz. Un toque: normal. Otro seguido: despacio.
export function altavoz(f, clase = "") {
  const b = crear(`<button type="button" class="altavoz ${clase}" aria-label="Oír en ${f.lang === "fr" ? "francés" : "inglés"}">${icono("oir")}</button>`);
  let veces = 0, reloj;
  b.onclick = async () => {
    clearTimeout(reloj);
    b.classList.add("suena");
    await decir(f.lang, f.id, f.txt, veces++ % 2 ? .72 : 1);
    b.classList.remove("suena");
    reloj = setTimeout(() => { veces = 0; }, 4000);
  };
  return b;
}
export const pintarPartes = (partes) => partes.map((x) => `<span class="${x.como ?? (x.bien ? "bien" : "mal")}">${limpiar(x.p)}</span>`).join(" ");

// Micrófono para una frase. Al acabar llama a alOir({ partes, nota, texto }).
export function micro(f, alOir) {
  const b = crear(`<button type="button" class="micro" aria-label="Decirla y que la entienda">${icono("hablar")}</button>`);
  let m;
  b.onclick = async () => {
    if (m) return m.parar();
    b.classList.add("graba");
    m = escuchar(f.lang, {});
    const { texto, fallo } = await m.listo;
    m = null; b.classList.remove("graba");
    if (!b.isConnected) return;
    if (texto) alOir({ texto, ...comparar(f.txt, texto, f.lang) });
    else avisar(FALLOS[fallo] ?? "No te he oído. Acércate y prueba otra vez");
  };
  b.parar = () => m?.parar();
  return b;
}

// ---------- Repasar ----------

export function repaso(p, ctx) {
  const el = crear(`<section class="cartas"><div class="carta-hueco"></div></section>`), hueco = el.firstElementChild;
  const cola = p.ids.map(R.frase).filter(Boolean);
  let total = cola.length, i = 0, suma = 0, contadas = 0;
  const repetidas = new Set();
  if (!total) { setTimeout(() => ctx.terminar({})); return el; }

  function poner() {
    if (i >= cola.length) return ctx.terminar({ ok: contadas ? suma / contadas : undefined, n: contadas, dice: contadas ? `${plural(contadas, "frase repasada", "frases repasadas")}` : "" });
    ctx.avance(i / cola.length);
    const f = cola[i], error = f.de === "error";
    const c = crear(`<article class="carta">
      <p class="marca-carta">${error ? "Un error tuyo" : R.estado(f.id)?.f >= 4 ? "Esta se resiste" : ""}</p>
      <h2 class="cue" tabindex="-1" data-foco>${limpiar(f.es)}</h2>
      <p class="aire" data-aire>${error ? "Dila bien." : "Dila en voz alta."}</p>
      <div class="cara" hidden><p class="frase" lang="${f.lang}">${limpiar(f.txt)}</p>${f.nota ? `<p class="nota">${formato(f.nota)}</p>` : ""}</div>
      <div class="oido-hueco"></div>
      <div class="pie-carta"></div>
    </article>`);
    const pie = c.querySelector(".pie-carta"), aire = c.querySelector("[data-aire]"), cara = c.querySelector(".cara");
    let vuelta = false, propuesta = null;

    const contestar = (n) => {
      vibrar();
      const primera = !repetidas.has(f.id);
      if (primera) { R.responder(f.id, n); suma += [0, .5, 1, 1][n]; contadas++; }
      if (n === 0 && primera) { repetidas.add(f.id); cola.splice(Math.min(cola.length, i + 4), 0, f); } // vuelve en un rato
      c.dataset.sale = n; i++;
      setTimeout(poner, 170);
    };
    const girar = () => {
      if (vuelta) return;
      vuelta = true;
      cara.hidden = false; aire.hidden = true; c.classList.add("vuelta");
      const oir = altavoz(f, "grande-oir");
      const h = c.querySelector(".oido-hueco"); h.replaceChildren(oir);
      if (R.estado(f.id)?.f >= 4) {
        const ayuda = crear(`<button type="button" class="suave">${icono("pista")} Un truco de Claude</button>`);
        ayuda.onclick = async () => { const [{ mensajes }, { mandar }] = await Promise.all([import("./claude.js"), import("./piezas.js")]); mandar(mensajes.frase(f)); };
        h.append(ayuda);
      }
      decir(f.lang, f.id, f.txt);
      pie.innerHTML = `<button type="button" data-n="0">No</button><button type="button" data-n="1">Casi</button><button type="button" data-n="2">Sí</button>`;
      pie.className = "pie-carta tres";
      if (propuesta !== null) pie.querySelector(`[data-n="${propuesta}"]`).classList.add("sugerida");
      pie.onclick = (e) => { const b = e.target.closest("[data-n]"); if (b) contestar(+b.dataset.n); };
      c.contestar = contestar;
    };
    const ver = crear(`<button type="button" class="principal">Ver</button>`);
    ver.onclick = girar;
    pie.append(ver);
    if (entiende) pie.prepend(micro(f, ({ partes, nota }) => {
      propuesta = nota >= .85 ? 2 : nota >= .55 ? 1 : 0;
      girar();
      c.querySelector(".frase").innerHTML = pintarPartes(partes);
    }));
    c.girar = girar;
    hueco.replaceChildren(c);
    c.querySelector("h2").focus({ preventScroll: true });
  }
  const teclas = (e) => {
    if (e.target.matches("input, textarea")) return;
    const c = hueco.firstElementChild;
    if ((e.key === " " || e.key === "Enter") && !c.classList.contains("vuelta") && !e.target.matches("button")) { e.preventDefault(); c.girar(); }
    else if (c.contestar && "123".includes(e.key)) c.contestar(+e.key - 1);
  };
  addEventListener("keydown", teclas);
  el.alSalir = () => removeEventListener("keydown", teclas);
  setTimeout(poner);
  return el;
}

// ---------- Frases nuevas ----------
// De tres en tres: primero oyes y repites, y enseguida las sacas tú. Sacarlas es lo que las fija.

export function nuevas(p, ctx) {
  const el = crear(`<section class="cartas"><div class="carta-hueco"></div></section>`), hueco = el.firstElementChild;
  const todas = p.ids.map(R.frase).filter((f) => f && !R.estado(f.id));
  if (!todas.length) { setTimeout(() => ctx.terminar({})); return el; }
  const plan = [];
  for (let i = 0; i < todas.length; i += 3) {
    const grupo = todas.slice(i, i + 3);
    grupo.forEach((f) => plan.push({ f, modo: "oir" }));
    barajar(grupo).forEach((f) => plan.push({ f, modo: "sacar" }));
  }
  const sabidas = new Set(), falladas = new Set();
  let i = 0;

  function poner() {
    while (plan[i] && sabidas.has(plan[i].f.id)) i++;
    if (i >= plan.length) return ctx.terminar({ ok: 1 - falladas.size / todas.length, n: todas.length, dice: `${plural(todas.length - sabidas.size, "frase nueva", "frases nuevas")}${sabidas.size ? ` y ${sabidas.size} que ya sabías` : ""}` });
    ctx.avance(i / plan.length);
    const { f, modo } = plan[i];
    modo === "oir" ? ensenar(f) : sacar(f);
    hueco.querySelector("[data-foco]")?.focus({ preventScroll: true });
  }

  function ensenar(f) {
    const c = crear(`<article class="carta vuelta nueva">
      <p class="marca-carta">Escucha y repite encima</p>
      <p class="frase" lang="${f.lang}" tabindex="-1" data-foco>${limpiar(f.txt)}</p>
      <p class="cue chica">${limpiar(f.es)}</p>
      ${f.nota ? `<p class="nota">${formato(f.nota)}</p>` : ""}
      <div class="oido-hueco"></div>
      <div class="pie-carta"><button type="button" class="suave" data-ya>Ya me la sé</button><button type="button" class="principal">Sigue</button></div>
    </article>`);
    const h = c.querySelector(".oido-hueco");
    h.append(altavoz(f, "grande-oir"));
    if (entiende) h.append(micro(f, ({ partes, nota }) => { c.querySelector(".frase").innerHTML = pintarPartes(partes); if (nota > .9) vibrar(20); }));
    c.querySelector(".principal").onclick = () => { i++; poner(); };
    c.querySelector("[data-ya]").onclick = () => { sabidas.add(f.id); R.responder(f.id, 3); i++; poner(); };
    hueco.replaceChildren(c);
    decir(f.lang, f.id, f.txt);
  }

  function sacar(f) {
    const c = crear(`<article class="carta">
      <p class="marca-carta">Ahora tú</p>
      <h2 class="cue" tabindex="-1" data-foco>${limpiar(f.es)}</h2>
      <p class="aire" data-aire lang="${f.lang}">${limpiar(f.txt.split(" ")[0])}…</p>
      <div class="cara" hidden><p class="frase" lang="${f.lang}">${limpiar(f.txt)}</p></div>
      <div class="oido-hueco"></div>
      <div class="pie-carta"><button type="button" class="principal">Ver</button></div>
    </article>`);
    const pie = c.querySelector(".pie-carta");
    const girar = () => {
      c.querySelector(".cara").hidden = false; c.querySelector("[data-aire]").hidden = true; c.classList.add("vuelta");
      c.querySelector(".oido-hueco").replaceChildren(altavoz(f, "grande-oir"));
      decir(f.lang, f.id, f.txt);
      pie.className = "pie-carta dos";
      pie.innerHTML = `<button type="button" data-n="0">Otra vez</button><button type="button" data-n="2">Me sale</button>`;
      pie.onclick = (e) => {
        const b = e.target.closest("[data-n]"); if (!b) return;
        if (+b.dataset.n === 0) { if (!falladas.has(f.id)) { falladas.add(f.id); plan.splice(Math.min(plan.length, i + 3), 0, { f, modo: "sacar" }); } else R.responder(f.id, 0); }
        else R.responder(f.id, falladas.has(f.id) ? 1 : 2);
        i++; poner();
      };
    };
    pie.querySelector(".principal").onclick = girar;
    if (entiende) pie.prepend(micro(f, ({ partes, nota }) => { girar(); c.querySelector(".frase").innerHTML = pintarPartes(partes); pie.querySelector(`[data-n="${nota >= .75 ? 2 : 0}"]`).classList.add("sugerida"); }));
    hueco.replaceChildren(c);
  }
  setTimeout(poner);
  return el;
}

// ---------- Escribir de oído ----------

export function dictado(p, ctx) {
  const el = crear(`<section class="cartas"><div class="carta-hueco"></div></section>`), hueco = el.firstElementChild;
  const conVoz = (f) => f.unidad; // las tuyas no traen grabación
  const dichas = R.vistas(p.lang).filter(conVoz), otras = R.nuevas(p.lang, 8);
  const frases = barajar(dichas).sort((a, b) => R.estado(a.id).c - R.estado(b.id).c).slice(0, 12);
  const elegidas = [...barajar(frases).slice(0, p.n ?? 4), ...otras].slice(0, p.n ?? 4);
  let i = 0; const notas = [];

  function poner() {
    if (i >= elegidas.length) {
      const ok = notas.reduce((a, b) => a + b, 0) / notas.length;
      R.terminarDictado(p.lang, ok, notas.length);
      return ctx.terminar({ ok, n: notas.length, dice: `De oído: ${Math.round(ok * 100)} % de las palabras` });
    }
    ctx.avance(i / elegidas.length);
    const f = elegidas[i];
    const c = crear(`<article class="carta">
      <p class="marca-carta">Escribe lo que oigas</p>
      <div class="oido-hueco"></div>
      <form><textarea rows="3" lang="${f.lang}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Lo que oyes"></textarea><div class="pie-carta"><button class="principal">Comprobar</button></div></form>
    </article>`);
    const oir = altavoz(f, "grande-oir"), lento = crear(`<button type="button" class="suave">${icono("lento")} Despacio</button>`);
    lento.onclick = () => decir(f.lang, f.id, f.txt, .68);
    c.querySelector(".oido-hueco").append(oir, lento);
    c.querySelector("textarea").onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); c.querySelector("form").requestSubmit(); } };
    c.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const t = c.querySelector("textarea").value;
      if (!t.trim()) return oir.click();
      const { partes, nota } = corregirDictado(f.txt, t);
      notas.push(nota);
      e.target.replaceWith(crear(`<div><p class="frase" lang="${f.lang}">${pintarPartes(partes)}</p><p class="cue chica">${limpiar(f.es)}</p>
        ${partes.some((x) => x.como === "tilde") ? `<p class="nota">En amarillo, solo falla la tilde.</p>` : ""}
        <div class="pie-carta"><button type="button" class="principal">Sigue</button></div></div>`));
      c.classList.add("vuelta");
      const s = c.querySelector(".principal"); s.onclick = () => { i++; poner(); }; s.focus({ preventScroll: true });
    };
    hueco.replaceChildren(c);
    decir(f.lang, f.id, f.txt);
    if (!matchMedia("(pointer: coarse)").matches) c.querySelector("textarea").focus({ preventScroll: true });
  }
  setTimeout(poner);
  return el;
}

// ---------- Italiano fuera ----------

export function intrusos(p, ctx) {
  const el = crear(`<section class="cartas"><div class="carta-hueco"></div></section>`), hueco = el.firstElementChild;
  const rondas = barajar(listaIntrusos).slice(0, 12), mias = R.erroresDe("italiano", "fr").slice(0, 3).map(R.frase);
  let i = 0, bien = 0;
  const poner = () => {
    ctx.avance(i / rondas.length);
    if (i >= rondas.length) {
      mias.forEach((f) => R.responder(f.id, bien / rondas.length >= .8 ? 2 : 1));
      return ctx.terminar({ ok: bien / rondas.length, n: rondas.length, dice: `Francés sin italiano: ${bien} de ${rondas.length}` });
    }
    const r = rondas[i];
    const c = crear(`<article class="carta duelo"><p class="marca-carta">En francés, rápido</p><h2 class="cue" tabindex="-1" data-foco>${limpiar(r.es)}</h2>
      <div class="opciones">${barajar([r.fr, r.it]).map((x) => `<button type="button" lang="fr">${limpiar(x)}</button>`).join("")}</div></article>`);
    c.querySelector(".opciones").onclick = (e) => {
      const b = e.target.closest("button"); if (!b || c.dataset.ya) return;
      c.dataset.ya = 1;
      const ok = b.textContent === r.fr;
      if (ok) bien++; else vibrar(30);
      c.querySelectorAll(".opciones button").forEach((x) => x.classList.add(x.textContent === r.fr ? "bien" : "mal"));
      i++; setTimeout(poner, ok ? 380 : 1300);
    };
    hueco.replaceChildren(c);
  };
  setTimeout(poner);
  return el;
}
