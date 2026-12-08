/* B2 · The handover: slide decks, why-cards, games (Grammar genius: future) */
(function(){
 var id="wk-hand",y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  rows=function(al,L){return '<div class="gsvis" role="img" aria-label="'+al+'" style="grid-template-columns:auto minmax(0,1fr)">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><span>'+x[1]+'</span>'}).join("")+'</div>'},
  G=GSL[id]={};
 G["The handover: who will be doing what"]={
  story:'Your holiday '+r("starts")+' tomorrow. Dev '+y("will be testing")+' the clock, and Imogen '+y("will be talking")+' to Mrs Bloom. You '+y("won't be taking")+' your laptop. At noon, you'+y("'ll be snorkelling")+'! Then Imogen '+r("asks")+', “Who'+y("'ll be looking after")+' Kevin?”',
  leg:leg("Pink = the other verbs in the story","Yellow = will be + -ing"),
  vis:rows("The clock: Dev will be testing it. Mrs Bloom: Imogen will be answering her. The fish: who will be feeding him?",[["⏰ the clock","Dev "+y("will be testing")+" it."],["📞 Mrs Bloom","Imogen "+y("will be answering")+" her."],["🐟 Kevin","Who"+y("'ll be feeding")+" him?"]]),
  rule:"In a handover, use will be + -ing to say who will have each task.",
  uses:[{n:"A name for each task",v:{s:[["Dev","n"],["will be testing","v"],["the clock","k"]]},u:"The task is already in the plan for that time.",e:"Mrs Bloom [will be calling] you every morning."},
   {n:"When you aren’t free",v:{t:{now:60,sp:[[140,250,"","y"]],d:[[195,"noon","o",76]]}},u:"Say what will be in progress at that moment.",e:"Don’t text me at noon. I[’ll be snorkelling]."},
   {n:"while + present",v:{s:[["while","k"],["I’m away","n"],["✗ I’ll be away","n"]]},u:"After while, use the present for the future.",e:"**While** I’m away, Dev [will be testing] the clock."}],
  pt:"O Dev vai testar o relógio enquanto eu estiver fora = Dev will be testing the clock while I’m away",
  bad:["While I'll be away, Dev will testing it.","While I"+y("'m")+" away, Dev "+y("will be testing")+" it."],
  tip:'Portuguese says “enquanto eu estiver fora”. English uses the present after while: '+y("while I'm away")+'. The other part takes '+y("will be")+' and -ing.',
  qs:[["Next week, Dev ___ Mrs Bloom's calls.",["will be taking","will taking","will be taken"]],["Who will be feeding Kevin while you ___ in Wales?",["are","will be","were"]],["In the story, why can't you answer a text at noon?",["You'll be in the water.","You'll be on the plane.","You'll be in a meeting."]]],
  ptx:{rule:"Ao passar o trabalho, use will be + -ing para dizer quem vai ficar com cada tarefa.",n:["Um nome para cada tarefa","Quando você não pode","while + presente"],u:["A tarefa já está no plano para aquele período.","Diga o que vai estar acontecendo naquele momento.","Depois de while, use o presente para falar do futuro."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = will be + -ing"),
   tip:'Em português dizemos “enquanto eu estiver fora”. Em inglês, use o presente depois de while: '+y("while I'm away")+'. A outra parte leva '+y("will be")+' e -ing.'}};
 G["Changed plans at work: We were going to launch on Monday"]={
  story:'Mrs Bloom '+r("has printed")+' two thousand posters. You '+y("were going to launch")+' the clock on Monday. Its voice '+y("was going to say")+' “Good morning” softly, but it '+r("shouted")+' “Get up!” You '+r("say")+' sorry and '+r("give")+' her a new date.',
  leg:leg("Pink = what really happened","Yellow = the old plan"),
  vis:rows("Old plan: we were going to launch on Monday. New plan: we're going to launch on the fifteenth.",[["📅 ✗ Monday","We "+y("were going to launch")+"."],["📅 ✓ the 15th","We "+r("are going to launch")+"."]]),
  rule:"Use was or were going to for the old plan. Then give the reason and the new plan.",
  uses:[{n:"Soften the bad news",v:{s:[["were going to…","v"],["but unfortunately…","k"]],ar:1},u:"Start with the old plan. Then give the reason.",e:"We [were going to launch] it, **but unfortunately** there’s a delay."},
   {n:"Old plan or new plan?",v:{two:[["old","We **were** going to launch on Monday.",0],["new","We**’re** going to launch on the 15th.",1]]},u:"Was and were show the old plan. Instead shows the new one.",e:"We**’re** going to launch on the fifteenth **instead**."},
   {n:"A plan for a thing",v:{s:[["The box","n"],["was going to be","v"],["printed","k"]]},u:"You don’t need to say who. Use be and the participle.",e:"The box [was going to be printed] in May."}],
  pt:"Íamos lançar na segunda, mas infelizmente houve um atraso = We were going to launch on Monday, but unfortunately there’s been a delay",
  bad:["We would launch it on Monday, but it broke.","We "+y("were going to launch")+" it on Monday, but it broke."],
  tip:'“Íamos lançar” is an old plan, so say '+y("were going to launch")+'. With a client, add '+y("but unfortunately")+' and finish with the new date.',
  qs:[["We ___ you last Friday, but we had no new date.",["were going to call","are going to call","were going call"]],["The old date was Monday. We ___ on the fifteenth instead.",["are going to launch","were going to launch","are going launch"]],["In the story, what was the plan for the voice?",["To wake people up gently.","To wake people up by shouting.","To tell people the weather."]]],
  ptx:{rule:"Use was ou were going to para o plano antigo. Depois dê o motivo e o plano novo.",n:["Suavize a má notícia","Plano antigo ou novo?","Um plano para uma coisa"],u:["Comece com o plano antigo. Depois dê o motivo.","Was e were mostram o plano antigo. Instead mostra o novo.","Você não precisa dizer quem faz. Use be e o particípio."],note:[null,null,null],
   leg:leg("Rosa = o que aconteceu de verdade","Amarelo = o plano antigo"),
   tip:'“Íamos lançar” é um plano antigo, então diga '+y("were going to launch")+'. Com um cliente, acrescente '+y("but unfortunately")+' e termine com a data nova.'}};
 if(typeof GXWHY!=="undefined")GXWHY[id]=[
  {x:["Dev will testing the clock","while I'll be away"],pt:["O Dev [vai testar] o relógio [enquanto eu estiver fora]."],en:["Dev [will be testing] the clock [while I'm away]."],tip:"Use will be and -ing for the task. Use the present after while."},
  {x:["We would launch on Monday, but…","We were going launch"],pt:["[Íamos lançar] na segunda, [mas infelizmente]…"],en:["We [were going to launch] on Monday, [but unfortunately]…"],tip:"An old plan is was or were going to and the verb."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo passar o meu trabalho a um colega antes das férias e pedir desculpas formalmente quando um plano mudou.";
 if(typeof GNM!=="undefined")GNM[id]=["future"];
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["hoops","race"];
})();
