// Oír y hablar: las voces de la app, el micrófono que te entiende y el que te graba.

import { fraseDe } from "../contenido/indice.js";

const LOCAL = { fr: "fr-FR", en: "en-GB", es: "es-ES" };

// ---------- La app habla ----------

const altavoz = new Audio();
let alAcabar = null;
export function callar() { altavoz.pause(); speechSynthesis?.cancel(); alAcabar?.(); alAcabar = null; }

const deLaApp = (id) => /^(d|s|b)-/.test(id) || fraseDe.has(id);

// Primero la grabación que trae la app; si esa frase es tuya y no tiene, la voz del móvil.
export function decir(lang, id, texto, ritmo = 1) {
  callar();
  return new Promise((ya) => {
    const fin = () => { if (alAcabar === fin) alAcabar = null; ya(); };
    alAcabar = fin;
    const conMovil = () => {
      if (!("speechSynthesis" in window)) return fin();
      const s = new SpeechSynthesisUtterance(texto);
      s.lang = LOCAL[lang]; s.rate = ritmo * .95;
      s.voice = speechSynthesis.getVoices().find((v) => v.lang.replace("_", "-") === LOCAL[lang]) ?? null;
      s.onend = s.onerror = fin;
      speechSynthesis.speak(s);
    };
    if (!id || !deLaApp(id)) return conMovil();
    altavoz.src = `audio/${lang}/${id}.mp3`;
    altavoz.playbackRate = ritmo;
    altavoz.preservesPitch = true;
    altavoz.onended = fin;
    altavoz.onerror = conMovil;
    altavoz.play().catch((e) => (e.name === "AbortError" ? null : e.name === "NotAllowedError" ? fin() : conMovil()));
  });
}

// ---------- La app te entiende ----------
// Lo hace el navegador (en Chrome, los servidores de Google). Dice si se te entiende, no si tienes acento.

const Oido = window.SpeechRecognition ?? window.webkitSpeechRecognition;
export const entiende = Boolean(Oido);

// largo: para monólogos. En Android el reconocedor se para solo en cada pausa; aquí se vuelve a encender.
export function escuchar(lang, { largo = false, alOir = () => {} } = {}) {
  callar();
  let final = "", vivo = true, r, ultimoFallo = "";
  let ya;
  const listo = new Promise((s) => { ya = s; });
  const acabar = () => { if (!vivo) return; vivo = false; ya({ texto: final.trim(), fallo: ultimoFallo }); };
  const encender = () => {
    r = new Oido();
    r.lang = LOCAL[lang]; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    r.onresult = (e) => {
      let medio = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += " " + t; else medio += t;
      }
      alOir((final + " " + medio).trim());
    };
    r.onerror = (e) => { if (e.error !== "no-speech" && e.error !== "aborted") ultimoFallo = e.error; };
    r.onend = () => { if (largo && vivo && !["not-allowed", "service-not-allowed", "network", "audio-capture"].includes(ultimoFallo)) { try { encender(); } catch { acabar(); } } else acabar(); };
    r.start();
  };
  try { encender(); } catch { ultimoFallo = "arranque"; acabar(); }
  return { listo, parar() { if (largo) { const f = final; largo = false; r?.stop(); setTimeout(() => { if (vivo) { final ||= f; acabar(); } }, 1200); } else r?.stop(); } };
}

export const FALLOS = {
  "not-allowed": "El navegador no tiene permiso para el micrófono",
  "service-not-allowed": "El navegador no tiene permiso para el micrófono",
  "audio-capture": "No encuentro ningún micrófono",
  network: "Para entenderte hace falta conexión",
};

// ---------- Comparar lo dicho con lo que era ----------

const CIFRAS = {
  fr: ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix sept", "dix huit", "dix neuf", "vingt"],
  en: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"],
};
const DECENAS = { fr: { 30: "trente", 40: "quarante", 50: "cinquante", 60: "soixante", 80: "quatre vingt" }, en: { 30: "thirty", 40: "forty", 50: "fifty", 60: "sixty", 70: "seventy", 80: "eighty", 90: "ninety" } };
const enPalabras = (n, lang) => CIFRAS[lang]?.[n] ?? DECENAS[lang]?.[n] ?? (n < 100 && DECENAS[lang]?.[n - (n % 10)] ? `${DECENAS[lang][n - (n % 10)]} ${CIFRAS[lang][n % 10]}` : String(n));

const sinTildes = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae");
const llana = (s, lang) => sinTildes(s.toLowerCase().replace(/(\d+)\s*(h|:)\s*(\d+)?/g, (_, a, _h, b) => `${a} heures ${b ?? ""}`).replace(/\d+/g, (n) => enPalabras(+n, lang)));
const palabras = (s) => s.split(/[\s'’‑–—-]+/).map((p) => p.replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean);

// Alinea las dos frases y marca qué palabras del modelo han llegado. partes: [{ p: "voudrais", bien: true }]
export function comparar(modelo, dicho, lang) {
  const vista = modelo.split(/\s+/).filter((p) => /[\p{L}\p{N}]/u.test(p));
  const a = vista.flatMap((v, i) => palabras(llana(v, lang)).map((p) => ({ p, i }))), b = palabras(llana(dicho, lang));
  const m = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) m[i][j] = a[i].p === b[j] ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
  const mal = new Set(a.map((x) => x.i)), malas = new Map();
  for (const x of a) malas.set(x.i, (malas.get(x.i) ?? 0) + 1);
  let i = 0, j = 0, bien = 0;
  while (i < a.length && j < b.length) {
    if (a[i].p === b[j]) { malas.set(a[i].i, malas.get(a[i].i) - 1); bien++; i++; j++; }
    else if (m[i + 1][j] >= m[i][j + 1]) i++; else j++;
  }
  for (const [k, n] of malas) if (!n) mal.delete(k);
  return { partes: vista.map((p, k) => ({ p, bien: !mal.has(k) })), nota: a.length ? bien / a.length : 0 };
}

// Para lo escrito: iguales, iguales salvo tildes, o distintas.
export function corregir(escrito, buenas) {
  const igual = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/\s*([?!.,;:])/g, "$1").replace(/[?!.,;:]+$/g, "").replace(/-/g, " ").trim();
  const e = igual(escrito);
  if (buenas.some((b) => igual(b) === e)) return "bien";
  if (buenas.some((b) => sinTildes(igual(b)) === sinTildes(e))) return "tilde";
  return "mal";
}

// Dictado: palabra a palabra, contando las tildes aparte.
export function corregirDictado(modelo, escrito) {
  const quita = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[«»?!.,;:"]/g, " ").split(/\s+/).filter(Boolean);
  const vista = modelo.split(/\s+/).filter((p) => /[\p{L}\p{N}]/u.test(p)), a = vista.map((p) => quita(p).join("")), b = quita(escrito);
  const m = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  const casi = (x, y) => sinTildes(x) === sinTildes(y);
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) m[i][j] = casi(a[i], b[j]) ? m[i + 1][j + 1] + 1 : Math.max(m[i + 1][j], m[i][j + 1]);
  const partes = vista.map((p) => ({ p, como: "mal" }));
  let i = 0, j = 0, nota = 0;
  while (i < a.length && j < b.length) {
    if (casi(a[i], b[j])) { const justa = a[i] === b[j]; partes[i].como = justa ? "bien" : "tilde"; nota += justa ? 1 : .8; i++; j++; }
    else if (m[i + 1][j] >= m[i][j + 1]) i++; else j++;
  }
  return { partes, nota: a.length ? nota / a.length : 0 };
}

// ---------- Grabarte ----------

let base;
const abrir = () => (base ??= new Promise((bien, mal) => {
  const p = indexedDB.open("canx-idiomas", 1);
  p.onupgradeneeded = () => p.result.createObjectStore("voz");
  p.onsuccess = () => bien(p.result);
  p.onerror = () => mal(p.error);
}));
const conVoz = async (modo, hacer) => {
  const t = (await abrir()).transaction("voz", modo), r = hacer(t.objectStore("voz"));
  return new Promise((bien, mal) => { t.oncomplete = () => bien(r?.result); t.onerror = () => mal(t.error); });
};
export const guardarVoz = (id, blob) => conVoz("readwrite", (s) => s.put(blob, id));
export const leerVoz = (id) => conVoz("readonly", (s) => s.get(id));
export const borrarVoz = (id) => conVoz("readwrite", (s) => s.delete(id));

export const graba = Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);

export async function grabar(alNivel = () => {}) {
  callar();
  const micro = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true } });
  const tipo = ["audio/webm;codecs=opus", "audio/mp4", "audio/ogg;codecs=opus"].find((t) => MediaRecorder.isTypeSupported(t));
  const g = new MediaRecorder(micro, { mimeType: tipo, audioBitsPerSecond: 48000 }), trozos = [];
  g.ondataavailable = (e) => e.data.size && trozos.push(e.data);
  const ctx = new AudioContext(), oreja = ctx.createAnalyser(), datos = new Uint8Array(256);
  oreja.fftSize = 512;
  ctx.createMediaStreamSource(micro).connect(oreja);
  let vivo = true;
  const mirar = () => { if (!vivo) return; oreja.getByteTimeDomainData(datos); alNivel(Math.min(1, Math.sqrt(datos.reduce((s, x) => s + (x - 128) ** 2, 0) / 256) / 34)); requestAnimationFrame(mirar); };
  mirar();
  const cerrojo = await navigator.wakeLock?.request("screen").catch(() => null);
  const empieza = Date.now();
  g.start(1000);
  return {
    seg: () => Math.round((Date.now() - empieza) / 1000),
    parar: () => new Promise((ya) => {
      g.onstop = () => { vivo = false; micro.getTracks().forEach((t) => t.stop()); ctx.close(); cerrojo?.release(); ya({ blob: new Blob(trozos, { type: g.mimeType }), seg: Math.round((Date.now() - empieza) / 1000) }); };
      g.stop();
    }),
  };
}

let mia;
export function oirVoz(blob) {
  callar(); mia?.pause();
  mia = new Audio(URL.createObjectURL(blob));
  return new Promise((ya) => { mia.onended = mia.onerror = ya; mia.play().catch(ya); });
}

// ---------- El medidor de u / ou ----------
// La boca de «tu» manda energía hacia los 1.700–2.500 Hz; la de «tout» se queda por debajo de 1.100.
// Devuelve de 0 (ou) a 1 (u), o null si no estás sonando.
export function dondeSuena(frecuencias, hz) {
  const paso = hz / 2 / frecuencias.length;
  const banda = (a, b) => { let s = 0; for (let i = Math.floor(a / paso); i <= Math.ceil(b / paso); i++) s += 10 ** (frecuencias[i] / 10); return s; };
  const bajo = banda(200, 480), medio = banda(550, 1150), alto = banda(1550, 2500);
  if (10 * Math.log10(bajo + medio + 1e-12) < -58) return null;
  const db = 10 * Math.log10((alto + 1e-12) / (medio + 1e-12));
  return Math.max(0, Math.min(1, (db + 16) / 28));
}
export async function medirVocal(alMedir) {
  callar();
  const micro = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  const ctx = new AudioContext(), oreja = ctx.createAnalyser();
  oreja.fftSize = 4096; oreja.smoothingTimeConstant = .75;
  ctx.createMediaStreamSource(micro).connect(oreja);
  const f = new Float32Array(oreja.frequencyBinCount);
  let vivo = true;
  const mirar = () => { if (!vivo) return; oreja.getFloatFrequencyData(f); alMedir(dondeSuena(f, ctx.sampleRate)); requestAnimationFrame(mirar); };
  mirar();
  return () => { vivo = false; micro.getTracks().forEach((t) => t.stop()); ctx.close(); };
}
