/* B1 · Staying with locals: slide decks, why-cards, games */
(function(){
 var id="tr-locals",y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  rows=function(al,L){return '<div class="gsvis" role="img" aria-label="'+al+'" style="grid-template-columns:auto minmax(0,1fr)">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><span>'+x[1]+'</span>'}).join("")+'</div>'},
  G=GSL[id]={};

 G["Starting a conversation: How long have you been living here?"]={
  story:'It '+r("is")+' your first dinner with Fiona. The soup '+r("smells")+' amazing, so you '+r("ask")+', “'+y("Have")+' you '+y("been cooking")+' all afternoon?” Then you '+r("look")+' at the garden. “How long '+y("have")+' you '+y("been living")+' here?” Fiona '+r("answers")+' and '+r("asks")+' about you. It '+r("works")+'!',
  leg:leg("Pink = the other verbs in the story","Yellow = have been + -ing"),
  vis:rows("Look at the soup, then ask: Have you been cooking? Look at the house, then ask: How long have you been living here?",[["🍲 the soup",y("Have")+" you "+y("been cooking")+"?"],["🏡 the house","How long "+y("have")+" you "+y("been living")+" here?"]]),
  rule:"To start a conversation, ask what people have been doing, or how long they have been doing it.",
  uses:[{n:"Start with what you see",v:{s:[["🍲 nice smell","k"],["Have you been cooking?","v"]],ar:1},u:"You see, hear or smell something. Ask about it.",e:"[Have] you [been cooking] all afternoon?"},
   {n:"Ask How long…?",v:{t:{sp:[[70,230,"been living","y"]],d:[[70,"start","o",72]]}},u:"People love to tell you how it all started.",e:"**How long** [have] you [been living] here?"},
   {n:"Answer and ask back",v:{s:[["for a week","n"],["What about you?","k"]],ar:1},u:"Answer with for or since. Then ask a question back.",e:"I[’ve been travelling] **for** a week. What about you?"}],
  pt:"Há quanto tempo vocês moram aqui? = How long have you been living here? · Estou viajando há uma semana = I’ve been travelling for a week",
  bad:["I'm travelling since Monday.","I"+y("'ve been travelling")+" since Monday."],
  tip:'Portuguese uses the present: Há quanto tempo você mora aqui? English looks back to the start: How long '+y("have")+' you '+y("been living")+' here? With know, have and want, there is no -ing: How long have you had the dog?',
  qs:[["How long ___ your neighbours been running this café?",["have","are","did"]],["You're all wet! Have you been ___?",["swimming","swum","swim"]],["In the story, what is your first question about?",["Something you can smell.","Something Fiona tells you.","Something in the garden."]]]};
 G["Places in the past: There used to be a cinema here"]={
  story:'Morag '+r("shows")+' you the harbour. '+y("There used to be")+' forty boats here, and that café '+y("used to be")+' the cinema. '+y("There didn’t use to be")+' a bridge. They '+r("built")+' it in 1980. And your bedroom? It '+y("used to be")+' the head teacher’s office!',
  leg:leg("Pink = the other verbs in the story","Yellow = how the place was before"),
  vis:rows("In the past there used to be forty boats. Now there are three.",[["🕰️ then",y("There used to be")+" forty boats."],["📍 now","There "+r("are")+" only three."]]),
  rule:"Use there used to be for things that existed in a place before, but not now.",
  uses:[{n:"It existed",v:{two:[["then","🎬 a cinema",1],["now","nothing",0]]},u:"It was there for a long time. Now it isn’t.",e:"[There used to be] a cinema here."},
   {n:"It was different",v:{s:[["🏫 a school","n"],["🏡 a house","k"]],ar:1},u:"The building is still there, but it has changed.",e:"This house [used to be] a school."},
   {alt:1,n:"One event",v:{t:{d:[[130,"1980","o",72]]}},u:"It happened once. Use the past simple, not used to.",e:"They **built** the bridge in 1980."}],
  pt:"Tinha um cinema aqui = There used to be a cinema here · Esta casa era uma escola = This house used to be a school",
  bad:["There used to have a cinema here.",y("There used to be")+" a cinema here."],
  tip:'In Portuguese, we use ter: Tinha um cinema aqui. In English, use there + be: '+y("There used to be")+' a cinema here. After did and didn’t, write use to, with no -d.',
  qs:[["There ___ be a farm behind our school.",["used to","use to","was used to"]],["___ this hotel use to be a palace?",["Did","Was","Has"]],["In the story, where do you sleep?",["In an old school.","In an old cinema.","In an old café."]]]};
 GXWHY[id]=[
  {x:["How long are you living here?","I'm travelling since Monday"],pt:["[Há quanto tempo] você [mora] aqui?","[Estou viajando] desde segunda."],en:["[How long have] you [been living] here?","I[’ve been travelling] since Monday."],tip:"It started in the past and continues, so use have been + -ing."},
  {x:["There used to have a cinema here"],pt:["[Tinha] um cinema aqui.","Esta casa [era] uma escola."],en:["[There used to be] a cinema here.","This house [used to be] a school."],tip:"For things that existed, use there used to be, never have."}];
 LESSON_GAME[id]=["tennis","race"];
 if(typeof BDE!=="undefined"){BDE["How long have you been hosting people?"]="❓⏳ 👉🧑 🏡 👥";BDE["I've been learning to cook here."]="🙋 ➡️⏳ 📖 👩‍🍳 📍";BDE["Have you been working in the garden?"]="❓ 👉🧑 🧤 🌷";BDE["We've been laughing all evening."]="👫 ➡️⏳ 😂 🌙"}
 /* Marker Hunt: the set of b1-1 (past simple or present perfect) */
 if(typeof SOLO!=="undefined")SOLO.forEach(function(g){if(g.n==="Marker Hunt"&&g.sets){g.sets[id]=g.sets["b1-1"];if(g.dm)g.dm[id]=g.dm["b1-1"]}});
})();
