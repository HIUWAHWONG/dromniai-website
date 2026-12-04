import json,re,os,sys
from bs4 import BeautifulSoup, Comment
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S=json.load(open(os.path.join(os.path.dirname(__file__),'strings.json')))
D={}
for f in ['es1','es2','es3','es4']:
    ns={}; exec(open(os.path.join(os.path.dirname(__file__),f+'.py')).read(),ns); D.update(ns[[k for k in ns if k.startswith('ES')][0]])
TR={S[i]:v for i,v in D.items()}
ES_ASSETS={'/images/2026/mfg-cutaway.webp':'/images/2026/mfg-cutaway-es.webp','/images/2026/mfg-cutaway.jpg':'/images/2026/mfg-cutaway-es.jpg'}
SKIP_PREFIX=('/images','/site.','/bundles','/g/','/api.php','/mail','/webmail','/webcard','/es/','/es')
def tr(t):
    k=re.sub(r'\s+',' ',t).strip()
    if k in TR:
        lead=t[:len(t)-len(t.lstrip())]; trail=t[len(t.rstrip()):]
        return lead+TR[k]+trail, True
    return t, False
pages=['index.html','about-the-company/index.html','platforms/index.html','drf400/index.html','du450/index.html','technology/index.html','markets/index.html','manufacturing/index.html','our-team/index.html','privacy/index.html','dr400/index.html','contact/index.html','news/index.html']
missing={}
for p in pages:
    src=open(os.path.join(ROOT,p)).read()
    s=BeautifulSoup(src,'html.parser')
    s.html['lang']='es'
    url='/'+p.replace('index.html','')
    if s.title: s.title.string=tr(s.title.string)[0]
    for m in s.find_all('meta'):
        if m.get('name')=='description' or m.get('property') in ('og:title','og:description'): m['content']=tr(m['content'])[0]
        if m.get('property')=='og:url': m['content']=m['content'].replace('dromniai.com/','dromniai.com/es/',1)
        if m.get('property')=='og:locale': m['content']='es_ES'
    for el in s.find_all(True):
        for a in ('alt','title','aria-label','placeholder','data-caption'):
            if el.get(a): el[a]=tr(el[a])[0]
        if el.name=='a' and el.get('href','').startswith('/') and not el['href'].startswith(SKIP_PREFIX):
            el['href']='/es'+el['href']
        if el.name=='link' and el.get('rel')==['canonical']:
            el['href']=el['href'].replace('dromniai.com/','dromniai.com/es/',1)
    for t in s.find_all(string=True):
        if isinstance(t,Comment) or t.parent.name in ('script','style','title'): continue
        if not t.strip(): continue
        new,ok=tr(str(t))
        if ok: t.replace_with(new)
        else:
            k=re.sub(r'\s+',' ',str(t)).strip()
            if re.search(r'[a-z]{3,}',k): missing.setdefault(p,[]).append(k)
    # hreflang alternates
    for l in s.find_all('link',rel='alternate'): l.decompose()
    for lang,href in (('en','https://dromniai.com'+url),('es','https://dromniai.com/es'+url),('x-default','https://dromniai.com'+url)):
        tag=s.new_tag('link',rel='alternate',hreflang=lang,href=href); s.head.append(tag)
    out=os.path.join(ROOT,'es',p); os.makedirs(os.path.dirname(out),exist_ok=True)
    html=str(s)
    for a,b in ES_ASSETS.items(): html=html.replace(a,b)
    for a in ['viewBox','linearGradient','radialGradient','stopColor','gradientUnits','patternUnits','markerWidth','markerHeight','refX','refY','stdDeviation','feGaussianBlur','feMerge','feMergeNode','preserveAspectRatio','clipPath','textLength','gradientTransform','patternTransform','markerUnits','foreignObject','feOffset','feBlend','feColorMatrix','feFlood','feComposite','startOffset','textPath']:
        html=re.sub(r'(?<=[<\s/])'+a.lower()+r'(?=[\s=>/])',a,html)
    open(out,'w').write(html)
    en=open(os.path.join(ROOT,p)).read()
    if 'hreflang="es"' not in en:
        alt=''.join(f'<link rel="alternate" hreflang="{l}" href="{h}">' for l,h in (('en','https://dromniai.com'+url),('es','https://dromniai.com/es'+url),('x-default','https://dromniai.com'+url)))
        en=en.replace('</head>','    '+alt+'\n</head>',1); open(os.path.join(ROOT,p),'w').write(en)
for p,v in missing.items(): print(p, v[:40])
