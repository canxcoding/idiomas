// Ajustes: con quién hablas, cuánto tiempo tienes, y que el progreso esté en el móvil y en el ordenador.

import { crear, icono, rotulo, limpiar, avisar, copiar, confirmar, enMovil } from "./piezas.js";
import * as D from "./datos.js";
import * as R from "./repaso.js";
import * as Mapa from "./mapa.js";
import * as Sincro from "./sincro.js";
import * as Instalar from "./instalar.js";

const FALLOS = {
  forma: "Eso no parece una clave de GitHub. Empieza por ghp_",
  clave: "GitHub no acepta esa clave. Crea otra y pégala entera",
  permiso: "A esa clave le falta el permiso «gist»",
  "de-mas": "Esa clave puede tocar más cosas de tu cuenta. Crea una solo con «gist»",
  red: "No hay conexión con GitHub",
  github: "GitHub no contesta bien. Prueba en un rato",
};
function hace(ms) {
  const min = Math.round((Date.now() - ms) / 60000);
  return min < 1 ? "ahora mismo" : min < 60 ? `hace ${min} min` : min < 1440 ? `hace ${Math.round(min / 60)} h` : `hace ${Math.round(min / 1440)} d`;
}
function comoVa() {
  const { problema, ultima } = Sincro.estado();
  if (problema === "clave") return "La clave ha caducado: crea otra";
  if (problema) return `${FALLOS[problema]}. Aquí sigue guardado`;
  return ultima ? `Conectado, ${hace(ultima)}` : "Conectado";
}

export function ajustes() {
  const { datos } = D;
  const el = crear(`<main class="pantalla hojas ajustes" tabindex="-1"><div class="cielo"></div><div class="contenido">
    <a class="vuelve" href="#/hoy">${icono("atras")} Hoy</a><header><h1 tabindex="-1">Ajustes</h1></header>
    <div class="columnas"><div>
      <section><label class="campo"><span>Con quién hablas francés</span><input data-nativo value="${limpiar(datos.ajustes.nativo ?? "")}" placeholder="Su nombre" maxlength="30" autocomplete="off"></label>
        <fieldset class="modos"><legend>Cómo vienen las semanas</legend>${Object.entries(R.MODOS).map(([k, m]) => `<label><input type="radio" name="modo" value="${k}"${k === (datos.ajustes.modo ?? "normal") ? " checked" : ""}><span><b>${m.nombre}</b><small>${m.dice}</small></span></label>`).join("")}</fieldset></section>
      <section data-instalar></section>
      <section>${rotulo("Guardado")}<p class="nota" data-guardado></p>
        <button type="button" class="fila-boton" data-sacar>${icono("copiar")}<span><b>Llevarme una copia</b><small>Todo tu progreso en un texto</small></span></button>
        <form class="meter"><input name="texto" placeholder="Pegar una copia" aria-label="Pegar una copia" autocomplete="off"><button class="suave">Juntar</button></form></section>
    </div><div>
      <section data-enlace></section>
      <section>${rotulo("Lo que sale de aquí")}<p class="nota">Tu progreso no sale de este dispositivo, salvo a tu GitHub si lo conectas. Cuando usas el micrófono para que te entienda, el navegador manda ese audio a Google. Las grabaciones se quedan aquí. A Claude solo va lo que mandas tú.</p>
        <button type="button" class="suave peligro" data-borrar>${icono("borrar")} Borrar todo el progreso</button></section>
    </div></div></div></main>`);
  const $ = (s) => el.querySelector(s);
  Mapa.senalar(null); Mapa.mirarPais("fr", [0, 0, innerWidth, innerHeight], { luz: .18 });

  $("[data-nativo]").onchange = (e) => { datos.ajustes.nativo = e.target.value.trim(); D.guardar(); avisar("Guardado"); };
  el.addEventListener("change", (e) => { if (e.target.name === "modo") { datos.ajustes.modo = e.target.value; D.guardar(); } });

  D.asegurar().then((fijo) => { $("[data-guardado]").textContent = D.falloAlGuardar ? "Este navegador no me deja guardar. Conecta GitHub o llévate una copia." : `Se guarda solo, en cuanto contestas. ${Object.keys(datos.sesiones).length} sesiones y ${Object.keys(datos.frases).length} frases.${fijo ? "" : " Instala la app para que el navegador no pueda borrarlo al hacer sitio."}`; });
  $("[data-sacar]").onclick = () => { const t = D.exportar(); if (navigator.share && enMovil()) navigator.share({ text: t }).catch(() => {}); else copiar(t, "Copiado. Guárdalo donde quieras"); };
  $(".meter").onsubmit = (e) => { e.preventDefault(); try { D.importar(e.target.texto.value); e.target.reset(); avisar("Juntado"); } catch { avisar("Eso no parece una copia de aquí"); } };
  $("[data-borrar]").onclick = (e) => confirmar(e.currentTarget, "Se borra aquí, sin vuelta atrás. Toca otra vez", () => { D.borrarTodo(); localStorage.removeItem("canx-idiomas:sesion"); location.hash = "#/hoy"; location.reload(); });

  const instalar = () => {
    const c = $("[data-instalar]"); if (!c) return;
    c.innerHTML = Instalar.instalada() ? "" : `<button type="button" class="relieve fila-boton">${icono("bajar")}<span><b>Instalar la app</b><small>${Instalar.sePuede() ? "Con su icono y sin conexión" : "En Chrome: menú ⋮, «Añadir a pantalla de inicio»"}</small></span></button>`;
    const b = c.querySelector("button"); if (b) b.onclick = () => (Instalar.sePuede() ? Instalar.instalar() : avisar("Menú ⋮ de Chrome, «Añadir a pantalla de inicio»"));
  };
  instalar(); addEventListener("instalable", instalar);

  function enlace() {
    const c = $("[data-enlace]"), deCodigo = Sincro.claveDeCodigo();
    c.innerHTML = rotulo("Móvil y ordenador") + (Sincro.conectado() ? `
      <p class="conectado">${icono("hecho")}<span aria-live="polite">${comoVa()}</span></p>
      <p class="nota">Haz esto mismo en el otro, con su propia clave. Las grabaciones de voz no viajan.</p>
      <button type="button" class="relieve fila-boton" data-ya>${icono("otra")}<span><b>Juntar ahora</b></span></button>
      <button type="button" class="suave" data-soltar>${icono("cerrar")} Desconectar este dispositivo</button>` : `
      ${deCodigo ? `<button type="button" class="relieve fila-boton" data-misma>${icono("pasar")}<span><b>Usar la conexión de canx.código</b><small>Ya la tienes puesta en este dispositivo</small></span></button><p class="nota">O crea otra:</p>` : ""}
      <ol class="numerada">
        <li><p>Abre GitHub con todo relleno, baja y toca <b>Generate token</b>.</p><a class="fila-boton relieve" href="${Sincro.dondeCrearla(enMovil() ? "movil" : "ordenador")}" target="_blank" rel="noopener">${icono("fuera")}<span><b>Crear la clave</b><small>Solo con el permiso «gist»</small></span></a></li>
        <li><p>Copia la clave, empieza por <b>ghp_</b>, y pégala aquí.</p><form data-clave><input type="password" name="clave" aria-label="Tu clave de GitHub" placeholder="ghp_…" autocomplete="off" required><button class="principal">Conectar</button></form></li>
      </ol>
      <p class="nota">Es una contraseña: no la mandes por chat, haz otra en el otro dispositivo. Tu progreso va a una nota secreta de tu cuenta: no sale en tu perfil, pero quien tenga su enlace puede leerla.</p>`);
    const con = async (clave, boton) => {
      boton.disabled = true;
      try { await Sincro.conectar(clave); avisar("Conectado"); enlace(); } catch (e) { avisar(FALLOS[e.tipo] ?? FALLOS.github); boton.disabled = false; }
    };
    const f = c.querySelector("[data-clave]"), m = c.querySelector("[data-misma]"), ya = c.querySelector("[data-ya]"), s = c.querySelector("[data-soltar]");
    if (f) f.onsubmit = (e) => { e.preventDefault(); con(f.clave.value, f.querySelector("button")); };
    if (m) m.onclick = () => con(deCodigo, m);
    if (ya) ya.onclick = async () => { ya.disabled = true; const bien = await Sincro.sincronizar(); enlace(); if (bien) avisar("Juntado"); };
    if (s) s.onclick = () => confirmar(s, "¿Seguro? Toca otra vez", () => { Sincro.desconectar(); enlace(); });
  }
  enlace();
  el.alSalir = () => removeEventListener("instalable", instalar);
  return el;
}
