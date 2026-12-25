// El arranque: mira la dirección (#/hoy, #/viaje…) y pone la pantalla que toca.

import { datos, asegurar } from "./datos.js";
import { hoy, bienvenida } from "./hoy.js";
import { viaje } from "./viaje.js";
import { hablar } from "./hablar.js";
import { cuaderno } from "./cuaderno.js";
import { meta } from "./meta.js";
import { ajustes } from "./ajustes.js";
import { sesion } from "./sesion.js";
import { pantallaControl } from "./control.js";
import { controles } from "../contenido/plan.js";
import { unidadDe } from "../contenido/indice.js";
import * as Sincro from "./sincro.js";
import "./instalar.js";

const escena = document.querySelector("#escena");
let puesta = null;

const PANTALLAS = {
  hoy, hablar, cuaderno, meta, ajustes, sesion,
  viaje: ([id]) => viaje(unidadDe.has(id) ? id : null),
  control: ([id, lang]) => (controles.some((c) => c.id === id) && ["fr", "en"].includes(lang) ? pantallaControl(id, lang) : meta()),
};

function ir() {
  const [nombre, ...resto] = location.hash.replace(/^#\/?/, "").split("/");
  const cual = nombre in PANTALLAS ? nombre : "hoy";
  const primera = !datos.ajustes.desde && !Object.keys(datos.sesiones).length;
  puesta?.alSalir?.();
  document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  document.body.dataset.pantalla = primera ? "bienvenida" : cual;
  const nueva = primera ? bienvenida(ir) : PANTALLAS[cual](resto);
  if (!nueva.isConnected) escena.replaceChildren(nueva);
  puesta = nueva;
  scrollTo(0, 0);
  document.querySelectorAll(".barra a").forEach((a) => (a.dataset.ir === (cual === "control" ? "meta" : cual) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")));
  if (!document.activeElement || document.activeElement === document.body) nueva.focus({ preventScroll: true });
}
addEventListener("hashchange", ir);
// Si llega progreso del otro dispositivo mientras miras una lista, se vuelve a pintar. En mitad de una sesión, no.
addEventListener("juntado", () => { if (["viaje", "cuaderno", "meta"].includes(document.body.dataset.pantalla) && !document.querySelector("dialog[open]") && !document.activeElement?.matches("input, textarea")) ir(); });

ir();
asegurar();
Sincro.empezar();
