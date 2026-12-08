/* B2 · Lost luggage: slide decks, why-cards, games, Past tenses study card */
(function(){
 var id="tr-luggage",M1="Where's my bag? It must have been sent to Cairo",C="A claim with facts: I'd been waiting for an hour when…",
  y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  G=GSL[id]={};
 G[M1]={
  story:'Your suitcase '+r("isn’t")+' here. It '+y("can’t have been left")+' in Lisbon, because it '+r("was scanned")+' in Manchester. The only bag in the hall '+r("looks")+' like yours, but it '+r("has")+' a broken wheel. So yours '+y("must have been taken")+' by mistake!',
  leg:leg("Pink = what you know","Yellow = your guesses"),
  vis:'<div class="gsvis gsstrip" role="img" aria-label="Who took it? You don’t know. It must have been taken."><span>Who took it? 🤷</span><span aria-hidden="true">→</span><span class="gsxtra">It '+y("must have been taken")+'.</span></div>',
  rule:"To guess what was done to something, use must have been and the participle.",
  uses:[{n:"You don’t know who did it",v:{s:[["must have","v"],["been","k"],["taken","v"]],note:"✗ It must have taken."},u:"The bag received the action, so it needs been.",e:"Your bag [must have been taken] by mistake."},
   {n:"How sure are you?",v:{two:[["almost sure","**must**",1],["maybe","**might**",0],["impossible","**can’t**",0]]},u:"Choose the first word. Then say have been.",e:"It [can’t have been left] there."},
   {alt:1,n:"You know who did it",v:{s:[["Dr Lamb","n"],["must have","v"],["taken","v"],["it","n"]]},u:"The person is the subject. Don’t use been.",e:"Dr Lamb **must have taken** it."}],
  pt:"A mala deve ter sido enviada para o Cairo = The bag must have been sent to Cairo · Ele deve ter pegado = He must have taken it",
  bad:["My bag must have sent to Cairo.","My bag "+y("must have been sent")+" to Cairo."],
  tip:'The order is the same in Portuguese: deve ter sido enviada, '+y("must have been sent")+'. If you forget been, the bag sends something!',
  qs:[["The label has gone. It ___ by a machine.",["must have been torn off","must have torn off","must been torn off"]],["The belt is empty, and the van has just left. Your bag ___ to the hotel, but I'm not sure.",["might have been sent","must have been sent","might have sent"]],["In the story, how do you know that the other bag isn't yours?",["One wheel is broken.","The ribbon is missing.","It has a Lisbon label."]]],
  ptx:{rule:"Para dar um palpite sobre o que fizeram com algo, use must have been e o particípio.",n:["Você não sabe quem fez","Quanta certeza você tem?","Você sabe quem fez"],u:["A mala recebeu a ação, então precisa de been.","Escolha a primeira palavra. Depois diga have been.","A pessoa é o sujeito. Não use been."],note:[null,null,null],
   leg:leg("Rosa = o que você sabe","Amarelo = os seus palpites"),
   tip:'A ordem é a mesma do português: deve ter sido enviada, '+y("must have been sent")+'. Se você esquecer o been, é a mala que envia alguma coisa!'}};
 G[C]={
  story:'You '+r("landed")+' in Oslo at noon. You'+y("’d been waiting")+' at the belt for an hour when they '+r("told")+' you the news. You'+y("’d been queuing")+' since one o’clock when you '+r("got")+' the form. Colin '+r("loved")+' the facts and '+r("approved")+' the full amount!',
  leg:leg("Pink = one fact after another","Yellow = how long it had been happening"),
  rule:"Use had been + -ing with for or since to show how long you had a problem.",
  uses:[{n:"For + how long",v:{t:{now:262,sp:[[40,170,"waiting: 1 hour","y",30]],d:[[170,"the news","o",76]]}},u:"The wait continued until something happened.",e:"I[’d been waiting] **for** an hour when I was told the news."},
   {n:"Since + when it started",v:{s:[["🕐 since one o’clock","k"],["🕒 3:10, the form","n"]],ar:1},u:"An exact time makes your claim stronger.",e:"I[’d been queuing] **since** one o’clock."},
   {alt:1,n:"Still waiting today",v:{t:{now:230,sp:[[90,230,"waiting","y",30]]}},u:"It isn’t finished, so use have been + -ing.",e:"I**’ve been waiting** for your reply since 9 May."}],
  pt:"Eu estava esperando havia uma hora quando… = I’d been waiting for an hour when… · Estou esperando desde maio = I’ve been waiting since May",
  bad:["I was waiting since noon when they told me.","I"+y("’d been waiting")+" since noon when they told me."],
  tip:'“Estava esperando havia uma hora” isn’t was waiting. Say I '+y("had been waiting")+' for an hour. Use '+y("for")+' with a period and '+y("since")+' with the start.',
  qs:[["We were hungry because we ___ since dawn.",["had been travelling","have been travelling","had been travel"]],["They'd been promising an answer ___ 3 January.",["since","for","during"]],["In the story, why did Colin approve the full amount?",["Your facts were clear.","You shouted at him.","Your bag was never found."]]],
  ptx:{rule:"Use had been + -ing com for ou since para mostrar há quanto tempo o problema durava.",n:["For + quanto tempo","Since + quando começou","Esperando até hoje"],u:["A espera continuou até acontecer alguma coisa.","Um horário exato deixa o seu pedido mais forte.","Ainda não terminou, então use have been + -ing."],note:[null,null,null],
   leg:leg("Rosa = um fato depois do outro","Amarelo = há quanto tempo aquilo acontecia"),
   tip:'“Estava esperando havia uma hora” não é was waiting. Diga I '+y("had been waiting")+' for an hour. Use '+y("for")+' com um período e '+y("since")+' com o começo.'}};
 if(typeof GXWHY!=="undefined")GXWHY[id]=[
  {x:["My bag must have sent to Cairo","It must been sent"],pt:["A mala [deve ter sido enviada].","Ela [não pode ter sido deixada] lá."],en:["The bag [must have been sent].","It [can't have been left] there."],tip:"Deve ter sido + participle is must have been + participle."},
  {x:["I was waiting since noon when…","I'd been waiting since two hours"],pt:["Eu [estava esperando havia] uma hora.","Eu [estava ligando desde] as nove."],en:["I[’d been waiting for] an hour.","I[’d been calling since] nine."],tip:"Use had been + -ing, with for or since."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo explicar onde uma mala perdida pode estar e pedir o meu dinheiro de volta com dados.";
 /* Past tenses study card: also here, open at the past perfect continuous */
 if(typeof SOLO!=="undefined")SOLO.forEach(function(x){if(x.p!=="materiais/past-tenses/")return;var f=x.mods,g=x.hash;x.mods=function(m){return m.id===id||f.call(x,m)};x.hash=function(m){return m&&m.id===id?"#pastperfcont":g?g.call(x,m):""};x.dm=x.dm||{};x.dm[id]="See the past perfect continuous next to the other past tenses, with timelines."});
 /* the card was locked until C1 because only c1-1 used it */
 if(typeof soloC1==="function"){var s0=soloC1;soloC1=function(x){return x&&x.p==="materiais/past-tenses/"?false:s0(x)}}
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["darts","tennis"];
})();
