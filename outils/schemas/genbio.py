# Génère parcoeur-bio.js : notions de biologie à savoir par cœur.
# Sources : chapitres bio du quiz Plongée (data.js : résumé, définitions, cartes, QCM, exercices) + notes de cours d'élèves (WhatsApp, déc. 2026).
import json,re,sys,html
B=json.load(open(sys.argv[1])); OUT=sys.argv[2]
def tex(s):
    def m(x):
        t=x.group(1)
        for _ in range(3): t=re.sub(r"\\d?frac\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}",r"(\1) / (\2)",t)
        t=t.replace("{,}",",").replace("\\times","×").replace("\\approx","≈").replace("\\Delta","Δ").replace("\\sum_i","Σ").replace("\\,"," ").replace("\\ "," ")
        t=re.sub(r"_\{([^}]*)\}",r"<sub>\1</sub>",t); t=re.sub(r"_(\w)",r"<sub>\1</sub>",t)
        return t.replace("{","").replace("}","")
    s=re.sub(r"\$\$(.+?)\$\$",m,s); s=re.sub(r"\$(.+?)\$",m,s)
    s=re.sub(r"\*\*(.+?)\*\*",r"<b>\1</b>",s); s=re.sub(r"\*(.+?)\*",r"<i>\1</i>",s)
    return re.sub(r"\bsimple\b","à un seul circuit",s)
SCH={"bio-poissons":"poissons","bio-crustacés":"crustaces","repro-et-chronomorpho":"repro"}
SRC={"bio-poissons":"Cours Bio Poissons (CLN)","bio-crustacés":"Cours Crustacés (E. Sniecinski)","repro-et-chronomorpho":"Cours Reproduction et développement (H. Rosselle)"}
N=[]
for c in B["chapitres"]:
    q=[{"t":"carte","q":tex(a),"r":tex(b)} for a,b in c["cartes"]]
    q+=[{"t":"qcm","de":"Quiz Plongée","q":tex(x["q"]),"opts":[tex(o) for o in x["opts"]],"bon":x["good"],"expl":tex(x["expl"])} for x in c["questions"]]
    q+=[{"t":"carte","de":"Exercice Plongée","q":tex(e["q"]),"r":"<br>".join(tex(s) for s in e["etapes"])} for e in c["exos"]]
    fiche="<ul>"+"".join(f"<li>{tex(r)}</li>" for r in c["resume"])+"</ul><div class=\"tableau fiche\"><table><tr><th>Terme</th><th>Définition</th></tr>"+"".join(f"<tr><td>{tex(a)}</td><td>{tex(b)}</td></tr>" for a,b in c["defs"])+"</table></div>"
    fiche+="<ul>"+"".join(f"<li><b>{tex(k['g'])}</b> : {tex(k['t'])}</li>" for k in c["cles"])+"</ul>"
    N.append({"id":c["id"].replace("é","e"),"titre":c["nom"],"src":SRC[c["id"]]+", via le quiz Plongée","mat":SCH[c["id"]],"fiche":fiche,"q":q})
N+=json.load(open("notes-bio.json"))
for n in N:
    for i,q in enumerate(n["q"]): q["id"]=f"{n['id']}.{i}"
open(OUT,"w").write("// « Par cœur » biologie (poissons, crustacés, reproduction). Généré par outils/schemas/genbio.py, ne pas éditer à la main.\nwindow.PARCOEUR_BIO = "+json.dumps(N,ensure_ascii=False)+";\n")
print(len(N),"notions",sum(len(n["q"]) for n in N),"questions")
