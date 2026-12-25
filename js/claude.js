// Claude como profesor, sin claves ni pagos: la app prepara el mensaje con lo que ella sabe de ti,
// tú lo mandas a tu Claude y pegas su respuesta. Lo que venga corregido entra solo en tu repaso.

import { datos } from "./datos.js";
import * as R from "./repaso.js";
import { gramatica, sonidos } from "../contenido/indice.js";
import { NOMBRE } from "./guia.js";

const nivel = (lang) => (lang === "fr" ? `${R.actual("fr").nivel === "A1" ? "A1" : `entre A1 y ${R.actual("fr").nivel}`}, voy hacia el B1 de la EOI` : "B2 alto, voy hacia el C1 de la EOI, y quiero acento y vocabulario británicos");
const etiquetas = (lang) => [...gramatica[lang].map((g) => `${g.id} (${g.titulo})`), ...sonidos.filter((s) => s.lang === lang).map((s) => `${s.id} (${s.nombre})`), "vocab", ...(lang === "fr" ? ["italiano (cuando se me cuela el italiano)"] : [])].join(", ");
const debil = (lang) => { const f = R.flojo(lang).filter((x) => x.fuerza < .8 && x.id !== "rebeldes").slice(0, 4).map((x) => x.nombre); return f.length ? `Lo que peor llevo: ${f.join("; ")}.` : ""; };
const mias = (lang) => { const f = R.vistas(lang).slice().sort((a, b) => R.estado(a.id).c - R.estado(b.id).c).slice(0, 8).map((x) => x.txt); return f.length ? `Frases que estoy aprendiendo y quiero que me hagas usar: ${f.join(" / ")}` : ""; };

const bloque = (lang, partes) => `
Al final, y solo al final, escribe este bloque tal cual, sin cambiar las palabras en mayúsculas. Una línea por cosa, 6 errores como mucho y los más importantes primero:

[CANX]
IDIOMA ${lang}
${partes.map((p) => `NOTA ${p} (de 0 a 100, donde 50 es aprobar esa parte en ${lang === "fr" ? "un B1" : "un C1"})`).join("\n")}
ERROR lo que he dicho mal => cómo se dice bien | por qué, en una línea y en español | etiqueta
FRASE en español => en ${lang === "fr" ? "francés" : "inglés británico"}
[/CANX]

En FRASE pon de 2 a 5 frases cortas que me habrían venido bien. Etiquetas posibles: ${etiquetas(lang)}.`;

const quien = (lang) => `Eres mi profesor de ${lang === "fr" ? "francés" : "inglés británico"}. Mi nivel: ${nivel(lang)}. Hablo español${lang === "fr" ? " y estudio italiano, así que a veces se me cuela" : ""}. ${debil(lang)}`;

export const mensajes = {
  conversar: (lang, tema, puntos = []) => `${quien(lang)}
${mias(lang)}

Vamos a hablar por voz de esto: ${tema}${puntos.length ? ` (${puntos.join("; ")})` : ""}.
Reglas:
- Habla solo en ${lang === "fr" ? "francés, con frases cortas y claras" : "inglés británico, a tu velocidad normal"}. Una pregunta cada vez y espera.
- No me corrijas a cada paso. Si no se me entiende, repite lo que yo quería decir, bien dicho, y sigue.
- Si me atasco, dame la primera palabra, no la frase entera.
- Lleva la conversación a que use mis frases y a lo que llevo flojo.
Empieza tú, ya, con una pregunta. Cuando escriba o diga «bloque», para y corrígeme.
${bloque(lang, ["hablar"])}`,

  debate: (lang, tema) => `${quien(lang)}
Debate por voz conmigo sobre: ${tema}. Defiende lo contrario de lo que yo diga, con educación y sin ceder. Habla solo en ${lang === "fr" ? "francés" : "inglés británico"}, turnos cortos. Oblígame a matizar, conceder y concluir. Cuando diga «bloque», para y corrígeme.
${bloque(lang, ["hablar"])}`,

  hablado: (lang, tema, texto, seg) => `${quien(lang)}
Esto es la transcripción automática de un monólogo mío de ${Math.max(1, Math.round(seg / 60))} min sobre «${tema}». El micrófono pone la puntuación y puede oír mal: si una palabra rara se parece mucho a otra que encaja, dime que quizá la pronuncio mal, y qué sonido vigilar.

«${texto}»

Corrígemelo en español: primero lo que está bien (una línea), luego los errores que más bajan la nota, y al final el mismo monólogo reescrito a un nivel un poco por encima del mío, sin cambiar mis ideas.
${bloque(lang, ["hablar"])}`,

  escrito: (lang, tarea, tema, texto) => `${quien(lang)}
He escrito esto. Tarea: ${tarea}, sobre «${tema}».

«${texto}»

Corrígelo en español como un examinador de la EOI: cumple la tarea, orden, vocabulario, gramática. Sé exigente. Después reescribe mi texto con mis ideas, un punto por encima de mi nivel.
${bloque(lang, ["escribir"])}`,

  mediar: (lang) => `${quien(lang)}
Hazme un ejercicio de mediación como los de la EOI, nivel ${lang === "fr" ? "B1: un texto en francés de unas 120 palabras sobre la vida diaria, los estudios, la salud o el ocio" : "C1: un texto en inglés británico de unas 250 palabras, de divulgación u opinión"}. Dame una situación concreta: a quién se lo tengo que explicar y para qué. Espera a que conteste con mis palabras (${lang === "fr" ? "60–70" : "100–110"} palabras) y luego corrígeme: lo importante, que no copie, que se entienda.
${bloque(lang, ["mediar"])}`,

  frase: (f) => `${quien(f.lang)}
No se me queda esta frase: «${f.txt}» (${f.es}). Explícamela en español en menos de 120 palabras: por qué es así, una imagen rara o un truco para recordarla, y tres ejemplos míos posibles, muy cortos.`,
};

// ---------- Leer la respuesta ----------

const TAGS = new Set([...gramatica.fr, ...gramatica.en, ...sonidos].map((x) => x.id).concat("vocab", "italiano"));

export function leerBloque(texto) {
  const m = texto.match(/\[CANX\]([\s\S]*?)(\[\/CANX\]|$)/i);
  const lineas = (m ? m[1] : texto).split("\n").map((l) => l.replace(/^[\s*`>-]+/, "").replace(/[`*]+$/, "").trim());
  const r = { lang: null, notas: [], errores: [], frases: [] };
  for (const l of lineas) {
    let x;
    if ((x = l.match(/^IDIOMA\s+(fr|en)/i))) r.lang = x[1].toLowerCase();
    else if ((x = l.match(/^NOTA\s+(hablar|escribir|mediar|leer|oir)\D*(\d{1,3})/i))) r.notas.push({ parte: x[1].toLowerCase(), v: Math.min(100, +x[2]) });
    else if ((x = l.match(/^ERROR:?\s+(.+?)\s*(?:=>|→|->)\s*(.+)$/i))) {
      const [bien, por = "", tag = ""] = x[2].split("|").map((s) => s.trim());
      const t = tag.replace(/\(.*$/, "").trim().toLowerCase();
      if (bien) r.errores.push({ mal: limpia(x[1]), bien: limpia(bien), por, tag: TAGS.has(t) ? t : "vocab" });
    } else if ((x = l.match(/^FRASE:?\s+(.+?)\s*(?:=>|→|->)\s*(.+)$/i))) r.frases.push({ es: limpia(x[1]), txt: limpia(x[2].split("|")[0]) });
  }
  return r.lang && (r.notas.length || r.errores.length || r.frases.length) ? r : null;
}
const limpia = (s) => s.replace(/^[«"“'\s]+|[»"”\s]+$/g, "").trim().slice(0, 240);

// Mete en el repaso lo que ha corregido. Devuelve cuántas cosas nuevas hay.
export function guardarBloque(b, de = "Claude") {
  const antes = Object.keys(datos.propias).length;
  for (const e of b.errores) R.anadirPropia({ lang: b.lang, es: `No es «${e.mal}»`, txt: e.bien, nota: e.por, tag: e.tag, de: "error" });
  for (const f of b.frases) R.anadirPropia({ lang: b.lang, es: f.es, txt: f.txt, tag: "vocab", de: "claude" });
  for (const n of b.notas) R.ponerNota(b.lang, n.parte, n.v, de);
  return Object.keys(datos.propias).length - antes;
}
export { NOMBRE };
