// El mapa entero: pasas de ciudad en ciudad y ves qué hay dentro de cada una.

import * as R from "./repaso.js";
import * as Mapa from "./mapa.js";
import { crear, icono, cartel, idiomas, limpiar, formato, hoja, conNombre, avisar } from "./piezas.js";
import { suelto } from "./sesion.js";
import { paso } from "./guia.js";
import { altavoz } from "./pasos-frases.js";
import { datos, guardar, dia } from "./datos.js";
import { unidades, gramatica, dialogos, videos, unidadDe } from "../contenido/indice.js";

let lang = "fr";

export function viaje(id) {
  if (id) lang = unidadDe.get(id)?.lang ?? lang;
  const el = crear(`<main class="pantalla viaje" tabindex="-1">
    <h1 class="oculto">Viaje</h1>
    <div class="arriba-viaje">${idiomas(lang)}</div>
    <button type="button" class="toque" tabindex="-1" aria-hidden="true"></button>
    <section class="ciudades" aria-label="Ciudades"></section></main>`);
  const tira = el.querySelector(".ciudades");
  let puesta = null, primera = true;

  const hueco = () => (innerWidth >= 940 ? [0, 60, innerWidth, innerHeight - 380] : [0, 110, innerWidth, Math.max(160, tira.getBoundingClientRect().top - 120)]);
  function mirar(u, dura) {
    if (!u || puesta === u.id) return;
    puesta = u.id;
    Mapa.senalar(u.id);
    Mapa.mirarCiudad(u, hueco(), { dura, z: Math.min(1.15, innerWidth / (u.lang === "fr" ? 480 : 360)) });
    tira.querySelectorAll(".ciudad").forEach((c) => c.classList.toggle("puesta", c.dataset.u === u.id));
  }

  function pintar(foco) {
    const ahora = R.actual(lang);
    tira.innerHTML = unidades[lang].map((u) => {
      const a = R.avance(u), pasada = R.pasada(u), futura = u.n > ahora.n && !a.vistas;
      const l = gramatica[lang].find((g) => g.unidad === u.id), d = dialogos.find((x) => x.unidad === u.id), v = videos.find((x) => x.lang === lang && x.unidad === u.id);
      const puerta = (tipo, ico, nombre, hecho) => `<button type="button" data-p="${tipo}" class="${hecho ? "hecha" : ""}">${icono(ico)}<span>${nombre}</span></button>`;
      return `<article class="ciudad ${futura ? "futura" : ""}" data-u="${u.id}">
        <header>${cartel(u)}<small>${pasada ? "Pasada" : u.id === ahora.id ? "Estás aquí" : u.nivel}</small></header>
        <h2>${limpiar(u.tema)}</h2>
        <div class="luces" aria-label="${u.frases.filter((f) => R.estado(f.id)).length} de ${u.frases.length} frases vistas">${u.frases.map((f) => `<i class="${R.estado(f.id)?.c >= R.FIRME ? "firme" : R.estado(f.id) ? "vista" : ""}"></i>`).join("")}</div>
        <div class="puertas">
          ${puerta("frases", "frases", "Frases", a.vistas === 1)}
          ${l ? puerta("leccion", "regla", "Regla", datos.lecciones[l.id]?.ok >= .8) : ""}
          ${d ? puerta("escena", "escena", "Escena", datos.escenas[d.id]) : ""}
          ${v ? puerta("video", "video", "Vídeo", datos.videos[v.id]) : ""}
          ${puerta("mono", "hablar", "Monólogo", Object.values(datos.textos).concat(Object.values(datos.grabaciones)).some((x) => x.tema === u.mono.titulo))}
          ${puerta("encargo", "fuera", "Encargo", datos.encargos[u.id])}
        </div></article>`;
    }).join("");
    const donde = tira.querySelector(`[data-u="${foco ?? ahora.id}"]`);
    puesta = null;
    requestAnimationFrame(() => { donde.scrollIntoView({ inline: "center", block: "nearest", behavior: "instant" }); mirar(unidadDe.get(donde.dataset.u), primera ? 1000 : 900); primera = false; });
  }

  // La ciudad que queda en el centro es la que mira el mapa.
  let reloj;
  tira.addEventListener("scroll", () => {
    clearTimeout(reloj);
    reloj = setTimeout(() => {
      const m = tira.getBoundingClientRect(), centro = m.left + m.width / 2;
      const c = [...tira.children].reduce((a, b) => (Math.abs(b.getBoundingClientRect().left + b.offsetWidth / 2 - centro) < Math.abs(a.getBoundingClientRect().left + a.offsetWidth / 2 - centro) ? b : a));
      mirar(unidadDe.get(c.dataset.u), 750);
    }, 90);
  }, { passive: true });

  el.querySelector(".toque").onclick = (e) => { const u = Mapa.ciudadEn(e.clientX, e.clientY, lang); if (u) tira.querySelector(`[data-u="${u.id}"]`).scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); };
  el.addEventListener("change", (e) => { if (e.target.name === "lang") { lang = e.target.value; pintar(); } });
  tira.addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]"), c = e.target.closest(".ciudad"); if (!c) return;
    const u = unidadDe.get(c.dataset.u);
    if (!b) return c.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    history.replaceState(null, "", `#/viaje/${u.id}`);
    abrir(u, b.dataset.p, () => pintar(u.id));
  });
  pintar(id);
  const recolocar = () => { const u = unidadDe.get(puesta); puesta = null; mirar(u, 0); };
  addEventListener("recolocar", recolocar);
  el.alSalir = () => removeEventListener("recolocar", recolocar);
  return el;
}

function abrir(u, tipo, alCambiar) {
  const l = gramatica[u.lang].find((g) => g.unidad === u.id), d = dialogos.find((x) => x.unidad === u.id);
  if (tipo === "leccion") return suelto(paso.leccion(l.id), u.id);
  if (tipo === "escena") return suelto(paso.escena(d), u.id);
  if (tipo === "mono") return suelto(paso.mono(u), u.id);
  if (tipo === "video") {
    const v = videos.filter((x) => x.lang === u.lang && x.unidad === u.id);
    if (v.length === 1) return suelto(paso.video(v[0]), u.id);
    const h = hoja(`<h2>Para ver</h2><div class="filas">${v.map((x) => `<button type="button" class="fila-boton" data-v="${x.id}">${icono("video")}<span><b>${limpiar(x.titulo)}</b><small>${limpiar(x.canal)} · ${x.min} min${datos.videos[x.id] ? " · visto" : ""}</small></span></button>`).join("")}</div>`);
    h.onclick = (e) => { const b = e.target.closest("[data-v]"); if (b) { h.cerrar(); suelto(paso.video(v.find((x) => x.id === b.dataset.v)), u.id); } };
    return;
  }
  if (tipo === "encargo") {
    const hecho = datos.encargos[u.id];
    const h = hoja(`${cartel(u)}<h2>${formato(conNombre(u.encargo))}</h2><p class="nota">Fuera de la app. Dos minutos.</p><button type="button" class="principal">${hecho ? "Desmarcar" : "Hecho"}</button>`, { clase: "corta" });
    h.querySelector(".principal").onclick = () => { if (hecho) delete datos.encargos[u.id]; else datos.encargos[u.id] = dia(); guardar(); h.cerrar(); alCambiar(); if (!hecho) avisar("Apuntado"); };
    return;
  }
  const sin = u.frases.filter((f) => !R.estado(f.id));
  const h = hoja(`${cartel(u)}<h2>${limpiar(u.tema)}</h2>
    ${sin.length ? `<button type="button" class="principal" data-aprender>Aprender ${Math.min(6, sin.length)}</button>` : ""}
    <ul class="lista-frases con-luz"></ul>`, { clase: "alta" });
  const ul = h.querySelector("ul");
  for (const f of u.frases) {
    const e = R.estado(f.id), li = crear(`<li class="${e?.c >= R.FIRME ? "firme" : e ? "vista" : ""}"><div><b lang="${f.lang}">${limpiar(f.txt)}</b><small>${limpiar(f.es)}</small></div></li>`);
    li.append(altavoz(f)); ul.append(li);
  }
  h.querySelector("[data-aprender]")?.addEventListener("click", () => { h.cerrar(); const ids = sin.slice(0, 6).map((f) => f.id); suelto({ tipo: "nuevas", lang: u.lang, ids, min: Math.max(2, Math.round(ids.length * .7)), nombre: "Frases nuevas" }, u.id, u.tema); });
}
