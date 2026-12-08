/* b2-4 · slide decks, why-cards and lesson games */
(function(){
 var id="b2-4",y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  rows=function(al,L){return '<div class="gsvis" role="img" aria-label="'+al+'" style="grid-template-columns:auto minmax(0,1fr)">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><span>'+x[1]+'</span>'}).join("")+'</div>'},
  G=GSL[id]={};
 G["Future continuous: will be doing"]={
  story:'Julia '+r("got")+' a scholarship! This time next month, she'+y("'ll be studying")+' in Kyoto. In the afternoons, she'+y("'ll be serving")+' customers in a bakery. You '+r("ask")+' politely, “'+y("Will")+' you '+y("be using")+' your bike?” Julia '+r("laughs")+'. She '+r("knows")+' what you want!',
  leg:leg("Pink = the other verbs in the story","Yellow = will be + -ing"),
  vis:rows("Now Julia is in Brazil. This time next month, she will be studying in Kyoto. The action is in progress then.",[["📍 now","She "+r("is")+" in Brazil."],["📅 next month","She"+y("'ll be studying")+" in Kyoto."]]),
  rule:"Use will be + -ing for an action in progress at a moment in the future.",
  uses:[{n:"In progress then",v:{t:{now:60,sp:[[140,250,"","y"]],d:[[195,"9 p.m.","o",76]]}},u:"The action starts before that moment and continues after it.",e:"At nine, I[’ll be sitting] in class."},
   {n:"Already in the plan",v:{s:[["🌅 classes","n"],["🥐 bakery","n"]],ar:1},u:"It’s part of your routine or timetable in the future.",e:"I[’ll be helping] at the bakery."},
   {n:"A polite question",v:{two:[["direct","Can I have your bike?",0],["softer","**Will you be using** your bike?",1]]},u:"Ask about the plan first. Then ask for the favour.",e:"[Will] you [be using] your bike?"}],
  pt:"vou estar estudando = I’ll be studying · Você vai usar a bicicleta? = Will you be using your bike?",
  bad:["This time tomorrow, I'll flying to Rome.","This time tomorrow, I"+y("'ll be flying")+" to Rome."],
  tip:'In Portuguese, “vou estar estudando” needs estar. In English, it needs '+y("be")+': I'+y("'ll be studying")+'. Never say “I’ll studying”.',
  qs:[["At six tomorrow, I ___ my bags.",["'ll be packing","'ll packing","was packing"]],["___ you be using the washing machine tonight?",["Will","Are","Do"]],["In the story, why do you ask about the bike?",["You'd like to ride it.","You'd like to sell it.","You'd like to repair it."]]]};
 G["Future perfect: will have done"]={
  story:'The exhibition '+r("opens")+' on the twentieth, and the whale '+r("is")+' in forty pieces. By Wednesday, your team '+y("will have put")+' it together. Ms Hart '+r("is visiting")+' on Thursday. By the time she '+r("arrives")+', you'+y("'ll have finished")+' everything except the tail.',
  leg:leg("Pink = the other verbs in the story","Yellow = will have + participle"),
  vis:rows("Now the whale is in forty pieces. By Wednesday, the team will have put it together.",[["📍 now","The whale "+r("is")+" in forty pieces."],["🏁 by Wednesday","They"+y("'ll have put")+" it together."]]),
  rule:"Use will have + participle for something that will be finished before a moment in the future.",
  uses:[{n:"Finished before then",v:{t:{now:60,d:[[150,"painted","o",76]],b:[[60,240,"by Friday"]]}},u:"We don’t say exactly when. It’s done before the deadline.",e:"By Friday, we[’ll have painted] the walls."},
   {n:"by the time",v:{s:[["by the time","k"],["you arrive","n"],["✗ you will arrive","n"]]},u:"After by the time, use the present.",e:"**By the time** you arrive, we[’ll have finished]."},
   {n:"by or until?",v:{two:[["by Friday","Friday **or before**",1],["until Friday","**all the time** up to Friday",0]]},u:"For a deadline, use by.",e:"I[’ll have read] it **by** Friday."}],
  pt:"Até sexta, vamos ter pintado = By Friday, we’ll have painted · Vou ficar até sexta = I’ll stay until Friday",
  bad:["Until Friday, we will have finished.",y("By")+" Friday, we"+y("'ll have finished")+"."],
  tip:'Portuguese uses até for two ideas. For a deadline, say '+y("by")+': I'+y("'ll have finished by")+' six. For the whole time, say until: I’ll be here until six.',
  qs:[["By ten tonight, the children ___ asleep.",["will have fallen","will be fallen","have fallen"]],["By the time dinner ___, I'll have laid the table.",["is ready","will be ready","was ready"]],["In the story, what won't be ready on Thursday?",["One part of the whale.","The walls and the lights.","Any of the forty pieces."]]]};
 G["Be about to, be due to"]={
  story:'Your train '+y("was due to")+' leave at 8:15, but there '+r("is")+' a problem with the driver. Your sister’s baby '+y("is due")+' tomorrow! Then Hazel’s boss '+r("calls")+'. She '+r("takes")+' her coffee and '+r("says")+', “Come on, we'+y("'re about to")+' leave!” Hazel '+r("is")+' the driver.',
  leg:leg("Pink = the other verbs in the story","Yellow = about to and due"),
  vis:rows("About to means in the next moments. Due to means at a fixed time.",[["⚡ any second","We"+y("'re about to")+" leave."],["🕙 timetable","The train "+y("is due to")+" leave at ten."]]),
  rule:"Use be about to for the next moments. Use be due to for something with a fixed time.",
  uses:[{n:"be about to",v:{t:{now:90,d:[[145,"leave","o",76]]}},u:"It will happen very soon. Don’t add a time like at ten.",e:"Hurry! We[’re about to leave]."},
   {n:"be due to",v:{s:[["The train","n"],["is due to","v"],["leave","n"],["🕙 10:00","k"]]},u:"It’s on a timetable or a calendar.",e:"The train [is due to leave] at ten."},
   {n:"due + time",v:{s:[["due","v"],["at 8:40","k"],["on Friday","k"],["tomorrow","k"]],note:"✗ due to at 8:40"},u:"Before a time or a date, you don’t need a verb.",e:"My sister’s baby [is due] tomorrow."}],
  pt:"Já estamos saindo = We’re about to leave · O trem deve sair às dez = The train is due to leave at ten",
  bad:["Hurry! The train is about leaving.","Hurry! The train "+y("is about to leave")+"."],
  tip:'For a timetable, Portuguese says “o trem deve chegar às dez”. English says '+y("is due to")+' arrive. With a noun, due to means because of: late due to the snow.',
  qs:[["Catch that vase! It's ___ to fall.",["about","due","near"]],["The doctor's next visit is ___ on Tuesday.",["due","due to","about"]],["In the story, why can't the train leave?",["Its driver is on the platform.","Its passengers are having coffee.","Its next stop is closed today."]]]};
 G["Was going to: plans that changed"]={
  story:'You '+y("were going to walk")+' for ten days, but you '+r("hurt")+' your ankle. An old couple '+r("offered")+' you a room on their farm. You '+y("were only going to stay")+' for two nights, but you '+r("learnt")+' to make cheese and '+r("left")+' two weeks later!',
  leg:leg("Pink = what really happened","Yellow = the old plan"),
  vis:rows("The plan was to walk for ten days. What really happened: I hurt my ankle.",[["📝 the plan","We "+y("were going to walk")+"."],["💥 the facts","I "+r("hurt")+" my ankle."]]),
  rule:"Use was or were going to + verb for a past plan that changed.",
  uses:[{n:"The plan and the facts",v:{two:[["plan","walk for ten days",1],["facts","stayed on a farm",0]]},u:"First the old plan, then but and what happened.",e:"We [were going to walk], **but** I hurt my ankle."},
   {n:"The short form",v:{s:[["I","n"],["was going to","v"],["✗ fly","n"]],note:"The verb is in the question."},u:"You can stop after to when the verb is clear.",e:"Did you fly home? I [was going to], but I stayed."},
   {n:"Weren’t you going to…?",v:{ic:"🤨",cap:"I remember your plan!"},u:"Ask about a plan that you remember.",e:"[Weren’t] you [going to bring] me a present?"}],
  pt:"Eu ia ligar, mas esqueci = I was going to call, but I forgot",
  bad:["I would call you yesterday, but I forgot.","I "+y("was going to call")+" you yesterday, but I forgot."],
  tip:'“Eu ia ligar” is one little word in Portuguese. In English, the old plan needs '+y("was going to")+': I '+y("was going to call")+', but I forgot.',
  qs:[["They ___ going to sell the car, but it broke down.",["were","are","did"]],["I was going to ___ a cake, but we had no eggs.",["bake","baked","baking"]],["In the story, how long was the visit to the farm?",["Much longer than planned.","Shorter than planned.","Exactly as planned."]]]};
 GXWHY[id]=[
  {x:["This time tomorrow, I'll flying","I'll be fly"],pt:["Daqui a um mês, [vou estar estudando] em Kyoto."],en:["This time next month, I[’ll be studying] in Kyoto."],tip:"Use will, be and the verb with -ing."},
  {x:["Until Friday, I will finish it","By the time you will arrive"],pt:["[Até] sexta, vou [ter terminado]."],en:["[By] Friday, I[’ll have finished]."],tip:"For a deadline, use by and will have + participle."},
  {x:["The train is about leaving","The train is due arrive at ten"],pt:["O trem [já vai sair].","O trem [deve chegar] às dez."],en:["The train [is about to leave].","The train [is due to arrive] at ten."],tip:"About to is for the next moments. Due to is for a fixed time."},
  {x:["I would call you yesterday, but I forgot","I was going call you"],pt:["[Eu ia ligar], mas esqueci."],en:["I [was going to call], but I forgot."],tip:"An old plan is was or were going to + verb."}];
 LESSON_GAME[id]=["tennis","race","zap","penalty"];
 PTX_CAN[id]="Eu consigo dizer o que vou estar fazendo num momento do futuro e perguntar com educação sobre os planos das pessoas.";
 if(window.REVX)REVX[id]=[["b2-3","Did you remember ___ the host family a present?|to buy|buying|buy"],["b2-2","I wish I ___ for the scholarship last year.|had applied|applied|would apply"],["b2-1","My train, ___ was two hours late, had no heating.|which|that|who"],["b2-3","We're having the museum walls ___ this week.|painted|paint|painting"]];
})();
