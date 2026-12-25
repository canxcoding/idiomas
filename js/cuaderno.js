// Tu cuaderno: lo que se te resiste, tus frases, tu voz y el diario del viaje. Se escribe solo.

import * as R from "./repaso.js";
import * as Mapa from "./mapa.js";
import * as Guia from "./guia.js";
import { crear, icono, idiomas, elegir, limpiar, formato, hoja, avisar, confirmar, reloj, duracion, rotulo, plural } from "./piezas.js";
import { altavoz } from "./pasos-frases.js";
import { cazar, devolver } from "./devolver.js";
import { suelto } from "./sesion.js";
import { datos, guardar, enLetra, corta } from "./datos.js";
import { leerVoz, oirVoz, borrarVoz } from "./voz.js";

let lang = "fr", vista = "cuesta";

export function cuaderno() {
  const el = crear(`<main class="pantalla hojas cuaderno" tabindex="-1"><div class="cielo"></div><div class="contenido">
    <header class="con-mando"><h1 tabindex="-1">Cuaderno</h1>${idiomas(lang)}</header>
    ${elegir("vista", [["cuesta", "Lo flojo"], ["frases", "Frases"], ["voz", "Voz y textos"], ["diario", "Diario"]], vista, "Qué ver")}
    <div class="hueco"></div></div></main>`);
  const hueco = el.querySelector(".hueco");
  const pintar = () => { hueco.replaceChildren(VISTAS[vista](pintar)); Mapa.senalar(null); Mapa.mirarPais(lang, [0, 0, innerWidth, innerHeight], { luz: .2 }); };
  el.addEventListener("change", (e) => { if (e.target.name === "lang") lang = e.target.value; else if (e.target.name === "vista") vista = e.target.value; else return; pintar(); });
  pintar();
  return el;
}

const HACER = { leccion: (f) => Guia.paso.leccion(f.id), sonido: (f) => Guia.paso.sonido(f.id), dictado: () => Guia.paso.dictado(lang), intrusos: () => Guia.paso.intrusos(), rebeldes: () => ({ tipo: "repaso", lang, min: 4, nombre: "Las que se resisten", ids: R.rebeldes(lang).slice(0, 16).map((f) => f.id) }) };

const VISTAS = {
  cuesta() {
    const c = crear(`<div></div>`), f = R.flojo(lang);
    if (!f.length) c.append(crear(`<p class="vacio">Aquí aparece solo lo que falles. Haz una sesión y vuelve.</p>`));
    else {
      const ul = crear(`<div class="flojo">${f.slice(0, 7).map((x, i) => `<button type="button" data-i="${i}"><span><b>${limpiar(x.nombre)}</b><small>${x.errores && x.tipo !== "rebeldes" ? plural(x.errores, "error tuyo sin arreglar", "errores tuyos sin arreglar") : x.fuerza >= .8 ? "Bien" : x.fuerza >= .55 ? "A medias" : "Flojo"}</small></span><i style="--k:${x.fuerza.toFixed(2)}" class="${x.fuerza >= .8 ? "bien" : x.fuerza >= .55 ? "" : "mal"}"></i></button>`).join("")}</div>`);
      ul.onclick = (e) => { const b = e.target.closest("[data-i]"); if (b) { const x = f[+b.dataset.i]; suelto(HACER[x.tipo](x), R.actual(lang).id, x.nombre); } };
      c.append(ul);
    }
    const err = Object.entries(datos.propias).filter(([, p]) => p.lang === lang && p.de === "error").sort((a, b) => (a[1].d < b[1].d ? 1 : -1));
    if (err.length) c.append(crear(rotulo("Errores corregidos", String(err.length))), crear(`<ul class="errores">${err.slice(0, 12).map(([id, p]) => `<li class="${R.estado(id)?.c >= R.FIRME ? "superado" : ""}"><s lang="${lang}">${limpiar(p.es.replace(/^No es «|»$/g, ""))}</s><b lang="${lang}">${limpiar(p.txt)}</b><small>${limpiar(p.nota)}</small></li>`).join("")}</ul>`));
    const pegar = devolver({ dicho: "Pegar una corrección de Claude", alGuardar: () => {} });
    c.append(pegar);
    return c;
  },

  frases(repintar) {
    const c = crear(`<div><label class="buscar">${icono("buscar")}<input type="search" placeholder="Buscar en ${plural(R.vistas(lang).length, "frase", "frases")}" aria-label="Buscar"></label><div data-cazar></div><ul class="lista-frases con-luz"></ul></div>`);
    const ul = c.querySelector("ul");
    const mias = [...Object.keys(datos.propias).filter((k) => datos.propias[k].lang === lang).reverse().map(R.frase), ...R.vistas(lang).filter((f) => f.unidad)];
    const plano = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const pintar = (q = "") => {
      const l = mias.filter((f) => !q || plano(f.txt + " " + f.es).includes(plano(q)));
      ul.replaceChildren(...l.slice(0, 40).map((f) => {
        const e = R.estado(f.id), li = crear(`<li class="${e?.c >= R.FIRME ? "firme" : e ? "vista" : ""}"><div><b lang="${lang}">${limpiar(f.txt)}</b><small>${limpiar(f.es)}</small></div></li>`);
        li.append(altavoz(f));
        if (!f.unidad) { const x = crear(`<button type="button" class="redondo quita" aria-label="Borrar esta frase">${icono("borrar")}</button>`); x.onclick = () => confirmar(x, "¿Sí?", () => { delete datos.propias[f.id]; delete datos.frases[f.id]; guardar(); repintar(); }); li.append(x); }
        return li;
      }));
      if (!l.length) ul.append(crear(`<li class="vacio">${mias.length ? "Nada con eso" : "Todavía ninguna"}</li>`));
      else if (l.length > 40) ul.append(crear(`<li class="vacio">Y ${l.length - 40} más: busca</li>`));
    };
    c.querySelector("[data-cazar]").append(cazar(lang, "caza", repintar));
    c.querySelector("input[type=search]").oninput = (e) => pintar(e.target.value.trim());
    pintar();
    return c;
  },

  voz(repintar) {
    const c = crear(`<div></div>`);
    const v = Object.entries(datos.grabaciones).filter(([, x]) => x.lang === lang).sort((a, b) => (a[1].d < b[1].d ? 1 : -1)), t = Object.entries(datos.textos).filter(([, x]) => x.lang === lang).sort((a, b) => (a[1].d < b[1].d ? 1 : -1));
    if (!v.length && !t.length) return crear(`<p class="vacio">Tus monólogos y textos se quedan aquí. El primero, hoy: en Meta, «Punto de partida».</p>`);
    if (v.length) {
      const ul = crear(`<div class="filas">${v.map(([id, x]) => `<div class="fila-voz"><button type="button" class="fila-boton" data-oir="${id}">${icono("video")}<span><b lang="${lang}">${limpiar(x.tema)}</b><small>${enLetra(x.d)} · ${reloj(x.seg)}${x.fijo ? " · control" : ""}</small></span></button>${x.fijo ? "" : `<button type="button" class="redondo quita" data-quita="${id}" aria-label="Borrar grabación">${icono("borrar")}</button>`}</div>`).join("")}</div>`);
      ul.onclick = async (e) => {
        const o = e.target.closest("[data-oir]"), q = e.target.closest("[data-quita]");
        if (o) { const b = await leerVoz(o.dataset.oir); b ? oirVoz(b) : avisar("Esa grabación está en tu otro dispositivo"); }
        if (q) confirmar(q, "¿Sí?", async () => { await borrarVoz(q.dataset.quita); delete datos.grabaciones[q.dataset.quita]; guardar(); repintar(); });
      };
      c.append(crear(rotulo("Voz", "solo en este dispositivo")), ul);
    }
    if (t.length) {
      const ul = crear(`<div class="filas">${t.slice(0, 30).map(([id, x]) => `<button type="button" class="fila-boton" data-t="${id}">${icono(x.tipo === "mono" ? "hablar" : "escribir")}<span><b lang="${lang}">${limpiar(x.tema)}</b><small>${enLetra(x.d)} · ${plural(x.texto.split(/\s+/).length, "palabra", "palabras")}</small></span>${x.nota !== undefined ? `<em class="${x.nota >= 50 ? "bien" : ""}">${x.nota}</em>` : ""}</button>`).join("")}</div>`);
      ul.onclick = (e) => { const b = e.target.closest("[data-t]"); if (!b) return; const x = datos.textos[b.dataset.t]; hoja(`<h2 lang="${lang}">${limpiar(x.tema)}</h2><p class="marca-carta">${enLetra(x.d)}</p><p class="explica" lang="${lang}">${limpiar(x.texto).replace(/\n/g, "<br>")}</p>`, { clase: "alta" }); };
      c.append(crear(rotulo("Textos")), ul);
    }
    return c;
  },

  diario() {
    const dias = {};
    for (const s of Object.values(datos.sesiones)) (dias[s.d] ??= []).push(s);
    for (const d of Object.keys(datos.diario)) dias[d] ??= [];
    const l = Object.entries(dias).sort((a, b) => (a[0] < b[0] ? 1 : -1));
    if (!l.length) return crear(`<p class="vacio">Al acabar cada sesión puedes dejar una frase. Aquí se van juntando.</p>`);
    return crear(`<ol class="diario">${l.slice(0, 60).map(([d, s]) => `<li><time datetime="${d}">${corta(d)}</time><div>${["fr", "en"].filter((k) => datos.diario[d]?.[k]).map((k) => `<p class="${k}" lang="${k}">${formato(datos.diario[d][k])}</p>`).join("")}<small>${["fr", "en"].map((k) => [k, s.filter((x) => x.lang === k).reduce((n, x) => n + x.min, 0)]).filter(([, n]) => n).map(([k, n]) => `<i class="${k}"></i>${duracion(n)}`).join(" ")}</small></div></li>`).join("")}</ol>`);
  },
};
