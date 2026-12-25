// La pantalla de entrar: dices cuánto tienes y dónde estás, y te da una sesión ya montada.

import { datos, guardar, distancia, dia, corta } from "./datos.js";
import * as R from "./repaso.js";
import * as Guia from "./guia.js";
import * as Mapa from "./mapa.js";
import { crear, icono, cartel, elegir, limpiar, duracion, ICONO_PASO } from "./piezas.js";
import { empezar, pendiente } from "./sesion.js";

// Lo que elegiste la última vez en este dispositivo.
const LLAVE = "canx-idiomas:hoy";
const elegido = { min: 15, sitio: "mesa", ...JSON.parse(localStorage.getItem(LLAVE) ?? "{}") };
let otra = 0, lang = null; // lang: null = lo decide la guía

const saludo = () => { const h = new Date().getHours(); return h < 6 ? "De madrugada" : h < 13 ? "Buenos días" : h < 21 ? "Buenas tardes" : "Buenas noches"; };

function aviso() {
  const p = pendiente();
  if (p) return `<button type="button" class="tira" data-seguir>${icono("otra")}<span><b>Seguir donde lo dejaste</b><small>${limpiar(p.titulo)} · quedan ${duracion(p.queda)}</small></span>${icono("sigue")}</button>`;
  const c = Guia.controlDeAhora(), falta = c && ["fr", "en"].find((l) => c[l] && !Guia.hechoControl(c, l));
  if (falta) return `<a class="tira" href="#/control/${c.id}/${falta}">${icono("bandera")}<span><b>Control: ${limpiar(c.nombre)}</b><small>${Guia.NOMBRE[falta]}, hasta el ${corta(c.hasta)}</small></span>${icono("sigue")}</a>`;
  return "";
}

export function hoy() {
  const el = crear(`<main class="pantalla hoy" tabindex="-1">
    <h1 class="oculto">Hoy</h1>
    <div class="cielo"></div>
    <section class="propuesta" aria-live="polite"></section>
  </main>`);
  const caja = el.querySelector(".propuesta");

  function colocar(dura = 1100) {
    if (!el.isConnected) return; // ya te has ido a otra pantalla
    const p = pintada, ancho = innerWidth >= 940;
    const alto = ancho ? innerHeight - 40 : Math.max(130, caja.querySelector(".arriba").getBoundingClientRect().top - 14);
    Mapa.senalar(p.unidad.id);
    Mapa.mirarPais(p.lang, ancho ? [0, 20, innerWidth - 500, alto] : [0, 44, innerWidth, alto - 44], { dura });
  }

  let pintada;
  function pintar(dura) {
    const p = pintada = Guia.proponer({ ...elegido, lang, otra });
    const s = R.estaSemana();
    caja.innerHTML = `
      <button type="button" class="suave relieve cambia" data-lang>${icono("pasar")} ${p.lang === "fr" ? "Inglés" : "Francés"}</button>
      <a class="arriba" href="#/viaje/${p.unidad.id}" aria-label="${limpiar(p.unidad.ciudad)}: ver la ciudad">${cartel(p.unidad, "grande")}<span class="tema">${limpiar(p.unidad.tema)}</span></a>
      ${aviso() || `<p class="por">${limpiar(p.por.replace(/\.$/, ""))}.</p>`}
      <ol class="pasos-hoy">${p.pasos.map((x) => `<li>${icono(ICONO_PASO[x.tipo])}<span>${limpiar(etiqueta(x))}</span><small>${x.min} min</small></li>`).join("")}</ol>
      <div class="mandos">
        ${elegir("min", [[5, "5"], [15, "15"], [30, "30 min"]], elegido.min, "Cuánto tiempo tienes")}
        ${elegir("sitio", [["paseo", "Andando", "paseo"], ["mesa", "Sentado", "mesa"], ["sofa", "Mirando", "sofa"]], elegido.sitio, "Dónde estás")}
      </div>
      <div class="accion">
        <button type="button" class="principal" data-ya>Empezar<small>${p.min} min</small></button>
        <button type="button" class="redondo relieve" data-otra aria-label="Otra sesión">${icono("otra")}</button>
      </div>
      <a class="semana" href="#/meta"><span style="--k:${Math.min(1, s.hechos / s.meta)}"></span><small>${s.hechos ? `${duracion(s.hechos)} de ${duracion(s.meta)} esta semana` : `Esta semana: ${duracion(s.meta)}`}</small></a>`;
    caja.querySelector("[data-ya]").onclick = () => empezar(pintada);
    caja.querySelector("[data-otra]").onclick = () => { otra++; pintar(); };
    caja.querySelector("[data-lang]").onclick = () => { lang = p.lang === "fr" ? "en" : "fr"; otra = 0; pintar(); };
    caja.querySelector("[data-seguir]")?.addEventListener("click", () => empezar(null));
    caja.querySelector(".mandos").onchange = (e) => {
      elegido[e.target.name] = e.target.name === "min" ? +e.target.value : e.target.value;
      localStorage.setItem(LLAVE, JSON.stringify(elegido));
      otra = 0; pintar();
      caja.querySelector(`input[name="${e.target.name}"]:checked`)?.focus({ preventScroll: true });
    };
    requestAnimationFrame(() => colocar(dura));
  }
  pintar();
  const recolocar = () => colocar(0), junto = () => pintar();
  addEventListener("recolocar", recolocar); addEventListener("juntado", junto);
  el.alSalir = () => { removeEventListener("recolocar", recolocar); removeEventListener("juntado", junto); lang = null; otra = 0; };
  return el;
}

const NOMBRE_PASO = { repaso: (p) => `Repasar ${p.ids.length} ${p.ids.length === 1 ? "frase" : "frases"}`, nuevas: (p) => `${p.ids.length} frases nuevas`, leccion: (p) => p.nombre, sonido: (p) => `Sonido: ${p.nombre}`, escena: (p) => `Escena: ${p.nombre}`, dictado: () => "Escribir de oído", mono: (p) => `Monólogo: ${p.nombre}`, escribir: () => "Escribir un texto", video: (p) => p.nombre, claude: () => "Hablar con Claude", nativo: () => "Llamada en francés", intrusos: () => "Fuera el italiano", pista: () => "Pista para los cascos", control: (p) => p.nombre };
export const etiqueta = (p) => NOMBRE_PASO[p.tipo](p);

// ---------- La primera vez ----------

export function bienvenida(alAcabar) {
  const el = crear(`<main class="pantalla bienvenida" tabindex="-1">
    <div class="cielo"></div>
    <form class="propuesta">
      <h1>Cada frase que aprendas enciende una luz</h1>
      <p class="por">Francia empieza en París. El Reino Unido, en Londres. Para mayo quedan ${Math.round(distancia(dia(), "2027-05-30") / 7)} semanas.</p>
      <label class="campo"><span>¿Con quién vas a hablar francés?</span><input name="nativo" placeholder="Su nombre" autocomplete="off" maxlength="30"><small>Se queda en tu progreso, no se publica. Puedes dejarlo en blanco.</small></label>
      <fieldset class="modos"><legend>Una semana normal tuya</legend>${Object.entries(R.MODOS).map(([k, m]) => `<label><input type="radio" name="modo" value="${k}"${k === "normal" ? " checked" : ""}><span><b>${m.nombre}</b><small>${m.dice}</small></span></label>`).join("")}</fieldset>
      <button class="principal">Entrar</button>
    </form></main>`);
  el.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const f = e.target;
    Object.assign(datos.ajustes, { nativo: f.nativo.value.trim(), modo: f.modo.value, desde: dia() });
    guardar();
    alAcabar();
  };
  requestAnimationFrame(() => {
    if (!el.isConnected) return;
    const ancho = innerWidth >= 940;
    Mapa.senalar("fr1");
    Mapa.mirarPais("fr", ancho ? [0, 20, innerWidth - 500, innerHeight - 40] : [0, 40, innerWidth, Math.max(180, el.querySelector(".propuesta").getBoundingClientRect().top - 40)], { dura: 0 });
  });
  return el;
}
