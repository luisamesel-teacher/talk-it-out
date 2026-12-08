// node path.js [NAME] [shots]   order of the modules in every goal and level; NAME = preview of bld.py, without it the real files. Course and Arcade, phone and notebook.
// Checks: every core module once · every extra in the place of XPOS · a student who finishes lesson after lesson from A1 to C1 always has the next one, in order, open, with no page errors · old progress never goes back.
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');const A=process.argv.slice(2),shots=A.includes('shots'),name=A.filter(x=>x!=='shots')[0],R=path.join(__dirname,'..','..'),B=name?path.join(R,'.nw',name):R;
const G=[['travel'],['live'],['work'],['cam'],['cam','lab'],['conf'],['zero'],['work','exam']];
(async()=>{const b=await chromium.launch(),W=[];for(const d of ['draft-k3x9q','arcade'])for(const [vn,v] of [['phone',[390,844]],['notebook',[1366,650]]]){
 const p=await b.newPage({viewport:{width:v[0],height:v[1]}}),er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|Failed to load/.test(m.text()))er.push(m.text().slice(0,200))});
 await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+path.join(B,d,'index.html'),{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);await p.evaluate(()=>{/* pretend to be signed in; nothing leaves the page */SBU={id:'test',email:'test@example.com'};sbPulledUid='test';S.birthYear=1990;S.policyOk=1;S.policyV='9999';S.name='Ana';S.gap={};S.remind={};S.wkSeen=1});const seen=[];let print=d!=='arcade'&&vn==='phone';
 if(print){const r=await p.evaluate(()=>{const W=[],fut=[],all=new Set();Object.keys(XPOS).forEach(lv=>Object.keys(XPOS[lv]).forEach(g=>xList(lv,g).forEach(([id])=>all.add(id))));
   X.forEach(m=>{if(!lmFun(m)&&!all.has(m.id)&&GOALTAG[m.id]!=='fun')W.push(m.id+' is not in XPOS')});
   const miss=[...all].filter(id=>!X.some(m=>m.id===id));
   X.forEach(m=>{const c=xCore(m.id);if(c==null)return;for(let n=1;n<=lsCount(m.id);n++)Object.keys(QL.own(m.id,n)).forEach(l=>{const f=QL.from(l);if(f&&!QLD.u.includes(l)&&f.p>c*10+9)fut.push(m.id+'#'+n+' teaches "'+l+'", the core path only in '+f.id+'#'+f.n)})});return {W,miss,fut}});
  W.push(...r.W);console.log('in XPOS, not written yet ('+r.miss.length+'): '+r.miss.join(' '));console.log('extras that teach a point before the core path ('+r.fut.length+'):'+r.fut.map(x=>'\n   '+x).join(''))}
 for(const [g,c1] of G){const r=await p.evaluate(async ([g,c1,seen,phone])=>{const W=[],tag=g+(c1?'/'+c1:''),say=x=>W.push(tag+': '+x),wait=t=>new Promise(r=>setTimeout(r,t));
   const base=()=>{S.name='Ana';S.ob={goal:g,start:'A1',mins:15,days:3,wk:1,d:1};if(c1)S.ob.c1=c1;S.d1={day:'x',done:'x',mini:'x',gm:1};S.tourDone=1;S.lsn={};S.cp={};S.skip={};S.wu={};S.dm=null;S.dp=null;M.concat(X).forEach(m=>S.wu[m.id]=1)};base();LS=null;
   const P=obPath(),ids=P.map(m=>m.id),lab=obLab(),core=M.filter(m=>!(lab&&m.id==='c1-6')).map(m=>m.id);
   if(ids.length!==new Set(ids).size)say('a module appears twice');if(ids.filter(i=>core.includes(i)).join()!==core.join())say('core modules missing or out of order');
   OBLV.forEach(lv=>{const k=lv==='C1'?(lab?'lab':'exam'):obGoal()[5],c=core.filter(i=>mod(i).lv===lv);const want=xList(lv,k).filter(([id])=>X.some(m=>m.id===id));want.forEach(([id,n])=>{const a=c[Math.min(n,c.length)-1],i=ids.indexOf(id);if(i<0)return say(id+' is not in the path');let j=i-1;while(j>=0&&!core.includes(ids[j]))j--;if(ids[j]!==a)say(id+' comes after '+ids[j]+', should be after '+a)});
     const ex=P.filter(m=>m.lv===lv&&!core.includes(m.id)).map(m=>m.id);if(ex.length!==want.length)say(lv+' has extras that are not in XPOS: '+ex)});
   if(window.ONLY_GAMES){/* Arcade: no path, every module has games and is in the filters */P.forEach(m=>{const L=gameList(m);if(!L.length)say(m.id+' has no games');else if(!L.some(k=>arcadeMods(k).includes(m)))say(m.id+' is not in the filters')});go('arcade');await wait(60);return {W,ids:[]}}
   /* lesson after lesson */
   for(let k=0;k<P.length;k++){const m=P[k];let cm=obNext();if(cm!==m){say('after '+(ids[k-1]||'the start')+' comes '+(cm&&cm.id)+', should be '+m.id);break}
    if(lmBlocked(m)||lmSt(m,cm,lmCurLv())!=='current')say(m.id+' is the next one but it is locked');const nx=P[k+1];if(nx&&!lmBlocked(nx))say(nx.id+' is open before '+m.id+' is done');
    LS=null;const pg=k%3?(S.lmView=k%3===1?'list':'map','map'):'home';go(pg);await wait(25);if(document.querySelector('#app').innerText.indexOf(m.t)<0)say((pg==='map'?S.lmView:'Home')+' does not show '+m.id);
    const N=lsCount(m.id);if(!N)say(m.id+' has no lesson');for(let n=1;n<=N;n++){if(lsNextN(m.id)!==n){say(m.id+' next lesson is '+lsNextN(m.id)+', should be '+n);break}
     if(!seen.includes(m.id)){LS=null;lessonN(m,n);await wait(15);if(!LS||!LS.steps.length)say(m.id+'#'+n+' does not open');LS=null}
     S.lsn[n===1?m.id:m.id+'#'+n]={fin:1,finDay:1,i:1};if(n<N&&obNext()!==m)say(m.id+' is left before its last lesson')}
    S.cp[m.id]=1}
   if(obNext())say('after the end comes '+obNext().id);OBLV.forEach(lv=>{if(!lmMods(lv).every(obDone)||!obLvOk(lmMods(lv)))say(lv+' does not finish');if(!worldDone(lv))say(lv+' has no certificate')});
   /* old progress: only core modules done up to each point, the current one started → the student stays there; the extras left behind are open */
   const C=core.map(mod);C.forEach((m,k)=>{base();C.slice(0,k).forEach(z=>S.cp[z.id]=1);S.lsn[m.id]={fin:1,i:3};const n=obNext();if(n!==m)say('old student in '+m.id+' goes to '+(n&&n.id));P.slice(0,P.indexOf(m)).forEach(z=>{if(!obDone(z)&&lmBlocked(z))say('old student in '+m.id+': '+z.id+' behind is locked')})});
   /* old student who was past a module created later */
   if(core.includes('b2-4')){base();core.slice(0,core.indexOf('c1-2')).forEach(i=>{if(!XNEW[i])S.cp[i]=1});S.lsn['c1-2']={i:2};if(obNext().id!=='c1-2')say('old C1 student goes to '+obNext().id)}
   base();return {W,ids:[...new Set(ids)],t:tag.padEnd(10)+OBLV.map(l=>'\n   '+l+'  '+P.filter(m=>m.lv===l).map(m=>m.id).join(' ')).join('')}},[g,c1||'',seen,vn==='phone']);
  seen.push(...r.ids.filter(i=>!seen.includes(i)));r.W.forEach(x=>W.push(d+' '+vn+' '+x));if(print)console.log(r.t)
 }
 if(er.length)W.push(d+' '+vn+' page errors: '+[...new Set(er)].slice(0,5).join(' | '));
 if(shots&&d!=='arcade'){const o=path.join(R,'.nw','path-shots');fs.mkdirSync(o,{recursive:true});const sh=async n=>{await p.waitForTimeout(700);await p.screenshot({path:`${o}/${n}-${vn}.png`})};
  for(const [g,st,k] of [['travel','A2',9],['work','B2',3],['conf','C1',3]]){for(const w of ['map','list']){await p.evaluate(([g,st,k,w])=>{S.name='Ana';S.ob={goal:g,start:st,mins:15,days:3,wk:1,d:1};S.lsn={};S.cp={};S.dm=null;S.dp=null;S.lmView=w;S.lmMap=1;obPath().filter(m=>m.lv===st).slice(0,k).forEach(m=>S.cp[m.id]=1);LS=null;go('home');},[g,st,k,w]);await p.waitForTimeout(300);await p.evaluate(()=>go('map'));await sh(g+st+'-'+w)}}
  await p.evaluate(()=>go('goals'));await sh('goals');await p.evaluate(()=>{S.obTmp={goal:'cam'};obAskC1(function(){},function(){})});await sh('question')}
 await p.close()}
console.log(W.length+' problems');[...new Set(W)].slice(0,60).forEach(x=>console.log(' - '+x));await b.close();process.exit(W.length?1:0)})();
