// Mayo: cuánto queda, cómo vas, qué te toca esta semana y los controles.

import * as R from "./repaso.js";
import * as Mapa from "./mapa.js";
import * as Guia from "./guia.js";
import { crear, icono, idiomas, limpiar, formato, hoja, conNombre, duracion, rotulo, plural, avisar } from "./piezas.js";
import { datos, guardar, dia, enLetra, corta } from "./datos.js";
import { controles, retos, partes, plantillas, metodo } from "../contenido/plan.js";
import { unidades } from "../contenido/indice.js";
import { fuentes } from "../contenido/videos.js";

let lang = "fr";
const EXAMEN = { fr: "B1", en: "C1" };

export function meta() {
  const el = crear(`<main class="pantalla hojas meta" tabindex="-1"><div class="cielo"></div><div class="contenido"></div></main>`), caja = el.firstElementChild.nextElementSibling;
  function pintar() {
    const s = R.estaSemana(), p = Guia.pronostico(lang), u = R.actual(lang), n = unidades[lang].length, reto = Guia.siguienteReto(lang);
    const pasadas = unidades[lang].filter(R.pasada).length;
    const dice = !p.listo ? (p.faltan ? `En ${plural(p.faltan, "día", "días")} te digo a qué ritmo vas.` : "Haz la primera sesión y en dos semanas te digo a qué ritmo vas.")
      : p.al30 >= 1 ? `A este ritmo cruzas ${lang === "fr" ? "Francia" : "el Reino Unido"} el ${enLetra(p.llegas)}.`
      : `A este ritmo, el 30 de mayo llevas el ${Math.round(p.al30 * 100)} % del camino. ${lang === "fr" ? "Para el B1 hacen falta más minutos: mira cuáles." : "Aprieta un poco y llegas."}`;
    caja.innerHTML = `
      <header class="con-mando"><h1 tabindex="-1"><b>${Guia.quedan()}</b> días</h1>${idiomas(lang)}</header>
      <div class="columnas"><div>
      <section class="camino"><div class="barra-camino" style="--k:${p.hecho.toFixed(3)}${p.listo ? `;--f:${p.al30.toFixed(3)}` : ""}"><i></i><b></b></div>
        <p><strong>${pasadas} de ${n}</strong> ciudades. ${limpiar(dice)}</p></section>
      <section>${rotulo("Esta semana", `${duracion(s.hechos)} de ${duracion(s.meta)}`)}
        <ul class="tareas">
          <li class="${R.pasada(u) ? "hecha" : ""}"><a href="#/viaje/${u.id}">${icono("viaje")}<span><b>Avanzar en ${limpiar(u.ciudad)}</b><small>${u.frases.filter((f) => R.estado(f.id)).length} de ${u.frases.length} frases</small></span></a></li>
          <li class="${datos.encargos[u.id] ? "hecha" : ""}"><button type="button" data-encargo>${icono("fuera")}<span><b>${formato(conNombre(u.encargo))}</b><small>Encargo de dos minutos</small></span></button></li>
          ${reto ? `<li><button type="button" data-reto="${reto.id}">${icono("bandera")}<span><b>${limpiar(reto.titulo)}</b><small>Reto, antes del ${corta(reto.hasta)}</small></span></button></li>` : ""}
        </ul></section>
      <section>${rotulo("Controles")}<ol class="controles">${controles.map((c) => {
        const h = Guia.hechoControl(c, lang), hoy = dia(), abierto = hoy >= c.desde && hoy <= c.hasta;
        return `<li class="${h ? "hecho" : abierto ? "abierto" : hoy > c.hasta ? "pasado" : ""}"><a href="#/control/${c.id}/${lang}"><i></i><b>${limpiar(c.nombre)}</b><small>${h ? "Hecho" : abierto ? `Hasta el ${corta(c.hasta)}` : corta(c.desde)}</small></a></li>`;
      }).join("")}</ol></section>
      </div><div>
      <section>${rotulo(`El examen ${EXAMEN[lang]}`, "50 en cada parte, 65 de media")}
        <div class="examen">${partes.map((x) => { const v = R.notaDe(lang, x.id); return `<div class="${v ? (v.v >= 50 ? "bien" : "mal") : ""}"><span>${x.nombre}</span><i style="--k:${(v?.v ?? 0) / 100}"></i><b>${v ? v.v : "–"}</b></div>`; }).join("")}</div>
        <p class="nota">Son notas de Claude y de exámenes oficiales que te hayas puesto tú. Orientan; no son las de la EOI.</p></section>
      <section class="enlaces">
        <button type="button" class="fila-boton" data-retos>${icono("bandera")}<span><b>Los diez retos</b><small>${retos.filter((r) => datos.retos[r.id]).length} hechos</small></span>${icono("sigue")}</button>
        <button type="button" class="fila-boton" data-moldes>${icono("escribir")}<span><b>Moldes de examen</b><small>Con qué empezar y cómo cerrar</small></span>${icono("sigue")}</button>
        <button type="button" class="fila-boton" data-fuentes>${icono("video")}<span><b>Lo que se renueva solo</b><small>Pódcast y canales</small></span>${icono("sigue")}</button>
        <button type="button" class="fila-boton" data-metodo>${icono("pista")}<span><b>De dónde sale el método</b><small>Tus tres vídeos y la investigación</small></span>${icono("sigue")}</button>
      </section></div></div>`;
    Mapa.senalar(null); Mapa.mirarPais(lang, [0, 0, innerWidth, innerHeight], { luz: .24 });
  }

  function verReto(r) {
    const hecho = datos.retos[r.id];
    const h = hoja(`<p class="marca-carta">${Guia.NOMBRE[r.lang]} · antes del ${enLetra(r.hasta)}</p><h2>${limpiar(r.titulo)}</h2><p class="explica">${limpiar(conNombre(r.que))}</p>
      <form><label class="campo"><span>¿Cómo ha ido? Una línea.</span><textarea name="que" rows="2">${limpiar(hecho?.que ?? "")}</textarea></label><button class="principal">${hecho ? "Guardar" : "Hecho"}</button></form>
      ${r.prepara.map((id) => { const u = unidades[r.lang].find((x) => x.id === id); return `<a class="suave" href="#/viaje/${id}" data-ir>${icono("viaje")} Prepáralo en ${limpiar(u.ciudad)}</a>`; }).join("")}`, { clase: "corta" });
    h.querySelector("form").onsubmit = (e) => { e.preventDefault(); datos.retos[r.id] = { d: hecho?.d ?? dia(), que: e.target.que.value.trim() }; guardar(); h.cerrar(); pintar(); avisar("Reto apuntado"); };
    h.addEventListener("click", (e) => { if (e.target.closest("[data-ir]")) h.cerrar(); });
  }

  el.addEventListener("change", (e) => { if (e.target.name === "lang") { lang = e.target.value; pintar(); } });
  caja.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const u = R.actual(lang);
    if ("encargo" in b.dataset) { if (datos.encargos[u.id]) delete datos.encargos[u.id]; else datos.encargos[u.id] = dia(); guardar(); pintar(); }
    else if (b.dataset.reto) verReto(retos.find((r) => r.id === b.dataset.reto));
    else if ("retos" in b.dataset) {
      const h = hoja(`<h2>Retos</h2><div class="filas">${retos.map((r) => `<button type="button" class="fila-boton ${datos.retos[r.id] ? "hecha" : ""}" data-r="${r.id}"><span><b>${limpiar(r.titulo)}</b><small>${Guia.NOMBRE[r.lang]} · ${corta(r.hasta)}</small></span>${icono(datos.retos[r.id] ? "hecho" : "sigue")}</button>`).join("")}</div>`, { clase: "alta" });
      h.addEventListener("click", (x) => { const y = x.target.closest("[data-r]"); if (y) { h.cerrar(); verReto(retos.find((r) => r.id === y.dataset.r)); } });
    } else if ("moldes" in b.dataset) hoja(`<h2>Moldes</h2><p class="nota">Haz el tuyo con estas piezas. Uno copiado entero se nota.</p>${plantillas.filter((x) => x.lang === lang).map((x) => `<details class="molde"><summary>${limpiar(x.tarea)}<small>${limpiar(x.examen)}</small></summary><ol lang="${lang}">${x.pasos.map((y) => `<li>${limpiar(y)}</li>`).join("")}</ol></details>`).join("")}`, { clase: "alta" });
    else if ("fuentes" in b.dataset) hoja(`<h2>Siempre hay algo nuevo</h2><div class="filas">${fuentes.filter((x) => x.lang === lang).map((x) => `<a class="fila-boton" href="${x.url}" target="_blank" rel="noopener"><span><b>${limpiar(x.nombre)}</b><small>${limpiar(x.de)}, desde ${x.desde}. ${limpiar(x.que)}</small></span>${icono("fuera")}</a>`).join("")}</div>`, { clase: "corta" });
    else if ("metodo" in b.dataset) hoja(`<h2>El método</h2>${metodo.map((m) => `<article class="metodo"><h3>${limpiar(m.t)}</h3><p><small>Los vídeos</small>${limpiar(m.v)}</p><p><small>La investigación</small>${limpiar(m.c)}</p><p><small>Aquí</small>${limpiar(m.app)}</p></article>`).join("")}`, { clase: "alta" });
  });
  pintar();
  return el;
}
