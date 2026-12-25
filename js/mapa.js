// El mapa de noche. Una sola cámara para toda la app: cada pantalla le dice dónde mirar.
// Cada frase es una luz alrededor de su ciudad. Apagada si no la has visto, encendida si te la sabes.

import { ANCHO, ALTO, punto, tierras } from "../contenido/tierras.js";
import { unidades } from "../contenido/indice.js";
import * as R from "./repaso.js";

const lienzo = document.querySelector("#mapa"), t = lienzo.getContext("2d");
const aqui = document.querySelector("#aqui"); // el latido sobre la ciudad en la que estás
const LUZ = { fr: [255, 176, 82], en: [178, 206, 255] }; // farola de sodio y farola blanca
const quieto = matchMedia("(prefers-reduced-motion: reduce)");

// Donde cae cada ciudad. Versalles se aparta un poco: en el mapa real pisa a París.
const APARTAR = { fr20: [-26, 12], en9: [-9, 0], en10: [7, -5] };
export const lugar = (u) => { const [x, y] = punto(u.lat, u.lon), [a, b] = APARTAR[u.id] ?? [0, 0]; return [x + a, y + b]; };

// El sitio de cada luz: en espiral desde el centro, con un temblor fijo para que parezcan calles.
const RADIO = { fr: 25, en: 17 };
const luces = Object.fromEntries(["fr", "en"].map((lang) => [lang, unidades[lang].map((u) => {
  const [cx, cy] = lugar(u);
  let s = u.n * 97 + (lang === "fr" ? 11 : 53);
  const azar = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  azar(); azar();
  return { u, cx, cy, puntos: u.frases.map((f, i) => {
    const r = RADIO[lang] * Math.sqrt((i + .6) / u.frases.length) * (.75 + azar() * .5), a = i * 2.39996 + azar() * .9;
    return { id: f.id, x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * .86, g: .8 + azar() * .5 };
  }) };
})]));

const caminos = Object.fromEntries(Object.entries(tierras).map(([k, d]) => [k, new Path2D(d)]));

// La tierra se dibuja una vez en un lienzo aparte: así mover la cámara no cuesta nada.
const DOBLE = 1.7;
function dibujarTierra(lang) {
  const c = document.createElement("canvas");
  c.width = ANCHO * DOBLE; c.height = ALTO * DOBLE;
  const g = c.getContext("2d");
  g.scale(DOBLE, DOBLE);
  for (const k of Object.keys(caminos)) {
    if (k === "fr" || k === "en") continue;
    g.fillStyle = k === "it" ? "#0f1626" : "#0b111e";
    g.fill(caminos[k]);
  }
  for (const k of ["fr", "en"]) {
    const viva = k === lang || !lang, [r, v, a] = LUZ[k];
    // la costa brilla sobre el mar, como la espuma vista desde arriba
    g.save(); g.shadowColor = viva ? `rgb(${r} ${v} ${a} / .42)` : "rgb(120 150 220 / .1)"; g.shadowBlur = 62; g.fillStyle = "#0d1424"; g.fill(caminos[k]); g.restore();
    const [y0, y1] = k === "fr" ? [800, 1530] : [160, 900];
    const relleno = g.createLinearGradient(0, y0, 260, y1);
    relleno.addColorStop(0, viva ? "#364668" : "#121a2b"); relleno.addColorStop(1, viva ? "#17213a" : "#0c1220");
    g.fillStyle = relleno; g.fill(caminos[k]);
    // luz rasante: filo claro arriba a la izquierda, sombra abajo a la derecha
    g.save(); g.clip(caminos[k]);
    g.lineWidth = 5; g.strokeStyle = `rgb(200 214 255 / ${viva ? .13 : .03})`; g.translate(1.5, 1.5); g.stroke(caminos[k]);
    g.lineWidth = 6; g.strokeStyle = "rgb(0 0 0 / .22)"; g.translate(-3.5, -3.5); g.stroke(caminos[k]);
    g.restore();
    g.lineWidth = 1.1; g.strokeStyle = `rgb(214 224 255 / ${viva ? .5 : .13})`; g.stroke(caminos[k]);
  }
  // los bordes del dibujo se deshacen en la noche, para que no se vea dónde acaba el papel
  g.globalCompositeOperation = "destination-in";
  for (const [x1, y1] of [[ANCHO, 0], [0, ALTO]]) {
    const f = g.createLinearGradient(0, 0, x1, y1), b = x1 ? .13 : .09;
    f.addColorStop(0, "transparent"); f.addColorStop(b, "#000"); f.addColorStop(1 - b, "#000"); f.addColorStop(1, "transparent");
    g.fillStyle = f; g.fillRect(0, 0, ANCHO, ALTO);
  }
  return c;
}
const tierra = {};

// Un halo ya dibujado para cada color. Pintar una imagen es mucho más barato que un degradado por luz.
const halo = Object.fromEntries(Object.entries(LUZ).map(([k, [r, v, a]]) => {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d"), d = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  d.addColorStop(0, `rgb(${r} ${v} ${a} / .95)`); d.addColorStop(.16, `rgb(${r} ${v} ${a} / .5)`); d.addColorStop(.45, `rgb(${r} ${v} ${a} / .12)`); d.addColorStop(1, `rgb(${r} ${v} ${a} / 0)`);
  g.fillStyle = d; g.fillRect(0, 0, 64, 64);
  return [k, c];
}));

let ancho = 0, alto = 0, dpr = 1;
let camara = null, destino = null, viaje = 0, lang = "fr", ahora = null, chispas = new Map(), fuerza = 1;

function medir() {
  dpr = Math.min(devicePixelRatio || 1, 2.5);
  ancho = innerWidth; alto = innerHeight;
  lienzo.width = ancho * dpr; lienzo.height = alto * dpr;
}

export const aPantalla = ([x, y], c = camara) => [(x - c.x) * c.z + c.px, (y - c.y) * c.z + c.py];

function pintar() {
  if (!camara) return;
  const { x, y, z, px, py } = camara;
  t.setTransform(dpr, 0, 0, dpr, 0, 0);
  t.clearRect(0, 0, ancho, alto);
  tierra[lang] ??= dibujarTierra(lang);
  t.drawImage(tierra[lang], px - x * z, py - y * z, ANCHO * z, ALTO * z);

  t.globalCompositeOperation = "lighter";
  for (const k of ["en", "fr"]) {
    const viva = k === lang, [r, v, a] = LUZ[k], actual = R.actual(k).n;
    // el camino hecho, de ciudad en ciudad
    if (viva) {
      t.lineCap = "round";
      luces[k].forEach((c, i) => {
        const sig = luces[k][i + 1];
        if (!sig || i >= actual) return;
        const [x1, y1] = aPantalla([c.cx, c.cy]), [x2, y2] = aPantalla([sig.cx, sig.cy]);
        t.beginPath(); t.moveTo(x1, y1); t.quadraticCurveTo((x1 + x2) / 2 + (y2 - y1) * .12, (y1 + y2) / 2 - (x2 - x1) * .12, x2, y2);
        t.lineWidth = 1.3; t.strokeStyle = `rgb(${r} ${v} ${a} / .38)`; t.stroke();
      });
    }
    const zoom = Math.max(.75, Math.min(2.2, z * 1.5));
    for (const c of luces[k]) {
      const [cx, cy] = aPantalla([c.cx, c.cy]);
      if (cx < -90 || cx > ancho + 90 || cy < -90 || cy > alto + 90) continue;
      const total = R.avance(c.u).total, este = ahora === c.u.id;
      const brillo = (viva ? 1 : .4) * fuerza;
      if (total > 0 || este) { // la claridad que la ciudad deja en el cielo
        const g = (RADIO[k] * 5.2 * z) * (.6 + total * .8);
        t.globalAlpha = Math.min(.62, (.12 + total * .5)) * brillo; t.drawImage(halo[k], cx - g / 2, cy - g / 2, g, g);
      }
      for (const p of c.puntos) {
        const [sx, sy] = aPantalla([p.x, p.y]), e = R.estado(p.id), chispa = chispas.get(p.id) ?? 0;
        if (!e && !chispa) { t.globalAlpha = (este ? .75 : viva ? .34 : .14) * fuerza; t.fillStyle = "rgb(186 200 236)"; t.beginPath(); t.arc(sx, sy, .8 * zoom * .8, 0, 7); t.fill(); continue; }
        const firme = e?.c >= R.FIRME, tam = (firme ? 13 : 6.5) * zoom * p.g * (1 + chispa * 2.5);
        t.globalAlpha = Math.min(1, (firme ? 1 : .6) + chispa) * brillo; t.drawImage(halo[k], sx - tam / 2, sy - tam / 2, tam, tam);
        t.globalAlpha = (firme ? 1 : .75) * brillo; t.fillStyle = firme ? "#fff" : `rgb(${r} ${v} ${a})`;
        t.beginPath(); t.arc(sx, sy, (firme ? 1.25 : .9) * zoom * .8 * (1 + chispa), 0, 7); t.fill();
      }
    }
  }
  t.globalAlpha = 1; t.globalCompositeOperation = "source-over";
  const yo = ahora && luces[lang].find((c) => c.u.id === ahora);
  aqui.hidden = !yo;
  if (yo) { const [ax, ay] = aPantalla([yo.cx, yo.cy]); aqui.style.transform = `translate(${ax}px, ${ay}px)`; }
}

const suave = (k) => 1 - (1 - k) ** 4;
let marco = 0;
function mover(hora) {
  marco = 0;
  let sigue = false;
  if (destino) {
    const k = quieto.matches ? 1 : Math.min(1, (hora - viaje) / destino.dura), s = suave(k), d = destino.de, a = destino.a;
    // al alejarse mucho sube un poco, como un avión
    const lejos = Math.hypot(a.x - d.x, a.y - d.y), alza = 1 - Math.min(.38, lejos / 2600) * Math.sin(Math.PI * s);
    camara = { x: d.x + (a.x - d.x) * s, y: d.y + (a.y - d.y) * s, z: (d.z + (a.z - d.z) * s) * alza, px: d.px + (a.px - d.px) * s, py: d.py + (a.py - d.py) * s };
    if (k < 1) sigue = true; else { camara = a; destino = null; }
  }
  for (const [id, v] of chispas) { const n = v - .012; if (n <= 0) chispas.delete(id); else { chispas.set(id, n); sigue = true; } }
  pintar();
  dispatchEvent(new CustomEvent("camara"));
  if (sigue) pedir();
}
const pedir = () => { marco ||= requestAnimationFrame(mover); };

// ---------- A dónde mira ----------

const CAJA = { fr: [235, 770, 905, 1545], en: [105, 150, 610, 905] }; // [izq, arriba, dcha, abajo] de cada país

// hueco: el rectángulo de pantalla que queda libre para el mapa [x, y, ancho, alto]
export function mirarPais(k, hueco, { dura = 1100, luz = 1, aire = .09 } = {}) {
  const [a, b, c, d] = CAJA[k], [hx, hy, hw, hh] = hueco;
  const z = Math.min(hw / (c - a), hh / (d - b)) * (1 - aire);
  ir({ x: (a + c) / 2, y: (b + d) / 2, z, px: hx + hw / 2, py: hy + hh / 2 }, k, dura, luz);
}
export function mirarCiudad(u, hueco, { dura = 900, z, luz = 1 } = {}) {
  const [hx, hy, hw, hh] = hueco, [x, y] = lugar(u);
  ir({ x, y, z: z ?? Math.max(.9, Math.min(hw, hh) / (u.lang === "fr" ? 330 : 250)), px: hx + hw / 2, py: hy + hh / 2 }, u.lang, dura, luz);
}
function ir(a, k, dura, luz) {
  lang = k; fuerza = luz;
  document.body.dataset.lang = k;
  if (!camara || dura === 0) { camara = a; destino = null; } else { destino = { de: camara, a, dura }; viaje = performance.now(); }
  pedir();
}
export const senalar = (id) => { ahora = id; pedir(); };
export const encender = (ids) => { ids.forEach((id, i) => setTimeout(() => { chispas.set(id, 1); pedir(); }, 260 + i * 130)); };
export const repintar = pedir;
export const ciudadEn = (x, y, k = lang) => {
  let mejor = null, d = 30;
  for (const c of luces[k]) { const [a, b] = aPantalla([c.cx, c.cy]), e = Math.hypot(a - x, b - y); if (e < d) { d = e; mejor = c.u; } }
  return mejor;
};

medir();
let relojMedir;
addEventListener("resize", () => {
  clearTimeout(relojMedir);
  // el teclado del móvil también cambia el alto: no hace falta mover nada si el ancho es el mismo
  relojMedir = setTimeout(() => { if (innerWidth === ancho && document.activeElement?.matches("input, textarea")) return; medir(); dispatchEvent(new Event("recolocar")); pedir(); }, 120);
});
addEventListener("guardado", pedir);
addEventListener("juntado", pedir);
