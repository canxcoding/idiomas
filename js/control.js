// Los controles: una vez al mes, medir de verdad. Memoria y gramática se corrigen solas;
// tu voz se guarda para siempre; y lo oficial son exámenes reales de la EOI.

import { crear, icono, limpiar, barajar, cartel, avisar } from "./piezas.js";
import { datos, guardar, dia, corta, distancia } from "./datos.js";
import * as R from "./repaso.js";
import * as Guia from "./guia.js";
import * as Mapa from "./mapa.js";
import { comparar, corregir, leerVoz, oirVoz } from "./voz.js";
import { micro, pintarPartes } from "./pasos-frases.js";
import { ejercicio } from "./paso-leccion.js";
import { empezar } from "./sesion.js";
import { controles, partes, oficiales, paginaOficial } from "../contenido/plan.js";
import { gramatica, unidades } from "../contenido/indice.js";

const ficha = (id, lang) => datos.controles[`${id}/${lang}`] ?? {};
const anotar = (id, lang, x) => { const f = { ...ficha(id, lang), ...x, d: dia() }; f.listo = Boolean(f.voz && (id === "c0" || f.memoria !== undefined)); datos.controles[`${id}/${lang}`] = f; guardar(); };

// ---------- El paso que se corrige solo ----------

export function control(p, ctx) {
  const el = crear(`<section class="cartas"><div class="carta-hueco"></div></section>`), hueco = el.firstElementChild;
  const frases = barajar(R.vistas(p.lang).filter((f) => f.unidad)).slice(0, 8);
  const hechas = gramatica[p.lang].filter((g) => datos.lecciones[g.id]);
  const huecos = barajar(hechas.flatMap((g) => g.ejercicios.map((x) => ({ g, x })))).slice(0, 6);
  const notas = []; let bien = 0, i = 0;
  const total = frases.length + huecos.length;

  function poner() {
    ctx.avance(i / Math.max(1, total));
    if (i >= total) {
      const memoria = notas.length ? notas.reduce((a, b) => a + b, 0) / notas.length : undefined, gram = huecos.length ? bien / huecos.length : undefined;
      anotar(p.id, p.lang, { memoria, gramatica: gram });
      return ctx.terminar({ ok: memoria, dice: memoria === undefined ? "" : `Memoria ${Math.round(memoria * 100)}${gram === undefined ? "" : ` · Gramática ${Math.round(gram * 100)}`}` });
    }
    if (i >= frases.length) {
      const { g, x } = huecos[i - frases.length], c = ejercicio(g, x, (como) => { if (como !== "mal") bien++; i++; poner(); });
      hueco.replaceChildren(c); return c.enfocar();
    }
    const f = frases[i];
    const c = crear(`<article class="carta"><p class="marca-carta">De memoria</p><h2 class="cue" tabindex="-1" data-foco>${limpiar(f.es)}</h2>
      <form><textarea rows="2" lang="${f.lang}" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Tu frase" placeholder="Escríbela, o dila"></textarea><div class="oido-hueco"></div><button class="principal">Comprobar</button></form></article>`);
    const area = c.querySelector("textarea");
    const ver = (dicho) => {
      const { partes, nota } = comparar(f.txt, dicho, f.lang), justa = corregir(dicho, [f.txt]);
      notas.push(justa === "bien" ? 1 : nota);
      R.responder(f.id, nota >= .85 ? 2 : nota >= .55 ? 1 : 0);
      c.querySelector("form").replaceWith(crear(`<div><p class="frase" lang="${f.lang}">${pintarPartes(partes)}</p>${justa !== "bien" ? `<p class="cue chica" lang="${f.lang}">${limpiar(dicho || "—")}</p>` : ""}<button type="button" class="principal">Sigue</button></div>`));
      const s = c.querySelector(".principal"); s.onclick = () => { i++; poner(); }; s.focus({ preventScroll: true });
    };
    c.querySelector(".oido-hueco").append(micro(f, ({ texto }) => { area.value = texto; ver(texto); }));
    area.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); c.querySelector("form").requestSubmit(); } };
    c.querySelector("form").onsubmit = (e) => { e.preventDefault(); ver(area.value.trim()); };
    hueco.replaceChildren(c);
  }
  setTimeout(poner);
  return el;
}

// ---------- La pantalla de un control ----------

const NOMBRES = { memoria: "Memoria", gramatica: "Gramática", oido: "De oído" };

export function pantallaControl(id, lang) {
  const c = controles.find((x) => x.id === id), otro = controles[controles.indexOf(c) - 1];
  const u = R.actual(lang), f = ficha(id, lang), antes = otro ? ficha(otro.id, lang) : {};
  const pasadas = unidades[lang].filter(R.pasada).length, meta = c[lang].meta, oficial = c[lang].oficial;
  const hay = R.vistas(lang).length >= 6;
  // el dictado se hace justo detrás del test: su nota entra aquí al volver
  if (f.memoria !== undefined && datos.oido[lang]?.u === dia() && f.oido === undefined && f.d === dia()) anotar(id, lang, { oido: datos.oido[lang].ok });
  const g = ficha(id, lang), hoy = dia(), abierto = hoy >= c.desde;

  const el = crear(`<main class="pantalla hojas control" tabindex="-1"><div class="cielo"></div><div class="contenido">
    <a class="vuelve" href="#/meta">${icono("atras")} Meta</a>
    <header><h1 tabindex="-1">${limpiar(c.nombre)}</h1><p>${Guia.NOMBRE[lang]} · del ${corta(c.desde)} al ${corta(c.hasta)}${abierto ? "" : ` · faltan ${distancia(hoy, c.desde)} días`}</p></header>
    ${meta ? `<div class="marcador"><p><b>${pasadas}</b><span>de ${meta} ciudades previstas</span></p>${cartel(u, "")}</div>` : `<p class="explica">Grábate hoy, tal y como te salga. En mayo te oirás otra vez.</p>`}
    <ol class="numerada grandes">
      ${meta ? `<li class="${g.memoria !== undefined ? "hecha" : ""}"><button type="button" class="relieve fila-boton" data-test ${hay ? "" : "disabled"}>${icono("frases")}<span><b>Lo que recuerdas</b><small>${hay ? "Frases, huecos y dictado. Se corrige solo. 12 min" : "Primero aprende unas cuantas frases"}</small></span></button>
        ${g.memoria !== undefined ? `<dl class="notas">${["memoria", "gramatica", "oido"].filter((k) => g[k] !== undefined).map((k) => `<div><dt>${NOMBRES[k]}</dt><dd>${Math.round(g[k] * 100)}${antes[k] !== undefined ? `<small>${g[k] >= antes[k] ? "+" : "−"}${Math.abs(Math.round((g[k] - antes[k]) * 100))}</small>` : ""}</dd></div>`).join("")}</dl>` : ""}</li>` : ""}
      <li class="${g.voz ? "hecha" : ""}"><button type="button" class="relieve fila-boton" data-voz>${icono("hablar")}<span><b>Tu voz</b><small>${g.voz ? "Grabada. Repetir" : "Un monólogo que se queda guardado"}</small></span></button>
        ${g.voz ? `<div class="dos-voces"><button type="button" class="suave" data-oir="${g.voz}">${icono("video")} Este mes</button>${antes.voz ? `<button type="button" class="suave" data-oir="${antes.voz}">${icono("video")} ${limpiar(otro.nombre)}</button>` : ""}</div>` : ""}</li>
      ${oficial ? `<li class="${g.oficial ? "hecha" : ""}"><p class="explica">Un examen de verdad: ${limpiar(oficiales[lang][oficial[0]][0].toLowerCase())}. Hoy, ${limpiar(oficial[1].map((k) => partes.find((x) => x.id === k).nombre.toLowerCase()).join(", "))}. Con reloj y sin parar.</p>
        <a class="relieve fila-boton" href="${oficiales[lang][oficial[0]][1]}" target="_blank" rel="noopener">${icono("bajar")}<span><b>Bajar el examen</b><small>Es un .zip de la Junta: mejor en el ordenador</small></span></a>
        <form class="puntuar">${oficial[1].map((k) => `<label><span>${partes.find((x) => x.id === k).nombre}</span><input name="${k}" type="number" inputmode="numeric" min="0" max="100" value="${g.oficial?.[k] ?? ""}" aria-label="Porcentaje de acierto"><em>%</em></label>`).join("")}<button class="suave">${icono("hecho")} Guardar notas</button></form>
        <p class="nota">Leer y escuchar traen las soluciones. Escribir, hablar y mediar, que te los corrija Claude: la nota entra sola.</p></li>` : ""}
    </ol>
    <p class="nota"><a href="${paginaOficial}" target="_blank" rel="noopener">Todos los exámenes publicados por la Junta</a></p>
  </div></main>`);
  Mapa.senalar(null); Mapa.mirarPais(lang, [0, 0, innerWidth, innerHeight], { luz: .22 });

  el.querySelector("[data-test]")?.addEventListener("click", () => empezar({ lang, titulo: `Control de ${c.nombre.toLowerCase()}`, unidad: u, vuelve: location.hash, pasos: [{ tipo: "control", id, lang, min: 8, nombre: "Lo que recuerdas" }, { tipo: "dictado", lang, min: 4, n: 4, nombre: "De oído" }] }));
  el.querySelector("[data-voz]").onclick = () => empezar({ lang, titulo: "Tu voz", unidad: u, vuelve: location.hash, pasos: [{ tipo: "mono", id: u.id, lang, min: 5, fijo: id, nombre: u.mono.titulo }] });
  el.onclick = async (e) => { const b = e.target.closest("[data-oir]"); if (b) { const v = await leerVoz(b.dataset.oir); v ? oirVoz(v) : avisar("Esa grabación está en tu otro dispositivo"); } };
  el.querySelector(".puntuar")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const n = Object.fromEntries([...new FormData(e.target)].filter(([, v]) => v !== "").map(([k, v]) => [k, Math.min(100, +v)]));
    if (!Object.keys(n).length) return;
    for (const [k, v] of Object.entries(n)) if (g.oficial?.[k] !== v) R.ponerNota(lang, k, v, "Examen oficial");
    anotar(id, lang, { oficial: { ...g.oficial, ...n } });
    const min = Math.min(...Object.values(n)), media = Object.values(n).reduce((a, b) => a + b, 0) / Object.values(n).length;
    avisar(min >= 50 && media >= 65 ? "Con esto, apruebas" : min < 50 ? "Alguna parte no llega al 50. La guía irá a por ella" : `Llegas al 50 en todo. Faltan ${Math.ceil(65 - media)} de media para el 65`);
  });
  return el;
}

// La grabación de un control se apunta sola al terminar el monólogo.
addEventListener("guardado", () => {
  for (const [k, v] of Object.entries(datos.grabaciones)) {
    if (!v.fijo || v.apuntada) continue;
    v.apuntada = true;
    queueMicrotask(() => anotar(v.fijo, v.lang, { voz: k }));
  }
});
