// Todo lo que la app recuerda de ti. Se guarda en este navegador en cuanto contestas algo, no al acabar.
// Para el otro dispositivo: sincro.js (solo) o exportar/importar (a mano).

const CLAVE = "canx-idiomas:v1";
const COPIA = "canx-idiomas:ayer"; // la foto del último día, por si la buena se estropea

// Todos los campos son cajones con nombre: { "fr1-03": {...} }. Así juntar dos dispositivos es siempre lo mismo.
const CAMPOS = {
  frases: {},       // "fr1-03": { c: caja, t: cuándo vuelve, a: aciertos, f: fallos, u: último día }
  propias: {},      // "p-…": { lang, es, txt, nota, tag, de } frases tuyas: cazadas, corregidas, de una llamada
  lecciones: {},    // "g-negacion": { c, t, ok: 0–1, n, u }
  sonidos: {},      // "s-u": { c, t, ok, n, u }
  escenas: {},      // "d-gare": { n, ok, u }
  videos: {},       // "tCd_4uCD5eo": { u, caza }
  sesiones: {},     // "1798…": { d: día, lang, min, sitio, pasos, n, ok }
  grabaciones: {},  // "v-…": { lang, tema, d, seg } el sonido está en este dispositivo (IndexedDB)
  textos: {},       // "x-…": { lang, tipo, tema, d, texto } monólogos pasados a texto y redacciones
  notas: {},        // "n-…": { lang, parte, v: 0–100, d, de }
  controles: {},    // "c1/fr": { d, memoria, oido, gramatica }
  retos: {},        // "r1": { d, que }
  encargos: {},     // "fr1": día
  diario: {},       // "2027-01-11": { fr: "…", en: "…" }
  oido: {},         // "fr": { ok, n } media móvil de los dictados
  ajustes: {},      // nativo, modo, examen…
};

const vacio = () => ({ ...structuredClone(CAMPOS), cuando: {} });
const esCajon = (x) => x && typeof x === "object" && !Array.isArray(x);

// De lo que llega de fuera (otro dispositivo, un texto pegado) solo se acepta lo que tiene la forma correcta.
function revisado(otro) {
  const d = vacio();
  for (const campo of Object.keys(d)) if (esCajon(otro?.[campo])) d[campo] = { ...otro[campo] };
  return d;
}

function leer() {
  for (const clave of [CLAVE, COPIA]) {
    try {
      const guardado = JSON.parse(localStorage.getItem(clave));
      if (esCajon(guardado)) return revisado(guardado);
    } catch { /* si está roto, se prueba con la copia */ }
  }
  return vacio();
}

export const datos = leer();

// ---------- Guardar ----------

const retrato = () => {
  const r = {};
  for (const campo of Object.keys(CAMPOS)) for (const [k, v] of Object.entries(datos[campo])) r[`${campo}/${k}`] = JSON.stringify(v);
  return r;
};
let foto = retrato();
export let falloAlGuardar = false;

const escribir = () => {
  try { localStorage.setItem(CLAVE, JSON.stringify(datos)); falloAlGuardar = false; }
  catch { falloAlGuardar = true; }
  return !falloAlGuardar;
};

export function guardar() {
  const nueva = retrato(), ahora = Date.now();
  for (const k of new Set([...Object.keys(foto), ...Object.keys(nueva)])) if (foto[k] !== nueva[k]) datos.cuando[k] = ahora;
  foto = nueva;
  const bien = escribir();
  dispatchEvent(new Event("guardado"));
  return bien;
}

addEventListener("storage", (e) => {
  if (e.key === CLAVE && e.newValue && juntar(JSON.parse(e.newValue))) dispatchEvent(new Event("juntado"));
});

// Una copia al día, y pedirle al navegador que no borre nada para hacer sitio.
export function asegurar() {
  try {
    const hoy = dia();
    if (localStorage.getItem(COPIA + ":dia") !== hoy && Object.keys(datos.sesiones).length) {
      localStorage.setItem(COPIA, JSON.stringify(datos));
      localStorage.setItem(COPIA + ":dia", hoy);
    }
  } catch { /* sin sitio para la copia: la buena sigue */ }
  return navigator.storage?.persist?.().catch(() => false) ?? Promise.resolve(false);
}

// ---------- Fechas ----------

const dos = (n) => String(n).padStart(2, "0");
export const dia = (f = new Date()) => `${f.getFullYear()}-${dos(f.getMonth() + 1)}-${dos(f.getDate())}`;
export const fecha = (d) => { const [a, m, x] = d.split("-").map(Number); return new Date(a, m - 1, x); };
export const dentroDe = (n, d = dia()) => { const f = fecha(d); f.setDate(f.getDate() + n); return dia(f); };
export const lunes = (d = dia()) => dentroDe(-((fecha(d).getDay() + 6) % 7), d);
export const distancia = (a, b) => Math.round((fecha(b) - fecha(a)) / 86400000);
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const enLetra = (d) => `${fecha(d).getDate()} de ${MESES[fecha(d).getMonth()]}`;
export const corta = (d) => `${fecha(d).getDate()} ${MESES[fecha(d).getMonth()].slice(0, 3)}`;

export const nuevoId = (letra) => `${letra}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

// ---------- Llevarse el progreso ----------

const MARCA = "canxidiomas1:";
export function exportar() {
  const bytes = new TextEncoder().encode(JSON.stringify(datos));
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return MARCA + btoa(s);
}
export function importar(texto) {
  const limpio = texto.replace(/\s/g, "");
  if (!limpio.startsWith(MARCA)) throw new Error("formato");
  const bytes = Uint8Array.from(atob(limpio.slice(MARCA.length)), (c) => c.charCodeAt(0));
  juntar(JSON.parse(new TextDecoder().decode(bytes)));
  guardar();
}

const enOrden = (x) => (Array.isArray(x) ? x.map(enOrden) : esCajon(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, enOrden(x[k])])) : x);
export const resumen = (d = datos) => JSON.stringify(enOrden(revisado(d)));

// Junta otro progreso con este. De cada cosa gana lo último que hiciste, en el dispositivo que sea.
// Si no se sabe cuál es más nuevo, no se pierde nada. Devuelve si aquí ha cambiado algo.
export function juntar(traido) {
  const otro = revisado(traido), antes = resumen();
  for (const campo of Object.keys(CAMPOS)) {
    const mio = datos[campo], suyo = otro[campo];
    const marcas = Object.keys(otro.cuando).filter((m) => m.startsWith(campo + "/")).map((m) => m.slice(campo.length + 1));
    for (const k of new Set([...Object.keys(mio), ...Object.keys(suyo), ...marcas])) {
      const m = `${campo}/${k}`, a = datos.cuando[m] ?? 0, b = otro.cuando[m] ?? 0;
      if (b > a) {
        if (suyo[k] === undefined) delete mio[k]; else mio[k] = suyo[k];
        datos.cuando[m] = b;
      } else if (a === b && suyo[k] !== undefined) {
        if (mio[k] === undefined || JSON.stringify(enOrden(suyo[k])) > JSON.stringify(enOrden(mio[k]))) mio[k] = suyo[k];
      }
    }
  }
  foto = retrato();
  const cambia = resumen() !== antes;
  if (cambia) escribir();
  return cambia;
}

export function borrarTodo() {
  for (const campo of Object.keys(datos)) datos[campo] = {};
  foto = retrato();
  localStorage.removeItem(COPIA);
  localStorage.removeItem(COPIA + ":dia");
  escribir();
  dispatchEvent(new Event("borrado"));
}
