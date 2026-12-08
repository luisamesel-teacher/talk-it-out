/* B1 · Our perfect itinerary: slide decks, why-cards, games */
(function(){
 var id="tr-plan",y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  rows=function(al,L){return '<div class="gsvis" role="img" aria-label="'+al+'" style="grid-template-columns:auto minmax(0,1fr)">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><span>'+x[1]+'</span>'}).join("")+'</div>'},
  G=GSL[id]={};

 G["Planning a trip: If you find a cheap ticket, buy it"]={
  story:'You and Hugo '+r("are planning")+' ten days in Italy. “'+y("If")+' you '+y("find")+' a ticket for less than thirty euros, '+y("buy")+' it! '+y("If")+' it '+y("rains")+', we'+y("’ll visit")+' the museums.” Then his mother '+r("joins")+' the map: “'+y("If")+' you '+y("get")+' lost, '+y("call")+' me.”',
  leg:leg("Pink = the other verbs in the story","Yellow = if + present, then the plan or the instruction"),
  vis:rows("If it rains, the plan is: we'll visit the museums. If the ticket is cheap, the instruction is: buy it.",[["🌧️ the plan","If it "+y("rains")+", we"+y("’ll visit")+" the museums."],["🎫 the instruction","If it"+y("’s")+" cheap, "+y("buy")+" it."]]),
  rule:"Use if + present for a possible situation. Then say the plan with will, or give an instruction.",
  uses:[{n:"The plan",v:{t:{now:60,im:[[160,"if…"],[255,"plan"]],a:[[170,245]]}},u:"Say what you’ll do in that situation.",e:"If it [rains], we[’ll visit] the museums."},
   {n:"An instruction",v:{s:[["If it’s cheap,","n"],["buy it!","k"]],ar:1},u:"Start with the verb. There’s no you and no to.",e:"If you [find] a cheap ticket, [buy] it."},
   {n:"Don’t…",v:{s:[["If the queue is long,","n"],["don’t wait!","k"]],ar:1},u:"For a negative instruction, use don’t + verb.",e:"If you [see] a long queue, [don’t wait]."}],
  pt:"Se você achar uma passagem barata, compre = If you find a cheap ticket, buy it · Se chover = If it rains",
  bad:["If you will find a cheap ticket, buy it.","If you "+y("find")+" a cheap ticket, "+y("buy")+" it."],
  tip:'Portuguese has a special form after se: se você achar, se chover. English uses the simple present: if you '+y("find")+', if it '+y("rains")+'. Never put will after this if.',
  qs:[["If you meet my cousin in Rome, ___ hello!",["say","saying","to say"]],["If the castle ___ closed, we'll go to the lake.",["is","will be","be"]],["In the story, what is plan B for bad weather?",["Going to the museums.","Going to another city.","Calling Hugo's mother."]]]};
 G["Asking for advice: What would you do in my place?"]={
  story:'Somebody '+r("snores")+' in your hostel room. “'+y("What would")+' you '+y("do")+' in my place?” Ingrid '+r("has")+' an answer: “'+y("If I were")+' you, I'+y("’d talk")+' to the person. '+y("If")+' I '+y("snored")+', I'+y("’d want")+' to know.” She '+r("doesn’t know")+' that it '+r("is")+' her!',
  leg:leg("Pink = the real situation","Yellow = the imagined situation and the advice"),
  vis:rows("You ask: What would you do? Ingrid answers: If I were you, I'd talk to the person.",[["🙋 you ask",y("What would")+" you "+y("do")+" in my place?"],["💬 she answers",y("If I were")+" you, I"+y("’d talk")+" to them."]]),
  rule:"Ask for advice with What would you do? Answer with If I were you, I’d + verb.",
  uses:[{n:"Ask for advice",v:{s:[["What","k"],["would","v"],["you","n"],["do?","v"]]},u:"Explain the problem first. Then ask the question.",e:"[What would] you [do] in my place?"},
   {n:"Give advice",v:{two:[["yes","I**’d talk** to them.",1],["no","I **wouldn’t wait**.",0]]},u:"Imagine that you are the other person.",e:"[If I were] you, I[’d talk] to the person."},
   {n:"Imagine the feeling",v:{s:[["How would you feel","v"],["if…","k"],["told","v"]]},u:"After if, use the past. The meaning is not past.",e:"How [would] you [feel] **if** somebody [told] you?"}],
  pt:"O que você faria no meu lugar? = What would you do in my place? · Se eu fosse você, eu falaria = If I were you, I’d talk",
  bad:["What you would do in my place?","What "+y("would")+" you do in my place?"],
  tip:'Faria and falaria are one word in Portuguese. English needs two: '+y("would do")+', '+y("would talk")+'. In a question, would comes before you: What '+y("would")+' you '+y("do")+'?',
  qs:[["There's a spider in my bed! What ___ you do?",["would","are","have"]],["If I were you, I ___ the manager.",["'d ask","'ll ask","asked"]],["In the story, why is Ingrid's advice funny?",["She's the person who snores.","She doesn't sleep in your room.","She wants you to be rude."]]]};
 GXWHY[id]=[
  {x:["If you will find a cheap ticket, buy it","If it's cheap, to buy it"],pt:["Se você [achar] uma passagem barata, [compre]."],en:["If you [find] a cheap ticket, [buy] it."],tip:"After if, use the present. Start the instruction with the verb."},
  {x:["What you would do in my place?","If I would be you"],pt:["O que você [faria] no meu lugar?","[Se eu fosse] você, eu [falaria] com ela."],en:["What [would you do] in my place?","[If I were] you, I[’d talk] to her."],tip:"Would comes before you in a question, and never after if."}];
 LESSON_GAME[id]=["duel","hoops"];
 if(typeof BDE!=="undefined"){BDE["If you find a nice beach, send me a photo."]="🤔 👉🧑 👀 😍🏖️ ➡️ 📲 🙋 📸";BDE["If the bus breaks down, we'll walk."]="🤔 🚌 💥 ➡️ 👫 🚶";BDE["Don't pack a towel if the hotel has one."]="❌ 🧳 🛁 🤔 🏨 ✅";BDE["What will we do if the boat is full?"]="❓ 👫 🤷 🤔 ⛴️ 👥👥"}
})();
