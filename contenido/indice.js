// Junta todos los contenidos y los deja listos para usar: cada frase con su id, cada ejercicio troceado.

import fr from "./fr-frases.js";
import en from "./en-frases.js";
import frG from "./fr-gramatica.js";
import enG from "./en-gramatica.js";
import sonidos from "./sonidos.js";
import dialogos from "./dialogos.js";
import { videos } from "./videos.js";
import { temas, encargos } from "./plan.js";

const trozos = (linea) => linea.split("|").map((s) => s.trim());

const unidad = (lang) => (u, n) => {
  const [titulo, puntos, arranque] = trozos(temas[u.id]);
  return {
    ...u, lang, n, encargo: encargos[u.id], tema: u.tema,
    mono: { titulo, puntos: puntos.split(";").map((s) => s.trim()), arranque },
    frases: u.texto.trim().split("\n").map((l, i) => {
      const [es, txt, nota] = trozos(l);
      return { id: `${u.id}-${String(i + 1).padStart(2, "0")}`, lang, unidad: u.id, es, txt, nota };
    }),
  };
};

export const unidades = { fr: fr.map(unidad("fr")), en: en.map(unidad("en")) };
export const frases = [...unidades.fr, ...unidades.en].flatMap((u) => u.frases);

const leccion = (lang) => (g) => ({
  ...g, lang,
  ejercicios: g.ejercicios.map((l) => {
    const [frase, bien, pista = ""] = trozos(l);
    return { frase, bien: bien.split("/").map((s) => s.trim()), opciones: pista.includes("·") ? pista.split("·").map((s) => s.trim()) : null, pista: pista.includes("·") ? "" : pista };
  }),
});
export const gramatica = { fr: frG.map(leccion("fr")), en: enG.map(leccion("en")) };

export { sonidos, dialogos, videos };

const mapa = (lista, clave = "id") => new Map(lista.map((x) => [x[clave], x]));
export const fraseDe = mapa(frases);
export const unidadDe = mapa([...unidades.fr, ...unidades.en]);
export const leccionDe = mapa([...gramatica.fr, ...gramatica.en]);
export const sonidoDe = mapa(sonidos);
export const dialogoDe = mapa(dialogos);
export const videoDe = mapa(videos);
