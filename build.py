#!/usr/bin/env python3
"""Génère data.js : rappels de cours + 40 exercices du TD physico-chimie 2026, découpés en étapes.
Toutes les valeurs attendues sont calculées ici (jamais tapées à la main). Lancer : python3 build.py"""
import json, math

PI = math.pi
def f(x, d=2):
    """Nombre au format français : virgule, espace fine pour les milliers."""
    s = f"{x:,.{d}f}".replace(",", " ").replace(".", ",")
    return s

SRC_NOT = "Notions fondamentales de chimie pour l'aquaculteur (2026)"
SRC_GES = "Gestion des paramètres physico-chimiques de l'eau en aquaculture (2026)"
SRC_GAZ = "Cours Gaz dissous (2026-2027)"
SRC_TD = "TD physico-chimie de l'eau (2026)"

# ---------------------------------------------------------------- rappels de cours
COURS = [
 {"id": "moles", "titre": "Moles et concentrations", "src": [SRC_NOT], "blocs": [
   ("Quantité de matière", "<p>On compte la matière en moles. Une mole contient 6,02·10<sup>23</sup> entités.</p>",
    ["n = m / M", "C = n / V", "T = m / V = M × C"],
    "n : moles (mol) ; m : masse (g) ; M : masse molaire (g/mol) ; C : concentration (mol/L) ; V : volume de solution (L) ; T : titre (g/L)."),
   ("Masse molaire", "<p>On additionne les masses atomiques de chaque atome de la formule, eau d'hydratation comprise.</p>"
    "<p>Valeurs utilisées dans les corrections : H 1 ; C 12 ; N 14 ; O 16 ; Na 23 ; Al 27 ; S 32 ; Cl 35,5 ; Ca 40 ; Mn 55 ; Fe 56.</p>"
    "<p>Un sel hydraté (MnCl<sub>2</sub>·4H<sub>2</sub>O) apporte une mole de cations par mole, comme le sel anhydre, mais il pèse plus lourd.</p>",
    ["M(MnCl₂·4H₂O) = 55 + 2 × 35,5 + 4 × 18 = 198 g/mol"], ""),
   ("Dilution", "<p>Quand on ajoute de l'eau, le nombre de moles de soluté ne change pas.</p>",
    ["Ca × Va = Cb × Vb"],
    "Ca, Va : concentration et volume de la solution mère ; Cb, Vb : ceux de la solution diluée. Les deux C et les deux V dans la même unité."),
   ("Pourcentage massique et densité", "<p>Un produit commercial à 33 % contient 33 g de soluté pour 100 g de solution. La densité donne la masse d'un volume.</p>",
    ["m(solution) = m(soluté) / pourcentage", "V(solution) = m(solution) / ρ"],
    "ρ en g/mL (ou kg/L). Une densité de 1,16 signifie 1,16 g par mL."),
 ]},
 {"id": "ph", "titre": "pH, acides, bases, neutralisation", "src": [SRC_NOT], "blocs": [
   ("Définition", "<p>Une unité de pH correspond à un facteur 10 sur la concentration en H<sup>+</sup>.</p>",
    ["pH = −log[H⁺]", "[H⁺] = 10^(−pH)", "pH + pOH = 14 (25 °C)"], "[H⁺] en mol/L."),
   ("Acide fort, base forte", "<p>HCl et NaOH réagissent totalement avec l'eau : la concentration apportée donne directement [H<sup>+</sup>] ou [OH<sup>−</sup>].</p>",
    ["Acide fort : pH = −log C", "Base forte : pH = 14 + log C"], "C : concentration apportée (mol/L)."),
   ("Neutralisation", "<p>À l'équivalence, les moles de H<sup>+</sup> apportées égalent les moles de OH<sup>−</sup> : 1 mol de NaOH neutralise 1 mol de HCl.</p>",
    ["n(H⁺) = n(OH⁻)", "Ca × Va = Cb × Vb (monoacide + monobase)"], ""),
   ("Normalité", "<p>Un équivalent d'acide correspond à un H<sup>+</sup> : une mole pour HCl, une demi-mole pour H<sub>2</sub>SO<sub>4</sub>. Une base : un OH<sup>−</sup>, une demi-mole pour Ca(OH)<sub>2</sub>.</p>",
    ["N = M (monoacide) ; N = 2 × M (diacide)"], ""),
 ]},
 {"id": "gaz", "titre": "Gaz : Dalton, Boyle-Mariotte, plongée", "src": [SRC_NOT, SRC_GAZ], "blocs": [
   ("Fractions et pressions partielles", "<p>Chaque gaz d'un mélange exerce une pression proportionnelle à sa fraction molaire. La pression totale est la somme des pressions partielles (Dalton).</p>",
    ["xᵢ = nᵢ / n(total)", "Pᵢ = xᵢ × P(totale)"], "1 bar = 100 kPa. Air sec : N₂ 78,08 %, O₂ 20,95 %."),
   ("Boyle-Mariotte", "<p>À température constante, le volume d'un gaz est inversement proportionnel à sa pression.</p>",
    ["P₁ × V₁ = P₂ × V₂"], ""),
   ("Pression en plongée", "<p>La pression augmente d'environ 1 bar tous les 10 m d'eau, à ajouter à la pression atmosphérique (1 bar).</p>",
    ["P(absolue) = 1 + profondeur / 10 (bar)"],
    "Un plongeur respire à la pression du fond : à 30 m (4 bar), chaque inspiration prend 4 fois plus d'air qu'en surface."),
   ("Bouteille de plongée", "<p>L'air disponible se compte à pression ambiante de surface : volume de la bouteille × pression utilisable.</p>",
    ["Air disponible = V(bouteille) × (P(gonflage) − P(réserve))"], "Résultat en litres d'air à 1 bar."),
 ]},
 {"id": "volumes", "titre": "Volumes de bassins", "src": [SRC_TD], "blocs": [
   ("Formes usuelles", "<p>Les TD demandent presque toujours le volume d'eau avant tout calcul de dose. Le diamètre donné est le diamètre interne.</p>",
    ["Rectangle : V = L × l × h", "Cylindre : V = π × r² × h", "Cône : V = π × r² × h / 3"],
    "r = Ø / 2. Formules de géométrie, hors supports du cours (à vérifier)."),
   ("Taux de remplissage", "<p>Un bac « rempli à 80 % » : on multiplie le volume géométrique par 0,80. Une « hauteur utile » remplace la hauteur totale.</p>",
    ["V(eau) = V(géométrique) × taux"], ""),
   ("Conversions", "<p>1 m³ = 1 000 L ; 1 ha = 10 000 m² ; 1 mg/L = 1 g/m³ = 1 ppm (en eau).</p>", [], ""),
 ]},
 {"id": "sel", "titre": "Salinité et mélanges d'eaux", "src": [SRC_GES, SRC_NOT], "blocs": [
   ("Salinité et densité", "<p>La salinité se lit sur l'abaque du cours (annexe 2) à partir de la température et de la densité (en kg/m³). Le sel augmente la masse volumique : environ +0,0008 kg/L par g/L de sel.</p>",
    [], "Valeurs utilisées dans le TD : 12 °C et 1000 → 0,5 ‰ ; 18 °C et 1025 → 34,6 ‰ ; 24 °C et 997 → 0 ‰ ; 28 °C et 1024 → 37,1 ‰."),
   ("Bilan de sel", "<p>Le sel apporté par chaque arrivée se retrouve dans le mélange. L'eau douce apporte 0 ‰.</p>",
    ["Q₁ × S₁ + Q₂ × S₂ = (Q₁ + Q₂) × S(mélange)"],
    "Q : débits (ou volumes) dans la même unité ; S en ‰. Avec de l'eau douce : Q(mer) = Q(total) × S(visée) / S(mer)."),
 ]},
 {"id": "traitements", "titre": "Alcalinité et traitements de l'eau", "src": [SRC_GES, SRC_TD], "blocs": [
   ("TAC et TA", "<p>TAC : alcalinité complète (OH<sup>−</sup> + HCO<sub>3</sub><sup>−</sup> + CO<sub>3</sub><sup>2−</sup>), exprimée en mg/L de CaCO<sub>3</sub>. TA : hydroxydes et une partie des carbonates. Neutraliser seulement le TA baisse le pH sans détruire le pouvoir tampon.</p>",
    ["Masse à ajouter = ΔC × V", "1 mg/L × 1 m³ = 1 g"], ""),
   ("Dose d'un produit commercial", "<p>On calcule d'abord la masse de matière active voulue, puis on divise par sa teneur, puis par la densité si on veut un volume.</p>",
    ["m(active) = C(visée) × V", "m(produit) = m(active) / teneur", "V(produit) = m(produit) / ρ"], ""),
   ("Réaction et stœchiométrie", "<p>Une équation équilibrée donne les rapports de moles. Ex. Cl<sub>2</sub> + 2 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>,5H<sub>2</sub>O → Na<sub>2</sub>S<sub>4</sub>O<sub>6</sub> + 2 NaCl + 10 H<sub>2</sub>O : 2 moles de thiosulfate par mole de chlore.</p>",
    ["n(B) = n(A) × coefficient(B) / coefficient(A)"], "M(Cl₂) = 71 g/mol ; M(Na₂S₂O₃,5H₂O) = 248 g/mol."),
   ("CO₂ et chaux", "<p>Le cours cite Ca(OH)<sub>2</sub> comme utilisable mais trop caustique. L'équation n'est pas donnée dans les supports : la correction prend Ca(OH)<sub>2</sub> + 2 CO<sub>2</sub> → Ca(HCO<sub>3</sub>)<sub>2</sub> (à vérifier).</p>",
    ["n(Ca(OH)₂) = n(CO₂) / 2 (à vérifier)"], "M(CO₂) = 44 g/mol ; M(Ca(OH)₂) = 74 g/mol."),
 ]},
 {"id": "azote", "titre": "Azote ammoniacal et biofiltre", "src": [SRC_GES, SRC_TD], "blocs": [
   ("NH₃ toxique", "<p>Le TAN (NH<sub>4</sub><sup>+</sup> + NH<sub>3</sub>) n'a de sens qu'avec le pH et la température : seule la forme NH<sub>3</sub> est très toxique et sa part augmente avec les deux.</p>",
    ["pKa = 10,068 − 0,033 × T", "NH₃ (%) = 100 / (1 + 10^(pKa − pH))", "[NH₃] = TAN × NH₃(%) / 100"],
    "T en °C. En mg N/L : ×1,214 pour passer en mg NH₃/L."),
   ("Nitrification", "<p>Nitrosation (<i>Nitrosomonas</i>) : NH<sub>4</sub><sup>+</sup> + 3/2 O<sub>2</sub> → NO<sub>2</sub><sup>−</sup> + 2 H<sup>+</sup> + H<sub>2</sub>O. Nitratation (<i>Nitrobacter</i>, <i>Nitrospira</i>) : NO<sub>2</sub><sup>−</sup> + 1/2 O<sub>2</sub> → NO<sub>3</sub><sup>−</sup>. Au total 2 mol d'O<sub>2</sub> par mol de NH<sub>4</sub><sup>+</sup>.</p>",
    ["O₂ = 2 × 32 / 18 = 3,56 g par g de NH₄⁺"], "Le cours donne aussi « en moyenne 4 g d'O₂ par g de NH₄⁺ » (bactéries réelles)."),
   ("Filtre : vitesse et temps de séjour", "<p>Le débit traversant un filtre vaut sa section multipliée par la vitesse de passage. Le temps de séjour est le volume divisé par le débit.</p>",
    ["S = V / H", "Q = v × S", "t = V / Q"], "Relations d'hydraulique de base, hors supports (à vérifier). v en m/h ; Q en m³/h ; t en h."),
 ]},
 {"id": "oxygene", "titre": "Oxygène : saturation et bilan", "src": [SRC_GAZ, SRC_GES], "blocs": [
   ("Saturation (Gameson et Robertson)", "<p>La solubilité de l'O<sub>2</sub> baisse quand la température ou la salinité montent.</p>",
    ["Csat = (475 − 2,65 × S) / (T + 33,5)", "τ = C / Csat × 100"],
    "Csat en mg/L ; S en ‰ ; T en °C ; τ : taux de saturation (%). < 80 % : déficit ; 80 à 110 % : normal ; > 110 % : sursaturation."),
   ("Saturation en profondeur", "<p>La pression de l'eau augmente la saturation possible. Pour le fond d'un bassin on prend toute la hauteur d'eau ; pour des bulles, la moitié (h/2).</p>",
    ["Csat,h = Csat × (Patm + ΔP − PH₂O) / (Patm − PH₂O)", "ΔP = 9,81 × h (kPa)"],
    "Patm = 101,3 kPa ; PH₂O : pression de vapeur d'eau (Weiss et Price), environ 2,34 kPa à 20 °C en eau douce, 3,10 kPa à 25 °C et 39 ‰."),
   ("Consommation et besoin", "<p>La consommation se calcule à partir de la ration. Le besoin en oxygène (BO) ajoute ce que l'eau doit gagner entre l'entrée et la sortie.</p>",
    ["ConsO₂ = Ra × A / 24", "BO = Q × (Csortie − Centrée) / 1000 + ConsO₂"],
    "ConsO₂ et BO en kg O₂/h ; A : ration (kg/j) ; Ra : 0,5 à 0,7 (bien conçu), ≈ 1 (cas fréquent, performances moyennes), 1,25 ; Q en m³/h ; C en mg/L = g/m³."),
   ("Masse d'oxygène à apporter", "<p>Un déficit en mg/L multiplié par un volume en m³ donne des grammes.</p>", ["m(O₂) = ΔC × V"], ""),
 ]},
 {"id": "transfert", "titre": "Aérateurs : AOS, AOR, cascade, oxygène pur", "src": [SRC_GAZ], "blocs": [
   ("Du standard au réel", "<p>L'AOS (catalogue) est mesuré en eau claire, à 20 °C, sans O<sub>2</sub>. Dans le bassin on obtient moins : l'AOR.</p>",
    ["AOR = AOS × F", "F = α × 1,024^(T − 20) × (Csat(T) − C) / Csat,20"],
    "α : qualité d'eau (1 eau claire) ; C : concentration visée (mg/L) ; Csat,20 = 8,88 mg/L."),
   ("Rendements énergétiques", "<p>On compare les appareils en kg d'O<sub>2</sub> par kWh.</p>",
    ["ASB = AOS / P", "ASR = AOR / P"], "P : puissance consommée (kW)."),
   ("Bullage", "<p>Le débit d'air d'une soufflante se déduit de l'AOS.</p>",
    ["AOS = Qair × 1,293 × 0,232 × RO"], "Qair en Nm³/h ; 1,293 kg/Nm³ d'air ; 0,232 kg O₂/kg d'air ; RO : fines bulles 0,20 à 0,35."),
   ("Cascade", "<p>Formule empirique pour une chute de moins de 3 m.</p>",
    ["E = 1 − 1 / [1 + 0,69 h (1 − 0,11 h)(1 + 0,046 T)]", "Cout = E × (Csat − Cin) + Cin", "P = Q × ρ × g × h / R"],
    "h : hauteur (m) ; T (°C) ; Q en m³/s ; ρ = 1000 kg/m³ ; g = 9,81 m/s² ; R : rendement de la pompe (P en W)."),
   ("Oxygène pur sur une partie du débit", "<p>On traite un débit Qt, le reste (by-pass) garde sa concentration, puis les deux se mélangent.</p>",
    ["Cmél = (Qt × Ct,out + Qb × Cb) / Q", "Ct,out = Ct,in + AOR / Qt", "Rendement = Qt × (Ct,out − Ct,in) / O₂ injecté"], ""),
 ]},
]

# ---------------------------------------------------------------- étapes
def num(q, v, u, cor, r, ind="", tol=0.02, alt=None):
    return {"t": "num", "q": q, "v": v, "u": u, "tol": tol, "alt": alt or [], "ind": ind, "cor": cor, "r": r}
def txt(q, cor, r, ind=""):
    return {"t": "txt", "q": q, "cor": cor, "r": r, "ind": ind}
def choix(q, opts, bon, cor, r, ind=""):
    return {"t": "choix", "q": q, "opts": opts, "bon": bon, "cor": cor, "r": r, "ind": ind}

EX = []
def ex(n, theme, titre, enonce, etapes, note=""):
    EX.append({"n": n, "theme": theme, "titre": titre, "enonce": enonce, "etapes": etapes, "note": note})

M = dict(H=1, C=12, N=14, O=16, Na=23, Al=27, S=32, Cl=35.5, Ca=40, Mn=55, Fe=56)
H2O = 18
T1 = "Moles et concentrations"; T2 = "Dalton et Boyle-Mariotte"; T3 = "Dilution et neutralisation"
T4 = "Azote et nitrification"; T5 = "Oxygène et gaz dissous"

# --- 1
ex(1, T1, "Compter les ions dans une mole", "Calculer le nombre de moles de : Ca²⁺ dans 1 mole de Ca(OH)₂ ; H⁺ dans 1 mole de H₂SO₄ ; Cl⁻ dans 1 mole de MgCl₂·6H₂O ; H₂O dans 1 mole de CuSO₄·5H₂O ; NH₄⁺ dans 1 mole de (NH₄)₂SO₄.", [
  num("Moles de Ca²⁺ dans 1 mol de Ca(OH)₂", 1, "mol", "Un seul atome de Ca dans la formule : <b>1 mol</b>.", "moles", "Lis l'indice après chaque élément.", 0),
  num("Moles de H⁺ dans 1 mol de H₂SO₄", 2, "mol", "Indice 2 sur H : <b>2 mol</b> de H⁺ (diacide).", "moles", "", 0),
  num("Moles de Cl⁻ dans 1 mol de MgCl₂·6H₂O", 2, "mol", "Cl₂ : <b>2 mol</b>. L'eau d'hydratation ne contient pas de chlore.", "moles", "", 0),
  num("Moles de H₂O dans 1 mol de CuSO₄·5H₂O", 5, "mol", "Le coefficient devant H₂O : <b>5 mol</b>.", "moles", "", 0),
  num("Moles de NH₄⁺ dans 1 mol de (NH₄)₂SO₄", 2, "mol", "L'indice 2 s'applique à tout le groupe entre parenthèses : <b>2 mol</b>.", "moles", "", 0),
])

# --- 2
mMn, mFe = 3.6, 13
M_MnCl2 = M["Mn"] + 2 * M["Cl"]; M_MnH = M_MnCl2 + 4 * H2O
M_FeCl3 = M["Fe"] + 3 * M["Cl"]; M_FeH = M_FeCl3 + 6 * H2O
nMn = mMn / M_MnCl2; nFe = mFe / M_FeCl3
ex(2, T1, "Remplacer un sel par sa forme hydratée", "On prépare habituellement 10 L d'une solution avec 3,6 g de MnCl₂ et 13 g de FeCl₃. Calculer les masses de MnCl₂,4H₂O et FeCl₃,6H₂O à peser pour conserver la même concentration en cations.", [
  num("Masse molaire de MnCl₂", M_MnCl2, "g/mol", f"55 + 2 × 35,5 = <b>{f(M_MnCl2,0)} g/mol</b>.", "moles", "Mn = 55 ; Cl = 35,5."),
  num("Moles de Mn²⁺ dans 3,6 g de MnCl₂", nMn, "mol", f"n = m / M = 3,6 / {f(M_MnCl2,0)} = <b>{f(nMn,4)} mol</b>.", "moles", "n = m / M."),
  num("Masse de MnCl₂,4H₂O à peser", nMn * M_MnH, "g", f"M(MnCl₂,4H₂O) = 126 + 4 × 18 = {f(M_MnH,0)} g/mol. m = {f(nMn,4)} × {f(M_MnH,0)} = <b>{f(nMn*M_MnH,2)} g</b>.", "moles", "Même nombre de moles, masse molaire du sel hydraté."),
  num("Moles de Fe³⁺ dans 13 g de FeCl₃", nFe, "mol", f"M(FeCl₃) = 56 + 3 × 35,5 = {f(M_FeCl3,1)} g/mol. n = 13 / {f(M_FeCl3,1)} = <b>{f(nFe,3)} mol</b>.", "moles", "Fe = 56."),
  num("Masse de FeCl₃,6H₂O à peser", nFe * M_FeH, "g", f"M = {f(M_FeCl3,1)} + 6 × 18 = {f(M_FeH,1)} g/mol. m = {f(nFe,3)} × {f(M_FeH,1)} = <b>{f(nFe*M_FeH,1)} g</b>.", "moles"),
])

# --- 3
Va = 0.01 * 250 / 1.0
ex(3, T1, "Diluer un acide", "On veut préparer 250 mL de HCl à 10⁻² mol/L à partir de HCl 1,0 mol/L. Calculer le volume de solution mère à prélever.", [
  num("Volume de solution mère", Va, "mL", f"Va = Cb × Vb / Ca = 0,01 × 250 / 1,0 = <b>{f(Va,1)} mL</b>, complétés à 250 mL avec de l'eau.", "moles", "Ca × Va = Cb × Vb, avec Vb en mL."),
])

# --- 4
Va4 = 0.200 * 100 / 100
ex(4, T1, "Préparer une solution de bicarbonate", "À partir d'une solution mère de 100 g/L de NaHCO₃, on veut préparer 100 L d'une solution à 200 mg/L. Calculer le volume de solution mère à prélever.", [
  num("Concentration visée en g/L", 0.2, "g/L", "200 mg/L = <b>0,2 g/L</b>. Toujours mettre les deux concentrations dans la même unité.", "moles", "1 g = 1000 mg."),
  num("Volume de solution mère", Va4 * 1000, "mL", f"Va = 0,2 × 100 / 100 = 0,2 L = <b>200 mL</b>.", "moles", "Ca × Va = Cb × Vb."),
])

# --- 5
nH5 = 0.01; mHCl5 = nH5 * 36.5; msol5 = mHCl5 / 0.33; V5 = msol5 / 1.16
ex(5, T1, "Acidifier à pH 2 avec de l'acide commercial", "Calculer le volume d'HCl 33 % commercial de densité ρ = 1,16, pour préparer 1 L de solution à pH = 2.", [
  num("[H⁺] à pH 2", 0.01, "mol/L", "[H⁺] = 10⁻² = <b>0,01 mol/L</b>.", "ph", "[H⁺] = 10^(−pH)."),
  num("Masse de HCl pur pour 1 L", mHCl5, "g", f"n = 0,01 mol ; M(HCl) = 36,5 g/mol ; m = 0,01 × 36,5 = <b>{f(mHCl5,3)} g</b>.", "moles"),
  num("Masse de solution commerciale", msol5, "g", f"33 % en masse : {f(mHCl5,3)} / 0,33 = <b>{f(msol5,3)} g</b>.", "moles", "Divise par la teneur."),
  num("Volume de solution commerciale", V5, "mL", f"V = m / ρ = {f(msol5,3)} / 1,16 = <b>{f(V5,2)} mL</b>.", "moles", "ρ = 1,16 g/mL."),
])

# --- 6
ex(6, T1, "Neutraliser un acide", "Quel volume de NaOH 0,10 mol/L faut-il pour neutraliser 25 mL de HCl 0,050 mol/L ?", [
  num("Moles de HCl", 0.050 * 0.025, "mol", "n = 0,050 × 0,025 = <b>1,25·10⁻³ mol</b>.", "ph", "Volume en L."),
  num("Volume de NaOH", 12.5, "mL", "À l'équivalence n(OH⁻) = n(H⁺) : V = 1,25·10⁻³ / 0,10 = 0,0125 L = <b>12,5 mL</b>.", "ph", "Ca × Va = Cb × Vb."),
])

# --- 7
c7 = 0.10 / 40 / 0.100; pH7 = 14 + math.log10(c7)
ex(7, T1, "pH d'une solution de soude", "Calculer le pH d'une solution préparée à partir de 0,10 g de NaOH dans 100 mL d'eau à 25 °C.", [
  num("Concentration en NaOH", c7, "mol/L", f"M(NaOH) = 40 g/mol ; n = 0,10 / 40 = 2,5·10⁻³ mol ; C = 2,5·10⁻³ / 0,100 = <b>{f(c7,3)} mol/L</b>.", "moles"),
  num("pH", pH7, "", f"Base forte : [OH⁻] = {f(c7,3)} ; pOH = {f(-math.log10(c7),2)} ; pH = 14 − {f(-math.log10(c7),2)} = <b>{f(pH7,1)}</b>.", "ph", "pH = 14 + log C.", 0.01),
])

# --- 8
n8 = [44/44, 140/28, 96/32]; nt = sum(n8); x8 = [n/nt for n in n8]; P8 = [x*2 for x in x8]
ex(8, T2, "Fractions molaires et pressions partielles", "Mélange de 44 g de CO₂, 140 g de N₂ et 96 g de O₂. 1. Calculer les fractions molaires. 2. Déterminer la pression partielle de chaque gaz (en bar) si la pression totale est de 200 kPa.", [
  num("Nombre total de moles", nt, "mol", "CO₂ : 44 / 44 = 1 ; N₂ : 140 / 28 = 5 ; O₂ : 96 / 32 = 3. Total = <b>9 mol</b>.", "moles", "n = m / M pour chaque gaz."),
  num("Fraction molaire de N₂", x8[1], "", f"x(N₂) = 5 / 9 = <b>{f(x8[1],3)}</b> (CO₂ 1/9 = 0,111 ; O₂ 3/9 = 0,333).", "gaz", "x = n / n(total)."),
  num("Pression partielle de N₂", P8[1], "bar", f"200 kPa = 2 bar. P(N₂) = {f(x8[1],3)} × 2 = <b>{f(P8[1],2)} bar</b>.", "gaz", "1 bar = 100 kPa."),
  num("Pression partielle de O₂", P8[2], "bar", f"P(O₂) = 0,333 × 2 = <b>{f(P8[2],2)} bar</b> ; P(CO₂) = 0,111 × 2 = {f(P8[0],2)} bar.", "gaz"),
])

# --- 9
ex(9, T2, "Comprimer un gaz", "Un ballon contient 5 L d'un gaz à 150 kPa. Si on comprime le gaz à 300 kPa à température constante, quel sera le nouveau volume ?", [
  num("Nouveau volume", 2.5, "L", "V₂ = P₁ × V₁ / P₂ = 150 × 5 / 300 = <b>2,5 L</b>.", "gaz", "P₁ × V₁ = P₂ × V₂."),
])

# --- 10
ex(10, T2, "Pressions partielles en plongée", "Un plongeur respire un mélange de 79 % de N₂ et 21 % de O₂. 1. Pression totale (bar) à 30 m puis 50 m. 2. Pressions partielles de N₂ et O₂ à ces profondeurs.", [
  num("Pression totale à 30 m", 4, "bar", "1 bar d'air + 30 / 10 = 3 bar d'eau : <b>4 bar</b>.", "gaz", "1 bar tous les 10 m, plus la surface."),
  num("P(N₂) à 30 m", 0.79 * 4, "bar", f"0,79 × 4 = <b>{f(0.79*4,2)} bar</b> ; P(O₂) = 0,21 × 4 = {f(0.84,2)} bar.", "gaz", "Pᵢ = xᵢ × P."),
  num("Pression totale à 50 m", 6, "bar", "1 + 50 / 10 = <b>6 bar</b>.", "gaz"),
  num("P(O₂) à 50 m", 0.21 * 6, "bar", f"0,21 × 6 = <b>{f(1.26,2)} bar</b> ; P(N₂) = 0,79 × 6 = {f(4.74,2)} bar.", "gaz"),
])

# --- 11
air = 15 * (220 - 30); conso30 = 25 * 4
ex(11, T2, "Autonomie d'un plongeur", "Un plongeur consomme 25 L d'air par minute en surface. Sa bouteille de 15 L est gonflée à 220 bars et sa réserve est tarée à 30 bars. Combien de temps peut-il rester à 30 m ?", [
  num("Air utilisable (à 1 bar)", air, "L", f"15 × (220 − 30) = <b>{f(air,0)} L</b>.", "gaz", "On ne descend pas sous la réserve."),
  num("Consommation à 30 m", conso30, "L/min", "À 30 m, P = 4 bar : 25 × 4 = <b>100 L/min</b>.", "gaz", "Boyle-Mariotte : on respire un volume à la pression du fond."),
  num("Durée au fond", air / conso30, "min", f"{f(air,0)} / 100 = <b>{f(air/conso30,1)} min</b>.", "gaz"),
])

# --- 12
seg = [("descente (profondeur moyenne 20 m)", 2, 3), ("fond à 40 m", 30, 5), ("remontée (profondeur moyenne 20 m)", 3.5, 3), ("palier 6 m", 3, 1.6), ("palier 3 m", 5, 1.3)]
ttot = sum(s[1] for s in seg); conso12 = sum(25 * s[1] * s[2] for s in seg); nb = conso12 / air
ex(12, T2, "Préparer une plongée avec paliers", "Plongée à 40 m pendant 30 min, paliers 3 min à 6 m et 5 min à 3 m. Consommation 25 L/min en surface ; bouteilles de 15 L à 220 bars, réserve 30 bars. Descente 2 min, remontée 3 min 30 s. 1. Temps total. 2. Nombre de bouteilles.", [
  num("Temps total de la plongée", ttot, "min", f"2 + 30 + 3,5 + 3 + 5 = <b>{f(ttot,1)} min</b>.", "gaz"),
  num("Air consommé au fond", 25 * 30 * 5, "L", "À 40 m, P = 5 bar : 25 × 5 × 30 = <b>3 750 L</b>.", "gaz", "Consommation de surface × pression × durée."),
  num("Air consommé sur toute la plongée", conso12, "L", "Descente et remontée à la pression moyenne (3 bar, choix de la correction, à vérifier) : 25 × 3 × 2 = 150 ; 25 × 3 × 3,5 = 262,5. Paliers : 25 × 1,6 × 3 = 120 ; 25 × 1,3 × 5 = 162,5. "
      f"Total avec le fond : <b>{f(conso12,0)} L</b>.", "gaz", "Fais chaque phase à sa pression, puis additionne.", 0.05),
  num("Nombre de bouteilles", math.ceil(nb), "", f"Une bouteille donne {f(air,0)} L : {f(conso12,0)} / {f(air,0)} = {f(nb,2)}, donc <b>2 bouteilles</b>. Même en comptant tout à 5 bar, on trouve 1,9 : la réponse ne change pas.", "gaz", "On arrondit toujours au-dessus.", 0),
], "Variante 2025 : 20 min au fond, 10 min de descente et 10 min de remontée.")

# --- 13
eaux = [(12, 1000, 0.5), (18, 1025, 34.6), (24, 997, 0.0), (28, 1024, 37.1)]
cs = lambda T, S: (475 - 2.65 * S) / (T + 33.5)
st13 = []
for T, d, S in eaux:
    st13.append(num(f"Salinité de l'eau à {T} °C et densité {d}", S, "‰", f"Lecture de l'abaque (ligne {T} °C, colonne {d}) : <b>{f(S,1)} ‰</b>.", "sel", "Annexe 2 du cours : ligne température, colonne densité.", 0, [round(S + 0.1, 1), max(0, round(S - 0.1, 1))]))
    st13.append(num(f"Csat de cette eau", cs(T, S), "g/m³", f"(475 − 2,65 × {f(S,1)}) / ({T} + 33,5) = <b>{f(cs(T,S),2)} g/m³</b>.", "oxygene", "Gameson et Robertson ; 1 mg/L = 1 g/m³."))
ex(13, T3, "Salinité et saturation à partir de la densité", "Déterminer la salinité et la concentration à saturation de l'oxygène des eaux suivantes : 12 °C et 1000 ; 18 °C et 1025 ; 24 °C et 997 ; 28 °C et 1024 (densité en kg/m³).", st13,
   "Variante 2025 : on demande aussi le taux de saturation.")

# --- 14
V14 = PI * 2.5**2 * 1.6 * 0.8; n14 = 0.01 * V14 * 1000; V14hcl = n14 * 36.5 / 0.33 / 1.16 / 1000; m14 = n14 * 40 / 1000
ex(14, T3, "Acidifier puis neutraliser un bassin", "Bassin de diamètre interne 5,0 m, H = 1,60 m, rempli à 80 % d'eau douce (pH neutre). 1. Volume d'eau. 2. Volume d'HCl 33 % (ρ = 1,16) pour atteindre pH 2. 3. Masse de pastilles de soude pour neutraliser.", [
  num("Volume d'eau", V14, "m³", f"π × 2,5² × 1,60 × 0,80 = <b>{f(V14,2)} m³</b>.", "volumes", "Cylindre : π r² h, puis taux de remplissage."),
  num("Moles de H⁺ à apporter", n14, "mol", f"0,01 mol/L × {f(V14*1000,0)} L = <b>{f(n14,1)} mol</b>.", "ph"),
  num("Volume d'HCl commercial", V14hcl, "L", f"m(HCl) = {f(n14,1)} × 36,5 = {f(n14*36.5/1000,2)} kg ; ÷ 0,33 = {f(n14*36.5/0.33/1000,2)} kg ; ÷ 1,16 = <b>{f(V14hcl,1)} L</b>.", "moles", "Même méthode que l'exercice 5."),
  num("Masse de soude", m14, "kg", f"1 mol de NaOH par mol de H⁺ : {f(n14,1)} × 40 = <b>{f(m14,2)} kg</b>.", "ph", "M(NaOH) = 40 g/mol."),
])

# --- 15
ex(15, T3, "Préparer, neutraliser, basifier", "On prépare 10 L d'eau à pH 2 avec de l'acide chlorhydrique titré à 0,5 M à 25 °C. 1. Volume de HCl. 2. Neutraliser à pH 7,00 avec des pastilles de NaOH. 3. Masse de NaOH nécessaire pour atteindre pH 9,00.", [
  num("Moles de H⁺ dans 10 L à pH 2", 0.1, "mol", "0,01 × 10 = <b>0,1 mol</b>.", "ph"),
  num("Volume de HCl 0,5 M", 200, "mL", "V = 0,1 / 0,5 = 0,2 L = <b>200 mL</b>.", "moles", "V = n / C."),
  num("Masse de NaOH pour revenir à pH 7", 4.0, "g", "0,1 mol × 40 = <b>4,0 g</b>.", "ph"),
  num("Masse de NaOH en plus pour pH 9", 4.0, "mg", "À pH 9, pOH = 5 : [OH⁻] = 10⁻⁵ mol/L. Dans 10 L : 10⁻⁴ mol × 40 = 4·10⁻³ g = <b>4 mg</b>. Très faible : une pastille suffit à dépasser pH 9.", "ph", "pOH = 14 − pH."),
])

# --- 16
m16 = 5 * 1.33; mNa16 = 0.30 * m16
ex(16, T3, "Préparer de la soude à 30 %", "On ne dispose que de soude en pastilles. 1. Protocole pour 5 L de soude à 30 %. 2. Si la masse volumique est égale à la densité, proposer une méthode pour déterminer la densité de la solution.", [
  num("Masse de 5 L de solution (ρ = 1,33, donnée de l'exercice 17)", m16, "kg", f"5 L × 1,33 kg/L = <b>{f(m16,2)} kg</b>.", "moles", "La densité de la soude 30 % est donnée à l'exercice 17."),
  num("Masse de pastilles de NaOH", mNa16, "kg", f"30 % en masse : 0,30 × {f(m16,2)} = <b>{f(mNa16,3)} kg</b> ; eau : {f(m16-mNa16,3)} kg.", "moles"),
  txt("Décris le protocole et la mesure de densité.", "Peser l'eau dans un récipient résistant à la chaleur, ajouter les pastilles peu à peu en agitant (la dissolution chauffe), avec gants et lunettes. "
      "Densité : peser un volume connu (fiole jaugée de 100 mL par exemple) ; d = masse (g) / volume (mL). Consignes de sécurité hors supports (à vérifier).", "moles"),
])

# --- 17
r17 = 0.35; Vc17 = PI * r17**2 * 0.34 / 3; Vy17 = PI * r17**2 * (1 - 0.34); V17 = (Vc17 + Vy17) * 1000
n17 = 0.01 * V17; vHCl17 = n17 * 36.5 / 0.33 / 1.16; vNa17 = n17 * 40 / 0.30 / 1.33
ex(17, T3, "Bacs cylindro-coniques", "10 bacs cylindro-coniques, Ø = 0,7 m, H cylindre = 0,85 m, H cône = 0,34 m, hauteur utile de 1 m mesurée depuis le fond du cône. 1. Volume de HCl 33 % (ρ = 1,16) par bac pour pH 2. 2. Volume de soude 30 % (ρ = 1,33) par bac pour neutraliser.", [
  num("Volume d'eau du cône", Vc17 * 1000, "L", f"π × 0,35² × 0,34 / 3 = {f(Vc17,4)} m³ = <b>{f(Vc17*1000,1)} L</b>.", "volumes", "Cône : π r² h / 3."),
  num("Volume d'eau de la partie cylindrique", Vy17 * 1000, "L", f"Hauteur d'eau dans le cylindre : 1 − 0,34 = 0,66 m. π × 0,35² × 0,66 = <b>{f(Vy17*1000,1)} L</b>.", "volumes", "La hauteur utile part du fond du cône."),
  num("Volume HCl 33 % par bac", vHCl17, "mL", f"Volume total {f(V17,1)} L ; n(H⁺) = {f(n17,3)} mol ; × 36,5 ÷ 0,33 ÷ 1,16 = <b>{f(vHCl17,0)} mL</b>.", "moles"),
  num("Volume soude 30 % par bac", vNa17, "mL", f"{f(n17,3)} mol × 40 = {f(n17*40,1)} g ; ÷ 0,30 ÷ 1,33 = <b>{f(vNa17,0)} mL</b>.", "moles"),
])

# --- 18
qm = 400 * 20 / 35
ex(18, T3, "Mélanger eau douce et eau de mer", "On veut 400 m³/h à 20 ‰ avec deux arrivées à 0 ‰ et 35 ‰. 1. Débits respectifs. 2. Pourcentage de chaque arrivée.", [
  num("Débit d'eau de mer", qm, "m³/h", f"Q(mer) × 35 = 400 × 20 → Q(mer) = <b>{f(qm,1)} m³/h</b>.", "sel", "Bilan de sel."),
  num("Débit d'eau douce", 400 - qm, "m³/h", f"400 − {f(qm,1)} = <b>{f(400-qm,1)} m³/h</b>.", "sel"),
  num("Part d'eau de mer", qm / 4, "%", f"{f(qm,1)} / 400 = <b>{f(qm/4,1)} %</b> ; eau douce {f(100-qm/4,1)} %.", "sel"),
])

# --- 19
V19 = (PI * 1.5**2 * 1 + PI * 1.5**2 * 0.6 / 3) * 0.9; v38 = V19 * 22 / 38
ex(19, T3, "Ajuster la salinité d'un hydrocyclone", "Bac hydro-cyclonique Ø = 3,0 m, H cylindre = 1 m, H cône = 0,60 m, rempli à 90 %. Volumes d'eau à 0 ‰ et 38 ‰ pour atteindre 22 ‰.", [
  num("Volume d'eau du bac", V19, "m³", f"(π × 1,5² × 1 + π × 1,5² × 0,6 / 3) × 0,9 = <b>{f(V19,2)} m³</b>.", "volumes", "Cylindre + cône, puis 90 %."),
  num("Volume d'eau à 38 ‰", v38, "m³", f"{f(V19,2)} × 22 / 38 = <b>{f(v38,2)} m³</b>.", "sel"),
  num("Volume d'eau douce", V19 - v38, "m³", f"{f(V19,2)} − {f(v38,2)} = <b>{f(V19-v38,2)} m³</b>.", "sel"),
])

# --- 20
V20 = 10 * 10 * 3 * 1.0 + 10 * 10 * 3 * 1.2; qm20 = V20 * 25 / 35
ex(20, T3, "Circuit ouvert à 25 ‰", "20 bacs rectangulaires 10,0 × 3,0 m, eau à 25 ‰ (eau de mer à 35 ‰), renouvellement 100 % du volume total par heure. 1. Volume total si la hauteur utile est de 1,0 m pour une moitié des bacs et 1,2 m pour l'autre. 2. Débits d'eau de mer et d'eau douce en tête des deux lignes.", [
  num("Volume total", V20, "m³", "10 × (10 × 3 × 1,0) + 10 × (10 × 3 × 1,2) = 300 + 360 = <b>660 m³</b>.", "volumes"),
  num("Débit d'eau de mer total", qm20, "m³/h", f"Débit total 660 m³/h ; 660 × 25 / 35 = <b>{f(qm20,1)} m³/h</b> (ligne 1,0 m : {f(300*25/35,1)} ; ligne 1,2 m : {f(360*25/35,1)}).", "sel", "100 %/h : le débit égale le volume par heure."),
  num("Débit d'eau douce total", V20 - qm20, "m³/h", f"660 − {f(qm20,1)} = <b>{f(V20-qm20,1)} m³/h</b> (lignes : {f(300*10/35,1)} et {f(360*10/35,1)}).", "sel"),
])

# --- 21
qd21 = 20 * 35 / 25 - 20; s21 = (28 * 25 + 50 * 20) / 78
ex(21, T3, "Salinité en cascade de bassins", "Un bassin reçoit 20 m³/h d'eau de mer à 35 ‰ et de l'eau douce. 1. Débit d'eau douce pour 25 ‰. 2. Sa sortie rejoint 50 m³/h d'un second bassin à 20 ‰ dans un troisième. Salinité de ce dernier ?", [
  num("Débit d'eau douce", qd21, "m³/h", "20 × 35 = (20 + Qd) × 25 → 20 + Qd = 28 → <b>Qd = 8 m³/h</b>.", "sel"),
  num("Salinité du troisième bassin", s21, "‰", f"(28 × 25 + 50 × 20) / (28 + 50) = 1 700 / 78 = <b>{f(s21,1)} ‰</b>.", "sel", "Le premier bassin sort à 28 m³/h."),
])

# --- 22
ex(22, T3, "Remonter le TAC", "Calculer la masse de CaCO₃ à ajouter dans 1 m³ d'eau pour augmenter le TAC de 10 à 60 mg CaCO₃/L.", [
  num("Masse de CaCO₃", 50, "g", "ΔTAC = 50 mg/L ; 50 mg/L × 1 000 L = 50 000 mg = <b>50 g</b>.", "traitements", "1 mg/L dans 1 m³ = 1 g."),
])

# --- 23
V23 = 25000; n23 = 6 * V23 * 1000 / 1000 / 100
ex(23, T3, "Baisser le pH d'un étang à l'alun", "Étang de 2,5 ha, 1 m de profondeur, pH 9,5 en fin d'après-midi. TAC = 30 mg/L et TA = 6 mg/L (en CaCO₃). On neutralise seulement le TA avec de l'alun (M = 594 g/mol). M(CaCO₃) = 100 g/mol ; 1 mol d'alun neutralise l'équivalent de 3 mol de CaCO₃. 1. Masse d'alun. 2. Nouveau TAC.", [
  num("Volume de l'étang", V23, "m³", "2,5 ha = 25 000 m² ; × 1 m = <b>25 000 m³</b>.", "volumes"),
  num("Moles de CaCO₃ à neutraliser", n23, "mol", f"6 mg/L × 25 000 m³ = 150 000 g = 150 kg ; ÷ 100 = <b>{f(n23,0)} mol</b>.", "traitements"),
  num("Masse d'alun", n23 / 3 * 594 / 1000, "kg", f"{f(n23,0)} / 3 = 500 mol ; × 594 = <b>297 kg</b>.", "traitements"),
  num("Nouveau TAC", 24, "mg/L", "30 − 6 = <b>24 mg/L</b> de CaCO₃. Les bicarbonates restent : le pouvoir tampon est gardé et le pH ne s'effondre pas.", "traitements", "", 0.01),
], "Variante 2025 : « 1 mole d'alun réagit comme 6 moles de H⁺ sur 6 moles de CaCO₃ » et le TA n'est pas donné ; l'énoncé 2026 lève l'ambiguïté.")

# --- 24, 25
def chaux(V_m3):
    co2 = 12.5 * V_m3  # g
    n = co2 / 44
    return co2, n, n / 2 * 74
V24 = PI * 1.5**2 * 1.5 * 0.8; c24, nc24, m24 = chaux(V24)
ex(24, T3, "Éliminer le CO₂ à la chaux (bac rond)", "Bac Ø = 3,0 m, H = 1,50 m, rempli à 80 %, CO₂ libre = 25 mg/L. 1. Volume d'eau. 2. Masse de Ca(OH)₂ pour neutraliser 50 % du CO₂.", [
  num("Volume d'eau", V24, "m³", f"π × 1,5² × 1,5 × 0,8 = <b>{f(V24,2)} m³</b>.", "volumes"),
  num("Masse de CO₂ à neutraliser", c24, "g", f"50 % de 25 = 12,5 mg/L ; × {f(V24,2)} m³ = <b>{f(c24,0)} g</b>.", "traitements"),
  num("Masse de Ca(OH)₂", m24, "g", f"n(CO₂) = {f(c24,0)} / 44 = {f(nc24,2)} mol ; Ca(OH)₂ + 2 CO₂ → Ca(HCO₃)₂ : {f(nc24/2,2)} mol × 74 = <b>{f(m24,0)} g</b>. "
      f"Avec l'équation Ca(OH)₂ + CO₂ → CaCO₃ + H₂O on trouverait le double ({f(2*m24,0)} g) : l'équation n'est pas dans les supports (à vérifier).", "traitements", "Écris l'équation, puis le rapport de moles.", 0.03, [2 * m24]),
])
V25 = 3 * 2 * 1.5 * 0.9; c25, nc25, m25 = chaux(V25)
ex(25, T3, "Éliminer le CO₂ à la chaux (bac rectangulaire)", "Bac L = 3 m, l = 2 m, h = 1,5 m, rempli à 90 %, 25 mg/L de CO₂. Quantité de Ca(OH)₂ pour éliminer 50 % du CO₂ libre ? (Le CO₂ ne doit pas dépasser 10 à 15 mg/L.)", [
  num("Volume d'eau", V25, "m³", f"3 × 2 × 1,5 × 0,9 = <b>{f(V25,1)} m³</b>.", "volumes"),
  num("Masse de CO₂ à éliminer", c25, "g", f"12,5 mg/L × {f(V25,1)} m³ = <b>{f(c25,2)} g</b>.", "traitements"),
  num("Masse de Ca(OH)₂", m25, "g", f"{f(c25,2)} / 44 = {f(nc25,3)} mol de CO₂ ; ÷ 2 × 74 = <b>{f(m25,0)} g</b> (le double, {f(2*m25,0)} g, avec l'équation 1 pour 1 ; à vérifier).", "traitements", "", 0.03, [2 * m25]),
])

# --- 26, 27
def thio(V_L, c):
    g = c * V_L / 1000; n = g / 71
    return g, n, 2 * n * 248
V26 = 0.5 * 0.75 * 2 * 0.8 * 1000; g26, n26, m26 = thio(V26, 2.0)
ex(26, T3, "Déchlorer au thiosulfate (bac à 80 %)", "Bac 50 × 75 × 200 cm, rempli à 80 %, 2,0 mg/L de Cl₂. Masse de thiosulfate pour éliminer tout le chlore. Cl₂ + 2 Na₂S₂O₃,5H₂O → Na₂S₄O₆ + 2 NaCl + 10 H₂O.", [
  num("Volume d'eau", V26, "L", f"0,5 × 0,75 × 2 × 0,8 = 0,6 m³ = <b>{f(V26,0)} L</b>.", "volumes"),
  num("Moles de Cl₂", n26, "mol", f"2,0 × {f(V26,0)} = {f(g26*1000,0)} mg = {f(g26,1)} g ; ÷ 71 = <b>{f(n26,4)} mol</b>.", "traitements"),
  num("Masse de thiosulfate", m26, "g", f"2 × {f(n26,4)} = {f(2*n26,4)} mol ; × 248 = <b>{f(m26,2)} g</b>.", "traitements", "2 moles de thiosulfate par mole de Cl₂."),
])
V27 = 0.5 * 0.75 * 2 * 0.85 * 1000; g27, n27, m27 = thio(V27, 1.5)
ex(27, T3, "Déchlorer au thiosulfate (bac à 85 %)", "Bac 50 cm × 75 cm × 2,00 m, rempli à 85 %, 1,5 mg/L de Cl₂ libre. Masse de Na₂S₂O₃,5H₂O pour éliminer 100 % du chlore libre.", [
  num("Volume d'eau", V27, "L", f"0,5 × 0,75 × 2 × 0,85 = <b>{f(V27,1)} L</b>.", "volumes"),
  num("Masse de Cl₂", g27, "g", f"1,5 × {f(V27,1)} = <b>{f(g27,3)} g</b>.", "traitements"),
  num("Masse de thiosulfate", m27, "g", f"{f(g27,3)} / 71 = {f(n27,4)} mol ; × 2 × 248 = <b>{f(m27,2)} g</b>.", "traitements", "Équation de l'exercice 26."),
])

# --- 28
V28 = 2500 * 0.85; cu = 0.1 * V28
ex(28, T3, "Doser un herbicide au cuivre", "Bassin de 0,25 ha et 0,85 m de profondeur, herbicide à 11 % de cuivre. Objectif 0,1 ppm de Cu. Quantité d'herbicide ?", [
  num("Volume du bassin", V28, "m³", "0,25 ha = 2 500 m² ; × 0,85 = <b>2 125 m³</b>.", "volumes"),
  num("Masse de cuivre", cu, "g", "0,1 ppm = 0,1 g/m³ ; × 2 125 = <b>212,5 g</b>.", "traitements"),
  num("Masse d'herbicide", cu / 0.11 / 1000, "kg", f"212,5 / 0,11 = {f(cu/0.11,0)} g = <b>{f(cu/0.11/1000,2)} kg</b>.", "traitements"),
])

# --- 29
mF = 15 * 10000 / 1000
ex(29, T3, "Traitement au formol", "Bassin de 1 ha et 1 m de profondeur. Formaldéhyde visé : 15 mg/L. Solution commerciale à 60 %, densité 1,102 g/mL. Volume de solution commerciale ?", [
  num("Masse de formaldéhyde", mF, "kg", "10 000 m³ × 15 g/m³ = 150 000 g = <b>150 kg</b>.", "traitements"),
  num("Volume de solution commerciale", mF / 0.6 / 1.102, "L", f"150 / 0,60 = 250 kg ; ÷ 1,102 = <b>{f(mF/0.6/1.102,1)} L</b>.", "traitements", "1,102 g/mL = 1,102 kg/L."),
])

# --- 30
pka30 = 10.068 - 0.033 * 26; p30 = 100 / (1 + 10**(pka30 - 8)); nh3n = 1.5 * p30 / 100
ex(30, T4, "Part d'ammoniac toxique", "À 26 °C et pH 8,0, TAN = 1,5 mg N/L. 1. Fraction de NH₃ libre. 2. Concentration en NH₃.", [
  num("pKa à 26 °C", pka30, "", f"10,068 − 0,033 × 26 = <b>{f(pka30,2)}</b>.", "azote", "", 0.005),
  num("Fraction de NH₃", p30, "%", f"100 / (1 + 10^({f(pka30,2)} − 8)) = <b>{f(p30,2)} %</b>.", "azote"),
  num("NH₃ en mg N/L", nh3n, "mg N/L", f"1,5 × {f(p30/100,4)} = <b>{f(nh3n,3)} mg N/L</b>.", "azote"),
  num("NH₃ en mg NH₃/L", nh3n * 17 / 14, "mg/L", f"{f(nh3n,3)} × 17 / 14 = <b>{f(nh3n*17/14,3)} mg NH₃/L</b>. Au-dessus du seuil chevrette (0,01) et ombrine (0,06).", "azote", "×1,214 (17/14)."),
])

# --- 31
S31 = 3.5 / 1.2; D31 = math.sqrt(4 * S31 / PI); Q31 = 10 * S31; t31 = 3.5 / Q31 * 60; o31 = 0.5 * 64 / 18
ex(31, T4, "Dimensionner un biofiltre", "Filtre biologique cylindrique : 3,50 m³ de média sur 1,20 m de hauteur. 1. Diamètre. 2. Débit pour une vitesse de passage de 10 m/h. 3. Temps de séjour hydraulique. 4. O₂ requis pour oxyder complètement 0,5 mg/L de NH₄⁺.", [
  num("Section du filtre", S31, "m²", f"S = V / H = 3,5 / 1,2 = <b>{f(S31,3)} m²</b>.", "azote"),
  num("Diamètre", D31, "m", f"S = π D² / 4 → D = √(4 × {f(S31,3)} / π) = <b>{f(D31,2)} m</b>.", "volumes"),
  num("Débit", Q31, "m³/h", f"Q = v × S = 10 × {f(S31,3)} = <b>{f(Q31,1)} m³/h</b>.", "azote"),
  num("Temps de séjour", t31, "min", f"t = V / Q = 3,5 / {f(Q31,1)} = {f(t31/60,3)} h = <b>{f(t31,1)} min</b> (= H / v = 1,2 / 10 h).", "azote"),
  num("O₂ requis par litre", o31, "mg/L", f"2 mol d'O₂ par mol de NH₄⁺ : 0,5 × 64 / 18 = <b>{f(o31,2)} mg/L</b> (avec les 4 g/g du cours : 2,0 mg/L). Sur le débit : {f(o31,2)} × {f(Q31,1)} = {f(o31*Q31,0)} g O₂/h.",
      "azote", "Additionne les O₂ des deux réactions de nitrification.", 0.03, [2.0]),
])

# --- 32
Vb32 = 3 * 4 * 3 * 1.5 * 0.9; V32 = (Vb32 + 1) * 1.05; ren = V32 * 0.05; mer32 = ren * 25 / 35; Q32 = 3 * V32
ex(32, T4, "Circuit fermé : renouvellement et biofiltre", "Bac tampon 1,0 m³ et 3 bassins 4,0 × 3,0 × 1,5 m remplis à 90 %. Le reste du circuit (hors biofiltre) = 5 % du volume bassins + bac tampon. Eau à 25 ‰ (mer à 35 ‰), renouvellement 5 % du volume total par jour, recirculation 300 % du volume total par heure, 0,5 ppm de NH₄⁺. 1. Débits d'eau douce et de mer neuves. 2. O₂ en tête de biofiltre pour nitrifier 100 % du NH₄⁺ dans 1 m³. 3. Volume de média pour un temps de séjour de 5 min.", [
  num("Volume total du circuit", V32, "m³", f"Bassins : 3 × 4 × 3 × 1,5 × 0,9 = {f(Vb32,1)} m³ ; + 1 = {f(Vb32+1,1)} ; × 1,05 = <b>{f(V32,2)} m³</b>.", "volumes"),
  num("Eau neuve par jour", ren, "m³/j", f"5 % de {f(V32,2)} = <b>{f(ren,3)} m³/j</b>.", "sel"),
  num("Eau de mer neuve", mer32, "m³/j", f"{f(ren,3)} × 25 / 35 = <b>{f(mer32,3)} m³/j</b> ; eau douce : {f(ren-mer32,3)} m³/j.", "sel"),
  num("O₂ pour nitrifier 0,5 ppm de NH₄⁺", o31, "mg/L", f"0,5 g de NH₄⁺ dans 1 m³ × 64 / 18 = {f(o31,2)} g, soit <b>{f(o31,2)} mg/L</b> en tête de biofiltre (2,0 mg/L avec les 4 g/g du cours).", "azote", "", 0.03, [2.0]),
  num("Débit de recirculation", Q32, "m³/h", f"300 % de {f(V32,2)} = <b>{f(Q32,1)} m³/h</b>.", "azote"),
  num("Volume de média", Q32 * 5 / 60, "m³", f"V = Q × t = {f(Q32,1)} × 5 / 60 = <b>{f(Q32*5/60,2)} m³</b>.", "azote", "t en heures."),
])

# --- 33
c27, c35 = cs(27, 0), cs(35, 0)
ex(33, T5, "Bulles dans un aquarium surchauffé", "Aquarium tropical d'eau douce, stagnant, à 27 °C, 1 atm. L'oxymètre donne 7,9 ppm d'O₂. Le chauffage se dérègle, la température monte à 35 °C et des bulles se forment sur les parois. Expliquer.", [
  num("Csat à 27 °C", c27, "mg/L", f"475 / (27 + 33,5) = <b>{f(c27,2)} mg/L</b> : l'eau est à saturation.", "oxygene"),
  num("Csat à 35 °C", c35, "mg/L", f"475 / (35 + 33,5) = <b>{f(c35,2)} mg/L</b>.", "oxygene"),
  num("Taux de saturation à 35 °C", 7.9 / c35 * 100, "%", f"7,9 / {f(c35,2)} × 100 = <b>{f(7.9/c35*100,0)} %</b>.", "oxygene"),
  txt("Explique la formation des bulles.", "En chauffant, l'eau dissout moins de gaz (loi de Henry, solubilité qui baisse avec T). L'eau devient sursaturée et, peu brassée, rejette l'excès de gaz (O₂ et N₂) en bulles sur les parois.", "oxygene"),
])

# --- 34
cs34 = cs(25, 39); PH2O = 101325 * math.exp(24.4543 - 67.4509 * (100 / 298.15) - 4.8489 * math.log(298.15 / 100) - 0.000544 * 39) / 1000
dP = 9.81 * 3.5; csh = cs34 * (101.3 + dP - PH2O) / (101.3 - PH2O); V34 = 40 * 30 * 3.5 * 0.95; m34 = 2.5 * V34 / 1000
ex(34, T5, "Saturation en surface et au fond", "Zone d'élevage en mer 40 × 30 m, profondeur 3,5 m (volume utile = surface × hauteur × 0,95), 25 °C, S = 39 ‰. On mesure 4,5 mg/L au fond. 1. Csat en surface. 2. Csat au fond. 3. Apport d'O₂ pour atteindre 7,0 mg/L dans le volume utile.", [
  num("Csat en surface", cs34, "mg/L", f"(475 − 2,65 × 39) / (25 + 33,5) = <b>{f(cs34,2)} mg/L</b>.", "oxygene"),
  num("Pression de vapeur d'eau à 25 °C, 39 ‰", PH2O, "kPa", f"Weiss et Price avec T = 298,15 K : <b>{f(PH2O,2)} kPa</b>.", "oxygene", "101325 × e^(24,4543 − 67,4509 × 100/T − 4,8489 × ln(T/100) − 0,000544 × S), en Pa.", 0.03),
  num("Csat au fond", csh, "mg/L", f"ΔP = 9,81 × 3,5 = {f(dP,2)} kPa (fond : toute la hauteur). {f(cs34,2)} × (101,3 + {f(dP,2)} − {f(PH2O,2)}) / (101,3 − {f(PH2O,2)}) = <b>{f(csh,2)} mg/L</b>.", "oxygene", "", 0.03),
  num("Volume utile", V34, "m³", f"40 × 30 × 3,5 × 0,95 = <b>{f(V34,0)} m³</b>.", "volumes"),
  num("Apport d'O₂", m34, "kg", f"(7,0 − 4,5) g/m³ × {f(V34,0)} m³ = {f(m34*1000,0)} g = <b>{f(m34,2)} kg</b>.", "oxygene", "ΔC × V."),
])

# --- 35
V35 = 15; B35 = V35 * 25; A35 = B35 * 0.02; cons35 = 1 * A35 / 24; AO35 = V35 * (5 - 5.5) / 1000 + cons35; AOR35 = 1.2 * AO35
cs24 = cs(24, 0); cs20 = 475 / 53.5; F35 = 1 * 1.024**4 * (cs24 - 5) / cs20; AOS35 = AOR35 / F35; Qa35 = AOS35 / (1.293 * 0.232 * 0.3)
ex(35, T5, "Dimensionner un bullage en SAR", "10 bacs de 1 500 L, eau douce, 24 °C, 25 kg/m³, ration 2 % de la biomasse par jour, performances moyennes. Entrée 5,5 ppm, sortie 5 ppm. Renouvellement 100 %/h. 1. Consommation d'O₂. 2. Apport en oxygène (AO). 3. AOS si AOR = 120 % de l'AO (α = 1). 4. Débit d'air avec RO = 0,3.", [
  num("Ration journalière", A35, "kg/j", f"15 m³ × 25 = 375 kg ; × 0,02 = <b>{f(A35,1)} kg/j</b>.", "oxygene"),
  num("Consommation d'O₂", cons35, "kg O₂/h", f"Ra = 1 (performances moyennes) : 1 × {f(A35,1)} / 24 = <b>{f(cons35,4)} kg/h</b>.", "oxygene", "ConsO₂ = Ra × A / 24."),
  num("Apport en oxygène AO", AO35, "kg O₂/h", f"Débit 15 m³/h : 15 × (5 − 5,5) / 1000 + {f(cons35,4)} = <b>{f(AO35,3)} kg/h</b>.", "oxygene", "BO = Q × (Csortie − Centrée) / 1000 + ConsO₂."),
  num("Facteur F", F35, "", f"Csat(24) = {f(cs24,2)} ; 1,024⁴ = {f(1.024**4,3)} ; F = 1 × {f(1.024**4,3)} × ({f(cs24,2)} − 5) / 8,88 = <b>{f(F35,3)}</b>.", "transfert", "", 0.03),
  num("AOS", AOS35, "kg O₂/h", f"AOR = 1,2 × {f(AO35,3)} = {f(AOR35,3)} ; AOS = {f(AOR35,3)} / {f(F35,3)} = <b>{f(AOS35,2)} kg/h</b>.", "transfert", "", 0.03),
  num("Débit d'air", Qa35, "Nm³/h", f"{f(AOS35,3)} / (1,293 × 0,232 × 0,3) = <b>{f(Qa35,1)} Nm³/h</b>.", "transfert", "", 0.03),
])

# --- 36
cs18 = cs(18, 0); E36 = 1 - 1 / (1 + 0.69 * 1.8 * (1 - 0.11 * 1.8) * (1 + 0.046 * 18)); cout = E36 * (cs18 - 3.5) + 3.5
P36 = 50 / 3600 * 1000 * 9.81 * 1.8; AOR36 = 50 * (cout - 3.5); ASR36 = AOR36 / P36
ex(36, T5, "Cascade avec pompe de relevage", "Chute d'eau douce de 1,8 m avec plaque réceptrice, 50 m³/h, 18 °C. 1. Csat. 2. O₂ en aval si l'entrée est à 3,5 mg/L. 3. Puissance hydraulique de la pompe. 4. ASR, sachant qu'on ne dépasse pas 90 % de la saturation.", [
  num("Csat", cs18, "mg/L", f"475 / 51,5 = <b>{f(cs18,2)} mg/L</b>.", "oxygene"),
  num("Rendement E", E36, "", f"1 − 1 / [1 + 0,69 × 1,8 × (1 − 0,198) × (1 + 0,828)] = <b>{f(E36,3)}</b>.", "transfert", "", 0.01),
  num("O₂ en aval", cout, "mg/L", f"{f(E36,3)} × ({f(cs18,2)} − 3,5) + 3,5 = <b>{f(cout,2)} mg/L</b>.", "transfert"),
  num("Puissance hydraulique", P36, "W", f"(50 / 3600) × 1000 × 9,81 × 1,8 = <b>{f(P36,0)} W</b>.", "transfert", "Q en m³/s."),
  num("ASR", ASR36, "kg O₂/kWh", f"90 % de Csat = {f(0.9*cs18,2)} mg/L : la sortie ({f(cout,2)}) reste en dessous. AOR = 50 × ({f(cout,2)} − 3,5) = {f(AOR36,0)} g/h ; ASR = {f(AOR36/1000,3)} / {f(P36/1000,3)} = <b>{f(ASR36,2)} kg O₂/kWh</b>.", "transfert", "", 0.03),
], "Variante 2025 : la question 4 demande l'ASB.")

# --- 37
cs28 = cs(28, 0); F37 = 0.9 * 1.024**8 * (cs28 - 5) / cs20; AOS37 = 50 / F37 / 24
ex(37, T5, "Choisir des roues à aubes", "Étang d'eau douce de 1,5 ha, 1,2 m, 28 °C. Objectif ≥ 5 mg/L. AOR = 50 kg O₂/j. Roues à aubes d'ASB 1,5 ou 2 kg O₂/kWh, α = 0,9. 1. Quel modèle pour la puissance totale la plus faible ? 2. Nombre d'aérateurs de 1 kW pour chaque modèle.", [
  num("Facteur F", F37, "", f"Csat(28) = {f(cs28,2)} ; 1,024⁸ = {f(1.024**8,3)} ; F = 0,9 × {f(1.024**8,3)} × ({f(cs28,2)} − 5) / 8,88 = <b>{f(F37,3)}</b>.", "transfert", "", 0.03),
  num("AOS requis", AOS37, "kg O₂/h", f"50 / 24 = {f(50/24,3)} kg/h ; ÷ {f(F37,3)} = <b>{f(AOS37,2)} kg/h</b>.", "transfert", "", 0.03),
  num("Puissance avec ASB = 1,5", AOS37 / 1.5, "kW", f"{f(AOS37,2)} / 1,5 = <b>{f(AOS37/1.5,2)} kW</b> (avec ASB = 2 : {f(AOS37/2,2)} kW).", "transfert", "P = AOS / ASB.", 0.03),
  choix("Quel modèle choisir ?", ["ASB 1,5 kg O₂/kWh", "ASB 2 kg O₂/kWh"], 1, "Le modèle à <b>2 kg O₂/kWh</b> : il demande moins de puissance pour le même AOS.", "transfert"),
  num("Nombre d'aérateurs (ASB 2)", math.ceil(AOS37 / 2), "", f"{f(AOS37/2,2)} kW → <b>{math.ceil(AOS37/2)} aérateurs</b> de 1 kW (ASB 1,5 : {math.ceil(AOS37/1.5)}).", "transfert", "Arrondir au-dessus.", 0),
], "Méthode : AOS = AOR / F puis P = AOS / ASB (démarche du cours). Une autre lecture de l'énoncé est possible (à vérifier).")

# --- 38
ex(38, T5, "Combler un déficit en oxygène", "Bassin de 2 000 m³, déficit de 3 mg/L. 1. Masse d'O₂ manquante. 2. Nombre d'hydroéjecteurs de 3 kg O₂/h effectifs pour corriger en 4 h.", [
  num("Masse d'O₂ manquante", 6, "kg", "3 g/m³ × 2 000 m³ = 6 000 g = <b>6 kg</b>.", "oxygene"),
  num("Apport horaire nécessaire", 1.5, "kg/h", "6 / 4 = <b>1,5 kg/h</b>.", "oxygene"),
  num("Nombre d'hydroéjecteurs", 1, "", "1,5 / 3 = 0,5 → <b>1 unité</b> suffit (elle corrige en 2 h).", "oxygene", "Arrondir au-dessus.", 0),
], "Variante 2025 : on précise 20 °C et 0 ‰ (sans effet sur le calcul).")

# --- 39
cs39 = cs(15, 35); cin = 0.4 * cs39; c100 = cin + 410 / 100; c25 = cin + 410 / 25; cmax = 0.9 * cs39; ASR39 = 25 * (cmax - cin) / 1000 / 1
ex(39, T5, "Aérateur et réduction du débit", "Eau de mer à 35 ‰ et 15 °C, arrivée à 40 % de la saturation ; maximum atteignable 90 %. Aérateur de 1 kW, ASB = 410 g O₂/kWh. Débit 100 m³/h, à réduire à 25 m³/h. 1. Csat et O₂ à l'arrivée. 2. AOR de l'aérateur (sans corrections). 3. Sortie à 100 m³/h. 4. Sortie théorique à 25 m³/h. 5. Sortie réelle maximale. 6. ASR à 25 m³/h.", [
  num("Csat", cs39, "mg/L", f"(475 − 2,65 × 35) / 48,5 = <b>{f(cs39,2)} mg/L</b>.", "oxygene"),
  num("O₂ à l'arrivée", cin, "mg/L", f"0,40 × {f(cs39,2)} = <b>{f(cin,2)} mg/L</b>.", "oxygene"),
  num("AOR", 410, "g O₂/h", "Sans corrections, AOR = ASB × P = 410 × 1 = <b>410 g O₂/h</b>.", "transfert", "", 0.01),
  num("Sortie à 100 m³/h", c100, "mg/L", f"{f(cin,2)} + 410 / 100 = <b>{f(c100,2)} mg/L</b>, soit {f(c100/cs39*100,0)} % (juste au-dessus du plafond de 90 %).", "transfert", "ΔC = AOR / Q (g/m³)."),
  num("Sortie théorique à 25 m³/h", c25, "mg/L", f"{f(cin,2)} + 410 / 25 = <b>{f(c25,2)} mg/L</b>, soit {f(c25/cs39*100,0)} % : impossible avec de l'air.", "transfert"),
  num("Sortie réelle maximale", cmax, "mg/L", f"0,90 × {f(cs39,2)} = <b>{f(cmax,2)} mg/L</b>.", "oxygene"),
  num("ASR à 25 m³/h", ASR39, "kg O₂/kWh", f"AOR réel = 25 × ({f(cmax,2)} − {f(cin,2)}) = {f(25*(cmax-cin),0)} g/h ; ASR = <b>{f(ASR39,3)} kg O₂/kWh</b> : baisser le débit gaspille l'aérateur.", "transfert", "", 0.03),
], "Variante 2025 : pas de 35 ‰ ni de 1 kW, et pas de question 1.")

# --- 40
V40 = 200 * 1.3; Q40 = 3 * V40; Qt40 = 0.2 * Q40; dis = Q40 * (12 - 4.2); ct40 = 4.2 + dis / Qt40; inj = dis / 0.95 / 1000
ex(40, T5, "Oxygène pur sur 20 % du débit", "SAR de 10 bassins de 20 m³ d'eau de mer ; le reste du système = 30 % du volume des bassins ; Q = 300 % du volume total par heure. Sortie de biofiltre à 4,2 mg/L ; on veut 12 ppm en entrée de bassin. On injecte de l'O₂ pur dans 20 % du débit, colonne sous pression, rendement 95 %. 1. Volume total. 2. O₂ pur à injecter (kg/h).", [
  num("Volume total", V40, "m³", "200 × 1,3 = <b>260 m³</b>.", "volumes"),
  num("Débit total", Q40, "m³/h", "3 × 260 = <b>780 m³/h</b> ; débit traité Qt = 20 % = 156 m³/h.", "transfert"),
  num("O₂ à dissoudre", dis / 1000, "kg/h", f"Tout le débit doit gagner 12 − 4,2 = 7,8 mg/L : 780 × 7,8 = {f(dis,0)} g/h = <b>{f(dis/1000,2)} kg/h</b>.", "transfert", "Le by-pass n'apporte rien : tout vient du débit traité."),
  num("O₂ en sortie de colonne", ct40, "mg/L", f"Ct,out = 4,2 + {f(dis,0)} / 156 = <b>{f(ct40,1)} mg/L</b>.", "transfert"),
  num("O₂ pur à injecter", inj, "kg/h", f"{f(dis/1000,3)} / 0,95 = <b>{f(inj,2)} kg/h</b>.", "transfert", "Rendement = O₂ dissous / O₂ injecté."),
], "Variante 2025 : on précise 35 ‰ et 16 °C (sans effet sur le calcul).")

# ---------------------------------------------------------------- contrôles
assert len(EX) == 40 and [e["n"] for e in EX] == list(range(1, 41))
ids = {c["id"] for c in COURS}
for e in EX:
    for s in e["etapes"]:
        assert s["r"] in ids, (e["n"], s["r"])
# valeurs de référence déjà vérifiées dans les fiches du coffre
assert abs(V5 - 0.95) < 0.01 and abs(V14 - 25.13) < 0.01 and abs(m27 - 6.69) < 0.01 and abs(Qa35 - 10.1) < 0.1
assert abs(cout - 7.19) < 0.01 and abs(P36 - 245) < 1 and abs(p30 - 5.81) < 0.01 and abs(qm - 228.6) < 0.1

with open("data.js", "w", encoding="utf-8") as fh:
    fh.write("// Généré par build.py, ne pas modifier à la main.\nwindow.PC = ")
    json.dump({"cours": [{**c, "blocs": [dict(zip(("titre", "texte", "formules", "note"), b)) for b in c["blocs"]]} for c in COURS], "exos": EX}, fh, ensure_ascii=False)
    fh.write(";\n")
print(len(EX), "exercices,", sum(len(e["etapes"]) for e in EX), "étapes")
