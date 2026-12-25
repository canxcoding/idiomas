// Todo lo que se hace con la boca, a un toque.

import * as R from "./repaso.js";
import * as Mapa from "./mapa.js";
import * as Guia from "./guia.js";
import { crear, icono, idiomas, limpiar, hoja } from "./piezas.js";
import { suelto } from "./sesion.js";
import { datos } from "./datos.js";
import { sonidos, dialogos, unidadDe, unidades } from "../contenido/indice.js";

let lang = "fr";
const hace = (l, tipo) => { const d = R.desde(l, tipo); return !Object.values(datos.sesiones).some((s) => s.lang === l && s.pasos?.includes(tipo)) ? "Sin estrenar" : d === 0 ? "Hoy" : d === 1 ? "Ayer" : `Hace ${d} días`; };

export function hablar() {
  const el = crear(`<main class="pantalla hojas hablar" tabindex="-1"><div class="cielo"></div><div class="contenido">
    <header class="con-mando"><h1 tabindex="-1">Hablar</h1>${idiomas(lang)}</header><div class="puertas-hablar"></div></div></main>`);
  const caja = el.querySelector(".puertas-hablar");
  function pintar() {
    const u = R.actual(lang), quien = datos.ajustes.nativo || "alguien francés";
    const distintos = sonidos.filter((s) => s.lang === lang).length, bien = sonidos.filter((s) => s.lang === lang && datos.sonidos[s.id]?.ok >= .8).length;
    const escenas = dialogos.filter((d) => d.lang === lang), hechas = escenas.filter((d) => datos.escenas[d.id]).length;
    const puerta = (tipo, ico, nombre, que, dato, clase = "") => `<button type="button" class="puerta relieve ${clase}" data-p="${tipo}">${icono(ico)}<span><b>${nombre}</b><small>${limpiar(que)}</small></span><em>${dato}</em></button>`;
    caja.innerHTML =
      puerta("claude", "claude", "Con Claude", "Por voz, y vuelve corregido", hace(lang, "claude"), "ancha") +
      (lang === "fr" ? puerta("nativo", "telefono", `Con ${limpiar(quien)}`, "Diez minutos con chuleta", hace("fr", "nativo"), "ancha") : "") +
      puerta("mono", "hablar", "Monólogo", u.mono.titulo, hace(lang, "mono")) +
      puerta("escena", "escena", "Escenas", "Te hablan y contestas", `${hechas} de ${escenas.length}`) +
      puerta("sonido", "sonido", "Sonidos", lang === "fr" ? "Los que el español no tiene" : "De americano a británico", `${bien} de ${distintos}`) +
      puerta("pista", "paseo", "Para andar", "Con cascos y pantalla apagada", hace(lang, "pista"));
    Mapa.senalar(null); Mapa.mirarPais(lang, [0, 0, innerWidth, innerHeight], { luz: .3 });
  }
  el.addEventListener("change", (e) => { if (e.target.name === "lang") { lang = e.target.value; pintar(); } });
  caja.onclick = (e) => {
    const b = e.target.closest("[data-p]"); if (!b) return;
    const u = R.actual(lang), p = b.dataset.p;
    if (p === "claude") return suelto(Guia.paso.claude(lang), u.id);
    if (p === "nativo") return suelto(Guia.paso.nativo(), u.id);
    if (p === "pista") return suelto(Guia.paso.pista(lang, 12), u.id);
    if (p === "mono") return lista("Monólogos", unidades[lang].map((x) => [x.id, x.mono.titulo, x.ciudad, x.id === u.id, "", lang]), (id) => suelto(Guia.paso.mono(unidadDe.get(id)), id));
    if (p === "escena") return lista("Escenas", dialogos.filter((d) => d.lang === lang).map((d) => [d.id, d.titulo, d.donde, false, datos.escenas[d.id] ? "hecha" : ""]), (id) => { const d = dialogos.find((x) => x.id === id); suelto(Guia.paso.escena(d), d.unidad); });
    lista("Sonidos", sonidos.filter((s) => s.lang === lang).map((s) => [s.id, s.nombre, s.simbolo, false, datos.sonidos[s.id]?.ok >= .8 ? "hecha" : ""]), (id) => suelto(Guia.paso.sonido(id), u.id));
  };
  pintar();
  return el;
}

function lista(titulo, cosas, elegir) {
  const h = hoja(`<h2>${titulo}</h2><div class="filas">${cosas.map(([id, a, b, ahora, hecha, l]) => `<button type="button" class="fila-boton ${hecha}" data-id="${id}"><span><b${l ? ` lang="${l}"` : ""}>${limpiar(a)}</b><small>${limpiar(b)}${ahora ? " · estás aquí" : ""}</small></span>${icono(hecha ? "hecho" : "sigue")}</button>`).join("")}</div>`, { clase: "alta" });
  h.addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (b) { h.cerrar(); elegir(b.dataset.id); } });
}
