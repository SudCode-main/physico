# lignes PDF (pdftotext -bbox-layout) → JSON [[texte,x,y,w,h]] en fractions de page
import sys,json,subprocess,re,html
pdf,p,out=sys.argv[1],sys.argv[2],sys.argv[3]
x=subprocess.run(["pdftotext","-f",p,"-l",p,"-bbox-layout",pdf,"-"],capture_output=True,text=True).stdout
W,H=map(float,re.search(r'<page width="([\d.]+)" height="([\d.]+)"',x).groups())
L=[]
for ln in re.findall(r'<line (.*?)</line>',x,re.S):
    a=dict(re.findall(r'(\w+)="([\d.]+)"',ln.split('>')[0]))
    t=" ".join(html.unescape(w) for w in re.findall(r'<word[^>]*>(.*?)</word>',ln))
    x0,y0,x1,y1=(float(a[k]) for k in("xMin","yMin","xMax","yMax"))
    L.append([t,x0/W,y0/H,(x1-x0)/W,(y1-y0)/H])
json.dump(L,open(out,"w"),ensure_ascii=False)
for i,(t,x0,y0,w,h) in enumerate(L): print(f"{i}:{t}@{x0:.2f},{y0:.2f}",end=" | ")
print()
