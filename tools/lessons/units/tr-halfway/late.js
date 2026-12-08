/* B2 · Halfway there: slide decks, why-cards, lesson games, Grammar genius (future) */
(function(){
 var id="tr-halfway",A="Arranging to meet: I'll be waiting by the clock",H="Halfway through a trip: By Friday, we'll have visited six countries",
  y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  rows=function(al,L){return '<div class="gsvis" role="img" aria-label="'+al+'" style="grid-template-columns:auto minmax(0,1fr)">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><span>'+x[1]+'</span>'}).join("")+'</div>'},
  G=GSL[id]={};
 G[A]={
  story:'Freya '+r("arrives")+' tomorrow. When she '+r("gets off")+' the train, you'+y("'ll be waiting")+' by the clock. You'+y("'ll be wearing")+' your yellow raincoat. Then she '+r("mentions")+' a gondola. Her ticket '+r("says")+' Venice, not Vienna! While you '+r("are sleeping")+', she'+y("'ll be crossing")+' the Alps.',
  leg:leg("Pink = the other verbs in the story","Yellow = will be + -ing"),
  vis:rows("First I'll be waiting by the clock. Then you get off the train.",[["🕰️ already there","I"+y("'ll be waiting")+" by the clock"],["🚆 then","when you "+r("get off")+" the train."]]),
  rule:"Use will be + -ing to say where you’ll be and how to find you when somebody arrives.",
  uses:[{n:"Already there",v:{t:{now:40,sp:[[100,250,"waiting","y"]],d:[[190,"you arrive","o",76]]}},u:"You start to wait before the other person arrives.",e:"**When** you arrive, I[’ll be waiting] by the clock."},
   {n:"How to find me",v:{s:[["🧥 wearing","v"],["🪧 holding","v"],["🎸 carrying","v"]]},u:"Say what people will see when they look for you.",e:"I[’ll be wearing] my yellow raincoat."},
   {alt:1,n:"No will after when",v:{two:[["✓","when you **get** here",1],["✗","when you will get here",0]]},u:"After when, as soon as and until, use the present.",e:"I[’ll be sitting] there **until** you [arrive]."}],
  pt:"Vou estar esperando perto do relógio = I’ll be waiting by the clock · quando você descer = when you get off",
  bad:["When you will arrive, I'll be waiting.","When you "+y("arrive")+", I'll be waiting."],
  tip:'For clothes, Portuguese can say “vou estar com uma capa amarela”. In English, use wear: I'+y("'ll be wearing")+' a yellow raincoat.',
  qs:[["You'll see me easily. I'll be ___ a huge map.",["holding","hold","held"]],["I'll be standing outside when you ___.",["arrive","will arrive","arrived"]],["In the story, what is Freya's mistake?",["She mixed up two cities.","She got on a late train.","She forgot her raincoat."]]],
  ptx:{rule:"Use will be + -ing para dizer onde você vai estar e como encontrar você quando alguém chegar.",n:["Já no lugar","Como me encontrar","Nada de will depois de when"],u:["Você começa a esperar antes de a outra pessoa chegar.","Diga o que as pessoas vão ver quando procurarem você.","Depois de when, as soon as e until, use o presente."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = will be + -ing"),
   tip:'Para roupas, em português dá para dizer “vou estar com uma capa amarela”. Em inglês, use wear: I'+y("'ll be wearing")+' a yellow raincoat.'}};
 G[H]={
  story:'You '+r("are")+' halfway through your trip. By Friday, you'+y("'ll have visited")+' six countries, but you'+y("'ll have spent")+' nearly all your money! So you '+r("decide")+' to cook. How much '+y("will")+' you '+y("have saved")+' by the end? A hundred euros, if Freya '+r("stops")+' buying cakes.',
  leg:leg("Pink = the other verbs in the story","Yellow = will have + participle"),
  vis:rows("Today we've visited five countries. By Friday, we'll have visited six.",[["📍 today","We"+r("'ve visited")+" five countries."],["🏁 by Friday","We"+y("'ll have visited")+" six."]]),
  rule:"To look at your progress, choose a day. Then say what you will have done by that day.",
  uses:[{n:"The total by a day",v:{t:{now:60,d:[[150,"6 countries","o",76]],b:[[60,240,"by Friday"]]}},u:"The number will be complete on that day or before it.",e:"**By Friday**, we[’ll have visited] six countries."},
   {n:"Ask about the total",v:{s:[["How much","k"],["will","v"],["we","n"],["have saved?","v"]]},u:"Only will comes before the subject.",e:"**How much** [will] we [have saved] by the end?"},
   {n:"Too late!",v:{two:[["🚶 we get there","**present**",0],["🔒 already closed","**will have** closed",1]]},u:"After by the time, use the present.",e:"**By the time** we get there, it[’ll have closed]."}],
  pt:"Até sexta, vamos ter visitado seis países = By Friday, we’ll have visited six countries",
  bad:["Until Friday, we'll have visited six countries.",y("By")+" Friday, we"+y("'ll have visited")+" six countries."],
  tip:'“Até sexta” is '+y("by")+' Friday when you count what is complete. Use until only for the whole time: We’re staying here until Friday.',
  qs:[["By next week, I'll have ___ a hundred postcards.",["written","wrote","write"]],["How many hours ___ on trains by Sunday?",["will we have spent","we will have spent","will have we spent"]],["In the story, why do you decide to cook?",["To make the money last.","To try the local food.","To leave the café early."]]],
  ptx:{rule:"Para ver o seu progresso, escolha um dia. Depois diga o que você já vai ter feito até esse dia.",n:["O total até um dia","Pergunte o total","Tarde demais!"],u:["O número vai estar completo nesse dia ou antes.","Só o will vem antes do sujeito.","Depois de by the time, use o presente."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = will have + particípio"),
   tip:'“Até sexta” é '+y("by")+' Friday quando você conta o que já vai estar completo. Use until só para o tempo todo: We’re staying here until Friday.'}};
 if(typeof GXWHY!=="undefined")GXWHY[id]=[
  {x:["I'll waiting by the clock","When you will arrive, I'll be there"],pt:["[Vou estar esperando] perto do relógio.","quando você [chegar]"],en:["I[’ll be waiting] by the clock.","when you [arrive]"],tip:"Use will be + -ing. After when, use the present."},
  {x:["Until Friday, we'll have visited six countries","How many we will have seen?"],pt:["[Até] sexta, [vamos ter visitado] seis países."],en:["[By] Friday, we[’ll have visited] six countries."],tip:"For a total on a certain day, use by and will have + participle."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo combinar exatamente onde e como encontrar um amigo numa viagem.";
 if(typeof GNM!=="undefined")GNM[id]=["future"];
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["duel","hoops"];
})();
