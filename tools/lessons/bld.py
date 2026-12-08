#!/usr/bin/env python3
"""bld.py NAME unit1 [unit2…]  → /home/claude/talk-it-out/.nw/NAME/draft-k3x9q/index.html with the units inside (preview)
   bld.py --repo unit1…         → writes the units into the real files (always all the units: what is not in units/ leaves the page)"""
import sys,os,re,json,shutil,subprocess
S=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(os.path.dirname(S))
a=sys.argv[1:]; repo=a[0]=='--repo'; name=a[0]; units=a[1:] or sorted(os.listdir(S+'/units'))
if repo and set(units)!=set(os.listdir(S+'/units')): sys.exit('--repo writes ALL the units: leave the list empty')
rd=lambda p:open(p,encoding='utf8').read() if os.path.exists(p) else ''
slot={k:'' for k in ['core','mod','travel','late']}; bank={}; labs=[]; rel=[]; titles={}; err=0
for u in units:
    d=f'{S}/units/{u}/'
    for k in slot:
        x=rd(d+k+'.js').strip()
        if x: slot[k]+=('\n' if slot[k] else '')+x
    for fn in sorted(os.listdir(d)):
        if not re.match(r'bank.*\.tsv$',fn): continue
        for i,l in enumerate(rd(d+fn).split('\n'),1):
            if not l.strip(): continue
            f=l.split('\t'); k=f[0]
            if k=='R':  # R new-label module existing item (changes the label of a question that already exists)
                rel.append((f[1],f[2],f[3])); continue
            if k=='L':  # L label module item
                labs.append((f[1],f[2],f[3])); continue
            if k not in 'QZB' or len(f)<5: print(u,fn,'line',i,'bad format:',l[:90]); err=1; continue
            _,mid,n,lab=f[:4]; b=bank.setdefault(mid,{}).setdefault(n,{'q':[],'z':[],'b':[]})
            if k=='Q': b['q'].append(f[4]); labs.append((lab,mid,f[4]))
            if k=='Z': b['z'].append(f[4]); labs.append((lab,mid,f[4]))
            if k=='B':
                if len(f)<9: print(u,fn,'line',i,'B needs 9 columns:',l[:90]); err=1; continue
                b['b'].append('|'.join(f[4:9])); labs.append((lab,mid,f[4]))
    t=rd(d+'titles.json')
    if t: titles.update(json.loads(t))
bk=''
if bank:
    bk='/* A1, lições novas (07/12): frases dos jogos. A1NB[módulo][lição] = {q,z,b}, mesmo formato de LSNX / LZ1 / LB1 */\nvar A1NB={\n'+',\n'.join('%s:{%s}'%(json.dumps(m),',\n '.join('%s:%s'%(json.dumps(n),json.dumps(b,ensure_ascii=False,separators=(',',':'))) for n,b in sorted(v.items()))) for m,v in bank.items())+'};\n'+r'''Object.keys(A1NB).forEach(function(id){var m=mod(id);if(!m)return;Object.keys(A1NB[id]).forEach(function(n){var B=A1NB[id][n],T=LSNX[n]||(LSNX[n]={}),L=T[id]||(T[id]={q:[],z:[],b:[]}),A=B.b.map(function(x){var p=x.split("|");BD[p[0]]=p[1]+"|"+p[2]+"|"+p[3];if(p[4]&&typeof BDE!=="undefined")BDE[p[0]]=p[4];return p[0]});
  L.q=(L.q||[]).concat(B.q);L.z=(L.z||[]).concat(B.z);L.b=(L.b||[]).concat(A);ZAPX[id]=(ZAPX[id]||[]).concat(B.z);m.raceX=(m.raceX||[]).concat(A)})});'''
slot['bank']=bk
def put(t,k,x):
    a='/*@A1N:%s*/'%k; b='/*@A1N:%s-end*/'%k; i=t.index(a)+len(a); j=t.index(b); return t[:i]+'\n'+(x+'\n' if x else '')+t[j:]
def labels(dst):
    p=dst+'/points.json'; P=json.load(open(p,encoding='utf8')); P['titles'].update(titles); json.dump(P,open(p,'w',encoding='utf8'),ensure_ascii=False,indent=1) if titles else None
    f=dst+'/labels.tsv'; t=rd(f).rstrip('\n'); have=set('|'.join(l.split('\t')[2].split('|')[:2]) for l in t.split('\n')[1:] if l.count('\t')>=2)
    if rel:
        R2={'|'.join(q.split('|')[:2]):(l,m) for l,m,q in rel}; L=t.split('\n'); hit=set()
        for i,x in enumerate(L[1:],1):
            c=x.split('\t'); k='|'.join(c[2].split('|')[:2]) if len(c)>2 else ''
            if k in R2: c[0]=R2[k][0]; L[i]='\t'.join(c); hit.add(k)
        t='\n'.join(L); [print('R line not found in labels.tsv:',k) for k in R2 if k not in hit]
    add=[]
    for l,m,q in labs:
        k='|'.join(q.split('|')[:2])
        if k in have: continue
        have.add(k); add.append('%s\t%s\t%s'%(l,m,q))
    open(f,'w',encoding='utf8').write(t+'\n'+('\n'.join(add)+'\n' if add else ''))
    print(len(add),'new labels')
if repo:
    for d in ['draft-k3x9q','arcade']:
        p=f'{R}/{d}/index.html'; t=rd(p)
        for k,x in slot.items(): t=put(t,k,x)
        open(p,'w',encoding='utf8').write(t)
    labels(R+'/tools/labels'); subprocess.run(['node',R+'/tools/labels/build.js'],check=True)
else:
    o=f'{R}/.nw/{name}'; os.makedirs(o+'/draft-k3x9q',exist_ok=True); os.makedirs(o+'/arcade',exist_ok=True)
    for x in ['img','media']:
        if not os.path.exists(f'{o}/{x}'): os.symlink(f'{R}/{x}',f'{o}/{x}')
    shutil.rmtree(o+'/tools',ignore_errors=True); shutil.copytree(R+'/tools',o+'/tools')
    open(o+'/arcade/index.html','w').write('/*QL-DATA*//*QL-END*/')
    t=rd(R+'/draft-k3x9q/index.html')
    for k,x in slot.items(): t=put(t,k,x)
    open(o+'/draft-k3x9q/index.html','w',encoding='utf8').write(t)
    labels(o+'/tools/labels'); subprocess.run(['node',o+'/tools/labels/build.js'],check=True)
    # syntax of every inline script
    h=rd(o+'/draft-k3x9q/index.html'); n=0
    js=[m.group(1) for m in re.finditer(r'<script>(.*?)</script>',h,re.S)]
    for i,s in enumerate(js):
        q=f'{o}/_s.js'; open(q,'w',encoding='utf8').write(s); r=subprocess.run(['node','--check',q],capture_output=True,text=True)
        if r.returncode: n+=1; print('SYNTAX ERROR in script',i,r.stderr[:500])
    print('syntax ok' if not n else 'FIX THE SYNTAX'); print('preview:',o+'/draft-k3x9q/index.html')
sys.exit(err)
