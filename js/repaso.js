// La memoria de la app: cuándo vuelve cada cosa, qué llevas bien y qué se te resiste.
// Todo lo demás (qué te propone hoy, el mapa, el cuaderno) sale de aquí.

import { datos, guardar, dia, dentroDe, distancia, lunes } from "./datos.js";
import { frases, fraseDe, unidades, gramatica, leccionDe, sonidos, sonidoDe, dialogos } from "../contenido/indice.js";

// ---------- Frases ----------

// Días que tarda en volver según la caja. Cada acierto sube una caja; un fallo la devuelve a la primera.
export const ESPERAS = [0, 1, 3, 7, 14, 30, 45];
const TOPE = ESPERAS.length - 1;
export const FIRME = 3; // desde aquí su luz brilla en el mapa: la has sacado de la cabeza tres veces, en días distintos

export const frase = (id) => fraseDe.get(id) ?? (datos.propias[id] ? { id, unidad: null, ...datos.propias[id] } : null);
export const estado = (id) => datos.frases[id];

// nota: 0 no me ha salido · 1 casi · 2 sí · 3 ya la sabía de antes
export function responder(id, nota) {
  const e = datos.frases[id] ?? { c: 0, a: 0, f: 0 };
  if (nota === 0) { e.c = 1; e.f++; e.t = dentroDe(1); }
  else if (nota === 1) { e.c = Math.max(1, e.c); e.a += .5; e.t = dentroDe(Math.max(1, Math.round(ESPERAS[e.c] / 2))); }
  else { e.c = Math.min(TOPE, nota === 3 ? Math.max(FIRME, e.c + 1) : e.c + 1); e.a++; e.t = dentroDe(ESPERAS[e.c]); }
  e.u = dia();
  datos.frases[id] = e;
  guardar();
}

const mias = (lang) => [
  ...unidades[lang].flatMap((u) => u.frases),
  ...Object.entries(datos.propias).filter(([, p]) => p.lang === lang).map(([id]) => frase(id)),
];

// Las que tocan hoy: primero las que más se resisten, luego las más atrasadas.
export function tocan(lang) {
  const hoy = dia();
  return mias(lang).filter((f) => estado(f.id) ? estado(f.id).t <= hoy : !f.unidad)
    .sort((a, b) => ((estado(b.id)?.f ?? 9) - (estado(a.id)?.f ?? 9)) || ((estado(a.id)?.t ?? "") < (estado(b.id)?.t ?? "") ? -1 : 1));
}
export const vistas = (lang) => mias(lang).filter((f) => estado(f.id));
export const firmes = (lang) => vistas(lang).filter((f) => estado(f.id).c >= FIRME);
export const rebeldes = (lang) => vistas(lang).filter((f) => estado(f.id).f >= 2 && estado(f.id).c < FIRME);

export function anadirPropia({ lang, es, txt, nota = "", tag = "vocab", de = "caza" }) {
  const igual = Object.entries(datos.propias).find(([, p]) => p.lang === lang && p.txt.toLowerCase() === txt.toLowerCase());
  if (igual) return igual[0];
  const id = `p-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  datos.propias[id] = { lang, es, txt, nota, tag, de, d: dia() };
  guardar();
  return id;
}

// ---------- Lecciones, sonidos, escenas ----------

const PLAZOS = [2, 6, 18, 40];
function repasarCosa(cajon, id, ok) {
  const e = datos[cajon][id] ?? { c: 0, n: 0, ok: 0 };
  e.ok = e.n ? e.ok * .4 + ok * .6 : ok; // pesa más lo último
  e.n++;
  e.c = ok >= .8 ? Math.min(PLAZOS.length - 1, e.c + 1) : 0;
  e.t = dentroDe(PLAZOS[e.c]);
  e.u = dia();
  datos[cajon][id] = e;
  guardar();
}
export const terminarLeccion = (id, ok) => repasarCosa("lecciones", id, ok);
export const terminarSonido = (id, ok) => repasarCosa("sonidos", id, ok);
export function terminarEscena(id, ok) { const e = datos.escenas[id]; datos.escenas[id] = { n: (e?.n ?? 0) + 1, ok, u: dia() }; guardar(); }
export function terminarDictado(lang, ok, n) {
  const o = datos.oido[lang];
  datos.oido[lang] = { ok: o ? o.ok * .6 + ok * .4 : ok, n: (o?.n ?? 0) + n, u: dia() };
  guardar();
}

// ---------- Unidades ----------

export function avance(u) {
  const e = u.frases.map((f) => estado(f.id));
  const vistas = e.filter(Boolean).length / u.frases.length;
  const firmes = e.filter((x) => x?.c >= FIRME).length / u.frases.length;
  const l = gramatica[u.lang].find((g) => g.unidad === u.id);
  const leccion = l && datos.lecciones[l.id] ? Math.min(1, datos.lecciones[l.id].ok / .8) : 0;
  return { vistas, firmes, leccion, total: vistas * .4 + firmes * .35 + leccion * .25 };
}
// La ciudad en la que estás: la primera que no has pasado (casi todas vistas y la lección hecha).
export const pasada = (u) => { const a = avance(u); return a.vistas >= .85 && a.leccion >= .7; };
export const actual = (lang) => unidades[lang].find((u) => !pasada(u)) ?? unidades[lang].at(-1);
export const recorrido = (lang) => unidades[lang].reduce((s, u) => s + avance(u).total, 0) / unidades[lang].length;

// En el orden de la ruta: primero lo que quedó sin ver en ciudades anteriores.
export function nuevas(lang, cuantas) {
  return unidades[lang].flatMap((u) => u.frases).filter((f) => !estado(f.id)).slice(0, cuantas);
}

// ---------- Lo flojo ----------
// Junta los fallos de la app y los que te corrige Claude (vienen con la etiqueta de la lección o del sonido).

export const erroresDe = (tag, lang) => Object.entries(datos.propias)
  .filter(([id, p]) => p.tag === tag && (!lang || p.lang === lang) && (estado(id)?.c ?? 0) < FIRME).map(([id]) => id);

export function flojo(lang) {
  const lista = [];
  const hoy = dia();
  for (const g of gramatica[lang]) {
    const e = datos.lecciones[g.id], err = erroresDe(g.id).length;
    if (!e && !err) continue;
    lista.push({ tipo: "leccion", id: g.id, nombre: g.titulo, fuerza: Math.max(0, (e?.ok ?? .5) - err * .12), errores: err, toca: !e || e.t <= hoy });
  }
  for (const s of sonidos.filter((x) => x.lang === lang)) {
    const e = datos.sonidos[s.id], err = erroresDe(s.id).length;
    if (!e && !err) continue;
    lista.push({ tipo: "sonido", id: s.id, nombre: s.nombre, fuerza: Math.max(0, (e?.ok ?? .5) - err * .12), errores: err, toca: !e || e.t <= hoy });
  }
  if (datos.oido[lang]) lista.push({ tipo: "dictado", id: "oido", nombre: "Escribir de oído", fuerza: datos.oido[lang].ok, errores: 0, toca: distancia(datos.oido[lang].u, hoy) >= 3 });
  const cruces = erroresDe("italiano", lang).length;
  if (cruces) lista.push({ tipo: "intrusos", id: "italiano", nombre: "Se cuela el italiano", fuerza: Math.max(0, .7 - cruces * .12), errores: cruces, toca: true });
  const r = rebeldes(lang).length;
  if (r) lista.push({ tipo: "rebeldes", id: "rebeldes", nombre: `${r} ${r === 1 ? "frase que se resiste" : "frases que se resisten"}`, fuerza: Math.max(.1, .75 - r * .05), errores: r, toca: true });
  return lista.sort((a, b) => a.fuerza - b.fuerza);
}
export const nombreDe = (tag) => leccionDe.get(tag)?.titulo ?? sonidoDe.get(tag)?.nombre ?? { italiano: "Se coló el italiano", vocab: "Vocabulario" }[tag] ?? "Otros";

// ---------- Tiempo ----------

export const MODOS = {
  examenes: { nombre: "Exámenes", min: 30, dice: "Media hora a la semana. Solo para no perder." },
  normal: { nombre: "Normal", min: 90, dice: "Hora y media: tres paseos y un rato de mesa." },
  aire: { nombre: "Con aire", min: 180, dice: "Tres horas. Vacaciones y puentes." },
};
export const modo = () => MODOS[datos.ajustes.modo] ?? MODOS.normal;
export const sesionesDe = (lang, desde) => Object.values(datos.sesiones).filter((s) => (!lang || s.lang === lang) && s.d >= desde);
export const minutos = (lang, desde) => sesionesDe(lang, desde).reduce((n, s) => n + s.min, 0);
export const estaSemana = () => ({ hechos: minutos(null, lunes()), meta: modo().min });

// Días desde la última vez que una sesión llevaba un paso de ese tipo (una semana si nunca).
export function desde(lang, tipo) {
  const d = Object.values(datos.sesiones).filter((s) => s.lang === lang && s.pasos?.includes(tipo)).map((s) => s.d).sort().at(-1);
  return d ? distancia(d, dia()) : 7;
}

export function notaDe(lang, parte) {
  const n = Object.values(datos.notas).filter((x) => x.lang === lang && x.parte === parte).sort((a, b) => (a.d < b.d ? -1 : 1)).slice(-3);
  return n.length ? { v: Math.round(n.reduce((s, x) => s + x.v, 0) / n.length), n: n.length, de: n.at(-1).de } : null;
}
export function ponerNota(lang, parte, v, de) {
  datos.notas[`n-${Date.now().toString(36)}${parte}`] = { lang, parte, v: Math.max(0, Math.min(100, Math.round(v))), d: dia(), de };
  guardar();
}
export const escenaDe = (u) => dialogos.find((d) => d.unidad === u.id);
export const todas = frases;
