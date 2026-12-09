// Les 40 exercices du TD physico-chimie 2026, paramétrés : make(p) construit l'énoncé et les étapes pour n'importe quelles valeurs.
// p = valeurs du TD ; alea(R) tire d'autres valeurs pour « Refaire seul ». Les étapes fin: true sont les questions de l'énoncé.
(() => {
"use strict";
const PI = Math.PI;
const f = (x, d = 2) => { const neg = x < 0, s = Math.abs(x).toFixed(d).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " "); return (neg ? "−" : "") + s.join(","); };
const g = x => String(+(+x).toFixed(4)).replace(".", ","); // valeur d'énoncé, sans zéros inutiles
const N = (q, v, u, cor, r, o = {}) => ({ t: "num", q, v, u, cor, r, tol: o.tol ?? 0.02, alt: o.alt || [], ind: o.ind || "", fin: !!o.fin });
const TXT = (q, cor, r, o = {}) => ({ t: "txt", q, cor, r, ind: o.ind || "", fin: !!o.fin });
const CH = (q, opts, bon, cor, r, o = {}) => ({ t: "choix", q, opts, bon, cor, r, ind: o.ind || "", fin: !!o.fin });
const csat = (T, S) => (475 - 2.65 * S) / (T + 33.5);
const CS20 = 475 / 53.5;
const pH2O = (T, S) => 101325 * Math.exp(24.4543 - 67.4509 * (100 / (T + 273.15)) - 4.8489 * Math.log((T + 273.15) / 100) - 0.000544 * S) / 1000;
const ceil = x => Math.ceil(x - 1e-9);

// Extrait de l'abaque de salinité (annexe 2 du cours Gestion) : salinité (‰) selon T (°C) et densité (kg/m³)
const ABAQUE = { cols: [997, 1000, 1005, 1010, 1015, 1020, 1024, 1025], rows: {
  12: [0, 0.5, 7, 13.5, 19.9, 26.4, 31.6, 32.9], 15: [0, 1.1, 7.6, 14.1, 20.6, 27.2, 32.4, 33.8],
  18: [0, 1.7, 8.3, 14.9, 21.4, 28, 33.3, 34.6], 20: [0, 2.3, 8.8, 15.4, 22.1, 28.7, 33.9, 35.3],
  22: [0, 2.8, 9.5, 16.1, 22.7, 29.4, 34.7, 36], 24: [0, 3.5, 10.2, 16.8, 23.5, 30.1, 35.4, 36.7],
  25: [0, 3.8, 10.5, 17.2, 23.8, 30.5, 35.8, 37.1], 28: [0.9, 4.9, 11.6, 18.4, 25.1, 31.7, 37.1, 38.4] } };
const abaque = (T, d) => ABAQUE.rows[T][ABAQUE.cols.indexOf(d)];

const T1 = "Moles et concentrations", T2 = "Dalton et Boyle-Mariotte", T3 = "Dilution et neutralisation", T4 = "Azote et nitrification", T5 = "Oxygène et gaz dissous";
const E = [];
const ex = (n, theme, titre, retenir, p, alea, make) => E.push({ n, theme, titre, retenir, p, alea, make });

// ---------- 1
const IONS = [["Ca²⁺", "Ca(OH)₂", 1, "Un seul Ca dans la formule."], ["H⁺", "H₂SO₄", 2, "Indice 2 sur H (diacide)."], ["Cl⁻", "MgCl₂·6H₂O", 2, "Cl₂ ; l'eau d'hydratation ne contient pas de chlore."],
  ["H₂O", "CuSO₄·5H₂O", 5, "Le coefficient devant H₂O."], ["NH₄⁺", "(NH₄)₂SO₄", 2, "L'indice 2 s'applique à tout le groupe entre parenthèses."],
  ["Na⁺", "Na₂CO₃", 2, "Indice 2 sur Na."], ["Cl⁻", "FeCl₃·6H₂O", 3, "Cl₃."], ["H₂O", "MgCl₂·6H₂O", 6, "Le coefficient devant H₂O."], ["OH⁻", "Ca(OH)₂", 2, "Le groupe (OH) est pris 2 fois."],
  ["SO₄²⁻", "Al₂(SO₄)₃", 3, "Le groupe (SO₄) est pris 3 fois."], ["Al³⁺", "Al₂(SO₄)₃", 2, "Indice 2 sur Al."], ["H⁺", "H₃PO₄", 3, "Indice 3 sur H (triacide)."], ["K⁺", "K₂SO₄", 2, "Indice 2 sur K."]];
ex(1, T1, "Compter les ions dans une mole", "Lire la formule : l'indice après un élément ou une parenthèse donne le nombre de moles par mole de composé ; le point d'hydratation ajoute des moles d'eau.",
  { l: [0, 1, 2, 3, 4] }, R => ({ l: R.some(IONS.length, 5) }), p => ({
  enonce: "Calculer le nombre de moles de : " + p.l.map(i => `${IONS[i][0]} dans 1 mole de ${IONS[i][1]}`).join(" ; ") + ".",
  etapes: p.l.map(i => N(`Moles de ${IONS[i][0]} dans 1 mol de ${IONS[i][1]}`, IONS[i][2], "mol", `${IONS[i][3]} <b>${IONS[i][2]} mol</b>.`, "moles", { tol: 0, fin: true, ind: "Lis l'indice après l'élément ou le groupe." })) }));

// ---------- 2
ex(2, T1, "Remplacer un sel par sa forme hydratée", "Même nombre de moles de cations : n = m / M(sel anhydre), puis m = n × M(sel hydraté). L'eau d'hydratation alourdit la pesée.",
  { mn: 3.6, fe: 13, V: 10 }, R => ({ mn: R.pick([2.4, 3.6, 5, 6.3]), fe: R.pick([8, 10, 13, 16, 20]), V: R.pick([5, 10, 20]) }), p => {
  const M1 = 55 + 71, M1h = M1 + 72, M2 = 56 + 106.5, M2h = M2 + 108, n1 = p.mn / M1, n2 = p.fe / M2;
  return { enonce: `On prépare habituellement ${g(p.V)} L d'une solution avec ${g(p.mn)} g de MnCl₂ et ${g(p.fe)} g de FeCl₃. Calculer les masses de MnCl₂,4H₂O et FeCl₃,6H₂O à peser pour conserver la même concentration en cations.`, etapes: [
    N("Masse molaire de MnCl₂", M1, "g/mol", "55 + 2 × 35,5 = <b>126 g/mol</b>.", "moles", { ind: "Mn = 55 ; Cl = 35,5." }),
    N(`Moles de Mn²⁺ dans ${g(p.mn)} g de MnCl₂`, n1, "mol", `n = m / M = ${g(p.mn)} / 126 = <b>${f(n1, 4)} mol</b>.`, "moles", { ind: "n = m / M." }),
    N("Masse de MnCl₂,4H₂O à peser", n1 * M1h, "g", `M = 126 + 4 × 18 = 198 g/mol ; m = ${f(n1, 4)} × 198 = <b>${f(n1 * M1h)} g</b>.`, "moles", { fin: true, ind: "Même nombre de moles, masse molaire du sel hydraté." }),
    N(`Moles de Fe³⁺ dans ${g(p.fe)} g de FeCl₃`, n2, "mol", `M(FeCl₃) = 56 + 3 × 35,5 = 162,5 g/mol ; n = ${g(p.fe)} / 162,5 = <b>${f(n2, 4)} mol</b>.`, "moles", { ind: "Fe = 56." }),
    N("Masse de FeCl₃,6H₂O à peser", n2 * M2h, "g", `M = 162,5 + 6 × 18 = 270,5 g/mol ; m = ${f(n2, 4)} × 270,5 = <b>${f(n2 * M2h, 1)} g</b>.`, "moles", { fin: true }),
  ] };
});

// ---------- 3
ex(3, T1, "Diluer un acide", "Ca × Va = Cb × Vb : les moles prélevées dans la solution mère sont celles de la solution finale.",
  { Vb: 250, Cb: 0.01, Ca: 1 }, R => ({ Vb: R.pick([100, 200, 250, 500]), Cb: R.pick([0.01, 0.005, 0.02, 0.05]), Ca: R.pick([1, 0.5, 2]) }), p => {
  const Va = p.Cb * p.Vb / p.Ca;
  return { enonce: `On veut préparer ${g(p.Vb)} mL de HCl à ${g(p.Cb)} mol/L à partir de HCl ${f(p.Ca, 1)} mol/L. Calculer le volume de solution mère à prélever.`, etapes: [
    N("Volume de solution mère", Va, "mL", `Va = Cb × Vb / Ca = ${g(p.Cb)} × ${g(p.Vb)} / ${g(p.Ca)} = <b>${g(Va)} mL</b>, complétés à ${g(p.Vb)} mL avec de l'eau.`, "moles", { fin: true, ind: "Ca × Va = Cb × Vb, avec Vb en mL." })] };
});

// ---------- 4
ex(4, T1, "Préparer une solution de bicarbonate", "Mettre les deux concentrations dans la même unité, puis Ca × Va = Cb × Vb.",
  { Cm: 100, V: 100, C: 200 }, R => ({ Cm: R.pick([50, 100, 200]), V: R.pick([50, 100, 200]), C: R.pick([100, 200, 250, 500]) }), p => {
  const Va = p.C / 1000 * p.V / p.Cm * 1000;
  return { enonce: `À partir d'une solution mère de ${g(p.Cm)} g/L de NaHCO₃, on veut préparer ${g(p.V)} L d'une solution à ${g(p.C)} mg/L. Calculer le volume de solution mère à prélever.`, etapes: [
    N("Concentration visée en g/L", p.C / 1000, "g/L", `${g(p.C)} mg/L = <b>${g(p.C / 1000)} g/L</b>.`, "moles", { ind: "1 g = 1000 mg." }),
    N("Volume de solution mère", Va, "mL", `Va = ${g(p.C / 1000)} × ${g(p.V)} / ${g(p.Cm)} = ${g(Va / 1000)} L = <b>${g(Va)} mL</b>.`, "moles", { fin: true, ind: "Ca × Va = Cb × Vb." })] };
});

// ---------- 5
ex(5, T1, "Acidifier avec de l'acide commercial", "pH → [H⁺] → moles → masse de HCl pur → masse de produit (÷ pourcentage) → volume (÷ densité).",
  { pH: 2, V: 1 }, R => ({ pH: R.pick([1, 2, 3]), V: R.pick([1, 2, 5, 10]) }), p => {
  const c = 10 ** -p.pH, n = c * p.V, m = n * 36.5, ms = m / 0.33, v = ms / 1.16;
  return { enonce: `Calculer le volume d'HCl 33 % commercial de densité ρ = 1,16 pour préparer ${g(p.V)} L de solution à pH = ${p.pH}.`, etapes: [
    N(`[H⁺] à pH ${p.pH}`, c, "mol/L", `[H⁺] = 10⁻${p.pH} = <b>${g(c)} mol/L</b>.`, "ph", { ind: "[H⁺] = 10^(−pH)." }),
    N(`Masse de HCl pur pour ${g(p.V)} L`, m, "g", `n = ${g(c)} × ${g(p.V)} = ${g(n)} mol ; M(HCl) = 36,5 g/mol ; m = <b>${f(m, 3)} g</b>.`, "moles"),
    N("Masse de solution commerciale", ms, "g", `33 % en masse : ${f(m, 3)} / 0,33 = <b>${f(ms, 3)} g</b>.`, "moles", { ind: "Divise par la teneur." }),
    N("Volume de solution commerciale", v, "mL", `V = m / ρ = ${f(ms, 3)} / 1,16 = <b>${f(v)} mL</b>.`, "moles", { fin: true, ind: "ρ = 1,16 g/mL." }),
  ] };
});

// ---------- 6
ex(6, T1, "Neutraliser un acide", "À l'équivalence, moles de OH⁻ = moles de H⁺ : V(base) = Ca × Va / Cb.",
  { Cb: 0.1, Va: 25, Ca: 0.05 }, R => ({ Cb: R.pick([0.1, 0.2, 0.05]), Va: R.pick([20, 25, 50]), Ca: R.pick([0.05, 0.1, 0.02]) }), p => {
  const n = p.Ca * p.Va / 1000, V = n / p.Cb * 1000;
  return { enonce: `Quel volume de NaOH ${f(p.Cb)} mol/L faut-il pour neutraliser ${g(p.Va)} mL de HCl ${f(p.Ca, 3)} mol/L ?`, etapes: [
    N("Moles de HCl", n, "mol", `n = ${g(p.Ca)} × ${g(p.Va / 1000)} = <b>${g(n)} mol</b>.`, "ph", { ind: "Volume en L." }),
    N("Volume de NaOH", V, "mL", `V = ${g(n)} / ${g(p.Cb)} = <b>${g(V)} mL</b>.`, "ph", { fin: true, ind: "n(OH⁻) = n(H⁺)." })] };
});

// ---------- 7
ex(7, T1, "pH d'une solution de soude", "Base forte : C = n / V = [OH⁻], puis pH = 14 + log C.",
  { m: 0.1, V: 100 }, R => ({ m: R.pick([0.08, 0.1, 0.2, 0.4]), V: R.pick([100, 250, 500]) }), p => {
  const c = p.m / 40 / (p.V / 1000), pH = 14 + Math.log10(c);
  return { enonce: `Calculer le pH d'une solution préparée à partir de ${f(p.m)} g de NaOH dans ${g(p.V)} mL d'eau à 25 °C.`, etapes: [
    N("Concentration en NaOH", c, "mol/L", `M(NaOH) = 40 g/mol ; n = ${f(p.m)} / 40 = ${g(p.m / 40)} mol ; C = n / ${g(p.V / 1000)} L = <b>${f(c, 4)} mol/L</b>.`, "moles"),
    N("pH", pH, "", `pOH = −log ${f(c, 4)} = ${f(14 - pH)} ; pH = 14 − ${f(14 - pH)} = <b>${f(pH, 1)}</b>.`, "ph", { fin: true, tol: 0.01, ind: "pH = 14 + log C." })] };
});

// ---------- 8
ex(8, T2, "Fractions molaires et pressions partielles", "Masses → moles (n = m / M) → fractions (n / n total) → pressions partielles (x × P totale, en bar).",
  { a: 1, b: 5, c: 3, P: 200 }, R => ({ a: R.int(1, 3), b: R.int(2, 6), c: R.int(1, 4), P: R.pick([100, 150, 200, 300]) }), p => {
  const nt = p.a + p.b + p.c, x = [p.a / nt, p.b / nt, p.c / nt], P = p.P / 100;
  return { enonce: `Mélange de ${44 * p.a} g de CO₂, ${28 * p.b} g de N₂ et ${32 * p.c} g de O₂. 1. Calculer les fractions molaires. 2. Déterminer la pression partielle de chaque gaz (en bar) si la pression totale est de ${p.P} kPa.`, etapes: [
    N("Nombre total de moles", nt, "mol", `CO₂ : ${44 * p.a} / 44 = ${p.a} ; N₂ : ${28 * p.b} / 28 = ${p.b} ; O₂ : ${32 * p.c} / 32 = ${p.c}. Total = <b>${nt} mol</b>.`, "moles", { ind: "n = m / M pour chaque gaz." }),
    N("Fraction molaire de N₂", x[1], "", `x(N₂) = ${p.b} / ${nt} = <b>${f(x[1], 3)}</b> (CO₂ : ${f(x[0], 3)} ; O₂ : ${f(x[2], 3)}).`, "gaz", { fin: true, ind: "x = n / n total." }),
    N("Pression partielle de N₂", x[1] * P, "bar", `${p.P} kPa = ${g(P)} bar. P(N₂) = ${f(x[1], 3)} × ${g(P)} = <b>${f(x[1] * P)} bar</b>.`, "gaz", { fin: true, ind: "1 bar = 100 kPa." }),
    N("Pression partielle de O₂", x[2] * P, "bar", `P(O₂) = ${f(x[2], 3)} × ${g(P)} = <b>${f(x[2] * P)} bar</b> ; P(CO₂) = ${f(x[0] * P)} bar.`, "gaz", { fin: true }),
  ] };
});

// ---------- 9
ex(9, T2, "Comprimer un gaz", "Température constante : P₁ × V₁ = P₂ × V₂. Plus de pression, moins de volume.",
  { V: 5, P1: 150, P2: 300 }, R => { const P1 = R.pick([100, 150, 200]); return { V: R.pick([2, 5, 10]), P1, P2: R.pick([250, 300, 400, 50].filter(x => x !== P1)) }; }, p => {
  const V2 = p.P1 * p.V / p.P2;
  return { enonce: `Un ballon contient ${p.V} L d'un gaz à ${p.P1} kPa. Si on amène le gaz à ${p.P2} kPa à température constante, quel sera le nouveau volume ?`, etapes: [
    N("Nouveau volume", V2, "L", `V₂ = P₁ × V₁ / P₂ = ${p.P1} × ${p.V} / ${p.P2} = <b>${f(V2)} L</b>.`, "gaz", { fin: true, ind: "P₁ × V₁ = P₂ × V₂." })] };
});

// ---------- 10
ex(10, T2, "Pressions partielles en plongée", "P absolue = 1 + profondeur / 10 (bar) ; chaque gaz : fraction × P absolue.",
  { xN: 0.79, d1: 30, d2: 50 }, R => ({ xN: R.pick([0.79, 0.68, 0.64]), d1: R.pick([20, 30]), d2: R.pick([40, 50, 60]) }), p => {
  const xO = 1 - p.xN, P1 = 1 + p.d1 / 10, P2 = 1 + p.d2 / 10, pc = x => Math.round(x * 100);
  return { enonce: `Un plongeur respire un mélange de ${pc(p.xN)} % de N₂ et ${pc(xO)} % de O₂. 1. Pression totale (bar) à ${p.d1} m puis à ${p.d2} m. 2. Pressions partielles de N₂ et O₂ à ces profondeurs.`, etapes: [
    N(`Pression totale à ${p.d1} m`, P1, "bar", `1 bar d'air + ${p.d1} / 10 = <b>${g(P1)} bar</b>.`, "gaz", { fin: true, ind: "1 bar tous les 10 m, plus la surface." }),
    N(`P(N₂) à ${p.d1} m`, p.xN * P1, "bar", `${g(p.xN)} × ${g(P1)} = <b>${f(p.xN * P1)} bar</b> ; P(O₂) = ${g(xO)} × ${g(P1)} = ${f(xO * P1)} bar.`, "gaz", { fin: true, ind: "Pᵢ = xᵢ × P." }),
    N(`Pression totale à ${p.d2} m`, P2, "bar", `1 + ${p.d2} / 10 = <b>${g(P2)} bar</b>.`, "gaz", { fin: true }),
    N(`P(O₂) à ${p.d2} m`, xO * P2, "bar", `${g(xO)} × ${g(P2)} = <b>${f(xO * P2)} bar</b> ; P(N₂) = ${f(p.xN * P2)} bar.`, "gaz", { fin: true }),
  ] };
});

// ---------- 11
ex(11, T2, "Autonomie d'un plongeur", "Air utilisable = V bouteille × (P gonflage − réserve). Au fond, on consomme la consommation de surface × P absolue.",
  { c: 25, Vb: 15, Pg: 220, Pr: 30, d: 30 }, R => ({ c: R.pick([20, 25, 30]), Vb: R.pick([12, 15]), Pg: R.pick([200, 220, 230]), Pr: R.pick([30, 50]), d: R.pick([20, 30, 40]) }), p => {
  const air = p.Vb * (p.Pg - p.Pr), P = 1 + p.d / 10, cf = p.c * P;
  return { enonce: `Un plongeur consomme ${p.c} L d'air par minute en surface. Sa bouteille de ${p.Vb} L est gonflée à ${p.Pg} bars et sa réserve est tarée à ${p.Pr} bars. Combien de temps peut-il rester à ${p.d} m de profondeur ?`, etapes: [
    N("Air utilisable (à 1 bar)", air, "L", `${p.Vb} × (${p.Pg} − ${p.Pr}) = <b>${f(air, 0)} L</b>.`, "gaz", { ind: "On ne descend pas sous la réserve." }),
    N(`Consommation à ${p.d} m`, cf, "L/min", `P = ${g(P)} bar : ${p.c} × ${g(P)} = <b>${g(cf)} L/min</b>.`, "gaz", { ind: "On respire un volume à la pression du fond." }),
    N("Durée au fond", air / cf, "min", `${f(air, 0)} / ${g(cf)} = <b>${f(air / cf, 1)} min</b>.`, "gaz", { fin: true }),
  ] };
});

// ---------- 12
ex(12, T2, "Préparer une plongée avec paliers", "Découper la plongée en phases ; pour chacune : consommation de surface × pression × durée ; additionner ; diviser par l'air d'une bouteille et arrondir au-dessus.",
  { d: 40, tf: 30, td: 2, tr: 3.5 }, R => ({ d: R.pick([30, 40]), tf: R.pick([20, 25, 30]), td: R.pick([2, 3]), tr: R.pick([3, 3.5, 4]) }), p => {
  const Pm = 1 + p.d / 20, Pf = 1 + p.d / 10, air = 15 * 190;
  const seg = [p.td * Pm, p.tf * Pf, p.tr * Pm, 3 * 1.6, 5 * 1.3].map(x => 25 * x), tot = seg.reduce((a, b) => a + b), ttot = p.td + p.tf + p.tr + 8;
  return { enonce: `Plongée à ${p.d} m pendant ${p.tf} min, paliers 3 min à 6 m et 5 min à 3 m. Consommation 25 L/min en surface ; bouteilles de 15 L gonflées à 220 bars, réserve tarée à 30 bars. Descente ${g(p.td)} min, remontée ${g(p.tr)} min. 1. Temps total. 2. Nombre de bouteilles.`, etapes: [
    N("Temps total de la plongée", ttot, "min", `${g(p.td)} + ${p.tf} + ${g(p.tr)} + 3 + 5 = <b>${g(ttot)} min</b>.`, "gaz", { fin: true }),
    N("Air consommé au fond", seg[1], "L", `À ${p.d} m, P = ${g(Pf)} bar : 25 × ${g(Pf)} × ${p.tf} = <b>${f(seg[1], 0)} L</b>.`, "gaz", { ind: "Consommation de surface × pression × durée." }),
    N("Air consommé sur toute la plongée", tot, "L", `Descente et remontée à la pression moyenne (${g(Pm)} bar, choix de la correction, à vérifier) : ${f(seg[0], 1)} + ${f(seg[2], 1)} L. Paliers : 25 × 1,6 × 3 = 120 ; 25 × 1,3 × 5 = 162,5. Total : <b>${f(tot, 0)} L</b>.`, "gaz", { tol: 0.06, ind: "Chaque phase à sa pression, puis additionne." }),
    N("Nombre de bouteilles", ceil(tot / air), "", `Une bouteille donne 15 × 190 = 2 850 L : ${f(tot, 0)} / 2 850 = ${f(tot / air)}, donc <b>${ceil(tot / air)}</b> bouteille(s).`, "gaz", { fin: true, tol: 0, ind: "On arrondit toujours au-dessus." }),
  ], note: p.d === 40 && p.tf === 30 ? "Variante 2025 : 20 min au fond, 10 min de descente et 10 min de remontée." : "" };
});

// ---------- 13
const CELLS = Object.keys(ABAQUE.rows).flatMap(T => ABAQUE.cols.map(d => [+T, d]));
ex(13, T3, "Salinité et saturation à partir de la densité", "Abaque : ligne de la température, colonne de la densité → salinité ; puis Gameson et Robertson avec cette salinité.",
  { c: [[12, 1000], [18, 1025], [24, 997], [28, 1024]] }, R => ({ c: R.some(CELLS.length, 4).map(i => CELLS[i]) }), p => ({
  enonce: "Déterminer la salinité et la concentration à saturation en oxygène des eaux suivantes (densité en kg/m³) : " + p.c.map(([T, d]) => `${T} °C et ${d}`).join(" ; ") + ". L'extrait d'abaque est dans le rappel « Salinité et mélanges d'eaux ».",
  etapes: p.c.flatMap(([T, d]) => { const S = abaque(T, d), C = csat(T, S); return [
    N(`Salinité à ${T} °C, densité ${d}`, S, "‰", `Abaque, ligne ${T} °C, colonne ${d} : <b>${f(S, 1)} ‰</b>.`, "sel", { fin: true, tol: 0, alt: [S + 0.1, Math.max(0, S - 0.1)], ind: "Ligne = température, colonne = densité." }),
    N(`Csat de cette eau`, C, "g/m³", `(475 − 2,65 × ${f(S, 1)}) / (${T} + 33,5) = <b>${f(C)} g/m³</b>.`, "oxygene", { fin: true, ind: "Gameson et Robertson ; 1 mg/L = 1 g/m³." })]; }),
  note: p.c[0][0] === 12 && p.c[0][1] === 1000 ? "Variante 2025 : on demande aussi le taux de saturation." : "" }));

// ---------- 14
ex(14, T3, "Acidifier puis neutraliser un bassin", "Volume (π r² h × remplissage) → moles de H⁺ (10^−pH × V) → acide commercial (× 36,5 ÷ 0,33 ÷ 1,16) ; soude : mêmes moles × 40.",
  { D: 5, H: 1.6, r: 0.8, pH: 2 }, R => ({ D: R.pick([3, 4, 5, 6]), H: R.pick([1.2, 1.5, 1.6, 2]), r: R.pick([0.8, 0.9]), pH: R.pick([2, 3]) }), p => {
  const V = PI * (p.D / 2) ** 2 * p.H * p.r, n = 10 ** -p.pH * V * 1000, vh = n * 36.5 / 0.33 / 1.16 / 1000, m = n * 40 / 1000;
  return { enonce: `Bassin de diamètre interne ${g(p.D)} m, H = ${f(p.H)} m, rempli à ${Math.round(p.r * 100)} % d'eau douce (pH neutre). 1. Volume d'eau. 2. Volume d'HCl 33 % (ρ = 1,16) pour atteindre pH ${p.pH}. 3. Masse de pastilles de soude pour neutraliser.`, etapes: [
    N("Volume d'eau", V, "m³", `π × ${g(p.D / 2)}² × ${g(p.H)} × ${g(p.r)} = <b>${f(V)} m³</b>.`, "volumes", { fin: true, ind: "Cylindre : π r² h, puis taux de remplissage." }),
    N("Moles de H⁺ à apporter", n, "mol", `${g(10 ** -p.pH)} mol/L × ${f(V * 1000, 0)} L = <b>${f(n, 1)} mol</b>.`, "ph"),
    N("Volume d'HCl commercial", vh, "L", `${f(n, 1)} × 36,5 = ${f(n * 36.5 / 1000)} kg ; ÷ 0,33 = ${f(n * 36.5 / 330)} kg ; ÷ 1,16 = <b>${f(vh, 1)} L</b>.`, "moles", { fin: true, ind: "Même méthode que l'exercice 5." }),
    N("Masse de soude", m, "kg", `1 mol de NaOH par mol de H⁺ : ${f(n, 1)} × 40 = <b>${f(m)} kg</b>.`, "ph", { fin: true, ind: "M(NaOH) = 40 g/mol." }),
  ] };
});

// ---------- 15
ex(15, T3, "Préparer, neutraliser, basifier", "Moles de H⁺ = 10^−pH × V ; neutraliser = autant de moles de NaOH ; pour monter à pH basique, il ne faut que 10^−pOH × V de plus.",
  { V: 10, pH: 2, C: 0.5, pHb: 9 }, R => ({ V: R.pick([5, 10, 20]), pH: R.pick([2, 3]), C: R.pick([0.5, 1, 0.1]), pHb: R.pick([9, 10]) }), p => {
  const n = 10 ** -p.pH * p.V, Vh = n / p.C * 1000, m = n * 40, mb = 10 ** -(14 - p.pHb) * p.V * 40 * 1000;
  return { enonce: `On prépare ${p.V} L d'eau à pH ${p.pH} avec une solution d'acide chlorhydrique titrée à ${g(p.C)} M à 25 °C. 1. Volume de HCl. 2. Neutraliser ensuite à pH 7,00 avec des pastilles de NaOH. 3. Masse de NaOH à ajouter ensuite pour atteindre pH ${p.pHb},00.`, etapes: [
    N(`Moles de H⁺ dans ${p.V} L`, n, "mol", `${g(10 ** -p.pH)} × ${p.V} = <b>${g(n)} mol</b>.`, "ph"),
    N("Volume de HCl", Vh, "mL", `V = ${g(n)} / ${g(p.C)} = <b>${g(Vh)} mL</b>.`, "moles", { fin: true, ind: "V = n / C." }),
    N("Masse de NaOH pour revenir à pH 7", m, "g", `${g(n)} mol × 40 = <b>${g(m)} g</b>.`, "ph", { fin: true }),
    N(`Masse de NaOH en plus pour pH ${p.pHb}`, mb, "mg", `pOH = ${14 - p.pHb} : [OH⁻] = 10⁻${14 - p.pHb} mol/L ; × ${p.V} L × 40 g/mol = <b>${g(mb)} mg</b>. Très peu : on dépasse vite le pH visé.`, "ph", { fin: true, ind: "pOH = 14 − pH." }),
  ] };
});

// ---------- 16
ex(16, T3, "Préparer de la soude à 30 %", "Masse de solution = volume × densité ; masse de soude = 30 % de cette masse ; le reste est de l'eau. Densité = masse d'un volume connu / volume.",
  { V: 5 }, R => ({ V: R.pick([2, 5, 10, 20]) }), p => {
  const m = p.V * 1.33;
  return { enonce: `On ne dispose que de soude en pastilles. 1. Protocole pour ${p.V} L de soude à 30 % (ρ = 1,33, valeur donnée à l'exercice 17). 2. Si la masse volumique est égale à la densité, proposer une méthode pour déterminer la densité de la solution.`, etapes: [
    N(`Masse de ${p.V} L de solution`, m, "kg", `${p.V} L × 1,33 kg/L = <b>${f(m)} kg</b>.`, "moles"),
    N("Masse de pastilles de NaOH", 0.3 * m, "kg", `0,30 × ${f(m)} = <b>${f(0.3 * m, 3)} kg</b> ; eau : ${f(0.7 * m, 3)} kg.`, "moles", { fin: true }),
    TXT("Décris le protocole et la mesure de densité.", "Peser l'eau dans un récipient résistant à la chaleur, ajouter les pastilles peu à peu en agitant (la dissolution chauffe), avec gants et lunettes. Densité : peser un volume connu (fiole jaugée de 100 mL par exemple) ; d = masse (g) / volume (mL). Consignes de sécurité hors supports (à vérifier).", "moles", { fin: true }),
  ] };
});

// ---------- 17
ex(17, T3, "Bacs cylindro-coniques", "Volume utile = cône (π r² h / 3) + cylindre sur la hauteur restante ; puis même calcul acide/soude qu'en exercice 14, avec la soude liquide à 30 %.",
  { D: 0.7, Hc: 0.34, Hu: 1 }, R => ({ D: R.pick([0.6, 0.7, 0.8]), Hc: R.pick([0.3, 0.34, 0.4]), Hu: R.pick([0.9, 1, 1.1]) }), p => {
  const r = p.D / 2, Vc = PI * r * r * p.Hc / 3 * 1000, Vy = PI * r * r * (p.Hu - p.Hc) * 1000, V = Vc + Vy, n = 0.01 * V, vh = n * 36.5 / 0.33 / 1.16, vs = n * 40 / 0.3 / 1.33;
  return { enonce: `10 bacs cylindro-coniques, Ø = ${g(p.D)} m, H cylindre = 0,85 m, H cône = ${g(p.Hc)} m, hauteur utile de ${g(p.Hu)} m mesurée depuis le fond du cône. 1. Volume de HCl 33 % (ρ = 1,16) par bac pour pH 2. 2. Volume de soude 30 % (ρ = 1,33) par bac pour neutraliser.`, etapes: [
    N("Volume d'eau du cône", Vc, "L", `π × ${g(r)}² × ${g(p.Hc)} / 3 = <b>${f(Vc, 1)} L</b>.`, "volumes", { ind: "Cône : π r² h / 3." }),
    N("Volume d'eau de la partie cylindrique", Vy, "L", `Hauteur d'eau dans le cylindre : ${g(p.Hu)} − ${g(p.Hc)} = ${g(p.Hu - p.Hc)} m ; π × ${g(r)}² × ${g(p.Hu - p.Hc)} = <b>${f(Vy, 1)} L</b>.`, "volumes", { ind: "La hauteur utile part du fond du cône." }),
    N("Volume HCl 33 % par bac", vh, "mL", `Total ${f(V, 1)} L ; n(H⁺) = ${f(n, 3)} mol ; × 36,5 ÷ 0,33 ÷ 1,16 = <b>${f(vh, 0)} mL</b>.`, "moles", { fin: true }),
    N("Volume soude 30 % par bac", vs, "mL", `${f(n, 3)} mol × 40 = ${f(n * 40, 1)} g ; ÷ 0,30 ÷ 1,33 = <b>${f(vs, 0)} mL</b>.`, "moles", { fin: true }),
  ] };
});

// ---------- 18
ex(18, T3, "Mélanger eau douce et eau de mer", "Bilan de sel : Q(mer) × S(mer) = Q(total) × S(visée) ; l'eau douce complète le débit.",
  { Q: 400, S: 20, Sm: 35 }, R => ({ Q: R.pick([200, 300, 400, 600]), S: R.pick([15, 20, 25, 30]), Sm: R.pick([35, 38]) }), p => {
  const qm = p.Q * p.S / p.Sm;
  return { enonce: `On veut un débit de ${p.Q} m³/h à ${p.S} ‰ avec deux arrivées d'eau à 0 ‰ et ${p.Sm} ‰. 1. Débits respectifs. 2. Pourcentage de chaque arrivée.`, etapes: [
    N("Débit d'eau de mer", qm, "m³/h", `Q(mer) × ${p.Sm} = ${p.Q} × ${p.S} → <b>${f(qm, 1)} m³/h</b>.`, "sel", { fin: true, ind: "Bilan de sel." }),
    N("Débit d'eau douce", p.Q - qm, "m³/h", `${p.Q} − ${f(qm, 1)} = <b>${f(p.Q - qm, 1)} m³/h</b>.`, "sel", { fin: true }),
    N("Part d'eau de mer", qm / p.Q * 100, "%", `${f(qm, 1)} / ${p.Q} = <b>${f(qm / p.Q * 100, 1)} %</b> ; eau douce ${f(100 - qm / p.Q * 100, 1)} %.`, "sel", { fin: true }),
  ] };
});

// ---------- 19
ex(19, T3, "Ajuster la salinité d'un hydrocyclone", "Volume = (cylindre + cône) × remplissage ; volume d'eau salée = V × S visée / S de l'eau salée ; le reste en eau douce.",
  { D: 3, Hy: 1, Hc: 0.6, r: 0.9, Sm: 38, S: 22 }, R => ({ D: R.pick([2, 3, 4]), Hy: R.pick([1, 1.2]), Hc: R.pick([0.5, 0.6]), r: R.pick([0.8, 0.9]), Sm: R.pick([35, 38]), S: R.pick([15, 18, 22, 25]) }), p => {
  const V = (PI * (p.D / 2) ** 2 * p.Hy + PI * (p.D / 2) ** 2 * p.Hc / 3) * p.r, vs = V * p.S / p.Sm;
  return { enonce: `Bac hydro-cyclonique Ø = ${g(p.D)} m, H cylindre = ${g(p.Hy)} m, H cône = ${f(p.Hc)} m, rempli à ${Math.round(p.r * 100)} %. Déterminer les volumes d'eau à 0 ‰ et ${p.Sm} ‰ pour atteindre ${p.S} ‰.`, etapes: [
    N("Volume d'eau du bac", V, "m³", `(π × ${g(p.D / 2)}² × ${g(p.Hy)} + π × ${g(p.D / 2)}² × ${g(p.Hc)} / 3) × ${g(p.r)} = <b>${f(V)} m³</b>.`, "volumes", { ind: "Cylindre + cône, puis remplissage." }),
    N(`Volume d'eau à ${p.Sm} ‰`, vs, "m³", `${f(V)} × ${p.S} / ${p.Sm} = <b>${f(vs)} m³</b>.`, "sel", { fin: true }),
    N("Volume d'eau douce", V - vs, "m³", `${f(V)} − ${f(vs)} = <b>${f(V - vs)} m³</b>.`, "sel", { fin: true }),
  ] };
});

// ---------- 20
ex(20, T3, "Circuit ouvert en eau saumâtre", "Volume total des bacs ; renouvellement 100 %/h → débit = volume par heure ; puis bilan de sel pour séparer eau de mer et eau douce.",
  { nb: 20, L: 10, l: 3, h1: 1, h2: 1.2, S: 25 }, R => ({ nb: R.pick([10, 20]), L: R.pick([8, 10]), l: R.pick([2, 3]), h1: R.pick([0.8, 1]), h2: R.pick([1.2, 1.5]), S: R.pick([20, 25, 30]) }), p => {
  const k = p.nb / 2, v1 = k * p.L * p.l * p.h1, v2 = k * p.L * p.l * p.h2, V = v1 + v2, qm = V * p.S / 35;
  return { enonce: `Circuit ouvert : ${p.nb} bacs rectangulaires ${f(p.L, 1)} × ${f(p.l, 1)} m, eau à ${p.S} ‰ (eau de mer à 35 ‰), renouvellement 100 % du volume total par heure. 1. Volume total si la hauteur utile est de ${f(p.h1, 1)} m pour une moitié des bacs et ${f(p.h2, 1)} m pour l'autre. 2. Débits d'eau de mer et d'eau douce en tête des deux lignes.`, etapes: [
    N("Volume total", V, "m³", `${k} × (${g(p.L)} × ${g(p.l)} × ${g(p.h1)}) + ${k} × (${g(p.L)} × ${g(p.l)} × ${g(p.h2)}) = ${g(v1)} + ${g(v2)} = <b>${g(V)} m³</b>.`, "volumes", { fin: true }),
    N("Débit d'eau de mer total", qm, "m³/h", `Débit total ${g(V)} m³/h ; × ${p.S} / 35 = <b>${f(qm, 1)} m³/h</b> (ligne ${f(p.h1, 1)} m : ${f(v1 * p.S / 35, 1)} ; ligne ${f(p.h2, 1)} m : ${f(v2 * p.S / 35, 1)}).`, "sel", { fin: true, ind: "100 %/h : le débit égale le volume par heure." }),
    N("Débit d'eau douce total", V - qm, "m³/h", `${g(V)} − ${f(qm, 1)} = <b>${f(V - qm, 1)} m³/h</b>.`, "sel", { fin: true }),
  ] };
});

// ---------- 21
ex(21, T3, "Salinité en cascade de bassins", "Bilan de sel à chaque mélange : somme des Q × S = Q total × S mélange.",
  { Qm: 20, S1: 25, Q2: 50, S2: 20 }, R => ({ Qm: R.pick([20, 30, 40]), S1: R.pick([25, 28, 30]), Q2: R.pick([40, 50, 60]), S2: R.pick([15, 20]) }), p => {
  const qd = p.Qm * 35 / p.S1 - p.Qm, Q1 = p.Qm + qd, S3 = (Q1 * p.S1 + p.Q2 * p.S2) / (Q1 + p.Q2);
  return { enonce: `Un bassin reçoit ${p.Qm} m³/h d'eau de mer à 35 ‰ et de l'eau douce. 1. Débit d'eau douce pour ${p.S1} ‰. 2. Sa sortie rejoint ${p.Q2} m³/h d'un second bassin à ${p.S2} ‰ dans un troisième. Salinité de ce dernier ?`, etapes: [
    N("Débit d'eau douce", qd, "m³/h", `${p.Qm} × 35 = (${p.Qm} + Qd) × ${p.S1} → <b>Qd = ${f(qd)} m³/h</b>.`, "sel", { fin: true }),
    N("Salinité du troisième bassin", S3, "‰", `(${f(Q1)} × ${p.S1} + ${p.Q2} × ${p.S2}) / (${f(Q1)} + ${p.Q2}) = <b>${f(S3, 1)} ‰</b>.`, "sel", { fin: true, ind: "Le premier bassin sort à Qm + Qd." }),
  ] };
});

// ---------- 22
ex(22, T3, "Remonter le TAC", "Masse = hausse de concentration × volume ; 1 mg/L dans 1 m³ = 1 g.",
  { V: 1, a: 10, b: 60 }, R => ({ V: R.pick([1, 5, 10, 20]), a: R.pick([10, 20, 30]), b: R.pick([60, 80, 100]) }), p => {
  const m = (p.b - p.a) * p.V;
  return { enonce: `Calculer la masse de CaCO₃ à ajouter dans ${p.V} m³ d'eau pour augmenter le TAC de ${p.a} à ${p.b} mg CaCO₃/L.`, etapes: [
    N("Masse de CaCO₃", m, "g", `Hausse de ${p.b - p.a} mg/L × ${p.V} m³ = <b>${g(m)} g</b>.`, "traitements", { fin: true, ind: "1 mg/L dans 1 m³ = 1 g." })] };
});

// ---------- 23
ex(23, T3, "Baisser le pH d'un étang à l'alun", "Volume → masse puis moles de CaCO₃ du TA → moles d'alun (÷ 3) → masse. Nouveau TAC = TAC − TA : le tampon reste.",
  { A: 2.5, P: 1, tac: 30, ta: 6 }, R => ({ A: R.pick([1, 2, 2.5, 4]), P: R.pick([1, 1.2, 1.5]), tac: R.pick([30, 40, 50]), ta: R.pick([6, 8, 10]) }), p => {
  const V = p.A * 1e4 * p.P, n = p.ta * V / 100, m = n / 3 * 594 / 1000;
  return { enonce: `Étang de ${g(p.A)} ha, ${f(p.P, 1)} m de profondeur, pH 9,5 en fin d'après-midi. TAC = ${p.tac} mg/L et TA = ${p.ta} mg/L (en CaCO₃). On neutralise seulement le TA avec de l'alun Al₂(SO₄)₃·14H₂O (M = 594 g/mol). M(CaCO₃) = 100 g/mol ; 1 mol d'alun neutralise l'équivalent de 3 mol de CaCO₃. 1. Masse d'alun. 2. Nouveau TAC.`, etapes: [
    N("Volume de l'étang", V, "m³", `${g(p.A)} ha = ${g(p.A * 1e4)} m² ; × ${g(p.P)} m = <b>${f(V, 0)} m³</b>.`, "volumes"),
    N("Moles de CaCO₃ à neutraliser", n, "mol", `${p.ta} g/m³ × ${f(V, 0)} m³ = ${f(p.ta * V / 1000, 0)} kg ; ÷ 100 g/mol = <b>${f(n, 0)} mol</b>.`, "traitements"),
    N("Masse d'alun", m, "kg", `${f(n, 0)} / 3 = ${f(n / 3, 0)} mol ; × 594 = <b>${f(m, 0)} kg</b>.`, "traitements", { fin: true }),
    N("Nouveau TAC", p.tac - p.ta, "mg/L", `${p.tac} − ${p.ta} = <b>${p.tac - p.ta} mg/L</b> de CaCO₃. Les bicarbonates restent : le pouvoir tampon est gardé et le pH ne s'effondre pas.`, "traitements", { fin: true, tol: 0 }),
  ], note: p.A === 2.5 && p.ta === 6 ? "Variante 2025 : « 1 mole d'alun réagit comme 6 moles de H⁺ sur 6 moles de CaCO₃ » et le TA n'est pas donné ; l'énoncé 2026 lève l'ambiguïté." : "" };
});

// ---------- 24, 25
const chaux = (V, co2, pc, r) => { const m = co2 * pc / 100 * V, n = m / 44, mc = n / 2 * 74; return [
  N("Masse de CO₂ à neutraliser", m, "g", `${pc} % de ${co2} = ${g(co2 * pc / 100)} mg/L ; × ${f(V)} m³ = <b>${f(m, 1)} g</b>.`, "traitements"),
  N("Masse de Ca(OH)₂", mc, "g", `n(CO₂) = ${f(m, 1)} / 44 = ${f(n, 3)} mol ; Ca(OH)₂ + 2 CO₂ → Ca(HCO₃)₂ : ${f(n / 2, 3)} mol × 74 = <b>${f(mc, 0)} g</b>. Avec Ca(OH)₂ + CO₂ → CaCO₃ + H₂O on trouverait le double (${f(2 * mc, 0)} g) : l'équation n'est pas dans les supports (à vérifier).`, "traitements", { fin: true, tol: 0.03, alt: [2 * mc], ind: "Écris l'équation, puis le rapport de moles." })]; };
ex(24, T3, "Éliminer le CO₂ à la chaux (bac rond)", "Volume → masse de CO₂ à retirer → moles → moles de Ca(OH)₂ selon l'équation → masse.",
  { D: 3, H: 1.5, r: 0.8, co2: 25 }, R => ({ D: R.pick([2, 3, 4]), H: R.pick([1.2, 1.5]), r: R.pick([0.8, 0.9]), co2: R.pick([20, 25, 30, 40]) }), p => {
  const V = PI * (p.D / 2) ** 2 * p.H * p.r;
  return { enonce: `Bac Ø = ${f(p.D, 1)} m, H = ${f(p.H)} m, rempli à ${Math.round(p.r * 100)} %, avec ${p.co2} mg/L de CO₂ libre. 1. Volume d'eau. 2. Masse de Ca(OH)₂ pour neutraliser 50 % du CO₂.`, etapes: [
    N("Volume d'eau", V, "m³", `π × ${g(p.D / 2)}² × ${g(p.H)} × ${g(p.r)} = <b>${f(V)} m³</b>.`, "volumes", { fin: true }), ...chaux(V, p.co2, 50)] };
});
ex(25, T3, "Éliminer le CO₂ à la chaux (bac rectangulaire)", "Même démarche qu'en exercice 24, avec un volume rectangulaire.",
  { L: 3, l: 2, h: 1.5, r: 0.9, co2: 25 }, R => ({ L: R.pick([3, 4]), l: R.pick([2, 1.5]), h: R.pick([1, 1.5]), r: R.pick([0.8, 0.9]), co2: R.pick([20, 25, 30]) }), p => {
  const V = p.L * p.l * p.h * p.r;
  return { enonce: `Un excès de CO₂ réduit l'absorption de l'oxygène par les poissons et acidifie l'eau (à ne pas dépasser : 10 à 15 mg/L). Un bac (L = ${g(p.L)} m ; l = ${g(p.l)} m ; h = ${g(p.h)} m ; rempli à ${Math.round(p.r * 100)} %) contient ${p.co2} mg/L de CO₂. Quantité de Ca(OH)₂ pour éliminer 50 % du CO₂ libre ?`, etapes: [
    N("Volume d'eau", V, "m³", `${g(p.L)} × ${g(p.l)} × ${g(p.h)} × ${g(p.r)} = <b>${f(V)} m³</b>.`, "volumes"), ...chaux(V, p.co2, 50)] };
});

// ---------- 26, 27
const thio = (V, c) => { const m = c * V / 1000, n = m / 71, mt = 2 * n * 248; return [
  N("Moles de Cl₂", n, "mol", `${g(c)} mg/L × ${f(V, 1)} L = ${f(m * 1000, 1)} mg = ${f(m, 4)} g ; ÷ 71 = <b>${f(n, 5)} mol</b>.`, "traitements"),
  N("Masse de thiosulfate", mt, "g", `2 × ${f(n, 5)} = ${f(2 * n, 5)} mol ; × 248 = <b>${f(mt)} g</b>.`, "traitements", { fin: true, ind: "2 moles de thiosulfate par mole de Cl₂." })]; };
ex(26, T3, "Déchlorer au thiosulfate (1)", "Volume → masse puis moles de Cl₂ → moles de thiosulfate (× 2 d'après l'équation) → masse (M = 248).",
  { a: 50, b: 75, c: 200, r: 0.8, cl: 2 }, R => ({ a: R.pick([40, 50, 60]), b: R.pick([60, 75, 100]), c: R.pick([150, 200]), r: R.pick([0.8, 0.85, 0.9]), cl: R.pick([1, 1.5, 2, 3]) }), p => {
  const V = p.a * p.b * p.c / 1000 * p.r;
  return { enonce: `Dans un bac rectangulaire (${p.a} cm × ${p.b} cm × ${p.c} cm ; rempli à ${Math.round(p.r * 100)} %) d'eau douce on mesure ${f(p.cl, 1)} mg/L de chlore Cl₂. Quelle quantité de thiosulfate de sodium faut-il pour éliminer tout le chlore libre ? Cl₂ + 2 Na₂S₂O₃,5H₂O → Na₂S₄O₆ + 2 NaCl + 10 H₂O.`, etapes: [
    N("Volume d'eau", V, "L", `${g(p.a / 100)} × ${g(p.b / 100)} × ${g(p.c / 100)} × ${g(p.r)} = ${g(V / 1000)} m³ = <b>${f(V, 1)} L</b>.`, "volumes", { ind: "Convertis les cm en m d'abord." }), ...thio(V, p.cl)] };
});
ex(27, T3, "Déchlorer au thiosulfate (2)", "Même démarche qu'en exercice 26.",
  { a: 50, b: 75, c: 200, r: 0.85, cl: 1.5 }, R => ({ a: R.pick([40, 50, 60]), b: R.pick([60, 75, 100]), c: R.pick([150, 200]), r: R.pick([0.8, 0.85, 0.9]), cl: R.pick([1, 1.5, 2, 3]) }), p => {
  const V = p.a * p.b * p.c / 1000 * p.r;
  return { enonce: `Un bac rectangulaire de ${p.a} cm × ${p.b} cm × ${f(p.c / 100)} m, rempli à ${Math.round(p.r * 100)} %, contient ${f(p.cl, 1)} mg/L de Cl₂ libre. Calculer la masse de Na₂S₂O₃,5H₂O nécessaire pour éliminer 100 % du chlore libre (équation de l'exercice 26).`, etapes: [
    N("Volume d'eau", V, "L", `${g(p.a / 100)} × ${g(p.b / 100)} × ${g(p.c / 100)} × ${g(p.r)} = <b>${f(V, 1)} L</b>.`, "volumes"), ...thio(V, p.cl)] };
});

// ---------- 28
ex(28, T3, "Doser un herbicide au cuivre", "Volume → masse de cuivre (ppm = g/m³) → masse de produit (÷ teneur en cuivre).",
  { A: 0.25, P: 0.85, pc: 11, c: 0.1 }, R => ({ A: R.pick([0.25, 0.5, 1]), P: R.pick([0.85, 1, 1.2]), pc: R.pick([8, 11, 20]), c: R.pick([0.1, 0.2]) }), p => {
  const V = p.A * 1e4 * p.P, cu = p.c * V, m = cu / (p.pc / 100) / 1000;
  return { enonce: `On traite un bassin de ${g(p.A)} ha et ${g(p.P)} m de profondeur avec un herbicide contenant ${p.pc} % de cuivre. Il faut obtenir ${g(p.c)} ppm de Cu. Quantité d'herbicide ?`, etapes: [
    N("Volume du bassin", V, "m³", `${g(p.A)} ha = ${g(p.A * 1e4)} m² ; × ${g(p.P)} = <b>${f(V, 0)} m³</b>.`, "volumes"),
    N("Masse de cuivre", cu, "g", `${g(p.c)} ppm = ${g(p.c)} g/m³ ; × ${f(V, 0)} = <b>${f(cu, 1)} g</b>.`, "traitements"),
    N("Masse d'herbicide", m, "kg", `${f(cu, 1)} / ${g(p.pc / 100)} = ${f(m * 1000, 0)} g = <b>${f(m)} kg</b>.`, "traitements", { fin: true }),
  ] };
});

// ---------- 29
ex(29, T3, "Traitement au formol", "Volume → masse de matière active (mg/L = g/m³) → masse de solution (÷ teneur) → volume (÷ densité).",
  { A: 1, P: 1, c: 15, pc: 60 }, R => ({ A: R.pick([0.5, 1, 2]), P: R.pick([1, 1.2]), c: R.pick([15, 20, 25]), pc: R.pick([40, 60]) }), p => {
  const mF = p.c * p.A * 1e4 * p.P / 1000, ms = mF / (p.pc / 100), v = ms / 1.102;
  return { enonce: `On traite un bassin (surface ${g(p.A)} ha ; profondeur ${g(p.P)} m) contre des ectoparasites : formaldéhyde visé à ${p.c} mg/L. La solution commerciale est à ${p.pc} % et a une densité de 1,102 g/mL. Volume de solution commerciale ?`, etapes: [
    N("Masse de formaldéhyde", mF, "kg", `${f(p.A * 1e4 * p.P, 0)} m³ × ${p.c} g/m³ = <b>${g(mF)} kg</b>.`, "traitements"),
    N("Volume de solution commerciale", v, "L", `${g(mF)} / ${g(p.pc / 100)} = ${f(ms, 1)} kg ; ÷ 1,102 = <b>${f(v, 1)} L</b>.`, "traitements", { fin: true, ind: "1,102 g/mL = 1,102 kg/L." }),
  ] };
});

// ---------- 30
ex(30, T4, "Part d'ammoniac toxique", "pKa = 10,068 − 0,033 T ; NH₃ % = 100 / (1 + 10^(pKa − pH)) ; × TAN ; × 17/14 pour passer de mg N à mg NH₃.",
  { T: 26, pH: 8, tan: 1.5 }, R => ({ T: R.pick([18, 22, 26, 30]), pH: R.pick([7.5, 8, 8.5]), tan: R.pick([0.5, 1, 1.5, 2]) }), p => {
  const pka = 10.068 - 0.033 * p.T, pc = 100 / (1 + 10 ** (pka - p.pH)), n = p.tan * pc / 100;
  return { enonce: `À ${p.T} °C et pH ${f(p.pH, 1)}, TAN = ${f(p.tan, 1)} mg N/L (TAN = NH₃ + NH₄⁺). 1. Calculer la fraction de NH₃ libre. 2. Donner la concentration en NH₃.`, etapes: [
    N(`pKa à ${p.T} °C`, pka, "", `10,068 − 0,033 × ${p.T} = <b>${f(pka, 3)}</b>.`, "azote", { tol: 0.005 }),
    N("Fraction de NH₃", pc, "%", `100 / (1 + 10^(${f(pka, 3)} − ${f(p.pH, 1)})) = <b>${f(pc)} %</b>.`, "azote", { fin: true }),
    N("NH₃ en mg N/L", n, "mg N/L", `${f(p.tan, 1)} × ${f(pc / 100, 4)} = <b>${f(n, 3)} mg N/L</b>.`, "azote", { fin: true, alt: [n * 17 / 14] }),
    N("NH₃ en mg NH₃/L", n * 17 / 14, "mg/L", `${f(n, 3)} × 17 / 14 = <b>${f(n * 17 / 14, 3)} mg NH₃/L</b>. Seuils : chevrette 0,01 ; ombrine 0,06 ; tilapia 0,1 mg/L.`, "azote", { fin: true, ind: "× 1,214 (17/14)." }),
  ] };
});

// ---------- 31
const O2N = 64 / 18;
ex(31, T4, "Dimensionner un biofiltre", "S = V / H → D = √(4S/π) ; Q = v × S ; t = V / Q ; O₂ : 2 mol d'O₂ par mol de NH₄⁺ (3,56 g/g ; le cours donne 4 g/g en moyenne).",
  { V: 3.5, H: 1.2, v: 10, nh: 0.5 }, R => ({ V: R.pick([2, 3.5, 5, 6]), H: R.pick([1, 1.2, 1.5]), v: R.pick([8, 10, 12, 15]), nh: R.pick([0.5, 1, 1.5]) }), p => {
  const S = p.V / p.H, D = Math.sqrt(4 * S / PI), Q = p.v * S, t = p.V / Q * 60, o = p.nh * O2N;
  return { enonce: `Filtre biologique cylindrique : ${f(p.V)} m³ de média sur ${f(p.H)} m de hauteur. 1. Diamètre. 2. Débit pour une vitesse de passage de ${p.v} m/h. 3. Temps de séjour hydraulique. 4. O₂ requis pour oxyder complètement ${f(p.nh, 1)} mg/L de NH₄⁺.`, etapes: [
    N("Section du filtre", S, "m²", `S = V / H = ${g(p.V)} / ${g(p.H)} = <b>${f(S, 3)} m²</b>.`, "azote"),
    N("Diamètre", D, "m", `S = π D² / 4 → D = √(4 × ${f(S, 3)} / π) = <b>${f(D)} m</b>.`, "volumes", { fin: true }),
    N("Débit", Q, "m³/h", `Q = v × S = ${p.v} × ${f(S, 3)} = <b>${f(Q, 1)} m³/h</b>.`, "azote", { fin: true }),
    N("Temps de séjour", t, "min", `t = V / Q = ${g(p.V)} / ${f(Q, 1)} = ${f(t / 60, 3)} h = <b>${f(t, 1)} min</b> (= H / v).`, "azote", { fin: true }),
    N("O₂ requis par litre", o, "mg/L", `2 mol d'O₂ par mol de NH₄⁺ : ${f(p.nh, 1)} × 64 / 18 = <b>${f(o)} mg/L</b> (avec les 4 g/g du cours : ${f(4 * p.nh, 1)} mg/L). Sur le débit : ${f(o * Q, 0)} g O₂/h.`, "azote", { fin: true, tol: 0.03, alt: [4 * p.nh], ind: "Additionne les O₂ des deux réactions de nitrification." }),
  ] };
});

// ---------- 32
ex(32, T4, "Circuit fermé : renouvellement et biofiltre", "Volume total (bassins + tampon, + 5 %) ; eau neuve = % de ce volume, partagée par bilan de sel ; O₂ = NH₄⁺ × 64/18 ; média = débit de recirculation × temps de séjour.",
  { tp: 1, nb: 3, L: 4, l: 3, h: 1.5, r: 0.9, S: 25, ren: 5, rec: 300, nh: 0.5, t: 5 },
  R => ({ tp: R.pick([1, 2]), nb: R.pick([2, 3, 4]), L: R.pick([3, 4]), l: R.pick([2, 3]), h: R.pick([1.2, 1.5]), r: R.pick([0.9, 0.85]), S: R.pick([20, 25, 30]), ren: R.pick([5, 10]), rec: R.pick([200, 300]), nh: R.pick([0.5, 1]), t: R.pick([5, 10]) }), p => {
  const Vb = p.nb * p.L * p.l * p.h * p.r, V = (Vb + p.tp) * 1.05, ren = V * p.ren / 100, mer = ren * p.S / 35, Q = V * p.rec / 100, o = p.nh * O2N;
  return { enonce: `Un circuit fermé : bac tampon de ${f(p.tp, 1)} m³ et ${p.nb} bassins ${f(p.L, 1)} × ${f(p.l, 1)} × ${f(p.h, 1)} m remplis à ${Math.round(p.r * 100)} %. Le reste du circuit (hors biofiltre) = 5 % du volume bassins + bac tampon. Eau à ${p.S} ‰ (mer à 35 ‰), renouvellement ${p.ren} % du volume total par jour, recirculation ${p.rec} % du volume total par heure, ${f(p.nh, 1)} ppm de NH₄⁺. 1. Débits d'eau douce et de mer neuves. 2. O₂ en tête de biofiltre pour nitrifier 100 % du NH₄⁺ dans 1 m³. 3. Volume de média pour un temps de séjour de ${p.t} min.`, etapes: [
    N("Volume total du circuit", V, "m³", `Bassins : ${p.nb} × ${g(p.L)} × ${g(p.l)} × ${g(p.h)} × ${g(p.r)} = ${f(Vb)} m³ ; + ${g(p.tp)} = ${f(Vb + p.tp)} ; × 1,05 = <b>${f(V)} m³</b>.`, "volumes"),
    N("Eau neuve par jour", ren, "m³/j", `${p.ren} % de ${f(V)} = <b>${f(ren, 3)} m³/j</b>.`, "sel"),
    N("Eau de mer neuve", mer, "m³/j", `${f(ren, 3)} × ${p.S} / 35 = <b>${f(mer, 3)} m³/j</b> ; eau douce : ${f(ren - mer, 3)} m³/j.`, "sel", { fin: true }),
    N("Eau douce neuve", ren - mer, "m³/j", `${f(ren, 3)} − ${f(mer, 3)} = <b>${f(ren - mer, 3)} m³/j</b>.`, "sel", { fin: true }),
    N(`O₂ pour nitrifier ${f(p.nh, 1)} ppm de NH₄⁺`, o, "mg/L", `${f(p.nh, 1)} g de NH₄⁺ dans 1 m³ × 64 / 18 = <b>${f(o)} mg/L</b> en tête de biofiltre (${f(4 * p.nh, 1)} mg/L avec les 4 g/g du cours).`, "azote", { fin: true, tol: 0.03, alt: [4 * p.nh] }),
    N("Débit de recirculation", Q, "m³/h", `${p.rec} % de ${f(V)} = <b>${f(Q, 1)} m³/h</b>.`, "azote"),
    N("Volume de média", Q * p.t / 60, "m³", `V = Q × t = ${f(Q, 1)} × ${p.t} / 60 = <b>${f(Q * p.t / 60)} m³</b>.`, "azote", { fin: true, ind: "t en heures." }),
  ] };
});

// ---------- 33
ex(33, T5, "Bulles dans un aquarium surchauffé", "Comparer la mesure à Csat avant et après chauffage : si le taux dépasse 100 %, l'eau rejette le gaz en trop sous forme de bulles.",
  { T1: 27, T2: 35 }, R => ({ T1: R.pick([24, 25, 27]), T2: R.pick([32, 34, 35, 36]) }), p => {
  const c1 = csat(p.T1, 0), C = Math.round(c1 * 10) / 10, c2 = csat(p.T2, 0);
  return { enonce: `Aquarium tropical d'eau douce, stagnant, à ${p.T1} °C, 1 atm. L'oxymètre donne ${f(C, 1)} ppm d'O₂. Le chauffage se dérègle, la température monte à ${p.T2} °C et des bulles se forment sur les parois. Expliquer.`, etapes: [
    N(`Csat à ${p.T1} °C`, c1, "mg/L", `475 / (${p.T1} + 33,5) = <b>${f(c1)} mg/L</b> : l'eau est à saturation.`, "oxygene"),
    N(`Csat à ${p.T2} °C`, c2, "mg/L", `475 / (${p.T2} + 33,5) = <b>${f(c2)} mg/L</b>.`, "oxygene", { fin: true }),
    N(`Taux de saturation à ${p.T2} °C`, C / c2 * 100, "%", `${f(C, 1)} / ${f(c2)} × 100 = <b>${f(C / c2 * 100, 0)} %</b>.`, "oxygene", { fin: true }),
    TXT("Explique la formation des bulles.", "En chauffant, l'eau dissout moins de gaz (loi de Henry, solubilité qui baisse avec T). L'eau devient sursaturée et, peu brassée, rejette l'excès de gaz (O₂ et N₂) en bulles sur les parois.", "oxygene", { fin: true }),
  ] };
});

// ---------- 34
ex(34, T5, "Saturation en surface et au fond", "Csat en surface (Gameson) ; au fond on corrige par la pression de toute la colonne d'eau ; apport = (C visée − C mesurée) × volume utile.",
  { L: 40, l: 30, h: 3.5, T: 25, S: 39, C: 4.5, Cv: 7 }, R => ({ L: R.pick([30, 40, 50]), l: R.pick([20, 30]), h: R.pick([3, 3.5, 4]), T: R.pick([20, 25]), S: R.pick([35, 37, 39]), C: R.pick([4, 4.5, 5]), Cv: R.pick([6.5, 7]) }), p => {
  const c = csat(p.T, p.S), w = pH2O(p.T, p.S), dP = 9.81 * p.h, ch = c * (101.3 + dP - w) / (101.3 - w), V = p.L * p.l * p.h * 0.95, m = (p.Cv - p.C) * V / 1000;
  return { enonce: `Zone d'élevage en mer ${p.L} × ${p.l} m, profondeur ${f(p.h, 1)} m (volume utile = surface × hauteur × 0,95), ${p.T} °C, S = ${p.S} ‰. On mesure ${f(p.C, 1)} mg/L au fond. 1. Csat en surface. 2. Csat au fond. 3. Apport d'O₂ pour atteindre ${f(p.Cv, 1)} mg/L dans le volume utile.`, etapes: [
    N("Csat en surface", c, "mg/L", `(475 − 2,65 × ${p.S}) / (${p.T} + 33,5) = <b>${f(c)} mg/L</b>.`, "oxygene", { fin: true }),
    N(`Pression de vapeur d'eau à ${p.T} °C, ${p.S} ‰`, w, "kPa", `Weiss et Price avec T = ${f(p.T + 273.15)} K : <b>${f(w)} kPa</b>.`, "oxygene", { tol: 0.03, ind: "101325 × e^(24,4543 − 67,4509 × 100/T − 4,8489 × ln(T/100) − 0,000544 × S), en Pa." }),
    N("Csat au fond", ch, "mg/L", `ΔP = 9,81 × ${g(p.h)} = ${f(dP)} kPa (toute la hauteur). ${f(c)} × (101,3 + ${f(dP)} − ${f(w)}) / (101,3 − ${f(w)}) = <b>${f(ch)} mg/L</b>.`, "oxygene", { fin: true, tol: 0.03 }),
    N("Volume utile", V, "m³", `${p.L} × ${p.l} × ${g(p.h)} × 0,95 = <b>${f(V, 0)} m³</b>.`, "volumes"),
    N("Apport d'O₂", m, "kg", `(${f(p.Cv, 1)} − ${f(p.C, 1)}) g/m³ × ${f(V, 0)} m³ = <b>${f(m)} kg</b>.`, "oxygene", { fin: true, ind: "ΔC × V." }),
  ] };
});

// ---------- 35
ex(35, T5, "Dimensionner un bullage en SAR", "Biomasse → ration → ConsO₂ = Ra × A / 24 → AO (bilan entrée/sortie) → AOR (marge) → AOS = AOR / F → débit d'air = AOS / (1,293 × 0,232 × RO).",
  { nb: 10, vb: 1500, T: 24, d: 25, ra: 2 }, R => ({ nb: R.pick([8, 10, 12]), vb: R.pick([1000, 1500, 2000]), T: R.pick([20, 22, 24, 26]), d: R.pick([20, 25, 30]), ra: R.pick([1.5, 2]) }), p => {
  const V = p.nb * p.vb / 1000, A = V * p.d * p.ra / 100, cons = A / 24, AO = V * (5 - 5.5) / 1000 + cons, AOR = 1.2 * AO, c = csat(p.T, 0), th = 1.024 ** (p.T - 20), F = th * (c - 5) / CS20, AOS = AOR / F, Qa = AOS / (1.293 * 0.232 * 0.3);
  return { enonce: `SAR en eau douce : ${p.nb} bacs de ${f(p.vb, 0)} L, ${p.T} °C, ${p.d} kg/m³, ration ${g(p.ra)} % de la biomasse par jour, performances moyennes. Entrée 5,5 ppm d'O₂, sortie 5 ppm ; objectif ≥ 5 ppm. Bullage fines bulles, renouvellement 100 % du volume total par heure. 1. Consommation d'O₂. 2. Apport en oxygène (AO). 3. AOS si AOR = 120 % de l'AO (α = 1). 4. Débit d'air de la soufflante avec RO = 0,3.`, etapes: [
    N("Ration journalière", A, "kg/j", `${f(V, 1)} m³ × ${p.d} = ${f(V * p.d, 0)} kg ; × ${g(p.ra / 100)} = <b>${f(A)} kg/j</b>.`, "oxygene"),
    N("Consommation d'O₂", cons, "kg O₂/h", `Ra = 1 (performances moyennes) : ${f(A)} / 24 = <b>${f(cons, 4)} kg/h</b>.`, "oxygene", { fin: true, ind: "ConsO₂ = Ra × A / 24." }),
    N("Apport en oxygène AO", AO, "kg O₂/h", `Débit ${f(V, 1)} m³/h : ${f(V, 1)} × (5 − 5,5) / 1000 + ${f(cons, 4)} = <b>${f(AO, 3)} kg/h</b>.`, "oxygene", { fin: true, ind: "BO = Q × (Csortie − Centrée) / 1000 + ConsO₂." }),
    N("Facteur F", F, "", `Csat(${p.T}) = ${f(c)} ; 1,024^${p.T - 20} = ${f(th, 3)} ; F = 1 × ${f(th, 3)} × (${f(c)} − 5) / 8,88 = <b>${f(F, 3)}</b>.`, "transfert", { tol: 0.03 }),
    N("AOS", AOS, "kg O₂/h", `AOR = 1,2 × ${f(AO, 3)} = ${f(AOR, 3)} ; AOS = ${f(AOR, 3)} / ${f(F, 3)} = <b>${f(AOS)} kg/h</b>.`, "transfert", { fin: true, tol: 0.03 }),
    N("Débit d'air", Qa, "Nm³/h", `${f(AOS, 3)} / (1,293 × 0,232 × 0,3) = <b>${f(Qa, 1)} Nm³/h</b>.`, "transfert", { fin: true, tol: 0.03 }),
  ] };
});

// ---------- 36
ex(36, T5, "Cascade avec pompe de relevage", "Csat → rendement E de la chute → Cout = E (Csat − Cin) + Cin ; P = Q ρ g h ; ASR = Q (Cout − Cin) / P, Cout plafonné à 90 % de Csat.",
  { h: 1.8, Q: 50, T: 18, Cin: 3.5 }, R => ({ h: R.pick([1, 1.5, 1.8, 2.4]), Q: R.pick([40, 50, 80]), T: R.pick([15, 18, 22]), Cin: R.pick([3, 3.5, 4]) }), p => {
  const c = csat(p.T, 0), E = 1 - 1 / (1 + 0.69 * p.h * (1 - 0.11 * p.h) * (1 + 0.046 * p.T)), co = E * (c - p.Cin) + p.Cin, cm = 0.9 * c, ce = Math.min(co, cm);
  const P = p.Q / 3600 * 1000 * 9.81 * p.h, AOR = p.Q * (ce - p.Cin), ASR = AOR / P;
  return { enonce: `Chute d'eau douce de ${f(p.h, 1)} m avec plaque réceptrice, ${p.Q} m³/h, ${p.T} °C. 1. Csat. 2. O₂ en aval si l'entrée est à ${f(p.Cin, 1)} mg/L. 3. Puissance hydraulique de la pompe de relevage. 4. ASR, sachant qu'on ne dépasse pas 90 % de la saturation.`, etapes: [
    N("Csat", c, "mg/L", `475 / (${p.T} + 33,5) = <b>${f(c)} mg/L</b>.`, "oxygene", { fin: true }),
    N("Rendement E", E, "", `1 − 1 / [1 + 0,69 × ${g(p.h)} × (1 − 0,11 × ${g(p.h)}) × (1 + 0,046 × ${p.T})] = <b>${f(E, 3)}</b>.`, "transfert", { tol: 0.01 }),
    N("O₂ en aval", co, "mg/L", `${f(E, 3)} × (${f(c)} − ${f(p.Cin, 1)}) + ${f(p.Cin, 1)} = <b>${f(co)} mg/L</b>.`, "transfert", { fin: true }),
    N("Puissance hydraulique", P, "W", `(${p.Q} / 3600) × 1000 × 9,81 × ${g(p.h)} = <b>${f(P, 0)} W</b>.`, "transfert", { fin: true, ind: "Q en m³/s." }),
    N("ASR", ASR, "kg O₂/kWh", `90 % de Csat = ${f(cm)} mg/L ${co > cm ? `: la sortie (${f(co)}) est plafonnée à ${f(cm)}` : `: la sortie (${f(co)}) reste en dessous`}. AOR = ${p.Q} × (${f(ce)} − ${f(p.Cin, 1)}) = ${f(AOR, 0)} g/h ; ASR = ${f(AOR / 1000, 3)} / ${f(P / 1000, 3)} = <b>${f(ASR)} kg O₂/kWh</b>.`, "transfert", { fin: true, tol: 0.03 }),
  ], note: p.h === 1.8 && p.Q === 50 ? "Variante 2025 : la question 4 demande l'ASB." : "" };
});

// ---------- 37
ex(37, T5, "Choisir des roues à aubes", "AOR → AOS = AOR / F → puissance = AOS / ASB pour chaque modèle → nombre d'appareils arrondi au-dessus.",
  { T: 28, aor: 50, b1: 1.5, b2: 2 }, R => ({ T: R.pick([24, 26, 28, 30]), aor: R.pick([40, 50, 80, 100]), b1: R.pick([1.2, 1.5]), b2: R.pick([1.8, 2, 2.5]) }), p => {
  const c = csat(p.T, 0), th = 1.024 ** (p.T - 20), F = 0.9 * th * (c - 5) / CS20, AOS = p.aor / F / 24, P1 = AOS / p.b1, P2 = AOS / p.b2;
  return { enonce: `Étang d'eau douce de 1,5 ha, profondeur 1,2 m, ${p.T} °C. Objectif ≥ 5 mg/L. Besoin en oxygène (AOR) : ${p.aor} kg O₂/j. Roues à aubes d'ASB ${g(p.b1)} ou ${g(p.b2)} kg O₂/kWh, α = 0,9. 1. Quel modèle pour la puissance totale la plus faible ? 2. Nombre d'aérateurs de 1 kW pour chaque modèle.`, etapes: [
    N("Facteur F", F, "", `Csat(${p.T}) = ${f(c)} ; 1,024^${p.T - 20} = ${f(th, 3)} ; F = 0,9 × ${f(th, 3)} × (${f(c)} − 5) / 8,88 = <b>${f(F, 3)}</b>.`, "transfert", { tol: 0.03 }),
    N("AOS requis", AOS, "kg O₂/h", `${p.aor} / 24 = ${f(p.aor / 24, 3)} kg/h ; ÷ ${f(F, 3)} = <b>${f(AOS)} kg/h</b>.`, "transfert", { tol: 0.03 }),
    N(`Puissance avec ASB = ${g(p.b1)}`, P1, "kW", `${f(AOS)} / ${g(p.b1)} = <b>${f(P1)} kW</b> (avec ASB = ${g(p.b2)} : ${f(P2)} kW).`, "transfert", { tol: 0.03, ind: "P = AOS / ASB." }),
    CH("Quel modèle choisir ?", [`ASB ${g(p.b1)} kg O₂/kWh`, `ASB ${g(p.b2)} kg O₂/kWh`], 1, `Le modèle à <b>${g(p.b2)} kg O₂/kWh</b> : il demande moins de puissance pour le même AOS.`, "transfert", { fin: true }),
    N(`Nombre d'aérateurs (ASB ${g(p.b1)})`, ceil(P1), "", `${f(P1)} kW → <b>${ceil(P1)}</b> aérateurs de 1 kW.`, "transfert", { fin: true, tol: 0, ind: "Arrondir au-dessus." }),
    N(`Nombre d'aérateurs (ASB ${g(p.b2)})`, ceil(P2), "", `${f(P2)} kW → <b>${ceil(P2)}</b> aérateurs de 1 kW.`, "transfert", { fin: true, tol: 0 }),
  ], note: "Méthode : AOS = AOR / F puis P = AOS / ASB (démarche du cours). Une autre lecture de l'énoncé est possible (à vérifier)." };
});

// ---------- 38
ex(38, T5, "Combler un déficit en oxygène", "Masse manquante = déficit (g/m³) × volume ; apport horaire = masse / durée ; nombre d'appareils arrondi au-dessus.",
  { V: 2000, d: 3, u: 3, h: 4 }, R => ({ V: R.pick([1500, 2000, 3000, 5000]), d: R.pick([2, 3, 4]), u: R.pick([2, 3]), h: R.pick([2, 3, 4]) }), p => {
  const m = p.V * p.d / 1000, r = m / p.h;
  return { enonce: `Un bassin de ${f(p.V, 0)} m³ présente un déficit de ${p.d} mg/L. 1. Masse totale d'O₂ manquante. 2. Si un hydroéjecteur fournit ${p.u} kg O₂/h effectifs, nombre d'unités pour corriger le déficit en ${p.h} h.`, etapes: [
    N("Masse d'O₂ manquante", m, "kg", `${p.d} g/m³ × ${f(p.V, 0)} m³ = <b>${g(m)} kg</b>.`, "oxygene", { fin: true }),
    N("Apport horaire nécessaire", r, "kg/h", `${g(m)} / ${p.h} = <b>${f(r)} kg/h</b>.`, "oxygene"),
    N("Nombre d'hydroéjecteurs", ceil(r / p.u), "", `${f(r)} / ${p.u} = ${f(r / p.u)} → <b>${ceil(r / p.u)}</b> unité(s).`, "oxygene", { fin: true, tol: 0, ind: "Arrondir au-dessus." }),
  ], note: p.V === 2000 && p.d === 3 ? "Variante 2025 : on précise 20 °C et 0 ‰ (sans effet sur le calcul)." : "" };
});

// ---------- 39
ex(39, T5, "Aérateur et réduction du débit", "AOR = ASB × P ; à débit Q, l'aérateur ajoute AOR / Q (g/m³) ; on ne dépasse jamais 90 % de Csat avec de l'air ; baisser le débit gaspille l'aérateur.",
  { S: 35, T: 15, pa: 40, P: 1, asb: 410, Q1: 100, Q2: 25 }, R => ({ S: R.pick([35, 38]), T: R.pick([12, 15, 18]), pa: R.pick([40, 50]), P: R.pick([1, 2]), asb: R.pick([410, 600]), Q1: R.pick([100, 150]), Q2: R.pick([25, 30]) }), p => {
  const c = csat(p.T, p.S), cin = p.pa / 100 * c, aor = p.asb * p.P, c1 = cin + aor / p.Q1, c2 = cin + aor / p.Q2, cm = 0.9 * c, asr = p.Q2 * (Math.min(c2, cm) - cin) / 1000 / p.P;
  return { enonce: `On pompe de l'eau de mer à ${p.S} ‰ et ${p.T} °C ; elle arrive à ${p.pa} % de la saturation, le maximum atteignable étant 90 %. Aérateur de ${p.P} kW en tête de bassin, ASB = ${p.asb} g O₂/kWh. Débit actuel ${p.Q1} m³/h, à réduire à ${p.Q2} m³/h. 1. Csat et O₂ à l'arrivée. 2. AOR de l'aérateur (sans facteurs de correction). 3. Concentration et taux de saturation en sortie à ${p.Q1} m³/h. 4. Idem en théorie à ${p.Q2} m³/h. 5. Concentration maximale réelle en sortie. 6. ASR réel à ${p.Q2} m³/h.`, etapes: [
    N("Csat", c, "mg/L", `(475 − 2,65 × ${p.S}) / (${p.T} + 33,5) = <b>${f(c)} mg/L</b>.`, "oxygene", { fin: true }),
    N("O₂ à l'arrivée", cin, "mg/L", `${g(p.pa / 100)} × ${f(c)} = <b>${f(cin)} mg/L</b>.`, "oxygene", { fin: true }),
    N("AOR", aor, "g O₂/h", `Sans corrections, AOR = ASB × P = ${p.asb} × ${p.P} = <b>${aor} g O₂/h</b>.`, "transfert", { fin: true, tol: 0.01 }),
    N(`Sortie à ${p.Q1} m³/h`, c1, "mg/L", `${f(cin)} + ${aor} / ${p.Q1} = <b>${f(c1)} mg/L</b>, soit ${f(c1 / c * 100, 0)} % de saturation${c1 > cm ? " (au-dessus du plafond de 90 %)" : ""}.`, "transfert", { fin: true, ind: "ΔC = AOR / Q (g/m³)." }),
    N(`Sortie théorique à ${p.Q2} m³/h`, c2, "mg/L", `${f(cin)} + ${aor} / ${p.Q2} = <b>${f(c2)} mg/L</b>, soit ${f(c2 / c * 100, 0)} % : impossible avec de l'air.`, "transfert", { fin: true }),
    N("Sortie réelle maximale", cm, "mg/L", `0,90 × ${f(c)} = <b>${f(cm)} mg/L</b>.`, "oxygene", { fin: true }),
    N(`ASR à ${p.Q2} m³/h`, asr, "kg O₂/kWh", `AOR réel = ${p.Q2} × (${f(Math.min(c2, cm))} − ${f(cin)}) = ${f(asr * 1000 * p.P, 0)} g/h ; ÷ ${p.P} kW = <b>${f(asr, 3)} kg O₂/kWh</b>.`, "transfert", { fin: true, tol: 0.03 }),
  ], note: p.asb === 410 && p.Q1 === 100 && p.S === 35 ? "Variante 2025 : pas de 35 ‰ ni de 1 kW, et pas de question 1." : "" };
});

// ---------- 40
ex(40, T5, "Oxygène pur sur une partie du débit", "Volume → débit total ; tout le débit doit gagner (C visée − C sortie biofiltre) ; cet O₂ passe par le débit traité ; injecté = dissous / rendement.",
  { nb: 10, vb: 20, rec: 300, cin: 4.2, cv: 12, fr: 20, rd: 95 }, R => ({ nb: R.pick([6, 8, 10]), vb: R.pick([10, 20, 30]), rec: R.pick([200, 300]), cin: R.pick([4, 4.2, 5]), cv: R.pick([10, 12]), fr: R.pick([20, 25]), rd: R.pick([90, 95]) }), p => {
  const V = p.nb * p.vb * 1.3, Q = V * p.rec / 100, Qt = Q * p.fr / 100, dis = Q * (p.cv - p.cin), ct = p.cin + dis / Qt, inj = dis / (p.rd / 100) / 1000;
  return { enonce: `SAR de ${p.nb} bassins de ${p.vb} m³ d'eau de mer ; le reste du système = 30 % du volume des bassins ; débit = ${p.rec} % du volume total par heure. Sortie de biofiltre à ${f(p.cin, 1)} mg/L d'O₂ ; on veut ${p.cv} ppm en entrée de bassin. On injecte de l'O₂ pur dans ${p.fr} % du débit total, dans une colonne sous pression de rendement ${p.rd} %. 1. Volume total. 2. O₂ pur à injecter (kg/h).`, etapes: [
    N("Volume total", V, "m³", `${p.nb} × ${p.vb} × 1,3 = <b>${g(V)} m³</b>.`, "volumes", { fin: true }),
    N("Débit total", Q, "m³/h", `${g(p.rec / 100)} × ${g(V)} = <b>${g(Q)} m³/h</b> ; débit traité Qt = ${p.fr} % = ${g(Qt)} m³/h.`, "transfert"),
    N("O₂ à dissoudre", dis / 1000, "kg/h", `Tout le débit doit gagner ${p.cv} − ${f(p.cin, 1)} = ${f(p.cv - p.cin, 1)} mg/L : ${g(Q)} × ${f(p.cv - p.cin, 1)} = ${f(dis, 0)} g/h = <b>${f(dis / 1000)} kg/h</b>.`, "transfert", { ind: "Le by-pass n'apporte rien : tout vient du débit traité." }),
    N("O₂ en sortie de colonne", ct, "mg/L", `Ct,out = ${f(p.cin, 1)} + ${f(dis, 0)} / ${g(Qt)} = <b>${f(ct, 1)} mg/L</b>.`, "transfert"),
    N("O₂ pur à injecter", inj, "kg/h", `${f(dis / 1000, 3)} / ${g(p.rd / 100)} = <b>${f(inj)} kg/h</b>.`, "transfert", { fin: true, ind: "Rendement = O₂ dissous / O₂ injecté." }),
  ], note: p.nb === 10 && p.cv === 12 ? "Variante 2025 : on précise 35 ‰ et 16 °C (sans effet sur le calcul)." : "" };
});

// ---------- tirage pseudo-aléatoire reproductible (même graine → mêmes valeurs)
function rng(seed) {
  let a = seed >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { pick: arr => arr[Math.floor(r() * arr.length)], int: (a, b) => a + Math.floor(r() * (b - a + 1)),
    some: (n, k) => { const ix = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ix[i], ix[j]] = [ix[j], ix[i]]; } return ix.slice(0, k); } };
}
// graine 0 = valeurs du TD
function construire(n, graine = 0) {
  const e = E.find(x => x.n === n); if (!e) return null;
  const p = graine ? e.alea(rng(graine)) : e.p;
  return { n, theme: e.theme, titre: e.titre, retenir: e.retenir, graine, note: "", ...e.make(p) };
}
window.EXOS = { liste: E.map(({ n, theme, titre }) => ({ n, theme, titre })), construire, ABAQUE };
})();
