// TD guidés TS3A : physico-chimie et biogestion. Sommaire, rappels de cours, exercices guidés pas à pas,
// « Refaire seul » avec d'autres valeurs, et la page des fonctions mères.
// Progression : S[matière] = { g : guidés (par exercice et graine), auto : essais seuls, f : points faibles (étapes ratées) }.
// Ouvert dans Plongée (iframe), la progression va dans le profil de l'élève (window.parent.PLONGEE_TD) ; sinon localStorage.
(() => {
"use strict";
const MAT = window.MATIERES;
MAT.physico = { titre: "Physico-chimie de l'eau", sous: "Les 40 exercices du TD 2026 de W. Balmer.", cours: window.COURS, exos: window.EXOS, coeur: window.PARCOEUR,
  source: "Sources : supports de W. Balmer (Notions fondamentales de chimie, Gestion des paramètres physico-chimiques, Gaz dissous) et TD physico-chimie de l'eau 2026. Les TD n'ont pas de corrigé officiel : corrections faites avec les formules du cours, les points hors supports sont marqués « à vérifier »." };
MAT.bio = { titre: "Biologie", coeur: window.PARCOEUR_BIO, cours: [], exos: { liste: [], construire: () => ({ etapes: [] }) },
  coeurSrc: "Sources : quiz Plongée (cours Bio Poissons, Crustacés, Reproduction et développement) et notes de cours d'élèves pour les compléments. Chaque notion renvoie à ses schémas à compléter." };
const ORDRE = ["physico", "biogestion"];
const app = document.getElementById("app"), tiroir = document.getElementById("tiroir");
const CLE = "physico-ts3a";
const hote = (() => { try { return window.parent !== window && window.parent.PLONGEE_TD || null; } catch { return null; } })();
const S = hote ? hote.lire() : JSON.parse(localStorage.getItem(CLE) || "{}");
if (S.g || S.ex) { S.physico = { g: S.g || S.ex, auto: S.auto || {} }; delete S.g; delete S.ex; delete S.auto; } // ancien format : physico seul
ORDRE.forEach(k => { S[k] ||= {}; S[k].g ||= {}; S[k].auto ||= {}; S[k].f ||= {}; if (MAT[k].coeur) S[k].pc ||= {}; }); // pc : par cœur, { id question : { ok, ko, der } }
S.sch ||= {}; S.bio ||= {}; S.bio.pc ||= {}; S.bio.f ||= {}; // schémas à compléter : { id : { n essais, der bonnes au dernier essai, best, d } }
const elaguer = () => ORDRE.forEach(k => { // on ne garde que ce qui a été commencé
  for (const [c, v] of Object.entries(S[k].g)) if (!v.i && !v.pas.length) delete S[k].g[c];
  for (const [c, v] of Object.entries(S[k].auto)) if (!v.graine && !v.hist.length) delete S[k].auto[c];
});
const sauver = () => { elaguer(); S._maj = Date.now(); hote ? hote.ecrire(S) : localStorage.setItem(CLE, JSON.stringify(S)); };
if (hote) document.documentElement.classList.add("dans-plongee");

let m = "physico"; // matière affichée
const X = () => MAT[m];
const LISTE = () => X().exos.liste;
const construire = (n, gr = 0) => X().exos.construire(n, gr);
const coursDe = id => X().cours.find(c => c.id === id);
const cle = (n, gr) => gr ? `${n}-${gr}` : String(n);
const etat = (n, gr = 0) => (S[m].g[cle(n, gr)] ||= { i: 0, pas: [] }); // i : étape en cours ; pas[k] = { aide, rep }
const auto = n => (S[m].auto[n] ||= { graine: 0, fait: true, hist: [] });
const NB = {}; ORDRE.forEach(k => MAT[k].exos.liste.forEach(({ n }) => NB[`${k}:${n}`] = MAT[k].exos.construire(n).etapes.length));
const nbEtapes = n => NB[`${m}:${n}`];
const guideFini = n => etat(n).i >= nbEtapes(n);
const guideSeul = n => guideFini(n) && etat(n).pas.every(p => !p.aide);
const dernierSeul = n => auto(n).hist.at(-1);
const reussiSeul = n => dernierSeul(n)?.ok === true;
const aRefaire = n => (guideFini(n) || auto(n).hist.length) && !reussiSeul(n);
const nouvelleGraine = () => 1 + Math.floor(Math.random() * 2e9);
const base = () => `#/${m}`;
const jour = () => new Date().toISOString().slice(0, 10);
const faibles = (k = m) => Object.values(S[k].f).sort((a, b) => b.fois - a.fois || (a.d < b.d ? 1 : -1));
function noterFaible(e, k, rep, msg) { // une étape ratée : on garde la dernière erreur et le nombre de fois
  const c = `${e.n}:${k}`, x = (S[m].f[c] ||= { n: e.n, k, fois: 0 });
  Object.assign(x, { g: e.graine, rep, msg, d: jour() }); x.fois++; sauver();
}
const oterFaible = (n, k) => { if (S[m].f[`${n}:${k}`]) { delete S[m].f[`${n}:${k}`]; sauver(); } };
let ui = {}; // état passager de l'écran affiché

// ---------- nombres saisis ----------
function lireNombre(s) {
  s = String(s).trim().replace(/\s/g, "").replace(",", ".").replace(/[·x×*]10\^?/i, "e").replace(/e\+?(−|-)/, "e-");
  if (!/^[-+]?\d*\.?\d+(e-?\d+)?$/i.test(s)) return NaN;
  return parseFloat(s);
}
function juste(x, et) {
  return [et.v, ...et.alt].some(v => et.tol === 0 ? Math.abs(x - v) < 1e-9 + Math.abs(v) * 1e-9 : Math.abs(x - v) <= Math.abs(v) * et.tol + 1e-12);
}
function conseil(x, et, e) {
  const autre = e?.etapes.find(o => o !== et && o.t === "num" && juste(x, o)); // réponse = résultat d'une autre étape
  if (autre) return `C'est le résultat de l'étape « ${autre.q} ». Il faut encore aller jusqu'à ce qui est demandé ici.`;
  const r = x / et.v;
  if (Math.abs(r + 1) < 0.02) return "Bonne valeur mais mauvais signe : vérifie le sens de la soustraction.";
  if (Math.abs(x * et.v - 1) < 0.02) return "Tu as donné l'inverse : le numérateur et le dénominateur sont permutés.";
  const p = Math.log10(Math.abs(r)); if (r > 0 && Math.abs(p - Math.round(p)) < 0.02 && Math.round(p)) return `Les chiffres sont bons mais ta réponse est ${(10 ** Math.abs(Math.round(p))).toLocaleString("fr")} fois trop ${r < 1 ? "petite" : "grande"} : il manque une conversion d'unité (mL ou L, mg ou g, m³ ou L, % ou fraction).`;
  if ([3600, 1 / 3600, 24, 1 / 24, 60, 1 / 60].some(k => Math.abs(r / k - 1) < 0.05)) return "Les chiffres sont bons mais pas l'unité de temps : heures, minutes, secondes ou jours.";
  if (Math.abs(r - 2) < 0.05 || Math.abs(r - 0.5) < 0.05) return "Tu es à un facteur 2 : vérifie les coefficients de la réaction ou un rayon pris pour un diamètre.";
  return "Ce n'est pas ça. Relis la question et l'unité demandée.";
}
const fmt = v => Number.isInteger(v) ? String(v) : String(+v.toPrecision(4)).replace(".", ",");

// ---------- navigation ----------
const vt = go => { // onglet en arrière-plan ou cadre : la transition peut rester en attente, on la saute au bout de 300 ms
  if (!document.startViewTransition || document.hidden || hote) return go();
  let fait = false; const t = document.startViewTransition(() => { fait = true; go(); });
  t.ready.catch(() => {}); t.finished.catch(() => {}); setTimeout(() => { if (!fait) t.skipTransition(); }, 300);
};
function route() {
  let [page = "", a = "", b = "", c = ""] = location.hash.replace(/^#\/?/, "").split("/");
  if (["exo", "seul", "cours"].includes(page)) [page, a, b, c] = ["physico", page, a, b]; // anciens liens
  if (page === "fonctions") return vFonctions;
  if (page === "schemas") return () => { const x = SCH.find(s => s.id === a); if (sc?.x !== x) sc = null; x ? vSchema(x) : vSchemas(); };
  if (!MAT[page]) return vAccueil;
  m = page;
  const n = +b;
  if (a === "exo" && nbEtapes(n)) return () => vExo(construire(n, +c || 0));
  if (a === "seul" && nbEtapes(n)) return () => { preparerSeul(n); vSeul(n); };
  if (a === "cours" && coursDe(b)) return () => vCours(coursDe(b));
  if (a === "faibles") return vFaibles;
  if (a === "coeur" && X().coeur) return vCoeur;
  if (a === "reciter" && X().coeur) return () => { rec = session(b); vRec(); };
  if (a === "faible" && S[m].f[`${b}:${c}`]) return () => { const x = S[m].f[`${b}:${c}`]; if (x.vu) { x.eg = 0; delete x.vu; } vFaible(x); }; // revenu : nouvelles valeurs
  return LISTE().length ? vMatiere : vCoeur; // biologie : seulement du par cœur
}
function rendre() { const vue = route(); vt(() => { vue(); scrollTo(0, 0); }); }
addEventListener("hashchange", () => { ui = {}; fermerTiroir(); rendre(); });

// ---------- accueil général ----------
function bilan(k) {
  const l = MAT[k].exos.liste, a = m; m = k;
  const r = { total: l.length, seuls: l.filter(e => reussiSeul(e.n)).length, finis: l.filter(e => guideFini(e.n)).length };
  m = a; return r;
}
function vAccueil() {
  app.innerHTML = `<main>
    <header class="tete">
      <h1 class="reveal">TD guidés TS3A</h1>
      <p class="muted enter" style="--i:1">D'abord guidé, étape par étape, avec le cours à côté. Ensuite seul, avec d'autres valeurs, jusqu'à réussir sans aide.</p>
    </header>
    <h2 class="enter" style="--i:2">Matières</h2>
    <div class="liste">${ORDRE.map((k, i) => { const b = bilan(k);
      return `<a class="ligne matiere press grow enter" style="--i:${i + 3}" href="#/${k}"><span><b>${MAT[k].titre}</b><span class="barre"><i style="width:${b.seuls / b.total * 100}%"></i></span></span><span class="etat">${b.seuls} sur ${b.total} réussis seul · ${b.finis} faits en guidé${faibles(k).length ? ` · ${faibles(k).length} points faibles` : ""}</span></a>`; }).join("")}
      <a class="ligne matiere press grow enter" style="--i:5" href="#/fonctions"><span><b>Fonctions</b><span class="muted petit">Les formules mères des deux matières : à quoi elles servent, leurs valeurs, quand les réutiliser.</span></span><span class="etat">${window.FONCTIONS.length} formules</span></a>
      <a class="ligne matiere press grow enter" style="--i:6" href="#/schemas"><span><b>Schémas à compléter</b><span class="barre"><i style="width:${SCH.filter(scReussi).length / SCH.length * 100}%"></i></span><span class="muted petit">Biologie des poissons, des crustacés, reproduction : les schémas des diaporamas, légendes cachées.</span></span><span class="etat">${SCH.filter(scReussi).length} sur ${SCH.length} sans faute</span></a>
      <a class="ligne matiere press grow enter" style="--i:7" href="#/bio"><span><b>Biologie par cœur</b><span class="muted petit">Poissons, crustacés, reproduction : fiches, cartes, QCM du quiz et compléments des notes de cours.</span></span><span class="etat">${(m = "bio", sues().length)} sur ${toutes().length} sues</span></a>
    </div>
  </main>`;
}

// ---------- accueil d'une matière ----------
function ligneExo(e, href, lib, cl, k) {
  return `<a class="ligne press grow enter ${cl}" style="--i:${Math.min(k, 12)}" href="${href}"><span class="n">${e.n}</span><span>${e.titre}${e.ref ? `<span class="ref">${e.ref}</span>` : ""}</span><span class="etat">${lib}</span></a>`;
}
function vMatiere() {
  const L = LISTE(), tot = L.length, finis = L.filter(e => guideFini(e.n)).length, seuls = L.filter(e => reussiSeul(e.n)).length;
  const enCours = L.find(e => etat(e.n).i > 0 && !guideFini(e.n));
  const refaire = L.filter(e => aRefaire(e.n));
  const suivant = L.find(e => !guideFini(e.n));
  const prim = enCours ? [`${base()}/exo/${enCours.n}`, `Reprendre l'exercice ${enCours.n} : ${enCours.titre}`]
    : refaire.length ? [`${base()}/seul/${refaire[0].n}`, `Refaire seul l'exercice ${refaire[0].n} : ${refaire[0].titre}`]
    : suivant ? [`${base()}/exo/${suivant.n}`, `Commencer l'exercice ${suivant.n} : ${suivant.titre}`] : null;
  const themes = [...new Set(L.map(e => e.theme))];
  let k = 0;
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="#/">Toutes les matières</a>
    <header class="tete">
      <h1 class="reveal">${X().titre}</h1>
      <p class="muted enter" style="--i:1">${X().sous} D'abord guidé, ensuite seul avec d'autres valeurs.</p>
      <div class="barre enter" style="--i:2" role="progressbar" aria-label="Exercices réussis seuls" aria-valuenow="${seuls}" aria-valuemax="${tot}"><i style="width:${seuls / tot * 100}%"></i></div>
      <p class="muted num enter" style="--i:2">${seuls} sur ${tot} réussis seul · ${finis} faits en guidé</p>
    </header>
    ${prim ? `<a class="btn primaire reprendre press grow enter" style="--i:3" href="${prim[0]}">${prim[1]}</a>` : ""}
    ${faibles().length ? `<a class="ligne matiere press grow enter" style="--i:3;margin-top:16px" href="${base()}/faibles"><span><b>Vos points faibles</b><span class="muted petit">Les étapes ratées, avec ta réponse, la bonne et la raison de l'erreur. À retravailler avec d'autres valeurs.</span></span><span class="etat">${faibles().length} étape${faibles().length > 1 ? "s" : ""}</span></a>` : ""}
    ${X().coeur ? `<a class="ligne matiere press grow enter" style="--i:3;margin-top:8px" href="${base()}/coeur"><span><b>Par cœur</b><span class="muted petit">Les notions à savoir sans réfléchir : fiches, cartes, QCM du quiz et petits calculs.</span></span><span class="etat">${sues().length} sur ${toutes().length} sues</span></a>` : ""}
    ${refaire.length ? `<h2 class="enter" style="--i:4">À refaire seul</h2>
      <p class="muted">Faits avec aide ou pas encore réussis seul. Chaque essai revient avec de nouvelles valeurs.</p>
      <div class="liste" style="margin-top:16px">${refaire.map(e => ligneExo(e, `${base()}/seul/${e.n}`, dernierSeul(e.n) ? "Raté au dernier essai" : "Jamais fait seul", "", k++)).join("")}</div>` : ""}
    <h2 class="enter" style="--i:5">Exercices guidés</h2>
    ${themes.map(t => `<p class="theme">${t}</p><div class="liste">${L.filter(e => e.theme === t).map(e => {
      const s = etat(e.n), nb = nbEtapes(e.n), lib = reussiSeul(e.n) ? "Réussi seul" : guideFini(e.n) ? (guideSeul(e.n) ? "Guidé sans aide" : "Guidé terminé") : s.i ? `Étape ${s.i + 1} sur ${nb}` : `${nb} étape${nb > 1 ? "s" : ""}`;
      return ligneExo(e, `${base()}/exo/${e.n}`, lib, reussiSeul(e.n) ? "seul" : guideFini(e.n) ? "fini" : "", k++);
    }).join("")}</div>`).join("")}
    <h2>Cours</h2>
    <div class="liste cours-liste">${X().cours.map((c, i) => `<a class="ligne press grow enter" style="--i:${i}" href="${base()}/cours/${c.id}"><span>${c.titre}</span><span class="etat">${lies(c.id).length} exercices</span></a>`).join("")}</div>
    <a class="btn lien press grow" style="margin-top:24px" href="#/fonctions">Toutes les fonctions mères</a>
    <p class="source">${X().source}</p>
  </main>`;
}
const lies = id => LISTE().filter(e => construire(e.n).etapes.some(s => s.r === id));

// ---------- cours ----------
function tableAbaque() {
  const A = window.EXOS.ABAQUE;
  return `<p class="note">Salinité (‰) selon la température (lignes, °C) et la densité (colonnes, kg/m³). Extrait de l'abaque de l'annexe 2 du cours.</p><div class="tableau"><table>
    <tr><th>°C</th>${A.cols.map(c => `<th>${c}</th>`).join("")}</tr>
    ${Object.entries(A.rows).map(([T, r]) => `<tr><th>${T}</th>${r.map(v => `<td>${fmt(v)}</td>`).join("")}</tr>`).join("")}</table></div>`;
}
function tableRation() {
  const R = MAT.biogestion.RATION;
  return `<div class="tableau"><table>
    <tr><th>Pmi</th><th>Granulé</th><th>Prot.</th>${R.temps.map(t => `<th>${t} °C</th>`).join("")}</tr>
    ${R.lignes.map(l => `<tr><th>${l[0]}</th><td>${l[3]}</td><td>${l[4]} %</td>${l[5].map(v => `<td>${fmt(v)}</td>`).join("")}</tr>`).join("")}</table></div>`;
}
function htmlCours(c, dansTiroir) {
  return `<h1 class="reveal">${c.titre}</h1>
    ${c.blocs.map((b, i) => `<section class="bloc enter" style="--i:${i + 1}">
      <h3>${b.titre}</h3>${b.texte}
      ${b.formules.length ? `<div class="formules">${b.formules.map(f => `<div class="formule">${f}</div>`).join("")}</div>` : ""}
      ${b.note ? `<p class="note">${b.note}</p>` : ""}
      ${m === "physico" && c.id === "sel" && i === 0 ? tableAbaque() : ""}${b.table === "ration" ? tableRation() : ""}
    </section>`).join("")}
    <p class="source">Source : ${c.src.join(" ; ")}.</p>
    ${dansTiroir ? "" : `<h2>Exercices qui l'utilisent</h2><div class="liste">${lies(c.id).map((e, i) => ligneExo(e, `${base()}/exo/${e.n}`, reussiSeul(e.n) ? "Réussi seul" : guideFini(e.n) ? "Guidé terminé" : "", "", i)).join("")}</div>`}`;
}
function vCours(c) { app.innerHTML = `<main><a class="btn lien retour press grow" href="${base()}">${X().titre}</a>${htmlCours(c, false)}</main>`; }
function ouvrirTiroir(id, mat = m) {
  const a = m; m = mat;
  tiroir.innerHTML = `<div class="backdrop" data-a="fermer"></div><aside class="panneau sheet" role="dialog" aria-modal="true" aria-label="Rappel de cours">
    <button class="btn fermer press grow" data-a="fermer">Fermer</button>${htmlCours(coursDe(id), true)}</aside>`;
  m = a;
  tiroir.querySelector(".fermer").focus();
}
function fermerTiroir() { tiroir.innerHTML = ""; }
addEventListener("keydown", e => { if (e.key === "Escape") fermerTiroir(); });

// ---------- fonctions mères ----------
function vFonctions() {
  let k = 0;
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="#/">Toutes les matières</a>
    <h1 class="reveal">Fonctions</h1>
    <p class="muted enter" style="--i:1">Les formules qui reviennent dans les exercices. Pour chacune : à quoi elle sert, ses unités et valeurs, et quand la ressortir.</p>
    <div class="aides enter" style="--i:2">${ORDRE.map(o => `<a class="btn press grow" href="#fx-${o}" data-a="ancre">${MAT[o].titre}</a>`).join("")}</div>
    ${ORDRE.map(o => `<h2 id="fx-${o}">${MAT[o].titre}</h2>
      <div class="fonctions">${window.FONCTIONS.filter(x => x.m === o).map(x => `<section class="fonction enter" style="--i:${Math.min(k++, 12)}">
        <h3>${x.nom}</h3>
        <div class="formule">${x.f}</div>
        <dl><dt>Sert à</dt><dd>${x.sert}</dd><dt>Valeurs</dt><dd>${x.val}</dd><dt>Quand</dt><dd>${x.quand}</dd></dl>
        <button class="btn lien press grow" data-a="rappel" data-r="${x.r}" data-m="${o}">Rappel : ${MAT[o].cours.find(c => c.id === x.r).titre}</button>
      </section>`).join("")}</div>`).join("")}
  </main>`;
}

// ---------- schémas à compléter ----------
const SCH = window.SCHEMAS || [];
const GROUPES = { poissons: "Biologie des poissons", crustaces: "Biologie des crustacés", repro: "Reproduction et chronomorphologie" };
const melanger = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
const scReussi = x => S.sch[x.id]?.der === x.l.length;
const ouDiapo = x => `${x.src.endsWith(".pdf") ? "page" : "diapo"} ${x.diapo}`;
let sc = null; // schéma affiché : { x, banque : mots mélangés, pl[i] : mot posé (indice banque), sel : case choisie, verif, montre, vu }
function vSchemas() {
  const fait = SCH.filter(scReussi).length, suiv = SCH.find(x => !scReussi(x));
  let k = 0;
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="#/">Toutes les matières</a>
    <header class="tete">
      <h1 class="reveal">Schémas à compléter</h1>
      <p class="muted enter" style="--i:1">Les schémas légendés des diaporamas, avec les légendes cachées. Touche une case, puis le mot qui va dedans. Vérifie, et refais jusqu'au sans-faute.</p>
      <div class="barre enter" style="--i:2" role="progressbar" aria-label="Schémas réussis sans faute" aria-valuenow="${fait}" aria-valuemax="${SCH.length}"><i style="width:${fait / SCH.length * 100}%"></i></div>
      <p class="muted num enter" style="--i:2">${fait} sur ${SCH.length} réussis sans faute</p>
    </header>
    ${suiv ? `<a class="btn primaire reprendre press grow enter" style="--i:3" href="#/schemas/${suiv.id}">${S.sch[suiv.id] ? "Refaire" : "Commencer"} : ${suiv.titre}</a>` : ""}
    ${Object.entries(GROUPES).map(([g, t]) => `<h2>${t}</h2><div class="liste">${SCH.filter(x => x.mat === g).map(x => { const s = S.sch[x.id];
      return `<a class="ligne press grow enter ${scReussi(x) ? "seul" : s ? "fini" : ""}" style="--i:${Math.min(k++, 12)}" href="#/schemas/${x.id}"><span class="n">${x.l.length}</span><span>${x.titre}</span><span class="etat">${scReussi(x) ? "Sans faute" : s ? `${s.der} sur ${x.l.length} au dernier essai` : "À faire"}</span></a>`; }).join("")}</div>`).join("")}
    <p class="source">Sources : diaporamas de Biologie des poissons (CLN), Crustacés et Dissection du crabe (E. Sniecinski), Reproduction et développement (H. Rosselle). Légendes reprises telles quelles, abréviations comprises.</p>
  </main>`;
}
function vSchema(x) {
  sc ||= { x, banque: melanger(x.l.map(l => l.t)), pl: x.l.map(() => null), sel: 0 };
  const n = x.l.length, pris = new Set(sc.pl.filter(v => v !== null)), an = sc.vu ? "" : "enter";
  const juste = i => sc.pl[i] !== null && sc.banque[sc.pl[i]] === x.l[i].t, bons = x.l.filter((l, i) => juste(i)).length;
  const suiv = SCH[SCH.indexOf(x) + 1];
  app.innerHTML = `<main class="large">
    <a class="btn lien retour press grow" href="#/schemas">Schémas à compléter</a>
    <p class="fil">${GROUPES[x.mat]} · ${ouDiapo(x)} · ${n} légendes</p>
    <h1 class="${sc.vu ? "" : "reveal"}">${x.titre}</h1>
    <div class="schema-cadre ${an}" style="--i:1"><div class="schema" style="aspect-ratio:${x.r}">
      <img src="${x.img}" alt="${x.titre}, légendes cachées">
      ${x.l.map((l, i) => { const v = sc.pl[i], corr = sc.montre && !juste(i), mot = corr ? l.t : v !== null ? sc.banque[v] : "";
        const cl = sc.verif ? (juste(i) ? "juste" : corr ? "corrige" : "faux ko") : i === sc.sel ? "choisi" : "";
        return `<button class="trou ${cl} ${mot ? "rempli" : ""}" style="left:${l.x * 100}%;top:${l.y * 100}%;width:${l.w * 100}%;height:${l.h * 100}%" data-a="sc-trou" data-i="${i}" aria-label="Case ${i + 1}${mot ? ` : ${mot}` : ", vide"}" title="${mot}">${mot || i + 1}</button>`; }).join("")}
    </div></div>
    ${sc.verif ? `<div class="bravo enter ${bons === n ? "ok" : ""}"><h2>${bons} sur ${n}</h2>
        <p class="muted">${bons === n ? "Sans faute." : sc.montre ? "Les bonnes légendes sont affichées à la place des fausses. Relis-les, puis refais le schéma." : "Les cases en rouge sont fausses."}</p>
        ${bons === n ? (suiv ? `<a class="btn primaire press grow" href="#/schemas/${suiv.id}">Schéma suivant</a>` : `<a class="btn primaire press grow" href="#/schemas">Retour aux schémas</a>`)
          : sc.montre ? `<button class="btn primaire press grow" data-a="sc-refaire">Refaire ce schéma</button>` : `<button class="btn primaire press grow" data-a="sc-montrer">Montrer les bonnes réponses</button>`}
        ${bons === n ? `<button class="btn press grow" data-a="sc-refaire">Refaire ce schéma</button>` : sc.montre ? "" : `<button class="btn press grow" data-a="sc-refaire">Refaire sans regarder</button>`}</div>`
    : `<p class="muted consigne">Case ${sc.sel + 1} choisie : touche le mot qui va dedans. Touche une case remplie pour la changer, deux fois pour la vider.</p>
       <div class="banque ${an}" style="--i:2">${sc.banque.map((t, j) => `<button class="btn press grow" data-a="sc-mot" data-j="${j}" ${pris.has(j) ? "disabled" : ""}>${t}</button>`).join("")}</div>
       <button class="btn primaire reprendre press grow" data-a="sc-verif" ${pris.size ? "" : "disabled"}>Vérifier${pris.size < n ? ` (${pris.size} sur ${n} remplies)` : ""}</button>`}
    <p class="source">Source : ${x.src}, ${ouDiapo(x)}.</p>
  </main>`;
  sc.vu = true;
}
function majSchema(anime) { const y = scrollY; anime ? vt(() => { vSchema(sc.x); scrollTo(0, y); }) : (vSchema(sc.x), scrollTo(0, y)); }

// ---------- points faibles ----------
function vFaibles() {
  const L = faibles();
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="${base()}">${X().titre}</a>
    <h1 class="reveal">Vos points faibles</h1>
    <p class="muted enter" style="--i:1">Les étapes ratées ou corrigées sans les avoir trouvées. Lis ton erreur et sa raison, relis la correction, puis refais l'étape avec d'autres valeurs : réussie sans aide, elle quitte la liste.</p>
    ${L.length ? `<a class="btn primaire reprendre press grow enter" style="--i:2" href="${base()}/faible/${L[0].n}/${L[0].k}">Retravailler la plus ratée</a>` : `<p class="enter" style="--i:2">Aucun point faible pour l'instant.</p>`}
    <div class="etapes">${L.map((x, i) => {
      const e = construire(x.n, x.g), et = e?.etapes[x.k]; if (!et) return "";
      const attendu = et.t === "num" ? `${fmt(et.v)} ${et.u}` : et.t === "choix" ? et.opts[et.bon] : "";
      return `<section class="etape faible enter" style="--i:${Math.min(i + 3, 12)}">
        <p class="rang">Exercice ${x.n} · ${e.titre} · étape ${x.k + 1} · ratée ${x.fois} fois · ${x.d.split("-").reverse().join("/")}</p>
        <p class="q"><b>${et.q}</b></p>
        <dl><dt>Ta réponse</dt><dd>${x.rep ? `${x.rep} ${et.t === "num" ? et.u : ""}` : "aucune, correction affichée"}</dd>
          ${attendu ? `<dt>Attendu</dt><dd class="num">${attendu}</dd>` : ""}
          <dt>Pourquoi</dt><dd>${x.msg}</dd></dl>
        <details><summary class="btn lien press">Voir la correction</summary><div class="correction">${et.cor}</div></details>
        <div class="aides"><a class="btn press grow" href="${base()}/faible/${x.n}/${x.k}">Refaire cette étape avec d'autres valeurs</a>
          <button class="btn press grow" data-a="rappel" data-r="${et.r}">Rappel : ${coursDe(et.r).titre}</button></div>
      </section>`; }).join("")}</div>
  </main>`;
}
let fx = null; // point faible retravaillé
function vFaible(x) {
  if (!x.eg) { x.eg = nouvelleGraine(); sauver(); }
  const e = construire(x.n, x.eg), et = e.etapes[x.k]; courant = e; fx = x;
  if (!et) { oterFaible(x.n, x.k); return vFaibles(); }
  ui.prec ??= x.msg; // l'erreur d'avant, gardée pendant les essais
  const avant = e.etapes.slice(0, x.k), c = coursDe(et.r), suiv = faibles().find(y => y !== x);
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="${base()}/faibles">Vos points faibles</a>
    <p class="fil">Exercice ${e.n}${e.ref ? ` · ${e.ref}` : ""} · étape ${x.k + 1} sur ${e.etapes.length} · avec d'autres valeurs</p>
    <h1 class="reveal">${e.titre}</h1>
    <div class="enonce enter" style="--i:1">${e.enonce}</div>
    <div class="etapes">
      ${avant.length ? `<details class="etape passee"><summary class="btn lien press">Les ${avant.length} étapes d'avant, corrigées</summary>${avant.map(a => `<p class="q">${a.q}</p><div class="correction">${a.cor}</div>`).join("")}</details>` : ""}
      <div class="etape enter" style="--i:2" id="courante">
        <p class="rang">Ratée la dernière fois : ${ui.prec}</p>
        <p class="q"><b>${et.q}</b></p>
        ${ui.cor ? "" : et.t === "num" ? `<form class="saisie" data-f="faible"><label class="champ" for="rep"><input id="rep" inputmode="decimal" autocomplete="off" placeholder="Ta réponse" value="${ui.val || ""}" aria-label="${et.q}"><span class="u">${et.u}</span></label>
          <button class="btn primaire press grow">Vérifier</button></form>`
        : et.t === "choix" ? `<div class="choix">${et.opts.map((o, i) => `<button class="btn press grow" data-a="fchoix" data-i="${i}">${o}</button>`).join("")}</div>`
        : `<p class="indice">Réponds sur ta feuille, puis compare.</p>`}
        ${ui.msg ? `<p class="retour-msg ${ui.bon ? "ok" : "mauvais ko"}" role="status">${ui.msg}</p>` : ""}
        ${ui.ind && et.ind ? `<p class="indice enter">Indice : ${et.ind}</p>` : ""}
        ${ui.cor ? `<div class="correction enter ${ui.bon ? "ok" : ""}">${et.cor}</div>` : `<div class="aides">
          ${et.ind && !ui.ind ? `<button class="btn press grow" data-a="findice">Un indice</button>` : ""}
          <button class="btn press grow" data-a="rappel" data-r="${et.r}">Rappel : ${c.titre}</button>
          <button class="btn lien press grow" data-a="fcorriger">${et.t === "txt" ? "Voir la réponse" : "Voir la correction"}</button></div>`}
      </div>
    </div>
    ${ui.cor ? `<div class="bravo enter ${ui.bon && !ui.aide ? "ok" : ""}">
      <h2>${ui.bon && !ui.aide ? "Point faible levé" : "Encore à travailler"}</h2>
      <p class="muted">${ui.bon && !ui.aide ? "Trouvé seul avec de nouvelles valeurs : l'étape quitte la liste." : "L'étape reste dans tes points faibles. Relis la correction, puis retente avec d'autres valeurs."}</p>
      ${ui.bon && !ui.aide ? (suiv ? `<a class="btn primaire press grow" href="${base()}/faible/${suiv.n}/${suiv.k}">Point faible suivant</a>` : `<a class="btn primaire press grow" href="${base()}">Plus de point faible : retour au sommaire</a>`)
        : `<button class="btn primaire press grow" data-a="fautre">Retenter avec d'autres valeurs</button>`}
      <a class="btn press grow" href="${base()}/exo/${e.n}">Revoir tout l'exercice guidé</a>
    </div>` : ""}
  </main>`;
  app.querySelector("#rep")?.focus({ preventScroll: true });
}
function finFaible(bon, msg) {
  ui.cor = true; ui.bon = bon; ui.msg = msg;
  if (bon && !ui.aide) delete S[m].f[`${fx.n}:${fx.k}`]; else fx.vu = true;
  sauver(); const y = scrollY; vFaible(fx); scrollTo(0, y);
}

// ---------- par cœur ----------
const toutes = () => X().coeur.flatMap(n => n.q.map(q => ({ ...q, notion: n })));
const sues = () => toutes().filter(q => S[m].pc[q.id]?.der);
let rec = null; // séance de récitation : { liste, i, rep, bons }
function session(id) { // jamais vues d'abord, puis ratées, puis les autres ; 10 questions (toute la notion si on en choisit une)
  const pool = toutes().filter(q => !id || q.notion.id === id), rang = q => { const x = S[m].pc[q.id]; return !x ? 0 : !x.der ? 1 : 2 + x.ok; };
  const liste = pool.map(q => [rang(q), Math.random(), q]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, id ? 15 : 10)
    .map(([, , q]) => q.t === "num" ? { ...q, ...q.gen() } : q).sort(() => Math.random() - 0.5);
  return { id, liste, i: 0, rep: null, bons: 0, rates: [] };
}
function noterPc(q, ok) {
  const x = (S[m].pc[q.id] ||= { ok: 0, ko: 0 }); x[ok ? "ok" : "ko"]++; x.der = ok; x.d = jour();
  rec.rep = { ok }; if (ok) rec.bons++; else rec.rates.push(q); sauver(); const y = scrollY; vRec(); scrollTo(0, y);
}
const ficheHtml = h => h.replaceAll("<table>", '<div class="tableau fiche"><table>').replaceAll("</table>", "</table></div>");
function vCoeur() {
  const N = X().coeur, tot = toutes().length, su = sues().length;
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="${LISTE().length ? base() : "#/"}">${LISTE().length ? X().titre : "Toutes les matières"}</a>
    <header class="tete">
      <h1 class="reveal">${LISTE().length ? "Par cœur" : `${X().titre} par cœur`}</h1>
      <p class="muted enter" style="--i:1">Les notions à savoir sans réfléchir. Apprends la fiche, puis récite : cartes, QCM du quiz Plongée${LISTE().length ? " et petits calculs avec des valeurs à chaque fois nouvelles" : ", exercices et compléments des notes de cours"}.</p>
      <div class="barre enter" style="--i:2" role="progressbar" aria-label="Questions sues" aria-valuenow="${su}" aria-valuemax="${tot}"><i style="width:${su / tot * 100}%"></i></div>
      <p class="muted num enter" style="--i:2">${su} sur ${tot} questions sues au dernier essai</p>
    </header>
    <a class="btn primaire reprendre press grow enter" style="--i:3" href="${base()}/reciter">Réciter 10 questions, les moins sues d'abord</a>
    ${N.map((n, i) => { const qs = n.q.length, ok = n.q.filter(q => S[m].pc[q.id]?.der).length;
      return `<section class="bloc enter" style="--i:${Math.min(i + 4, 12)}">
        <h3>${n.titre}</h3>
        <p class="muted petit">${ok} sur ${qs} sues · ${n.src}</p>
        <details><summary class="btn lien press">Apprendre la fiche</summary><div class="fiche">${ficheHtml(n.fiche)}</div></details>
        <div class="aides"><a class="btn press grow" href="${base()}/reciter/${n.id}">Réciter cette notion</a>
          ${n.r ? `<button class="btn press grow" data-a="rappel" data-r="${n.r}">Rappel : ${coursDe(n.r).titre}</button>` : ""}
          ${SCH.filter(x => x.mat === n.mat).length ? `<a class="btn press grow" href="#/schemas">Schémas (${SCH.filter(x => x.mat === n.mat).length})</a>` : ""}
          ${(n.td || []).map(t => `<a class="btn lien press grow" href="${base()}/exo/${t}">TD ${t}</a>`).join("")}</div>
      </section>`; }).join("")}
    <p class="source">${X().coeurSrc || `Sources : W. Balmer, « Gestion des paramètres physico-chimiques de l'eau en aquaculture » (pages du PDF) et « Cours Gaz Dissous 2026-2027 » (numéros de diapo). QCM repris du quiz de Plongée.`}</p>
  </main>`;
}
function vRec() {
  const R = rec, n = R.liste.length;
  if (!n) { app.innerHTML = `<main><a class="btn lien retour press grow" href="${base()}/coeur">Par cœur</a><p>Aucune question.</p></main>`; return; }
  if (R.i >= n) {
    app.innerHTML = `<main><a class="btn lien retour press grow" href="${base()}/coeur">Par cœur</a>
      <div class="bravo enter ${R.bons === n ? "ok" : ""}"><h2>${R.bons} sur ${n}</h2>
        <p class="muted">${R.rates.length ? "À revoir : elles reviendront en premier à la prochaine récitation." : "Tout est su. Les questions reviendront moins souvent."}</p>
        ${R.rates.length ? `<ul class="rates">${[...new Map(R.rates.map(q => [q.notion.id, q.notion])).values()].map(x => `<li>${x.titre}</li>`).join("")}</ul>` : ""}
        <a class="btn primaire press grow" href="${base()}/reciter${R.id ? "/" + R.id : ""}" data-a="pc-encore">Réciter encore</a>
        <a class="btn press grow" href="${base()}/coeur">Revoir les fiches</a></div></main>`;
    return;
  }
  const q = R.liste[R.i], rep = R.rep;
  let corps = "";
  if (q.t === "carte") corps = !R.vu ? `<div class="saisie"><button class="btn primaire press grow" style="flex:1" data-a="pc-voir">Voir la réponse</button></div>`
    : `<div class="correction enter">${q.r}</div>${rep ? "" : `<div class="saisie"><button class="btn primaire press grow" style="flex:1" data-a="pc-su">Je savais</button><button class="btn press grow" style="flex:1" data-a="pc-pas">À revoir</button></div>`}`;
  if (q.t === "qcm") corps = `<div class="choix">${q.opts.map((o, j) => `<button class="btn press grow ${rep && j === q.bon ? "option choisie" : ""}" data-a="pc-qcm" data-i="${j}" ${rep ? "disabled" : ""}>${o}</button>`).join("")}</div>
    ${rep ? `<div class="correction enter">${q.expl.replaceAll("\n", "<br>")}</div>` : ""}`;
  if (q.t === "num") corps = rep ? `<div class="correction enter">${q.cor}</div>` : `<form class="saisie" data-f="pc"><label class="champ" for="rep"><input id="rep" inputmode="decimal" autocomplete="off" placeholder="Ta réponse" aria-label="${q.q}"><span class="u">${q.u}</span></label><button class="btn primaire press grow">Vérifier</button></form>`;
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="${base()}/coeur">Par cœur</a>
    <p class="fil">Question ${R.i + 1} sur ${n} · ${q.notion.titre}${q.de ? ` · ${q.de}` : ""}</p>
    <div class="barre"><i style="width:${R.i / n * 100}%"></i></div>
    <div class="etapes"><div class="etape enter" style="--i:1" id="courante">
      <p class="q"><b>${q.q}</b></p>
      ${corps}
      ${rep ? `<p class="retour-msg ${rep.ok ? "ok" : "mauvais ko"}" role="status">${rep.ok ? "Su." : rep.msg || "À revoir : relis la réponse."}</p>
        <div class="saisie"><button class="btn primaire press grow" style="flex:1" data-a="pc-suite">${R.i + 1 < n ? "Question suivante" : "Voir le bilan"}</button></div>` : ""}
      ${rep && !rep.ok ? `<p class="note">Source : ${q.notion.src}.</p>` : ""}
    </div></div>
  </main>`;
  app.querySelector("#rep, [data-a=pc-suite], [data-a=pc-voir]")?.focus({ preventScroll: true });
}

// ---------- exercice guidé ----------
let courant = null; // exercice affiché (construit avec sa graine)
function vExo(e) {
  courant = e;
  const s = etat(e.n, e.graine), n = e.etapes.length;
  const passees = e.etapes.slice(0, s.i).map((et, k) => `<div class="etape passee">
      <p class="rang">Étape ${k + 1} sur ${n}${s.pas[k]?.aide ? "" : ` · <span class="badge-seul">trouvé seul</span>`}</p>
      <p class="q">${et.q}</p>${et.t === "num" && s.pas[k]?.rep ? `<p class="num">Ta réponse : ${s.pas[k].rep} ${et.u}</p>` : ""}
      <div class="correction">${et.cor}</div></div>`).join("");
  const suivant = LISTE().find(x => x.n > e.n);
  const fini = s.i >= n, sansAide = fini && s.pas.every(p => !p.aide);
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="${base()}">${X().titre}</a>
    <p class="fil">Exercice ${e.n}${e.ref ? ` · ${e.ref}` : ""} · ${e.theme} · ${e.graine ? "guidé avec les valeurs de ton essai seul" : "guidé"}</p>
    <h1 class="reveal">${e.titre}</h1>
    <div class="enonce enter" style="--i:1">${e.enonce}${e.note ? `<p class="note">${e.note}</p>` : ""}</div>
    <div class="etapes">${passees}${fini ? "" : etapeCourante(e, s.i)}</div>
    ${fini ? `<div class="bravo enter ok">
      <h2>Exercice terminé</h2>
      <p class="muted">${sansAide ? "Toutes les étapes trouvées sans aide." : `${s.pas.filter(p => !p.aide).length} étape(s) sur ${n} trouvées sans aide.`}</p>
      <div class="retenir"><h3>À retenir</h3><p>${e.retenir}</p></div>
      <p class="muted">Pour l'avoir compris, refais-le seul avec d'autres valeurs : les étapes ne sont plus affichées.</p>
      <a class="btn primaire press grow" href="${base()}/seul/${e.n}" data-a="nouveau-seul">Refaire seul avec d'autres valeurs</a>
      ${suivant ? `<a class="btn press grow" href="${base()}/exo/${suivant.n}">Exercice ${suivant.n} : ${suivant.titre}</a>` : `<a class="btn press grow" href="${base()}">Retour au sommaire</a>`}
      <button class="btn lien press grow" data-a="refaire">Refaire ce guidage</button>
    </div>` : ""}
  </main>`;
  app.querySelector("#rep")?.focus({ preventScroll: true });
}
function etapeCourante(e, k) {
  const et = e.etapes[k], c = coursDe(et.r), corrige = ui.cor;
  let corps = "";
  if (et.t === "num" && !corrige) corps = `<form class="saisie" data-f="guide">
      <label class="champ" for="rep"><input id="rep" inputmode="decimal" autocomplete="off" placeholder="Ta réponse" value="${ui.val || ""}" aria-label="${et.q}"><span class="u">${et.u}</span></label>
      <button class="btn primaire press grow">Vérifier</button></form>`;
  if (et.t === "choix" && !corrige) corps = `<div class="choix">${et.opts.map((o, i) => `<button class="btn press grow" data-a="choix" data-i="${i}">${o}</button>`).join("")}</div>`;
  if (et.t === "txt" && !corrige) corps = `<p class="indice">Réponds sur ta feuille, puis compare.</p>`;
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
function majEtape() {
  const e = courant, div = document.getElementById("courante"), tmp = document.createElement("div");
  tmp.innerHTML = etapeCourante(e, etat(e.n, e.graine).i);
  div.replaceWith(tmp.firstElementChild);
  const r = document.getElementById("rep"); if (r) { r.focus(); r.select(); }
}

// ---------- refaire seul ----------
// nouvelles valeurs seulement en arrivant sur l'écran, si le dernier essai est clos
function preparerSeul(n) { const a = auto(n); if (a.fait || !a.graine) { a.graine = nouvelleGraine(); a.fait = false; sauver(); } }
function vSeul(n) {
  const a = auto(n);
  const e = construire(n, a.graine); courant = e;
  const qs = e.etapes.map((et, i) => [et, i]).filter(([et]) => et.fin);
  const ok = ui.res && qs.every(([et, i]) => et.t === "txt" || ui.res[i]);
  const montre = ui.montre || ok;
  const suiv = LISTE().find(x => x.n > n && aRefaire(x.n)) || LISTE().find(x => x.n > n);
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="${base()}">${X().titre}</a>
    <p class="fil">Exercice ${n}${e.ref ? ` · ${e.ref}` : ""} · ${e.theme} · seul, avec de nouvelles valeurs</p>
    <h1 class="reveal">${e.titre}</h1>
    <div class="enonce enter" style="--i:1">${e.enonce}</div>
    <p class="note">Ici, pas d'étapes : à toi de trouver la démarche. Le cours reste ouvert si besoin.</p>
    <form class="etapes" data-f="seul">${qs.map(([et, i], k) => {
      const r = ui.res?.[i];
      const etatQ = r === true ? "juste" : r === false ? "faux ko" : "";
      let champ = "";
      if (et.t === "num") champ = `<label class="champ ${etatQ}" for="q${i}"><input id="q${i}" data-i="${i}" inputmode="decimal" autocomplete="off" placeholder="Ta réponse" value="${ui.vals?.[i] ?? ""}" aria-label="${et.q}" ${montre ? "disabled" : ""}><span class="u">${et.u}</span></label>`;
      if (et.t === "choix") champ = `<div class="choix">${et.opts.map((o, j) => `<label class="btn option ${ui.vals?.[i] == j ? "choisie" : ""}"><input type="radio" name="q${i}" data-i="${i}" value="${j}" ${ui.vals?.[i] == j ? "checked" : ""} ${montre ? "disabled" : ""}>${o}</label>`).join("")}</div>`;
      if (et.t === "txt") champ = `<p class="indice">Réponds sur ta feuille ; la réponse s'affiche avec la correction.</p>`;
      return `<div class="etape enter" style="--i:${k + 2}">
        <p class="q"><b>${et.q}</b></p>${champ}
        ${r === true ? `<p class="retour-msg">Juste.</p>` : r === false && !montre ? `<p class="retour-msg mauvais">${ui.conseils?.[i] || "Pas encore."}</p>` : ""}
        ${montre ? `<div class="correction enter">${et.cor}</div>` : ""}
      </div>`;
    }).join("")}
    ${montre ? "" : `<div class="saisie"><button class="btn primaire press grow" style="flex:1">Vérifier mes réponses</button></div>
      <div class="aides">
        ${ui.res ? `<a class="btn press grow" href="${base()}/exo/${n}/${a.graine}" data-a="abandon">Revoir la démarche guidée avec ces valeurs</a>` : ""}
        ${[...new Set(e.etapes.map(et => et.r))].map(r => `<button type="button" class="btn press grow" data-a="rappel" data-r="${r}">Rappel : ${coursDe(r).titre}</button>`).join("")}
        <button type="button" class="btn lien press grow" data-a="montrer">Voir les réponses</button>
      </div>`}
    </form>
    ${montre ? `<div class="bravo enter ${ok ? "ok" : ""}">
      <h2>${ok ? "Réussi seul" : "Réponses affichées"}</h2>
      <p class="muted">${ok ? "Toutes les réponses sont justes, sans aide." : "L'exercice reste dans « À refaire seul ». Relis la démarche guidée puis retente avec d'autres valeurs."}</p>
      <div class="retenir"><h3>À retenir</h3><p>${e.retenir}</p></div>
      ${ok && suiv ? `<a class="btn primaire press grow" href="${base()}/${aRefaire(suiv.n) ? "seul" : "exo"}/${suiv.n}">Exercice ${suiv.n} : ${suiv.titre}</a>` : ""}
      ${ok ? "" : `<a class="btn primaire press grow" href="${base()}/exo/${n}/${a.graine}">Voir la démarche guidée avec ces valeurs</a>`}
      <button class="btn press grow" data-a="autres">Recommencer avec d'autres valeurs</button>
    </div>` : ""}
  </main>`;
}
function noterSeul(n, ok) {
  const a = auto(n); if (a.fait) return;
  a.hist.push({ d: new Date().toISOString().slice(0, 10), ok }); a.fait = true; sauver();
}

// ---------- actions ----------
app.addEventListener("submit", ev => {
  ev.preventDefault();
  if (ev.target.dataset.f === "pc") { const q = rec.liste[rec.i], brut = document.getElementById("rep").value, x = lireNombre(brut);
    if (isNaN(x)) return; const ok = juste(x, { v: q.v, alt: [], tol: 0.02 }); noterPc(q, ok); if (!ok) { rec.rep.msg = `${brut} : ${conseil(x, { v: q.v })}`; vRec(); } return; }
  const e = courant; if (!e) return;
  if (ev.target.dataset.f === "seul") return verifierSeul(e, ev.target);
  if (ev.target.dataset.f === "faible") { const et = e.etapes[fx.k], brut = document.getElementById("rep").value, x = lireNombre(brut); ui.val = brut;
    if (isNaN(x)) { ui.msg = "Écris un nombre (virgule ou point, 1,2e-3 accepté)."; ui.bon = false; return vFaible(fx); }
    if (juste(x, et)) return finFaible(true, `Juste : ${fmt(et.v)} ${et.u}.`);
    ui.bon = false; ui.aide = true; ui.msg = conseil(x, et, e); Object.assign(fx, { rep: brut, msg: ui.msg, d: jour() }); if (!ui.note) { fx.fois++; ui.note = true; } sauver();
    const y = scrollY; vFaible(fx); scrollTo(0, y); return; }
  const et = e.etapes[etat(e.n, e.graine).i], brut = document.getElementById("rep").value, x = lireNombre(brut);
  ui.val = brut;
  if (isNaN(x)) { ui.msg = "Écris un nombre (virgule ou point, 1,2e-3 accepté)."; ui.bon = false; return majEtape(); }
  ui.essais = (ui.essais || 0) + 1;
  if (juste(x, et)) { ui.bon = true; ui.cor = true; ui.msg = `Juste : ${fmt(et.v)} ${et.u}.`; if (!ui.aide) oterFaible(e.n, etat(e.n, e.graine).i); }
  else { ui.bon = false; ui.msg = conseil(x, et, e); if (!ui.note) { noterFaible(e, etat(e.n, e.graine).i, brut, ui.msg); ui.note = true; }
    ui.msg += ui.essais >= 2 && !ui.ind && et.ind ? " Un indice peut t'aider." : ""; }
  majEtape();
});
function verifierSeul(e, form) {
  ui.vals = {}; ui.res = {}; ui.conseils = {};
  form.querySelectorAll("input[data-i]").forEach(inp => { if (inp.type !== "radio" || inp.checked) ui.vals[inp.dataset.i] = inp.value; });
  e.etapes.forEach((et, i) => {
    if (!et.fin || et.t === "txt") return;
    const v = ui.vals[i];
    if (et.t === "choix") { ui.res[i] = v !== undefined && +v === et.bon; return; }
    const x = lireNombre(v ?? "");
    ui.res[i] = !isNaN(x) && juste(x, et);
    if (!ui.res[i]) ui.conseils[i] = isNaN(x) ? "Écris un nombre." : conseil(x, et, e);
  });
  e.etapes.forEach((et, i) => { if (!et.fin || et.t === "txt") return; // points faibles : on note les ratées, on lève les réussies
    if (ui.res[i]) oterFaible(e.n, i);
    else noterFaible(e, i, et.t === "choix" ? et.opts[ui.vals[i]] ?? "" : ui.vals[i] ?? "", et.t === "choix" ? "Mauvais choix : compare les valeurs calculées." : ui.conseils[i]);
  });
  if (e.etapes.every((et, i) => !et.fin || et.t === "txt" || ui.res[i])) noterSeul(e.n, true);
  const y = scrollY; vSeul(e.n); scrollTo(0, y);
}
app.addEventListener("click", ev => {
  const b = ev.target.closest("[data-a]"); if (!b) return;
  const a = b.dataset.a, e = courant;
  if (a === "rappel") return ouvrirTiroir(b.dataset.r, b.dataset.m || m);
  if (a.startsWith("pc-") && rec) { const q = rec.liste[rec.i];
    if (a === "pc-voir") { rec.vu = true; return vRec(); }
    if (a === "pc-su" || a === "pc-pas") return noterPc(q, a === "pc-su");
    if (a === "pc-qcm") return noterPc(q, +b.dataset.i === q.bon);
    if (a === "pc-suite") { rec.i++; rec.rep = null; rec.vu = false; return vt(() => { vRec(); scrollTo(0, 0); }); }
    if (a === "pc-encore") { ev.preventDefault(); rec = session(rec.id); return vt(() => { vRec(); scrollTo(0, 0); }); }
    return; }
  if (a.startsWith("sc-") && sc) { const x = sc.x;
    if (a === "sc-trou") { if (sc.verif) return; const i = +b.dataset.i; if (sc.sel === i) sc.pl[i] = null; sc.sel = i; return majSchema(); }
    if (a === "sc-mot") { sc.pl[sc.sel] = +b.dataset.j; const vide = sc.pl.map((p, i) => i).filter(i => sc.pl[i] === null);
      sc.sel = vide.find(i => i > sc.sel) ?? vide[0] ?? sc.sel; return majSchema(); }
    if (a === "sc-verif") { sc.verif = true; const bons = x.l.filter((l, i) => sc.pl[i] !== null && sc.banque[sc.pl[i]] === l.t).length;
      const s = (S.sch[x.id] ||= { n: 0, best: 0 }); s.n++; s.der = bons; s.best = Math.max(s.best, bons); s.d = jour(); sauver(); return majSchema(true); }
    if (a === "sc-montrer") { sc.montre = true; return majSchema(true); }
    if (a === "sc-refaire") { sc = null; return vt(() => { vSchema(x); scrollTo(0, 0); }); }
    return; }
  if (a === "ancre") { ev.preventDefault(); return document.querySelector(b.getAttribute("href"))?.scrollIntoView({ behavior: "smooth" }); }
  if (!e) return;
  if (a === "fchoix") { const et = e.etapes[fx.k], bon = +b.dataset.i === et.bon;
    if (!bon) { Object.assign(fx, { rep: et.opts[+b.dataset.i], msg: "Mauvais choix : compare les valeurs calculées.", d: jour() }); fx.fois++; ui.aide = true; }
    return finFaible(bon, bon ? "Juste." : fx.msg); }
  if (a === "findice") { ui.ind = true; ui.aide = true; return vFaible(fx); }
  if (a === "fcorriger") { ui.aide = true; return finFaible(false, ""); }
  if (a === "fautre") { fx.eg = nouvelleGraine(); sauver(); ui = {}; return vt(() => { vFaible(fx); scrollTo(0, 0); }); }
  if (a === "montrer") { e.etapes.forEach((et, i) => { if (et.fin && et.t !== "txt" && !ui.res) noterFaible(e, i, "", "Réponses affichées sans essai."); });
    noterSeul(e.n, false); ui.montre = true; return vSeul(e.n); }
  if (a === "abandon") return noterSeul(e.n, false);
  if (a === "autres") { auto(e.n).fait = true; ui = {}; return rendre(); } // rendre → route → preparerSeul
  if (a === "nouveau-seul") { const au = auto(e.n); au.fait = true; sauver(); return; }
  const s = etat(e.n, e.graine), et = e.etapes[s.i];
  if (a === "indice") { ui.ind = true; ui.aide = true; return majEtape(); }
  if (a === "corriger") { if (et.t !== "txt" && !ui.note) noterFaible(e, s.i, ui.val || "", "Correction affichée sans avoir trouvé.");
    ui.cor = true; ui.aide ||= et.t !== "txt"; ui.bon = false; ui.msg = ""; return majEtape(); }
  if (a === "choix") { const bon = +b.dataset.i === et.bon; ui.bon = bon;
    if (bon) { ui.cor = true; ui.msg = "Juste."; if (!ui.aide) oterFaible(e.n, s.i); }
    else { ui.msg = "Ce n'est pas ce choix. Compare les valeurs calculées."; ui.aide = true; if (!ui.note) { noterFaible(e, s.i, et.opts[+b.dataset.i], ui.msg); ui.note = true; } } return majEtape(); }
  if (a === "suite") {
    s.pas[s.i] = { aide: !!ui.aide, rep: ui.bon && et.t === "num" ? ui.val : "" };
    s.i++; sauver(); ui = {};
    if (s.i >= e.etapes.length) return rendre();
    return vt(() => { vExo(e); document.getElementById("courante")?.scrollIntoView({ block: "center" }); });
  }
  if (a === "refaire") { S[m].g[cle(e.n, e.graine)] = { i: 0, pas: [] }; sauver(); ui = {}; return rendre(); }
});
app.addEventListener("change", ev => { // choix radio : surligner l'option cochée
  if (ev.target.type !== "radio") return;
  ev.target.closest(".choix").querySelectorAll(".option").forEach(l => l.classList.toggle("choisie", l.contains(ev.target)));
});
tiroir.addEventListener("click", ev => { if (ev.target.closest('[data-a="fermer"]')) fermerTiroir(); });

rendre();
})();
