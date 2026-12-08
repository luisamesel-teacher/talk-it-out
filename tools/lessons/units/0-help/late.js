/* Monta a ordem final das lições (LSNEW + LSORD): INPUT2, português, jogo da lição e cortes andam juntos. As frases dos jogos vão sozinhas para a lição do ponto (QL.rehome). */
(function(){Object.keys(LSNEW).forEach(function(id){var I=INPUT2[id],N=1;while(I["l"+(N+1)])N++;var W=LSNEW[id],O=LSORD[id];
  if(!O){O=[];for(var i=1;i<=N;i++)O.push(i);Object.keys(W).map(Number).sort(function(a,b){return a-b}).forEach(function(p){O.splice(p-1,0,0)})}
  var P=PTX_LS[id]||{},G=LESSON_GAME[id]||[],sv={},C=[typeof LSCUTS!=="undefined"&&LSCUTS,typeof LSBRK!=="undefined"&&LSBRK,typeof LSANC!=="undefined"&&LSANC].filter(Boolean);
  for(var n=2;n<=N;n++){sv[n]={i:I["l"+n],p:P["l"+n],c:C.map(function(o){return o[id+"#"+n]})};delete I["l"+n];delete P["l"+n];C.forEach(function(o){delete o[id+"#"+n]})}
  var G2=[];O.forEach(function(o,k){var n=k+1;G2[k]=o?G[o-1]:null;if(n===1)return;var s=o?sv[o]:{i:W[n]};if(!s.i)throw new Error("LSNEW "+id+" "+n);I["l"+n]=s.i;if(s.p)P["l"+n]=s.p;(s.c||[]).forEach(function(v,j){if(v)C[j][id+"#"+n]=v})});LESSON_GAME[id]=G2})})();
/* Guia de gramática: GRSET(módulo, título antigo, {campos novos}) muda um ponto (e o título, também nos slides); GRADD(módulo, posição, ponto, [uses,gx,hook,kw,hlt,tln]) cria um ponto novo; GRMOVE muda de lugar. GXWHY e CU (posição do ponto) andam junto. */
function GRIX(id,t){var g=GR[id];for(var i=0;i<g.pts.length;i++)if(g.pts[i].t===t)return i;throw new Error("GR "+id+" "+t)}
function GRSET(id,t,o){var i=GRIX(id,t);if(o.t&&o.t!==t)[GSL,typeof GSPTX!=="undefined"&&GSPTX].forEach(function(G){var d=G&&G[id];if(d&&d[t]){d[o.t]=d[t];delete d[t]}});Object.assign(GR[id].pts[i],o);return i}
function GRPAR(id,n,f){[USES,GX,HOOK,KW,HLT,TLN,typeof GXWHY!=="undefined"&&GXWHY].forEach(function(o,k){if(!o||(k===6&&!o[id]))return;if(!o[id])o[id]=[];while(o[id].length<n)o[id].push(k===6?null:undefined);f(o[id],k)})}
function GRADD(id,ix,pt,par){var g=GR[id],n=g.pts.length;g.pts.splice(ix,0,pt);GRPAR(id,n,function(a,k){var v=par&&k<6?par[k]:k===6?null:undefined;if(k===1&&!v)v={tips:[],tl:[]};a.splice(ix,0,v)});if(typeof CU!=="undefined"&&CU[id]&&CU[id][1]>=ix)CU[id][1]++}
function GRMOVE(id,t,ix){var i=GRIX(id,t),g=GR[id],n=g.pts.length,c=typeof CU!=="undefined"&&CU[id]?g.pts[CU[id][1]]:null;g.pts.splice(ix,0,g.pts.splice(i,1)[0]);GRPAR(id,n,function(a){a.splice(ix,0,a.splice(i,1)[0])});if(c)CU[id][1]=g.pts.indexOf(c)}
/* Versão de uma lição principal para um objetivo (08/12, Luisa: mesmo ponto, mesma ordem, contexto do interesse). V("travel","a2-1",2,{…}): BRIEF-VER.md. Entra em GOALV / GOALV_GS / GOALV_PT, como as versões de viagem do A1. */
var VERS=[];function V(g,id,n,o){VERS.push([g,id,n,o])}
function VEND(){var P=function(o,k){return o[k]||(o[k]={})},y=function(s){return String(s).replace(/\[([^\]]+)\]/g,'<b class="gsy">$1</b>').replace(/\{([^}]+)\}/g,'<b class="gsr">$1</b>')};
  var sn={};VERS=VERS.filter(function(v){var k=v.slice(0,3).join();return sn[k]?0:(sn[k]=1)});/* a primeira vale: o complemento (zv-…) vem antes do mapa */
  VERS.forEach(function(v){var g=v[0],id=v[1],n=v[2],o=Object.assign({},v[3]),ln="l"+n,t=QL.titles(id,n)[0],gs=o.gs,pt=o.pt,M=P(P(GOALV,g),id);delete o.gs;delete o.pt;
    if(Array.isArray(o.nuEx)){var E={};E[t]=o.nuEx;o.nuEx=E}
    if(n===1){if(o.exp)M.exp=o.exp.concat((EXP[id]||[]).filter(function(x){return o.exp.every(function(z){return z.split("|")[1]!==x.split("|")[1]})}));if(o.can){M.can=o.can[0];M.canPt={};M.canPt["I can "+o.can[0]+"."]=o.can[1];delete o.can}if(!o.text){o.text=null;o.textQs=[]}}
    if(n>1&&!o.nuX)o.nuX=undefined;if(o.nuX===undefined)delete o.nuX;
    M[ln]=o;if(gs){if(gs.fmt!==0){["story","tip"].forEach(function(k){if(gs[k])gs[k]=y(gs[k])});if(gs.ex)gs.ex=gs.ex.map(y);if(gs.bad)gs.bad=[gs.bad[0],y(gs.bad[1])]}delete gs.fmt;P(P(GOALV_GS,g),id)[t]=gs}
    if(pt)P(P(GOALV_PT,g),id)[ln]=pt});
  if(window.goalvRe)goalvRe();if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
/* Lição de um módulo por interesse que treina o MESMO ponto vira a versão da lição principal: VMAP("work","a2-5",1,"wk-train",1). O que a Lição 1 do extra não tem (prática, "Your turn") vem em o. */
function VMAP(g,id,n,x,k,o){var I=INPUT2[x],D=k>1?I["l"+k]:I,m=mod(x),t=QL.titles(x,k)[0],d=(GSL[x]||{})[t]||{},R={who:D.who,name:D.name,conv:D.conv,brk:D.brk,ans:D.ans,convQs:D.convQs,sit:k>1?D.sit:{t:m.sit.t,who:m.sit.who,en:m.sit.en,pt:m.sit.pt,pic:m.sit.pic}};
  if(n>1&&k>1)["prodStep","prodTitle","prodIntro","prodDone","prodUnit","prod","need","checks","prac","cans"].forEach(function(f){if(D[f])R[f]=D[f]});
  if(n===1){if(k===1&&D.text){R.text=D.text;R.textQs=D.textQs}R.exp=(EXP[x]||[]).slice(0,6)}
  R.gs={fmt:0,story:d.story,vis:d.vis||null,aria:d.aria,tl:d.tl||null,vrows:d.vrows||null,vnow:d.vnow||null,leg:d.leg,tip:d.tip,ex:d.ex,bad:d.bad,qs:d.qs};Object.keys(R.gs).forEach(function(f){if(R.gs[f]===undefined)delete R.gs[f]});
  var L=(PTX_LS[x]||{})["l"+k];if(L)R.pt=L;V(g,id,n,Object.assign(R,o||{}))}
