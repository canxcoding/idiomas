// El móvil y el ordenador, con el mismo progreso y sin copiar nada a mano.
// Se guarda en un "gist" secreto: una nota en tu cuenta de GitHub. Cada dispositivo la lee, la junta con lo suyo y la actualiza.
// Para entrar usa una clave que creas tú y que solo sirve para gists. Se queda en este dispositivo: nunca va dentro del progreso.

import { datos, juntar, guardar, resumen } from "./datos.js";

const CLAVE = "canx-idiomas:enlace"; // { clave, gist, ultima }
const ARCHIVO = "canx-idiomas.json";
const API = "https://api.github.com";

const leer = () => { try { return JSON.parse(localStorage.getItem(CLAVE)); } catch { return null; } };
let enlace = leer();
let problema = ""; // "", "red", "clave", "permiso", "github"
let enMarcha = null, pendiente = false, reloj;

export const conectado = () => Boolean(enlace);
export const estado = () => ({ problema, ultima: enlace?.ultima ?? 0 });

export const dondeCrearla = (nombre) =>
  `https://github.com/settings/tokens/new?scopes=gist&description=${encodeURIComponent(`canx.idiomas en el ${nombre}`)}`;

const fallo = (tipo) => Object.assign(new Error(tipo), { tipo });
const anotar = () => localStorage.setItem(CLAVE, JSON.stringify(enlace));

async function pedir(ruta, { metodo = "GET", cuerpo, clave = enlace.clave } = {}) {
  let r;
  try {
    r = await fetch(API + ruta, {
      method: metodo, cache: "no-store", body: cuerpo && JSON.stringify(cuerpo),
      headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${clave}` },
    });
  } catch { throw fallo("red"); }
  if (r.status === 401) throw fallo("clave");
  if (r.status === 404 && metodo === "GET") throw fallo("no-esta");
  if (r.status === 403 || r.status === 404) throw fallo("permiso");
  if (!r.ok) throw fallo("github");
  return { datos: await r.json(), permisos: r.headers.get("x-oauth-scopes") };
}

const contenido = () => ({ files: { [ARCHIVO]: { content: JSON.stringify(datos) } } });

// Busca la nota en tu cuenta. Si es el primer dispositivo que conectas, la crea.
async function buscarNota(clave) {
  const { datos: notas, permisos } = await pedir("/gists?per_page=100", { clave });
  if (permisos && permisos.split(",").some((p) => p.trim() && p.trim() !== "gist")) throw fallo("de-mas");
  const mias = notas.filter((n) => n.files[ARCHIVO]).sort((a, b) => (a.created_at < b.created_at ? -1 : 1));
  if (mias.length) return mias[0].id;
  const nueva = await pedir("/gists", { metodo: "POST", clave, cuerpo: { description: "Progreso de canx.idiomas", public: false, ...contenido() } });
  return nueva.datos.id;
}

// canx.código vive en la misma dirección y puede tener ya una clave de gists en este dispositivo.
// Solo se usa si lo pides tú con el botón.
export function claveDeCodigo() {
  try { return JSON.parse(localStorage.getItem("canx-codigo:enlace"))?.clave ?? null; } catch { return null; }
}

export async function conectar(texto) {
  const clave = texto.trim();
  if (!/^(ghp|github_pat)_\w{20,}$/.test(clave)) throw fallo("forma");
  enlace = { clave, gist: await buscarNota(clave), ultima: 0 };
  anotar();
  await sincronizar();
}

export function desconectar() {
  enlace = null; problema = ""; pendiente = false;
  clearTimeout(reloj);
  localStorage.removeItem(CLAVE);
}

async function unaVuelta() {
  let suyo = null;
  try {
    const { datos: nota } = await pedir(`/gists/${enlace.gist}`);
    const archivo = nota.files[ARCHIVO];
    const texto = archivo?.truncated ? await (await fetch(archivo.raw_url)).text() : archivo?.content;
    suyo = texto ? JSON.parse(texto) : null;
  } catch (e) {
    if (e.tipo !== "no-esta") throw e;
    enlace.gist = await buscarNota(enlace.clave); // la nota se ha borrado: se hace otra
  }
  if (suyo && juntar(suyo)) { guardar(); dispatchEvent(new Event("juntado")); }
  pendiente = false;
  if (!suyo || resumen() !== resumen(suyo)) await pedir(`/gists/${enlace.gist}`, { metodo: "PATCH", cuerpo: contenido() });
}

// Trae lo del otro dispositivo, lo junta y sube el resultado. Devuelve si ha salido bien.
export function sincronizar() {
  if (!enlace) return Promise.resolve(false);
  clearTimeout(reloj);
  enMarcha ??= unaVuelta().then(
    () => { if (enlace) { problema = ""; enlace.ultima = Date.now(); anotar(); } return true; },
    (e) => { if (enlace) problema = ["red", "clave", "permiso"].includes(e.tipo) ? e.tipo : "github"; pendiente = true; return false; },
  ).finally(() => { enMarcha = null; dispatchEvent(new Event("sincronizado")); });
  return enMarcha;
}

// Cuándo: al abrir, un rato después de cada cambio, y al salir de la app o volver a ella.
export function empezar() {
  sincronizar();
  addEventListener("guardado", () => {
    if (!enlace) return;
    pendiente = true;
    clearTimeout(reloj);
    reloj = setTimeout(sincronizar, 15000);
  });
  addEventListener("borrado", desconectar);
  addEventListener("online", sincronizar);
  document.addEventListener("visibilitychange", () => {
    if (!enlace || problema === "clave") return;
    if (document.hidden ? pendiente : Date.now() - enlace.ultima > 60000) sincronizar();
  });
}
