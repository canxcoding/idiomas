// La guía: con lo que tienes (minutos y sitio) y lo que sabes (repaso.js), decide qué toca ahora.
// No hay calendario que cumplir. Cada vez se vuelve a mirar qué te hace más falta.

import { datos, dia, dentroDe, distancia, lunes } from "./datos.js";
import * as R from "./repaso.js";
import { unidades, gramatica, sonidos, dialogos, videos, leccionDe, sonidoDe, unidadDe } from "../contenido/indice.js";
import { controles, retos, FINAL } from "../contenido/plan.js";

export const NOMBRE = { fr: "Francés", en: "Inglés" };
export const SITIOS = { paseo: "Andando", mesa: "Sentado", sofa: "Viendo algo" };
const PARTE_FR = .62; // el francés viene de más abajo: se lleva casi dos tercios del tiempo

// ---------- Qué idioma ----------

export function idiomaQueToca() {
  const d = dentroDe(-13), fr = R.minutos("fr", d), en = R.minutos("en", d), total = fr + en;
  if (!total) return { lang: "fr", por: "El francés es el que tiene más camino" };
  const falta = PARTE_FR - fr / total;
  const pendFr = R.tocan("fr").length, pendEn = R.tocan("en").length;
  // lo pendiente empuja, pero con tope: si no, un montón de francés dejaría el inglés en la cuneta
  const empuje = Math.max(-.08, Math.min(.08, (pendFr - pendEn) * .008));
  const lang = falta + empuje >= 0 ? "fr" : "en";
  if (lang === "en") return { lang, por: pendEn > pendFr ? `Tienes ${pendEn} piezas de inglés esperando` : "Al inglés le toca: últimamente todo ha sido francés" };
  return { lang, por: pendFr > 8 ? `${pendFr} frases de francés están a punto de olvidarse` : "Al francés le falta tiempo esta quincena" };
}

// ---------- Los pasos posibles ----------
// Cada paso: { tipo, min, nombre, ... } y, para elegir, cuánto falta hace (peso) y por qué.

const P = (tipo, min, nombre, extra = {}) => ({ tipo, min, nombre, ...extra });
export const paso = {
  repaso: (lang, max) => { const ids = R.tocan(lang).slice(0, max).map((f) => f.id); return P("repaso", Math.max(1, Math.round(ids.length * .22)), "Repaso", { lang, ids }); },
  nuevas: (lang, n = 6) => { const ids = R.nuevas(lang, n).map((f) => f.id); return P("nuevas", Math.max(2, Math.round(ids.length * .7)), "Frases nuevas", { lang, ids }); },
  leccion: (id) => P("leccion", 6, leccionDe.get(id).titulo, { lang: leccionDe.get(id).lang, id }),
  sonido: (id) => P("sonido", 5, sonidoDe.get(id).nombre, { lang: sonidoDe.get(id).lang, id }),
  escena: (d) => P("escena", 5, d.titulo, { lang: d.lang, id: d.id }),
  dictado: (lang) => P("dictado", 4, "Escribir de oído", { lang }),
  mono: (u, min = 6) => P("mono", min, u.mono.titulo, { lang: u.lang, id: u.id }),
  escribir: (u) => P("escribir", 12, "Escribir", { lang: u.lang, id: u.id }),
  video: (v, min) => P("video", min ?? v.min, v.titulo, { lang: v.lang, id: v.id }),
  claude: (lang, min = 8) => P("claude", min, "Hablar con Claude", { lang }),
  nativo: () => P("nativo", 10, "Llamada", { lang: "fr" }),
  intrusos: () => P("intrusos", 2, "Fuera el italiano", { lang: "fr" }),
  pista: (lang, min) => P("pista", min, "Pista para andar", { lang }),
};

// Cuánto vas por detrás de un viaje que llegara justo a finales de mayo: de 0 (al día) a 1.
export function atraso(lang) {
  const sale = datos.ajustes.desde ?? dia(), total = distancia(sale, FINAL) || 1;
  return Math.max(0, Math.min(1, distancia(sale, dia()) / total) - R.recorrido(lang));
}

function candidatos(lang, sitio) {
  const u = R.actual(lang), hoy = dia(), c = [];
  const poner = (peso, por, hacer) => c.push({ peso, por, paso: hacer });
  const vistas = R.vistas(lang).length, porVer = R.nuevas(lang, 6).length;
  const cola = Math.max(0, R.tocan(lang).length - 20); // lo que seguirá pendiente después del repaso de hoy
  const a = R.avance(u);

  // Lo que se ha torcido va antes que lo nuevo.
  for (const f of R.flojo(lang).slice(0, 4)) {
    if (!f.toca || f.fuerza > .82 || (f.tipo === "intrusos" && R.desde(lang, "intrusos") < 5)) continue;
    const peso = 2.2 + (1 - f.fuerza) * 2.4;
    const por = f.errores ? `Claude te ha corregido esto ${f.errores} ${f.errores === 1 ? "vez" : "veces"}: ${f.nombre}` : `Aquí fallaste la última vez: ${f.nombre}`;
    if (f.tipo === "leccion") poner(peso, por, () => paso.leccion(f.id));
    if (f.tipo === "sonido") poner(peso, por, () => paso.sonido(f.id));
    if (f.tipo === "intrusos") poner(peso, `Se te ha colado el italiano ${f.errores} ${f.errores === 1 ? "vez" : "veces"}`, () => paso.intrusos());
  }

  // Si vas por detrás, las frases nuevas pesan más; si se amontona el repaso, menos.
  if (porVer && cola < 40) poner(3.1 + Math.min(1.2, atraso(lang) * 7) - Math.min(1.4, cola * .035), a.vistas ? `Te quedan frases por ver en ${u.ciudad}` : "Ciudad nueva. Primero las frases: son lo que vas a usar", () => paso.nuevas(lang));
  const l = gramatica[lang].find((g) => g.unidad === u.id);
  if (l && !datos.lecciones[l.id] && (a.vistas >= .35 || (sitio === "mesa" && porVer))) poner(a.vistas >= .35 ? 3.4 : 2.6, `La regla que sostiene las frases de ${u.ciudad}`, () => paso.leccion(l.id));

  const e = dialogos.find((d) => d.lang === lang && !datos.escenas[d.id] && unidadDe.get(d.unidad).n <= u.n && R.avance(unidadDe.get(d.unidad)).vistas >= .45);
  if (e) poner(2.9, "Ya tienes las frases. Ahora, úsalas con alguien delante", () => paso.escena(e));

  const s = sonidos.find((x) => x.lang === lang && !datos.sonidos[x.id]);
  if (s && vistas + porVer >= 6) poner(1.5 + Math.min(1.6, R.desde(lang, "sonido") * .16), lang === "en" ? "Tu inglés suena americano: esto lo mueve hacia el británico" : "Un sonido que en español no existe", () => paso.sonido(s.id));

  if (vistas >= 6) poner(1.2 + Math.min(1.8, R.desde(lang, "dictado") * .18), "Entender de oído es lo que no regala el español", () => paso.dictado(lang));
  if (vistas >= 12 || lang === "en") poner(1.4 + Math.min(2, R.desde(lang, "mono") * .2), "Al hablar solo salen los huecos", () => paso.mono(u));
  if (lang === "fr" && vistas >= 20 && R.desde(lang, "intrusos") >= 7) poner(1 + Math.min(1.2, R.desde(lang, "intrusos") * .1), "Dos minutos para separar francés e italiano", () => paso.intrusos());
  if (sitio === "mesa" && (lang === "en" || u.n >= 4)) poner(.6 + Math.min(2.2, R.desde(lang, "escribir") * .13), "En el examen, escribir vale lo mismo que hablar", () => paso.escribir(u));
  if (sitio !== "sofa" && (lang === "en" || u.n >= 2)) poner(1 + Math.min(2.2, R.desde(lang, "claude") * .16), "Hace días que no hablas con nadie", () => paso.claude(lang));
  return c.sort((x, y) => y.peso - x.peso);
}

export function videoQueToca(lang, max = 99) {
  const u = R.actual(lang), v = videos.filter((x) => x.lang === lang);
  const sin = v.filter((x) => !datos.videos[x.id]);
  const cabe = sin.filter((x) => x.min <= max);
  return cabe.find((x) => x.unidad === u.id) ?? cabe.find((x) => unidadDe.get(x.unidad).n <= u.n + 1) ?? sin.find((x) => x.unidad === u.id) ?? sin[0] ?? v[0];
}

// ---------- Montar la sesión ----------

const HABLA = ["escena", "mono", "claude", "sonido"];

// otra: cuántas veces has pedido otra cosa. Cada vez se salta la primera opción.
export function proponer({ min, sitio, lang, otra = 0 }) {
  const auto = lang ? { lang, por: "" } : idiomaQueToca();
  lang = auto.lang;
  const u = R.actual(lang), pend = R.tocan(lang).length, pasos = [];
  let por = auto.por, titulo = `${u.ciudad}: ${u.tema.toLowerCase()}`;
  const c = candidatos(lang, sitio);

  const meter = (lista, tope) => {
    const x = lista.find((y) => !pasos.some((p) => p.tipo === y.p.tipo) && y.p.min <= tope);
    if (!x) return false;
    pasos.push(x.p);
    if (!por || pasos.length <= 2) por = x.por;
    return true;
  };
  const listos = (filtro = () => true) => c.map((x) => ({ ...x, p: x.paso() })).filter((x) => filtro(x.p));

  if (sitio === "paseo") {
    const orden = ["pista", "claude", "mono"].slice();
    const vistas = R.vistas(lang).length;
    let i = otra % (min >= 15 && (vistas >= 12 || lang === "en") ? 3 : 1);
    if (orden[i] === "pista") {
      pasos.push(paso.pista(lang, min <= 5 ? 5 : min <= 15 ? 12 : 15));
      por = "Con cascos y el móvil en el bolsillo: te lo digo en español, lo dices tú, te lo digo bien";
      if (min > 15) pasos.push(paso.mono(u, 6));
    } else if (orden[i] === "claude") { pasos.push(paso.claude(lang, Math.min(15, min))); por = "Conversación por voz, andando, sin mirar la pantalla"; }
    else { pasos.push(paso.mono(u, 6)); if (min > 15) pasos.push(paso.pista(lang, 12)); por = "Háblale al perro: nadie te corta"; }
  } else if (sitio === "sofa") {
    const pulgar = () => { por = "Sin sonido, con el pulgar"; return pend >= 4 ? paso.repaso(lang, 20) : paso.nuevas(lang, 6); };
    if (min <= 5 || otra % 2 === 1) pasos.push(pulgar());
    else {
      const v = videoQueToca(lang, min <= 15 ? 15 : 60);
      pasos.push(paso.video(v, Math.min(v.min, min)));
      por = v.por; titulo = v.titulo;
      if (min - v.min >= 5) pasos.unshift(pend >= 4 ? paso.repaso(lang, 12) : paso.nuevas(lang, 6)); // si el vídeo se queda corto, antes van frases
    }
  } else {
    const lista = listos();
    const girada = lista.slice(otra % Math.max(1, lista.length)).concat(lista.slice(0, otra % Math.max(1, lista.length)));
    if (min <= 5) {
      if (pend >= 5 && otra === 0) { pasos.push(paso.repaso(lang, 20)); por = `${pend} frases a punto de olvidarse: es el momento justo de sacarlas`; }
      else if (!meter(girada, 6)) pasos.push(paso.repaso(lang, 20));
    } else {
      if (pend >= 4) pasos.push(paso.repaso(lang, min <= 15 ? 20 : 32));
      const usado = () => pasos.reduce((s, p) => s + p.min, 0);
      meter(girada, min - usado() + 2);
      if (min > 15) meter(girada.filter((x) => HABLA.includes(x.p.tipo)), min - usado() + 2);
      while (usado() < min - 5 && meter(girada, min - usado() + 2)) { /* se rellena con lo siguiente que haga falta */ }
      const fuerte = pasos.find((p) => p.tipo !== "repaso");
      if (fuerte) por = lista.find((x) => x.p.tipo === fuerte.tipo && x.p.nombre === fuerte.nombre)?.por ?? por;
    }
  }
  const limpios = pasos.filter((p) => !["repaso", "nuevas"].includes(p.tipo) || p.ids.length);
  if (!limpios.length) { limpios.push(paso.mono(u)); por = "Al hablar solo salen los huecos"; }
  return { lang, titulo, por, pasos: limpios, min: limpios.reduce((s, p) => s + p.min, 0), sitio, unidad: u };
}

// ---------- El camino hasta mayo ----------

export const quedan = () => Math.max(0, distancia(dia(), FINAL));
export const controlDeAhora = () => controles.find((c) => dia() >= c.desde && dia() <= c.hasta);
export const siguienteControl = () => controles.find((c) => c.hasta >= dia());
export const hechoControl = (c, lang) => { const f = datos.controles[`${c.id}/${lang}`]; return f?.listo ? f : null; };
export const siguienteReto = (lang) => retos.filter((r) => !datos.retos[r.id] && (!lang || r.lang === lang))[0];

// A qué ritmo vas y cuándo llegarías al final de la ruta. Sin dos semanas de datos, no se inventa nada.
export function pronostico(lang) {
  const s = Object.values(datos.sesiones).filter((x) => x.lang === lang).map((x) => x.d).sort();
  const hecho = R.recorrido(lang);
  if (!s.length) return { listo: false, hecho };
  const dias = distancia(s[0], dia()) + 1;
  if (dias < 14 || hecho <= 0) return { listo: false, hecho, faltan: Math.max(1, 14 - dias) };
  const porDia = hecho / dias, falta = Math.ceil((1 - hecho) / porDia);
  return { listo: true, hecho, llegas: falta > 700 ? null : dentroDe(falta), al30: Math.min(1, hecho + porDia * quedan()) };
}

// La última semana, en una línea: qué se ha encendido y qué ha costado.
export function balance() {
  const d = lunes(), encendidas = Object.entries(datos.frases).filter(([, e]) => e.c >= R.FIRME && e.u >= d).length;
  return { ...R.estaSemana(), encendidas, sesiones: R.sesionesDe(null, d).length };
}
export { unidades };
