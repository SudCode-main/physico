// « Par cœur » physico-chimie : les notions à savoir sans réfléchir, d'après la liste d'Aurèle.
// Sources : « Gestion des paramètres physico-chimiques de l'eau en aquaculture » (GP, numéros = pages du PDF)
// et « Cours Gaz Dissous 2026-2027 » (GD, numéros = diapos). QCM repris du quiz de Plongée ; calculs tirés au hasard.
(() => {
"use strict";
const QZ = {
 "henry": [
  {
   "q": "Que dit la loi de Henry ?",
   "opts": [
    "La solubilité d'un gaz augmente avec la température de l'eau, à pression constante",
    "La quantité de gaz dissous à saturation est proportionnelle à la pression partielle de ce gaz au-dessus du liquide",
    "La pression totale d'un mélange gazeux est la somme des pressions partielles",
    "À température constante, le produit pression × volume d'un gaz reste constant"
   ],
   "bon": 1,
   "expl": "Plus la pression partielle d'un gaz est forte, plus il s'en dissout.\nLa somme des pressions partielles, c'est la loi de Dalton. P × V constant, c'est Boyle-Mariotte."
  },
  {
   "q": "Pourquoi une eau chaude contient-elle moins d'oxygène qu'une eau froide ?",
   "opts": [
    "Parce que l'eau chaude s'évapore et emporte l'oxygène dissous",
    "Parce que la solubilité des gaz baisse quand la température monte",
    "Parce que la pression atmosphérique baisse quand l'air se réchauffe",
    "Parce que l'oxygène réagit avec l'eau chaude et forme des ions OH⁻"
   ],
   "bon": 1,
   "expl": "Plus l'eau est chaude, moins elle dissout de gaz. Pour les solides, c'est en général l'inverse, sauf CaCO₃, Ca(OH)₂ et CaSO₄ (au-delà de 40 °C)."
  }
 ],
 "strat": [
  {
   "q": "Pourquoi une stratification thermique persistante est-elle dangereuse ?",
   "opts": [
    "Le fond se réchauffe et accélère la croissance des algues toxiques",
    "Le fond manque d'O₂ (H₂S, vase noire) et un retournement brutal fait chuter l'O₂ partout",
    "La salinité de surface monte, ce qui stresse les poissons qui y vivent",
    "La surface s'appauvrit en O₂ pendant que le fond reste bien oxygéné"
   ],
   "bon": 1,
   "expl": "L'hypolimnion, coupé de la surface, s'épuise en O₂. Les bactéries passent à la sulfato-réduction : odeur d'œuf pourri, vase noire.\nQuand les couches se mélangent d'un coup, l'eau pauvre du fond se répand partout."
  }
 ],
 "durete": [
  {
   "q": "Un test de dureté donne 15 °F. Combien de mg/L de CaCO₃, et comment qualifier l'eau ?",
   "opts": [
    "15 mg/L, très douce",
    "1 500 mg/L, très dure",
    "150 mg/L, dure",
    "267 mg/L, très dure"
   ],
   "bon": 2,
   "expl": "1 °F = 10 mg/L CaCO₃ : 15 × 10 = 150 mg/L. Classe 121 à 180 : dure.\nPiège : ne pas confondre avec le degré allemand (1 °dGH ≈ 17,8 mg/L)."
  },
  {
   "q": "Une eau peut-elle être douce (GH bas) et pourtant bien tamponnée (KH élevé) ?",
   "opts": [
    "Oui : dureté et alcalinité sont deux mesures indépendantes",
    "Non : le KH ne peut pas dépasser le GH, car les carbonates viennent du calcium",
    "Non : une eau douce a une alcalinité trop faible pour tamponner",
    "Oui, mais seulement en eau de mer, grâce aux chlorures"
   ],
   "bon": 0,
   "expl": "La dureté mesure le calcium et le magnésium. L'alcalinité mesure les espèces basiques (OH⁻, HCO₃⁻, CO₃²⁻). Ce sont deux choses différentes : GH ≠ KH."
  }
 ],
 "csat": [
  {
   "q": "Un bassin d'eau de mer à 39 ‰ et 25 °C contient 4,5 mg/L d'O₂. Avec Cs = (475 − 2,65 S)/(T + 33,5), quel est le taux de saturation ?",
   "opts": [
    "49 %",
    "Environ 71 %",
    "95 %",
    "100 %"
   ],
   "bon": 1,
   "expl": "Cs = (475 − 2,65 × 39)/(25 + 33,5) = 371,65 / 58,5 = 6,35 mg/L. Taux = 4,5 / 6,35 = 71 %.\nSous 80 % : déficit marqué, il faut aérer."
  },
  {
   "q": "Quelles sont les bornes du taux de saturation « normal » ?",
   "opts": [
    "50 à 80 %",
    "80 à 110 %",
    "100 à 150 %",
    "110 à 200 %"
   ],
   "bon": 1,
   "expl": "< 80 % : déficit. 80 à 110 % : normal. > 110 % : sursaturation."
  },
  {
   "q": "Eau douce à 18 °C, on mesure 10,4 mg/L d'O₂. Avec Cs = 475/(T + 33,5), quel est le diagnostic ?",
   "opts": [
    "Déficit, environ 88 %",
    "Normal, environ 100 %",
    "Sursaturation modérée, environ 113 %",
    "Sursaturation forte, environ 150 %"
   ],
   "bon": 2,
   "expl": "Cs = 475 / 51,5 = 9,22 mg/L. τ = 10,4 / 9,22 = 113 % : au-dessus de 110 %. Cause probable : photosynthèse ou injection d'air."
  }
 ],
 "o2": [
  {
   "q": "Quelle concentration minimale d'O₂ dissous viser en eau chaude ?",
   "opts": [
    "1 mg/L",
    "3 mg/L",
    "5 mg/L",
    "12 mg/L"
   ],
   "bon": 2,
   "expl": "Plus de 5 mg/L, et plus de 60 % de la saturation en SAR. Le tilapia tolère 1 mg/L quelques jours, mais ce n'est pas un objectif."
  },
  {
   "q": "Dans un étang, à quel moment le pH et l'O₂ sont-ils au plus bas ?",
   "opts": [
    "En fin d'après-midi",
    "À l'aube",
    "À midi",
    "Ils ne varient pas sur 24 h"
   ],
   "bon": 1,
   "expl": "La nuit, il n'y a que la respiration : l'O₂ baisse et le CO₂ s'accumule, ce qui acidifie l'eau.\nLe jour, la photosynthèse consomme le CO₂ et produit de l'O₂ : pH et O₂ montent jusqu'en fin de journée."
  }
 ],
 "nitrif": [
  {
   "q": "Pourquoi la nitrification fait-elle baisser le pH d'un SAR ?",
   "opts": [
    "Elle produit de l'ammoniac, qui libère des ions H⁺ en se dissolvant",
    "Elle acidifie l'eau et consomme l'alcalinité : il faut la compenser, par exemple au bicarbonate de sodium",
    "Elle consomme le CO₂ de l'eau, ce qui fait chuter l'alcalinité",
    "Elle libère des nitrates, des bases fortes qui détruisent le bicarbonate"
   ],
   "bon": 1,
   "expl": "Les bactéries nitrifiantes acidifient et consomment l'alcalinité. On ajoute du bicarbonate de sodium : 17 à 20 % de la ration quotidienne.\nCaCO₃ est trop lent ; NaOH et Ca(OH)₂ sont trop caustiques."
  },
  {
   "q": "Le biofiltre doit nitrifier 0,5 mg/L de NH₄⁺. Combien d'O₂ cela consomme-t-il, avec la règle d'environ 4 g d'O₂ par g de NH₄⁺ ?",
   "opts": [
    "0,125 mg/L",
    "0,5 mg/L",
    "2 mg/L",
    "8 mg/L"
   ],
   "bon": 2,
   "expl": "0,5 × 4 = 2 mg/L d'O₂. La nitrification est aérobie : le biofiltre est un gros consommateur d'O₂. TD, exercice 31."
  }
 ],
 "co2": [
  {
   "q": "Quelle teneur en CO₂ est acceptable en élevage ?",
   "opts": [
    "Moins de 15 mg/L",
    "Moins de 50 mg/L",
    "Moins de 1 mg/L",
    "Plus de 30 mg/L"
   ],
   "bon": 0,
   "expl": "Acceptable < 15 mg/L. Troubles graves au-delà de 20 à 30 mg/L (hypercapnie : pH qui baisse, acidose sanguine)."
  }
 ],
 "conso": [
  {
   "q": "Pourquoi la consommation d'O₂ d'un circuit fermé peut-elle doubler par rapport à celle des poissons seuls ?",
   "opts": [
    "Parce que les poissons respirent deux fois plus en circuit fermé, à cause du stress",
    "Parce que les bactéries, le biofiltre (nitrification) et le biofilm consomment aussi de l'O₂",
    "Parce que l'eau recyclée se réchauffe et dissout deux fois moins d'O₂",
    "Parce que le dégazage du CO₂ consomme autant d'O₂ que les poissons"
   ],
   "bon": 1,
   "expl": "ConsO₂ ≈ 2 × ConsO₂ poissons en eau recyclée ou stagnante. Piège : cette règle ne s'applique pas en circuit ouvert à fort renouvellement."
  },
  {
   "q": "Quelle valeur prendre pour Ra (kg d'O₂ par kg d'aliment) dans le cas le plus fréquent ?",
   "opts": [
    "0,1",
    "Environ 1",
    "5",
    "10"
   ],
   "bon": 1,
   "expl": "Ra ≈ 0,5 à 0,7 en circuit ouvert ou SAR bien conçu ; ≈ 1 dans le cas le plus fréquent ; ≈ 1,25 en étangs chauds."
  },
  {
   "q": "Un bassin reçoit 200 m³/h d'eau à 8 mg/L et la rejette à 5 mg/L. Ration : 24 kg/j, Ra = 1. Quel est le bilan d'O₂ ?",
   "opts": [
    "+0,6 kg/h, tout va bien",
    "−0,4 kg/h : il faut aérer",
    "0 kg/h, aucune marge",
    "+1 kg/h"
   ],
   "bon": 1,
   "expl": "Apport : 200 × (8 − 5) / 1000 = 0,6 kg O₂/h. ConsO₂ = 1 × 24 / 24 = 1 kg/h.\nBilan = 0,6 − 1 = −0,4 kg/h. Négatif : il faut un apport d'au moins 0,4 kg/h, plus la marge.\nPiège : g/m³ × m³/h donne des g/h, diviser par 1000."
  }
 ],
 "hypoxie": [
  {
   "q": "Comment reconnaître une mortalité par hypoxie ?",
   "opts": [
    "Quelques morts chaque jour, surtout les petits, sur plusieurs semaines",
    "Tous meurent en même temps (nuit ou matin), les gros avant les petits, bouche ouverte, branchies écartées",
    "Des morts en milieu d'après-midi, quand l'eau est la plus chaude",
    "Les petits meurent d'abord, bouche fermée, avec des taches blanches"
   ],
   "bon": 1,
   "expl": "Les gros consomment plus d'O₂ au total et meurent d'abord. Situation typique après une période chaude et orageuse, ou une nuit couverte."
  },
  {
   "q": "Un matin, après une nuit chaude et couverte, les poissons d'un étang pipent en surface. Quelle est la première action ?",
   "opts": [
    "Les nourrir pour qu'ils reprennent des forces, puis surveiller",
    "Démarrer les aérateurs et augmenter la circulation, puis mesurer l'O₂",
    "Vider une partie de l'étang pour faire baisser la température",
    "Ajouter de l'engrais pour relancer la photosynthèse des algues"
   ],
   "bon": 1,
   "expl": "Urgence hypoxie selon le cours : circulation, aérateurs, mesure, retrait des cadavres.\nNe pas nourrir : la digestion augmente la consommation d'O₂ (à vérifier ; le cours note seulement que l'O₂ des larves monte après le repas)."
  }
 ],
 "azote": [
  {
   "q": "Pourquoi ne faut-il pas baisser brutalement le niveau d'eau en cas de sursaturation en azote ?",
   "opts": [
    "Parce que l'eau restante se réchaufferait et dégazerait encore plus d'azote",
    "Parce que le fond sert de refuge : la pression de l'eau y limite la formation de bulles dans le sang",
    "Parce que l'azote piégé dans le sédiment remonterait d'un coup",
    "Parce que la baisse de niveau augmente la pression partielle d'azote"
   ],
   "bon": 1,
   "expl": "Plus profond = plus de pression = le gaz reste dissous. Les bons gestes : ajouter de l'eau plus froide ou moins salée, aérer en surface (cascades, grilles), éviter les aérateurs immergés."
  },
  {
   "q": "Une eau de forage arrive laiteuse et des poissons présentent des bulles sous la peau. Que faire ?",
   "opts": [
    "Aérer avec un hydroéjecteur ou un tube en U à l'air dans le bassin",
    "Dégazer l'eau en surface (cascades, grilles) avant le bassin, et éviter les aérateurs immergés",
    "Baisser le niveau du bassin pour que le gaz s'échappe plus vite",
    "Ajouter de l'eau tiède pour accélérer le dégazage dans le bassin"
   ],
   "bon": 1,
   "expl": "Le pompage profond donne une eau sursaturée en azote : maladie des bulles gazeuses. On dégaze en surface.\nL'hydroéjecteur et le tube en U à l'air risquent au contraire d'ajouter de la sursaturation en azote."
  }
 ],
 "aos": [
  {
   "q": "Pourquoi l'AOR d'un aérateur est-il plus faible que son AOS catalogue ?",
   "opts": [
    "Parce que l'AOR inclut la consommation des poissons, qu'on retire de l'AOS",
    "Parce que l'AOS est mesuré en eau claire à 20 °C et O₂ = 0, plus favorable qu'un bassin",
    "Parce que l'AOS est donné pour de l'eau de mer, qui transfère mieux l'O₂",
    "Parce que l'AOR se mesure la nuit, quand la photosynthèse s'arrête"
   ],
   "bon": 1,
   "expl": "AOR = AOS × α × 1,024^(T−20) × (Csat(T) − C)/Csat,20. Plus l'eau est déjà oxygénée, plus le déficit (Csat − C) est petit et moins on transfère.\nExemple du cours : 5 kg O₂/h en catalogue peuvent ne donner que 3 kg O₂/h en eau salée à 25 °C."
  },
  {
   "q": "Pourquoi les fines bulles oxygènent-elles mieux que les grosses ?",
   "opts": [
    "Elles remontent plus vite et brassent donc plus d'eau",
    "Elles offrent plus de surface d'échange et restent plus longtemps dans l'eau",
    "Elles contiennent plus d'O₂ par litre d'air injecté",
    "Elles créent plus de turbulence en éclatant à la surface"
   ],
   "bon": 1,
   "expl": "Grosses bulles > 5 mm : brassage, dégazage du CO₂ (RO 0,10 à 0,15). Fines < 2 mm : meilleur rendement (RO 0,20 à 0,35)."
  },
  {
   "q": "Un diffuseur reçoit 100 Nm³/h d'air, avec RO = 0,3. Quel est son AOS ? (air 1,293 kg/Nm³ ; 0,232 kg O₂/kg d'air)",
   "opts": [
    "30 kg O₂/h",
    "Environ 9 kg O₂/h",
    "2,3 kg O₂/h",
    "0,9 kg O₂/h"
   ],
   "bon": 1,
   "expl": "AOS = 100 × 1,293 × 0,232 × 0,3 = 9,0 kg O₂/h. Le RO dit quelle part de l'O₂ injecté se dissout vraiment."
  }
 ],
 "cascade": [
  {
   "q": "À hauteur de chute totale égale, vaut-il mieux une grande cascade ou plusieurs petites ?",
   "opts": [
    "Une grande",
    "Plusieurs petites",
    "C'est pareil",
    "Cela dépend seulement du débit"
   ],
   "bon": 1,
   "expl": "Exemple du cours (15 °C, entrée 5,5 mg/L) : une chute de 60 cm → 7,20 mg/L ; 4 chutes de 15 cm → 7,52 mg/L.\nChaque chute repart d'un déficit, et le rendement par mètre baisse avec la hauteur."
  }
 ],
 "pur": [
  {
   "q": "180 m³/h au total : 60 m³/h passent dans un cône (de 3 à 30 mg/L), 120 m³/h restent à 3 mg/L. Quelle concentration après mélange ?",
   "opts": [
    "16,5 mg/L",
    "12 mg/L",
    "30 mg/L",
    "10 mg/L"
   ],
   "bon": 1,
   "expl": "Moyenne pondérée par les débits : (60 × 30 + 120 × 3) / 180 = 2 160 / 180 = 12 mg/L.\nPiège : 16,5 est la moyenne sans pondération, qui ignore les débits."
  }
 ]
};
const f = (x, d = 2) => String(+(+x).toFixed(d)).replace(".", ",");
const tire = (a, b, pas) => +(a + pas * Math.floor(Math.random() * (Math.round((b - a) / pas) + 1))).toFixed(6);
const csat = (T, S = 0) => (475 - 2.65 * S) / (T + 33.5);
const GP = p => `Gestion des paramètres, p. ${p}`, GD = d => `Gaz dissous, diapo ${d}`;
const carte = (q, r) => ({ t: "carte", q, r });
const qcm = (k, i) => ({ t: "qcm", de: "Quiz Plongée", ...QZ[k][i] });
const num = gen => ({ t: "num", de: "Calcul", gen });

const N = [
{ id: "strat", titre: "Stratification thermique", src: GP("4-5 et 8"), r: "oxygene", td: [34],
  fiche: `<p>Le soleil chauffe la surface. L'eau chaude est <b>moins dense</b> : elle reste au-dessus et le mélange vertical s'arrête.</p>
  <ul><li><b>Épilimnion</b> : couche de surface, chaude et brassée.</li>
  <li><b>Métalimnion</b> : la température chute vite ; la <b>thermocline</b> y est la zone de plus fort gradient. Eau turbide : thermocline plus près de la surface.</li>
  <li><b>Hypolimnion</b> : couche profonde, froide et homogène.</li></ul>
  <p>Elle dépend de la profondeur, du rayonnement, de la turbidité, du vent et des courants. En eau peu profonde, le refroidissement nocturne la casse (brassage convectif). Si les nuits restent chaudes, elle dure plusieurs jours : le fond perd son O₂, devient réducteur, produit du <b>H₂S</b> (œuf pourri, vase noire). Un retournement brutal fait alors chuter l'O₂ partout.</p>`,
  q: [carte("Les trois couches d'une eau stratifiée, de la surface au fond ?", "Épilimnion (chaud, brassé), métalimnion (avec la thermocline), hypolimnion (froid, homogène)."),
    carte("Pourquoi l'eau chaude reste-t-elle en surface ?", "Elle est moins dense que l'eau froide."),
    carte("Qu'est-ce qui casse la stratification d'un bassin peu profond ?", "Le refroidissement nocturne (brassage convectif) et le vent."),
    carte("Signes d'un fond devenu anoxique ?", "Odeur d'œuf pourri (H₂S) et sédiments noirs (sulfures)."),
    qcm("strat", 0)] },

{ id: "durete", titre: "Dureté : tableau 8", src: GP("21-22"), r: "traitements", td: [22],
  fiche: `<p>Dureté = <b>TH total</b> : calcium et magnésium, exprimée en mg/L de CaCO₃.</p>
  <table><tr><th>mg/L CaCO₃</th><th>Eau</th></tr><tr><td>0 – 30</td><td>très douce</td></tr><tr><td>31 – 60</td><td>douce</td></tr><tr><td>61 – 120</td><td>moyennement douce</td></tr><tr><td>121 – 180</td><td>dure</td></tr><tr><td>&gt; 180</td><td>très dure</td></tr></table>
  <p><b>1 °F = 10 mg/L CaCO₃</b> ; 1 °F = 0,56 degré allemand ; <b>1 °dGH ≈ 17,8 mg/L CaCO₃</b>. GH (dureté) et KH (alcalinité) sont indépendants.</p>`,
  q: [carte("Les 5 classes de dureté (mg/L CaCO₃) ?", "0-30 très douce ; 31-60 douce ; 61-120 moyennement douce ; 121-180 dure ; > 180 très dure."),
    carte("1 °F vaut combien de mg/L CaCO₃ ?", "10 mg/L."),
    carte("1 °dGH vaut combien de mg/L CaCO₃ ?", "Environ 17,8 mg/L."),
    num(() => { const d = tire(2, 30, 1), m = d * 10, cl = m <= 30 ? "très douce" : m <= 60 ? "douce" : m <= 120 ? "moyennement douce" : m <= 180 ? "dure" : "très dure";
      return { q: `Un test donne ${d} °F. Dureté en mg/L CaCO₃ ?`, v: m, u: "mg/L CaCO₃", cor: `${d} × 10 = <b>${m} mg/L</b> : eau ${cl}.` }; }),
    num(() => { const d = tire(2, 20, 1), m = d * 17.8;
      return { q: `Un test aquariophile donne ${d} °dGH. Dureté en mg/L CaCO₃ ?`, v: m, u: "mg/L CaCO₃", cor: `${d} × 17,8 = <b>${f(m, 1)} mg/L</b>.` }; }),
    qcm("durete", 0), qcm("durete", 1)] },

{ id: "csat", titre: "Saturation en oxygène (Gameson et Robertson)", src: `${GP("23-25")} ; ${GD("32 et 90")}`, r: "oxygene", td: [33, 34],
  fiche: `<div class="formule">C<sub>sat</sub> (mg/L = g/m³) = (475 − 2,65 × S) / (T + 33,5)</div>
  <p>T en °C, S en ‰ (g/L). Plus chaud ou plus salé : moins d'O₂. Plus de pression : plus d'O₂ (Henry).</p>
  <p>Eau douce à 1 atm : <b>14,6 mg/L à 0 °C, 9,1 à 20 °C, 7,6 à 30 °C</b>. En pratique, on atteint au mieux <b>90 % de Csat</b>.</p>
  <div class="formule">τ<sub>sat</sub> = C / C<sub>sat</sub> × 100</div>
  <p><b>&lt; 80 %</b> : déficit marqué, stress ou hypoxie. <b>80 à 110 %</b> : normal. <b>&gt; 110 %</b> : sursaturation.</p>`,
  q: [carte("Formule de Gameson et Robertson ?", "Csat = (475 − 2,65 S) / (T + 33,5), en mg/L, T en °C, S en ‰."),
    carte("Csat de l'eau douce à 0, 20 et 30 °C ?", "14,6 ; 9,1 ; 7,6 mg/L."),
    carte("Bornes du taux de saturation ?", "< 80 % déficit ; 80-110 % normal ; > 110 % sursaturation."),
    carte("Quel pourcentage de Csat atteint-on au mieux à pression atmosphérique ?", "Environ 90 %."),
    num(() => { const T = tire(10, 30, 1), S = [0, 0, 10, 20, 35, 38][Math.floor(Math.random() * 6)], c = csat(T, S);
      return { q: `Csat à ${T} °C et ${S} ‰ ?`, v: c, u: "mg/L", cor: `(475 − 2,65 × ${S}) / (${T} + 33,5) = ${f(475 - 2.65 * S)} / ${f(T + 33.5, 1)} = <b>${f(c)} mg/L</b>.` }; }),
    num(() => { const T = tire(12, 28, 1), S = [0, 35][Math.floor(Math.random() * 2)], c = csat(T, S), C = tire(3, 11, 0.1), t = C / c * 100;
      return { q: `Eau à ${T} °C et ${S} ‰, on mesure ${f(C, 1)} mg/L d'O₂. Taux de saturation ?`, v: t, u: "%", cor: `Csat = ${f(c)} mg/L ; τ = ${f(C, 1)} / ${f(c)} × 100 = <b>${f(t, 0)} %</b> : ${t < 80 ? "déficit" : t <= 110 ? "normal" : "sursaturation"}.` }; }),
    qcm("csat", 0), qcm("csat", 1), qcm("csat", 2)] },

{ id: "o2", titre: "Seuils d'oxygène : 5 mg/L et 1 mg/L", src: `${GP("27")} ; ${GD("20")}`, r: "oxygene", td: [38],
  fiche: `<p>En aquaculture, surtout en eau chaude, l'O₂ dissous doit rester <b>au-dessus de 5 mg/L</b>.</p>
  <ul><li><b>≥ 5 mg/L résiduel</b> en sortie de bassin : zone de confort.</li>
  <li><b>&lt; 5 mg/L</b> : seuil critique, baisse d'appétit, croissance ralentie, stress.</li>
  <li><b>Vers 1 mg/L</b> (selon l'espèce) : niveau létal, mortalité rapide.</li></ul>
  <p>Exemples : certains tilapias acceptent 1 mg/L plusieurs jours ; l'ombrine tropicale grossit moins sous 4 mg/L et devient très stressée sous 3 mg/L. La stabilité compte autant que la moyenne : chaque passage sous le seuil affaiblit les poissons.</p>`,
  q: [carte("O₂ minimal à garder en sortie de bassin ?", "5 mg/L (zone de confort ≥ 5 mg/L)."),
    carte("Niveau d'O₂ létal ?", "Vers 1 mg/L selon l'espèce."),
    carte("Effets d'un passage sous 5 mg/L ?", "Baisse d'appétit, croissance ralentie, stress accru."),
    qcm("o2", 0), qcm("o2", 1)] },

{ id: "nitrif", titre: "Nitrification : équations bilan", src: GP("35-36 et 52-53"), r: "azote", td: [31, 32],
  fiche: `<p><b>Nitrosation</b> (Nitrosomonas) :</p><div class="formule">NH₄⁺ + 3/2 O₂ → NO₂⁻ + 2 H⁺ + H₂O</div>
  <p><b>Nitratation</b> (Nitrobacter, Nitrospira) :</p><div class="formule">NO₂⁻ + 1/2 O₂ → NO₃⁻</div>
  <p>Bactéries <b>aérobies</b> : environ <b>4 g d'O₂ par g de NH₄⁺</b>. La nitrification libère des H⁺ : le <b>pH et l'alcalinité baissent</b>. NH₃ toxique dès 0,05 mg/L.</p>
  <p>Sans O₂, la <b>dénitrification</b> (bactéries anaérobies) renvoie le nitrate vers N₂ :</p><div class="formule">5 CH₂O + 4 NO₃⁻ + 4 H⁺ → 5 CO₂ + 2 N₂ + 7 H₂O</div>`,
  q: [carte("Équation de la nitrosation ?", "NH₄⁺ + 3/2 O₂ → NO₂⁻ + 2 H⁺ + H₂O (Nitrosomonas)."),
    carte("Équation de la nitratation ?", "NO₂⁻ + 1/2 O₂ → NO₃⁻ (Nitrobacter, Nitrospira)."),
    carte("O₂ consommé par la nitrification ?", "Environ 4 g d'O₂ par g de NH₄⁺."),
    carte("Que deviennent le pH et l'alcalinité avec la nitrification ?", "Ils baissent (production de H⁺)."),
    carte("Équation de la dénitrification ?", "5 CH₂O + 4 NO₃⁻ + 4 H⁺ → 5 CO₂ + 2 N₂ + 7 H₂O (anoxie)."),
    num(() => { const n = tire(0.2, 3, 0.1);
      return { q: `Le biofiltre nitrifie ${f(n, 1)} mg/L de NH₄⁺. O₂ consommé (règle des 4 g/g) ?`, v: 4 * n, u: "mg/L", cor: `${f(n, 1)} × 4 = <b>${f(4 * n, 1)} mg/L</b> d'O₂.` }; }),
    qcm("nitrif", 0), qcm("nitrif", 1)] },

{ id: "eaux", titre: "Qualité des eaux entrantes : tableau 19", src: GP("48-49"), r: "oxygene", td: [],
  fiche: `<table><tr><th></th><th>Eau souterraine</th><th>Eau de surface</th></tr>
  <tr><td>Température</td><td>constante sur un site</td><td>varie (jour, saison)</td></tr>
  <tr><td>Turbidité</td><td>faible</td><td>moyenne à élevée (MES)</td></tr>
  <tr><td>Pression totale des gaz, N₂</td><td>élevées</td><td>faibles</td></tr>
  <tr><td>O₂ dissous</td><td><b>faible (&lt; 1 mg/L)</b></td><td>variable, ≈ 5 mg/L</td></tr>
  <tr><td>CO₂</td><td><b>élevé (0-50 mg/L)</b></td><td>variable, ≈ 5 mg/L</td></tr>
  <tr><td>H₂S, méthane</td><td>très rares</td><td>milieu anaérobie ou stratifié</td></tr>
  <tr><td>pH</td><td>faible, &lt; 7 (CO₂)</td><td>6,5-8,5, varie dans la journée</td></tr>
  <tr><td>Azote ammoniacal</td><td>faible (&lt; 1 mg/L)</td><td>peut être très élevé</td></tr>
  <tr><td>Dureté</td><td>moyenne à dure (50-250 mg/L)</td><td>douce à dure</td></tr>
  <tr><td>Fer, manganèse</td><td>très courants</td><td>rares</td></tr></table>
  <p>L'eau souterraine, plus constante et en théorie non polluée, convient mieux, mais il faut l'<b>aérer</b> : peu d'O₂, beaucoup de CO₂, et le fer s'oxyde à l'air.</p>`,
  q: [carte("O₂ et CO₂ d'une eau souterraine ?", "O₂ faible (< 1 mg/L), CO₂ élevé (0 à 50 mg/L)."),
    carte("pH d'une eau souterraine, et pourquoi ?", "Faible (< 7) à cause de la forte teneur en CO₂."),
    carte("Pourquoi une eau de forage se trouble-t-elle après aération ?", "Le fer et le manganèse dissous s'oxydent à l'air en formes insolubles."),
    carte("Avantages de l'eau souterraine ?", "Quantité et qualité constantes, en théorie non contaminée."),
    carte("Que faut-il corriger sur une eau souterraine ?", "Apporter de l'O₂ et chasser le CO₂ (brassage, aérateur, générateur d'O₂).")] },

{ id: "sar", titre: "Circuit fermé (SAR) : mode de fonctionnement", src: GP("51-54"), r: "azote", td: [32],
  fiche: `<p>Une petite part de l'eau est renouvelée (pour les nitrates, la salinité) ; le reste est régénéré. Trois étapes :</p>
  <ol><li><b>Eau neuve</b> saturée en O₂, filtrée, parfois traitée aux UV ou à l'ozone. Son débit maintient salinité, dureté et surtout <b>nitrates</b>.</li>
  <li><b>MES</b> retirées par décantation et filtration mécanique (elles colmatent, abîment les branchies, consomment de l'O₂). Plus de 60 % de la charge alimentaire part sous forme particulaire.</li>
  <li><b>Matières dissoutes</b> traitées par biofiltration : NH₃ (toxique dès 0,05 mg/L) → NO₂⁻ → NO₃⁻ ; 4 g d'O₂ par g de NH₄⁺ ; le pH et l'alcalinité baissent. Les nitrates s'éliminent par renouvellement ou dénitrification.</li></ol>
  <p>Types : <b>SAR 1</b> UV sur le circuit, lit fixe, pas de protection de l'eau neuve ; <b>SAR 2</b> double désinfection, décantation et filtre à tambour ; <b>SAR 3</b> double désinfection et biofiltre fluidisé. pH du SAR : 6,5-8,5 ; bactéries : 7-8.</p>`,
  q: [carte("Les trois étapes du traitement en SAR ?", "Eau neuve oxygénée et désinfectée ; élimination des MES (décantation, filtre) ; biofiltration des matières dissoutes."),
    carte("Que règle le débit d'eau neuve en SAR ?", "Salinité, dureté et surtout le taux de nitrates."),
    carte("Différence entre SAR 1, 2 et 3 ?", "1 : UV sur le circuit, lit fixe ; 2 : double désinfection, filtre à tambour ; 3 : double désinfection, biofiltre fluidisé."),
    carte("Gamme de pH en SAR et pour les bactéries ?", "6,5-8,5 pour le SAR ; 7-8 pour les bactéries du biofiltre."),
    carte("Part de la charge alimentaire évacuée en particules ?", "Plus de 60 %.")] },

{ id: "co2", titre: "Dioxyde de carbone", src: GD("10"), r: "oxygene", td: [24, 25],
  fiche: `<p>Acceptable <b>sous 15 mg/L</b> ; troubles graves <b>au-delà de 20-30 mg/L</b>.</p>
  <p>Effets : stress respiratoire (échanges branchiaux difficiles), acidose sanguine, moins d'O₂ aux tissus. Il fait baisser le pH de l'eau. Stress, baisse de performance, mortalité si l'accumulation dure.</p>`,
  q: [carte("Seuil de CO₂ acceptable ?", "Moins de 15 mg/L ; troubles graves au-delà de 20-30 mg/L."),
    carte("Effets physiologiques du CO₂ ?", "Stress respiratoire, acidose sanguine, oxygénation des tissus réduite."), qcm("co2", 0)] },

{ id: "henry", titre: "Dissolution des gaz et loi de Henry", src: GD("11-12"), r: "gaz", td: [33],
  fiche: `<p>Les gaz passent de l'air à l'eau par <b>diffusion</b>, selon le gradient de pression partielle : un gaz se dissout s'il est plus concentré dans l'air, il dégaze dans le cas inverse.</p>
  <p>La dissolution est limitée par la solubilité du gaz, la <b>température</b> (eau chaude : moins de gaz) et la <b>salinité</b> (eau salée : moins de gaz).</p>
  <div class="formule">P<sub>i</sub> = x<sub>i</sub> × k<sub>H</sub></div>
  <p>Le gaz dissous tend vers la <b>saturation</b> : 100 % équilibre ; &lt; 100 % l'eau capte du gaz ; &gt; 100 % sursaturation, risque d'<b>embolie gazeuse</b>. Le brassage et l'interface air/eau accélèrent les échanges.</p>`,
  q: [carte("Loi de Henry ?", "Pi = xi × kH : le gaz dissous est proportionnel à sa pression partielle au-dessus de l'eau."),
    carte("Trois facteurs qui limitent la dissolution d'un gaz ?", "Sa solubilité propre, la température, la salinité."),
    carte("Risque d'une sursaturation ?", "L'embolie gazeuse des poissons."),
    qcm("henry", 0), qcm("henry", 1)] },

{ id: "conso", titre: "Consommation d'O₂ et bilan", src: GD("18, 94, 97 et 103"), r: "oxygene", td: [38],
  fiche: `<p>Trois postes : <b>respiration</b> des poissons, <b>oxydation des déchets azotés</b>, <b>dégradation de la matière organique</b>. En intensif, le total dépasse de loin le seul métabolisme des poissons.</p>
  <div class="formule">Cons<sub>O₂</sub> = R<sub>a</sub> × A / 24</div>
  <p>A : ration (kg/j) ; R<sub>a</sub> (kg O₂/kg d'aliment) : <b>0,5-0,7</b> circuit ouvert ou SAR bien conçu ; <b>1</b> cas le plus fréquent ; <b>1,25</b> règle générale (étangs chauds).</p>
  <div class="formule">Bilan = Q × (C<sub>entrée</sub> − C<sub>sortie</sub>) − Cons<sub>O₂</sub></div>
  <p>Avec C<sub>sortie</sub> ≥ C<sub>critique</sub>. <b>&gt; 0</b> sécurisé ; <b>= 0</b> aucune sécurité ; <b>&lt; 0</b> aérer ou oxygéner. Besoin de dimensionnement = BO × k, avec <b>k = 1,1 à 1,2</b>.</p>`,
  q: [carte("Les trois postes de consommation d'O₂ d'un élevage ?", "Respiration des poissons, oxydation des déchets azotés, dégradation de la matière organique."),
    carte("Formule de ConsO₂ par la ration ?", "ConsO₂ = Ra × A / 24 (kg O₂/h, A en kg/j)."),
    carte("Valeurs de Ra ?", "0,5-0,7 (circuit ouvert, SAR bien conçu) ; 1 (cas le plus fréquent) ; 1,25 (règle générale)."),
    carte("Formule du bilan d'O₂ d'un bassin ?", "Bilan = Q × (Centrée − Csortie) − ConsO₂ ; négatif : il faut aérer."),
    carte("Coefficient de sécurité sur le besoin en O₂ ?", "k = 1,1 à 1,2 (BO × k)."),
    num(() => { const A = tire(10, 120, 2), Ra = [0.6, 1, 1.25][Math.floor(Math.random() * 3)], c = Ra * A / 24 * 1000;
      return { q: `Ration de ${A} kg/j, Ra = ${f(Ra)}. Consommation d'O₂ ?`, v: c, u: "g O₂/h", cor: `${f(Ra)} × ${A} / 24 = ${f(c / 1000, 3)} kg/h = <b>${f(c, 0)} g O₂/h</b>.` }; }),
    num(() => { const Q = tire(50, 300, 10), ce = tire(7, 9, 0.5), cs = 5, A = tire(10, 60, 2), cons = A / 24 * 1000, b = Q * (ce - cs) - cons;
      return { q: `Q = ${Q} m³/h, entrée ${f(ce, 1)} mg/L, sortie visée ${cs} mg/L, ration ${A} kg/j, Ra = 1. Bilan d'O₂ ?`, v: b, u: "g O₂/h",
        cor: `Apport = ${Q} × (${f(ce, 1)} − ${cs}) = ${f(Q * (ce - cs), 0)} g/h ; consommation = ${A} / 24 = ${f(cons, 0)} g/h ; bilan = <b>${f(b, 0)} g/h</b> : ${b > 0 ? "positif, sécurisé" : b < 0 ? "négatif, il faut aérer" : "nul, aucune sécurité"}.` }; }),
    qcm("conso", 0), qcm("conso", 1), qcm("conso", 2)] },

{ id: "hypoxie", titre: "Hypoxie : signes, réaction, prévention", src: GD("27-30"), r: "oxygene", td: [],
  fiche: `<p><b>Signes</b> : poissons qui pipent l'air en surface, refus de l'aliment, eau qui s'assombrit et sent mauvais, algues qui se développent moins. Aggravé par la météo lourde et les orages.</p>
  <p><b>Mortalité par hypoxie</b> : tous meurent en même temps (la nuit ou tôt le matin), <b>les gros avant les petits</b>, bouche ouverte et branchies écartées. Typique après une période chaude et orageuse, eau stagnante, végétation abondante.</p>
  <p><b>Réagir</b> : augmenter la circulation d'eau, démarrer les aérateurs, mesurer l'O₂, retirer vite les cadavres.</p>
  <p><b>Prévenir</b> : surveiller le débit et l'O₂ en entrée, adapter la charge, desserrer (transvaser), fractionner l'aliment, réduire le stress.</p>`,
  q: [carte("Comment reconnaître une mortalité par hypoxie ?", "Tous meurent ensemble, la nuit ou à l'aube, les gros avant les petits, bouche ouverte, branchies écartées."),
    carte("Premier geste face à une déplétion d'O₂ ?", "Augmenter la circulation d'eau et démarrer les aérateurs."),
    carte("Quatre moyens de prévenir le manque d'O₂ ?", "Surveiller débit et O₂ d'entrée, adapter la charge, desserrer les poissons, fractionner l'aliment (et réduire le stress)."),
    qcm("hypoxie", 0), qcm("hypoxie", 1)] },

{ id: "azote", titre: "Sursaturation en azote", src: GD("70-71"), r: "gaz", td: [],
  fiche: `<p><b>Origines</b> : eaux de résurgence, pompage profond, réchauffement, dispositifs sous pression.</p>
  <p><b>Prévenir</b> : aérer à pression atmosphérique, éviter les variations brutales de T et S, entretenir les pompes et les entrées d'air, diagnostic avant d'introduire les poissons, dégazer avant de réoxygéner.</p>
  <p><b>En urgence</b> : ne <b>jamais baisser brutalement le niveau</b> (le fond sert de refuge) ; ajouter peu à peu une eau plus froide ou moins salée ; aérer fort en surface (cascades, grilles) ; éviter les aérateurs immergés sauf à O₂ pur ; chercher la cause au <b>saturomètre</b>.</p>`,
  q: [carte("Origines d'une sursaturation en azote ?", "Résurgence, pompage profond, réchauffement, dispositifs sous pression."),
    carte("Pourquoi ne pas baisser le niveau d'eau en sursaturation ?", "Le fond sert de refuge : la pression y retient le gaz dissous."),
    carte("Quel appareil identifie la cause d'une sursaturation ?", "Le saturomètre."),
    qcm("azote", 0), qcm("azote", 1)] },

{ id: "kla", titre: "Coefficient de transfert KLa", src: GD("92"), r: "transfert", td: [],
  fiche: `<div class="formule">dC/dt = K<sub>L</sub>a × (C<sub>sat</sub> − C)</div>
  <p>K<sub>L</sub>a (h⁻¹) donne la <b>vitesse</b> d'oxygénation ; la loi de Henry donne la <b>quantité maximale</b>. k<sub>L</sub> : efficacité à travers le film liquide (brassage) ; a : surface d'échange (taille et nombre de bulles). Il augmente avec la finesse des bulles et la circulation.</p>
  <p>Aération grossière (pierre poreuse) <b>0,2-0,5 h⁻¹</b> ; diffuseurs céramiques fins <b>2-5 h⁻¹</b> ; micro et nanobulles <b>5-10 h⁻¹ et plus</b>.</p>`,
  q: [carte("Équation du transfert d'O₂ ?", "dC/dt = KLa × (Csat − C)."),
    carte("Différence entre KLa et constante de Henry ?", "KLa : vitesse du transfert ; Henry : quantité maximale dissoute."),
    carte("KLa d'une pierre poreuse, de diffuseurs fins, de microbulles ?", "0,2-0,5 ; 2-5 ; 5-10 h⁻¹ et plus.")] },

{ id: "aos", titre: "AOS, AOR, RO, ASB et bullage", src: GD("104-113"), r: "transfert", td: [35, 37, 39],
  fiche: `<p><b>AOS</b> : apport en conditions standard (eau claire, 20 °C, O₂ nul). <b>AOR</b> : apport réel, toujours plus faible.</p>
  <div class="formule">AOS = K<sub>L</sub>a × C<sub>sat</sub> × V × 10⁻³ = C<sub>1h</sub> × V × 10⁻³</div>
  <div class="formule">AOR = AOS × α × 1,024<sup>(T−20)</sup> × (C<sub>sat</sub> − C) / C<sub>sat,20</sub></div>
  <p>α : 0,6-1 (1 eau claire) ; eau douce 0,85-1, eau de mer 0,80-0,95. C<sub>sat,20</sub> = 475 / 53,5 = <b>8,88 mg/L</b>.</p>
  <div class="formule">RO (%) = 100 × AOS / (0,3 × Q<sub>air</sub>) ; AOS = Q<sub>air</sub> × 1,293 × 0,232 × RO</div>
  <div class="formule">ASB = AOS / P ; ASR = AOR / P (kg O₂/kWh)</div>
  <p>RO : grosses bulles 0,10-0,15 ; fines 0,20-0,35 ; microbulles 0,30-0,45 ; nanobulles 0,40-0,50. Bassin peu profond : C<sub>sat,h</sub> ≈ C<sub>sat</sub> ; diffuseurs espacés de ≤ 1 m, immergés à 0,3-0,8 m. Au-delà de 3 m, corriger C<sub>sat</sub> par la pression.</p>`,
  q: [carte("Différence entre AOS et AOR ?", "AOS : conditions standard (eau claire, 20 °C, O₂ nul) ; AOR : conditions réelles, plus faible."),
    carte("Formule de l'AOR ?", "AOR = AOS × α × 1,024^(T−20) × (Csat − C) / Csat,20."),
    carte("Csat,20 utilisé dans l'AOR ?", "8,88 mg/L (475 / 53,5)."),
    carte("Que mesure l'ASB ?", "L'efficacité énergétique standard : AOS / puissance consommée, en kg O₂/kWh."),
    carte("RO des fines bulles et des grosses bulles ?", "Fines 0,20-0,35 ; grosses 0,10-0,15."),
    num(() => { const T = tire(12, 26, 1), a = [0.85, 0.9, 1][Math.floor(Math.random() * 3)], aos = tire(0.3, 2, 0.05), C = tire(4, 6, 0.5), cs = csat(T), r = aos * a * 1.024 ** (T - 20) * (cs - C) / (475 / 53.5);
      return { q: `Bassin peu profond, eau douce à ${T} °C, α = ${f(a)}, AOS = ${f(aos)} kg O₂/h, cible ${f(C, 1)} mg/L. AOR ?`, v: r, u: "kg O₂/h",
        cor: `Csat = 475 / ${f(T + 33.5, 1)} = ${f(cs)} ; 1,024^(${T} − 20) = ${f(1.024 ** (T - 20), 3)} ; AOR = ${f(aos)} × ${f(a)} × ${f(1.024 ** (T - 20), 3)} × (${f(cs)} − ${f(C, 1)}) / 8,88 = <b>${f(r, 3)} kg O₂/h</b>.` }; }),
    num(() => { const P = tire(0.5, 4, 0.5), aos = tire(0.5, 6, 0.1), x = aos / P;
      return { q: `Un aérateur consomme ${f(P, 1)} kW et transfère ${f(aos, 1)} kg O₂/h (standard). ASB ?`, v: x, u: "kg O₂/kWh", cor: `${f(aos, 1)} / ${f(P, 1)} = <b>${f(x)} kg O₂/kWh</b>.` }; }),
    num(() => { const Q = tire(20, 200, 10), ro = [0.12, 0.25, 0.3, 0.4][Math.floor(Math.random() * 4)], a = Q * 1.293 * 0.232 * ro;
      return { q: `Diffuseurs à ${Q} Nm³/h d'air, RO = ${f(ro)}. AOS ?`, v: a, u: "kg O₂/h", cor: `${Q} × 1,293 × 0,232 × ${f(ro)} = <b>${f(a)} kg O₂/h</b>.` }; }),
    qcm("aos", 0), qcm("aos", 1), qcm("aos", 2)] },

{ id: "cascade", titre: "Aération par cascade", src: GD("118-120"), r: "transfert", td: [36],
  fiche: `<div class="formule">E = 1 − 1 / [1 + 0,69 h (1 − 0,11 h)(1 + 0,046 T)]</div>
  <p>h : hauteur de chute (m), T (°C). Valable sous <b>3 m</b> ; au-delà l'effet s'atténue.</p>
  <div class="formule">C<sub>out</sub> = E × (C<sub>sat</sub> − C<sub>in</sub>) + C<sub>in</sub> ; AOR = Q × E × (C<sub>sat</sub> − C<sub>in</sub>)</div>
  <div class="formule">P = Q × ρ g h / R (kW, Q en m³/s, ρ = 1 t/m³)</div>
  <p>À hauteur totale égale, <b>plusieurs petites chutes valent mieux qu'une grande</b> (60 cm : 7,20 mg/L ; 2 × 30 cm : 7,40 ; 4 × 15 cm : 7,52).</p>`,
  q: [carte("Rendement E d'une cascade ?", "E = 1 − 1 / [1 + 0,69 h (1 − 0,11 h)(1 + 0,046 T)]."),
    carte("Concentration en aval d'une cascade ?", "Cout = E × (Csat − Cin) + Cin."),
    carte("Une grande chute ou plusieurs petites ?", "Plusieurs petites, à hauteur totale égale."),
    num(() => { const h = tire(0.2, 2, 0.1), T = tire(10, 25, 1), E = 1 - 1 / (1 + 0.69 * h * (1 - 0.11 * h) * (1 + 0.046 * T));
      return { q: `Cascade de ${f(h, 1)} m, eau à ${T} °C. Rendement E ?`, v: E, u: "", cor: `1 − 1 / [1 + 0,69 × ${f(h, 1)} × (1 − 0,11 × ${f(h, 1)}) × (1 + 0,046 × ${T})] = <b>${f(E, 3)}</b>.` }; }),
    num(() => { const E = tire(0.15, 0.6, 0.01), T = tire(12, 24, 1), cs = csat(T), ci = tire(3, 6, 0.5), co = E * (cs - ci) + ci;
      return { q: `Eau douce à ${T} °C, E = ${f(E)}, Cin = ${f(ci, 1)} mg/L. Cout ?`, v: co, u: "mg/L", cor: `Csat = ${f(cs)} ; Cout = ${f(E)} × (${f(cs)} − ${f(ci, 1)}) + ${f(ci, 1)} = <b>${f(co)} mg/L</b>.` }; }),
    qcm("cascade", 0)] },

{ id: "pur", titre: "Oxygène pur sur une partie du débit", src: GD("122-123"), r: "transfert", td: [40],
  fiche: `<div class="formule">C<sub>mél</sub> = (Q<sub>t</sub> × C<sub>t,out</sub> + Q<sub>b</sub> × C<sub>b</sub>) / Q</div>
  <p>Q<sub>t</sub> : débit traité ; Q<sub>b</sub> = Q − Q<sub>t</sub> : débit non traité. Avec une injection connue : C<sub>t,out</sub> = C<sub>in</sub> + O₂ injecté (g/h) / Q<sub>t</sub>.</p>
  <div class="formule">Rendement = Q<sub>t</sub> × (C<sub>t,out</sub> − C<sub>t,in</sub>) / O₂ injecté</div>`,
  q: [carte("Concentration du mélange après un cône à O₂ pur ?", "Cmél = (Qt × Ct,out + Qb × Cb) / Q."),
    carte("Rendement d'une oxygénation à O₂ pur ?", "Qt × (Ct,out − Ct,in) / O₂ injecté."),
    num(() => { const Q = tire(100, 400, 20), Qt = tire(20, Q / 2, 10), ci = tire(3, 6, 0.5), co = tire(20, 35, 1), m = (Qt * co + (Q - Qt) * ci) / Q;
      return { q: `Q = ${Q} m³/h, dont ${Qt} m³/h passent dans un cône (sortie ${co} mg/L). Le reste est à ${f(ci, 1)} mg/L. Concentration du mélange ?`, v: m, u: "mg/L",
        cor: `(${Qt} × ${co} + ${Q - Qt} × ${f(ci, 1)}) / ${Q} = <b>${f(m)} mg/L</b>.` }; }),
    num(() => { const inj = tire(1, 4, 0.5), Qt = tire(40, 150, 10), dc = tire(5, 20, 1), r = Qt * dc / (inj * 1000) * 100;
      return { q: `Injection de ${f(inj, 1)} kg O₂/h, Qt = ${Qt} m³/h, gain de ${dc} mg/L sur le flux traité. Rendement ?`, v: r, u: "%", cor: `${Qt} × ${dc} = ${Qt * dc} g/h dissous ; / ${inj * 1000} = <b>${f(r, 1)} %</b>.` }; }),
    qcm("pur", 0)] },
];
N.forEach(n => n.q.forEach((q, i) => { q.id = `${n.id}.${i}`; }));
window.PARCOEUR = N;
})();
