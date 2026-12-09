// Contrôle des exercices : node test.js
// 1. valeurs du TD = valeurs de référence (ancienne version générée par Python, vérifiée contre les fiches du coffre)
// 2. 300 tirages par exercice : valeurs finies, positives, au moins une question d'énoncé, chaînes sans « undefined » ni « NaN »
global.window = {};
require("./exos.js");
const ref = require("./reference.json");
const { liste, construire } = window.EXOS;
let err = 0;
const ko = m => { err++; console.log("ÉCHEC", m); };
for (const { n } of liste) {
  const e = construire(n), old = ref[n];
  const memeForme = old.length === e.etapes.length; // même découpage : on compare étape par étape
  for (const [i, s] of e.etapes.entries()) {
    if (s.t !== "num") continue;
    const o = memeForme && old[i].q.split(" ")[0] === s.q.split(" ")[0] ? old[i] : old.find(x => x.q === s.q);
    if (o && Math.abs(o.v - s.v) > Math.abs(o.v) * 1e-9 + 1e-12) ko(`ex ${n} « ${s.q} » : ${s.v} au lieu de ${o.v}`);
  }
  const communs = e.etapes.filter(s => old.some(x => x.q === s.q)).length;
  if (!memeForme && communs < Math.min(old.length, e.etapes.length) - 1) ko(`ex ${n} : seulement ${communs} étapes comparées`);
  for (let k = 1; k <= 300; k++) {
    const v = construire(n, k * 7919);
    const txt = JSON.stringify(v);
    if (/undefined|NaN|Infinity/.test(txt)) ko(`ex ${n} graine ${k} : ${txt.match(/.{40}(undefined|NaN|Infinity).{20}/)?.[0]}`);
    if (!v.etapes.some(s => s.fin)) ko(`ex ${n} : aucune question d'énoncé`);
    for (const s of v.etapes) if (s.t === "num" && !(s.v >= 0)) ko(`ex ${n} graine ${k} « ${s.q} » = ${s.v}`);
  }
}
const interdits = new RegExp("\\b(sim" + "ple|vr" + "ai)\\b", "i"); // découpé pour ne pas se signaler lui-même
for (const fic of ["exos.js", "cours.js", "app.js"]) if (interdits.test(require("fs").readFileSync(fic, "utf8"))) ko("mot interdit dans " + fic);
console.log(err ? `${err} erreur(s)` : `OK : ${liste.length} exercices, ${liste.reduce((a, { n }) => a + construire(n).etapes.length, 0)} étapes, 300 variantes chacun`);
process.exit(err ? 1 : 0);
