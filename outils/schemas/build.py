# Régénérer : pdftoppm -r 150 des pages dans hd/<pdf>-<page>.png, lignes PDF dans pdfj/ (lines.py), OCR Vision dans ocrj/ (swiftc ocr.swift),
# puis python build.py <dossier du site>. Les PPT sont d'abord convertis en PDF (soffice --convert-to pdf).
# Construit les schémas à compléter : image recadrée (webp) + zones des légendes (fractions de l'image).
import json,sys,os
from PIL import Image,ImageDraw
D=os.path.dirname(os.path.abspath(__file__)); OUT=sys.argv[1]
F={"poissons":"2026-09 Cours Bio Poissons CLN creufop 2026.pdf","crust":"2026-11 SFC crustaces 2026-2027 power ES.ppt",
   "crabe":"2026-11 SFC dissection crabe 2026.ppt","repro":"2026-09 Cours Repro Poissons - Crustacées H.ROSSELLE.pdf"}
MAT={"poissons":"poissons","crust":"crustaces","crabe":"crustaces","repro":"repro"}
def serrer(im,x0,y0,x1,y1):
    """Resserre la zone sur l'encre : pixels éloignés de la couleur dominante de la zone."""
    W,H=im.size; a=(int(x0*W),int(y0*H),int(x1*W)+1,int(y1*H)+1); z=im.crop(a)
    px=list(z.get_flattened_data()); fond=max(set(px),key=px.count)
    m=Image.new("L",z.size); m.putdata([255 if sum(abs(c-f) for c,f in zip(q,fond))>120 else 0 for q in px])
    b=m.getbbox()
    if not b: return x0,y0,x1,y1
    return (a[0]+b[0])/W,(a[1]+b[1])/H,(a[0]+b[2])/W,(a[1]+b[3])/H
C=json.load(open(f"{D}/config.json"))
res=[]
for s in C:
    n=f"{s['pdf']}-{s['p']}"; src=s.get("src","pdf")
    L=json.load(open(f"{D}/{'ocrj' if src=='ocr' else 'pdfj'}/{n}.json"))
    im=Image.open(f"{D}/hd/{n}.png").convert("RGB"); W,H=im.size
    labs=[]; boxes=[]
    for t,refs in s["L"]:
        bs=[]
        for r in (refs if isinstance(refs,list) else [refs]):
            if isinstance(r,int): bs.append(L[r][1:])
            elif r[0]=="box": bs.append(r[1:])
            else: # [i,a,b] : tranche de caractères a..b de la ligne i
                tt,x,y,w,h=L[r[0]]; k=len(tt); bs.append([x+w*r[1]/k,y,w*(r[2]-r[1])/k,h])
        bx0=min(b[0] for b in bs); by0=min(b[1] for b in bs); bx1=max(b[0]+b[2] for b in bs); by1=max(b[1]+b[3] for b in bs)
        if t is None: t=" ".join(L[r][0] for r in refs)
        bx0,by0,bx1,by1=serrer(im,bx0,by0,bx1,by1)
        p=0.004
        bx0,by0,bx1,by1=bx0-p,by0-p,bx1+p,by1+p
        boxes.append((t,bx0,by0,bx1,by1))
    x0,y0,x1,y1=s["crop"]  # le cadre s'agrandit pour contenir toutes les légendes
    x0=max(0,min([x0]+[b[1]-0.01 for b in boxes])); y0=max(0,min([y0]+[b[2]-0.01 for b in boxes]))
    x1=min(1,max([x1]+[b[3]+0.01 for b in boxes])); y1=min(1,max([y1]+[b[4]+0.01 for b in boxes])); cw,ch=x1-x0,y1-y0
    for t,bx0,by0,bx1,by1 in boxes:
        bx0,by0,bx1,by1=max(bx0,x0),max(by0,y0),min(bx1,x1),min(by1,y1)
        labs.append({"t":t,"x":round((bx0-x0)/cw,4),"y":round((by0-y0)/ch,4),"w":round((bx1-bx0)/cw,4),"h":round((by1-by0)/ch,4)})
    c=im.crop((int(x0*W),int(y0*H),int(x1*W),int(y1*H)))
    c.save(f"{OUT}/schemas/{s['id']}.webp",quality=82)
    res.append({"id":s["id"],"mat":MAT[s["pdf"]],"titre":s["titre"],"img":f"schemas/{s['id']}.webp","r":round(c.width/c.height,4),
                "src":F[s["pdf"]],"diapo":s["p"],"l":labs})
    # aperçu de contrôle
    v=c.copy(); dr=ImageDraw.Draw(v)
    for i,l in enumerate(labs):
        a=(l["x"]*c.width,l["y"]*c.height,(l["x"]+l["w"])*c.width,(l["y"]+l["h"])*c.height)
        dr.rectangle(a,fill=(245,165,36)); dr.text((a[0]+2,a[1]+1),f"{i} {l['t'][:22]}",fill="black")
    v.thumbnail((1000,1000)); v.save(f"{D}/out-{s['id']}.png")
open(f"{OUT}/schemas.js","w").write("// Schémas à compléter, tirés des diaporamas (voir src et diapo). Généré par build.py, ne pas éditer à la main.\nwindow.SCHEMAS = "+json.dumps(res,ensure_ascii=False)+";\n")
print(len(res),"schémas,",sum(len(r["l"]) for r in res),"légendes")
