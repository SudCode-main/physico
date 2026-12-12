// Contrôle des exercices : node test.js
// 1. valeurs du TD = valeurs de référence (ancienne version générée par Python, vérifiée contre les fiches du coffre)
// 2. 300 tirages par exercice : valeurs finies, positives, au moins une question d'énoncé, chaînes sans « undefined » ni « NaN »
global.window = {};
require("./cours.js");
require("./exos.js");
require("./biogestion.js");
require("./fonctions.js");
require("./parcoeur.js");
require("./schemas.js");
require("./parcoeur-bio.js");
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
// 3. biogestion : valeurs du TD recalculées à la main, puis 300 tirages
const BG = window.MATIERES.biogestion, COURS_BG = BG.cours.map(c => c.id);
const attendu = { 2: ["Eau nécessaire", 233.33], 3: ["Besoin en eau à 30", 460.6], 5: ["Cas 1 : durée", 2.809], 7: ["Renouvellement pour la croissance", 110.28],
  9: ["Vitesse du courant", 1.912], 10: ["IC de l'eau", 315.36], 13: ["Poissons perdus", 9285.7], 15: ["2ᵉ année", 33002], 16: ["Indice de conversion", 2.104],
  17: ["jusqu'à 1 kg", 925.3], 19: ["Rendement réel", 14.045], 20: ["IC de l'azote", 7.692], 22: ["Biomasse par m³", 172.58], 23: ["Production d'algues en hiver", 17.374],
  24: ["Nitrate", 15.127], 25: ["Durée pour filtrer l'étang en hiver", 30.25], 26: ["Charge", 32.90], 27: ["Vitesse minimale", 1.9518], 28: ["Coût de production", 4.08],
  29: ["O₂ à la sortie", 0.7499], 30: ["Nombre de diffuseurs", 5], 31: ["Lot 3 : IC", 1.4716], 32: ["Nombre de diffuseurs", 53], 33: ["Puissance", 6.664],
  34: ["Hausse de l'azote", 0.3536], 35: ["Débit minimal", 1.101] };
for (const { n } of BG.exos.liste) {
  const e = BG.exos.construire(n);
  if (attendu[n]) { const [q, v] = attendu[n], s = e.etapes.find(x => x.q.includes(q));
    if (!s) ko(`bio ${n} : étape « ${q} » introuvable`); else if (Math.abs(s.v - v) > Math.abs(v) * 1e-3) ko(`bio ${n} « ${s.q} » : ${s.v} au lieu de ${v}`); }
  for (let k = 0; k <= 300; k++) {
    const v = BG.exos.construire(n, k && k * 7919), txt = JSON.stringify(v);
    if (/undefined|NaN|Infinity/.test(txt)) ko(`bio ${n} graine ${k} : ${txt.match(/.{40}(undefined|NaN|Infinity).{20}/)?.[0]}`);
    if (!v.etapes.some(s => s.fin)) ko(`bio ${n} : aucune question d'énoncé`);
    for (const s of v.etapes) {
      if (s.t === "num" && !(s.v >= 0)) ko(`bio ${n} graine ${k} « ${s.q} » = ${s.v}`);
      if (!COURS_BG.includes(s.r)) ko(`bio ${n} : rappel inconnu ${s.r}`);
    }
  }
}
for (const x of window.FONCTIONS) if (!(x.m === "biogestion" ? COURS_BG : window.COURS.map(c => c.id)).includes(x.r)) ko(`fonction « ${x.nom} » : rappel inconnu ${x.r}`);
const interdits = new RegExp("\\b(sim" + "ple|vr" + "ai)\\b", "i"); // découpé pour ne pas se signaler lui-même
// 4. par cœur : QCM complets, calculs finis, rappels connus
for (const n of window.PARCOEUR) { if (!window.COURS.some(c => c.id === n.r)) ko(`par cœur ${n.id} : rappel inconnu`);
  for (const q of n.q) { if (q.t === "qcm" && !(q.opts?.length > q.bon)) ko(`par cœur ${q.id} : QCM incomplet`);
    if (q.t === "num") for (let k = 0; k < 200; k++) { const x = q.gen(); if (!isFinite(x.v) || /undefined|NaN/.test(JSON.stringify(x))) ko(`par cœur ${q.id} : ${JSON.stringify(x)}`); } } }
// 5. schémas : image présente, cases dans l'image, légendes non vides
const fs = require("fs");
for (const x of window.SCHEMAS) { if (!fs.existsSync(x.img)) ko(`schéma ${x.id} : image absente`);
  if (!["poissons", "crustaces", "repro"].includes(x.mat)) ko(`schéma ${x.id} : matière ${x.mat}`);
  for (const l of x.l) if (!l.t.trim() || [l.x, l.y, l.w, l.h].some(v => !(v >= 0 && v <= 1)) || l.x + l.w > 1.001 || l.y + l.h > 1.001) ko(`schéma ${x.id} : case « ${l.t} »`); }
for (const n of window.PARCOEUR_BIO) for (const q of n.q) { if (q.t === "qcm" && !(q.opts?.length > q.bon)) ko(`bio ${q.id} : QCM incomplet`);
  if (/\$|undefined/.test(JSON.stringify(q))) ko(`bio ${q.id} : formule non convertie`); }
for (const fic of ["parcoeur-bio.js", "schemas.js", "exos.js", "cours.js", "app.js", "biogestion.js", "fonctions.js", "parcoeur.js"]) if (interdits.test(require("fs").readFileSync(fic, "utf8"))) ko("mot interdit dans " + fic);
console.log(err ? `${err} erreur(s)` : `OK : physico ${liste.length} exercices, biogestion ${BG.exos.liste.length} exercices, ${window.FONCTIONS.length} fonctions, 300 variantes chacun`);
process.exit(err ? 1 : 0);
