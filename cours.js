// Rappels de cours (supports de W. Balmer). Les points hors supports sont marqués « à vérifier ».
window.COURS = [
 {
  "id": "moles",
  "titre": "Moles et concentrations",
  "src": [
   "Notions fondamentales de chimie pour l'aquaculteur (2026)"
  ],
  "blocs": [
   {
    "titre": "Quantité de matière",
    "texte": "<p>On compte la matière en moles. Une mole contient 6,02·10<sup>23</sup> entités.</p>",
    "formules": [
     "n = m / M",
     "C = n / V",
     "T = m / V = M × C"
    ],
    "note": "n : moles (mol) ; m : masse (g) ; M : masse molaire (g/mol) ; C : concentration (mol/L) ; V : volume de solution (L) ; T : titre (g/L)."
   },
   {
    "titre": "Masse molaire",
    "texte": "<p>On additionne les masses atomiques de chaque atome de la formule, eau d'hydratation comprise.</p><p>Valeurs utilisées dans les corrections : H 1 ; C 12 ; N 14 ; O 16 ; Na 23 ; Al 27 ; S 32 ; Cl 35,5 ; Ca 40 ; Mn 55 ; Fe 56.</p><p>Un sel hydraté (MnCl<sub>2</sub>·4H<sub>2</sub>O) apporte une mole de cations par mole, comme le sel anhydre, mais il pèse plus lourd.</p>",
    "formules": [
     "M(MnCl₂·4H₂O) = 55 + 2 × 35,5 + 4 × 18 = 198 g/mol"
    ],
    "note": ""
   },
   {
    "titre": "Dilution",
    "texte": "<p>Quand on ajoute de l'eau, le nombre de moles de soluté ne change pas.</p>",
    "formules": [
     "Ca × Va = Cb × Vb"
    ],
    "note": "Ca, Va : concentration et volume de la solution mère ; Cb, Vb : ceux de la solution diluée. Les deux C et les deux V dans la même unité."
   },
   {
    "titre": "Pourcentage massique et densité",
    "texte": "<p>Un produit commercial à 33 % contient 33 g de soluté pour 100 g de solution. La densité donne la masse d'un volume.</p>",
    "formules": [
     "m(solution) = m(soluté) / pourcentage",
     "V(solution) = m(solution) / ρ"
    ],
    "note": "ρ en g/mL (ou kg/L). Une densité de 1,16 signifie 1,16 g par mL."
   }
  ]
 },
 {
  "id": "ph",
  "titre": "pH, acides, bases, neutralisation",
  "src": [
   "Notions fondamentales de chimie pour l'aquaculteur (2026)"
  ],
  "blocs": [
   {
    "titre": "Définition",
    "texte": "<p>Une unité de pH correspond à un facteur 10 sur la concentration en H<sup>+</sup>.</p>",
    "formules": [
     "pH = −log[H⁺]",
     "[H⁺] = 10^(−pH)",
     "pH + pOH = 14 (25 °C)"
    ],
    "note": "[H⁺] en mol/L."
   },
   {
    "titre": "Acide fort, base forte",
    "texte": "<p>HCl et NaOH réagissent totalement avec l'eau : la concentration apportée donne directement [H<sup>+</sup>] ou [OH<sup>−</sup>].</p>",
    "formules": [
     "Acide fort : pH = −log C",
     "Base forte : pH = 14 + log C"
    ],
    "note": "C : concentration apportée (mol/L)."
   },
   {
    "titre": "Neutralisation",
    "texte": "<p>À l'équivalence, les moles de H<sup>+</sup> apportées égalent les moles de OH<sup>−</sup> : 1 mol de NaOH neutralise 1 mol de HCl.</p>",
    "formules": [
     "n(H⁺) = n(OH⁻)",
     "Ca × Va = Cb × Vb (monoacide + monobase)"
    ],
    "note": ""
   },
   {
    "titre": "Normalité",
    "texte": "<p>Un équivalent d'acide correspond à un H<sup>+</sup> : une mole pour HCl, une demi-mole pour H<sub>2</sub>SO<sub>4</sub>. Une base : un OH<sup>−</sup>, une demi-mole pour Ca(OH)<sub>2</sub>.</p>",
    "formules": [
     "N = M (monoacide) ; N = 2 × M (diacide)"
    ],
    "note": ""
   }
  ]
 },
 {
  "id": "gaz",
  "titre": "Gaz : Dalton, Boyle-Mariotte, plongée",
  "src": [
   "Notions fondamentales de chimie pour l'aquaculteur (2026)",
   "Cours Gaz dissous (2026-2027)"
  ],
  "blocs": [
   {
    "titre": "Fractions et pressions partielles",
    "texte": "<p>Chaque gaz d'un mélange exerce une pression proportionnelle à sa fraction molaire. La pression totale est la somme des pressions partielles (Dalton).</p>",
    "formules": [
     "xᵢ = nᵢ / n(total)",
     "Pᵢ = xᵢ × P(totale)"
    ],
    "note": "1 bar = 100 kPa. Air sec : N₂ 78,08 %, O₂ 20,95 %."
   },
   {
    "titre": "Boyle-Mariotte",
    "texte": "<p>À température constante, le volume d'un gaz est inversement proportionnel à sa pression.</p>",
    "formules": [
     "P₁ × V₁ = P₂ × V₂"
    ],
    "note": ""
   },
   {
    "titre": "Pression en plongée",
    "texte": "<p>La pression augmente d'environ 1 bar tous les 10 m d'eau, à ajouter à la pression atmosphérique (1 bar).</p>",
    "formules": [
     "P(absolue) = 1 + profondeur / 10 (bar)"
    ],
    "note": "Un plongeur respire à la pression du fond : à 30 m (4 bar), chaque inspiration prend 4 fois plus d'air qu'en surface."
   },
   {
    "titre": "Bouteille de plongée",
    "texte": "<p>L'air disponible se compte à pression ambiante de surface : volume de la bouteille × pression utilisable.</p>",
    "formules": [
     "Air disponible = V(bouteille) × (P(gonflage) − P(réserve))"
    ],
    "note": "Résultat en litres d'air à 1 bar."
   }
  ]
 },
 {
  "id": "volumes",
  "titre": "Volumes de bassins",
  "src": [
   "TD physico-chimie de l'eau (2026)"
  ],
  "blocs": [
   {
    "titre": "Formes usuelles",
    "texte": "<p>Les TD demandent presque toujours le volume d'eau avant tout calcul de dose. Le diamètre donné est le diamètre interne.</p>",
    "formules": [
     "Rectangle : V = L × l × h",
     "Cylindre : V = π × r² × h",
     "Cône : V = π × r² × h / 3"
    ],
    "note": "r = Ø / 2. Formules de géométrie, hors supports du cours (à vérifier)."
   },
   {
    "titre": "Taux de remplissage",
    "texte": "<p>Un bac « rempli à 80 % » : on multiplie le volume géométrique par 0,80. Une « hauteur utile » remplace la hauteur totale.</p>",
    "formules": [
     "V(eau) = V(géométrique) × taux"
    ],
    "note": ""
   },
   {
    "titre": "Conversions",
    "texte": "<p>1 m³ = 1 000 L ; 1 ha = 10 000 m² ; 1 mg/L = 1 g/m³ = 1 ppm (en eau).</p>",
    "formules": [],
    "note": ""
   }
  ]
 },
 {
  "id": "sel",
  "titre": "Salinité et mélanges d'eaux",
  "src": [
   "Gestion des paramètres physico-chimiques de l'eau en aquaculture (2026)",
   "Notions fondamentales de chimie pour l'aquaculteur (2026)"
  ],
  "blocs": [
   {
    "titre": "Salinité et densité",
    "texte": "<p>La salinité se lit sur l'abaque du cours (annexe 2) à partir de la température et de la densité (en kg/m³). Le sel augmente la masse volumique : environ +0,0008 kg/L par g/L de sel.</p>",
    "formules": [],
    "note": "Valeurs utilisées dans le TD : 12 °C et 1000 → 0,5 ‰ ; 18 °C et 1025 → 34,6 ‰ ; 24 °C et 997 → 0 ‰ ; 28 °C et 1024 → 37,1 ‰."
   },
   {
    "titre": "Bilan de sel",
    "texte": "<p>Le sel apporté par chaque arrivée se retrouve dans le mélange. L'eau douce apporte 0 ‰.</p>",
    "formules": [
     "Q₁ × S₁ + Q₂ × S₂ = (Q₁ + Q₂) × S(mélange)"
    ],
    "note": "Q : débits (ou volumes) dans la même unité ; S en ‰. Avec de l'eau douce : Q(mer) = Q(total) × S(visée) / S(mer)."
   }
  ]
 },
 {
  "id": "traitements",
  "titre": "Alcalinité et traitements de l'eau",
  "src": [
   "Gestion des paramètres physico-chimiques de l'eau en aquaculture (2026)",
   "TD physico-chimie de l'eau (2026)"
  ],
  "blocs": [
   {
    "titre": "TAC et TA",
    "texte": "<p>TAC : alcalinité complète (OH<sup>−</sup> + HCO<sub>3</sub><sup>−</sup> + CO<sub>3</sub><sup>2−</sup>), exprimée en mg/L de CaCO<sub>3</sub>. TA : hydroxydes et une partie des carbonates. Neutraliser seulement le TA baisse le pH sans détruire le pouvoir tampon.</p>",
    "formules": [
     "Masse à ajouter = ΔC × V",
     "1 mg/L × 1 m³ = 1 g"
    ],
    "note": ""
   },
   {
    "titre": "Dose d'un produit commercial",
    "texte": "<p>On calcule d'abord la masse de matière active voulue, puis on divise par sa teneur, puis par la densité si on veut un volume.</p>",
    "formules": [
     "m(active) = C(visée) × V",
     "m(produit) = m(active) / teneur",
     "V(produit) = m(produit) / ρ"
    ],
    "note": ""
   },
   {
    "titre": "Réaction et stœchiométrie",
    "texte": "<p>Une équation équilibrée donne les rapports de moles. Ex. Cl<sub>2</sub> + 2 Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>,5H<sub>2</sub>O → Na<sub>2</sub>S<sub>4</sub>O<sub>6</sub> + 2 NaCl + 10 H<sub>2</sub>O : 2 moles de thiosulfate par mole de chlore.</p>",
    "formules": [
     "n(B) = n(A) × coefficient(B) / coefficient(A)"
    ],
    "note": "M(Cl₂) = 71 g/mol ; M(Na₂S₂O₃,5H₂O) = 248 g/mol."
   },
   {
    "titre": "CO₂ et chaux",
    "texte": "<p>Le cours cite Ca(OH)<sub>2</sub> comme utilisable mais trop caustique. L'équation n'est pas donnée dans les supports : la correction prend Ca(OH)<sub>2</sub> + 2 CO<sub>2</sub> → Ca(HCO<sub>3</sub>)<sub>2</sub> (à vérifier).</p>",
    "formules": [
     "n(Ca(OH)₂) = n(CO₂) / 2 (à vérifier)"
    ],
    "note": "M(CO₂) = 44 g/mol ; M(Ca(OH)₂) = 74 g/mol."
   }
  ]
 },
 {
  "id": "azote",
  "titre": "Azote ammoniacal et biofiltre",
  "src": [
   "Gestion des paramètres physico-chimiques de l'eau en aquaculture (2026)",
   "TD physico-chimie de l'eau (2026)"
  ],
  "blocs": [
   {
    "titre": "NH₃ toxique",
    "texte": "<p>Le TAN (NH<sub>4</sub><sup>+</sup> + NH<sub>3</sub>) n'a de sens qu'avec le pH et la température : seule la forme NH<sub>3</sub> est très toxique et sa part augmente avec les deux.</p>",
    "formules": [
     "pKa = 10,068 − 0,033 × T",
     "NH₃ (%) = 100 / (1 + 10^(pKa − pH))",
     "[NH₃] = TAN × NH₃(%) / 100"
    ],
    "note": "T en °C. En mg N/L : ×1,214 pour passer en mg NH₃/L."
   },
   {
    "titre": "Nitrification",
    "texte": "<p>Nitrosation (<i>Nitrosomonas</i>) : NH<sub>4</sub><sup>+</sup> + 3/2 O<sub>2</sub> → NO<sub>2</sub><sup>−</sup> + 2 H<sup>+</sup> + H<sub>2</sub>O. Nitratation (<i>Nitrobacter</i>, <i>Nitrospira</i>) : NO<sub>2</sub><sup>−</sup> + 1/2 O<sub>2</sub> → NO<sub>3</sub><sup>−</sup>. Au total 2 mol d'O<sub>2</sub> par mol de NH<sub>4</sub><sup>+</sup>.</p>",
    "formules": [
     "O₂ = 2 × 32 / 18 = 3,56 g par g de NH₄⁺"
    ],
    "note": "Le cours donne aussi « en moyenne 4 g d'O₂ par g de NH₄⁺ » (bactéries réelles)."
   },
   {
    "titre": "Filtre : vitesse et temps de séjour",
    "texte": "<p>Le débit traversant un filtre vaut sa section multipliée par la vitesse de passage. Le temps de séjour est le volume divisé par le débit.</p>",
    "formules": [
     "S = V / H",
     "Q = v × S",
     "t = V / Q"
    ],
    "note": "Relations d'hydraulique de base, hors supports (à vérifier). v en m/h ; Q en m³/h ; t en h."
   }
  ]
 },
 {
  "id": "oxygene",
  "titre": "Oxygène : saturation et bilan",
  "src": [
   "Cours Gaz dissous (2026-2027)",
   "Gestion des paramètres physico-chimiques de l'eau en aquaculture (2026)"
  ],
  "blocs": [
   {
    "titre": "Saturation (Gameson et Robertson)",
    "texte": "<p>La solubilité de l'O<sub>2</sub> baisse quand la température ou la salinité montent.</p>",
    "formules": [
     "Csat = (475 − 2,65 × S) / (T + 33,5)",
     "τ = C / Csat × 100"
    ],
    "note": "Csat en mg/L ; S en ‰ ; T en °C ; τ : taux de saturation (%). < 80 % : déficit ; 80 à 110 % : normal ; > 110 % : sursaturation."
   },
   {
    "titre": "Saturation en profondeur",
    "texte": "<p>La pression de l'eau augmente la saturation possible. Pour le fond d'un bassin on prend toute la hauteur d'eau ; pour des bulles, la moitié (h/2).</p>",
    "formules": [
     "Csat,h = Csat × (Patm + ΔP − PH₂O) / (Patm − PH₂O)",
     "ΔP = 9,81 × h (kPa)"
    ],
    "note": "Patm = 101,3 kPa ; PH₂O : pression de vapeur d'eau (Weiss et Price), environ 2,34 kPa à 20 °C en eau douce, 3,10 kPa à 25 °C et 39 ‰."
   },
   {
    "titre": "Consommation et besoin",
    "texte": "<p>La consommation se calcule à partir de la ration. Le besoin en oxygène (BO) ajoute ce que l'eau doit gagner entre l'entrée et la sortie.</p>",
    "formules": [
     "ConsO₂ = Ra × A / 24",
     "BO = Q × (Csortie − Centrée) / 1000 + ConsO₂"
    ],
    "note": "ConsO₂ et BO en kg O₂/h ; A : ration (kg/j) ; Ra : 0,5 à 0,7 (bien conçu), ≈ 1 (cas fréquent, performances moyennes), 1,25 ; Q en m³/h ; C en mg/L = g/m³."
   },
   {
    "titre": "Masse d'oxygène à apporter",
    "texte": "<p>Un déficit en mg/L multiplié par un volume en m³ donne des grammes.</p>",
    "formules": [
     "m(O₂) = ΔC × V"
    ],
    "note": ""
   }
  ]
 },
 {
  "id": "transfert",
  "titre": "Aérateurs : AOS, AOR, cascade, oxygène pur",
  "src": [
   "Cours Gaz dissous (2026-2027)"
  ],
  "blocs": [
   {
    "titre": "Du standard au réel",
    "texte": "<p>L'AOS (catalogue) est mesuré en eau claire, à 20 °C, sans O<sub>2</sub>. Dans le bassin on obtient moins : l'AOR.</p>",
    "formules": [
     "AOR = AOS × F",
     "F = α × 1,024^(T − 20) × (Csat(T) − C) / Csat,20"
    ],
    "note": "α : qualité d'eau (1 eau claire) ; C : concentration visée (mg/L) ; Csat,20 = 8,88 mg/L."
   },
   {
    "titre": "Rendements énergétiques",
    "texte": "<p>On compare les appareils en kg d'O<sub>2</sub> par kWh.</p>",
    "formules": [
     "ASB = AOS / P",
     "ASR = AOR / P"
    ],
    "note": "P : puissance consommée (kW)."
   },
   {
    "titre": "Bullage",
    "texte": "<p>Le débit d'air d'une soufflante se déduit de l'AOS.</p>",
    "formules": [
     "AOS = Qair × 1,293 × 0,232 × RO"
    ],
    "note": "Qair en Nm³/h ; 1,293 kg/Nm³ d'air ; 0,232 kg O₂/kg d'air ; RO : fines bulles 0,20 à 0,35."
   },
   {
    "titre": "Cascade",
    "texte": "<p>Formule empirique pour une chute de moins de 3 m.</p>",
    "formules": [
     "E = 1 − 1 / [1 + 0,69 h (1 − 0,11 h)(1 + 0,046 T)]",
     "Cout = E × (Csat − Cin) + Cin",
     "P = Q × ρ × g × h / R"
    ],
    "note": "h : hauteur (m) ; T (°C) ; Q en m³/s ; ρ = 1000 kg/m³ ; g = 9,81 m/s² ; R : rendement de la pompe (P en W)."
   },
   {
    "titre": "Oxygène pur sur une partie du débit",
    "texte": "<p>On traite un débit Qt, le reste (by-pass) garde sa concentration, puis les deux se mélangent.</p>",
    "formules": [
     "Cmél = (Qt × Ct,out + Qb × Cb) / Q",
     "Ct,out = Ct,in + AOR / Qt",
     "Rendement = Qt × (Ct,out − Ct,in) / O₂ injecté"
    ],
    "note": ""
   }
  ]
 }
];
