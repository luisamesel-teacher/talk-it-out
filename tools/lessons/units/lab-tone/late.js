/* C1 · Advanced Lab 4 · Change the tone: slide decks, "Say it another way", Register Lift words, games */
(function(){
 var id="lab-tone",A="Changing the tone: inform you → let you know",B="Opinion articles: admit a point, then win the argument",
  y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},m=function(s){return '<span style="color:var(--muted)">'+s+'</span>'},
  vis=function(a,x){return '<div role="img" aria-label="'+a+'" class="gsvis">'+x+'</div>'};
 GSL[id]={};
 GSL[id][A]={
  story:'The hall '+r("is")+' under water. You '+r("write")+' to the mayor: “We '+y("regret to inform you")+' that the concert '+y("has been postponed")+'.” The ticket holders '+r("read")+': “We’re '+y("sorry to let you know")+'.” And Lorna '+r("gets")+': “Saturday’s '+y("off")+'!”',
  leg:LEG("Pink = the verbs in the story","Yellow = words that set the tone"),
  vis:vis("The same news in three tones. The mayor: has been postponed. Ticket holders: has been moved. A friend: is off",
   m("the mayor")+m("⬆️")+y("has been postponed")+m("ticket holders")+m("↔️")+y("has been moved")+m("Lorna")+m("⬇️")+y("is off")),
  rule:"Keep the news. Change the verbs, the length and the distance for each reader.",
  uses:[{n:"Go up",v:{s:[["put off","n"],["postponed","k"]],ar:true,note:"owing to a flood"},u:"Use one precise verb, the passive and full forms.",e:"The concert [has been postponed owing to] a flood."},
   {n:"Stay in the middle",v:{ic:"🤝",cap:"We’re **sorry to let you know**…"},u:"Be warm and clear. Contractions are fine.",e:"We’re [sorry to let you know] that it has been moved."},
   {n:"Go down",v:{s:[["cancelled","n"],["off","k"]],ar:true,note:"Would you like…? becomes Fancy…?"},u:"Use everyday words and short sentences.",e:"Saturday’s [off]. [Fancy] the fourteenth instead?"}],
  bad:["We regret to inform that the concert is cancelled.",'We regret to '+y("inform you")+' that the concert is cancelled.'],
  tip:'Lamentamos informar que… has no person in it. In English, '+y("inform")+' always needs one: We regret to inform '+y("you")+' that the shop is closed.',
  qs:[["Formal letter: “We regret to inform ___ that the date has changed.”",["you","to you","—"]],
   ["Which line suits a text to a friend?",["The picnic's off. Sorry!","The picnic is hereby cancelled.","We regret the loss of the picnic."]],
   ["Why is the mayor's message so formal at first?",["People say that she cares about manners.","People say that she works for a bank.","People say that she hates the concert."]]]};
 GSL[id][B]={
  story:'The council '+r("has removed")+' the benches. In your article, you '+r("are")+' fair first: “'+y("Admittedly")+', benches cost money.” Then you '+r("turn")+': “'+y("Even so")+', a square without seats isn’t a square.” You '+r("finish")+': “'+y("Surely")+' we can afford six old benches.”',
  leg:LEG("Pink = the verbs in the story","Yellow = words that admit, turn and invite"),
  vis:vis("Three steps. Admit: admittedly, it costs money. Turn: even so, we need it. Invite: surely we can afford it",
   m("1 admit")+y("Admittedly,")+'<span>it costs money.</span>'+m("2 turn")+y("Even so,")+'<span>we need it.</span>'+m("3 invite")+y("Surely")+'<span>we can afford it.</span>'),
  rule:"Admit one point, turn the argument, then invite the reader to agree.",
  uses:[{n:"Admit",v:{s:[["Admittedly,","k"],["Granted,","k"],["While …,","k"]]},u:"Accept one true point from the other side.",e:"[Admittedly], benches cost money to repair."},
   {n:"Turn",v:{two:[["Even so, …","new sentence",1],["even though …","joins two parts",0]]},u:"Answer at once with your best reason.",e:"[Even so], a square without seats isn’t a square."},
   {n:"Invite",v:{ic:"🙋",cap:"**Surely** … = Don’t you agree?"},u:"Let the reader reach the conclusion with you.",e:"[Surely] our town can afford six benches."}],
  bad:["Although benches cost money, but we need them.",y("Although")+' benches cost money, we need them.'],
  tip:'Surely is a false friend. It doesn’t mean com certeza. It asks the reader to agree: '+y("Surely")+' there’s a better way.',
  qs:[["Benches get wet. ___, people love them.",["Even so","Even though","Although"]],
   ["Which word admits a point?",["Admittedly","Surely","Therefore"]],
   ["How does your article describe a square without seats?",["As a car park without cars.","As a luxury for the runners.","As a lifeline for the council."]]]};
 if(typeof C1PARA!=="undefined")Object.assign(C1PARA,{
  "We regret to inform you that the shop will close early.":"Sorry, but the shop's going to shut early. (formal) → We regret…",
  "The match has been postponed owing to the rain.":"They've put off the match because of the rain. (formal) → The match…",
  "Fancy a film tonight?":"Would you like to see a film this evening? (casual, four words) → Fancy…",
  "Admittedly, the plan is expensive.":"I accept that the plan is expensive. → Admittedly…",
  "Even so, it is worth trying.":"In spite of that, we should try it. → Even so…",
  "Surely we can do better than this.":"We can do better than this, don't you agree? → Surely…"});
 if(typeof C1SAY!=="undefined")C1SAY[id]=[{note:"Portuguese can say Lamentamos informar que. English needs the person: We regret to inform you that."},{note:"Surely looks like com certeza, but it asks the reader to agree. To say com certeza, use definitely."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo dar a mesma notícia em tom formal, simpático e informal e escrever um artigo de opinião que conquista o leitor.";
 /* Register Lift and the Register ladder: new words for this module */
 if(typeof REG!=="undefined")REG.push(
  ["say sorry","apologise","We ___ for any disruption to your journey.","apologise to someone for something","pedir desculpa → desculpar-se",id],
  ["let (= allow)","permit","Photography is not ___ted inside the chapel.","permit + noun · be permitted to + verb","deixar → permitir",id],
  ["help","assist","Our staff will be happy to ___ you with your luggage.","assist someone with something","ajudar → auxiliar",id],
  ["end","conclude","The ceremony will ___ with a short concert.","conclude with + noun","terminar → encerrar",id],
  ["enough","sufficient","Please allow ___ time to find a parking space.","sufficient + noun · sufficient to + verb","bastante → suficiente",id],
  ["so","therefore","The hall is flooded. The concert has ___ been moved.","therefore goes after the first auxiliary","então → portanto",id],
  ["ask (= want information)","enquire","I am writing to ___ about group bookings.","enquire about something","perguntar → solicitar informações",id],
  ["stop (for a while)","suspend","Ferry services have been ___ed because of the fog.","suspend a service / a project","parar → suspender",id],
  ["extra","additional","There is an ___ charge for large suitcases.","additional + noun","extra → adicional",id],
  ["wrong","incorrect","The invoice shows an ___ amount.","incorrect + noun · be incorrect","errado → incorreto",id],
  ["choose","select","Please ___ a seat before you pay.","select + noun","escolher → selecionar",id],
  ["wait for","await","We ___ your decision with interest.","await + noun (no for!)","esperar → aguardar",id],
  ["hard","challenging","It has been a ___ year for small theatres.","a challenging year / task / role","difícil → desafiador",id],
  ["take part","participate","Over forty choirs will ___ in the festival.","participate in something","participar",id]);
 /* games with their own page */
 if(typeof SOLO!=="undefined")SOLO.forEach(function(x){if(x.n!=="Say It Better")return;var f=x.mods;x.mods=function(k){return k.id===id||f.call(x,k)};x.dm=x.dm||{};x.dm[id]="Phrases that give an opinion, add a point, admit one or turn the argument."});
 /* the Lab is not for the exam */
 (function(){var hg=hasGame;hasGame=function(k,g){return k&&k.id===id&&(g==="mock"||g==="kwt")?false:hg(k,g)}})();
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["lift","hoops"];
})();
