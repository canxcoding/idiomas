// La vuelta de Claude: pegas su respuesta y lo corregido entra en tu repaso.

import { crear, icono, limpiar, avisar, plural } from "./piezas.js";
import { leerBloque, guardarBloque } from "./claude.js";
import * as R from "./repaso.js";

const PARTE = { hablar: "Hablar", escribir: "Escribir", mediar: "Mediar", leer: "Leer", oir: "Escuchar" };

// alGuardar({ nota, nuevas }) cuando ha entrado todo.
export function devolver({ de = "Claude", alGuardar = () => {}, dicho = "Pegar su respuesta" } = {}) {
  const el = crear(`<div class="devolver">
    <button type="button" class="relieve fila-boton" data-pegar>${icono("pegar")}<span><b>${dicho}</b><small>Copia el mensaje entero de Claude y toca aquí</small></span></button>
    <form hidden><textarea rows="4" placeholder="[CANX]…" aria-label="La respuesta de Claude"></textarea><button class="principal">Guardar</button></form>
  </div>`);
  const form = el.querySelector("form");

  function meter(texto) {
    const b = leerBloque(texto);
    if (!b) {
      form.hidden = false;
      form.firstElementChild.value = "";
      avisar("Ahí no veo el bloque [CANX]. Pídele a Claude: «escribe el bloque»");
      return;
    }
    const nuevas = guardarBloque(b, de);
    el.replaceChildren(crear(`<div class="corregido">
      ${b.notas.map((n) => `<p class="nota-grande ${n.v >= 50 ? "bien" : ""}"><b>${n.v}</b><span>${PARTE[n.parte]}<small>${n.v >= 65 ? "Por encima de lo que pide la EOI" : n.v >= 50 ? "Esta parte, aprobada" : `Faltan ${50 - n.v} para aprobarla`}</small></span></p>`).join("")}
      ${b.errores.length ? `<ul class="errores">${b.errores.map((e) => `<li><s lang="${b.lang}">${limpiar(e.mal)}</s><b lang="${b.lang}">${limpiar(e.bien)}</b><small>${limpiar(e.por)}${e.tag !== "vocab" ? ` · ${limpiar(R.nombreDe(e.tag))}` : ""}</small></li>`).join("")}</ul>` : ""}
      <p class="nota">${nuevas ? `${plural(nuevas, "cosa entra", "cosas entran")} hoy mismo en tu repaso.` : "Todo esto ya lo tenías en el repaso."}</p></div>`));
    alGuardar({ nota: b.notas[0]?.v, nuevas, lang: b.lang });
  }
  el.querySelector("[data-pegar]").onclick = async () => {
    try { meter(await navigator.clipboard.readText()); }
    catch { form.hidden = false; form.firstElementChild.focus(); }
  };
  form.onsubmit = (e) => { e.preventDefault(); if (form.firstElementChild.value.trim()) meter(form.firstElementChild.value); };
  return el;
}

// Cazar una frase: de un vídeo, de una llamada, de donde sea.
export function cazar(lang, de, alCazar = () => {}) {
  const f = crear(`<form class="cazar"><input name="txt" lang="${lang}" placeholder="${lang === "fr" ? "En francés" : "En inglés"}" aria-label="La frase" autocomplete="off" spellcheck="false" required><input name="es" placeholder="Qué quiere decir" aria-label="Qué quiere decir" autocomplete="off" required><button class="redondo relieve" aria-label="Guardar la frase">${icono("mas")}</button></form>`);
  f.onsubmit = (e) => {
    e.preventDefault();
    R.anadirPropia({ lang, txt: f.txt.value.trim(), es: f.es.value.trim(), de });
    alCazar(f.txt.value.trim());
    avisar("En tu repaso");
    f.reset(); f.txt.focus();
  };
  return f;
}
