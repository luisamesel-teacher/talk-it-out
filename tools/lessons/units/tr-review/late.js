/* B1 · Book it, review it: slide decks, why-cards and lesson games */
(function(){
 var id="tr-review",y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  vis=function(al,L){return '<div role="img" aria-label="'+al+'" class="gsvis">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><b class="gsy">'+x[1]+'</b><span>'+x[2]+'</span>'}).join("")+'</div>'},
  G=GSL[id]={};
 G["Asking for an exception: Do you think I could…?"]={
  story:'You '+r("phone")+' a guesthouse to change the date. “Could you check if '+y("the room is")+' free on Saturday?” It '+r("is")+', but it '+r("costs")+' more. “Do you think '+y("I could pay")+' the Friday price?” Mrs Quinn '+r("says")+' no. Then you '+r("ask")+' about her cat!',
  leg:leg("Pink = the other verbs in the story","Yellow = subject + verb, the order you need"),
  vis:vis("First the facts, do you know if. Then the favour, do you think I could.",[["1️⃣","Do you know if","the facts"],["2️⃣","Do you think I could","the favour"]]),
  rule:"Ask about the facts first. Then ask for the favour with Do you think + subject + could.",
  uses:[{n:"First, the facts",v:{s:[["if","k"],["the room","n"],["is","v"],["free","n"]]},u:"Use if or a question word. The subject comes before the verb.",e:"Could you check if the room [is] free?"},
   {n:"Then, the favour",v:{two:[["direct","**Could I** pay less?",0],["softer","Do you think **I could** pay less?",1]]},u:"It’s softer, because the other person can say no easily.",e:"Do you think I [could pay] the Friday price?"},
   {n:"No if after think",v:{two:[["✓","Do you think **you** could wait?",1],["✗","Do you think if you could wait?",0]]},u:"After Do you think, the subject comes immediately.",e:"Do you think you [could make] an exception?"}],
  pt:"Você acha que eu poderia…? = Do you think I could…? · Você sabe se…? = Do you know if…?",
  bad:["Do you think could I change the date?","Do you think "+y("I could change")+" the date?"],
  tip:'One question is enough. Do you think is already the question, so the rest has the normal order: '+y("I could")+', '+y("you could")+', '+y("we could")+'.',
  qs:[["Do you think ___ open the window?",["you could","could you","if you could"]],["Could you check if ___ ready?",["our table is","is our table","our table it is"]],["In the story, what is the problem with Saturday?",["The price is higher.","The room isn't free.","The cat isn't there."]]]};
 G["A fair review: Although it was small, it was spotless"]={
  story:'You '+r("loved")+' Harbour View, but your first review '+r("was")+' all bad news. Omar '+r("helped")+' you to give both sides. '+y("Although")+' the room '+r("was")+' tiny, it '+r("was")+' spotless. '+y("Despite")+' one cold shower, you’d '+r("stay")+' there again.',
  leg:leg("Pink = the verbs in the story","Yellow = the words of contrast"),
  vis:vis("The small problem goes with although or despite. The main message is the other part.",[["🤏","although it was tiny","small problem"],["🌟","it was spotless","main message"]]),
  rule:"Put the smaller point after although or despite. The other part is your main message.",
  uses:[{n:"What do people remember?",v:{two:[["😊","Although it was tiny, **it was clean**.",1],["😕","Although it was clean, **it was tiny**.",0]]},u:"They remember the part with no although.",e:"**Although** the room [was] tiny, it [was] spotless."},
   {n:"A bigger surprise",v:{two:[["although","surprising",0],["even though","very surprising",1]]},u:"Use a subject and a verb after even though too.",e:"It was delicious, **even though** I [had] to wait."},
   {n:"In a few words",v:{s:[["despite","k"],["one cold shower","n"]],note:"in spite of + noun or -ing"},u:"Despite makes the problem short. Use a noun or ‑ing.",e:"**Despite** [having] no lift, it’s a great hotel."}],
  pt:"Embora o quarto fosse minúsculo = although the room was tiny · Apesar de um banho frio = despite one cold shower",
  bad:["Although the room was tiny, but it was spotless.",y("Although")+" the room was tiny, it was spotless."],
  tip:'In Portuguese, some people say “embora…, mas…”. In English, one word is enough: '+y("although")+' or but, never both.',
  qs:[["___ the pool was closed, we had a great time.",["Although","Despite","However,"]],["I'd go back ___ the price.",["despite","even though","despite of"]],["In the story, how did your first review sound?",["More negative than your real opinion.","More positive than your real opinion.","Exactly like your real opinion."]]]};
 if(typeof GXWHY!=="undefined")GXWHY[id]=[
  {x:["Do you think could I pay later?","Do you think if I could pay later?"],pt:["[Você acha que eu poderia] pagar depois?"],en:["[Do you think I could] pay later?"],tip:"After Do you think, use the subject and could, with no if."},
  {x:["Although it was tiny, but it was spotless","Despite it was tiny"],pt:["[Embora] fosse minúsculo, era impecável.","[Apesar de] um banho frio, eu voltaria."],en:["[Although] it was tiny, it was spotless.","[Despite] one cold shower, I’d go back."],tip:"The smaller point goes after although or despite."}];
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["tennis","cross"];
})();
