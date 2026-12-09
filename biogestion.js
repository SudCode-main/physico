// Biogestion (G. Sposito) : les exercices des séries 1, 2 et 3 (2026-27), paramétrés comme ceux de physico-chimie,
// et les rappels de cours. Sources : « 1 EXO Biogestion 26-27 », « 2- Exo 2° série », « 3-Révision BGA », cours « Facteurs et gestion des cheptels ».
(() => {
"use strict";
const PI = Math.PI;
const f = (x, d = 2) => { const neg = x < 0, s = Math.abs(x).toFixed(d).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " "); return (neg ? "−" : "") + s.join(","); };
const g = x => { const s = String(+(+x).toFixed(4)).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " "); return s.join(","); };
const N = (q, v, u, cor, r, o = {}) => ({ t: "num", q, v, u, cor, r, tol: o.tol ?? 0.02, alt: o.alt || [], ind: o.ind || "", fin: !!o.fin });
const TXT = (q, cor, r, o = {}) => ({ t: "txt", q, cor, r, ind: o.ind || "", fin: !!o.fin });
const CH = (q, opts, bon, cor, r, o = {}) => ({ t: "choix", q, opts, bon, cor, r, ind: o.ind || "", fin: !!o.fin });
const ceil = x => Math.ceil(x - 1e-9);

const K = 350; // g d'O₂ pour oxyder 1 kg d'aliment (énoncés)
const csat = (T, S) => (475 - 2.65 * S) / (33.5 + T);
const jeun = (pmiKg, T) => 7.5232 * pmiKg ** -0.23 * T ** 0.8129; // mg O₂/kg/h, loup à jeun
const NPOIS = 0.25 * 0.52 * 0.16; // kg d'azote par kg de poisson frais (75 % d'eau, 52 % de protéines dans la MS, 16 % d'azote)
const AN = 365 * 24 * 3600;
// Table de rationnement du loup (série 3) : TNJ (% de la biomasse par jour) selon le Pmi et la température
const RATION = { temps: [13, 15, 17, 19, 21, 23, 25], lignes: [
  ["2 à 10 g", 2, 10, "1,4 mm", 52, [0.9, 1.7, 2, 2.7, 3.2, 3.7, 3.9]], ["7 à 30 g", 7, 30, "2,2 mm", 52, [0.7, 1.1, 1.6, 2.2, 2.5, 2.7, 2.8]],
  ["25 à 50 g", 25, 50, "3,2 mm", 44, [0.54, 0.85, 1.4, 1.95, 2.1, 2.3, 2.4]], ["50 à 150 g", 50, 150, "4 mm", 44, [0.3, 0.55, 0.9, 1.1, 1.5, 1.65, 1.75]],
  ["150 à 400 g", 150, 400, "5,5 mm", 44, [0.2, 0.35, 0.65, 0.75, 1, 1.2, 1.4]], ["> 400 g", 400, 1e9, "7,5 mm", 44, [0.1, 0.3, 0.45, 0.65, 0.75, 0.9, 1]]] };
const ligneRation = pmi => RATION.lignes.find(l => pmi >= l[1] && pmi < l[2]); // Pmi choisis hors des zones de recouvrement
const taj = (pmi, T) => ligneRation(pmi)[5][RATION.temps.indexOf(T)];

const A = "Oxygène et besoins en eau", B = "Biomasse par l'oxygène consommé", C = "Cages et courant", D = "Pannes et apport d'oxygène",
  E2 = "Aliment, conversion et croissance", F = "Azote et rejets", G = "Productivité primaire";
const E = [];
const ex = (n, ref, theme, titre, retenir, p, alea, make) => E.push({ n, ref, theme, titre, retenir, p, alea, make });

// ===================== Série 1 =====================
// ---------- 1 (I.1)
const CLO = { P: [39.6, 67.5, 73.5, 114, 125.6, 226, 273.5], t: [2.4, 1.93, 1.77, 1.58, 1.44, 1.35, 1.15], o: [7.51, 6.54, 7.06, 6.71, 5.78, 4.89, 4.61] };
const parKg = i => { const ms = CLO.t[i] * 10, gr = ms / 0.89; return { ms, gr, r: CLO.o[i] / gr * 1000 }; };
ex(1, "Série 1 · I.1", A, "Oxygène pour métaboliser 1 kg de granulé", "Ramener tout au kg de biomasse et par jour : aliment sec → granulé (÷ 0,89 car 11 % d'humidité) → O₂ consommé / granulé. On trouve environ 350 g d'O₂ par kg d'aliment.",
  { c: [0, 6] }, R => ({ c: R.some(7, 2).sort((a, b) => a - b) }), p => {
  const [i, j] = p.c, a = parKg(i), b = parKg(j), toutes = CLO.P.map((_, k) => parKg(k).r), moy = toutes.reduce((s, x) => s + x, 0) / 7;
  return { enonce: `Clotour (1986), loup à 24-25 °C. Poids moyen (g) : ${CLO.P.map(g).join(" ; ")}. Taux d'alimentation (% du poids/jour, en matière sèche par kg de biomasse fraîche) : ${CLO.t.map(g).join(" ; ")}. O₂ consommé (g/j/kg de biomasse) : ${CLO.o.map(g).join(" ; ")}. Le granulé est à 11 % d'humidité. Calculer la quantité d'O₂ nécessaire pour métaboliser 1 kg de granulé (ici pour les cas ${i + 1} et ${j + 1}), puis discuter.`, etapes: [
    N(`Cas ${i + 1} : matière sèche distribuée par kg de biomasse`, a.ms, "g/j", `${g(CLO.t[i])} % de 1 000 g = <b>${f(a.ms, 1)} g de MS par jour</b>.`, "aliment", { ind: "TAJ % × 1 000 g." }),
    N(`Cas ${i + 1} : masse de granulé correspondante`, a.gr, "g/j", `Le granulé contient 89 % de MS : ${f(a.ms, 1)} / 0,89 = <b>${f(a.gr, 1)} g</b>.`, "conversion", { ind: "11 % d'eau → 89 % de matière sèche." }),
    N(`Cas ${i + 1} : O₂ pour 1 kg de granulé`, a.r, "g/kg", `${g(CLO.o[i])} g d'O₂ pour ${f(a.gr, 1)} g de granulé : ${g(CLO.o[i])} / ${f(a.gr, 1)} × 1 000 = <b>${f(a.r, 0)} g/kg</b>.`, "oxygene", { fin: true }),
    N(`Cas ${j + 1} : O₂ pour 1 kg de granulé`, b.r, "g/kg", `MS = ${f(b.ms, 1)} g ; granulé = ${f(b.gr, 1)} g ; ${g(CLO.o[j])} / ${f(b.gr, 1)} × 1 000 = <b>${f(b.r, 0)} g/kg</b>.`, "oxygene", { fin: true }),
    TXT("Discuter les résultats des 7 cas", `Les 7 cas donnent de ${f(Math.min(...toutes), 0)} à ${f(Math.max(...toutes), 0)} g d'O₂ par kg de granulé, en moyenne <b>${f(moy, 0)} g/kg</b>. L'ordre de grandeur est celui retenu dans les exercices suivants : <b>350 g d'O₂ par kg d'aliment</b>. Les écarts viennent de la mesure et des conditions de chaque lot (à vérifier).`, "oxygene"),
  ] };
});

// ---------- 2 (I.2)
ex(2, "Série 1 · I.2", A, "Besoin en eau sur l'oxygène limitant", "O₂ pour 1 kg de poisson = IC × 350 g ; chaque m³ d'eau n'apporte que (C entrée − seuil) g d'O₂ ; besoin en eau = O₂ nécessaire / O₂ utilisable par m³.",
  { ic: 2, c: 7.5, s: 4.5 }, R => ({ ic: R.pick([1.5, 1.8, 2, 2.2, 2.5]), c: R.pick([7, 7.5, 8]), s: R.pick([4, 4.5, 5]) }), p => {
  const o = p.ic * K, u = p.c - p.s;
  return { enonce: `Il faut 350 g d'O₂ pour oxyder 1 kg d'aliment ; il faut ${g(p.ic)} kg d'aliment pour produire 1 kg de poisson (IC = ${g(p.ic)}). L'élevage reste au-dessus de ${g(p.s)} mg/L (en dessous, le métabolisme est modifié). L'eau contient ${g(p.c)} mg/L d'O₂. Calculer la quantité d'eau nécessaire pour produire 1 kg de poisson.`, etapes: [
    N("O₂ nécessaire pour produire 1 kg de poisson", o, "g", `${g(p.ic)} kg d'aliment × 350 g = <b>${g(o)} g d'O₂</b>.`, "oxygene", { ind: "IC × 350 g." }),
    N("O₂ utilisable dans 1 m³ d'eau", u, "g/m³", `${g(p.c)} − ${g(p.s)} = <b>${g(u)} mg/L = ${g(u)} g/m³</b>. On ne peut pas descendre sous le seuil.`, "oxygene", { ind: "1 mg/L = 1 g/m³." }),
    N("Eau nécessaire pour 1 kg de poisson", o / u, "m³", `${g(o)} / ${g(u)} = <b>${f(o / u, 1)} m³ par kg</b>.`, "eau", { fin: true }),
  ] };
});

// ---------- 3 (I.3)
ex(3, "Série 1 · I.3", A, "Besoin en eau selon la température", "Csat (Gameson) baisse quand T monte : moins d'O₂ utilisable par m³, donc plus d'eau par kg de poisson. Besoin = IC × 350 / (Csat − seuil).",
  { T: [10, 20, 30], S: 35 }, R => ({ T: R.some(9, 3).sort((a, b) => a - b).map(i => [10, 12, 15, 18, 20, 22, 25, 28, 30][i]), S: R.pick([30, 35, 38]) }), p => {
  const o = 2 * K;
  return { enonce: `350 g d'O₂ oxydent 1 kg de granulé ; IC = 2. Calculer, pour ${p.T.map(t => t + " °C").join(", ")} et ${p.S} g/L de salinité, le besoin en eau pour produire 1 kg de loup avec un seuil minimal de 4,5 mg/L. [O₂ sat] = (475 − 2,65 × S) / (33,5 + T).`, etapes: [
    N("O₂ nécessaire pour 1 kg de loup", o, "g", `2 × 350 = <b>700 g</b>.`, "oxygene"),
    ...p.T.flatMap(T => { const c = csat(T, p.S); return [
      N(`Csat à ${T} °C`, c, "mg/L", `(475 − 2,65 × ${p.S}) / (33,5 + ${T}) = ${f(475 - 2.65 * p.S)} / ${f(33.5 + T, 1)} = <b>${f(c)} mg/L</b>.`, "oxygene", { ind: "Formule de Gameson." }),
      N(`Besoin en eau à ${T} °C`, o / (c - 4.5), "m³/kg", `700 / (${f(c)} − 4,5) = <b>${f(o / (c - 4.5), 0)} m³/kg</b>.`, "eau", { fin: true })]; }),
    CH("Quand le besoin en eau est-il le plus fort ?", ["En eau froide", "En eau chaude"], 1, "En eau chaude : l'eau tient moins d'O₂, il en faut beaucoup plus pour le même kilo de poisson.", "oxygene"),
  ] };
});

// ---------- 4 (I.4)
ex(4, "Série 1 · I.4", A, "Température et salinité : laquelle pèse le plus ?", "Construire Csat avec Gameson pour chaque couple (T, S), puis le besoin = 700 / (Csat − 4,5). Comparer les écarts de Csat sur la gamme de chaque facteur.",
  { T1: 5, T2: 30, S1: 1, S2: 70 }, R => ({ T1: R.pick([5, 10]), T2: R.pick([25, 30]), S1: R.pick([1, 10]), S2: R.pick([50, 60, 70]) }), p => {
  const a = csat(p.T1, p.S1), b = csat(p.T2, p.S2), dT = csat(p.T1, 35) - csat(p.T2, 35), dS = csat(20, p.S1) - csat(20, p.S2);
  return { enonce: `Le loup s'élève entre 3 et 33 °C et entre 1 et 70 g/L. 1) Construire la matrice de Csat (760 mmHg) pour T = 5 à 30 °C et S = 1 à 70 g/L (ici, les coins ${p.T1} °C / ${p.S1} g/L et ${p.T2} °C / ${p.S2} g/L). 2) Avec 2 kg de granulé par kg de poisson, 350 g d'O₂ par kg d'aliment et un seuil de 4,5 mg/L, calculer le besoin en eau. 3) Lequel des deux facteurs pèse le plus sur la solubilité ?`, etapes: [
    N(`Csat à ${p.T1} °C et ${p.S1} g/L`, a, "mg/L", `(475 − 2,65 × ${p.S1}) / (33,5 + ${p.T1}) = <b>${f(a)} mg/L</b>.`, "oxygene", { fin: true }),
    N(`Csat à ${p.T2} °C et ${p.S2} g/L`, b, "mg/L", `(475 − 2,65 × ${p.S2}) / (33,5 + ${p.T2}) = <b>${f(b)} mg/L</b>.`, "oxygene", { fin: true }),
    N(`Besoin en eau à ${p.T1} °C et ${p.S1} g/L`, 700 / (a - 4.5), "m³/kg", `700 / (${f(a)} − 4,5) = <b>${f(700 / (a - 4.5), 0)} m³/kg</b>.`, "eau", { fin: true }),
    N(`Besoin en eau à ${p.T2} °C et ${p.S2} g/L`, 700 / (b - 4.5), "m³/kg", `700 / (${f(b)} − 4,5) = <b>${f(700 / (b - 4.5), 0)} m³/kg</b>. Près de 4,5 mg/L à saturation, le besoin explose.`, "eau", { fin: true }),
    N(`Baisse de Csat de ${p.T1} à ${p.T2} °C (à 35 g/L)`, dT, "mg/L", `${f(csat(p.T1, 35))} − ${f(csat(p.T2, 35))} = <b>${f(dT)} mg/L</b>.`, "oxygene"),
    N(`Baisse de Csat de ${p.S1} à ${p.S2} g/L (à 20 °C)`, dS, "mg/L", `${f(csat(20, p.S1))} − ${f(csat(20, p.S2))} = <b>${f(dS)} mg/L</b>.`, "oxygene"),
    CH("Sur ces gammes, quel facteur pèse le plus ?", ["La température", "La salinité"], dT >= dS ? 0 : 1, `${dT >= dS ? "La température" : "La salinité"} : ${f(Math.max(dT, dS))} mg/L d'écart contre ${f(Math.min(dT, dS))}.`, "oxygene", { fin: true }),
  ] };
});

// ---------- 5 (I.5)
const CL = [[0.1, 6], [1, 4.5], [10, 3], [100, 1.5], [500, 1]], CHG = [0.1, 1, 5, 10, 20];
ex(5, "Série 1 · I.5", D, "Durée de vie en cas de panne d'eau", "O₂ disponible = Csat − seuil létal (g/m³). Consommation horaire par m³ = charge × TAJ × 350 g / 24. Durée = disponible / consommation.",
  { a: [2, 2], b: [4, 4] }, R => ({ a: [R.int(0, 4), R.int(0, 4)], b: [R.int(0, 4), R.int(0, 4)] }), p => {
  const c = csat(20, 35), dispo = c - 1, cas = [p.a, p.b].map(([i, k]) => { const h = CHG[k] * CL[i][1] / 100 * K / 24; return { pm: CL[i][0], t: CL[i][1], ch: CHG[k], h, d: dispo / h }; });
  return { enonce: `Seuil létal du loup : 1 mg/L. Eau à 20 °C, 35 g/L, 760 mmHg. Des loups de 0,1 ; 1 ; 10 ; 100 et 500 g mangent 6 ; 4,5 ; 3 ; 1,5 et 1 % de leur poids par jour ; 350 g d'O₂ oxydent 1 kg d'aliment. Établir la durée de vie probable pour des charges de 0,1 ; 1 ; 5 ; 10 et 20 kg/m³ (ici : ${cas.map(x => `${g(x.pm)} g à ${g(x.ch)} kg/m³`).join(" et ")}). Les loups avaient été nourris normalement : l'estomac contient 2/3 de la ration journalière.`, etapes: [
    N("Csat à 20 °C et 35 g/L", c, "mg/L", `(475 − 92,75) / 53,5 = <b>${f(c)} mg/L</b>.`, "oxygene"),
    N("O₂ disponible avant le seuil létal", dispo, "g/m³", `${f(c)} − 1 = <b>${f(dispo)} g/m³</b>.`, "oxygene"),
    ...cas.flatMap((x, k) => [
      N(`Cas ${k + 1} : consommation horaire par m³`, x.h, "g/m³/h", `${g(x.ch)} kg/m³ × ${g(x.t)} % = ${g(x.ch * x.t / 100)} kg d'aliment/j ; × 350 = ${f(x.h * 24)} g d'O₂/j ; / 24 = <b>${f(x.h, 3)} g/m³/h</b>.`, "oxygene", { ind: "Charge × TAJ × 350 / 24." }),
      N(`Cas ${k + 1} : durée de vie`, x.d, "h", `${f(dispo)} / ${f(x.h, 3)} = <b>${f(x.d, 1)} h</b>${x.d < 1 ? ` (${f(x.d * 60, 0)} min)` : ""}.`, "eau", { fin: true })]),
  ], note: "Hypothèse : les poissons, nourris avant la panne (2/3 de la ration dans l'estomac), consomment au rythme moyen d'une journée normale (à vérifier)." };
});

// ---------- 6 (I.6)
ex(6, "Série 1 · I.6", B, "Consommation horaire d'oxygène", "Aliment/j = poids × TAJ ; O₂/j = aliment × 350 g/kg ; horaire = /24. Par kg de biomasse : TAJ % × 10 × 0,35 g. Les petits poissons consomment beaucoup plus par kg.",
  { c: [2, 4] }, R => ({ c: R.some(5, 2).sort((a, b) => a - b) }), p => {
  const [a, b] = p.c.map(i => { const [pm, t] = CL[i], al = pm * t / 100; return { pm, t, al, o: al * 0.35, okg: t * 10 * 0.35 }; });
  return { enonce: `À 20 °C et 35 g/L, un loup de 0,1 ; 1 ; 10 ; 100 et 500 g mange 6 ; 4,5 ; 3 ; 1,5 et 1 % de son poids de granulé par jour. 350 g d'O₂ oxydent 1 kg d'aliment. 1) Besoins journaliers en aliment et en O₂ par individu et par kg de biomasse. 2) Consommation horaire moyenne d'O₂ par individu et par kg (ici pour ${g(a.pm)} g et ${g(b.pm)} g).`, etapes: [
    N(`${g(a.pm)} g : aliment par individu et par jour`, a.al, "g/j", `${g(a.pm)} × ${g(a.t)} / 100 = <b>${g(a.al)} g/j</b>.`, "aliment"),
    N(`${g(a.pm)} g : O₂ par individu et par jour`, a.o * 1000, "mg/j", `${g(a.al)} g × 0,35 = ${g(a.o)} g = <b>${g(a.o * 1000)} mg/j</b>.`, "oxygene", { ind: "350 g par kg = 0,35 g par g." }),
    N(`${g(a.pm)} g : O₂ par kg de biomasse et par jour`, a.okg, "g/kg/j", `1 kg mange ${g(a.t * 10)} g/j ; × 0,35 = <b>${g(a.okg)} g/kg/j</b>.`, "oxygene"),
    N(`${g(a.pm)} g : O₂ horaire par individu`, a.o * 1000 / 24, "mg/h", `${g(a.o * 1000)} / 24 = <b>${f(a.o * 1000 / 24, 3)} mg/h</b>.`, "oxygene", { fin: true }),
    N(`${g(a.pm)} g : O₂ horaire par kg de biomasse`, a.okg * 1000 / 24, "mg/kg/h", `${g(a.okg)} g / 24 = <b>${f(a.okg * 1000 / 24, 1)} mg/kg/h</b>.`, "oxygene", { fin: true }),
    N(`${g(b.pm)} g : O₂ horaire par individu`, b.o * 1000 / 24, "mg/h", `${g(b.pm)} × ${g(b.t)} % = ${g(b.al)} g/j ; × 0,35 = ${g(b.o * 1000)} mg/j ; / 24 = <b>${f(b.o * 1000 / 24, 3)} mg/h</b>.`, "oxygene", { fin: true }),
    N(`${g(b.pm)} g : O₂ horaire par kg de biomasse`, b.okg * 1000 / 24, "mg/kg/h", `${g(b.t * 10)} g × 0,35 / 24 = <b>${f(b.okg * 1000 / 24, 1)} mg/kg/h</b>.`, "oxygene", { fin: true }),
  ] };
});

// ---------- 7 (I.7)
ex(7, "Série 1 · I.7", A, "Renouvellement pour la croissance ou la survie", "Consommation par m³ = charge × O₂ horaire par kg. Débit par m³ = consommation / (Csat − seuil). Renouvellement = débit / volume × 100. Seuil 4,5 mg/L pour croître, 1 mg/L pour survivre.",
  { c: 4, T: 20 }, R => ({ c: R.int(0, 4), T: R.pick([15, 20, 25]) }), p => {
  const [pm, t] = CL[p.c], ch = CHG[p.c], okg = t * 10 * 0.35 / 24, om3 = okg * ch, cs = csat(p.T, 35), q1 = om3 / (cs - 4.5), q2 = om3 / (cs - 1);
  return { enonce: `Loups de ${g(pm)} g (${g(t)} % de leur poids par jour) à une charge de ${g(ch)} kg/m³, eau à ${p.T} °C, 35 g/L, 760 mmHg ; 350 g d'O₂ par kg d'aliment. 1) Consommation horaire moyenne d'O₂ par m³. 2) Besoins en eau pour la croissance (seuil 4,5 mg/L) et pour la survie (seuil 1 mg/L). 3) Taux de renouvellement à appliquer.`, etapes: [
    N("O₂ horaire par kg de biomasse", okg, "g/kg/h", `${g(t * 10)} g d'aliment/kg/j × 0,35 / 24 = <b>${f(okg, 4)} g/kg/h</b>.`, "oxygene"),
    N("O₂ horaire par m³ d'élevage", om3, "g/m³/h", `${f(okg, 4)} × ${g(ch)} kg/m³ = <b>${f(om3, 3)} g/m³/h</b>.`, "oxygene", { fin: true }),
    N(`Csat à ${p.T} °C et 35 g/L`, cs, "mg/L", `382,25 / ${f(33.5 + p.T, 1)} = <b>${f(cs)} mg/L</b>.`, "oxygene"),
    N("Débit pour la croissance, par m³ d'élevage", q1, "m³/h", `${f(om3, 3)} / (${f(cs)} − 4,5) = <b>${f(q1, 3)} m³/h</b>.`, "eau", { fin: true }),
    N("Renouvellement pour la croissance", q1 * 100, "%/h", `${f(q1, 3)} m³/h pour 1 m³ = <b>${f(q1 * 100, 1)} %/h</b>.`, "eau", { fin: true }),
    N("Renouvellement pour la survie", q2 * 100, "%/h", `${f(om3, 3)} / (${f(cs)} − 1) = ${f(q2, 3)} m³/h, soit <b>${f(q2 * 100, 1)} %/h</b>.`, "eau", { fin: true }),
  ] };
});

// ---------- 8 (I.8)
ex(8, "Série 1 · I.8", B, "Biomasse d'un race-way par l'oxygène consommé", "O₂ consommé par m³ et par heure = (C entrée − C sortie) × renouvellement. Charge = O₂ consommé / consommation de base par kg.",
  { ci: 7.5, co: 4.6, ren: 100, b: 0.2 }, R => ({ ci: R.pick([7, 7.5, 8]), co: R.pick([4, 4.6, 5]), ren: R.pick([100, 150, 200]), b: R.pick([0.15, 0.2, 0.25]) }), p => {
  const o = (p.ci - p.co) * p.ren / 100;
  return { enonce: `Race-way de loups de 20 g, à jeun depuis 24 h, à 18 °C. Métabolisme de base : ${g(p.b)} g d'O₂/kg/h. Renouvellement : ${p.ren} % par heure. O₂ à l'entrée : ${g(p.ci)} mg/L, à la sortie : ${g(p.co)} mg/L. Déterminer la biomasse par m³ d'élevage.`, etapes: [
    N("O₂ consommé par m³ d'élevage et par heure", o, "g/m³/h", `Chaque m³ reçoit ${g(p.ren / 100)} m³/h d'eau qui perd ${g(p.ci - p.co)} g/m³ : <b>${f(o, 2)} g/m³/h</b>.`, "eau", { ind: "ΔC × renouvellement." }),
    N("Charge du bassin", o / p.b, "kg/m³", `${f(o, 2)} / ${g(p.b)} = <b>${f(o / p.b, 1)} kg/m³</b>.`, "cheptel", { fin: true }),
  ] };
});

// ---------- 9 (I.10)
ex(9, "Série 1 · I.10", C, "Vitesse de courant dans une cage cylindrique", "Biomasse → ration → O₂ (× 350 g/kg) en g/h. Débit = O₂ / (Csat − seuil). La cage est dans le sens du courant : l'eau passe par le disque, v = Q / (π r²).",
  { L: 12, d: 4, ch: 40, T: 25, t: 2 }, R => ({ L: R.pick([8, 10, 12]), d: R.pick([3, 4, 5]), ch: R.pick([20, 30, 40]), T: R.pick([18, 20, 22, 25]), t: R.pick([1.5, 2, 2.5]) }), p => {
  const s = PI * (p.d / 2) ** 2, V = s * p.L, Bm = V * p.ch, al = Bm * p.t / 100, o = al * K / 24, c = csat(p.T, 35), Q = o / (c - 4.5), v = Q / 3600 / s;
  return { enonce: `Cage cylindrique de ${p.L} m de long et ${p.d} m de diamètre, orientée dans le sens du courant. Loups de 20 g à ${p.ch} kg/m³. Eau à ${p.T} °C et 35 g/L, poissons nourris à ${g(p.t)} % de leur poids par jour ; 350 g d'O₂ par kg d'aliment. Calculer la vitesse du courant pour garder plus de 4,5 mg/L d'O₂.`, etapes: [
    N("Volume de la cage", V, "m³", `π × ${g(p.d / 2)}² × ${p.L} = <b>${f(V, 1)} m³</b>.`, "cheptel", { ind: "Cylindre : π r² × L." }),
    N("Biomasse", Bm, "kg", `${f(V, 1)} × ${p.ch} = <b>${f(Bm, 0)} kg</b>.`, "cheptel"),
    N("O₂ consommé par heure", o, "g/h", `Ration = ${f(Bm, 0)} × ${g(p.t)} % = ${f(al, 1)} kg/j ; × 350 = ${f(al * 0.35, 2)} kg/j ; / 24 = <b>${f(o, 0)} g/h</b>.`, "oxygene"),
    N(`Csat à ${p.T} °C`, c, "mg/L", `382,25 / ${f(33.5 + p.T, 1)} = <b>${f(c)} mg/L</b>.`, "oxygene"),
    N("Débit d'eau nécessaire", Q, "m³/h", `${f(o, 0)} / (${f(c)} − 4,5) = <b>${f(Q, 0)} m³/h</b> (${f(Q / 3600, 4)} m³/s).`, "eau"),
    N("Vitesse du courant", v * 100, "cm/s", `Section = π × ${g(p.d / 2)}² = ${f(s, 2)} m² ; v = ${f(Q / 3600, 4)} / ${f(s, 2)} = ${f(v, 4)} m/s = <b>${f(v * 100, 2)} cm/s</b>.`, "eau", { fin: true, ind: "Q = v × S." }),
  ], note: "On suppose l'eau saturée en O₂ à l'entrée de la cage (à vérifier)." };
});

// ---------- 10 (II.1)
ex(10, "Série 1 · II.1", A, "Indice de conversion de l'eau en truiticulture", "Volume d'eau annuel = débit × 31 536 000 s ; IC de l'eau = volume / kg produits.",
  { q: 1, t: 100 }, R => ({ q: R.pick([0.5, 1, 2]), t: R.pick([50, 100, 150, 200]) }), p => {
  const vol = p.q * AN, ic = vol / (p.t * 1000), loup = 700 / 3;
  return { enonce: `On considère qu'il faut ${g(p.q)} m³/s d'eau douce pour produire ${p.t} tonnes de truites par an. Calculer l'indice de conversion de l'eau par kg de poisson et le comparer au loup en mer.`, etapes: [
    N("Volume d'eau par an", vol, "m³", `${g(p.q)} × 3 600 × 24 × 365 = <b>${f(vol, 0)} m³</b>.`, "eau", { ind: "Une année = 31 536 000 s." }),
    N("IC de l'eau", ic, "m³/kg", `${f(vol, 0)} / ${f(p.t * 1000, 0)} kg = <b>${f(ic, 0)} m³ par kg</b>.`, "eau", { fin: true }),
    CH("Comparée au loup (233 m³/kg à 7,5 mg/L, exercice I.2), la truite demande :", ["Plus d'eau par kg", "Moins d'eau par kg"], ic > loup ? 0 : 1, `${f(ic, 0)} m³/kg contre ${f(loup, 0)} m³/kg pour le loup. En mer, le besoin varie fortement avec T et S (exercices I.3 et I.4).`, "eau"),
  ] };
});

// ---------- 11 (II.2)
const PROIES = [["Larve à l'entrée en vie trophique", "Synchæta", 0.2, 80, 0.1, 80, "mg"], ["Larve à l'entrée en vie trophique", "Brachionus", 5, 80, 0.1, 80, "mg"],
  ["Larve de 15 jours (1 mg)", "Synchæta", 4, 80, 1, 80, "mg"], ["Larve de 15 jours (1 mg)", "Brachionus", 20, 80, 1, 80, "mg"], ["Larve de 15 jours (1 mg)", "nauplii d'Eurytemora", 5, 80, 1, 80, "mg"],
  ["Juvénile au sevrage (25 mg)", "Artemia", 9.5, 80, 1, 75, "kg"], ["Juvénile au sevrage (25 mg)", "poisson frais", 4, 75, 1, 75, "kg"], ["Juvénile au sevrage (25 mg)", "granulés", 1.1, 11, 1, 75, "kg"],
  ["Prégrossissement", "granulés", 1.5, 11, 1, 75, "kg"], ["Grossissement", "granulés", 2, 11, 1, 75, "kg"], ["Grossissement", "poisson frais", 7, 75, 1, 75, "kg"]];
ex(11, "Série 1 · II.2", E2, "IC en poids frais, en poids sec et rendements", "IC frais = aliment / chair. IC sec = (aliment × % MS) / (chair × % MS). Rendement = 100 / IC. Le zooplancton et les larves ont 80 % d'eau, le poisson 75 %, le granulé 11 %.",
  { c: [9, 5, 1] }, R => ({ c: R.some(PROIES.length, 3) }), p => ({
  enonce: `Daurade : il faut 0,2 mg de Synchæta ou 5 mg de Brachionus pour 0,1 mg de chair à l'entrée en vie trophique ; à 1 mg (15 jours), 4 mg de Synchæta, 20 mg de Brachionus ou 5 mg de nauplii d'Eurytemora pour 1 mg ; au sevrage (25 mg), 9,5 kg d'Artemia, 4 kg de poisson frais ou 1,1 kg de granulés pour 1 kg ; en prégrossissement 1,5 kg de granulés ; en grossissement 2 kg de granulés ou 7 kg de poisson frais. Le zooplancton contient 80 % d'eau, le poisson 75 % (les larves 80 %), le granulé 11 %. Calculer les IC en poids frais, en poids sec et les rendements (ici pour ${p.c.length} cas).`,
  etapes: p.c.flatMap(i => { const [st, al, ma, ha, mc, hc, u] = PROIES[i], icf = ma / mc, ics = ma * (1 - ha / 100) / (mc * (1 - hc / 100));
    return [
      N(`${st}, ${al} : IC en poids frais`, icf, "", `${g(ma)} ${u} / ${g(mc)} ${u} = <b>${f(icf, 2)}</b>.`, "conversion", { fin: true }),
      N(`${st}, ${al} : IC en poids sec`, ics, "", `MS de l'aliment : ${g(ma)} × ${g(1 - ha / 100)} = ${g(ma * (1 - ha / 100))} ; MS de la chair : ${g(mc)} × ${g(1 - hc / 100)} = ${g(mc * (1 - hc / 100))} ; IC sec = <b>${f(ics, 2)}</b>.`, "conversion", { fin: true, ind: `Aliment à ${ha} % d'eau, chair à ${hc} %.` }),
      N(`${st}, ${al} : rendement en poids sec`, 100 / ics, "%", `100 / ${f(ics, 2)} = <b>${f(100 / ics, 1)} %</b>.`, "conversion", { fin: true })]; }) }));

// ---------- 12 (II.3 I)
ex(12, "Série 1 · II.3 I", E2, "Biomasse d'un race-way par l'aliment", "Masse d'aliment = volume × masse volumique. Biomasse = aliment par jour / TAJ.",
  { s: 2, v: 12, t: 2 }, R => ({ s: R.pick([1, 2, 3]), v: R.pick([10, 12, 15]), t: R.pick([1.5, 2, 2.5]) }), p => {
  const m = p.s * p.v * 0.5, Bm = m / (p.t / 100);
  return { enonce: `Race-way de 50 m × 5 m × 2 m. À 20 °C, un loup de 100 g mange environ ${g(p.t)} % de son poids par jour en deux repas. L'éleveur distribue ${p.s} seau${p.s > 1 ? "x" : ""} de ${p.v} L de granulés par jour (masse volumique 0,5 kg/L). Évaluer la biomasse en place.`, etapes: [
    N("Aliment distribué par jour", m, "kg/j", `${p.s} × ${p.v} L × 0,5 kg/L = <b>${g(m)} kg/j</b>.`, "aliment", { ind: "Masse = volume × masse volumique." }),
    N("Biomasse en place", Bm, "kg", `${g(m)} / ${g(p.t / 100)} = <b>${f(Bm, 0)} kg</b>.`, "aliment", { fin: true, ind: "Biomasse = ration / TAJ." }),
    N("Charge du race-way", Bm / 500, "kg/m³", `${f(Bm, 0)} / 500 m³ = <b>${f(Bm / 500, 2)} kg/m³</b>.`, "cheptel"),
  ] };
});

// ---------- 13 (II.3 II-1)
ex(13, "Série 1 · II.3 II-1", E2, "Poissons échappés d'une cage", "Biomasse = aliment consommé / TAJ ; effectif = biomasse / Pmi ; pertes = effectif initial − effectif restant.",
  { n0: 15000, t: 3.5, pm: 12.5, al: 2.5 }, R => { const n0 = R.pick([10000, 15000, 20000]), t = R.pick([3, 3.5, 4]), pm = R.pick([12, 12.5, 13]);
  return { n0, t, pm, al: +(n0 * R.pick([0.3, 0.4, 0.5, 0.6, 0.7]) * pm / 1000 * t / 100).toFixed(1) }; }, p => {
  const Bm = p.al / (p.t / 100), n = Bm * 1000 / p.pm;
  return { enonce: `Cage cubique de 5 m de côté. À J0, ${g(p.n0)} juvéniles de loup de 10 g. À J10, la cage est crevée ; à J15, l'éleveur estime les pertes par le métabolisme : TAJ ≈ ${g(p.t)} %, Pmi à J15 = ${g(p.pm)} g, ${g(p.al)} kg d'aliment consommés par jour. Estimer le nombre de poissons restants et les pertes.`, etapes: [
    N("Biomasse à J15", Bm, "kg", `${g(p.al)} / ${g(p.t / 100)} = <b>${f(Bm, 1)} kg</b>.`, "aliment"),
    N("Poissons restants", n, "poissons", `${f(Bm * 1000, 0)} g / ${g(p.pm)} g = <b>${f(n, 0)} poissons</b>.`, "cheptel", { fin: true }),
    N("Poissons perdus", p.n0 - n, "poissons", `${g(p.n0)} − ${f(n, 0)} = <b>${f(p.n0 - n, 0)} poissons</b>.`, "cheptel", { fin: true }),
  ], note: "Le comptage provoquerait un stress et environ 3 % de mortalité. La perte en euros demande le cours du marché, absent du support." };
});

// ---------- 14 (II.3 II-2)
ex(14, "Série 1 · II.3 II-2", E2, "Vérifier un effectif par la ration", "Biomasse attendue = effectif × Pmi ; ration attendue = biomasse × TAJ. Si les poissons consomment moins, l'effectif est plus faible.",
  { n: 10000, pm: 75, t: 1.5 }, R => ({ n: R.pick([5000, 8000, 10000, 12000]), pm: R.pick([50, 75, 100]), t: R.pick([1.2, 1.5, 1.8]) }), p => {
  const Bm = p.n * p.pm / 1000;
  return { enonce: `On doit introduire ${g(p.n)} loups de ${p.pm} g dans des cages. À 20 °C, le TAJ est de ${g(p.t)} %. Comment vérifier qu'il y a bien ${g(p.n)} poissons ?`, etapes: [
    N("Biomasse attendue", Bm, "kg", `${g(p.n)} × ${p.pm} g = <b>${g(Bm)} kg</b>.`, "cheptel"),
    N("Ration journalière attendue", Bm * p.t / 100, "kg/j", `${g(Bm)} × ${g(p.t)} / 100 = <b>${f(Bm * p.t / 100, 2)} kg/j</b>.`, "aliment", { fin: true }),
    TXT("Comment vérifier l'effectif ?", `Distribuer cette ration et observer l'appétit sur quelques jours. Si les poissons consomment moins que ${f(Bm * p.t / 100, 2)} kg/j, la biomasse (aliment consommé / TAJ) et donc l'effectif (biomasse / Pmi) sont plus faibles : c'est la méthode de l'exercice précédent.`, "aliment", { fin: true }),
  ] };
});

// ---------- 15 (III.1)
ex(15, "Série 1 · III.1", E2, "Croissance exponentielle d'un cheptel", "Bn = B0 × (1 + TCJ)ⁿ : chaque jour, la biomasse est multipliée par (1 + TCJ). Sur une année, on enchaîne les facteurs.",
  { b0: 1000, r: 1, b: 100, r1: 1.5, r2: 0.1 }, R => ({ b0: R.pick([500, 1000, 2000]), r: R.pick([0.5, 1, 2]), b: R.pick([50, 100, 200]), r1: R.pick([1, 1.5, 2]), r2: R.pick([0.1, 0.2, 0.3]) }), p => {
  const k = 1 + p.r / 100, y1 = p.b * (1 + p.r1 / 100) ** 365, y2 = y1 * (1 + p.r2 / 100) ** 365;
  return { enonce: `1) Un cheptel de ${g(p.b0)} kg croît de ${g(p.r)} % par jour. Poids dans 1, 2 et 3 jours ? 2) Loi de croissance pour un TCJ de a % par jour. 3) Poids final d'un cheptel de ${p.b} kg (Pmi 5 g) dont le TCJ moyen est de ${g(p.r1)} % la première année puis ${g(p.r2)} % la deuxième.`, etapes: [
    N("Biomasse après 1 jour", p.b0 * k, "kg", `${g(p.b0)} × ${g(k)} = <b>${f(p.b0 * k, 1)} kg</b>.`, "croissance", { fin: true }),
    N("Biomasse après 3 jours", p.b0 * k ** 3, "kg", `${g(p.b0)} × ${g(k)}³ = <b>${f(p.b0 * k ** 3, 1)} kg</b> (et ${f(p.b0 * k * k, 1)} kg après 2 jours).`, "croissance", { fin: true, ind: "On multiplie par (1 + TCJ) chaque jour, pas on ajoute." }),
    TXT("Loi de croissance pour un TCJ de a % par jour", "Bn = B0 × (1 + a/100)ⁿ : croissance exponentielle. TCJ = [(Bn / B0)^(1/n) − 1] × 100.", "croissance"),
    N("Biomasse au bout de la 1ʳᵉ année", y1, "kg", `${p.b} × ${g(1 + p.r1 / 100)}³⁶⁵ = <b>${f(y1, 0)} kg</b>.`, "croissance"),
    N("Biomasse au bout de la 2ᵉ année", y2, "kg", `${f(y1, 0)} × ${g(1 + p.r2 / 100)}³⁶⁵ = <b>${f(y2, 0)} kg</b>.`, "croissance", { fin: true }),
  ] };
});

// ---------- 16 (III.2)
const BANT = [[15, 14.2, 47.4, 48.9, 10, 31.56], [15, 16.9, 48.9, 52.3, 10, 96.79], [15, 15.8, 52.3, 54.6, 10, 73.39], [17, 16.3, 54.6, 61.8, 10, 113.36], [14, 14, 61.8, 69.5, 10, 125.65], [12, 22.3, 76, 84.8, 10, 119.4]];
ex(16, "Série 1 · III.2", E2, "TAJ, TCJ et IC : la relation", "TAJ = aliment par jour / biomasse moyenne ; TCJ = [(Bf / Bi)^(1/n) − 1] × 100 ; IC = aliment / gain. On vérifie IC ≈ TAJ / TCJ.",
  { c: 0 }, R => ({ c: R.int(0, 5) }), p => {
  const [n, T, pi, pf, nb, qa] = BANT[p.c], bi = nb * pi, bf = nb * pf, tcj = ((bf / bi) ** (1 / n) - 1) * 100, tj = qa / n / ((bi + bf) / 2) * 100, ic = qa / (bf - bi);
  return { enonce: `Bantavas (1984), loup. Cas ${p.c + 1} : ${n} jours à ${g(T)} °C, Pi = ${g(pi)} g, Pf = ${g(pf)} g, N = ${nb} poissons, aliment distribué QA = ${g(qa)} g. Calculer le TAJ, le TCJ de la biomasse et l'IC, puis trouver la relation qui les relie.`, etapes: [
    N("Biomasse initiale", bi, "g", `${nb} × ${g(pi)} = <b>${g(bi)} g</b>.`, "cheptel"),
    N("Biomasse finale", bf, "g", `${nb} × ${g(pf)} = <b>${g(bf)} g</b>.`, "cheptel"),
    N("TCJ de la biomasse", tcj, "%/j", `(${g(bf)} / ${g(bi)})^(1/${n}) − 1 = <b>${f(tcj, 3)} %/j</b>.`, "croissance", { fin: true, ind: "TCJ = [(Bn/B0)^(1/n) − 1] × 100." }),
    N("TAJ (sur la biomasse moyenne)", tj, "%/j", `${g(qa)} / ${n} = ${f(qa / n, 2)} g/j ; biomasse moyenne = ${f((bi + bf) / 2, 1)} g ; TAJ = <b>${f(tj, 3)} %/j</b>.`, "aliment", { fin: true, alt: [qa / n / bi * 100], ind: "Aliment par jour / biomasse × 100." }),
    N("Indice de conversion", ic, "", `${g(qa)} / (${g(bf)} − ${g(bi)}) = <b>${f(ic, 2)}</b>.`, "conversion", { fin: true }),
    N("Rapport TAJ / TCJ", tj / tcj, "", `${f(tj, 3)} / ${f(tcj, 3)} = <b>${f(tj / tcj, 2)}</b>, proche de l'IC (${f(ic, 2)}) : <b>IC = TAJ / TCJ</b>.`, "conversion"),
  ], note: "Le TAJ est calculé ici sur la biomasse moyenne de la période ; calculé sur la biomasse initiale (aussi accepté), il est un peu plus fort (à vérifier)." };
});

// ---------- 17 (III.3)
const RAV = [[0.00045, 0.01, 12], [0.01, 0.1, 8], [0.1, 1, 4], [1, 10, 2], [10, 100, 1], [100, 1000, 0.5]];
const duree = (a, b, r) => Math.log(b / a) / Math.log(1 + r / 100);
ex(17, "Série 1 · III.3", E2, "Prévision de croissance du loup", "Durée d'une phase : n = log(P final / P initial) / log(1 + TCJ). On additionne les phases ; le TCJ baisse quand le poisson grossit.",
  { c: [300, 500] }, R => ({ c: R.some(8, 2).sort((a, b) => a - b).map(i => [150, 200, 250, 300, 400, 500, 600, 800][i]) }), p => {
  const d = RAV.map(([a, b, r]) => duree(a, b, r)), a100 = d.slice(0, 5).reduce((s, x) => s + x, 0), tot = a100 + d[5], t = p.c.map(w => a100 + duree(100, w, 0.5));
  return { enonce: `D'après Ravagnan, à 20 °C, le TCJ du loup est de 12 %/j de 0,45 à 10 mg ; 8 % de 10 à 100 mg ; 4 % de 100 mg à 1 g ; 2 % de 1 à 10 g ; 1 % de 10 à 100 g ; 0,5 % de 100 g à 1 kg. 1) Prévoir la croissance de l'entrée en vie trophique à 1 kg. 2) En combien de temps le loup atteint-il ${p.c[0]} g, puis ${p.c[1]} g ?`, etapes: [
    N("Durée de 0,45 à 10 mg", d[0], "j", `log(10 / 0,45) / log(1,12) = <b>${f(d[0], 1)} j</b>.`, "croissance", { ind: "n = log(Pf/Pi) / log(1 + TCJ)." }),
    N("Durée de 10 à 100 g", d[4], "j", `log(10) / log(1,01) = <b>${f(d[4], 1)} j</b>. Les autres phases : ${f(d[1], 1)} ; ${f(d[2], 1)} ; ${f(d[3], 1)} ; ${f(d[5], 1)} j.`, "croissance"),
    N("Durée totale jusqu'à 1 kg", tot, "j", `Somme des 6 phases = <b>${f(tot, 0)} j</b>, soit ${f(tot / 365, 1)} ans.`, "croissance", { fin: true }),
    ...p.c.map((w, k) => N(`Temps pour atteindre ${w} g`, t[k], "j", `Jusqu'à 100 g : ${f(a100, 1)} j ; puis log(${w} / 100) / log(1,005) = ${f(duree(100, w, 0.5), 1)} j ; total <b>${f(t[k], 0)} j</b>.`, "croissance", { fin: true }))],
  };
});

// ---------- 18 (III.4)
const TTEMP = [[12, 0.1], ["15-16", 1], [22, 3], [28, 5]];
ex(18, "Série 1 · III.4", E2, "Effet de la température sur la croissance", "Même formule n = log(Pf/Pi) / log(1 + TCJ) : passer de 1 à 5 %/j divise la durée par près de 5. Sous 10 °C et au-dessus de 32 °C, le poisson ne grandit plus.",
  { a: 1, b: 10 }, R => ({ a: R.pick([1, 2]), b: R.pick([5, 8, 10]) }), p => ({
  enonce: `Pour un loup de 1 à 10 g, le TCJ moyen est négatif sous 10 °C ; 0,1 %/j à 12 °C ; 1 %/j à 15-16 °C ; 3 %/j à 22 °C ; 5 %/j à 28 °C ; négatif au-dessus de 32 °C. En combien de temps un alevin de ${p.a} g atteint-il ${p.b} g dans ces conditions ?`,
  etapes: [...TTEMP.map(([T, r]) => N(`Durée à ${T} °C (${g(r)} %/j)`, duree(p.a, p.b, r), "j", `log(${p.b} / ${p.a}) / log(${g(1 + r / 100)}) = <b>${f(duree(p.a, p.b, r), 0)} j</b>.`, "croissance", { fin: true })),
    TXT("Et sous 10 °C ou au-dessus de 32 °C ?", "Le TCJ est négatif : l'alevin n'atteint jamais la taille visée, il maigrit.", "croissance")] }));

// ---------- 19 (IV.1)
ex(19, "Série 1 · IV.1", F, "Rendement réel de la conversion", "En matière sèche : aliment × (1 − humidité), poisson × (1 − teneur en eau). Rendement réel = MS du poisson / MS de l'aliment. Le reste est excrété.",
  { ic: 2, hg: 11, hp: 75 }, R => ({ ic: R.pick([1.2, 1.5, 1.8, 2, 2.5]), hg: R.pick([8, 10, 11]), hp: R.pick([70, 75, 80]) }), p => {
  const ma = p.ic * (1 - p.hg / 100), mp = 1 - p.hp / 100;
  return { enonce: `Il faut ${g(p.ic)} kg de granulés (${p.hg} % d'eau) pour fabriquer 1 kg de poisson à ${p.hp} % d'eau. Calculer le rendement réel de la conversion.`, etapes: [
    N("Matière sèche de l'aliment", ma, "kg", `${g(p.ic)} × ${g(1 - p.hg / 100)} = <b>${f(ma, 3)} kg</b>.`, "conversion"),
    N("Matière sèche du poisson", mp, "kg", `1 × ${g(1 - p.hp / 100)} = <b>${g(mp)} kg</b>.`, "conversion"),
    N("Rendement apparent (poids frais)", 100 / p.ic, "%", `100 / ${g(p.ic)} = <b>${f(100 / p.ic, 1)} %</b>.`, "conversion"),
    N("Rendement réel (poids sec)", mp / ma * 100, "%", `${g(mp)} / ${f(ma, 3)} = <b>${f(mp / ma * 100, 1)} %</b>.`, "conversion", { fin: true }),
    N("Matière sèche excrétée par kg de poisson", ma - mp, "kg", `${f(ma, 3)} − ${g(mp)} = <b>${f(ma - mp, 3)} kg</b>, soit ${f((ma - mp) / ma * 100, 0)} % de l'aliment sec.`, "azote", { fin: true }),
  ] };
});

// ---------- 20 (IV.2)
ex(20, "Série 1 · IV.2", F, "Indice de conversion de l'azote", "N de l'aliment = aliment × % protéines × 16 %. N du poisson = 1 kg × 25 % MS × 52 % × 16 % = 20,8 g. IC azote = N aliment / N poisson ; déchets = la différence.",
  { pr: 50, ic: 2 }, R => ({ pr: R.pick([40, 44, 47, 50, 52]), ic: R.pick([1.2, 1.5, 1.8, 2]) }), p => {
  const na = p.ic * p.pr / 100 * 0.16 * 1000, np = NPOIS * 1000;
  return { enonce: `Granulé à ${p.pr} % de protéines ; 16 % d'azote dans les protéines ; poisson à 75 % d'eau, avec 52 % de protéines dans le poids sec ; il faut ${g(p.ic)} kg d'aliment pour 1 kg de poisson. Calculer l'indice de conversion de l'azote protéique et sa contrepartie en déchets.`, etapes: [
    N("Azote apporté par l'aliment (pour 1 kg de poisson)", na, "g", `${g(p.ic)} kg × ${g(p.pr / 100)} × 0,16 = <b>${g(na)} g</b>.`, "azote"),
    N("Azote fixé dans 1 kg de poisson", np, "g", `1 000 g × 0,25 × 0,52 × 0,16 = <b>${g(np)} g</b>.`, "azote", { ind: "Poids sec = 25 % ; protéines = 52 % du sec." }),
    N("IC de l'azote", na / np, "", `${g(na)} / ${g(np)} = <b>${f(na / np, 2)}</b>.`, "azote", { fin: true }),
    N("Rendement de l'azote", np / na * 100, "%", `100 / ${f(na / np, 2)} = <b>${f(np / na * 100, 1)} %</b>.`, "azote", { fin: true }),
    N("Azote rejeté par kg de poisson", na - np, "g", `${g(na)} − ${g(np)} = <b>${g(na - np)} g</b>, soit ${f((na - np) / na * 100, 0)} % de l'azote distribué.`, "azote", { fin: true }),
  ] };
});

// ---------- 21 (V.1)
ex(21, "Série 1 · V.1", G, "Productivité théorique en larves sur l'azote", "1 g de matière vivante contient 0,25 × 0,5 × 0,16 = 0,02 g d'azote. Azote disponible → phytoplancton → zooplancton (10 %) → larves (10 %).",
  { a: 0.31, b: 0.01 }, R => ({ a: R.pick([0.2, 0.31, 0.5]), b: R.pick([0.01, 0.02, 0.05]) }), p => {
  const k = 0.25 * 0.5 * 0.16, ph = p.a / k;
  return { enonce: `16 % d'azote dans les protéines ; environ 50 % de protéines dans la matière sèche animale ou végétale ; 75 % d'eau dans les animaux et les végétaux ; rendement trophique phyto-zooplancton et larvaire de 10 %. La teneur en N-NH₃ oscille entre ${g(p.b)} et ${g(p.a)} mg/L. Calculer la productivité théorique en larves.`, etapes: [
    N("Azote dans 1 g de matière vivante", k, "g", `0,25 × 0,5 × 0,16 = <b>${g(k)} g</b> (2 %).`, "azote"),
    N(`Phytoplancton possible avec ${g(p.a)} mg/L de N`, ph, "g/m³", `${g(p.a)} g/m³ / ${g(k)} = <b>${f(ph, 1)} g/m³</b>.`, "primaire"),
    N(`Larves possibles avec ${g(p.a)} mg/L`, ph * 0.01, "g/m³", `${f(ph, 1)} × 10 % (zooplancton) × 10 % (larves) = <b>${f(ph * 0.01, 3)} g/m³</b>.`, "primaire", { fin: true, ind: "Deux transferts à 10 %." }),
    N(`Larves possibles avec ${g(p.b)} mg/L`, p.b / k * 0.01, "g/m³", `${g(p.b)} / ${g(k)} × 0,01 = <b>${f(p.b / k * 0.01, 4)} g/m³</b>.`, "primaire", { fin: true }),
  ], note: "Interprétation : deux transferts trophiques à 10 % (phyto → zooplancton → larves) (à vérifier)." };
});

// ---------- 22 (V.2 I-1, I-2)
ex(22, "Série 1 · V.2 I-1", G, "Biomasse d'une culture de chlorelles", "Volume d'une sphère = 4/3 π r³. Volume d'algues = nombre de cellules × volume d'une cellule ; masse = volume × 1,03 kg/L.",
  { d: 2, n: 40 }, R => ({ d: R.pick([2, 3, 4]), n: R.pick([10, 20, 40]) }), p => {
  const vc = 4 / 3 * PI * (p.d / 2) ** 3, vl = p.n * 1e6 * 1e6 * vc * 1e-15, m = vl * 1.03 * 1000;
  return { enonce: `Les chlorelles sont des sphères de ${p.d} µm de diamètre. Une culture contient environ ${p.n} millions de cellules par mL. Calculer la biomasse par m³ (masse volumique des algues = 1,03 kg/L), puis celle de 1 ha de lagune de 1 m de profondeur.`, etapes: [
    N("Volume d'une cellule", vc, "µm³", `4/3 × π × ${g(p.d / 2)}³ = <b>${f(vc, 3)} µm³</b>.`, "primaire", { ind: "Rayon = diamètre / 2." }),
    N("Volume d'algues dans 1 m³", vl, "L", `${p.n}·10⁶ cellules/mL × 10⁶ mL × ${f(vc, 3)} µm³ = ${f(vl * 1e15, 0)} µm³ ; 1 L = 10¹⁵ µm³ : <b>${f(vl, 4)} L</b>.`, "primaire", { ind: "1 m³ = 10⁶ mL ; 1 L = 10¹⁵ µm³." }),
    N("Biomasse par m³", m, "g/m³", `${f(vl, 4)} L × 1,03 kg/L = <b>${f(m, 1)} g/m³</b>.`, "primaire", { fin: true }),
    N("Biomasse de 1 ha × 1 m", m * 10, "kg", `10 000 m³ × ${f(m, 1)} g = <b>${f(m * 10, 0)} kg</b>.`, "primaire", { fin: true }),
  ], note: "I-2 : la productivité des lagunes peut être dix fois supérieure à cette biomasse ; le support ne précise pas sur quelle durée." };
});

// ---------- 23 (V.2 I-3)
ex(23, "Série 1 · V.2 I-3", G, "Productivité primaire par l'énergie solaire", "Énergie reçue × rendement de la photosynthèse (0,1 %) = énergie fixée. Divisée par l'énergie d'1 g d'algue fraîche, elle donne la masse produite.",
  { h: 2, e: 7, r: 0.1 }, R => ({ h: R.pick([1.5, 2, 2.5]), e: R.pick([6, 7, 8]), r: R.pick([0.1, 0.2]) }), p => {
  const cal = 0.2 * (0.55 * 4.5 + 0.2 * 9 + 0.15 * 4.5), prod = k => k * 10000 * 860 * p.r / 100 / cal / 1000, moy = (p.h + p.e) / 2;
  return { enonce: `Ensoleillement : ${g(p.h)} kW/m²/jour en hiver, ${g(p.e)} kW/m²/jour en été ; 1 kW = 860 Cal. Les algues contiennent 80 % d'eau ; leur matière sèche contient 55 % de protéines (4,5 Cal/g), 20 % de lipides (9 Cal/g) et 15 % de glucides (4,5 Cal/g). Rendement de la photosynthèse : ${g(p.r)} %. Calculer la productivité primaire potentielle de 1 ha de lagune.`, etapes: [
    N("Énergie contenue dans 1 g d'algue fraîche", cal, "Cal", `MS = 0,2 g ; 0,2 × (0,55 × 4,5 + 0,2 × 9 + 0,15 × 4,5) = 0,2 × 4,95 = <b>${g(cal)} Cal</b>.`, "primaire", { ind: "80 % d'eau → 0,2 g de matière sèche." }),
    N("Énergie solaire reçue par 1 ha en hiver", p.h * 10000 * 860, "Cal/j", `${g(p.h)} × 10 000 m² × 860 = <b>${f(p.h * 8.6e6, 0)} Cal/j</b>.`, "energie"),
    N("Production d'algues en hiver", prod(p.h), "kg/j", `${f(p.h * 8.6e6, 0)} × ${g(p.r / 100)} / ${g(cal)} = ${f(prod(p.h) * 1000, 0)} g = <b>${f(prod(p.h), 1)} kg/j</b>.`, "primaire", { fin: true }),
    N("Production d'algues en été", prod(p.e), "kg/j", `${g(p.e)} × 8,6·10⁶ × ${g(p.r / 100)} / ${g(cal)} = <b>${f(prod(p.e), 1)} kg/j</b>.`, "primaire", { fin: true }),
    N("Production sur l'année (ensoleillement moyen)", prod(moy) * 365 / 1000, "t/an", `Moyenne ${g(moy)} kW/m²/j : ${f(prod(moy), 1)} kg/j × 365 = <b>${f(prod(moy) * 365 / 1000, 1)} t/an</b>.`, "primaire", { fin: true }),
  ], note: "Moyenne annuelle : le support donne 4,5 kW/m²/jour (moyenne de 2 et 7) dans la partie II-4." };
});

// ---------- 24 (V.2 I-4)
ex(24, "Série 1 · V.2 I-4", G, "Engrais azoté et phosphoré pour une lagune", "Production → matière sèche (20 %) → protéines (52 %) → azote (16 %) → engrais (÷ teneur). Phosphore = azote / (N/P).",
  { pr: 300, tn: 33, tp: 26, np: 5 }, R => ({ pr: R.pick([100, 200, 300]), tn: R.pick([33, 34]), tp: R.pick([22, 26]), np: R.pick([5, 10]) }), p => {
  const n = p.pr * 0.2 * 0.52 * 0.16, ph = n / p.np;
  return { enonce: `La matière vivante contient 20 % de matière sèche ; la matière sèche 52 % de protéines ; les protéines 16 % d'azote. Quelle quantité d'engrais faut-il pour produire ${p.pr} t par hectare et par an ? Engrais : nitrate d'ammonium (${p.tn} % d'azote) et dihydrogénophosphate de sodium (${p.tp} % de phosphore) ; rapport N/P = ${p.np}.`, etapes: [
    N("Azote contenu dans la production", n, "t", `${p.pr} × 0,2 × 0,52 × 0,16 = <b>${f(n, 3)} t</b>.`, "azote"),
    N("Nitrate d'ammonium", n / (p.tn / 100), "t", `${f(n, 3)} / ${g(p.tn / 100)} = <b>${f(n / (p.tn / 100), 2)} t</b>.`, "azote", { fin: true, ind: "Divise par la teneur en azote." }),
    N("Phosphore nécessaire", ph, "t", `${f(n, 3)} / ${p.np} = <b>${f(ph, 3)} t</b>.`, "azote"),
    N("Dihydrogénophosphate de sodium", ph / (p.tp / 100), "t", `${f(ph, 3)} / ${g(p.tp / 100)} = <b>${f(ph / (p.tp / 100), 2)} t</b>.`, "azote", { fin: true }),
  ] };
});

// ---------- 25 (V.2 II-1, II-2)
ex(25, "Série 1 · V.2 II-1 et II-2", G, "Filtration des coquillages de l'étang de Thau", "Effectif = biomasse / poids moyen ; débit filtré = effectif × débit individuel ; durée = volume / débit. Vitesse dans un canal = débit / section ; puissance = débit / 80 (W, pour 80 m³/h par W).",
  { B: 35000, wo: 40, wm: 15 }, R => ({ B: R.pick([30000, 35000, 40000]), wo: R.pick([30, 40, 50]), wm: R.pick([10, 15, 20]) }), p => {
  const V = 7500e4 * 4, no = p.B * 0.6 * 1e6 / p.wo, nm = p.B * 0.4 * 1e6 / p.wm, qh = (no * 10 + nm * 5) / 1000, qe = (no * 20 + nm * 10) / 1000, v = qh / 3600 / 640;
  return { enonce: `Étang de Thau : 7 500 ha, 4 m de profondeur moyenne. Biomasse de coquillages : ${g(p.B)} t, dont 60 % d'huîtres (${p.wo} g en moyenne) et 40 % de moules (${p.wm} g). Filtration : huître 10 L/h en hiver et 20 L/h en été ; moule 5 à 10 L/h. 1) En combien de temps les coquillages filtrent-ils tout l'étang ? 2) On assimile les coquillages à une pompe installée sur le canal de la bordigue (80 m de large, 8 m de profondeur) ; limite théorique : 80 m³/h par W. Vitesse du courant et puissance de la pompe (en hiver) ?`, etapes: [
    N("Volume de l'étang", V, "m³", `7 500 ha × 10 000 m² × 4 m = <b>${f(V, 0)} m³</b>.`, "cheptel", { ind: "1 ha = 10 000 m²." }),
    N("Nombre d'huîtres", no, "", `${g(p.B * 0.6)} t = ${f(p.B * 0.6 * 1e6, 0)} g ; / ${p.wo} g = <b>${f(no, 0)}</b>.`, "cheptel"),
    N("Débit filtré en hiver", qh, "m³/h", `Huîtres ${f(no, 0)} × 10 L/h + moules ${f(nm, 0)} × 5 L/h = <b>${f(qh, 0)} m³/h</b>.`, "eau"),
    N("Durée pour filtrer l'étang en hiver", V / qh, "h", `${f(V, 0)} / ${f(qh, 0)} = <b>${f(V / qh, 1)} h</b>.`, "eau", { fin: true }),
    N("Durée pour filtrer l'étang en été", V / qe, "h", `Débit doublé : ${f(qe, 0)} m³/h ; ${f(V, 0)} / ${f(qe, 0)} = <b>${f(V / qe, 1)} h</b>.`, "eau", { fin: true }),
    N("Vitesse du courant dans le canal (hiver)", v, "m/s", `${f(qh / 3600, 1)} m³/s / (80 × 8 = 640 m²) = <b>${f(v, 2)} m/s</b>.`, "eau", { fin: true, ind: "v = Q / S, Q en m³/s." }),
    N("Puissance de la pompe (hiver)", qh / 80 / 1000, "kW", `${f(qh, 0)} / 80 = ${f(qh / 80, 0)} W = <b>${f(qh / 80 / 1000, 0)} kW</b>.`, "energie", { fin: true }),
  ], note: "Les questions II-3 à II-5 (énergie des mollusques, surface d'algues, discussion) ne sont pas reprises : le support ne donne pas assez d'éléments pour un corrigé chiffré sûr." };
});

// ===================== Série 2 =====================
// ---------- 26 (S2 ex 1)
ex(26, "Série 2 · exercice 1", B, "Charge, biomasse et effectif d'un bassin à jeun", "Convertir les unités (dam, mm, %). O₂ consommé par m³ et par heure = (C entrée − C sortie) × renouvellement. Charge = O₂ consommé / consommation à jeun d'1 kg (formule en Pmi kg).",
  { L: 60, l: 8, h: 1.25, rem: 80, pm: 80, T: 20, S: 33, ti: 94, to: 63, ren: 225 },
  R => ({ L: R.pick([40, 50, 60]), l: R.pick([5, 8, 10]), h: R.pick([1, 1.25, 1.5]), rem: R.pick([75, 80, 90]), pm: R.pick([50, 80, 120]), T: R.pick([16, 18, 20, 22]), S: R.pick([30, 33, 35]), ti: R.pick([90, 94, 100]), to: R.pick([60, 63, 70]), ren: R.pick([150, 200, 225, 300]) }), p => {
  const V = p.L * p.l * p.h * p.rem / 100, cs = csat(p.T, p.S), ci = cs * p.ti / 100, co = cs * p.to / 100, o = (ci - co) * p.ren / 100, j = jeun(p.pm / 1000, p.T), ch = o * 1000 / j;
  return { enonce: `Bassin parallélépipédique : L = ${g(p.L / 10)} dam, l = ${p.l} m, h = ${g(p.h * 1000)} mm, rempli à ${p.rem} %. Loups de ${p.pm} g, à jeun depuis 24 h. Eau à ${p.T} °C, salinité ${g(p.S / 10)} %. Saturation en O₂ : ${p.ti} % à l'entrée, ${p.to} % à la sortie. Renouvellement : ${p.ren} %/h. Calculer la charge, la biomasse, l'effectif et le débit entrant. Conso O₂ à jeun (mg/kg/h) = 7,5232 × Pmi^−0,23 × T^0,8129 (Pmi en kg).`, etapes: [
    N("Volume d'eau du bassin", V, "m³", `${p.L} × ${p.l} × ${g(p.h)} = ${g(p.L * p.l * p.h)} m³ ; × ${p.rem} % = <b>${g(V)} m³</b>.`, "cheptel", { ind: `${g(p.L / 10)} dam = ${p.L} m ; ${g(p.h * 1000)} mm = ${g(p.h)} m.` }),
    N("Csat", cs, "mg/L", `Salinité ${g(p.S / 10)} % = ${p.S} g/L : (475 − 2,65 × ${p.S}) / (33,5 + ${p.T}) = <b>${f(cs, 3)} mg/L</b>.`, "oxygene", { ind: "Un pourcentage de salinité : 3,3 % = 33 g/L." }),
    N("O₂ consommé par m³ et par heure", o, "g/m³/h", `Entrée ${f(ci, 3)}, sortie ${f(co, 3)} mg/L ; ΔC = ${f(ci - co, 3)} ; × ${g(p.ren / 100)} = <b>${f(o, 3)} g/m³/h</b>.`, "eau"),
    N("Consommation à jeun d'1 kg de loups", j, "mg/kg/h", `7,5232 × ${g(p.pm / 1000)}^−0,23 × ${p.T}^0,8129 = 7,5232 × ${f((p.pm / 1000) ** -0.23, 4)} × ${f(p.T ** 0.8129, 4)} = <b>${f(j, 2)} mg/kg/h</b>.`, "oxygene", { ind: "Pmi en kg." }),
    N("Charge", ch, "kg/m³", `${f(o * 1000, 1)} mg/m³/h / ${f(j, 2)} = <b>${f(ch, 2)} kg/m³</b>.`, "cheptel", { fin: true }),
    N("Biomasse", ch * V, "kg", `${f(ch, 2)} × ${g(V)} = <b>${f(ch * V, 0)} kg</b>.`, "cheptel", { fin: true }),
    N("Effectif", ch * V * 1000 / p.pm, "poissons", `${f(ch * V * 1000, 0)} g / ${p.pm} g = <b>${f(ch * V * 1000 / p.pm, 0)} loups</b>.`, "cheptel", { fin: true }),
    N("Débit entrant", V * p.ren / 100, "m³/h", `${g(p.ren / 100)} × ${g(V)} = <b>${f(V * p.ren / 100, 0)} m³/h</b>.`, "eau", { fin: true }),
  ] };
});

// ---------- cages : partie azote commune (S2 ex 2, S3 ex 2)
function azoteCage(ration, ic, pr, Qh) {
  const na = ration * pr / 100 * 0.16, gain = ration / ic, nr = gain * NPOIS, rej = (na - nr) * 1000 / 24;
  return { na, gain, nr, rej, dC: rej / Qh, etapes: [
    N("Azote apporté par l'aliment", na, "kg/j", `${f(ration, 1)} kg × ${g(pr / 100)} × 0,16 = <b>${f(na, 2)} kg N/j</b>.`, "azote"),
    N("Azote fixé par la croissance", nr, "kg/j", `Croissance = ${f(ration, 1)} / ${g(ic)} = ${f(gain, 1)} kg/j ; × 0,25 × 0,52 × 0,16 = <b>${f(nr, 2)} kg N/j</b>.`, "azote", { ind: "Gain de biomasse = ration / IC." }),
    N("Azote rejeté par heure", rej, "g/h", `(${f(na, 2)} − ${f(nr, 2)}) × 1 000 / 24 = <b>${f(rej, 0)} g/h</b>.`, "azote"),
    N("Hausse de l'azote total à la sortie", rej / Qh, "mg/L", `${f(rej, 0)} g/h / ${f(Qh, 0)} m³/h = <b>${f(rej / Qh, 3)} mg/L</b>.`, "azote", { fin: true, ind: "ΔN = N rejeté / débit." })] };
}

// ---------- 27 (S2 ex 2)
ex(27, "Série 2 · exercice 2", C, "Vitesse minimale du courant et azote rejeté", "O₂ consommé = ration × 350 g/kg. Débit = O₂ / (Csat − seuil) ; v = Q / (côté × profondeur). Azote : (N aliment − N fixé) / débit.",
  { c: 15, h: 8, pm: 95, ch: 40, t: 1.5, T: 21, S: 38, s: 5, v2: 2, ic: 1.4 },
  R => ({ c: R.pick([10, 12, 15]), h: R.pick([6, 8, 10]), pm: R.pick([80, 95, 120]), ch: R.pick([30, 40, 50]), t: R.pick([1.2, 1.5, 1.8]), T: R.pick([19, 21, 23]), S: R.pick([35, 38]), s: 5, v2: R.pick([1.5, 2, 2.5]), ic: R.pick([1.2, 1.4, 1.6]) }), p => {
  const V = p.c * p.c * p.h, Bm = V * p.ch, ra = Bm * p.t / 100, o = ra * K / 24, cs = csat(p.T, p.S), Q = o / (cs - p.s), Sx = p.c * p.h, v = Q / 3600 / Sx, Q2 = p.v2 / 100 * Sx * 3600, az = azoteCage(ra, p.ic, 44, Q2);
  return { enonce: `Cage de ${p.c} m de côté et ${p.h} m de profondeur ; loups de ${p.pm} g à ${p.ch} kg/m³, nourris à satiété, TAJ = ${g(p.t)} %. Eau à ${p.T} °C, ${p.S} g/L, saturée. 1) Vitesse minimale du courant pour garder plus de ${p.s} mg/L à la sortie ? 2) Pour un courant de ${g(p.v2)} cm/s, hausse moyenne de l'azote total à la sortie, avec IC = ${g(p.ic)}. Granulé : 44 % de protéines. Poisson : 75 % d'eau, 52 % de protéines dans la MS. 16 % d'azote dans les protéines. Les deux questions sont indépendantes.`, etapes: [
    N("Biomasse", Bm, "kg", `${p.c} × ${p.c} × ${p.h} = ${V} m³ ; × ${p.ch} = <b>${g(Bm)} kg</b>.`, "cheptel"),
    N("Ration journalière", ra, "kg/j", `${g(Bm)} × ${g(p.t)} / 100 = <b>${f(ra, 1)} kg/j</b>.`, "aliment"),
    N("O₂ consommé par heure", o, "g/h", `${f(ra, 1)} × 350 / 24 = <b>${f(o, 0)} g/h</b>.`, "oxygene"),
    N("Csat", cs, "mg/L", `(475 − 2,65 × ${p.S}) / (33,5 + ${p.T}) = <b>${f(cs, 3)} mg/L</b>.`, "oxygene"),
    N("Débit d'eau nécessaire", Q, "m³/h", `${f(o, 0)} / (${f(cs, 3)} − ${p.s}) = <b>${f(Q, 0)} m³/h</b> = ${f(Q / 3600, 3)} m³/s.`, "eau"),
    N("Vitesse minimale du courant", v * 100, "cm/s", `Section = ${p.c} × ${p.h} = ${Sx} m² ; ${f(Q / 3600, 3)} / ${Sx} = ${f(v, 4)} m/s = <b>${f(v * 100, 2)} cm/s</b>.`, "eau", { fin: true, ind: "La section traversée : côté × profondeur." }),
    N(`Débit à ${g(p.v2)} cm/s`, Q2, "m³/h", `${g(p.v2 / 100)} m/s × ${Sx} m² × 3 600 = <b>${f(Q2, 0)} m³/h</b>.`, "eau"),
    ...az.etapes,
  ] };
});

// ---------- 28 (S2 ex 3)
ex(28, "Série 2 · exercice 3", A, "Pompe, électricité et coût de production", "Production × IC = aliment ; × 350 g/kg = O₂ ; / (Csat − seuil) = volume d'eau ; / 31 536 000 s = débit ; P = 17 × Q × Hmt ; coût total = aliment / 50 %.",
  { pr: 1500, T: 20, S: 38, ic: 1.7, hmt: 1.5, pa: 1.2, pe: 0.13 },
  R => ({ pr: R.pick([500, 1000, 1500]), T: R.pick([18, 20, 22]), S: R.pick([35, 38]), ic: R.pick([1.5, 1.7, 2]), hmt: R.pick([1, 1.5, 2]), pa: R.pick([1, 1.2, 1.5]), pe: R.pick([0.1, 0.13, 0.15]) }), p => {
  const al = p.pr * p.ic, o = al * 0.35, cs = csat(p.T, p.S), vol = o * 1e6 / (cs - 4.5), Q = vol / AN, P = 17 * Q * p.hmt, kwh = P * 8760, ca = al * 1000 * p.pa, ce = kwh * p.pe, tot = ca / 0.5;
  return { enonce: `Grossissement de loups en bassins à terre : ${g(p.pr)} t par an, eau à ${p.T} °C, ${p.S} g/L, saturée. IC = ${g(p.ic)} ; [O₂] seuil = 4,5 mg/L ; Hmt = ${g(p.hmt)} m ; aliment ${f(p.pa, 2)} €/kg ; électricité ${f(p.pe, 2)} €/kWh ; P(kW) = 17 × Q × Hmt (Q en m³/s). Calculer la puissance moyenne de la pompe, les charges annuelles en aliment et en électricité, et le coût de production d'1 kg (l'aliment représente environ 50 % du coût total).`, etapes: [
    N("Aliment par an", al, "t", `${g(p.pr)} × ${g(p.ic)} = <b>${f(al, 0)} t</b>.`, "conversion"),
    N("O₂ consommé par an", o, "t", `${f(al, 0)} × 0,35 = <b>${f(o, 1)} t</b>.`, "oxygene"),
    N("Csat", cs, "mg/L", `(475 − 2,65 × ${p.S}) / ${f(33.5 + p.T, 1)} = <b>${f(cs, 3)} mg/L</b>.`, "oxygene"),
    N("Débit moyen", Q, "m³/s", `Volume = ${f(o, 1)}·10⁶ g / (${f(cs, 3)} − 4,5) = ${f(vol, 0)} m³/an ; / 31 536 000 s = <b>${f(Q, 3)} m³/s</b>.`, "eau", { ind: "1 t = 10⁶ g ; 1 mg/L = 1 g/m³." }),
    N("Puissance moyenne de la pompe", P, "kW", `17 × ${f(Q, 3)} × ${g(p.hmt)} = <b>${f(P, 1)} kW</b>.`, "energie", { fin: true }),
    N("Charge annuelle en aliment", ca, "€", `${f(al * 1000, 0)} kg × ${f(p.pa, 2)} = <b>${f(ca, 0)} €</b>.`, "energie", { fin: true }),
    N("Charge annuelle en électricité", ce, "€", `${f(P, 1)} kW × 8 760 h = ${f(kwh, 0)} kWh ; × ${f(p.pe, 2)} = <b>${f(ce, 0)} €</b>.`, "energie", { fin: true, ind: "Une année = 8 760 h." }),
    N("Coût de production d'1 kg", tot / (p.pr * 1000), "€/kg", `Coût total = ${f(ca, 0)} / 0,5 = ${f(tot, 0)} € ; / ${f(p.pr * 1000, 0)} kg = <b>${f(tot / (p.pr * 1000), 2)} €/kg</b>.`, "energie", { fin: true }),
  ] };
});

// ---------- cage avec courant donné (S2 ex 4, S3 ex 2)
function cageCourant(p) {
  const V = p.c * p.c * p.h, Bm = V * p.ch, t = taj(p.pm, p.T), ra = Bm * t / 100, o = ra * K / 24, Sx = p.c * p.h, Q = p.v / 100 * Sx * 3600, cs = csat(p.T, p.S), dC = o / Q, co = Math.max(0, cs - dC), l = ligneRation(p.pm);
  const bon = co >= 4.5 ? 0 : co >= 1 ? 1 : 2;
  return { ra, Sx, etapes: [
    N("Biomasse", Bm, "kg", `${p.c} × ${p.c} × ${p.h} = ${V} m³ ; × ${p.ch} = <b>${g(Bm)} kg</b>.`, "cheptel"),
    N("TAJ (table de rationnement)", t, "%/j", `Ligne ${l[0]}, colonne ${p.T} °C : <b>${g(t)} %</b>.`, "aliment", { tol: 0, ind: "Le Pmi donne la ligne, la température la colonne." }),
    N("O₂ consommé par heure", o, "g/h", `Ration = ${g(Bm)} × ${g(t)} % = ${f(ra, 1)} kg/j ; × 350 / 24 = <b>${f(o, 0)} g/h</b>.`, "oxygene"),
    N("Débit traversant la cage", Q, "m³/h", `${g(p.v / 100)} m/s × (${p.c} × ${p.h} = ${Sx} m²) × 3 600 = <b>${f(Q, 0)} m³/h</b>.`, "eau", { ind: "Q = v × S, v en m/s." }),
    N("Csat", cs, "mg/L", `(475 − 2,65 × ${p.S}) / (33,5 + ${p.T}) = <b>${f(cs, 3)} mg/L</b>.`, "oxygene"),
    N("O₂ à la sortie de la cage", co, "g/m³", co > 0 ? `Baisse = ${f(o, 0)} / ${f(Q, 0)} = ${f(dC, 3)} g/m³ ; ${f(cs, 3)} − ${f(dC, 3)} = <b>${f(co, 2)} g/m³</b>.` : `La baisse (${f(dC, 2)} g/m³) dépasse Csat : l'oxygène est épuisé avant la sortie, <b>0 g/m³</b>.`, "eau", { fin: true }),
    CH("Cette concentration est-elle suffisante ?", ["Oui, au-dessus du seuil de confort (4,5 mg/L)", "Sous le confort : croissance ralentie, stress", "Sous le seuil létal (1 mg/L) : mortalité"], bon,
      ["Au-dessus de 4,5 mg/L, la croissance est assurée.", "Entre 1 et 4,5 mg/L : croissance réduite, sensibilité aux maladies. Réduire la ration ou la charge, aérer.", "Sous 1 mg/L : risque de mortalité massive. Arrêter de nourrir, baisser la charge, aérer ou oxygéner, déplacer la cage vers plus de courant."][bon], "oxygene", { fin: true }),
  ] };
}

// ---------- 29 (S2 ex 4)
ex(29, "Série 2 · exercice 4", C, "Oxygène à la sortie d'une cage", "TAJ lu dans la table → ration → O₂ (× 350 / 24). Débit = v × section. O₂ sortie = Csat − O₂ consommé / débit. Comparer aux seuils 4,5 et 1 mg/L.",
  { c: 10, h: 6, pm: 120, ch: 45, T: 23, S: 35, v: 0.5 },
  R => ({ c: R.pick([10, 12, 15]), h: R.pick([6, 8]), pm: R.pick([60, 80, 120, 200, 300]), ch: R.pick([20, 30, 45]), T: R.pick([17, 19, 21, 23, 25]), S: 35, v: R.pick([0.5, 1, 2, 3]) }), p => {
  const c = cageCourant(p);
  return { enonce: `Cage de ${p.c} m de côté et ${p.h} m de profondeur ; loups de ${p.pm} g à ${p.ch} kg/m³. Eau à ${p.T} °C, ${p.S} g/L ; courant de ${g(p.v)} cm/s. [O₂] seuil de confort = 4,5 mg/L ; seuil létal = 1 mg/L. Utiliser la table de rationnement du loup. Calculer la concentration en O₂ à la sortie. Est-elle suffisante ?`, etapes: c.etapes };
});

// ---------- 30 (S2 ex 6)
ex(30, "Série 2 · exercice 6", D, "Panne de pompe : durée de vie, oxygène pur et ammoniac", "Débit = O₂ consommé / (C entrée − C sortie). En panne : O₂ disponible = (C moyenne − 1) × volume ; durée = disponible / consommation. Oxygène pur : débit = besoin / efficacité. AAT = 3 % de l'aliment.",
  { L: 20, l: 3, h: 1.25, ut: 75, pm: 75, ch: 30, t: 1.5, T: 21, S: 35 },
  R => ({ L: R.pick([15, 20, 25]), l: R.pick([2, 3, 4]), h: R.pick([1, 1.25, 1.5]), ut: R.pick([75, 80, 90]), pm: R.pick([50, 75, 100]), ch: R.pick([20, 30, 40]), t: R.pick([1.2, 1.5, 2]), T: R.pick([18, 21, 24]), S: R.pick([35, 38]) }), p => {
  const V = p.L * p.l * p.h * p.ut / 100, Bm = V * p.ch, ra = Bm * p.t / 100, o = ra * K / 24, cs = csat(p.T, p.S), dC = 0.2 * cs, Q = o / dC,
    dispo = (0.8 * cs - 1) * V, dur = dispo / o, inj = o / 0.2, lmin = inj / 1.429 / 60, aat = ra * 0.03 * 1000 / 24, tA = 2 * V / aat;
  return { enonce: `Bassin en circuit ouvert : L = ${p.L} m, l = ${g(p.l / 10)} dam, h = ${g(p.h * 1000)} mm ; volume utile = ${p.ut} % du volume total. Poissons de ${p.pm} g à ${p.ch} kg/m³, nourris à ${g(p.t)} % de la biomasse par jour. Eau à ${p.T} °C, salinité ${g(p.S / 10)} %, O₂ à 100 % de saturation à l'entrée ; O₂ moyen dans le bassin = O₂ en sortie = 80 % de la saturation ; pH 8,3. 1) Débit et taux de renouvellement. 2) Les pompes tombent en panne 1 h 30 après l'unique repas : durée de vie probable (seuil létal 1 ppm) ? 3) Masse d'O₂ à apporter par heure. 4) Diffuseurs d'O₂ pur microporeux (5 L/min au plus, efficacité 20 %) : débit d'O₂ et nombre de diffuseurs. 5) L'AAT rejeté vaut environ 3 % de l'aliment ingéré ; seuil létal 2 ppm à pH ≥ 8,2 : en combien de temps est-il atteint ?`, etapes: [
    N("Volume utile", V, "m³", `${p.L} × ${p.l} × ${g(p.h)} = ${g(p.L * p.l * p.h)} m³ ; × ${p.ut} % = <b>${g(V)} m³</b>.`, "cheptel", { ind: `${g(p.l / 10)} dam = ${p.l} m ; ${g(p.h * 1000)} mm = ${g(p.h)} m.` }),
    N("O₂ consommé par heure", o, "g/h", `Biomasse = ${g(V)} × ${p.ch} = ${g(Bm)} kg ; ration = ${f(ra, 2)} kg/j ; × 350 / 24 = <b>${f(o, 1)} g/h</b>.`, "oxygene"),
    N("Csat", cs, "mg/L", `(475 − 2,65 × ${p.S}) / (33,5 + ${p.T}) = <b>${f(cs, 3)} mg/L</b>.`, "oxygene"),
    N("Débit entrant", Q, "m³/h", `ΔC = 100 % − 80 % = 20 % de Csat = ${f(dC, 3)} g/m³ ; Q = ${f(o, 1)} / ${f(dC, 3)} = <b>${f(Q, 1)} m³/h</b>.`, "eau", { fin: true }),
    N("Taux de renouvellement", Q / V * 100, "%/h", `${f(Q, 1)} / ${g(V)} × 100 = <b>${f(Q / V * 100, 0)} %/h</b>.`, "eau", { fin: true }),
    N("Durée de vie en panne", dur * 60, "min", `O₂ disponible = (0,8 × ${f(cs, 3)} − 1) × ${g(V)} = ${f(dispo, 1)} g ; / ${f(o, 1)} g/h = ${f(dur, 2)} h = <b>${f(dur * 60, 0)} min</b>.`, "eau", { fin: true, ind: "On part de la concentration moyenne (80 %) et on descend jusqu'à 1 ppm." }),
    N("Masse d'O₂ à apporter par heure", o, "g/h", `Il faut couvrir toute la consommation : <b>${f(o, 1)} g/h</b>.`, "oxygene", { fin: true }),
    N("O₂ pur à injecter", lmin, "L/min", `Efficacité 20 % : ${f(o, 1)} / 0,2 = ${f(inj, 0)} g/h ; / 1,429 g/L = ${f(inj / 1.429, 0)} L/h = <b>${f(lmin, 1)} L/min</b>.`, "energie", { fin: true, ind: "Masse volumique de l'O₂ : 1,429 g/L." }),
    N("Nombre de diffuseurs", ceil(lmin / 5), "diffuseurs", `${f(lmin, 1)} / 5 = ${f(lmin / 5, 2)} → <b>${ceil(lmin / 5)} diffuseurs</b> (on arrondit au-dessus).`, "energie", { fin: true, tol: 0 }),
    N("Temps pour atteindre 2 ppm d'AAT", tA, "h", `AAT = 3 % × ${f(ra, 2)} kg/j = ${f(ra * 30, 0)} g/j = ${f(aat, 2)} g/h. Seuil : 2 g/m³ × ${g(V)} = ${g(2 * V)} g ; ${g(2 * V)} / ${f(aat, 2)} = <b>${f(tA, 1)} h</b>.`, "azote", { fin: true }),
  ], note: "Hypothèses : l'AAT part de zéro et s'accumule au rythme moyen de la journée ; masse volumique de l'O₂ prise à 1,429 g/L (à vérifier)." };
});

// ---------- 31 (S2 ex 7)
const LOTS = [[101.2, 500, 21, 124.72, 7, 27873], [100.5, 500, 21, 172.29, 2, 67305], [99.8, 500, 21, 171.09, 9, 50190], [102.4, 500, 21, 172, 12, 84714]];
const bilanLot = ([pi, n, j, pf, m, qa]) => { const bi = pi * n / 1000, bf = pf * (n - m) / 1000; return { bi, bf, tcj: ((bf / bi) ** (1 / j) - 1) * 100, tci: ((pf / pi) ** (1 / j) - 1) * 100, tj: qa / 1000 / j / ((bi + bf) / 2) * 100, mort: m / n * 100, ic: qa / 1000 / (bf - bi) }; };
ex(31, "Série 2 · exercice 7", E2, "Trouver le TAJ optimal (tilapias)", "Biomasse finale = Pmi final × survivants. TCJ = [(Bf/Bi)^(1/n) − 1] × 100. IC = aliment / gain. Le meilleur TAJ donne la même croissance avec l'IC le plus bas.",
  { l: 2 }, R => ({ l: R.int(0, 3) }), p => {
  const b = bilanLot(LOTS[p.l]), [pi, n, j, pf, m, qa] = LOTS[p.l], tous = LOTS.map(bilanLot), best = tous.reduce((k, x, i) => x.ic < tous[k].ic ? i : k, 0);
  return { enonce: `Quatre lots de 500 tilapias (≈ 100 g) à 27 °C pendant 21 jours. Lot 1 : 101,2 → 124,72 g, 7 morts, 27 873 g d'aliment. Lot 2 : 100,5 → 172,29 g, 2 morts, 67 305 g. Lot 3 : 99,8 → 171,09 g, 9 morts, 50 190 g. Lot 4 : 102,4 → 172 g, 12 morts, 84 714 g. Pour chaque lot : TCJ de la biomasse et individuel, TAJ moyen, mortalité, IC (ici le détail du lot ${p.l + 1}). Quel TAJ est optimal ?`, etapes: [
    N(`Lot ${p.l + 1} : biomasse initiale`, b.bi, "kg", `${g(pi)} × ${n} = <b>${f(b.bi, 2)} kg</b>.`, "cheptel"),
    N(`Lot ${p.l + 1} : biomasse finale`, b.bf, "kg", `${g(pf)} × ${n - m} survivants = <b>${f(b.bf, 2)} kg</b>.`, "cheptel", { ind: "Seuls les survivants comptent." }),
    N(`Lot ${p.l + 1} : TCJ de la biomasse`, b.tcj, "%/j", `(${f(b.bf, 2)} / ${f(b.bi, 2)})^(1/21) − 1 = <b>${f(b.tcj, 3)} %/j</b>.`, "croissance", { fin: true }),
    N(`Lot ${p.l + 1} : TCJ individuel`, b.tci, "%/j", `(${g(pf)} / ${g(pi)})^(1/21) − 1 = <b>${f(b.tci, 3)} %/j</b>.`, "croissance", { fin: true }),
    N(`Lot ${p.l + 1} : TAJ moyen`, b.tj, "%/j", `${g(qa / 1000)} kg / 21 j = ${f(qa / 1000 / 21, 3)} kg/j ; biomasse moyenne ${f((b.bi + b.bf) / 2, 2)} kg ; <b>${f(b.tj, 2)} %/j</b>.`, "aliment", { fin: true, alt: [qa / 1000 / 21 / b.bi * 100] }),
    N(`Lot ${p.l + 1} : mortalité`, b.mort, "%", `${m} / ${n} = <b>${f(b.mort, 1)} %</b>.`, "cheptel", { fin: true }),
    N(`Lot ${p.l + 1} : IC`, b.ic, "", `${g(qa / 1000)} / (${f(b.bf, 2)} − ${f(b.bi, 2)}) = <b>${f(b.ic, 2)}</b>.`, "conversion", { fin: true }),
    CH("Quel lot a le TAJ optimal ?", LOTS.map((_, i) => `Lot ${i + 1}`), best, `IC : ${tous.map((x, i) => `lot ${i + 1} = ${f(x.ic, 2)}`).join(" ; ")}. Le lot ${best + 1} grandit autant que les lots les plus nourris avec l'IC le plus bas (TAJ ≈ ${f(tous[best].tj, 1)} %/j) : c'est le plus rentable.`, "conversion", { fin: true }),
  ] };
});

// ---------- 32 (S2 ex 8)
ex(32, "Série 2 · exercice 8", D, "Aérer un bassin de truites", "C entrée nécessaire = seuil + O₂ consommé / débit ; si elle dépasse Csat, il manque (consommation − ce que l'eau apporte jusqu'au seuil). Air : 1,293 × 0,232 kg d'O₂ par m³ ; débit d'air = besoin / (O₂ par m³ × efficacité).",
  { L: 50, l: 5, h: 1.5, rem: 90, pm: 90, ch: 60, t: 1.6, fcr: 1.1, T: 13, S: 0.6, ren: 150 },
  R => ({ L: R.pick([40, 50]), l: R.pick([4, 5]), h: R.pick([1.2, 1.5]), rem: R.pick([80, 90]), pm: R.pick([60, 90, 120]), ch: R.pick([50, 60, 70]), t: R.pick([1.4, 1.6, 1.8]), fcr: R.pick([1, 1.1, 1.2]), T: R.pick([11, 13, 15]), S: R.pick([0, 0.6]), ren: R.pick([100, 150]) }), p => {
  const V = p.L * p.l * p.h * p.rem / 100, Bm = V * p.ch, ra = Bm * p.t / 100, o = ra * K / 24, Q = V * p.ren / 100, ci = 6.5 + o / Q, cs = csat(p.T, p.S),
    apport = (cs - 6.5) * Q, bes = Math.max(0, o - apport), oair = 1.293 * 0.232 * 1000, air = bes / (oair * 0.15), az = azoteCage(ra, p.fcr, 44, Q);
  return { enonce: `Bassin de ${p.L} × ${p.l} × ${g(p.h)} m rempli à ${p.rem} %. Truites AEC de ${p.pm} g à ${p.ch} kg/m³ ; TAJ = ${g(p.t)} % ; FCR = ${g(p.fcr)}. Eau à ${p.T} °C, ${g(p.S)} g/L, saturée à l'entrée ; renouvellement ${p.ren} %/h. L'O₂ à la sortie doit rester au-dessus de 6,5 ppm. 1) O₂ nécessaire à l'entrée ? Est-ce possible ? 2) Diffuseurs d'air en céramique (20 L/min, efficacité 15 %) : besoin en O₂ (g/h), débit d'air, nombre de diffuseurs. 3) Granulé à 44 % de protéines, truite à 75 % d'eau et 52 % de protéines dans la MS, 16 % d'azote : concentration en azote total à la sortie.`, etapes: [
    N("Volume d'eau", V, "m³", `${p.L} × ${p.l} × ${g(p.h)} × ${g(p.rem / 100)} = <b>${g(V)} m³</b>.`, "cheptel"),
    N("O₂ consommé par heure", o, "g/h", `Biomasse = ${g(V)} × ${p.ch} = ${g(Bm)} kg ; ration = ${f(ra, 1)} kg/j ; × 350 / 24 = <b>${f(o, 0)} g/h</b>.`, "oxygene"),
    N("Débit", Q, "m³/h", `${g(p.ren / 100)} × ${g(V)} = <b>${g(Q)} m³/h</b>.`, "eau"),
    N("O₂ nécessaire à l'entrée", ci, "mg/L", `6,5 + ${f(o, 0)} / ${g(Q)} = 6,5 + ${f(o / Q, 2)} = <b>${f(ci, 2)} mg/L</b>.`, "eau", { fin: true }),
    N("Csat de l'eau disponible", cs, "mg/L", `(475 − 2,65 × ${g(p.S)}) / (33,5 + ${p.T}) = <b>${f(cs, 2)} mg/L</b>.`, "oxygene"),
    CH("Cette concentration d'entrée est-elle possible ?", ["Oui", "Non"], ci <= cs ? 0 : 1, ci <= cs ? `${f(ci, 2)} ≤ Csat (${f(cs, 2)}) : l'eau suffit.` : `${f(ci, 2)} > Csat (${f(cs, 2)}) : impossible sans apport d'O₂, il faut aérer.`, "oxygene", { fin: true }),
    N("Besoin en O₂ à apporter", bes, "g/h", `L'eau apporte (${f(cs, 2)} − 6,5) × ${g(Q)} = ${f(apport, 0)} g/h ; il manque ${f(o, 0)} − ${f(apport, 0)} = <b>${f(bes, 0)} g/h</b>.`, "oxygene", { fin: true }),
    N("Débit d'air", air, "m³/h", `1 m³ d'air porte 1,293 × 0,232 = ${f(oair, 0)} g d'O₂ ; efficacité 15 % : ${f(bes, 0)} / (${f(oair, 0)} × 0,15) = <b>${f(air, 1)} m³/h</b> (${f(air * 1000 / 60, 0)} L/min).`, "energie", { fin: true }),
    N("Nombre de diffuseurs", ceil(air * 1000 / 60 / 20), "diffuseurs", `${f(air * 1000 / 60, 0)} / 20 = ${f(air * 1000 / 60 / 20, 2)} → <b>${ceil(air * 1000 / 60 / 20)} diffuseurs</b>.`, "energie", { fin: true, tol: 0 }),
    ...az.etapes.map(s => s.fin ? { ...s, q: "Concentration en azote total à la sortie" } : s),
  ], note: "La teneur de l'air en O₂ (1,293 kg/m³ × 23,2 %) vient du cours de physico-chimie (aérateurs) ; l'entrée ne contient pas d'azote (à vérifier)." };
});

// ===================== Série 3 =====================
// ---------- 33 (S3 ex 1)
ex(33, "Série 3 · exercice 1", B, "Bassin à jeun : charge, biomasse et pompe", "Charge = O₂ consommé par m³ et par heure / consommation à jeun d'1 kg. Biomasse sur le volume d'eau (taux de remplissage). P(kW) = 17 × Q (m³/s) × Hmt.",
  { L: 35, l: 8, h: 1, pm: 30, T: 20, ci: 7.42, co: 4.2, ren: 300, rem: 80, hmt: 2.1 },
  R => ({ L: R.pick([25, 35, 40]), l: R.pick([5, 8]), h: R.pick([1, 1.2]), pm: R.pick([20, 30, 50]), T: R.pick([16, 18, 20, 22]), ci: R.pick([7, 7.42, 8]), co: R.pick([4, 4.2, 5]), ren: R.pick([200, 300]), rem: R.pick([80, 90]), hmt: R.pick([1.5, 2.1, 3]) }), p => {
  const j = jeun(p.pm / 1000, p.T), o = (p.ci - p.co) * p.ren / 100, ch = o * 1000 / j, V = p.L * p.l * p.h * p.rem / 100, Qs = V * p.ren / 100 / 3600;
  return { enonce: `Bassin de ${p.L} × ${p.l} × ${g(p.h)} m ; loups de ${p.pm} g à jeun depuis 24 h ; eau à ${p.T} °C ; O₂ ${g(p.ci)} g/m³ à l'entrée, ${g(p.co)} g/m³ à la sortie ; renouvellement ${p.ren} %/h. 1) Charge. 2) Biomasse (bassin rempli à ${p.rem} %). 3) Effectif. 4) Hmt = ${g(p.hmt)} mCE : puissance de la pompe. Conso O₂ à jeun (mg/kg/h) = 7,5232 × Pmi^−0,23 × T^0,8129 (Pmi en kg) ; P(kW) = 17 × Q × Hmt.`, etapes: [
    N("Consommation à jeun d'1 kg", j, "mg/kg/h", `7,5232 × ${g(p.pm / 1000)}^−0,23 × ${p.T}^0,8129 = <b>${f(j, 2)} mg/kg/h</b>.`, "oxygene", { ind: "Pmi en kg." }),
    N("O₂ consommé par m³ et par heure", o, "g/m³/h", `(${g(p.ci)} − ${g(p.co)}) × ${g(p.ren / 100)} = <b>${f(o, 2)} g/m³/h</b>.`, "eau"),
    N("Charge", ch, "kg/m³", `${f(o * 1000, 0)} / ${f(j, 2)} = <b>${f(ch, 2)} kg/m³</b>.`, "cheptel", { fin: true }),
    N("Biomasse", ch * V, "kg", `Volume d'eau = ${p.L} × ${p.l} × ${g(p.h)} × ${g(p.rem / 100)} = ${g(V)} m³ ; × ${f(ch, 2)} = <b>${f(ch * V, 0)} kg</b>.`, "cheptel", { fin: true }),
    N("Effectif", ch * V * 1000 / p.pm, "poissons", `${f(ch * V * 1000, 0)} / ${p.pm} = <b>${f(ch * V * 1000 / p.pm, 0)} loups</b>.`, "cheptel", { fin: true }),
    N("Puissance de la pompe", 17 * Qs * p.hmt, "kW", `Q = ${g(p.ren / 100)} × ${g(V)} = ${g(V * p.ren / 100)} m³/h = ${f(Qs, 4)} m³/s ; 17 × ${f(Qs, 4)} × ${g(p.hmt)} = <b>${f(17 * Qs * p.hmt, 2)} kW</b>.`, "energie", { fin: true, ind: "Q en m³/s." }),
  ] };
});

// ---------- 34 (S3 ex 2)
ex(34, "Série 3 · exercice 2", C, "Cage : oxygène en sortie et azote rejeté", "Même démarche que l'exercice 4 de la série 2, puis le bilan d'azote avec le débit du nouveau courant.",
  { c: 12, h: 6, pm: 80, ch: 50, T: 23, S: 35, v: 0.6, v2: 1.8, ic: 1.4 },
  R => ({ c: R.pick([10, 12, 15]), h: R.pick([6, 8]), pm: R.pick([60, 80, 120, 200]), ch: R.pick([30, 40, 50]), T: R.pick([19, 21, 23, 25]), S: 35, v: R.pick([0.6, 1, 2]), v2: R.pick([1.5, 1.8, 2.5]), ic: R.pick([1.2, 1.4, 1.6]) }), p => {
  const c = cageCourant(p), Q2 = p.v2 / 100 * c.Sx * 3600, az = azoteCage(c.ra, p.ic, 44, Q2);
  return { enonce: `Cage de ${p.c} m de côté et ${p.h} m de profondeur ; loups de ${p.pm} g à ${p.ch} kg/m³ ; eau à ${p.T} °C et ${p.S} g/L ; courant de ${g(p.v)} cm/s. Table de rationnement du loup. 1) O₂ à la sortie ; est-ce suffisant, quels risques, que proposer ? 2) Pour ${g(p.v2)} cm/s, hausse moyenne de l'azote total à la sortie avec IC = ${g(p.ic)}. Granulé à 44 % de protéines ; poisson à 75 % d'eau et 52 % de protéines dans la MS ; 16 % d'azote dans les protéines.`, etapes: [
    ...c.etapes,
    N(`Débit à ${g(p.v2)} cm/s`, Q2, "m³/h", `${g(p.v2 / 100)} × ${c.Sx} × 3 600 = <b>${f(Q2, 0)} m³/h</b>.`, "eau"),
    ...az.etapes,
  ] };
});

// ---------- 35 (S3 ex 3)
ex(35, "Série 3 · exercice 3", F, "Pisciculture de truites et rejet d'azote", "N aliment = production × IC × % protéines × 16 %. N poisson = production × 0,0208. Rejet = différence. Débit minimal = rejet annuel / (0,1 g/m³ × 31 536 000 s).",
  { pr: 50, ic: 1.2, pt: 47, q: 1.2 }, R => ({ pr: R.pick([30, 50, 80]), ic: R.pick([1.1, 1.2, 1.4]), pt: R.pick([44, 47, 50]), q: R.pick([0.8, 1.2, 1.5]) }), p => {
  const na = p.pr * p.ic * p.pt / 100 * 0.16, np = p.pr * NPOIS, rej = na - np, qm = rej * 1e6 / 0.1 / AN;
  return { enonce: `Pisciculture de ${p.pr} t de truites AEC par an en circuit ouvert. Source : ${g(p.q)} m³/s à l'étiage, 12 °C, saturée, sans azote. 16 % d'azote dans les protéines ; poisson à 75 % d'eau et 52 % de protéines dans la MS ; IC = ${g(p.ic)} ; granulé à ${p.pt} % de protéines. 1) IC de l'azote et rendement. 2) Azote total rejeté par an. 3) Débit minimal pour rester sous 0,1 mg/L d'azote total en sortie. La source suffit-elle ?`, etapes: [
    N("Azote distribué par an", na, "t", `${p.pr} × ${g(p.ic)} = ${g(p.pr * p.ic)} t d'aliment ; × ${g(p.pt / 100)} × 0,16 = <b>${f(na, 3)} t</b>.`, "azote"),
    N("Azote fixé dans les poissons", np, "t", `${p.pr} × 0,25 × 0,52 × 0,16 = <b>${f(np, 3)} t</b>.`, "azote"),
    N("IC de l'azote", na / np, "", `${f(na, 3)} / ${f(np, 3)} = <b>${f(na / np, 2)}</b>.`, "azote", { fin: true }),
    N("Rendement de l'azote", np / na * 100, "%", `100 / ${f(na / np, 2)} = <b>${f(np / na * 100, 1)} %</b>.`, "azote", { fin: true }),
    N("Azote rejeté par an", rej, "t", `${f(na, 3)} − ${f(np, 3)} = <b>${f(rej, 3)} t</b>.`, "azote", { fin: true }),
    N("Débit minimal", qm, "m³/s", `${f(rej * 1e6, 0)} g / 0,1 g/m³ = ${f(rej * 1e7, 0)} m³/an ; / 31 536 000 s = <b>${f(qm, 3)} m³/s</b> (${f(qm * 3600, 0)} m³/h).`, "eau", { fin: true }),
    CH("La source suffit-elle ?", ["Oui", "Non"], p.q >= qm ? 0 : 1, `${g(p.q)} m³/s ${p.q >= qm ? "≥" : "<"} ${f(qm, 3)} m³/s.`, "eau", { fin: true }),
  ] };
});

// ---------- tirage reproductible, construction
function rng(seed) {
  let a = seed >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { pick: arr => arr[Math.floor(r() * arr.length)], int: (a, b) => a + Math.floor(r() * (b - a + 1)),
    some: (n, k) => { const ix = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ix[i], ix[j]] = [ix[j], ix[i]]; } return ix.slice(0, k); } };
}
function construire(n, graine = 0) {
  const e = E.find(x => x.n === n); if (!e) return null;
  const p = graine ? e.alea(rng(graine)) : e.p;
  return { n, ref: e.ref, theme: e.theme, titre: e.titre, retenir: e.retenir, graine, note: "", ...e.make(p) };
}

// ---------- rappels de cours
const fm = (...l) => l;
const COURS = [
  { id: "cheptel", titre: "Cheptel : biomasse, charge, volumes", src: ["cours Facteurs et gestion des cheptels", "rappels de la série 3"], blocs: [
    { titre: "Décrire un cheptel", texte: "<p>Biomasse, effectif, poids moyen individuel, charge et densité décrivent un lot.</p>", formules: fm("Biomasse = Pmi × Effectif", "Charge = Biomasse / Volume (kg/m³)", "Densité = Effectif / Volume ou Surface"), note: "Charge en kg/m³, densité en individus/m³ ou /m²." },
    { titre: "Volumes", texte: "<p>Le volume utile est le volume d'eau réel : volume géométrique × taux de remplissage. Une cage dans le courant se remplit entièrement.</p>", formules: fm("V = L × l × h", "V(cylindre) = π × r² × L", "V(utile) = V × taux de remplissage"), note: "Conversions : 1 dam = 10 m ; 1 250 mm = 1,25 m ; 1 ha = 10 000 m²." },
  ] },
  { id: "aliment", titre: "Ration et table de rationnement", src: ["cours Facteurs et gestion des cheptels", "table de rationnement du loup (série 3)"], blocs: [
    { titre: "Ration journalière", texte: "<p>Le TAJ (ou TNJ) est l'aliment distribué par jour en % de la biomasse. Il baisse quand le poisson grossit et monte avec la température.</p>", formules: fm("Ration = Biomasse × TAJ / 100", "TAJ = Aliment par jour / Biomasse × 100", "Biomasse = Ration / TAJ"), note: "Masse de granulé = volume × masse volumique (0,5 kg/L dans l'exercice II.3)." },
    { titre: "Table de rationnement du loup", texte: "<p>Lire la ligne du Pmi et la colonne de la température. Valeurs en % de la biomasse par jour.</p>", formules: [], note: "", table: "ration" },
  ] },
  { id: "conversion", titre: "Indice de conversion et rendements", src: ["cours Facteurs et gestion des cheptels", "série 1 (II.2, IV.1)"], blocs: [
    { titre: "IC et rendement", texte: "<p>L'IC est la masse d'aliment pour produire 1 kg de biomasse. L'IC apparent (aliment distribué) intéresse l'éleveur.</p>", formules: fm("IC = Aliment distribué / Gain de biomasse", "IC = TAJ / TCJ", "Rendement (%) = 100 / IC"), note: "" },
    { titre: "Poids frais et poids sec", texte: "<p>En poids sec, on retire l'eau de l'aliment et de la chair : le rendement réel est bien plus faible que le rendement apparent.</p>", formules: fm("MS = masse × (1 − teneur en eau)", "IC sec = MS aliment / MS chair"), note: "Zooplancton et larves : 80 % d'eau ; poisson : 75 % ; granulé : 11 %." },
  ] },
  { id: "croissance", titre: "Croissance : TCJ et durées", src: ["rappels de la série 3", "série 1 (III.1 à III.4)", "série 2 (exercice 5)"], blocs: [
    { titre: "Croissance exponentielle", texte: "<p>Chaque jour, la biomasse est multipliée par (1 + TCJ).</p>", formules: fm("Bn = B0 × (1 + TCJ)ⁿ", "TCJ = [(Bn / B0)^(1/n) − 1] × 100", "n = log(Bn / B0) / log(1 + TCJ)"), note: "TCJ en fraction dans les formules (1 % → 0,01). Le TCJ baisse quand le poisson grossit." },
    { titre: "TCJ selon le poids et la température", texte: "<p>Formule donnée dans la série 2 (exercice 5).</p>", formules: fm("TCJ = a × P^−0,34 × e^(0,12 × T)"), note: "P en g ; a = 0,3 entre 14,5 et 26 °C ; a = 0,2 entre 10 et 14,5 °C et au-dessus de 26,5 °C." },
  ] },
  { id: "oxygene", titre: "Oxygène : besoins et saturation", src: ["séries 1, 2 et 3", "cours Facteurs et gestion des cheptels"], blocs: [
    { titre: "La règle des 350 g", texte: "<p>Il faut environ 350 g d'O₂ pour oxyder 1 kg d'aliment (granulé). L'aliment est le carburant, l'O₂ le comburant.</p>", formules: fm("O₂ (g/j) = Ration (kg/j) × 350", "O₂ horaire = O₂ journalier / 24"), note: "" },
    { titre: "Saturation", texte: "<p>Formule de Gameson et Robertson, à 760 mmHg.</p>", formules: fm("Csat = (475 − 2,65 × S) / (33,5 + T)", "C = Csat × taux de saturation"), note: "S en g/L (ou ‰ ; 3,3 % = 33 g/L), T en °C, Csat en mg/L = g/m³." },
    { titre: "Consommation à jeun du loup", texte: "<p>Pour un lot à jeun depuis 24 h.</p>", formules: fm("O₂ = 7,5232 × Pmi^−0,23 × T^0,8129"), note: "mg d'O₂ par kg et par heure ; Pmi en kg ; T en °C." },
    { titre: "Seuils", texte: "<p>Croissance correcte au-dessus de 4,5 à 5 mg/L ; seuil létal du loup : 1 mg/L.</p>", formules: [], note: "" },
  ] },
  { id: "eau", titre: "Débit, renouvellement et courant", src: ["séries 1, 2 et 3"], blocs: [
    { titre: "Bilan d'oxygène", texte: "<p>L'eau apporte au plus (C entrée − seuil) g d'O₂ par m³.</p>", formules: fm("Q = O₂ consommé / (C entrée − C sortie)", "C sortie = C entrée − O₂ consommé / Q", "Besoin en eau (m³/kg) = IC × 350 / (C entrée − seuil)"), note: "Q en m³/h si l'O₂ est en g/h ; 1 mg/L = 1 g/m³." },
    { titre: "Renouvellement", texte: "", formules: fm("Renouvellement (%/h) = Q / V × 100", "O₂ consommé par m³ = ΔC × renouvellement"), note: "" },
    { titre: "Cages et canaux", texte: "<p>Le débit qui traverse une cage est le courant × la section traversée.</p>", formules: fm("Q = v × S", "S = côté × profondeur (cage carrée)", "S = π × r² (cylindre dans le sens du courant)"), note: "v en m/s, S en m², Q en m³/s ; × 3 600 pour des m³/h." },
    { titre: "Panne", texte: "<p>Sans apport d'eau, les poissons consomment le stock d'O₂ du bassin jusqu'au seuil létal.</p>", formules: fm("Durée = (C départ − C létale) × V / O₂ consommé par heure"), note: "" },
  ] },
  { id: "azote", titre: "Azote et rejets", src: ["séries 1, 2 et 3", "cours Facteurs et gestion des cheptels"], blocs: [
    { titre: "Bilan d'azote", texte: "<p>Les protéines contiennent 16 % d'azote. Un poisson frais contient 25 % de MS dont 52 % de protéines.</p>", formules: fm("N aliment = Aliment × % protéines × 0,16", "N poisson = Poisson × 0,25 × 0,52 × 0,16", "N rejeté = N aliment − N poisson", "IC azote = N aliment / N poisson"), note: "Gain de biomasse = ration / IC." },
    { titre: "Concentration en sortie", texte: "", formules: fm("ΔN (mg/L) = N rejeté (g/h) / Q (m³/h)"), note: "" },
    { titre: "Rejets (cours)", texte: "", formules: fm("AAT = 0,03 × Aliment", "MES = (33 × IC − 20) × Aliment / 100", "PO₄ = 0,014 × Aliment"), note: "" },
  ] },
  { id: "energie", titre: "Pompes, aération et coûts", src: ["séries 1, 2 et 3", "cours de physico-chimie (aérateurs)"], blocs: [
    { titre: "Pompe", texte: "", formules: fm("P (kW) = 17 × Q (m³/s) × Hmt (m)", "Énergie (kWh) = P × heures", "1 an = 8 760 h = 31 536 000 s"), note: "Mise en mouvement sans dénivelé (V.2) : 80 m³/h par W." },
    { titre: "Oxygène pur et air", texte: "<p>Seule une partie du gaz injecté se dissout : on divise le besoin par l'efficacité.</p>", formules: fm("Gaz injecté = Besoin / efficacité", "O₂ dans 1 m³ d'air = 1,293 × 0,232 kg"), note: "Masse volumique de l'O₂ : 1,429 g/L (à vérifier)." },
    { titre: "Énergie", texte: "", formules: fm("1 kW = 860 Cal (par heure)"), note: "Protéines et glucides : 4,5 Cal/g ; lipides : 9 Cal/g." },
  ] },
  { id: "primaire", titre: "Productivité primaire", src: ["série 1 (V.1, V.2)"], blocs: [
    { titre: "Chaîne trophique", texte: "<p>À chaque transfert (phyto → zooplancton → larves), environ 10 % de la matière passe au niveau suivant.</p>", formules: fm("Production(n + 1) = Production(n) × 10 %"), note: "" },
    { titre: "Photosynthèse", texte: "<p>Le rendement de la photosynthèse est d'environ 0,1 % de l'énergie solaire reçue.</p>", formules: fm("Énergie fixée = Énergie reçue × 0,001", "Algues produites = Énergie fixée / Énergie d'1 g", "V(sphère) = 4/3 × π × r³"), note: "" },
  ] },
];

window.MATIERES ||= {};
window.MATIERES.biogestion = {
  titre: "Biogestion", sous: "Les exercices des séries 1, 2 et 3 de G. Sposito.",
  source: "Sources : exercices de biogestion 2026-27 (séries 1, 2 et 3) et cours « Facteurs et gestion des cheptels » de G. Sposito. Pas de corrigé officiel : corrections faites avec les données des énoncés ; les hypothèses sont marquées « à vérifier ». L'exercice 5 de la série 2 n'est pas repris : son tableau des conditions du site manque dans le support.",
  cours: COURS, exos: { liste: E.map(({ n, ref, theme, titre }) => ({ n, ref, theme, titre })), construire }, RATION,
};
})();
