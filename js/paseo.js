// La pista para andar: monta un audio de verdad con tus frases de hoy.
// Al ser un solo archivo, sigue sonando con la pantalla apagada y se maneja con los botones de los cascos.

import * as R from "./repaso.js";

const HZ = 24000;

// Qué entra: lo que toca hoy, algo que se resiste y unas pocas nuevas.
export function elegir(lang, min) {
  const caben = Math.max(5, Math.round((min * 60) / 27));
  const deLaApp = (f) => f.unidad; // las tuyas no tienen grabación: van en el repaso normal
  const toca = R.tocan(lang).filter(deLaApp), duras = R.rebeldes(lang).filter(deLaApp);
  const nuevas = R.nuevas(lang, Math.max(4, Math.round(caben * .4)));
  const ids = [...new Set([...toca.slice(0, Math.round(caben * .75)), ...duras.slice(0, 4), ...nuevas].map((f) => f.id))].slice(0, caben);
  const relleno = R.vistas(lang).filter((f) => deLaApp(f) && !ids.includes(f.id)).sort((a, b) => (R.estado(a.id).c - R.estado(b.id).c));
  while (ids.length < Math.min(caben, 6) && relleno.length) ids.push(relleno.shift().id);
  return ids;
}

async function clip(ctx, ruta) {
  const r = await fetch(ruta);
  if (!r.ok) throw new Error(ruta);
  return (await ctx.decodeAudioData(await r.arrayBuffer())).getChannelData(0);
}

function wav(muestras) {
  const b = new ArrayBuffer(44 + muestras.length * 2), v = new DataView(b);
  const txt = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  txt(0, "RIFF"); v.setUint32(4, 36 + muestras.length * 2, true); txt(8, "WAVEfmt "); v.setUint32(16, 16, true);
  v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, HZ, true); v.setUint32(28, HZ * 2, true);
  v.setUint16(32, 2, true); v.setUint16(34, 16, true); txt(36, "data"); v.setUint32(40, muestras.length * 2, true);
  const s = new Int16Array(b, 44);
  for (let i = 0; i < muestras.length; i++) s[i] = Math.max(-1, Math.min(1, muestras[i])) * 32767;
  return new Blob([b], { type: "audio/wav" });
}

// El guion: cada frase sale tres veces, cada vez más separada. La primera te la enseño; las otras las sacas tú.
export function guion(ids, esNueva) {
  const g = [], vuelta = (id, modo) => g.push({ id, modo });
  const GRUPO = 4;
  for (let i = 0; i < ids.length; i += GRUPO) {
    const grupo = ids.slice(i, i + GRUPO);
    grupo.forEach((id) => vuelta(id, esNueva(id) ? "ensenar" : "sacar"));
    grupo.forEach((id) => vuelta(id, "rapida"));
  }
  ids.forEach((id) => vuelta(id, "rapida"));
  return g;
}

export async function montar(lang, ids, alAvanzar = () => {}) {
  const ctx = new OfflineAudioContext(1, 1, HZ), clips = new Map();
  let hechos = 0;
  const cola = ids.flatMap((id) => [["es", id], [lang, id]]);
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let x; (x = cola.shift());) {
      clips.set(x.join("/"), await clip(ctx, `audio/${x[0]}/${x[1]}.mp3`));
      alAvanzar(++hechos / (ids.length * 2));
    }
  }));
  const trozos = [], marcas = [];
  let n = 0;
  const poner = (a) => { trozos.push([n, a]); n += a.length; };
  const callar = (s) => { n += Math.round(s * HZ); };
  callar(.6);
  for (const { id, modo } of guion(ids, (id) => !R.estado(id))) {
    const es = clips.get(`es/${id}`), txt = clips.get(`${lang}/${id}`), dura = txt.length / HZ;
    const m = { t: n / HZ, id, modo };
    marcas.push(m);
    if (modo === "ensenar") { poner(txt); callar(.5); poner(es); callar(.7); poner(txt); callar(dura * 1.3 + .8); m.sol = 0; poner(txt); callar(.9); }
    else {
      poner(es); callar(dura * (modo === "rapida" ? 1.2 : 1.6) + (modo === "rapida" ? .9 : 1.5));
      m.sol = n / HZ; poner(txt);
      if (modo === "sacar") { callar(dura + .7); poner(txt); }
      callar(1);
    }
  }
  const todo = new Float32Array(n);
  for (const [donde, a] of trozos) todo.set(a, donde);
  return { blob: wav(todo), marcas, seg: n / HZ };
}
