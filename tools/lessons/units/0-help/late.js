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
