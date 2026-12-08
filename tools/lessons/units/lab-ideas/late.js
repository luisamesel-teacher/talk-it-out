/* C1 · Advanced Lab 2 · Big ideas: slide decks, lesson games, Inversion Switch and The Price */
(function(){
 var id="lab-ideas",A="Debating ideas: If it had come earlier, we'd be…",B="Opening with impact: Never have we…, Little did I know…",
  lg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[id]={};
 GSL[id][A]={
  story:'AI <b class="gsr">didn\'t arrive</b> in the seventies. You <b class="gsr">imagine</b> another past: “<b class="gsy">If it had arrived</b> then, we<b class="gsy">\'d be living</b> longer today.” Nadia <b class="gsr">isn\'t</b> convinced: “<b class="gsy">If we were</b> careful, we <b class="gsy">would have agreed</b> on some rules first.”',
  tl:{aria:"Timeline: AI didn't arrive in the 1970s; imagined: if it had arrived then, we would be living longer today",
   real:[{x:150,t:"1970s",lab:"didn't arrive",rest:"",sub:"what really happened"}],ghost:[],
   boxes:[{x1:8,x2:300,to:150,l:["If AI <tspan class=\"gsy\">had arrived</tspan>","in the seventies,"]},{x1:330,x2:632,to:575,l:["we<tspan class=\"gsy\">'d be living</tspan>","longer today."]}],arrow:[200,540],now:575},
  leg:lg("Pink = what is real","Yellow = what we imagine"),
  vrows:[{t:"1970s",k:"real",tx:'AI <b class="gsr">didn\'t arrive</b>.',im:'If it <b class="gsy">had arrived</b>,'}],
  vnow:'<span class="gsvim" style="display:block">we<b class="gsy">\'d be living</b> longer today.</span>',
  rule:"To debate an idea, change the past and look at today, or use a general truth to explain the past.",
  uses:[{n:"Another past, another today",v:{t:{now:230,im:[[70,"had arrived"],[230,"'d live longer"]],a:[[82,222]],tx:[[70,76,"1970s","cu-tm"]]}},u:"If, had and the participle. Then would and the verb.",e:"If it [had arrived] earlier, we[’d be living] longer today."},
    {n:"A truth that explains the past",v:{two:[["If we weren't curious,","true at any time",0],["nobody would have left.","a past result",1]]},u:"If and a past form. Then would have and the participle.",e:"If we [weren’t] curious, nobody [would have left] the cave."},
    {n:"A careful claim",v:{two:[["I wouldn't know how to cook.","I'm sure",0],["I might not know how to cook.","it's possible",1]]},u:"Might or could is harder to attack than would.",e:"If they[’d grown up] with that, I [might not know] how to cook."}],
  bad:["If it would have arrived earlier, we'd be living longer.",'If it <b class="gsy">had arrived</b> earlier, we\'d be living longer.'],
  tip:'Portuguese mixes the times too: “Se <b>tivesse</b> chegado antes, <b>viveríamos</b> mais” is If it <b class="gsy">had</b> arrived earlier, we<b class="gsy">\'d live</b> longer.',
  qs:[["If nobody had questioned the old maps, we ___ some strange ideas today.",["would still have","would still have had","will still have"]],
      ["If knowledge ___ dangerous to some, nobody would have burnt books.",["didn't seem","doesn't seem","wouldn't seem"]],
      ["“If a machine had written my letter, I wouldn't be married today.” Who wrote the letter?",["You did.","A machine did.","Nobody did."]]]};
 GSL[id][B]={
  story:'Your first line <b class="gsr">was</b> dull. Then you <b class="gsr">tried</b> again: “<b class="gsy">Never have we had</b> so much to entertain us.” Helena <b class="gsr">looked</b> up. “<b class="gsy">Little did I know</b> that a broken phone would give me the best idea of my life.” Now she <b class="gsr">was</b> listening!',
  leg:lg("Pink = the other verbs in the story","Yellow = a strong word, then the auxiliary before the subject"),
  rule:"For one strong spoken line, start with never, little or only when, and put the auxiliary before the subject.",
  uses:[{n:"Make it big",v:{s:[["Never","k"],["have","v"],["we","n"],["had so much","n"]]},u:"Never, rarely or not once comes first.",e:"[Never have we had] so much to entertain us."},
    {n:"Create suspense",v:{two:[["I didn't know that…","a fact",0],["Little did I know that…","something is coming",1]]},u:"It means that you had no idea.",e:"[Little did I know] that it would change my life."},
    {n:"Save the key moment",v:{s:[["Only when I stopped","k"],["did","v"],["I","n"],["think","n"]]},u:"The inversion waits for the second part.",e:"[Only when] I had nothing to do [did I start] to think."}],
  bad:["Never we have had so much to watch.",'Never <b class="gsy">have we</b> had so much to watch.'],
  tip:'Portuguese has the same music in “Mal <b>sabia eu</b>”. English needs an auxiliary: Little <b class="gsy">did I know</b>. Use one line like this, and keep the rest simple.',
  qs:[["Rarely ___ a room so quiet.",["have I heard","I have heard","have heard I"]],
      ["“Little did I know that she was the owner.” What does the speaker mean?",["I had no idea.","I knew a little.","I didn't care."]],
      ["How often should you use a line like this in a talk?",["Once or twice.","In every sentence.","Never in public."]]]};
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo debater uma grande ideia com imaginação e humor e abrir uma palestra com uma frase que as pessoas lembram.";
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["duel","inv"];
 /* Key Word Squeeze: own sentences */
 [["I didn't study history, so I don't understand the joke.","WOULD","If I had studied history,","the joke.",["I would understand"],["have","understood","will"],"A different past changes the present. Use would and the verb."],
  ["He isn't an optimist, so he didn't join us.","JOINED","If he were an optimist,","us.",["he would have joined"],["had","join","will"],"A general truth explains a past result. Use would have and the participle."],
  ["People dream, so they invented flying machines.","DREAM","If people","they would never have invented flying machines.",["didn't dream,"],["don't","hadn't","dreamt,"],"A general truth needs a past form after if."],
  ["We have never needed silence so much.","NEVER","","silence so much.",["Never have we needed"],["did","need","we have"],"After never, put the auxiliary before the subject."],
  ["I had no idea that the talk would change my life.","LITTLE","","that the talk would change my life.",["Little did I know"],["knew","had","was"],"Little did I know means I had no idea."],
  ["I understood her point only when she told the story.","DID","Only when she told the story","her point.",["did I understand"],["understood","had","have"],"The inversion comes in the second part."],
  ["They didn't thank the volunteers a single time.","ONCE","Not","the volunteers.",["once did they thank"],["thanked","had","didn't"],"After not once, put did before the subject."],
  ["The plan is cheap and it is also brilliant.","ONLY","Not","but it is also brilliant.",["only is the plan cheap,"],["does","it","was"],"After not only, put is before the subject."]
 ].forEach(function(r){KWT.push(r.concat([id]))});
 /* Inversion Switch: opens here too, with lines for a talk and no exam words */
 var hg=hasGame;hasGame=function(m,k){return k==="inv"&&m&&m.id===id?true:hg.apply(this,arguments)};
 var BANK=[
  ["We have never had so much information.","Never have",["we","had","so much information."],"",["Never we have","Never did"],"After never, put have before the subject."],
  ["I had no idea that she was the expert.","Little did",["I","know"],"that she was the expert.",["Little I","Little had"],"Little did I know means I had no idea."],
  ["People rarely change their minds in public.","Rarely do",["people","change"],"their minds in public.",["Rarely people","Rarely are"],"The sentence is in the present simple, so use do."],
  ["They didn't clap a single time.","Not once did",["they","clap."],"",["Not once they","Not once were"],"Not once means not a single time. Put did before the subject."],
  ["I only understood the question when I got home.","Only when I got home did",["I","understand"],"the question.",["Only when I got home I","Only when I got home was"],"The inversion comes in the second part."],
  ["She wrote the talk, and she also drew the slides.","Not only did",["she","write","the talk,"],"but she also drew the slides.",["Not only she","Not only was"],"After not only, put did before the subject."],
  ["I have seldom heard such a good story.","Seldom have",["I","heard"],"such a good story.",["Seldom I have","Seldom did"],"Seldom means rarely. Put have before the subject."],
  ["I had just begun when the screen went black.","No sooner had",["I","begun"],"than the screen went black.",["No sooner I had","No sooner did"],"Use no sooner had, the subject and the participle, and then than."],
  ["I didn't feel calm until the end.","Not until the end did",["I","feel","calm."],"",["Not until the end I","Not until the end was"],"The inversion comes after the time: did I feel."],
  ["If I had practised more, I would have enjoyed it.","Had",["I","practised","more,"],"I would have enjoyed it.",["Did","Have"],"Had I practised means If I had practised."],
  ["You should never read your slides aloud.","Under no circumstances should",["you","read","your slides aloud."],"",["Under no circumstances you should","Under no circumstances do"],"After under no circumstances, put should before the subject."],
  ["It has never been so easy to share an idea.","Never has",["it","been","so easy"],"to share an idea.",["Never it has","Never did"],"After never, put has before the subject."]];
 if(typeof winv==="function"&&GAMES.inv){var s=String(winv);
  [["🔄 Make it formal: start with the auxiliary","🔄 Make it stronger: how do you say it on stage?"],["Step 1: how does the formal sentence start?","Step 1: how does the strong line start?"],["Very formal. Well done!","What a line! Well done!"],["Examiner impressed!","The whole room is listening!"],['"known,":"knew,"','"had":"have","change":"changed","clap.":"clapped.","write":"wrote","heard":"hear","begun":"began","feel":"felt","practised":"practise","read":"reading","been":"being","known,":"knew,"']
  ].forEach(function(r){if(s.indexOf(r[0])<0)console.error("lab inv: "+r[0]);s=s.split(r[0]).join(r[1])});
  var labI=(0,eval)("("+s+")"),i0=GAMES.inv,h0=HOW.inv,c0=COACH.inv,here=function(m){m=m&&(m.base||m);return !!m&&m.id===id},
   c1=[[".kwtask","Read the everyday sentence."],[".mvopts","Choose the strong opening, with the auxiliary before the subject."]];
  GAMES.inv=function(m){if(!here(m)){COACH.inv=c0;return i0.apply(this,arguments)}COACH.inv=c1;var b=INV;INV=BANK;try{return labI.apply(this,arguments)}finally{INV=b}};
  HOW.inv=function(){var a=h0.apply(this,arguments);if(!cur||cur.m!==id)return a;a=a.slice();a[0]=["🔄","Read the everyday sentence. Turn it into a strong line for a talk."];a[1]=["1️⃣","First choose how the line starts: Never have, Little did, Only when…"];return a};
  var g0=gD;gD=function(m,k){return k==="inv"&&here(m)?"Turn everyday sentences into strong lines for a talk: Never have we… Little did I know…":g0.apply(this,arguments)}}
 /* The Price: inversion and mixed conditionals for money */
 if(typeof SOLO!=="undefined")SOLO.forEach(function(x){if(x.p!=="materiais/the-price/")return;var f=x.mods;x.mods=function(m){return m.id===id||f.call(x,m)};x.dm=x.dm||{};x.dm[id]="Climb to £1,000,000 with inversion and mixed conditionals. Risk it or walk away."});
})();
