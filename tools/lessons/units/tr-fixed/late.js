/* B2 · Can you get it fixed?: slide decks, why-cards and lesson games */
(function(){
 var id="tr-fixed",P="Price and time: How much is it to have the screen replaced?",S="Special requests: I was wondering if we could…, so that…",
  y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  rows=function(al,L){return '<div class="gsvis" role="img" aria-label="'+al+'" style="grid-template-columns:auto minmax(0,1fr)">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><span>'+x[1]+'</span>'}).join("")+'</div>'},
  G=GSL[id]={};
 G[P]={
  story:'Your phone '+r("fell")+' on Table Mountain. How much is it to '+y("have the screen replaced")+'? Thandi '+r("says")+' two thousand rand. You '+r("fly")+' tomorrow, so you '+r("ask")+' if you can '+y("have it done")+' before ten. Then she '+r("cleans")+' it. Only the protector '+r("is")+' cracked!',
  leg:leg("Pink = the other verbs in the story","Yellow = someone else does the job"),
  vis:rows("Price: how much is it to have it replaced? Time: how long does it take to have it replaced?",[["💰 price","How much is it to "+y("have it replaced")+"?"],["⏱️ time","How long does it take to "+y("have it replaced")+"?"]]),
  rule:"Ask How much is it to…? or How long does it take to…? Then add have + object + participle.",
  uses:[{n:"The price",v:{s:[["How much is it to","k"],["have","v"],["it","n"],["replaced?","v"]]},u:"To be more careful, ask How much would it cost to…?",e:"**How much is it to** [have] the screen [replaced]?"},
   {n:"The time",v:{two:[["how long","How long does it take to…?",0],["deadline","Could I have it done **before ten**?",1]]},u:"Ask how long it takes, or say when you need it.",e:"Could I [have] it [done] **before ten** tomorrow?"},
   {alt:1,n:"Can it be repaired?",v:{two:[["is it possible?","Can **it be repaired**?",0],["the service","Can I **have it repaired**?",1]]},u:"The first question is about the phone. The second is about you.",e:"**Can it** [be repaired]? Then I’ll [have] it [repaired]."}],
  pt:"Quanto custa para trocar a tela? = How much is it to have the screen replaced? · Tem conserto? = Can it be repaired?",
  bad:["How much costs to change the screen?","How much "+y("does it cost")+" to "+y("have the screen changed")+"?"],
  tip:'Portuguese says “quanto custa para trocar a tela?”. In English, show that it’s a service: to '+y("have the screen replaced")+'. The thing stays in the middle.',
  qs:[["How much is it to have a wheel ___?",["changed","change","changing"]],["How long ___ to get a suitcase repaired?",["does it take","it takes","takes"]],["In the story, why is the time so important?",["You're leaving the next day.","The shop closes at ten.","The other shop is far away."]]],
  ptx:{rule:"Pergunte How much is it to…? ou How long does it take to…? Depois acrescente have + objeto + particípio.",n:["O preço","O tempo","Tem conserto?"],u:["Para soar mais cuidadoso, pergunte How much would it cost to…?","Pergunte quanto tempo leva ou diga para quando você precisa.","A primeira pergunta é sobre o celular. A segunda é sobre você."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = outra pessoa faz o serviço"),
   tip:'Em português dizemos “quanto custa para trocar a tela?”. Em inglês, mostre que é um serviço: to '+y("have the screen replaced")+'. O objeto fica no meio.'}};
 G[S]={
  story:'You '+r("phone")+' a hotel by a lake. “'+y("I was wondering if")+' we could have a view.” The manager '+r("can’t promise")+'. Then you '+r("explain")+' why. You '+r("want")+' to propose! “'+y("Would it be possible to")+' leave the ring in your safe, '+y("so that")+' my partner doesn’t find it?”',
  leg:leg("Pink = the other verbs in the story","Yellow = the soft opening and the reason"),
  vis:rows("First a soft opening: Would it be possible to leave the ring here? Then the reason: so that my partner doesn't find it.",[["🙂 soft opening",y("Would it be possible to")+" leave it here?"],["💡 the reason",y("so that")+" my partner doesn’t find it"]]),
  rule:"For a special request, use a soft opening. Then give your reason with so that or in order to.",
  uses:[{n:"The soft opening",v:{s:[["I was wondering if","k"],["we","n"],["could have","v"]]},u:"After if and whether, the subject comes before the verb.",e:"**I was wondering if** we [could have] a room with a view."},
   {n:"The reason",v:{two:[["+ subject","**so that** we can rest",1],["+ verb","**in order to** rest",0]]},u:"People help more when they know why.",e:"We’d need it at six, **in order to** [catch] the sunrise."},
   {n:"Please don’t!",v:{s:[["Would you mind","k"],["not","n"],["mentioning it?","v"]],note:"“Not at all” = I won’t mention it."},u:"Put not before the verb with -ing.",e:"**Would you mind not** [mentioning] this call?"}],
  pt:"Eu queria saber se a gente poderia… = I was wondering if we could… · para que… = so that…",
  bad:["Would you mind to keep it for we can go out?","Would you mind "+y("keeping")+" it "+y("so that")+" we can go out?"],
  tip:'“Para a gente sair” has a subject, a gente. In English, use '+y("so that")+' we can go out. With no subject, use '+y("in order to")+' go out, or just to go out.',
  qs:[["I was wondering if you ___ us a late lunch.",["could make","could to make","making"]],["Could we have the key now, ___ we can drop off our bags?",["so that","in order to","for"]],["In the story, why do you want to use the safe?",["To keep a secret.","To save money.","To help the manager."]]],
  ptx:{rule:"Para um pedido especial, use uma abertura suave. Depois diga o motivo com so that ou in order to.",n:["A abertura suave","O motivo","Por favor, não!"],u:["Depois de if e whether, o sujeito vem antes do verbo.","As pessoas ajudam mais quando sabem por quê.","Coloque not antes do verbo com -ing."],note:[null,null,"“Not at all” = não vou comentar."],
   leg:leg("Rosa = os outros verbos da história","Amarelo = a abertura suave e o motivo"),
   tip:'“Para a gente sair” tem sujeito, a gente. Em inglês, use '+y("so that")+' we can go out. Sem sujeito, use '+y("in order to")+' go out, ou só to go out.'}};
 if(typeof GXWHY!=="undefined")GXWHY[id]=[
  {x:["How much costs to change the screen?","How much is to have it fixed?"],pt:["[Quanto custa para trocar] a tela?","[Quanto tempo leva] para consertar?"],en:["[How much is it to have] the screen [replaced]?","[How long does it take to have] it [repaired]?"],tip:"Use it in the question, and then have + object + participle."},
  {x:["Would you mind to keep it?","for we can go out"],pt:["Você [se importaria de guardar]?","[para que] a gente possa sair"],en:["Would you [mind keeping] it?","[so that] we can go out"],tip:"After mind, use -ing. Before a subject, use so that."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo perguntar quanto custa um conserto, quanto tempo leva e se fica pronto a tempo.";
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["penalty","race"];
})();
