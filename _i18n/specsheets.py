"""Build product spec-sheet PDFs (EN + ES) from the site's own content.  python3 _i18n/specsheets.py"""
import os, re, json, base64, sys
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
DICTS={c:json.load(open(os.path.join(R,'_i18n','lang',c+'.json'))) for c in ['es','pt','ru','ja','id','zh-hant']}
def t(x,lang):
    k=re.sub(r'\s+',' ',x).strip(); return DICTS[lang].get(k,k) if lang in DICTS else k
def b64(p):
    p=os.path.join(R,p.lstrip('/').split('?')[0]); ext='jpeg' if p.endswith('.jpg') else p.rsplit('.',1)[1]
    return f'data:image/{ext};base64,'+base64.b64encode(open(p,'rb').read()).decode()
plat=BeautifulSoup(open(os.path.join(R,'platforms/index.html')).read(),'html.parser')
def table_html(tbl,lang):
    rows=''
    for tr in tbl.find_all('tr'):
        cells=tr.find_all(['th','td'])
        tag='th' if tr.find_parent('thead') else 'td'
        rows+='<tr>'+''.join(f'<{tag}>{t(c.get_text(" ",strip=True),lang)}</{tag}>' for c in cells)+'</tr>'
    return f'<table>{rows}</table>'
EXTRA={k:[(f'{k}/index.html','.spec-table')] for k in ['dr800','dr450','dr400','drf400','dr240','du1350','du450']}
L={'en':{'key':'Key specifications','best':'Best for','detail':'Technical data','contact':'Contact','note':'Specifications are subject to change without notice. Actual performance varies with payload, altitude, temperature and weather.','sheet':'Product spec sheet'},
   'pt':{'key':'Especificações principais','best':'Ideal para','detail':'Dados técnicos','contact':'Contato','note':'As especificações podem mudar sem aviso prévio. O desempenho real varia conforme carga, altitude, temperatura e clima.','sheet':'Ficha técnica'},
   'ru':{'key':'Основные характеристики','best':'Применение','detail':'Технические данные','contact':'Контакты','note':'Характеристики могут быть изменены без уведомления. Фактические показатели зависят от нагрузки, высоты, температуры и погоды.','sheet':'Технический паспорт'},
   'ja':{'key':'主な仕様','best':'最適な用途','detail':'技術データ','contact':'お問い合わせ','note':'仕様は予告なく変更されることがあります。実際の性能は積載量、高度、気温、天候により異なります。','sheet':'製品仕様書'},
   'id':{'key':'Spesifikasi utama','best':'Ideal untuk','detail':'Data teknis','contact':'Kontak','note':'Spesifikasi dapat berubah tanpa pemberitahuan. Kinerja aktual bervariasi menurut muatan, ketinggian, suhu, dan cuaca.','sheet':'Lembar spesifikasi'},
   'zh-hant':{'key':'主要規格','best':'適用場景','detail':'技術數據','contact':'聯絡方式','note':'規格如有變更，恕不另行通知。實際性能依載重、海拔、溫度與天氣而異。','sheet':'產品規格書'},
   'es':{'key':'Especificaciones clave','best':'Ideal para','detail':'Datos técnicos','contact':'Contacto','note':'Las especificaciones pueden cambiar sin previo aviso. El rendimiento real varía según carga, altitud, temperatura y clima.','sheet':'Hoja de especificaciones'}}
CSS='''@page{size:Letter;margin:36px 0}@page:first{margin:0 0 36px 0}*{box-sizing:border-box}body{margin:0;font-family:"Inter","Noto Sans CJK JP","Noto Sans CJK TC","Helvetica Neue",Arial,sans-serif;color:#0d1b2e;-webkit-print-color-adjust:exact}
.top{background:linear-gradient(120deg,#07162a,#0d2a4d 60%,#123a68);color:#fff;padding:34px 44px 26px;position:relative}
.top img.logo{height:34px}.top .sheet{position:absolute;right:44px;top:42px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#7be8ff}
.top .eb{margin:26px 0 4px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#7be8ff}.top h1{margin:0;font-size:44px;letter-spacing:-.01em;font-family:"Space Grotesk","Inter",sans-serif}
.hero{height:250px;background-size:cover;background-position:center}
.body{padding:26px 44px 0}.cols{display:grid;grid-template-columns:1fr 1fr;gap:28px}
h2{font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#1d6fb8;margin:0 0 10px;font-family:"Space Grotesk","Inter",sans-serif}
ul{margin:0;padding:0;list-style:none}li{padding:7px 0 7px 18px;border-bottom:1px solid #e3ebf3;font-size:13.5px;position:relative}li:before{content:"";position:absolute;left:0;top:13px;width:8px;height:8px;border-radius:50%;background:linear-gradient(135deg,#7be8ff,#4d7cff)}
.best{font-size:13.5px;line-height:1.55;color:#33475e}.best b{color:#0d1b2e}
table{width:100%;border-collapse:collapse;font-size:11.5px;margin:0 0 14px}th{background:#0d2a4d;color:#fff;text-align:left;padding:6px 8px;font-weight:600}td{padding:5px 8px;border-bottom:1px solid #e3ebf3;vertical-align:top}tr:nth-child(even) td{background:#f5f8fb}tr{break-inside:avoid}table{break-inside:auto}h2{break-after:avoid}
.detail{margin-top:22px}.tgrid{display:grid;grid-template-columns:1fr 1fr;gap:16px}.tgrid table{font-size:10.5px}.foot{margin-top:22px;padding:14px 44px;border-top:1px solid #e3ebf3;font-size:10.5px;color:#5b6f86;display:flex;justify-content:space-between;gap:20px;background:#fff}
.foot b{color:#0d1b2e}'''
def build(pid,lang):
    a=plat.select_one(f'article#{pid}'); name=a.h2.get_text(strip=True); eb=a.select_one('.eyebrow').get_text(strip=True)
    img=(a.select_one('.gal img') or a.select_one('img'))['src']; specs=[li.get_text(' ',strip=True) for li in a.select('.spec-list li')]
    desc='' if specs else ' '.join(x.get_text(' ',strip=True) for x in a.select('.card-content > p') if not x.get('class'))
    best=a.find('strong',string=re.compile('Best for'))
    best_txt=best.parent.get_text(' ',strip=True).replace(best.get_text(strip=True),'').strip() if best else ''
    l=L[lang]
    tables=''
    for f,sel in EXTRA.get(pid,[]):
        s=BeautifulSoup(open(os.path.join(R,f)).read(),'html.parser')
        ts=[table_html(x,lang) for x in s.select(sel)]
        tables+=('<div class="tgrid">'+''.join(ts)+'</div>') if len(ts)==2 else ''.join(ts)
    html=f'''<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<div class="top"><img class="logo" src="{b64('/images/2026/dromni-logo-white.png')}"><div class="sheet">{l['sheet']}</div><p class="eb">{t(eb,lang)}</p><h1>{name}</h1></div>
<div class="hero" style="background-image:url('{b64(img)}')"></div>
<div class="body"><div class="cols"><div><h2>{l['key']}</h2>{'<ul>'+''.join(f'<li>{t(x,lang)}</li>' for x in specs)+'</ul>' if specs else '<p class="best">'+t(desc,lang)+'</p>'}</div>
<div>{f'<h2>{l["best"]}</h2><p class="best">{t(best_txt,lang)}</p>' if best_txt else ''}<h2 style="margin-top:18px">{l['contact']}</h2><p class="best"><b>Dromni Intelligence Technology</b><br>William Hou · (917) 933-5655<br>william@dromniai.com · dromniai.com</p></div></div>
{f'<div class="detail"><h2>{l["detail"]}</h2>{tables}</div>' if tables else ''}</div>
<div class="foot"><span>{l['note']}</span><span><b>dromniai.com</b></span></div></body></html>'''
    return html
out={'en':os.path.join(R,'downloads')}; out.update({c:os.path.join(R,c,'downloads') for c in DICTS})
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page()
    for lang,d in out.items():
        os.makedirs(d,exist_ok=True)
        for a in plat.select('article[id]'):
            pid=a['id']; pg.set_content(build(pid,lang)); pg.wait_for_timeout(200)
            pg.pdf(path=os.path.join(d,f'{pid}-spec-sheet.pdf'),format='Letter',print_background=True)
    b.close()
print('ok')
