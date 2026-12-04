# usage: python3 _i18n/add_strings.py  (reads NEW dict below / or import add())
import json,os
D=os.path.dirname(os.path.abspath(__file__))
def add(new):
    p=os.path.join(D,'strings.json'); S=json.load(open(p)); out=''
    for k,v in new.items():
        if k not in S: S.append(k)
        out+=f'{S.index(k)}:{v!r},\n'
    json.dump(S,open(p,'w'),ensure_ascii=False,indent=0)
    f=os.path.join(D,'es4.py'); s=open(f).read().rstrip(); s=s[:-1].rstrip()+'\n'+out+'}\n'; open(f,'w').write(s)
