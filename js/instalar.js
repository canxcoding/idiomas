// Instalar la app en el móvil o el ordenador, y que abra sin conexión.

let propuesta = null; // Chrome avisa cuando la app se puede instalar; guardamos ese aviso

addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  propuesta = e;
  dispatchEvent(new Event("instalable"));
});
addEventListener("appinstalled", () => { propuesta = null; dispatchEvent(new Event("instalable")); });

export const sePuede = () => propuesta !== null;
export const instalada = () => matchMedia("(display-mode: standalone)").matches;

export async function instalar() {
  if (!propuesta) return;
  propuesta.prompt();
  await propuesta.userChoice;
  propuesta = null;
}

// sw.js guarda una copia de todos los archivos en el dispositivo.
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
