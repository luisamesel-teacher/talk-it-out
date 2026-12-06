#!/usr/bin/env python3
"""Talk It Out · renumerar módulos e lições (curso + Arcade).

  python3 tools/renumber.py module b2 4    -> abre a vaga b2-4 (b2-4, b2-5… andam +1)
  python3 tools/renumber.py lesson c1-5 4  -> abre a vaga da Lição 4 em c1-5 (L4, L5… andam +1)

Faz três coisas: (1) renomeia o código nos dois arquivos; (2) acrescenta um passo
em IDMIGS, que converte uma vez o progresso salvo dos alunos (aparelho, nuvem,
painel); (3) diz qual vaga ficou livre para o conteúdo novo.
Lição 1 é o objeto base do módulo: vaga na posição 1 não é automática.
"""
import re,sys,json,os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILES=[os.path.join(ROOT,"draft-k3x9q/index.html"),os.path.join(ROOT,"arcade/index.html")]
MARK="var IDMIGS="

def rx_for(keys):
    alt="|".join(re.escape(k) for k in sorted(keys,key=len,reverse=True))
    return re.compile(r'(?<![A-Za-z0-9])('+alt+r')(?![0-9])')

def add_step(s,step):
    i=s.index(MARK)+len(MARK); j=s.index(";",i)
    arr=json.loads(s[i:j]); arr.append(step)
    return s[:i]+json.dumps(arr,ensure_ascii=False,separators=(",",":"))+s[j:]

def module(lv,pos,s):
    ids=sorted({int(x) for x in re.findall(r'id:"'+lv+r'-(\d+)"',s)})
    step={f"{lv}-{n}":f"{lv}-{n+1}" for n in ids if n>=pos}
    s=rx_for(step).sub(lambda m:step[m.group(1)],s)
    return s,step,f"{lv}-{pos}"

def lesson(mid,pos,s):
    assert pos>=2,"Lição 1 é o objeto base: faça a vaga na posição 1 à mão."
    ns=sorted({int(n) for n in re.findall(re.escape(f'INPUT2["{mid}"].l')+r'(\d+)',s)})
    ns+= [int(n) for n in re.findall(re.escape(mid)+r'#(\d+)',s)]
    ns=sorted({n for n in ns if n>=pos},reverse=True)
    step={f"{mid}#{n}":f"{mid}#{n+1}" for n in ns}
    for n in ns:  # do mais alto para o mais baixo
        s=re.sub(re.escape(f'INPUT2["{mid}"].l{n}')+r'(?![0-9])',f'INPUT2["{mid}"].l{n+1}',s)
    if step: s=rx_for(step).sub(lambda m:step[m.group(1)],s)
    return s,step,f'INPUT2["{mid}"].l{pos}'

if __name__=="__main__":
    kind,a,b=sys.argv[1],sys.argv[2],int(sys.argv[3])
    for f in FILES:
        s=open(f,encoding="utf8").read()
        s,step,free=(module if kind=="module" else lesson)(a,b,s)
        if step: s=add_step(s,step)
        open(f,"w",encoding="utf8").write(s)
    print("mudou:",step or "nada (já era a última posição)"); print("vaga livre:",free)
