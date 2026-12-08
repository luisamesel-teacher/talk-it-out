/* b2-5 Word gets around: slide decks, lesson games, review questions of the module test */
(function(){
 var ID="b2-5",Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  grid=function(aria,rows){return '<div class="gsvis" role="img" aria-label="'+aria+'">'+rows.map(function(r){return '<span style="color:var(--muted)">'+r[0]+'</span>'+(r[2]===undefined?'<span style="grid-column:span 2">'+r[1]+'</span>':'<b class="gsy">'+r[1]+'</b><span>'+r[2]+'</span>')}).join("")+'</div>'};
 PTX_CAN[ID]="Eu consigo contar uma discussão, passar um boato adiante, pôr a conversa em dia e dar uma opinião sincera.";
 GSL[ID]={};
 GSL[ID]["Reporting verbs: advise, suggest, apologise"]={
  story:'Callum '+R("borrowed")+' your camera, and it '+R("came")+' back broken. You '+Y("accused him of dropping")+' it. He '+Y("denied doing")+' anything wrong and '+Y("refused to talk")+'. Your sister '+Y("advised you to give")+' him a few days.',
  leg:leg("Pink = the other verbs in the story","Yellow = the reporting verb and its pattern"),
  vis:grid("Her words: Why don't you write to him? Your report: She suggested writing to him.",[["her words","“Why don't you write to him?”"],["your report","She suggested","writing to him."]]),
  rule:"Each reporting verb has its own pattern: to + verb, person + to + verb, or -ing.",
  uses:[
   {n:"to + verb",v:{s:[["He","n"],["offered","v"],["to pay","k"]]},u:"Use it with offer, refuse, promise and agree.",e:"He [refused] **to talk** about it."},
   {n:"Person + to + verb",v:{s:[["She","n"],["advised","v"],["me","n"],["to wait","k"]]},u:"Use it with advise, ask, remind, warn and persuade.",e:"He [asked] me **to charge** the battery."},
   {n:"-ing",v:{two:[["only -ing","suggest, deny, admit",0],["preposition + -ing","apologise **for**, insist **on**, accuse him **of**",1]]},u:"Some of these verbs also need a preposition.",e:"You could [apologise] **for shouting**."}],
  pt:"Ela me sugeriu esperar = She suggested waiting · Ela me aconselhou a esperar = She advised me to wait",
  bad:["She suggested me to write to him.","She "+Y("suggested writing")+" to him."],
  tip:'In Portuguese, “sugerir” can take a person: “me sugeriu”. After '+Y("suggest")+', go straight to -ing: A friend '+Y("suggested writing")+' a message.',
  qs:[["Your sister advised you ___ a few days.",["to wait","waiting","wait"]],["Grace's friend suggested ___ a message.",["writing","to write","her to write"]],["“He denied doing anything wrong.” What did Callum say?",["“I didn't do it.”","“I'm sorry I did it.”","“I won't do it again.”"]]]};
 GSL[ID]["Passive reporting: It is said that… / He is believed to…"]={
  story:'Somebody '+R("has bought")+' the old cinema. The buyer '+Y("is believed to live")+' abroad, and she'+Y("'s said to have paid")+' in cash. '+Y("It's rumoured that")+' she '+R("wants")+' to turn it into flats. But the new sign '+R("says")+' something different!',
  leg:leg("Pink = the other verbs in the story","Yellow = what people say or believe"),
  vis:grid("People say she lives abroad. It is said that she lives abroad. She is said to live abroad.",[["active","People say","she lives abroad."],["It…","It is said","that she lives abroad."],["person…","She is said","to live abroad."]]),
  rule:"Report what people say without saying who: It is said that… or She is said to…",
  uses:[
   {n:"It + passive + that",v:{s:[["It","k"],["is rumoured","v"],["that + sentence","n"]]},u:"Start with It. After that, use a normal sentence.",e:"**It** [is rumoured] **that** a gym is opening."},
   {n:"Person or thing + to",v:{s:[["The buyer","n"],["is believed","v"],["to live abroad","k"]]},u:"Start with the person or thing. Then use to + verb.",e:"The roof [is known] **to be** in terrible condition."},
   {n:"About the past",v:{t:{now:230,d:[[110,"paid","o",76]],tx:[[172,24,"people say it now","cu-ty"]]}},u:"People say it now, but it happened before: to have + participle.",e:"She [is said] **to have paid** in cash."}],
  pt:"Dizem que ela mora no exterior = She is said to live abroad · Dizem que ela pagou = She is said to have paid",
  bad:["Is said that the cinema will reopen.",Y("It")+" is said that the cinema will reopen."],
  tip:'In Portuguese, the sentence can start with “Dizem que”. English needs a subject, so start with '+Y("It")+' or with the '+Y("person")+': '+Y("She is said to")+' live abroad.',
  qs:[["The buyer is believed ___ abroad.",["to live","living","that lives"]],["A priest is reported ___ the cinema last week.",["to have visited","to visit","that he visited"]],["“She's said to have paid in cash.” Are we sure about it?",["No, it's only what people say.","Yes, the buyer confirmed it.","Yes, somebody saw the money."]]]};
 GSL[ID]["Phrasal verbs: three-part verbs"]={
  story:'At the office, you '+Y("put up with")+' drills all day. Your manager '+Y("comes up with")+' new ideas, and you can\'t '+Y("keep up with")+' her. Tessa '+R("bakes")+' twenty loaves a day and '+Y("runs out of")+' bread by nine.',
  leg:leg("Pink = the other verbs in the story","Yellow = verbs with three parts"),
  vis:grid("Put up with means tolerate. Come up with means think of. Run out of means have no more.",[["tolerate","put up with","the noise"],["think of","come up with","an idea"],["have no more","run out of","bread"]]),
  rule:"Learn the three parts as one verb. The object goes after the last part.",
  uses:[
   {n:"The object at the end",v:{s:[["put up with","v"],["it","k"]]},u:"Keep the parts together, also with it, him or them.",e:"It's noisy, but we [put up with] **it**."},
   {n:"Two parts are different",v:{two:[["two parts","turn **it** off",0],["three parts","put up with **it**",1]]},u:"A pronoun goes inside turn off, but never inside put up with.",e:"She's fast. I can't [keep up with] **her**."},
   {n:"A verb after it",v:{s:[["look forward to","v"],["tasting","k"]]},u:"The last part is a preposition, so use -ing.",e:"I never [get round to] **booking** a ticket."}],
  pt:"aguentar = put up with · acompanhar o ritmo = keep up with · ficar sem = run out of",
  bad:["I'm looking forward to see you.","I'm "+Y("looking forward to seeing")+" you."],
  tip:'In “want to see”, to belongs to the verb. In '+Y("look forward to")+', it is a preposition, so use -ing: I\'m '+Y("looking forward to tasting")+' that bread.',
  qs:[["The drills are very loud, but we have to ___.",["put up with them","put them up with","put up them with"]],["You're looking forward to ___ the village.",["visiting","visit","have visited"]],["“I run out of bread by nine.” What does Tessa mean?",["There is none left.","She starts to bake it.","She takes it to customers."]]]};
 GSL[ID]["Rather, quite, pretty, fairly"]={
  story:'You '+R("saw")+' Felix\'s play. The first half '+R("was")+' '+Y("pretty")+' funny, but the second '+R("was")+' '+Y("rather")+' slow. The woman next to you '+R("had")+' '+Y("quite a")+' long nap. The detective '+R("was")+' only '+Y("fairly")+' convincing.',
  leg:leg("Pink = the verbs in the story","Yellow = how strong the adjective is"),
  vis:grid("A fairly long play, a pretty long play, but quite a long play.",[["before a","quite a","long play"],["after a","a fairly","long play"],["after a","a pretty","long play"]]),
  rule:"Use fairly, quite, pretty or rather before an adjective to say how strong it is.",
  uses:[
   {n:"How strong?",v:{sc:[["fairly",1,0],["quite",2,0],["pretty",3,1],["very",4,0]]},u:"Fairly is the weakest. Pretty is informal and close to very.",e:"It [gets] **pretty** hot under that sheet."},
   {n:"Rather has an opinion",v:{two:[["criticism","**rather** slow 😕",0],["nice surprise","**rather** good! 😮",1]]},u:"It often shows criticism, or surprise at something good.",e:"The second half [was] **rather** slow."},
   {n:"Before a noun",v:{two:[["quite + a","**quite a** long nap",1],["a + fairly, pretty","**a pretty** long nap",0]]},u:"Quite goes before a. Fairly and pretty go after it.",e:"She [had] **quite a** long nap."}],
  pt:"bem engraçado = pretty funny · meio lento = rather slow · uma peça bem longa = quite a long play",
  bad:["It was quite good play.","It was "+Y("quite a")+" good play."],
  tip:'In Portuguese, we say “uma peça bem longa”. In English, '+Y("quite")+' comes before '+Y("a")+': '+Y("quite a")+' long play.',
  qs:[["The woman next to you had ___ long nap.",["quite a","quite","fairly a"]],["The second half was ___ slower than the first.",["rather","fairly","pretty"]],["“The detective was only fairly convincing.” What does it mean?",["He was acceptable.","He was excellent.","He was terrible."]]]};
 GXWHY[ID]=[
  {x:["She suggested me to wait","He apologised by shouting"],pt:["Ela [me sugeriu esperar].","Ele [pediu desculpas por gritar]."],en:["She [suggested waiting].","He [apologised for shouting]."],tip:"Learn each verb with its pattern."},
  {x:["Is said that she is rich","She is said that is rich"],pt:["[Dizem que] ela é rica."],en:["[It is said that] she is rich.","She [is said to be] rich."],tip:"The sentence needs a subject: It, or the person."},
  {x:["I can't put up it with","I'm looking forward to see you"],pt:["Eu não [aguento isso].","[Não vejo a hora de te ver]."],en:["I can't [put up with it].","I'm [looking forward to seeing] you."],tip:"The object goes after the third part. A verb there takes -ing."},
  {x:["It was quite long play","It was fairly a long play"],pt:["Foi [uma peça bem longa]."],en:["It was [quite a long] play.","It was [a fairly long] play."],tip:"Quite goes before a. Fairly and pretty go after it."}];
 LESSON_GAME[ID]=["tennis","race","hoops","darts"];
 if(window.REVX)REVX[ID]=[["b2-4","This time tomorrow, we ___ over the Atlantic.|will be flying|will have fly|are fly"],["b2-3","I must get my glasses ___ before the trip.|repaired|repair|repairing"],["b2-2","If I ___ the truth, I wouldn't have shouted.|had known|would have known|have known"],["b2-1","My cousin, ___ voice is amazing, is in the play too.|whose|who|which"]];
})();
