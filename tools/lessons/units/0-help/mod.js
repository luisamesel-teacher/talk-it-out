/* Módulo novo do caminho principal (08/12): addCore("b2-4",{…}) tem o mesmo formato do addTopic e entra depois do último módulo do nível com número menor (b2-4 depois do b2-3).
   Daí em diante ele é um módulo como os outros: M, ordem (ORD_ORDER), prévia do nível, teste do nível, certificado, mapa, Arcade. A mais que no addTopic: goals:"exam talk" (objetivos em que ele é recomendado) e tubes:["phrasal"] (jogos do Word tubes).
   lab:"…" só quando existe um banco do Robot lab para ele. XNEW: quem já passou do nível não volta por causa dele. */
function addCore(id,o){var lv=o.m.lv,n=+id.split("-")[1];o.m.id=id;addTopic(o);X.splice(X.indexOf(o.m),1);
  function put(L,ids,x){var k=-1;ids.forEach(function(z,i){var p=z.split("-");if(p[0]===id.split("-")[0]&&+p[1]<n)k=i});if(k<0)throw new Error("addCore "+id);L.splice(k+1,0,x)}
  put(M,M.map(function(m){return m.id}),o.m);put(ORD_ORDER,ORD_ORDER.slice(),id);
  GOALTAG[id]=o.goals||(lv==="C1"?"exam":"exam talk");if(BETA_OK.indexOf(id)<0)BETA_OK.push(id);XNEW[id]=1;if(o.lab&&LAB_FIT.indexOf(id)<0)LAB_FIT.push(id);if(!o.lab)delete LABMAP[id];
  if(o.tubes)TMOD[id]=o.tubes;artX(o.m,M.indexOf(o.m))}
