// Hace correr una sesión: pone un paso detrás de otro, cuenta los minutos y lo guarda todo según pasa.
// Si cierras a la mitad, lo hecho ya cuenta y puedes seguir después.

import { datos, guardar, dia } from "./datos.js";
import * as R from "./repaso.js";
import * as Mapa from "./mapa.js";
import { crear, icono, cartel, limpiar, plural, duracion, avisar } from "./piezas.js";
import { callar } from "./voz.js";
import { repaso, nuevas, dictado, intrusos } from "./pasos-frases.js";
import { pista } from "./paso-pista.js";
import { leccion } from "./paso-leccion.js";
import { sonido, escena, mono, claude, nativo } from "./pasos-hablar.js";
import { video, escribir } from "./pasos-mirar.js";
import { control } from "./control.js";
import { unidadDe } from "../contenido/indice.js";

const HACER = { repaso, nuevas, dictado, intrusos, pista, leccion, sonido, escena, mono, claude, nativo, video, escribir, control };
const LLAVE = "canx-idiomas:sesion"; // solo en este dispositivo: por dónde vas

let actual = null; // { id, lang, sitio, titulo, unidad, pasos, i, d, seg, antes, resultados }

const anotar = () => { try { actual ? localStorage.setItem(LLAVE, JSON.stringify(actual)) : localStorage.removeItem(LLAVE); } catch { /* sin sitio: se sigue en memoria */ } };
export function pendiente() {
  try {
    const s = JSON.parse(localStorage.getItem(LLAVE));
    if (!s || s.d !== dia() || s.i >= s.pasos.length) return null;
    return { titulo: s.titulo, queda: s.pasos.slice(s.i).reduce((n, p) => n + p.min, 0) };
  } catch { return null; }
}

// sesion: lo que propone la guía. null: seguir la que estaba a medias.
export function empezar(sesion) {
  if (sesion) {
    const antes = Object.fromEntries(Object.entries(datos.frases).map(([k, e]) => [k, e.c]));
    actual = { id: String(Date.now()), lang: sesion.lang, sitio: sesion.sitio ?? "mesa", titulo: sesion.titulo, unidad: sesion.unidad.id, pasos: sesion.pasos, i: 0, d: dia(), seg: 0, antes, resultados: [], vuelve: sesion.vuelve ?? "#/hoy" };
    anotar();
  } else actual = JSON.parse(localStorage.getItem(LLAVE));
  location.hash = "#/sesion";
}
// Un solo paso, elegido a mano. id: el de su ciudad.
export const suelto = (paso, id, titulo) => empezar({ lang: paso.lang, titulo: titulo ?? paso.nombre, unidad: unidadDe.get(id), pasos: [paso], vuelve: location.hash });

// Se guarda después de cada paso, no al final.
function apuntar(acabado) {
  const hechos = actual.pasos.slice(0, actual.i + (acabado ? 1 : 0)).map((p) => p.tipo);
  const min = Math.round(actual.seg / 60);
  if (!hechos.length && min < 1) return;
  const con = actual.resultados.filter((r) => r?.ok !== undefined);
  datos.sesiones[actual.id] = { d: actual.d, lang: actual.lang, min: Math.max(1, min), sitio: actual.sitio, pasos: hechos, unidad: actual.unidad, ...(con.length && { ok: +(con.reduce((n, r) => n + r.ok, 0) / con.length).toFixed(2) }) };
  if (!guardar()) avisar("Este navegador no me deja guardar. Mira Ajustes");
}

export function sesion() {
  if (!actual) { try { actual = JSON.parse(localStorage.getItem(LLAVE)); } catch { /* nada */ } }
  if (!actual || actual.i >= actual.pasos.length) { actual = null; anotar(); location.replace("#/hoy"); return crear("<main></main>"); }
  const u = unidadDe.get(actual.unidad);
  const el = crear(`<main class="pantalla sesion" tabindex="-1">
    <header class="tope">
      <button type="button" class="redondo" data-salir aria-label="Dejarlo aquí">${icono("cerrar")}</button>
      <div class="tramos" role="progressbar" aria-label="Avance de la sesión" aria-valuemin="0" aria-valuemax="100">${actual.pasos.map((p) => `<i style="flex-grow:${p.min}"><b></b></i>`).join("")}</div>
      ${cartel(u, "mini")}
    </header>
    <div class="paso"></div>
  </main>`);
  const hueco = el.querySelector(".paso"), tramos = [...el.querySelectorAll(".tramos i")];
  Mapa.senalar(null);
  Mapa.mirarCiudad(u, [0, 0, innerWidth, innerHeight * .8], { luz: .34, z: 1.6 });

  // El reloj cuenta el tiempo de verdad: para si te vas, y no pasa del triple de lo previsto en cada paso.
  let enPaso = 0, ultima = Date.now(), vivo = true;
  const latido = setInterval(() => {
    const s = (Date.now() - ultima) / 1000; ultima = Date.now();
    const tope = actual?.pasos[actual.i]?.min * 180;
    if (!actual || s > 5 || enPaso > tope || (document.hidden && !hueco.firstElementChild?.dataset.suena)) return;
    enPaso += s; actual.seg += s;
    if (Math.round(enPaso) % 15 === 0) anotar();
  }, 1000);

  const llenar = (parte) => {
    tramos.forEach((x, i) => x.style.setProperty("--k", i < actual.i ? 1 : i === actual.i ? parte : 0));
    const total = actual.pasos.reduce((n, p) => n + p.min, 0), va = actual.pasos.slice(0, actual.i).reduce((n, p) => n + p.min, 0) + (actual.pasos[actual.i]?.min ?? 0) * parte;
    el.querySelector(".tramos").setAttribute("aria-valuenow", Math.round(va / total * 100));
  };

  let puesto;
  function poner() {
    puesto?.alSalir?.();
    callar();
    enPaso = 0;
    const p = actual.pasos[actual.i];
    llenar(0);
    let hecho = false;
    puesto = HACER[p.tipo](p, {
      lang: actual.lang, unidad: u, avance: llenar,
      terminar(r = {}) {
        if (hecho || !vivo) return;
        hecho = true;
        actual.resultados[actual.i] = { tipo: p.tipo, ...r };
        apuntar(true);
        actual.i++;
        anotar();
        if (actual.i < actual.pasos.length) poner(); else acabar();
      },
    });
    puesto.classList.add("dentro-paso");
    hueco.replaceChildren(puesto);
    hueco.scrollTop = 0;
    (puesto.querySelector("[data-foco]") ?? puesto.querySelector("h1, h2"))?.focus?.({ preventScroll: true });
  }

  function acabar() {
    clearInterval(latido);
    const s = actual;
    llenar(1);
    actual = null; anotar();
    puesto?.alSalir?.();
    el.classList.add("fin");
    const tocadas = Object.entries(datos.frases).filter(([k, e]) => e.u === dia() && s.antes[k] !== e.c);
    const nuevasLuces = tocadas.filter(([k]) => s.antes[k] === undefined).map(([k]) => k), firmes = tocadas.filter(([k, e]) => e.c >= R.FIRME && (s.antes[k] ?? 0) < R.FIRME).map(([k]) => k);
    const flojas = tocadas.filter(([k, e]) => e.c === 1 && s.antes[k] !== undefined).map(([k]) => R.frase(k)).filter(Boolean);
    const dichos = s.resultados.map((r) => r?.dice).filter(Boolean);
    const linea = datos.diario[dia()]?.[s.lang] ?? "";
    const fin = crear(`<section class="final">
      <h1 tabindex="-1">${nuevasLuces.length ? plural(nuevasLuces.length, "luz nueva", "luces nuevas") : firmes.length ? plural(firmes.length, "luz fija", "luces fijas") : duracion(Math.max(1, s.seg / 60))}</h1>
      ${firmes.length && nuevasLuces.length ? `<p class="por">Y ${plural(firmes.length, "que ya no se apaga", "que ya no se apagan")}.</p>` : ""}
      ${dichos.length ? `<ul class="dichos">${dichos.map((x) => `<li>${limpiar(x)}</li>`).join("")}</ul>` : ""}
      ${flojas.length ? `<div class="vuelven"><h2>Mañana vuelven</h2>${flojas.slice(0, 3).map((f) => `<p lang="${s.lang}">${limpiar(f.txt)}</p>`).join("")}${flojas.length > 3 ? `<small>y ${flojas.length - 3} más</small>` : ""}</div>` : ""}
      <form class="linea"><label><span>Tu día en una frase, en ${s.lang === "fr" ? "francés" : "inglés"}</span><textarea name="l" rows="2" lang="${s.lang}" spellcheck="false" placeholder="${s.lang === "fr" ? "Aujourd'hui, j'ai…" : "Today I…"}">${limpiar(linea)}</textarea></label>
      <button class="principal">Hecho</button></form></section>`);
    hueco.replaceChildren(fin);
    fin.querySelector("h1").focus({ preventScroll: true });
    fin.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const t = e.target.l.value.trim();
      if (t) { datos.diario[dia()] = { ...datos.diario[dia()], [s.lang]: t }; guardar(); }
      location.hash = s.vuelve === "#/sesion" ? "#/hoy" : s.vuelve;
    };
    Mapa.mirarCiudad(u, innerWidth >= 940 ? [0, 0, innerWidth - 480, innerHeight] : [0, 40, innerWidth, innerHeight * .34], { dura: 1400 });
    Mapa.encender([...firmes, ...nuevasLuces]);
  }

  el.querySelector("[data-salir]").onclick = () => { location.hash = actual?.vuelve ?? "#/hoy"; };
  el.alSalir = () => { vivo = false; clearInterval(latido); puesto?.alSalir?.(); callar(); if (actual) { apuntar(false); anotar(); actual = null; } };
  poner();
  return el;
}
