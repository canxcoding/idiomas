// Piezas pequeñas que usan todas las pantallas: crear HTML, iconos, hojas que suben, avisos.

import { datos } from "./datos.js";

// ---------- Crear HTML ----------

const LIMPIO = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const limpiar = (texto) => String(texto ?? "").replace(/[&<>"']/g, (c) => LIMPIO[c]);

// En los textos hay dos formatos: **negrita** y *cursiva* (lo que está en el otro idioma).
export const formato = (texto, lang) =>
  limpiar(texto).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, `<em${lang ? ` lang="${lang}"` : ""}>$1</em>`).replace(/\n/g, "<br>");

export function crear(html) {
  const caja = document.createElement("template");
  caja.innerHTML = html.trim();
  return document.importNode(caja.content, true).firstElementChild;
}

// Los encargos y retos hablan de {n}: la persona francesa que pongas en Ajustes. Solo se guarda en tu progreso.
export const conNombre = (texto) => texto.replaceAll("{n}", datos.ajustes.nativo?.trim() || "tu gente de Francia");

// ---------- Iconos: cuadrícula de 24, trazo de 1,6 ----------

const TRAZOS = {
  hoy: '<path d="M4 13.5a8 8 0 0 1 16 0"/><path d="M2.500 17.5h19M12 2.5v1.800M4.600 5.6l1.200 1.3M19.400 5.6l-1.2 1.3"/>',
  viaje: '<path d="m9 4.5-5.5 2v13l5.500-2 6 2 5.5-2v-13l-5.5 2zM9 4.5v13M15 6.5v13"/>',
  hablar: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.5a6.500 6.5 0 0 0 13 0M12 18v3"/>',
  cuaderno: '<path d="M6 3.5h11a1.500 1.5 0 0 1 1.5 1.5v14a1.500 1.5 0 0 1-1.5 1.5H6zM6 3.5v17M9.500 8h5.500M9.500 11.5h5.500"/>',
  meta: '<path d="M6 21V3.500M6 4.5c4-2 7 2 12 0v9c-5 2-8-2-12 0"/>',
  ajustes: '<path d="M4 7.5h9M17.500 7.5H20M4 16.5h2.500M11 16.5h9"/><circle cx="15.2" cy="7.5" r="2.3"/><circle cx="8.7" cy="16.5" r="2.3"/>',
  paseo: '<circle cx="13" cy="4.3" r="1.8"/><path d="m9 21 2.3-5.5L9.500 13l1-5 3 .5 2 3 2.5 1M11.300 15.5 14 17.5l.8 3.5M10.500 8 7.5 10v3"/>',
  mesa: '<path d="M3.500 10.5h17M5.500 10.5V19M18.500 10.5V19M8.500 7h7"/>',
  sofa: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 20.5h8M10.500 8.7v4.600l4-2.3z"/>',
  oir: '<path d="M4 9.5v5h3.500L12 18.5v-13L7.500 9.5zM15.500 9a4.200 4.2 0 0 1 0 6M18.200 6.5a8 8 0 0 1 0 11"/>',
  lento: '<path d="M4 9.5v5h3.500L12 18.5v-13L7.500 9.5zM16 12h5"/>',
  hecho: '<path d="m5 12.6 4.6 4.6L19 7.6"/>',
  cerrar: '<path d="M6 6l12 12M18 6 6 18"/>',
  atras: '<path d="m14.500 5-7 7 7 7"/>',
  sigue: '<path d="m9.500 5 7 7-7 7"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  fuera: '<path d="M8 16 17 7M9.500 7H17v7.500"/>',
  copiar: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.4"/><path d="M15.500 8.5V7a2.500 2.5 0 0 0-2.5-2.5H7A2.500 2.5 0 0 0 4.5 7v6A2.500 2.5 0 0 0 7 15.5h1.500"/>',
  pegar: '<rect x="5" y="5" width="14" height="15.5" rx="2.4"/><path d="M9 5V3.500h6V5M9 11h6M9 14.5h4"/>',
  pasar: '<path d="M4 8.5h15M15.500 5 19 8.5 15.5 12M20 15.5H5M8.500 12 5 15.5 8.5 19"/>',
  bajar: '<path d="M12 4v11M7.500 10.8 12 15.3l4.500-4.5M5 19.5h14"/>',
  pista: '<path d="M9.300 17.5h5.400M10.300 20.5h3.400M8.800 14.6a5.900 5.9 0 1 1 6.4 0c-.5.4-.7.9-.7 1.5v1.400h-5v-1.4c0-.6-.2-1.1-.7-1.5z"/>',
  claude: '<path d="M20 11.5a7.500 7.5 0 0 1-7.5 7.5c-1.2 0-2.3-.2-3.3-.7L4.500 19.5l1.300-4A7.500 7.5 0 1 1 20 11.5z"/>',
  otra: '<path d="M19.500 12a7.500 7.5 0 1 1-2.3-5.4"/><path d="M19.500 4v4.500H15"/>',
  borrar: '<path d="M5 7h14M10 7V4.800h4V7M7 7l.8 12.5h8.400L17 7"/>',
  telefono: '<path d="M7 3.5h2.500l1.500 4-2 1.5a11 11 0 0 0 6 6l1.500-2 4 1.5V17a3 3 0 0 1-3.2 3A16.500 16.5 0 0 1 4 6.7 3 3 0 0 1 7 3.5z"/>',
  frases: '<path d="M4 6.5h16M4 12h11M4 17.5h7"/>',
  regla: '<path d="M5 19.5 12 4.5l7 15M8 13.5h8"/>',
  escribir: '<path d="m4.500 19.5.9-4L16 4.9a1.900 1.9 0 0 1 2.7 0l.4.4a1.900 1.9 0 0 1 0 2.7L8.500 18.6z"/>',
  video: '<path d="M8.500 5.6v12.800L19 12z"/>',
  pausa: '<path d="M8.500 5.5v13M15.500 5.5v13"/>',
  escena: '<path d="M4 5.5h11v7.500H8.500L5.500 16v-3H4zM18 9h2.500v8H19v2.500L16.500 17H11"/>',
  sonido: '<path d="M4 12h2l2-6 3 13 3-15 2.5 11 1.5-3h2"/>',
  buscar: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m15.500 15.5 4.5 4.5"/>',
  bandera: '<path d="M6 21V3.500M6 4.5h12l-2.5 4 2.5 4H6"/>',
};
export const icono = (nombre) =>
  `<svg class="icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRAZOS[nombre]}</svg>`;
export const ICONO_PASO = { repaso: "otra", nuevas: "frases", leccion: "regla", sonido: "sonido", escena: "escena", dictado: "oir", mono: "hablar", escribir: "escribir", video: "video", claude: "claude", nativo: "telefono", intrusos: "pasar", pista: "paseo", control: "bandera" };

// ---------- El cartel de entrada a la ciudad ----------
// En Francia, chapa blanca con marco rojo y mayúsculas. En el Reino Unido, marco negro. Cada idioma, su cartel.
export const cartel = (u, talla = "") => `<span class="cartel ${u.lang} ${talla}" lang="${u.lang}"><b>${limpiar(u.lang === "fr" ? u.ciudad.toUpperCase() : u.ciudad)}</b></span>`;

export const rotulo = (texto, dato = "") => `<h2 class="rotulo"><span>${limpiar(texto)}</span>${dato && `<small>${limpiar(dato)}</small>`}</h2>`;

// Elegir una entre varias. opciones: [[valor, texto, icono?]]
export const elegir = (nombre, opciones, actual, dicho) => `<div class="elegir" role="radiogroup" aria-label="${limpiar(dicho)}">${opciones.map(([v, t, i]) =>
  `<label${i ? ` title="${limpiar(t)}"` : ""}><input type="radio" name="${nombre}" value="${v}"${String(v) === String(actual) ? " checked" : ""}><span>${i ? icono(i) + `<em>${limpiar(t)}</em>` : limpiar(t)}</span></label>`).join("")}</div>`;
export const idiomas = (actual, nombre = "lang") => elegir(nombre, [["fr", "Francés"], ["en", "Inglés"]], actual, "Idioma");

export function duracion(min) {
  min = Math.round(min);
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}
export const reloj = (seg) => `${Math.floor(seg / 60)}:${String(Math.floor(seg % 60)).padStart(2, "0")}`;
export const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
export const barajar = (lista) => { const l = [...lista]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

// ---------- Hoja que sube desde abajo ----------

export function hoja(html, { clase = "", alCerrar } = {}) {
  const d = crear(`<dialog class="hoja ${clase}"><button type="button" class="redondo cierra" aria-label="Cerrar">${icono("cerrar")}</button><div class="dentro">${html}</div></dialog>`);
  document.body.append(d);
  const cerrar = () => { if (d.open) d.close(); };
  d.querySelector(".cierra").onclick = cerrar;
  d.addEventListener("click", (e) => { if (e.target === d) cerrar(); });
  d.addEventListener("close", () => { alCerrar?.(); setTimeout(() => d.remove(), 350); });
  d.showModal();
  d.querySelector(".dentro").scrollTop = 0;
  return Object.assign(d, { cerrar });
}

// ---------- Avisos cortos ----------

let relojAviso;
export function avisar(texto) {
  const caja = document.querySelector("#aviso");
  caja.textContent = texto;
  // dentro de una hoja abierta el aviso tiene que ir encima
  (document.querySelector("dialog[open]") ?? document.body).append(caja);
  requestAnimationFrame(() => caja.classList.add("visible"));
  clearTimeout(relojAviso);
  relojAviso = setTimeout(() => { caja.classList.remove("visible"); setTimeout(() => document.body.append(caja), 300); }, 3400);
}

export async function copiar(texto, dicho = "Copiado") {
  try { await navigator.clipboard.writeText(texto); avisar(dicho); return true; }
  catch { avisar("El navegador no deja copiar aquí"); return false; }
}
export const enMovil = () => matchMedia("(pointer: coarse)").matches;

// En el móvil abre el menú de compartir (eliges Claude, WhatsApp…). En el ordenador, copia.
export async function mandar(texto, dicho = "Copiado. Pégalo en Claude") {
  if (navigator.share && enMovil()) {
    try { await navigator.share({ text: texto }); return true; }
    catch (e) { if (e.name === "AbortError") return false; }
  }
  return copiar(texto, dicho);
}

// Botón que pide confirmación tocando otra vez.
export function confirmar(boton, dicho, hacer) {
  if (boton.dataset.seguro) return hacer();
  const antes = boton.innerHTML;
  boton.dataset.seguro = "1"; boton.textContent = dicho;
  setTimeout(() => { delete boton.dataset.seguro; if (boton.isConnected) boton.innerHTML = antes; }, 3500);
}

export const vibrar = (ms = 8) => navigator.vibrate?.(ms);
