// Pasos de abrir la boca: sonidos, escenas, monólogos, Claude y la llamada con alguien francés.

import { crear, icono, limpiar, formato, barajar, vibrar, avisar, mandar, reloj, plural, elegir, enMovil } from "./piezas.js";
import { decir, callar, escuchar, entiende, graba, grabar, oirVoz, guardarVoz, leerVoz, medirVocal, FALLOS } from "./voz.js";
import { altavoz, micro, pintarPartes } from "./pasos-frases.js";
import { devolver, cazar } from "./devolver.js";
import { mensajes } from "./claude.js";
import { datos, guardar, dia, nuevoId, corta } from "./datos.js";
import * as R from "./repaso.js";
import { sonidoDe, dialogoDe, unidadDe, unidades } from "../contenido/indice.js";

const carta = (html, clase = "") => crear(`<article class="carta ${clase}">${html}</article>`);
const base = () => { const el = crear(`<section class="cartas"><div class="carta-hueco"></div></section>`); return [el, el.firstElementChild]; };
const permiso = (e) => avisar(e?.name === "NotAllowedError" ? "El navegador no tiene permiso para el micrófono" : "No puedo usar el micrófono ahora");

// ---------- Un sonido ----------

export function sonido(p, ctx) {
  const s = sonidoDe.get(p.id), [el, hueco] = base();
  const frases = s.frases.map((t, i) => { const [txt, fija] = t.split("|").map((x) => x.trim()); return { id: `${s.id}-f${i}`, lang: s.lang, txt, fija }; });
  const pares = (s.pares ?? []).map((t, i) => t.split("/").map((x, j) => ({ id: `${s.id}-p${i}${"ab"[j]}`, lang: s.lang, txt: x.trim() })));
  const rondas = barajar([...pares, ...pares].slice(0, 6)), notas = [];
  const total = 1 + frases.length + rondas.length;
  let apagar = null, bien = 0;

  function explica() {
    const c = carta(`<p class="simbolo" lang="${s.lang}">${limpiar(s.simbolo)}</p><h2 tabindex="-1" data-foco>${limpiar(s.nombre)}</h2>
      <p class="explica">${formato(s.como, s.lang)}</p><p class="trampa">${formato(s.trampa, s.lang)}</p>
      ${s.id === "s-u" && graba ? `<div class="medidor" hidden><div class="escala"><b>ou</b><i><em></em></i><b>u</b></div><small>Alarga la vocal. Es orientativo: mide la forma de tu boca, no tu acento.</small></div><button type="button" class="suave" data-medir>${icono("sonido")} Verlo en tu voz</button>` : ""}
      <button type="button" class="principal">A decirlo</button>`, "regla");
    const m = c.querySelector("[data-medir]");
    if (m) m.onclick = async () => {
      if (apagar) { apagar(); apagar = null; m.innerHTML = `${icono("sonido")} Verlo en tu voz`; return; }
      try {
        let v = .5;
        const punto = c.querySelector(".escala em");
        apagar = await medirVocal((x) => { if (x !== null) v += (x - v) * .16; punto.style.left = `${v * 100}%`; punto.style.opacity = x === null ? .3 : 1; });
        c.querySelector(".medidor").hidden = false; m.innerHTML = `${icono("cerrar")} Parar`;
      } catch (e) { permiso(e); }
    };
    c.querySelector(".principal").onclick = () => { apagar?.(); apagar = null; decirla(0); };
    hueco.replaceChildren(c);
  }

  function decirla(i) {
    if (i >= frases.length) return rondas.length ? oido(0) : acabar();
    ctx.avance((1 + i) / total);
    const f = frases[i];
    const c = carta(`<p class="marca-carta">${formato(f.fija ?? "")}</p><p class="frase" lang="${f.lang}" tabindex="-1" data-foco>${limpiar(f.txt)}</p>
      <div class="oido-hueco"></div><div data-ab></div><div class="pie-carta"><button type="button" class="principal">Sigue</button></div>`, "vuelta");
    const h = c.querySelector(".oido-hueco");
    h.append(altavoz(f, "grande-oir"));
    if (entiende) h.append(micro(f, ({ partes, nota }) => { notas.push(nota); c.querySelector(".frase").innerHTML = pintarPartes(partes); }));
    if (graba) h.append(comparador(f));
    c.querySelector(".principal").onclick = () => decirla(i + 1);
    hueco.replaceChildren(c);
    decir(f.lang, f.id, f.txt);
  }

  function oido(i) {
    if (i >= rondas.length) return acabar();
    ctx.avance((1 + frases.length + i) / total);
    const par = rondas[i], buena = par[Math.random() < .5 ? 0 : 1];
    const c = carta(`<p class="marca-carta">¿Cuál oyes?</p><div class="oido-hueco"></div><div class="opciones altas">${par.map((x) => `<button type="button" lang="${x.lang}">${limpiar(x.txt)}</button>`).join("")}</div>`, "duelo");
    c.querySelector(".oido-hueco").append(altavoz(buena, "grande-oir"));
    c.querySelector(".opciones").onclick = async (e) => {
      const b = e.target.closest("button"); if (!b || c.dataset.ya) return;
      c.dataset.ya = 1;
      const ok = b.textContent === buena.txt;
      if (ok) bien++; else vibrar(30);
      c.querySelectorAll(".opciones button").forEach((x) => x.classList.add(x.textContent === buena.txt ? "bien" : "mal"));
      if (!ok) for (const x of par) await decir(x.lang, x.id, x.txt); // al fallar, los dos seguidos: ahí se oye la diferencia
      setTimeout(() => c.isConnected && oido(i + 1), ok ? 500 : 300);
    };
    hueco.replaceChildren(c);
    decir(buena.lang, buena.id, buena.txt);
  }

  function acabar() {
    const v = [...(rondas.length ? [bien / rondas.length] : []), ...(notas.length ? [notas.reduce((a, b) => a + b, 0) / notas.length] : [])];
    const ok = v.length ? v.reduce((a, b) => a + b, 0) / v.length : .7;
    R.terminarSonido(s.id, ok);
    ctx.terminar({ ok, dice: rondas.length ? `${s.nombre}: distingues ${bien} de ${rondas.length}` : `${s.nombre}, practicado` });
  }
  explica();
  el.alSalir = () => apagar?.();
  return el;
}

// Grabarte y oírte pegado al original. Es donde de verdad notas la diferencia.
function comparador(f) {
  const b = crear(`<button type="button" class="suave ab" aria-label="Grabarte y comparar">${icono("pasar")}<span>Comparar</span></button>`);
  let g;
  b.onclick = async () => {
    if (g) {
      const { blob } = await g.parar(); g = null;
      b.classList.remove("graba"); b.lastElementChild.textContent = "Original…";
      await decir(f.lang, f.id, f.txt); b.lastElementChild.textContent = "Tú…"; await oirVoz(blob);
      if (b.isConnected) b.lastElementChild.textContent = "Otra vez";
      return;
    }
    try { g = await grabar(); b.classList.add("graba"); b.lastElementChild.textContent = "Dila y toca"; } catch (e) { permiso(e); }
  };
  return b;
}

// ---------- Una escena ----------

export function escena(p, ctx) {
  const d = dialogoDe.get(p.id), notas = [];
  const el = crear(`<section class="escena"><header><h2 tabindex="-1" data-foco>${limpiar(d.titulo)}</h2><p>${limpiar(d.donde)}</p></header><div class="hilo" aria-live="polite"></div><div class="turno"></div></section>`);
  const hilo = el.querySelector(".hilo"), turno = el.querySelector(".turno");
  let i = 0;
  const abajo = () => { hilo.scrollTop = hilo.scrollHeight; };

  async function sigue() {
    if (i >= d.turnos.length) {
      const ok = notas.reduce((a, b) => a + b, 0) / notas.length;
      R.terminarEscena(d.id, ok);
      turno.innerHTML = `<button type="button" class="principal">Escena hecha</button>`;
      turno.firstElementChild.onclick = () => ctx.terminar({ ok, dice: `Escena: ${d.titulo}` });
      return;
    }
    ctx.avance(i / d.turnos.length);
    const t = d.turnos[i], n = i, id = `${d.id}-${n}`;
    if (t.el) {
      const b = crear(`<div class="bocadillo el"><div class="tapada"><p lang="${d.lang}">${limpiar(t.el)}</p></div></div>`);
      b.prepend(altavoz({ id, lang: d.lang, txt: t.el }));
      hilo.append(b); abajo();
      const leer = crear(`<button type="button" class="suave">Leerlo</button>`);
      leer.onclick = () => { b.classList.add("leida"); leer.remove(); };
      b.querySelector(".tapada").append(leer);
      turno.innerHTML = `<p class="aire">Escucha…</p>`;
      await decir(d.lang, id, t.el);
      if (!el.isConnected) return;
      i++; sigue();
      return;
    }
    turno.innerHTML = `<p class="te-toca">${limpiar(t.yo)}</p><form><input lang="${d.lang}" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Dilo, o escríbelo" aria-label="Tu respuesta"><button type="submit" class="redondo relieve" aria-label="Contestar">${icono("sigue")}</button></form><button type="button" class="suave" data-ayuda>${icono("pista")} No me sale</button>`;
    const form = turno.querySelector("form"), campo = form.querySelector("input");
    const contestar = (dicho, sinAyuda = true) => {
      const b = crear(`<div class="bocadillo yo">${dicho ? `<p lang="${d.lang}">${limpiar(dicho)}</p>` : ""}<div class="modelo"><p lang="${d.lang}">${limpiar(t.ej)}</p><small>Una manera de decirlo</small></div></div>`);
      b.querySelector(".modelo").prepend(altavoz({ id, lang: d.lang, txt: t.ej }));
      hilo.append(b); abajo();
      const seguir = (v) => { notas.push(v); i++; sigue(); };
      if (!sinAyuda) { decir(d.lang, id, t.ej); turno.innerHTML = `<button type="button" class="principal">La repito y sigo</button>`; turno.firstElementChild.onclick = () => seguir(.4); return; }
      turno.innerHTML = `<div class="pie-carta tres"><button type="button" data-v=".2">No tenía nada que ver</button><button type="button" data-v=".6">Más o menos</button><button type="button" data-v="1">Se entiende</button></div>`;
      turno.onclick = (e) => { const x = e.target.closest("[data-v]"); if (x) { turno.onclick = null; seguir(+x.dataset.v); } };
    };
    form.onsubmit = (e) => { e.preventDefault(); if (campo.value.trim()) contestar(campo.value.trim()); };
    turno.querySelector("[data-ayuda]").onclick = () => contestar("", false);
    if (entiende) {
      const m = crear(`<button type="button" class="micro" aria-label="Contestar hablando">${icono("hablar")}</button>`);
      let oye;
      m.onclick = async () => {
        if (oye) return oye.parar();
        m.classList.add("graba");
        oye = escuchar(d.lang, { alOir: (x) => { campo.value = x; } });
        const r = await oye.listo; oye = null; m.classList.remove("graba");
        if (!m.isConnected) return;
        if (r.texto) contestar(r.texto); else avisar(FALLOS[r.fallo] ?? "No te he oído");
      };
      form.prepend(m);
    }
    abajo();
  }
  setTimeout(sigue, 500);
  return el;
}

// ---------- Un monólogo ----------

const META = (u) => (u.lang === "en" ? 210 : { A1: 45, A2: 90, B1: 150 }[u.nivel]);

export function mono(p, ctx) {
  const u = unidadDe.get(p.id), m = u.mono, meta = META(u), [el, hueco] = base();
  let modo = p.fijo || !entiende ? "voz" : datos.ajustes.mono ?? "texto";
  if (modo === "voz" && !graba) modo = "texto";
  let parar = null, cortar = null; // parar: has acabado tú. cortar: te vas a mitad

  function preparar() {
    const c = carta(`<p class="marca-carta">${reloj(meta)} · sin leer</p><h2 class="${m.titulo.length > 34 ? "larga" : ""}" lang="${u.lang}" tabindex="-1" data-foco>${limpiar(m.titulo)}</h2>
      <ul class="puntos">${m.puntos.map((x) => `<li>${limpiar(x)}</li>`).join("")}</ul>
      <p class="arranque" lang="${u.lang}">${limpiar(m.arranque)}</p>
      ${!p.fijo && entiende && graba ? elegir("modo", [["texto", "Pasarlo a texto"], ["voz", "Grabar mi voz"]], modo, "Qué guardo") + `<p class="nota" data-modo></p>` : ""}
      <button type="button" class="principal">${icono("hablar")} Hablar</button>
      ${p.fijo ? "" : `<button type="button" class="suave" data-no>Ahora no puedo hablar</button>`}`, "regla");
    const dicho = () => { const n = c.querySelector("[data-modo]"); if (n) n.textContent = modo === "texto" ? "Para que Claude te corrija lo que dices. Lo entiende el navegador, con los servidores de Google." : "Para oírte y comparar dentro de un mes. Se queda en este dispositivo."; };
    dicho();
    c.onchange = (e) => { if (e.target.name === "modo") { modo = e.target.value; datos.ajustes.mono = modo; guardar(); dicho(); } };
    c.querySelector(".principal").onclick = hablar;
    c.querySelector("[data-no]")?.addEventListener("click", () => ctx.terminar({}));
    hueco.replaceChildren(c);
  }

  async function hablar() {
    const c = carta(`<h2 class="chica" lang="${u.lang}">${limpiar(m.titulo)}</h2>
      <div class="anillo"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92"/><circle class="va" cx="100" cy="100" r="92" pathLength="100"/></svg><i></i><b role="timer">0:00</b></div>
      <ul class="puntos">${m.puntos.map((x) => `<li>${limpiar(x)}</li>`).join("")}</ul>
      <p class="vivo" lang="${u.lang}"></p>
      <button type="button" class="principal">Ya está</button>`, "hablando");
    const anillo = c.querySelector(".anillo"), hora = c.querySelector("b"), vivo = c.querySelector(".vivo");
    let g, o, cerrojo;
    try {
      if (modo === "voz") g = await grabar((n) => anillo.style.setProperty("--voz", n.toFixed(2)));
      else { o = escuchar(u.lang, { largo: true, alOir: (x) => { vivo.textContent = x.slice(-150); anillo.style.setProperty("--voz", .3 + Math.random() * .5); } }); cerrojo = await navigator.wakeLock?.request("screen").catch(() => null); }
    } catch (e) { return permiso(e); }
    hueco.replaceChildren(c);
    const empieza = Date.now(), cuenta = setInterval(() => {
      const s = (Date.now() - empieza) / 1000;
      hora.textContent = reloj(s); anillo.style.setProperty("--k", Math.min(100, s / meta * 100)); anillo.classList.toggle("cumplido", s >= meta);
      ctx.avance(Math.min(.8, s / meta * .8));
    }, 250);
    const acabar = async () => {
      if (!parar) return;
      parar = null; clearInterval(cuenta); cerrojo?.release();
      const seg = Math.round((Date.now() - empieza) / 1000);
      if (g) { const { blob } = await g.parar(); return conVoz(blob, seg); }
      c.querySelector(".principal").disabled = true;
      o.parar(); const r = await o.listo;
      if (r.texto) conTexto(r.texto, seg); else { avisar(FALLOS[r.fallo] ?? "No te he oído"); preparar(); }
    };
    parar = acabar;
    cortar = async () => { // lo que llevabas dicho no se pierde
      clearInterval(cuenta); cerrojo?.release();
      const seg = Math.round((Date.now() - empieza) / 1000);
      if (g) { const { blob } = await g.parar(); if (seg >= 10) await salvarVoz(blob, seg).catch(() => {}); }
      else { o.parar(); const { texto } = await o.listo; if (texto) salvarTexto(texto, seg); }
    };
    c.querySelector(".principal").onclick = acabar;
    o?.listo.then((r) => { if (parar && r.fallo) acabar(); }); // sin permiso o sin red: no dejarte hablando solo
  }

  function salvarTexto(texto, seg) {
    const id = nuevoId("x");
    datos.textos[id] = { lang: u.lang, tipo: "mono", tema: m.titulo, d: dia(), seg, texto };
    guardar();
    return id;
  }
  async function salvarVoz(blob, seg) {
    const id = nuevoId("v");
    await guardarVoz(id, blob);
    datos.grabaciones[id] = { lang: u.lang, tema: m.titulo, d: dia(), seg, ...(p.fijo && { fijo: p.fijo }) };
    guardar();
    return id;
  }

  function conTexto(texto, seg) {
    const id = salvarTexto(texto, seg), n = texto.split(/\s+/).length;
    const c = carta(`<p class="marca-carta">${reloj(seg)} · ${plural(n, "palabra", "palabras")} · ${Math.round(n / (seg / 60))} por minuto</p>
      <textarea rows="7" lang="${u.lang}" spellcheck="false" aria-label="Lo que has dicho">${limpiar(texto)}</textarea>
      <button type="button" class="relieve fila-boton" data-mandar>${icono("claude")}<span><b>Que lo corrija Claude</b><small>${enMovil() ? "Se abre compartir: elige Claude" : "Se copia: pégalo en Claude"}</small></span></button>
      <div data-vuelta></div><button type="button" class="principal">Sigue</button>`, "regla");
    const area = c.querySelector("textarea");
    area.onchange = () => { datos.textos[id].texto = area.value; guardar(); };
    c.querySelector("[data-mandar]").onclick = () => mandar(mensajes.hablado(u.lang, m.titulo, area.value, seg));
    let nota;
    c.querySelector("[data-vuelta]").append(devolver({ de: "Monólogo", alGuardar: (r) => { nota = r.nota; if (nota !== undefined) { datos.textos[id].nota = nota; guardar(); } } }));
    c.querySelector(":scope > .principal").onclick = () => ctx.terminar({ ok: nota === undefined ? undefined : nota / 100, dice: `Has hablado ${reloj(seg)}, ${n} palabras` });
    hueco.replaceChildren(c);
  }

  async function conVoz(blob, seg) {
    let id;
    try { id = await salvarVoz(blob, seg); } catch { avisar("No hay sitio para guardar la grabación"); }
    const vieja = Object.entries(datos.grabaciones).filter(([k, v]) => v.lang === u.lang && k !== id).sort((a, b) => (a[1].d < b[1].d ? -1 : 1))[0];
    const c = carta(`<p class="marca-carta">${id ? "Guardada" : "Sin guardar"} · ${reloj(seg)}</p><h2 class="chica" lang="${u.lang}">${limpiar(m.titulo)}</h2>
      <div class="dos-voces"><button type="button" class="relieve fila-boton" data-yo>${icono("video")}<span><b>Hoy</b><small>Oírme</small></span></button>${vieja ? `<button type="button" class="relieve fila-boton" data-antes>${icono("video")}<span><b>${corta(vieja[1].d)}</b><small>Tu primera</small></span></button>` : ""}</div>
      <p class="nota">Óyete una vez y busca una sola cosa: ${u.lang === "fr" ? "¿la **u** de *tu* suena distinta de la **ou** de *tout*?" : "¿la **r** final desaparece? *Car*, *more*, *year*."}</p>
      <button type="button" class="principal">Sigue</button>`, "regla");
    c.querySelector(".nota").innerHTML = formato(c.querySelector(".nota").textContent, u.lang);
    c.querySelector("[data-yo]").onclick = () => oirVoz(blob);
    c.querySelector("[data-antes]")?.addEventListener("click", async () => { const b = await leerVoz(vieja[0]); b ? oirVoz(b) : avisar("Esa grabación está en tu otro dispositivo"); });
    c.querySelector(".principal").onclick = () => { callar(); ctx.terminar({ voz: id, dice: `Has hablado ${reloj(seg)}${id ? ". Guardado" : ""}` }); };
    hueco.replaceChildren(c);
  }
  preparar();
  el.alSalir = () => { if (parar) { parar = null; cortar?.(); } callar(); };
  return el;
}

// ---------- Claude por voz ----------

export function claude(p, ctx) {
  const u = ctx.unidad, [el, hueco] = base();
  const puede = p.lang === "en" || u.n >= 13; // debatir tiene sentido con nivel para matizar
  let tipo = "conversar", nota;
  const c = carta(`<h2 tabindex="-1" data-foco>Hablar con Claude</h2><p class="marca-carta" lang="${u.lang}">${limpiar(u.mono.titulo)}</p>
    ${puede ? elegir("tipo", [["conversar", "Conversación"], ["debate", "Que me lleve la contraria"], ["mediar", "Mediación"]], tipo, "Qué hacemos") : ""}
    <ol class="numerada">
      <li><button type="button" class="relieve fila-boton" data-mandar>${icono("claude")}<span><b>Mandarle el encargo</b><small>Ya sabe tu nivel, tus frases y lo que llevas flojo</small></span></button></li>
      <li><p>Allí, activa la voz y habla. ${p.lang === "fr" ? "La primera vez, pon el idioma de la voz en francés: Ajustes, Voz." : "La primera vez, elige una voz británica: Ajustes, Voz."}</p></li>
      <li><p>Al acabar, sal de la voz y escribe <b>bloque</b>.</p></li>
      <li data-vuelta></li>
    </ol><button type="button" class="principal">Sigue</button>`, "regla");
  c.onchange = (e) => { if (e.target.name === "tipo") tipo = e.target.value; };
  c.querySelector("[data-mandar]").onclick = () => mandar(tipo === "mediar" ? mensajes.mediar(u.lang) : mensajes[tipo](u.lang, u.mono.titulo, u.mono.puntos));
  c.querySelector("[data-vuelta]").append(devolver({ de: "Conversación", alGuardar: (r) => { nota = r.nota; } }));
  c.querySelector(":scope > .principal").onclick = () => ctx.terminar({ ok: nota === undefined ? undefined : nota / 100, dice: "Conversación con Claude" });
  hueco.append(c);
  el.dataset.suena = 1; // aunque te vayas a la app de Claude, el tiempo cuenta
  return el;
}

// ---------- Una llamada con alguien francés ----------

const RESCATE = [["¿Cómo se dice…?", "Comment on dit… ?"], ["Más despacio, porfa.", "Plus lentement, s'il te plaît."], ["No he pillado lo último.", "J'ai pas compris la fin."], ["Es una cosa que sirve para…", "C'est un truc qui sert à…"], ["Corrígeme si me equivoco.", "Corrige-moi si je me trompe."]];

export function nativo(p, ctx) {
  const u = R.actual("fr"), [el, hueco] = base();
  const preguntas = barajar(unidades.fr.slice(0, u.n + 1).flatMap((x) => x.frases).filter((f) => f.txt.endsWith("?"))).slice(0, 3);
  const quien = datos.ajustes.nativo || "alguien francés";
  const antes = carta(`<h2 tabindex="-1" data-foco>Llamada con ${limpiar(quien)}</h2>
      <p class="explica">Habla siempre en francés. Tú, lo que puedas, y el resto rodeándolo. Diez minutos.</p>
      <h3>Por si te atascas</h3><ul class="lista-frases">${RESCATE.map(([es, fr]) => `<li><b lang="fr">${limpiar(fr)}</b><small>${limpiar(es)}</small></li>`).join("")}</ul>
      <h3>Tres preguntas para no quedarte en blanco</h3><ul class="lista-frases">${preguntas.map((f) => `<li><b lang="fr">${limpiar(f.txt)}</b><small>${limpiar(f.es)}</small></li>`).join("")}</ul>
      <button type="button" class="suave" data-pedir>${icono("fuera")} Pedírselo por mensaje</button>
      <button type="button" class="principal">Ya hemos hablado</button>`, "regla");
  antes.querySelector("[data-pedir]").onclick = () => mandar("Salut ! Tu as dix minutes pour m'appeler ? Je veux pratiquer mon français. Parle-moi seulement en français, et corrige-moi !", "Copiado. Pégaselo donde habléis");
  antes.querySelector(".principal").onclick = () => {
    let n = 0;
    const c = carta(`<h2 tabindex="-1" data-foco>Tres cosas que te lleves</h2><p class="explica">Una palabra que te faltó. Algo que dijo y no entendiste. Una corrección.</p><ol class="cazadas"></ol><div data-cazar></div><button type="button" class="principal">Sigue</button>`, "regla");
    c.querySelector("[data-cazar]").append(cazar("fr", "llamada", (t) => { n++; c.querySelector(".cazadas").append(crear(`<li lang="fr">${limpiar(t)}</li>`)); }));
    c.querySelector(".principal").onclick = () => ctx.terminar({ dice: `Llamada en francés${n ? `, ${plural(n, "cosa cazada", "cosas cazadas")}` : ""}` });
    hueco.replaceChildren(c); c.querySelector("h2").focus();
  };
  hueco.append(antes);
  el.dataset.suena = 1;
  return el;
}
