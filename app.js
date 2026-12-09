// TD guidés de physico-chimie : sommaire, rappels de cours, exercices pas à pas. Progression dans localStorage.
(() => {
"use strict";
const { cours: COURS, exos: EXOS } = window.PC;
const app = document.getElementById("app"), tiroir = document.getElementById("tiroir");
const CLE = "physico-ts3a";
const S = JSON.parse(localStorage.getItem(CLE) || '{"ex":{}}');
const sauver = () => localStorage.setItem(CLE, JSON.stringify(S));
const coursDe = id => COURS.find(c => c.id === id);
const exo = n => EXOS.find(e => e.n === n);
const etat = n => (S.ex[n] ||= { i: 0, pas: [] }); // i : étape en cours ; pas[k] = { aide, rep }
const fini = e => etat(e.n).i >= e.etapes.length;
const seul = e => fini(e) && etat(e.n).pas.every(p => !p.aide);
let ui = {}; // état passager de l'étape affichée : indice, correction, message, essais

// ---------- nombres saisis ----------
function lireNombre(s) {
  s = String(s).trim().replace(/\s/g, "").replace(",", ".").replace(/[·x×*]10\^?/i, "e").replace(/e\+?(−|-)/, "e-");
  if (!/^[-+]?\d*\.?\d+(e-?\d+)?$/i.test(s)) return NaN;
  return parseFloat(s);
}
function juste(x, et) {
  return [et.v, ...et.alt].some(v => et.tol === 0 ? Math.abs(x - v) < 1e-9 + Math.abs(v) * 1e-9 : Math.abs(x - v) <= Math.abs(v) * et.tol + 1e-12);
}
function conseil(x, et) {
  const r = x / et.v;
  if ([1000, 0.001, 100, 0.01, 1e6, 1e-6].some(k => Math.abs(r / k - 1) < 0.05)) return "Le chiffre est bon mais pas l'ordre de grandeur : vérifie les unités (mL ou L, mg ou g, m³ ou L).";
  if (Math.abs(r - 2) < 0.05 || Math.abs(r - 0.5) < 0.05) return "Tu es à un facteur 2 : vérifie les coefficients de la réaction ou un rayon pris pour un diamètre.";
  return "Ce n'est pas ça. Relis la question et l'unité demandée.";
}
const fmt = v => Number.isInteger(v) ? String(v) : String(+v.toPrecision(4)).replace(".", ",");

// ---------- navigation ----------
const vt = go => { if (!document.startViewTransition || document.hidden) return go(); document.startViewTransition(go).ready.catch(() => {}); };
function rendre() {
  const [, page, id] = location.hash.match(/^#\/?(\w*)\/?(.*)$/) || [];
  const vue = page === "exo" && exo(+id) ? () => vExo(exo(+id)) : page === "cours" && coursDe(id) ? () => vCours(coursDe(id)) : vAccueil;
  const go = () => { vue(); scrollTo(0, 0); };
  vt(go);
}
addEventListener("hashchange", () => { ui = {}; fermerTiroir(); rendre(); });

// ---------- accueil ----------
function vAccueil() {
  const nFinis = EXOS.filter(fini).length;
  const suite = EXOS.find(e => etat(e.n).i > 0 && !fini(e)) || EXOS.find(e => !fini(e));
  const themes = [...new Set(EXOS.map(e => e.theme))];
  let k = 0;
  app.innerHTML = `<main>
    <header class="tete">
      <h1 class="reveal">Physico-chimie de l'eau</h1>
      <p class="muted enter" style="--i:1">Les 40 exercices du TD 2026, à faire étape par étape, avec le rappel de cours à côté de chaque calcul.</p>
      <div class="barre enter" style="--i:2" role="progressbar" aria-valuenow="${nFinis}" aria-valuemax="40"><i style="width:${nFinis / 40 * 100}%"></i></div>
      <p class="muted num enter" style="--i:2">${nFinis} exercice${nFinis > 1 ? "s" : ""} terminé${nFinis > 1 ? "s" : ""} sur 40 · ${EXOS.filter(seul).length} sans aide</p>
    </header>
    ${suite ? `<a class="btn primaire reprendre press grow enter" style="--i:3" href="#/exo/${suite.n}">${etat(suite.n).i ? "Reprendre" : "Commencer"} l'exercice ${suite.n} : ${suite.titre}</a>` : ""}
    <h2 class="enter" style="--i:4">Exercices</h2>
    ${themes.map(t => `<p class="theme">${t}</p><div class="liste">${EXOS.filter(e => e.theme === t).map(e => {
      const s = etat(e.n), cl = seul(e) ? "fini seul" : fini(e) ? "fini" : "";
      const lib = seul(e) ? "Réussi sans aide" : fini(e) ? "Terminé" : s.i ? `Étape ${s.i + 1} sur ${e.etapes.length}` : `${e.etapes.length} étape${e.etapes.length > 1 ? "s" : ""}`;
      return `<a class="ligne press grow enter ${cl}" style="--i:${Math.min(k++, 12)}" href="#/exo/${e.n}"><span class="n">${e.n}</span><span>${e.titre}</span><span class="etat">${lib}</span></a>`;
    }).join("")}</div>`).join("")}
    <h2>Cours</h2>
    <div class="liste cours-liste">${COURS.map((c, i) => `<a class="ligne press grow enter" style="--i:${i}" href="#/cours/${c.id}"><span>${c.titre}</span><span class="etat">${nbLies(c.id)} exercices</span></a>`).join("")}</div>
    <p class="source">Sources : supports de W. Balmer (Notions fondamentales de chimie, Gestion des paramètres physico-chimiques, Gaz dissous) et TD physico-chimie de l'eau 2026. Les TD n'ont pas de corrigé officiel : corrections faites avec les formules du cours, les points hors supports sont marqués « à vérifier ».</p>
  </main>`;
}
const lies = id => EXOS.filter(e => e.etapes.some(s => s.r === id));
const nbLies = id => lies(id).length;

// ---------- cours ----------
function htmlCours(c, dansTiroir) {
  return `<h1 class="reveal">${c.titre}</h1>
    ${c.blocs.map((b, i) => `<section class="bloc enter" style="--i:${i + 1}">
      <h3>${b.titre}</h3>${b.texte}
      ${b.formules.length ? `<div class="formules">${b.formules.map(f => `<div class="formule">${f}</div>`).join("")}</div>` : ""}
      ${b.note ? `<p class="note">${b.note}</p>` : ""}
    </section>`).join("")}
    <p class="source">Source : ${c.src.join(" ; ")}.</p>
    ${dansTiroir ? "" : `<h2>Exercices qui l'utilisent</h2><div class="liste">${lies(c.id).map((e, i) => `<a class="ligne press grow enter" style="--i:${i}" href="#/exo/${e.n}"><span class="n">${e.n}</span><span>${e.titre}</span><span class="etat">${fini(e) ? "Terminé" : ""}</span></a>`).join("")}</div>`}`;
}
function vCours(c) {
  app.innerHTML = `<main><a class="btn lien retour press grow" href="#/">Sommaire</a>${htmlCours(c, false)}</main>`;
}
function ouvrirTiroir(id) {
  tiroir.innerHTML = `<div class="backdrop" data-a="fermer"></div><aside class="panneau sheet" role="dialog" aria-modal="true" aria-label="Rappel de cours">
    <button class="btn fermer press grow" data-a="fermer">Fermer</button>${htmlCours(coursDe(id), true)}</aside>`;
  tiroir.querySelector(".fermer").focus();
}
function fermerTiroir() { tiroir.innerHTML = ""; }
addEventListener("keydown", e => { if (e.key === "Escape") fermerTiroir(); });

// ---------- exercice ----------
function vExo(e) {
  const s = etat(e.n), n = e.etapes.length;
  S.dernier = e.n; sauver();
  const passees = e.etapes.slice(0, s.i).map((et, k) => `<div class="etape passee">
      <p class="rang">Étape ${k + 1} sur ${n}${s.pas[k]?.aide ? "" : ` · <span class="badge-seul">trouvé seul</span>`}</p>
      <p class="q">${et.q}</p>${et.t === "num" && s.pas[k]?.rep ? `<p class="num">Ta réponse : ${s.pas[k].rep} ${et.u}</p>` : ""}
      <div class="correction">${et.cor}</div></div>`).join("");
  const suivant = EXOS.find(x => x.n > e.n) || null;
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="#/">Sommaire</a>
    <p class="fil">Exercice ${e.n} · ${e.theme}</p>
    <h1 class="reveal">${e.titre}</h1>
    <div class="enonce enter" style="--i:1">${e.enonce}${e.note ? `<p class="note">${e.note}</p>` : ""}</div>
    <div class="etapes">${passees}${s.i < n ? etapeCourante(e, s.i) : ""}</div>
    ${s.i >= n ? `<div class="bravo enter ok">
      <h2>Exercice terminé</h2>
      <p class="muted">${seul(e) ? "Toutes les étapes trouvées sans aide." : `${s.pas.filter(p => !p.aide).length} étape(s) sur ${n} trouvées sans aide. Refais-le plus tard pour le réussir seul.`}</p>
      ${suivant ? `<a class="btn primaire press grow" href="#/exo/${suivant.n}">Exercice ${suivant.n} : ${suivant.titre}</a>` : `<a class="btn primaire press grow" href="#/">Retour au sommaire</a>`}
      <button class="btn lien press grow" data-a="refaire">Refaire cet exercice</button>
    </div>` : ""}
  </main>`;
  app.querySelector("#rep")?.focus({ preventScroll: true });
}
function etapeCourante(e, k) {
  const et = e.etapes[k], c = coursDe(et.r);
  const corrige = ui.cor;
  let corps = "";
  if (et.t === "num") corps = corrige ? "" : `<form class="saisie" data-a="verifier">
      <label class="champ" for="rep"><input id="rep" inputmode="decimal" autocomplete="off" placeholder="Ta réponse" value="${ui.val || ""}" aria-label="${et.q}"><span class="u">${et.u}</span></label>
      <button class="btn primaire press grow">Vérifier</button></form>`;
  if (et.t === "choix") corps = corrige ? "" : `<div class="choix">${et.opts.map((o, i) => `<button class="btn press grow" data-a="choix" data-i="${i}">${o}</button>`).join("")}</div>`;
  if (et.t === "txt" && !corrige) corps = `<p class="indice">Réponds dans ta tête ou sur ta feuille, puis compare.</p>`;
  return `<div class="etape enter" style="--i:2" id="courante">
    <p class="rang">Étape ${k + 1} sur ${e.etapes.length}</p>
    <p class="q"><b>${et.q}</b></p>
    ${corps}
    ${ui.msg ? `<p class="retour-msg ${ui.bon ? "" : "mauvais ko"}" role="status">${ui.msg}</p>` : ""}
    ${ui.ind && et.ind ? `<p class="indice enter">Indice : ${et.ind}</p>` : ""}
    ${corrige ? `<div class="correction enter ${ui.bon ? "ok" : ""}">${et.cor}</div>
      <div class="saisie"><button class="btn primaire press grow" data-a="suite" style="flex:1">${k + 1 < e.etapes.length ? "Étape suivante" : "Terminer l'exercice"}</button></div>` : `
    <div class="aides">
      ${et.ind && !ui.ind ? `<button class="btn press grow" data-a="indice">Un indice</button>` : ""}
      <button class="btn press grow" data-a="rappel" data-r="${et.r}">Rappel : ${c.titre}</button>
      <button class="btn lien press grow" data-a="corriger">${et.t === "txt" ? "Voir la réponse" : "Voir la correction"}</button>
    </div>`}
  </div>`;
}
function majEtape(e) {
  const k = etat(e.n).i, div = document.getElementById("courante");
  const tmp = document.createElement("div"); tmp.innerHTML = etapeCourante(e, k);
  div.replaceWith(tmp.firstElementChild);
  const r = document.getElementById("rep"); if (r) { r.focus(); r.select(); }
}

// ---------- actions ----------
function exoCourant() { const m = location.hash.match(/^#\/exo\/(\d+)/); return m && exo(+m[1]); }
app.addEventListener("submit", ev => {
  ev.preventDefault();
  const e = exoCourant(); if (!e) return;
  const et = e.etapes[etat(e.n).i], brut = document.getElementById("rep").value;
  const x = lireNombre(brut);
  ui.val = brut;
  if (isNaN(x)) { ui.msg = "Écris un nombre (virgule ou point, 1,2e-3 accepté)."; ui.bon = false; return majEtape(e); }
  ui.essais = (ui.essais || 0) + 1;
  if (juste(x, et)) { ui.bon = true; ui.cor = true; ui.msg = `Juste : ${fmt(et.v)} ${et.u}.`; }
  else { ui.bon = false; ui.msg = conseil(x, et) + (ui.essais >= 2 && !ui.ind && et.ind ? " Un indice peut t'aider." : ""); }
  majEtape(e);
});
app.addEventListener("click", ev => {
  const b = ev.target.closest("[data-a]"); if (!b) return;
  const e = exoCourant(), a = b.dataset.a;
  if (a === "rappel") return ouvrirTiroir(b.dataset.r);
  if (!e) return;
  const s = etat(e.n), et = e.etapes[s.i];
  if (a === "indice") { ui.ind = true; ui.aide = true; return majEtape(e); }
  if (a === "corriger") { ui.cor = true; ui.aide ||= et.t !== "txt"; ui.bon = false; ui.msg = ""; return majEtape(e); }
  if (a === "choix") { const bon = +b.dataset.i === et.bon; ui.bon = bon; ui.essais = (ui.essais || 0) + 1;
    if (bon) { ui.cor = true; ui.msg = "Juste."; } else { ui.msg = "Ce n'est pas ce modèle. Compare les puissances."; ui.aide = true; } return majEtape(e); }
  if (a === "suite") {
    s.pas[s.i] = { aide: !!ui.aide, rep: ui.bon && et.t === "num" ? ui.val : "" };
    s.i++; sauver(); ui = {};
    if (s.i >= e.etapes.length) return rendre();
    const go = () => { vExo(e); document.getElementById("courante")?.scrollIntoView({ block: "center" }); };
    return vt(go);
  }
  if (a === "refaire") { S.ex[e.n] = { i: 0, pas: [] }; sauver(); ui = {}; return rendre(); }
});
tiroir.addEventListener("click", ev => { if (ev.target.closest('[data-a="fermer"]')) fermerTiroir(); });

rendre();
})();
