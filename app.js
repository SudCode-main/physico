// TD de physico-chimie : sommaire, rappels de cours, exercices guidés pas à pas, et « Refaire seul » avec d'autres valeurs.
// Progression dans localStorage : g = exercices guidés (par exercice et graine), auto = essais seuls.
(() => {
"use strict";
const COURS = window.COURS, { liste: LISTE, construire, ABAQUE } = window.EXOS;
const app = document.getElementById("app"), tiroir = document.getElementById("tiroir");
const CLE = "physico-ts3a";
const S = JSON.parse(localStorage.getItem(CLE) || "{}");
S.g ||= S.ex || {}; delete S.ex; S.auto ||= {};
const sauver = () => localStorage.setItem(CLE, JSON.stringify(S));
const coursDe = id => COURS.find(c => c.id === id);
const cle = (n, gr) => gr ? `${n}-${gr}` : String(n);
const etat = (n, gr = 0) => (S.g[cle(n, gr)] ||= { i: 0, pas: [] }); // i : étape en cours ; pas[k] = { aide, rep }
const auto = n => (S.auto[n] ||= { graine: 0, fait: true, hist: [] });
const nbEtapes = {}; LISTE.forEach(({ n }) => nbEtapes[n] = construire(n).etapes.length);
const guideFini = n => etat(n).i >= nbEtapes[n];
const guideSeul = n => guideFini(n) && etat(n).pas.every(p => !p.aide);
const dernierSeul = n => auto(n).hist.at(-1);
const reussiSeul = n => dernierSeul(n)?.ok === true;
const aRefaire = n => (guideFini(n) || auto(n).hist.length) && !reussiSeul(n);
const nouvelleGraine = () => 1 + Math.floor(Math.random() * 2e9);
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
function conseil(x, et) {
  const r = x / et.v;
  if ([1000, 0.001, 100, 0.01, 1e6, 1e-6].some(k => Math.abs(r / k - 1) < 0.05)) return "Le chiffre est bon mais pas l'ordre de grandeur : vérifie les unités (mL ou L, mg ou g, m³ ou L).";
  if (Math.abs(r - 2) < 0.05 || Math.abs(r - 0.5) < 0.05) return "Tu es à un facteur 2 : vérifie les coefficients de la réaction ou un rayon pris pour un diamètre.";
  return "Ce n'est pas ça. Relis la question et l'unité demandée.";
}
const fmt = v => Number.isInteger(v) ? String(v) : String(+v.toPrecision(4)).replace(".", ",");

// ---------- navigation ----------
const vt = go => { if (!document.startViewTransition || document.hidden) return go(); document.startViewTransition(go).ready.catch(() => {}); };
function route() {
  const [, page = "", a = "", b = ""] = location.hash.match(/^#\/?(\w*)\/?(\d*|[\w-]*)\/?(\d*)$/) || [];
  const n = +a;
  if (page === "exo" && nbEtapes[n]) return () => vExo(construire(n, +b || 0));
  if (page === "seul" && nbEtapes[n]) return () => { preparerSeul(n); vSeul(n); };
  if (page === "cours" && coursDe(a)) return () => vCours(coursDe(a));
  return vAccueil;
}
function rendre() { const vue = route(); vt(() => { vue(); scrollTo(0, 0); }); }
addEventListener("hashchange", () => { ui = {}; fermerTiroir(); rendre(); });

// ---------- accueil ----------
function ligneExo(n, titre, href, lib, cl, k) {
  return `<a class="ligne press grow enter ${cl}" style="--i:${Math.min(k, 12)}" href="${href}"><span class="n">${n}</span><span>${titre}</span><span class="etat">${lib}</span></a>`;
}
function vAccueil() {
  const finis = LISTE.filter(e => guideFini(e.n)).length, seuls = LISTE.filter(e => reussiSeul(e.n)).length;
  const enCours = LISTE.find(e => etat(e.n).i > 0 && !guideFini(e.n));
  const refaire = LISTE.filter(e => aRefaire(e.n));
  const suivant = LISTE.find(e => !guideFini(e.n));
  const prim = enCours ? [`#/exo/${enCours.n}`, `Reprendre l'exercice ${enCours.n} : ${enCours.titre}`]
    : refaire.length ? [`#/seul/${refaire[0].n}`, `Refaire seul l'exercice ${refaire[0].n} : ${refaire[0].titre}`]
    : suivant ? [`#/exo/${suivant.n}`, `Commencer l'exercice ${suivant.n} : ${suivant.titre}`] : null;
  const themes = [...new Set(LISTE.map(e => e.theme))];
  let k = 0;
  app.innerHTML = `<main>
    <header class="tete">
      <h1 class="reveal">Physico-chimie de l'eau</h1>
      <p class="muted enter" style="--i:1">Les 40 exercices du TD 2026. D'abord guidé, étape par étape, avec le cours à côté. Ensuite seul, avec d'autres valeurs, jusqu'à les réussir sans aide.</p>
      <div class="barre enter" style="--i:2" role="progressbar" aria-label="Exercices réussis seuls" aria-valuenow="${seuls}" aria-valuemax="40"><i style="width:${seuls / 40 * 100}%"></i></div>
      <p class="muted num enter" style="--i:2">${seuls} sur 40 réussis seul · ${finis} faits en guidé</p>
    </header>
    ${prim ? `<a class="btn primaire reprendre press grow enter" style="--i:3" href="${prim[0]}">${prim[1]}</a>` : ""}
    ${refaire.length ? `<h2 class="enter" style="--i:4">À refaire seul</h2>
      <p class="muted">Faits avec aide ou pas encore réussis seul. Chaque essai revient avec de nouvelles valeurs.</p>
      <div class="liste" style="margin-top:16px">${refaire.map(e => ligneExo(e.n, e.titre, `#/seul/${e.n}`, dernierSeul(e.n) ? "Raté au dernier essai" : "Jamais fait seul", "", k++)).join("")}</div>` : ""}
    <h2 class="enter" style="--i:5">Exercices guidés</h2>
    ${themes.map(t => `<p class="theme">${t}</p><div class="liste">${LISTE.filter(e => e.theme === t).map(e => {
      const s = etat(e.n), lib = reussiSeul(e.n) ? "Réussi seul" : guideFini(e.n) ? (guideSeul(e.n) ? "Guidé sans aide" : "Guidé terminé") : s.i ? `Étape ${s.i + 1} sur ${nbEtapes[e.n]}` : `${nbEtapes[e.n]} étape${nbEtapes[e.n] > 1 ? "s" : ""}`;
      return ligneExo(e.n, e.titre, `#/exo/${e.n}`, lib, reussiSeul(e.n) ? "seul" : guideFini(e.n) ? "fini" : "", k++);
    }).join("")}</div>`).join("")}
    <h2>Cours</h2>
    <div class="liste cours-liste">${COURS.map((c, i) => `<a class="ligne press grow enter" style="--i:${i}" href="#/cours/${c.id}"><span>${c.titre}</span><span class="etat">${lies(c.id).length} exercices</span></a>`).join("")}</div>
    <p class="source">Sources : supports de W. Balmer (Notions fondamentales de chimie, Gestion des paramètres physico-chimiques, Gaz dissous) et TD physico-chimie de l'eau 2026. Les TD n'ont pas de corrigé officiel : corrections faites avec les formules du cours, les points hors supports sont marqués « à vérifier ».</p>
  </main>`;
}
const lies = id => LISTE.filter(e => construire(e.n).etapes.some(s => s.r === id));

// ---------- cours ----------
function tableAbaque() {
  return `<p class="note">Salinité (‰) selon la température (lignes, °C) et la densité (colonnes, kg/m³). Extrait de l'abaque de l'annexe 2 du cours.</p><div class="tableau"><table>
    <tr><th>°C</th>${ABAQUE.cols.map(c => `<th>${c}</th>`).join("")}</tr>
    ${Object.entries(ABAQUE.rows).map(([T, r]) => `<tr><th>${T}</th>${r.map(v => `<td>${fmt(v)}</td>`).join("")}</tr>`).join("")}</table></div>`;
}
function htmlCours(c, dansTiroir) {
  return `<h1 class="reveal">${c.titre}</h1>
    ${c.blocs.map((b, i) => `<section class="bloc enter" style="--i:${i + 1}">
      <h3>${b.titre}</h3>${b.texte}
      ${b.formules.length ? `<div class="formules">${b.formules.map(f => `<div class="formule">${f}</div>`).join("")}</div>` : ""}
      ${b.note ? `<p class="note">${b.note}</p>` : ""}
      ${c.id === "sel" && i === 0 ? tableAbaque() : ""}
    </section>`).join("")}
    <p class="source">Source : ${c.src.join(" ; ")}.</p>
    ${dansTiroir ? "" : `<h2>Exercices qui l'utilisent</h2><div class="liste">${lies(c.id).map((e, i) => ligneExo(e.n, e.titre, `#/exo/${e.n}`, reussiSeul(e.n) ? "Réussi seul" : guideFini(e.n) ? "Guidé terminé" : "", "", i)).join("")}</div>`}`;
}
function vCours(c) { app.innerHTML = `<main><a class="btn lien retour press grow" href="#/">Sommaire</a>${htmlCours(c, false)}</main>`; }
function ouvrirTiroir(id) {
  tiroir.innerHTML = `<div class="backdrop" data-a="fermer"></div><aside class="panneau sheet" role="dialog" aria-modal="true" aria-label="Rappel de cours">
    <button class="btn fermer press grow" data-a="fermer">Fermer</button>${htmlCours(coursDe(id), true)}</aside>`;
  tiroir.querySelector(".fermer").focus();
}
function fermerTiroir() { tiroir.innerHTML = ""; }
addEventListener("keydown", e => { if (e.key === "Escape") fermerTiroir(); });

// ---------- exercice guidé ----------
let courant = null; // exercice affiché (construit avec sa graine)
function vExo(e) {
  courant = e;
  const s = etat(e.n, e.graine), n = e.etapes.length;
  const passees = e.etapes.slice(0, s.i).map((et, k) => `<div class="etape passee">
      <p class="rang">Étape ${k + 1} sur ${n}${s.pas[k]?.aide ? "" : ` · <span class="badge-seul">trouvé seul</span>`}</p>
      <p class="q">${et.q}</p>${et.t === "num" && s.pas[k]?.rep ? `<p class="num">Ta réponse : ${s.pas[k].rep} ${et.u}</p>` : ""}
      <div class="correction">${et.cor}</div></div>`).join("");
  const suivant = LISTE.find(x => x.n > e.n);
  const fini = s.i >= n, sansAide = fini && s.pas.every(p => !p.aide);
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="#/">Sommaire</a>
    <p class="fil">Exercice ${e.n} · ${e.theme} · ${e.graine ? "guidé avec les valeurs de ton essai seul" : "guidé"}</p>
    <h1 class="reveal">${e.titre}</h1>
    <div class="enonce enter" style="--i:1">${e.enonce}${e.note ? `<p class="note">${e.note}</p>` : ""}</div>
    <div class="etapes">${passees}${fini ? "" : etapeCourante(e, s.i)}</div>
    ${fini ? `<div class="bravo enter ok">
      <h2>Exercice terminé</h2>
      <p class="muted">${sansAide ? "Toutes les étapes trouvées sans aide." : `${s.pas.filter(p => !p.aide).length} étape(s) sur ${n} trouvées sans aide.`}</p>
      <div class="retenir"><h3>À retenir</h3><p>${e.retenir}</p></div>
      <p class="muted">Pour l'avoir compris, refais-le seul avec d'autres valeurs : les étapes ne sont plus affichées.</p>
      <a class="btn primaire press grow" href="#/seul/${e.n}" data-a="nouveau-seul">Refaire seul avec d'autres valeurs</a>
      ${suivant ? `<a class="btn press grow" href="#/exo/${suivant.n}">Exercice ${suivant.n} : ${suivant.titre}</a>` : `<a class="btn press grow" href="#/">Retour au sommaire</a>`}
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
  const suiv = LISTE.find(x => x.n > n && aRefaire(x.n)) || LISTE.find(x => x.n > n);
  app.innerHTML = `<main>
    <a class="btn lien retour press grow" href="#/">Sommaire</a>
    <p class="fil">Exercice ${n} · ${e.theme} · seul, avec de nouvelles valeurs</p>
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
        ${ui.res ? `<a class="btn press grow" href="#/exo/${n}/${a.graine}" data-a="abandon">Revoir la démarche guidée avec ces valeurs</a>` : ""}
        ${[...new Set(e.etapes.map(et => et.r))].map(r => `<button type="button" class="btn press grow" data-a="rappel" data-r="${r}">Rappel : ${coursDe(r).titre}</button>`).join("")}
        <button type="button" class="btn lien press grow" data-a="montrer">Voir les réponses</button>
      </div>`}
    </form>
    ${montre ? `<div class="bravo enter ${ok ? "ok" : ""}">
      <h2>${ok ? "Réussi seul" : "Réponses affichées"}</h2>
      <p class="muted">${ok ? "Toutes les réponses sont justes, sans aide." : "L'exercice reste dans « À refaire seul ». Relis la démarche guidée puis retente avec d'autres valeurs."}</p>
      <div class="retenir"><h3>À retenir</h3><p>${e.retenir}</p></div>
      ${ok && suiv ? `<a class="btn primaire press grow" href="#/${aRefaire(suiv.n) ? "seul" : "exo"}/${suiv.n}">Exercice ${suiv.n} : ${suiv.titre}</a>` : ""}
      ${ok ? "" : `<a class="btn primaire press grow" href="#/exo/${n}/${a.graine}">Voir la démarche guidée avec ces valeurs</a>`}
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
  const e = courant; if (!e) return;
  if (ev.target.dataset.f === "seul") return verifierSeul(e, ev.target);
  const et = e.etapes[etat(e.n, e.graine).i], brut = document.getElementById("rep").value, x = lireNombre(brut);
  ui.val = brut;
  if (isNaN(x)) { ui.msg = "Écris un nombre (virgule ou point, 1,2e-3 accepté)."; ui.bon = false; return majEtape(); }
  ui.essais = (ui.essais || 0) + 1;
  if (juste(x, et)) { ui.bon = true; ui.cor = true; ui.msg = `Juste : ${fmt(et.v)} ${et.u}.`; }
  else { ui.bon = false; ui.msg = conseil(x, et) + (ui.essais >= 2 && !ui.ind && et.ind ? " Un indice peut t'aider." : ""); }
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
    if (!ui.res[i]) ui.conseils[i] = isNaN(x) ? "Écris un nombre." : conseil(x, et);
  });
  if (e.etapes.every((et, i) => !et.fin || et.t === "txt" || ui.res[i])) noterSeul(e.n, true);
  const y = scrollY; vSeul(e.n); scrollTo(0, y);
}
app.addEventListener("click", ev => {
  const b = ev.target.closest("[data-a]"); if (!b) return;
  const a = b.dataset.a, e = courant;
  if (a === "rappel") return ouvrirTiroir(b.dataset.r);
  if (!e) return;
  if (a === "montrer") { noterSeul(e.n, false); ui.montre = true; return vSeul(e.n); }
  if (a === "abandon") return noterSeul(e.n, false);
  if (a === "autres") { auto(e.n).fait = true; ui = {}; return rendre(); } // rendre → route → preparerSeul
  if (a === "nouveau-seul") { const au = auto(e.n); au.fait = true; sauver(); return; }
  const s = etat(e.n, e.graine), et = e.etapes[s.i];
  if (a === "indice") { ui.ind = true; ui.aide = true; return majEtape(); }
  if (a === "corriger") { ui.cor = true; ui.aide ||= et.t !== "txt"; ui.bon = false; ui.msg = ""; return majEtape(); }
  if (a === "choix") { const bon = +b.dataset.i === et.bon; ui.bon = bon;
    if (bon) { ui.cor = true; ui.msg = "Juste."; } else { ui.msg = "Ce n'est pas ce choix. Compare les valeurs calculées."; ui.aide = true; } return majEtape(); }
  if (a === "suite") {
    s.pas[s.i] = { aide: !!ui.aide, rep: ui.bon && et.t === "num" ? ui.val : "" };
    s.i++; sauver(); ui = {};
    if (s.i >= e.etapes.length) return rendre();
    return vt(() => { vExo(e); document.getElementById("courante")?.scrollIntoView({ block: "center" }); });
  }
  if (a === "refaire") { S.g[cle(e.n, e.graine)] = { i: 0, pas: [] }; sauver(); ui = {}; return rendre(); }
});
app.addEventListener("change", ev => { // choix radio : surligner l'option cochée
  if (ev.target.type !== "radio") return;
  ev.target.closest(".choix").querySelectorAll(".option").forEach(l => l.classList.toggle("choisie", l.contains(ev.target)));
});
tiroir.addEventListener("click", ev => { if (ev.target.closest('[data-a="fermer"]')) fermerTiroir(); });

rendre();
})();
