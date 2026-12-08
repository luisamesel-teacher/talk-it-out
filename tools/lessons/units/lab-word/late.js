/* C1 · Advanced Lab 3 · The right word: slide decks, "Say it another way", games */
(function(){
 var id="lab-word",A="Collocations for your reader: run a workshop, oversee a budget",B="From plain to precise: can't be avoided → unavoidable",
  y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},m=function(s){return '<span style="color:var(--muted)">'+s+'</span>'},
  vis=function(a,x){return '<div role="img" aria-label="'+a+'" class="gsvis">'+x+'</div>'};
 GSL[id]={};
 GSL[id][A]={
  story:'“I '+r("did")+' many projects,” your profile '+r("says")+'. Saskia '+r("wants")+' to know your role. So you '+r("tell")+' her: you '+y("ran a scheme")+', '+y("oversaw the budget")+' and '+y("recruited volunteers")+'. That is what a museum director '+r("needs")+' to read.',
  leg:LEG("Pink = the other verbs in the story","Yellow = collocations that show your role"),
  vis:vis("One project, three verbs: I joined it, I ran it, I funded it. Each verb shows a different role",
   m("I was there")+y("joined")+'<span>the project</span>'+m("I was in charge")+y("ran")+'<span>the project</span>'+m("I paid for it")+y("funded")+'<span>the project</span>'),
  rule:"Choose the verb that shows your role and the facts that this reader needs.",
  uses:[{n:"Your role",v:{two:[["did a project","your role?",0],["ran a project","in charge",1]]},u:"Swap did for a verb that shows responsibility.",e:"I [ran] a mentoring [scheme] for new staff."},
   {n:"This reader",v:{two:[["a shop","won new **customers**",0],["a museum","recruited **volunteers**",1]]},u:"Keep only the facts that solve this reader’s problem.",e:"I [recruited volunteers] and [built relationships] with schools."},
   {n:"Evidence",v:{s:[["carry out","k"],["research","v"],["into …","n"]]},u:"Show what you did, not how wonderful you are.",e:"We [carried out research] into visitors’ needs."}],
  bad:["I made a research about visitors.",'I '+y("carried out research")+' into visitors’ needs.'],
  tip:'One Portuguese verb, fazer, hides many roles. In English, choose: '+y("run")+' a course, '+y("lead")+' a team, '+y("carry out")+' a survey, '+y("make")+' changes.',
  qs:[["Which line shows that you were in charge?",["I ran the summer school.","I worked at the summer school.","I joined the summer school."]],
   ["She ___ a budget of two million for the new wing.",["oversees","overlooks","presides"]],
   ["Why does Saskia want the line about baking back?",["It makes your profile easy to remember.","It shows that you can manage a kitchen.","It fills the space of the old sales line."]]]};
 GSL[id][B]={
  story:'Your label '+r("has")+' ninety-five words, and only forty '+r("fit")+'. “It can’t be replaced” '+r("becomes")+' “'+y("irreplaceable")+'”. “People weren’t happy” '+r("becomes")+' “'+y("disapproval")+'”. And the clock that never '+r("showed")+' the right time is now “'+y("famously inaccurate")+'”.',
  leg:LEG("Pink = the verbs in the story","Yellow = one word for a whole clause"),
  vis:vis("Plain and precise: can't be replaced becomes irreplaceable, people weren't happy becomes disapproval, known to be wrong becomes famously inaccurate",
   m("can’t be replaced")+m("→")+y("irreplaceable")+m("people weren’t happy")+m("→")+y("disapproval")+m("known to be wrong")+m("→")+y("famously inaccurate")),
  rule:"Turn a whole clause into one word: an adjective, a noun or an adverb.",
  uses:[{n:"can’t → one adjective",v:{s:[["can’t be avoided","n"],["unavoidable","k"]],ar:true,note:"un- · in- · im- · ir-"},u:"Use a negative prefix and -able or -ible.",e:"This clock is [irreplaceable]."},
   {n:"Clause → noun",v:{s:[["they disapproved","n"],["their disapproval","k"]],ar:true},u:"The noun can start the sentence or follow a verb.",e:"The decision met with widespread [disapproval]."},
   {n:"Opinion → adverb",v:{s:[["famously","k"],["inaccurate","v"]]},u:"Put it before the adjective.",e:"The clock was [famously] inaccurate."}],
  bad:["The clock is unreplaceable.",'The clock is '+y("irreplaceable")+'.'],
  tip:'Portuguese and English prefixes don’t always match: insuportável is '+y("unbearable")+' and inesquecível is '+y("unforgettable")+'. Check each word once, then learn it whole.',
  qs:[["“You can't avoid the queue.” In fewer words: “The queue is ___.”",["unavoidable","inavoidable","unavoiding"]],
   ["The actor was ___ late for everything, and the crew joked about it.",["notoriously","notorious","notoriety"]],
   ["Why did people sign a petition?",["They wanted the clock to stay wrong.","They wanted the trains to be on time.","They wanted a new clock at the station."]]]};
 /* the C1 guide and Write it: plain sentence → C1 sentence */
 if(typeof C1PARA!=="undefined")Object.assign(C1PARA,{
  "I ran the project for two years.":"I was in charge of the project for two years. → I ran…",
  "We built a good relationship with our neighbours.":"Little by little, our neighbours and we came to like and trust each other. → We built…",
  "She has extensive experience in tourism.":"She has worked in tourism for a long time, in many different jobs. → She has extensive…",
  "The mistake was unavoidable.":"Nobody could have avoided the mistake. → The mistake…",
  "Their disapproval was obvious.":"Anyone could see that they disapproved. → Their…",
  "The train was famously slow.":"The train was slow, and everybody knew it. → The train was famously…"});
 if(typeof C1SAY!=="undefined")C1SAY[id]=[{note:"Portuguese fazer covers many verbs. English asks you to choose: run a course, carry out a survey, make progress, do research."},{note:"The prefix in- in Portuguese is often un- in English: insuportável is unbearable, and inesquecível is unforgettable."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo escolher as combinações de palavras que importam para cada leitor e transformar um texto simples num texto curto e preciso.";
 /* games with their own page */
 if(typeof SOLO!=="undefined")SOLO.forEach(function(x){if(x.n!=="Word Upgrade"&&x.n!=="Word Factory")return;var f=x.mods;x.mods=function(k){return k.id===id||f.call(x,k)};x.dm=x.dm||{};
  x.dm[id]=x.n==="Word Upgrade"?"Swap an everyday word for a more precise one: important becomes crucial.":"Build the word you need: first the class, then the ending, then the sentence."});
 /* the Lab is not for the exam, and formal register comes in the next module */
 (function(){var hg=hasGame;hasGame=function(k,g){return k&&k.id===id&&(g==="mock"||g==="kwt"||g==="lift")?false:hg(k,g)}})();
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["race","penalty"];
})();
