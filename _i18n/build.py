"""Build every translated copy of the site.  python3 _i18n/build.py [lang ...]
Dictionaries: _i18n/lang/<code>.json  (English text -> translation). Languages: _i18n/langs.json"""
import json,re,os,sys
from bs4 import BeautifulSoup, Comment
H=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(H)
LANGS=json.load(open(os.path.join(H,'langs.json')))
PAGES=['index.html','about-the-company/index.html','platforms/index.html','drf400/index.html','du450/index.html','technology/index.html','markets/index.html','manufacturing/index.html','our-team/index.html','privacy/index.html','dr400/index.html','contact/index.html','news/index.html','dr800/index.html','dr450/index.html','dr240/index.html','du1350/index.html']
SKIP=('/images','/site.','/bundles','/g/','/api.php','/mail','/webmail','/webcard','/downloads/')
SVGCASE=['viewBox','linearGradient','radialGradient','gradientUnits','patternUnits','markerWidth','markerHeight','refX','refY','stdDeviation','feGaussianBlur','feMerge','feMergeNode','preserveAspectRatio','clipPath','textLength','gradientTransform','markerUnits','foreignObject','startOffset','textPath']
def norm(t): return re.sub(r'\s+',' ',t).strip()
def alternates(url):
    out=[('en','https://dromniai.com'+url)]+[(v['html'],f'https://dromniai.com/{k}{url}') for k,v in LANGS.items()]+[('x-default','https://dromniai.com'+url)]
    return ''.join(f'<link rel="alternate" hreflang="{l}" href="{h}">' for l,h in out)
def build(code):
    cfg=LANGS[code]; TR=json.load(open(os.path.join(H,'lang',code+'.json')))
    def tr(t):
        k=norm(t)
        if k in TR and TR[k]: return t[:len(t)-len(t.lstrip())]+TR[k]+t[len(t.rstrip()):],True
        return t,False
    missing={}
    for p in PAGES:
        url='/'+p.replace('index.html','')
        s=BeautifulSoup(open(os.path.join(ROOT,p)).read(),'html.parser')
        s.html['lang']=cfg['html']
        if s.title: s.title.string=tr(s.title.string)[0]
        for m in s.find_all('meta'):
            if m.get('name')=='description' or m.get('property') in ('og:title','og:description'): m['content']=tr(m['content'])[0]
            if m.get('property')=='og:url': m['content']=f'https://dromniai.com/{code}{url}'
            if m.get('property')=='og:locale': m['content']=cfg['og']
        for el in s.find_all(True):
            for a in ('alt','title','aria-label','placeholder','data-caption'):
                if el.get(a): el[a]=tr(el[a])[0]
            if el.name=='a' and el.get('href','').startswith('/') and not el['href'].startswith(SKIP):
                el['href']=f'/{code}'+el['href']
            if el.name=='a' and el.get('href','').startswith('/downloads/'):
                el['href']=f'/{code}'+el['href']
            if el.name=='link' and el.get('rel')==['canonical']: el['href']=f'https://dromniai.com/{code}{url}'
        for t in s.find_all(string=True):
            if isinstance(t,Comment) or t.parent.name in ('script','style','title'): continue
            if not t.strip(): continue
            new,ok=tr(str(t))
            if ok: t.replace_with(new)
            elif re.search(r'[a-z]{3,}',norm(str(t))): missing.setdefault(p,[]).append(norm(str(t)))
        for l in s.find_all('link',rel='alternate'): l.decompose()
        html=str(s)
        for a in SVGCASE: html=re.sub(r'(?<=[<\s/])'+a.lower()+r'(?=[\s=>/])',a,html)
        html=html.replace('</head>',alternates(url)+'\n</head>',1)
        html=html.replace('/images/2026/mfg-cutaway.webp',f'/images/2026/mfg-cutaway-{code}.webp')
        if code in ('ja','zh-hant'): html=re.sub(r'(</span>)\.(</h1>)',r'\1。\2',html)
        out=os.path.join(ROOT,code,p); os.makedirs(os.path.dirname(out),exist_ok=True); open(out,'w').write(html)
    # 404
    nf=open(os.path.join(ROOT,'404.html')).read()
    s=BeautifulSoup(nf,'html.parser'); s.html['lang']=cfg['html']
    for t in s.find_all(string=True):
        if t.parent.name in ('script','style'): continue
        if t.strip(): t.replace_with(tr(str(t))[0])
    for a in s.find_all('a',href=True):
        if a['href'].startswith('/') and not a['href'].startswith(SKIP): a['href']=f'/{code}'+a['href']
    open(os.path.join(ROOT,code,'404.html'),'w').write(str(s))
    return missing
def update_en():
    for p in PAGES:
        f=os.path.join(ROOT,p); s=open(f).read(); url='/'+p.replace('index.html','')
        s=re.sub(r'\s*(<link rel="alternate" hreflang="[^"]+" href="[^"]+">)+','',s)
        s=s.replace('</head>','    '+alternates(url)+'\n</head>',1); open(f,'w').write(s)
def sitemap():
    urls=['/'+p.replace('index.html','') for p in PAGES if p!='privacy/index.html']+['/privacy/']
    xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    for u in urls:
        alts=''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{h}"/>' for l,h in [('en','https://dromniai.com'+u)]+[(v['html'],f'https://dromniai.com/{k}{u}') for k,v in LANGS.items()])
        for loc in ['https://dromniai.com'+u]+[f'https://dromniai.com/{k}{u}' for k in LANGS]:
            xml+=f'  <url><loc>{loc}</loc>{alts}</url>\n'
    open(os.path.join(ROOT,'sitemap.xml'),'w').write(xml+'</urlset>\n')
if __name__=='__main__':
    codes=sys.argv[1:] or [k for k in LANGS if os.path.exists(os.path.join(H,'lang',k+'.json'))]
    update_en()
    for c in codes:
        m=build(c); n=sum(len(v) for v in m.values()); print(c,'untranslated:',n)
        if n and '-v' in sys.argv: print(m)
    sitemap()
