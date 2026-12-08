/* c1-4 Say it formally · c1-5 Reading between the lines · c1-6 The C1 Advanced exam: one point per lesson, hand-made pieces, spiral retakes (no new lessons) */
(function(){
 var Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},MU=function(s){return '<span style="color:var(--muted)">'+s+'</span>'},SP=function(s){return '<span>'+s+'</span>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  vis=function(al,h){return '<div role="img" aria-label="'+al+'" class="gsvis">'+h+'</div>'},
  REM="Do you remember?",WD=function(n){return ["Warm-up: you remembered Lesson "+n,"Aquecimento: você relembrou a Lesson "+n]},
  PP=["\\b(could|should|might|needn't|shouldn't|must|would)(n't)?\\s+have\\s+(went|did|saw|ate|took|wrote|came|forgot|broke|spoke|gave|knew)\\b","After a modal + have, use the participle: should have gone, could have done.","Depois de modal + have, use o particípio: should have gone, could have done."],
  exp1=function(id,L){var k=L.map(function(x){return x.split("|")[1]});EXP[id]=L.concat(EXP[id].filter(function(x){return k.indexOf(x.split("|")[1])<0}))};

 /* =====================  c1-4  ===================== */
 (function(){
 var id="c1-4",I=INPUT2[id],m=mod(id),G=GSL[id],F="Formal register: verbs, nouns and impersonal structures",E="Essay language: opinion, linking and concession",P="Report and proposal language";
 m.g="Formal verbs and impersonal structures · essay language · reports and proposals";
 m.sit.pic="📝🧑‍🏫🎩";

 /* ---------- Lesson 1 · the essay clinic: formal register only (retake: the way in which…) ---------- */
 I.grN=1;
 I.conv=[
  ["them","Right, your draft opens with “I think social media is bad.” It's clear, but it reads like a text message.",""],
  ["me","Fair enough. Maybe: “**It is widely believed that** social media **harms** young people.”",""],
  ["them","Much better. That's impersonal. Now, paragraph two: “Schools should get rid of phones.”",""],
  ["me","Ah, a phrasal verb. Let me try one precise verb: “Schools should **eliminate** phones.”",""],
  ["them","It's correct, but it sounds rather extreme. I'd go for “**restrict** the use of phones”. A good essay persuades; it doesn't shout.",""],
  ["me","Point taken. So “Lots of teens get stuff online” becomes “**A significant number of** teenagers **purchase** goods online.”",""],
  ["them","Lovely. And how would you upgrade “Phones have changed how we talk”?",""],
  ["me","“Phones have transformed **the way in which** we **communicate**.”",""],
  ["them","Very elegant! I can hardly believe it's the same writer.",""],
  ["me","Nor can I! Now the ending. “I think the government should look into it” sounds weak, doesn't it?",""],
  ["them","It isn't weak, just chatty. Ask yourself this: who's speaking in a formal essay?",""],
  ["me","Nobody, ideally. “**It could be argued that** the government should **investigate** the issue.”",""],
  ["them","Excellent. One last thing: I counted eleven contractions.",""],
  ["me","They'll be gone by tomorrow. Sorry, I mean they **will be gone** by tomorrow!",""]];
 I.brk=[0,5,9];
 I.convQs=[
  ["What are Helen and the student doing?",["Giving a draft a more academic tone.","Checking that the facts in a draft are true.","Deciding which side an essay should defend."],"gist","The ideas stay the same. They only change the register of the sentences."],
  ["Why does Helen prefer “restrict” to “eliminate”?",["It makes the claim more moderate.","It is a far more formal verb.","It corrects a grammar mistake."],"inference","“Eliminate” is correct and formal, but it sounds “rather extreme”. The problem is the tone."],
  ["What does Helen mean by “I can hardly believe it's the same writer”?",["The improvement is striking.","Somebody else may have helped.","The style changes too often."],"paraphrase","She is praising the new sentences, which sound very different from the first draft."],
  ["What does Helen think of the original ending?",["Its tone doesn't suit an essay.","Its argument isn't convincing.","Its message is hard to follow."],"feeling","She says that it isn't weak, just chatty. It sounds like a conversation."]];
 I.ans=[-1,4,8,11];
 I.text.body="**It is widely believed that** smartphones have become an obstacle to learning. **There is no denying that** constant notifications reduce concentration, and several studies suggest that students who **are permitted** to use phones in class **obtain** lower marks. A complete ban might seem unfair to families who **require** contact with their children, but this concern can be **addressed** by asking students to keep their phones in lockers. Technology can, of course, improve **the way in which** lessons are taught. Teachers, however, already have laptops and projectors at their disposal. **It could** therefore **be argued that** schools should **restrict** personal devices during lessons, as the benefits for concentration clearly **outweigh** the drawbacks.";
 I.textQs=[
  ["What is the writer's overall position?",["Limit phones in lessons, without a total ban.","Ban phones completely, as marks are falling.","Allow phones in class if the lesson needs them."],"gist","Phones stay in lockers during lessons, so it is a restriction and not a total ban."],
  ["Why does the writer mention lockers?",["To answer a worry that parents may have.","To suggest that phones are often stolen.","To complain that schools lack storage space."],"inference","Families may need contact with their children. The lockers are the answer to that worry."],
  ["Why does the writer mention laptops and projectors?",["To show that phones aren't essential in class.","To show that schools spend too much money.","To show that teachers need better training."],"inference","Technology can help, but teachers already have what they need without students' phones."],
  ["“at their disposal” means that teachers…",["have them available","must get rid of them","need permission to use them"],"vocab","At your disposal = available for you to use."],
  ["In the text, to address a concern means to…",["deal with it","talk about it in public","pretend it isn't there"],"vocab","Address a problem or a concern = do something about it."]];
 m.sit.turns=[
  ["Your essay starts with “I think social media is bad.” How could you start more formally?",["It could be argued that social media does more harm than good.","According to me, social media does more harm than good.","Is arguable that social media does more harm than good."],"Use an impersonal structure: It could be argued that… English needs the subject It."],
  ["Here you wrote “Lots of teens get stuff online.” Can you upgrade it?",["A significant number of teenagers purchase goods online.","A significant number of teenagers purchase for goods online.","Lots of significant teenagers purchase stuff online."],"Use a significant number of and purchase. Purchase takes the object directly."],
  ["“Phones have changed how we talk.” Is there a more formal version?",["Phones have transformed the way in which we communicate.","Phones have transformed the way which we communicate.","Phones have transformed the way how we communicate."],"In formal English, say the way in which + subject + verb."],
  ["And “The government should look into it”?",["The government should investigate the issue.","The government should investigate into the issue.","The government should look up the issue."],"Look into becomes one precise verb, investigate, with no preposition."]];
 if(typeof SITX!=="undefined"&&SITX[id])Object.assign(SITX[id],{b:["It could be argued that","A significant number of teenagers purchase","the way in which","investigate the issue"],
  pt:[["O seu texto começa com “Acho que as redes sociais são ruins.” Como começar de forma mais formal?","Pode-se argumentar que as redes sociais fazem mais mal do que bem."],["Aqui você escreveu “Um monte de adolescentes compra coisas online.” Dá para melhorar?","Um número significativo de adolescentes compra produtos online."],["“Os celulares mudaram o jeito como a gente conversa.” Existe uma versão mais formal?","Os celulares transformaram a maneira pela qual nos comunicamos."],["E “O governo devia ver isso”?","O governo deveria investigar a questão."]],
  q:["What changes in the student's sentences?",["The register","The opinion","The topic"]],
  rem:["Remember the writing tutor? “I think” became “It could be argued that…”, and “look into it” became “investigate the issue”. The idea is the same, but the register is formal.","Lembra da tutora de redação? “I think” virou “It could be argued that…”, e “look into it” virou “investigate the issue”. A ideia é a mesma, mas o registro é formal."]});
 m.build=["There is no denying that technology helps.","The palace is thought to be haunted.","Visitors are requested to remain silent.","The causes of the fire are being investigated."];
 WV[id]=WV[id].map(function(x){return /\|concession\|/.test(x)?"🗣️|persuade||to make someone agree with you by giving good reasons":x});
 exp1(id,["c|Fair enough.|You accept what someone has said.|Justo. Tudo bem.|Fair enough. I'll rewrite it.","c|Point taken.|You accept a criticism or a suggestion.|Entendi, você tem razão.|Point taken. I'll be more careful next time."]);
 Object.assign(G[F],{
  story:'Your essay '+R("begins")+': “I think social media is bad.” With Helen, it '+R("becomes")+': “'+Y("It is widely believed that")+' social media '+Y("harms")+' young people.” And “how we talk” '+R("turns into")+' “'+Y("the way in which")+' we communicate”.',
  qs:[["Formal: “The council will ___ the complaint.” (look into)",["investigate","investigate into","look over"]],["Which opening is best for a C1 essay?",["It is widely believed that…","I think that everybody knows…","Lots of people reckon…"]],["Why does Helen change “eliminate” to “restrict”?",["It sounds too extreme.","It sounds too informal.","It needs a preposition."]]]});
 GRSET(id,F,{form:[["phrasal verb → one verb","The meeting was postponed. (put off)"],["everyday → formal","Tickets may be purchased online. (bought)"],["no preposition","Please contact the office. We will investigate the issue."],["impersonal","It could be argued that fees are too high."],["the way in which","Phones have changed the way in which we communicate."],["no contractions","It is not known whether the shop will reopen."]]});

 /* ---------- Lesson 2 · an email to the council: essay language (retake: have the lights repaired) ---------- */
 Object.assign(I.l2,{
  sit:Object.assign({},I.l2.sit,{pic:"📚✉️🏛️"}),
  warmLabel:REM,warmDone:WD(1),
  warm:[
   ["Formal notice: “The final match has been ___ until Sunday.” (put off)",["postponed","postponed off","put back on"],"recall","Put off becomes one formal verb, postpone, with no extra word."],
   ["Essay: “___ that regular sleep improves memory.”",["It is widely believed","Is widely believed","It widely believes"],"recall","The impersonal structure needs It and a passive: It is widely believed that…"],
   ["Essay: “Cars have shaped the way ___ cities are built.”",["in which","which","on which"],"recall","In formal English, say the way in which + subject + verb."],
   ["Formal email: “Please ___ our office before noon.”",["contact","contact with","contact to"],"recall","Contact takes the object directly, with no preposition."]],
  conv:[
   ["them","Right, let's see your notes. “The council wants to close the library early. Terrible idea! What are they thinking?”",""],
   ["me","I know. I was a bit angry when I wrote that.",""],
   ["them","A bit? You've underlined it three times! So how would you open a formal email?",""],
   ["me","“I am writing to express my concern about the proposed reduction in opening hours.”",""],
   ["them","Much better. And “They want to save money, I get it”?",""],
   ["me","“**While I appreciate that** the council needs to reduce costs, …”",""],
   ["them","A nice concession. Now they're listening, so hit them with your argument.",""],
   ["me","“… **I would argue that** closing at five would disproportionately affect students and working families.”",""],
   ["them","Excellent. You've gone from furious to reasonable in a single sentence!",""],
   ["me","There's more. “**Furthermore**, a significant number of residents rely on the library after work.”",""],
   ["them","Good. And what's this at the bottom? “Somebody fix those lights!”",""],
   ["me","Ah, yes. “**In addition**, I would be grateful if you could have the lights in the car park repaired.”",""],
   ["them","So they're trying to save money, and you're asking them to spend it? That's bold. I like it! How will you finish?",""],
   ["me","“**On balance**, the benefits of the library clearly outweigh the costs.” Let them argue with that!",""]],
  brk:[0,4,9],
  convQs:[
   ["What are you and Ruth doing?",["Turning a complaint into a persuasive email.","Working out how the council could save money.","Checking an email that the council has sent you."],"gist","The notes are angry. Together you turn them into a formal email with clear arguments."],
   ["What does Ruth suggest when she says “A bit?”",["Your notes sound far angrier than you admit.","Your notes are much shorter than they should be.","Your notes are too polite for such a bad idea."],"inference","You say “a bit angry”, but you've underlined the words three times."],
   ["Why do you mention the council's costs?",["To make the council open to your argument.","To prove that the council has no other choice.","To offer the council a cheaper solution."],"inference","It's a concession. First you recognise their reason. “Now they're listening”, says Ruth."],
   ["How does Ruth react to the request about the lights?",["She finds it daring, given the situation.","She finds it rude and wants you to cut it.","She finds it unnecessary, as the lights work."],"feeling","The council wants to save money, and you ask for more. She calls it bold, and she likes it."]],
  ans:[-1,2,7,12],
  nuT:E,nuLabel:"Grammar for the task",nuEx:{},
  cans:[["I can write a formal email that complains politely and persuasively.","Eu sei escrever um e-mail formal que reclama com educação e poder de persuasão."],["I can make a concession before my main argument: While I appreciate that…","Eu sei fazer uma concessão antes do meu argumento principal: While I appreciate that…"],["I can link my arguments and conclude: Furthermore…, On balance…","Eu sei ligar os meus argumentos e concluir: Furthermore…, On balance…"]],
  need:[
   ["\\bwriting (to|regarding|about|with regard|in (response|connection|relation))\\b|\\bi (would like|wish|want) to\\b","Say why you are writing: I am writing to express my concern about…","Diga por que você está escrevendo: I am writing to express my concern about…"],
   ["\\b(while|whilst|although|though|admittedly|despite|in spite of|whereas|granted|however|nevertheless|nonetheless)\\b|\\bi (do )?(appreciate|understand|recognise|recognize|accept)\\b","Use a concession: While I appreciate that…, I would argue that…","Use uma concessão: While I appreciate that…, I would argue that…"],
   ["\\b(grateful|appreciate|could you|would you|look forward|kindly|request|ask you)\\b","Make a polite request: I would be grateful if you could… I look forward to hearing from you.","Faça um pedido educado: I would be grateful if you could… I look forward to hearing from you."]],
  prac:[
   ["___ I understand why fares have gone up, the service has not improved.",["While","Despite","However"],"grammar","While + subject + verb makes a concession in one sentence. Despite needs a noun or -ing."],
   ["Online courses are flexible. ___, they are often cheaper than traditional ones.",["Furthermore","Although","Despite"],"grammar","Furthermore adds a second argument at the beginning of a new sentence."],
   ["___ her lack of experience, she was offered the post.",["Despite","Although","Despite of"],"grammar","Her lack of experience is a noun phrase, so use Despite, without of."],
   ["Which sentence gives an opinion in a formal essay?",["I would argue that homework is useful.","According to me, homework is useful.","I reckon homework is pretty useful."],"grammar","I would argue that… is formal. According to is for other people's opinions."],
   ["The scheme has some risks. ___ balance, however, it deserves support.",["On","In","By"],"grammar","On balance = after considering both sides."],
   ["The council has agreed to have the street lights ___.",["repaired","to repair","repairing"],"grammar","Other people will do the job: have + object + participle."],
   ["Formal email: “I am writing to ___ a copy of the report.”",["request","request for","ask"],"grammar","Request takes the object directly. With ask, you need for."]]});
 Object.assign(G[E],{
  story:'The council '+R("wants")+' to close your library early. You '+R("write")+': “'+Y("While I appreciate that")+' costs must go down, '+Y("I would argue that")+' families would suffer. '+Y("Furthermore")+', many residents come after work. '+Y("On balance")+', the benefits outweigh the costs.”',
  leg:leg("Pink = the verbs in the story","Yellow = opinion, linking and concession"),
  uses:[
   {n:"Opinion",v:{sc:[["I think",1],["In my view",2,1],["I would argue",3,1]]},u:"Use more than one formal way to give your opinion.",e:"[In my view], cities should ban cars from the centre."},
   {n:"Concession",v:{s:[["While I appreciate…","n"],["I would argue…","k"]],ar:true},u:"Admit the other side first, then disagree.",e:"[While] cars are convenient, [I believe] they harm cities."},
   {n:"Linkers have their own grammar",v:{two:[["However,","new sentence"],["Although","subject + verb"],["Despite","noun",1]]},u:"Check what comes next. Despite also takes -ing.",e:"[Despite] the cost, the library must stay open."}],
  ex:[Y("Furthermore")+", many residents come after work.",Y("On balance")+", the benefits outweigh the costs."],
  tip:"According to is for other people: According to the council, costs are rising. For your own opinion, say "+Y("In my view")+" or "+Y("I would argue that")+".",
  qs:[["“___ I appreciate the need to save money, this plan is unfair.”",["While","Despite","However"]],["Which is a formal way to give your opinion?",["I would argue that…","According to me…","For my opinion…"]],["Why do you mention the council's costs in the email?",["To concede a point first.","To ask for a discount.","To end the email politely."]]]});
 GRSET(id,E,{pt:"No essay do C1, a variedade conta na nota de Language, e os conectivos contam na de Organisation: vários jeitos de opinar (in my view, I would argue that), conectivos escolhidos pela função e uma concessão antes de discordar (While some argue…).",form:[["opinion","In my view, the plan will work. I would argue that it is necessary."],["add","Furthermore, it is cheap. In addition, it saves time."],["contrast","It is cheap. However, it is slow. Although it is cheap, it is slow."],["despite","Despite the cost, the project was approved."],["concession","While some argue that it is a waste of time, I believe it is worth it."],["result and conclusion","As a result, many students sleep less. On balance, the risks are greater."]]});

 /* ---------- Lesson 3 · a proposal: report language (retake: suggested adding, objected to paying) ---------- */
 var U=I.l3.nu;delete I.l3.nu;
 GRADD(id,2,{t:P,
  use:"A report or a proposal has headings and sounds impersonal. First give the aim, then describe the situation, and finish with recommendations. A report looks at what exists. A proposal argues for a change.",
  pt:U.pt,
  form:[["the aim","The aim of this proposal is to suggest a new study room."],["the situation","At present, there is nowhere quiet to study."],["impersonal evidence","It has been noted that the room is noisy."],["numbers in words","The majority of members cycle to the centre."],["recommend + that + base verb","It is recommended that the centre open at weekends."],["suggest + -ing","I would suggest installing more sockets."]],
  ex:["The aim of this report is to evaluate the new canteen.","It is recommended that the centre open at weekends.","I would suggest installing more sockets."],
  bad:["I would suggest to install more sockets.","I would suggest installing more sockets."],
  warn:["After suggest and recommend, use **-ing** (I suggest **opening** earlier) or **that + person + base verb** (I suggest that the centre **open** earlier)."]},
  [[["Say the **aim** and the **situation** without I.",["**The aim of this report is to** assess the café.","**It has been noted that** the queue is long."]],["Recommend with **that + base verb** or **-ing**.",["It is recommended **that** the café **open** earlier.","I would suggest **hiring** more staff."]]],
   {tips:["The base verb never changes after it is recommended that: the room be moved, the café open.","After suggest, use -ing, not to: I would suggest creating a quiet room.","Change I can't stand the noise into It has been noted that the room is noisy."],
    tl:[["O objetivo deste relatório é…","The aim of this report is to…"],["Atualmente…","At present…"],["Recomenda-se que a sala seja transferida.","It is recommended that the room be moved."]],
    note:"Portuguese says recomenda-se que a sala seja… English uses the base verb: It is recommended that the room be…"},
   "AIM → SITUATION → IT IS RECOMMENDED THAT + base verb.","The aim of this,At present,It has been noted,The majority of,It is recommended that,suggest",["O objetivo deste relatório é|The aim of this report is to","Atualmente|At present","Recomenda-se que|It is recommended that"],null]);
 G[P]={
  story:'Your notes '+R("say")+': “I can\'t stand the noise!” Paul '+R("wants")+' no diary, so you '+R("write")+': “'+Y("It has been noted that")+' noise makes it difficult to concentrate. '+Y("It is recommended that")+' the room '+Y("be moved")+' upstairs.”',
  leg:leg("Pink = the verbs in the story","Yellow = report and proposal language"),
  vis:vis("The parts of a proposal: introduction, the aim of this proposal is to; current situation, at present and it has been noted that; recommendations, it is recommended that",MU("¶ 1")+Y("aim")+SP("The aim of this proposal is to…")+MU("¶ 2")+Y("situation")+SP("At present, … It has been noted that…")+MU("¶ 3")+Y("advice")+SP("It is recommended that…")),
  rule:"Use impersonal phrases for the aim, the situation and what should happen next.",
  uses:[
   {n:"Say it without I",v:{s:[["I hate the noise","n"],["It has been noted that…","k"]],ar:true},u:"Describe the situation, not your feelings.",e:"[At present], there is nowhere quiet to study."},
   {n:"Recommend: that + base verb",v:{s:[["It is recommended that","k"],["the room","n"],["be moved","v"]],note:"also: that the café open earlier"},u:"The verb after that stays in the base form.",e:"It is [recommended that] the library [open] on Sundays."},
   {n:"Report or proposal?",v:{two:[["report","what exists now"],["proposal","what should change",1]]},u:"A report looks at a situation. A proposal argues for a change.",e:"[The aim of this report is to] describe the new service."}],
  form:["It is recommended that the room "+Y("be moved")+".","that + base verb","I would suggest "+Y("moving")+" the room.","suggest + -ing"],
  ex:[Y("The majority of")+" those asked would come after school.","It is recommended that more sockets "+Y("be installed")+"."],
  bad:["I would suggest to install more sockets.","I would suggest "+Y("installing")+" more sockets."],
  tip:"Never put to + verb right after "+Y("suggest")+" or "+Y("recommend")+". Use "+Y("-ing")+", or "+Y("that")+" + person + base verb: I suggest that the centre "+Y("open")+" earlier.",
  qs:[["It is recommended that the gym ___ at six.",["open","to open","opening"]],["Which sentence suits a proposal?",["It has been noted that the room is noisy.","I can't stand the noise in that room.","That room is way too noisy for me."]],["In the proposal, what should happen to the study room?",["It should move upstairs.","It should close at six.","It should join the gym."]]]};
 Object.assign(I.l3,{
  sit:Object.assign({},I.l3.sit,{pic:"📋🤫💡"}),
  warmLabel:REM,warmDone:WD(2),
  warm:[
   ["___ some people find the rules strict, they keep everyone safe.",["While","Despite","However"],"recall","While + subject + verb makes a concession. Despite needs a noun or -ing."],
   ["Which sentence gives an opinion in a formal essay?",["In my view, the tax is unfair.","According to me, the tax is unfair.","On my view, the tax is unfair."],"recall","Say In my view. According to is for other people."],
   ["The old hall is damp. ___, its roof leaks.",["Moreover","Although","Despite"],"recall","Moreover adds another argument at the beginning of a new sentence."],
   ["___ several delays, the bridge opened in May.",["Despite","Although","However"],"recall","Several delays is a noun phrase, so use Despite."]],
  conv:[
   ["them","So, we've got a small budget for next year, and we're asking members for proposals. Fancy writing one?",""],
   ["me","Definitely. I've been thinking that our teenagers need a proper quiet study room.",""],
   ["them","Interesting. But the board gets dozens of these, so your first line should say exactly what yours is for.",""],
   ["me","“**The aim of this proposal is to** suggest how the budget could benefit young members.”",""],
   ["them","Spot on. Next, the current situation. What's wrong with the room we've got?",""],
   ["me","It's right next to the gym, and I can't stand the noise! There's nowhere to charge a laptop, either.",""],
   ["them","Fine, but the board doesn't want your diary.",""],
   ["me","Right. “**At present**, the only free room is next to the gym. **It has been noted that** noise makes it difficult to concentrate.”",""],
   ["them","Better. And will people actually use a new one? That's the first thing they'll ask.",""],
   ["me","I did a survey. “**The majority of** those asked were in favour. Several suggested adding a booking system, although two objected to paying for desks.”",""],
   ["them","They won't have to. There are ten in the basement that nobody's touched for years! So, your recommendation?",""],
   ["me","“**It is recommended that** the room **be moved** upstairs and that more sockets **be installed**.”",""],
   ["them","“Be moved”? Very elegant. The board will think I wrote it!",""]],
  brk:[0,4,8],
  convQs:[
   ["What is Paul doing?",["Helping a member to make a good case.","Explaining why an idea costs too much.","Asking a member to organise a survey."],"gist","The member wants a study room, and Paul helps to turn the idea into a formal proposal."],
   ["Why does Paul say that the board gets dozens of proposals?",["To stress that the purpose must be clear at once.","To warn that the budget has nearly been spent.","To hint that other members had the idea first."],"inference","The board reads a lot of them, so the first line must say what this one is for."],
   ["“The board doesn't want your diary.” What is Paul's advice?",["Leave your personal feelings out.","Keep the text as short as you can.","Don't write about the past."],"paraphrase","A diary is personal, and a proposal is impersonal. “I can't stand the noise” has to change."],
   ["What does Paul think about the two objections?",["They are easy to solve.","They should be left out.","They will worry the board."],"inference","Nobody will have to pay for desks, because there are already ten in the basement."]],
  ans:[-1,2,7,10],
  nuT:P,nuLabel:"Grammar for the task",nuEx:{},
  prodIntro:["Write three sections: Introduction (the aim), Current situation (impersonal, with evidence) and Recommendations. Use a formal register with no contractions.","Escreva três seções: Introduction (o objetivo), Current situation (impessoal, com um dado) e Recommendations. Use registro formal, sem contrações."],
  need:[
   ["\\b(aim|purpose|objective|goal)s? of (this|the|my) (proposal|report)\\b|\\bthis (proposal|report) (aims|sets out|seeks|suggests|outlines|presents|describes|recommends|proposes|is intended)\\b","Give the aim: The aim of this proposal is to…","Diga o objetivo: The aim of this proposal is to…"],
   ["\\b(it|this) (has been|is|was|had been) (\\w+ly )?(noted|found|reported|observed|suggested|said|estimated|shown|felt|believed)\\b|\\b(the majority|most|a number|many|a third|a quarter|half|over half|\\d+ ?%|per cent) of\\b|\\b(at present|currently|survey\\w*|according to|figures|data|evidence|statistics|per cent)\\b|\\d+ ?%","Be impersonal and give evidence: It has been noted that… The majority of students…","Seja impessoal e traga um dado: It has been noted that… The majority of students…"],
   ["\\b(recommend\\w*|suggest\\w*|propose\\w*|should( \\w+)? be|advisable)\\b","Recommend something: It is recommended that… I would suggest + -ing.","Recomende algo: It is recommended that… I would suggest + -ing."]],
  prac:[
   ["The aim of this report is ___ the new timetable.",["to assess","assess","for assess"],"grammar","Use the aim of this report is to + verb."],
   ["It is recommended that the café ___ earlier on weekdays.",["open","to open","opening"],"grammar","After it is recommended that, use the base verb."],
   ["I would suggest ___ a second entrance.",["building","to build","build"],"grammar","Use suggest + -ing, never suggest to."],
   ["Which sentence suits a report?",["It has been noted that the lift is often out of order.","I'm fed up with that lift, because it's always broken.","That lift never works, and everybody hates it."],"grammar","A report is impersonal. It describes the problem without I and without emotion."],
   ["___ present, visitors have nowhere to leave their bicycles.",["At","In","On"],"grammar","At present = now, in formal English."],
   ["Several residents objected ___ higher fees.",["to paying","to pay","paying"],"grammar","Object to + -ing. Here to is a preposition."],
   ["One member suggested ___ the hall for concerts.",["using","to use","us to use"],"grammar","Use suggest + -ing to report an idea."]]});
 GR[id].qc=[["Please ___ the office for details.",["contact","contact with","contact to"]],["The internet has changed the way ___ people work. (formal)",["in which","which","on which"]],["___, it is a positive change.",["In my view","According to me","For my opinion"]],["___ studying hard, he failed.",["Despite","Despite of","However"]],["It is recommended that the pool ___ earlier.",["open","to open","opening"]],["I would suggest ___ another survey.",["carrying out","to carry out","carry out"]]];
 CAN[id]="make a text sound formal with precise verbs and impersonal structures: It could be argued that…";
 if(typeof PTX_CAN!=="undefined"&&PTX_CAN[id])PTX_CAN[id]="Eu consigo deixar um texto formal com verbos precisos e estruturas impessoais: It could be argued that…";
 I.l3.checks.forEach(function(c){if(/suggested\|recommend/.test(c[0]))c[0]="\\b(suggest|recommend)(s|ed)?\\s+to\\s+[a-z]+|\\bsuggest(s|ed)?\\s+(you|him|her|them|us)\\s+to\\s+[a-z]+"});
 /* the note about "I suggest that he be" belongs to the report lesson, not to mixed conditionals */
 if(typeof USUK!=="undefined"&&USUK["c1-2"]){var sj=USUK["c1-2"].filter(function(n){return /subjunctive/.test(n.en)});USUK["c1-2"]=USUK["c1-2"].filter(function(n){return sj.indexOf(n)<0});sj.forEach(function(n){n.pt=/^report/i});USUK[id]=(USUK[id]||[]).concat(sj)}
 STAGS[id]+=" report proposal relatório proposta recomendação it is recommended that";
 })();

 /* =====================  c1-5  ===================== */
 (function(){
 var id="c1-5",I=INPUT2[id],m=mod(id),G=GSL[id],C="Criticism with modals",A="Annoyance: will keep, always, would",S="Asking and softening with tact",K="Cleft sentences: It was… who · What I need is…",RG="Regret and hesitation (attitude questions in the exam)";
 m.g="Criticism · annoyance · tact · cleft sentences · regret and hesitation";
 m.sit.pic="📊😬📞";
 GRMOVE(id,K,3);GRMOVE(id,RG,4);

 /* ---------- Lesson 1 · a tense meeting: criticism with modals only ---------- */
 I.grN=1;delete I.grQ;
 I.conv=[
  ["them","Look, I'm sorry about the report. I know it's a week late. I had a lot on.",""],
  ["me","I understand, Mark, but you **could have told** me. I found out from the client!",""],
  ["them","Ouch. In hindsight, I **should have said** something earlier.",""],
  ["me","She called me at seven this morning. She **might have waited** until I'd had my coffee!",""],
  ["them","She says everything's urgent. Shall we wait until the figures are ready?",""],
  ["me","No, silence is worse. Send her something brief today, even if it's only two lines.",""],
  ["them","I'm in two minds about that. What if she asks for the charts? I've spent three nights on them.",""],
  ["me","Three nights? You **needn't have done** them all yourself! Half of them were in the shared folder. I sent you the link last month.",""],
  ["them","Oh no. I **should have read** your email.",""],
  ["me","Well, I **could have called** you, too. Let's learn from it.",""],
  ["them","Deal. I'll write to her now. Is there anything else I've done wrong?",""],
  ["me","Just one thing. You **shouldn't have given** her my mobile number!",""]];
 I.brk=[0,4,8];
 I.convQs=[
  ["What is the conversation mainly about?",["A problem that better communication would have avoided.","A client who has found mistakes in some important figures.","A colleague who refuses to help with an urgent report."],"gist","Nobody told the others what was going on: not about the delay, and not about the charts."],
  ["What annoys the speaker most about the delay?",["Hearing about it from somebody else.","Having to finish the report alone.","Being blamed for it by the client."],"inference","“You could have told me” criticises what Mark didn't do. The client broke the news."],
  ["What do we learn about the charts?",["Some of Mark's work was unnecessary.","Mark was told to do them by himself.","The client has already received them."],"inference","Needn't have done = he did it, but there was no need. Half of them already existed."],
  ["The speaker accepts a small part of the blame.",["True","False","The text doesn't say"],"tfng","“I could have called you, too” is self-criticism."]];
 I.ans=[-1,3,7,9];
 I.text.body="Dear Jo, My flatmate used my laptop last week without telling me. She **might have asked** first! When I mentioned it, she just laughed, so I went to my room and said nothing. Then I went away for a few days, and she let my plants die. She **could** at least **have said** sorry. I'm fond of her, but I'm losing patience. — Tired in Leeds\n\nDear Tired, Sharing a home is never easy. You **could have agreed** on some house rules when she moved in, but it isn't too late. And you **shouldn't have gone** quiet when she laughed. She probably thought that you didn't mind! Choose a calm moment and sort it out together. Say what happened and how you felt, and avoid “You never…” or “You always…”, which sound like an attack. — Jo";
 I.textQs=[
  ["What is the reader's main problem?",["A flatmate who treats other people's things carelessly.","A flatmate who has broken a laptop and won't pay for it.","A flatmate who wants to change the rules of the house."],"gist","The laptop and the plants show the same problem: she doesn't respect other people's things."],
  ["How does the reader feel about the flatmate?",["Still fond of her, but less and less patient.","Angry enough to ask her to leave the flat.","Amused by her, but worried about the laptop."],"feeling","The reader is fond of her, but is losing patience."],
  ["Why does Jo criticise the reader's silence?",["The flatmate may have misread it.","The flatmate needed some advice.","The flatmate was trying to say sorry."],"inference","Jo says that she probably thought the reader didn't mind."],
  ["Why should the reader avoid “You never…”?",["It puts people on the defensive.","It makes a short talk too long.","It isn't true in this situation."],"inference","It sounds like an attack, so the other person starts to defend herself."],
  ["“sort it out” in the text means…",["solve the problem","clean the kitchen","share the costs"],"vocab","Sort something out = deal with a problem successfully."]];
 m.sit.turns=[
  ["Sorry, the report is a week late. I had a lot on.",["You could have let me know earlier.","You could let me know earlier last week.","You could have let me knew earlier."],"To criticise the past, use could have + participle."],
  ["I know. And the client was really upset.",["You should have called her straight away.","You should had called her straight away.","You should have call her straight away."],"After should, use have + participle: should have called."],
  ["I did all forty charts by hand, too. It took me three nights!",["You needn't have done that. We've got a program for it.","You needn't to have done that. We've got a program for it.","You needn't had done that. We've got a program for it."],"Needn't have + participle = you did it, but it wasn't necessary."],
  ["Nobody told me about the program!",["You're right. Someone might have mentioned it.","You're right. Someone might mentioned it.","You're right. Someone might has mentioned it."],"Might have + participle criticises what someone didn't do."]];
 if(typeof SITX!=="undefined"&&SITX[id])Object.assign(SITX[id],{b:["You could have let me know","You should have called","You needn't have done","Someone might have mentioned"],
  pt:[["Desculpe, o relatório está uma semana atrasado. Eu estava com muita coisa.","Você podia ter me avisado antes."],["Eu sei. E a cliente ficou bem chateada.","Você devia ter ligado para ela na hora."],["Ainda fiz os quarenta gráficos à mão. Levei três noites!","Não precisava ter feito isso. A gente tem um programa para isso."],["Ninguém me falou do programa!","Você tem razão. Alguém podia ter comentado."]],
  q:["Which part of the colleague's work was unnecessary?",["Doing the charts by hand","Calling the client","Writing the report"]],
  rem:["Remember the late report? “You could have let me know” criticises what the colleague didn't do. “You needn't have done that” is about something that wasn't necessary.","Lembra do relatório atrasado? “You could have let me know” critica o que o colega não fez. “You needn't have done that” fala de algo que não era necessário."]});
 m.build=["You might have warned us.","You needn't have ironed my jeans.","He ought to have thanked his hosts.","You shouldn't have posted that photo of me."];
 WV[id]=["🔙|in hindsight||thinking about it now, after it has happened","🗂️|have a lot on||to be very busy with many tasks","📊|figures||numbers, especially in a report or a set of results","🤔|be in two minds||to be unable to decide what to do","✂️|brief||short, using only a few words","📈|chart||a drawing that shows information clearly, often in a report","📁|shared folder||a place on a computer where a team keeps its files","🧩|sort something out||to deal with a problem successfully","😮‍💨|lose patience||to start to feel angry about something that goes on for too long","🏠|house rules||what people who live together agree to do or not to do"];
 exp1(id,["c|I had a lot on.|You were very busy.|Eu estava com muita coisa para fazer.|Sorry I didn't reply. I had a lot on last week.","c|Let's learn from it.|You accept a mistake and look forward.|Vamos aprender com isso.|We were late, but let's learn from it."]);
 Object.assign(G[C],{
  story:'Mark '+R("delivered")+' the report a week late, and you '+R("found out")+' from the client. “You '+Y("could have told")+' me,” you say. He also '+R("did")+' all the charts alone. “You '+Y("needn't have done")+' that. Half of them were in the shared folder!”',
  qs:[["Mark didn't warn you. “You ___ me!”",["could have told","could tell","must have told"]],["Half the charts already existed. “You ___ them all yourself.”",["needn't have done","didn't need do","mustn't have done"]],["“She might have waited until I'd had my coffee!” What happened?",["She called too early.","She didn't call.","She called after breakfast."]]]});
 GRSET(id,C,{form:[["could have · might have","You could have told me! You might have asked first!"],["should have · shouldn't have","You should have called. You shouldn't have said that."],["needn't have","You needn't have shouted. I was next to you."],["with at least","She could at least have said sorry."]]});

 /* ---------- Lesson 2 · a tense moment at home: annoyance ---------- */
 Object.assign(I.l2,{
  sit:{t:"A tense moment at home",en:"Your flatmate Olly keeps leaving dirty dishes in the sink. Tonight you finally talk about it. You want to stay calm.",pt:"O Olly, que mora com você, vive deixando louça suja na pia. Hoje vocês finalmente conversam sobre isso. Você quer manter a calma.",pic:"🍽️😤🏠"},
  warmLabel:REM,warmDone:WD(1),
  warm:[
   ["That film was awful. You ___ me!",["could have warned","could warn","must have warned"],"recall","To criticise what someone didn't do, use could have + participle."],
   ["It was sunny all day. We ___ our umbrellas.",["needn't have taken","needn't take","mustn't have taken"],"recall","We took them, but there was no need: needn't have + participle."],
   ["You might ___ before you came in!",["have knocked","knocked","had knocked"],"recall","After might, use have + participle to criticise the past."],
   ["I'm sorry. I ___ at you yesterday.",["shouldn't have shouted","shouldn't shout","mustn't have shouted"],"recall","It was a mistake in the past: shouldn't have + participle."]],
  conv:[
   ["them","Hi! You look serious. Is everything OK?",""],
   ["me","Not really, Olly. The sink's full again. You **will keep leaving** your dishes there!",""],
   ["them","Sorry, I was going to do them tomorrow morning.",""],
   ["me","You**'re always saying** that! And then I end up washing them.",""],
   ["them","Well, you needn't have done them. I'd have got round to it.",""],
   ["me","When? The kitchen smelt awful. You could at least have rinsed the pans.",""],
   ["them","OK, that's fair. I've had a crazy week, though.",""],
   ["me","I know. I just **wish you'd tell** me when you're too busy.",""],
   ["them","You're right, and I will. My brother says I'm the messiest person alive.",""],
   ["me","Well, he **would say** that! Isn't he the one who keeps his bike in the bath?",""],
   ["them","That's him. And he**'s always telling** me to grow up!",""],
   ["me","Then show him. Wash the pans, take a photo and send it to him!",""]],
  brk:[0,4,8],
  convQs:[
   ["What is the conversation mainly about?",["A habit that one person can't stand any more.","A week that was too busy for both of them.","A brother who never helps with the housework."],"gist","Olly leaves his dishes in the sink again and again."],
   ["What does “You're always saying that!” suggest?",["Olly rarely keeps this promise.","Olly usually washes up at night.","Olly has never said sorry before."],"inference","He always says he'll do them later, but the speaker ends up washing them."],
   ["Why does Olly say “you needn't have done them”?",["In his view, there was no hurry.","He had already washed the pans.","He wants to thank his flatmate."],"inference","He was planning to do them later, so in his opinion it wasn't necessary."],
   ["Why does the speaker mention the bike in the bath?",["To hint that the brother is no tidier.","To explain why the bath is so dirty.","To suggest a better place for it."],"inference","The brother criticises Olly, but he has strange habits, too."]],
  ans:[-1,3,5,9],
  nuT:A,nuLabel:"New grammar in the story",nuEx:{},
  prodStep:"Your turn: three complaints",prodTitle:["Let off steam in three sentences","Desabafe em três frases"],prodIntro:["Think of people who share your home, your street or your office. Complain about them, but stay polite.","Pense em pessoas que dividem com você a casa, a rua ou o escritório. Reclame, mas com educação."],prodDone:["Real task: complain about annoying habits","Tarefa real: reclamar de hábitos irritantes"],prodUnit:["sentences","frases"],
  prod:[
   ["An annoying habit (will keep + -ing)","Um hábito irritante (will keep + -ing)","My neighbour will keep parking in front of my garage."],
   ["Another annoying habit (always + -ing)","Outro hábito irritante (always + -ing)","My colleagues are always talking loudly on the phone."],
   ["What you want someone to change (I wish you would / wouldn't)","O que você quer que alguém mude (I wish you would / wouldn't)","I wish my flatmate wouldn't play loud music after midnight."]],
  need:[
   ["\\b(will|'ll) (always )?(keep|insist on) (on )?\\w+ing\\b|\\bkeeps? (on )?\\w+ing\\b","Use will keep + -ing: My neighbour will keep parking in front of my garage.","Use will keep + -ing: My neighbour will keep parking in front of my garage."],
   ["(\\b(is|are|am|was|were)|'s|'re|'m) (always|constantly|forever|continually) \\w+ing\\b","Use always + -ing: My colleagues are always talking loudly.","Use always + -ing: My colleagues are always talking loudly."],
   ["\\b(wish(es)?|if only)\\b.*(\\b(would|wouldn't)\\b|'d\\b)","Use I wish + person + would or wouldn't.","Use I wish + pessoa + would ou wouldn't."]],
  checks:[
   ["\\bkeeps?\\s+to\\s+\\w+","Use keep + -ing: He will keep leaving the door open.","Use keep + -ing: He will keep leaving the door open."],
   ["\\bwish (you|he|she|they|we|it|people|my \\w+) (will|won't|don't|doesn't)\\b","After I wish, use would or wouldn't: I wish you wouldn't shout.","Depois de I wish, use would ou wouldn't: I wish you wouldn't shout."],
   ["(\\b(is|are|am)|'s|'re|'m) always (leave|talk|play|borrow|park|use|forget|shout|interrupt|complain|say|make|take|arrive|eat|lose)\\b","After always, use -ing for an annoying habit: He's always leaving the door open.","Depois de always, use -ing para um hábito irritante: He's always leaving the door open."]],
  prac:[
   ["He ___ my charger without asking. It's so annoying!",["'s always borrowing","'s always borrow","will always borrowing"],"grammar","For an annoying habit, use be + always + -ing."],
   ["The man at number six ___ his van across our drive.",["will keep parking","will keep to park","will keeps parking"],"grammar","Use will keep + -ing for something that happens again and again."],
   ["I wish you ___ with your mouth full.",["wouldn't talk","won't talk","don't talk"],"grammar","To ask someone to change, use I wish you would or wouldn't."],
   ["“My teacher thinks we need more homework.” “Well, she ___ think that, wouldn't she?”",["would","will","did"],"grammar","A stressed would means that this is typical of her."],
   ["Which speaker sounds annoyed?",["She's always phoning me at dinner time.","She always phones me at dinner time.","She's phoned me twice at dinner time."],"grammar","Always + -ing adds irritation. Always + present simple is only a fact."],
   ["We ___ to the station yesterday. The train was an hour late.",["needn't have run","needn't run","mustn't have run"],"grammar","We ran, but it wasn't necessary: needn't have + participle."],
   ["Sorry, I ___ call you last night, but I fell asleep.",["was going to","am going to","will have to"],"grammar","It was a plan that didn't happen: was going to."]],
  cans:[["I can complain about an annoying habit: He will keep interrupting me.","Eu sei reclamar de um hábito irritante: He will keep interrupting me."],["I can say that something is typical of a person: He would say that!","Eu sei dizer que algo é típico de uma pessoa: He would say that!"],["I can ask someone to change and keep the conversation calm: I wish you'd tell me.","Eu sei pedir que alguém mude e manter a conversa calma: I wish you'd tell me."]]});
 Object.assign(G[A],{
  story:'The sink is full again. “Olly, you '+Y("will keep leaving")+' your dishes there!” He '+R("says")+' he was going to wash them. “You'+Y("'re always saying")+' that!” Then he '+R("quotes")+' his brother, who keeps a bike in the bath. “He '+Y("would")+' say that!”',
  uses:[
   {n:"An annoying habit",v:{t:{now:250,r:[[30,230,6]],tx:[[130,24,"again and again!","cu-tr"]]}},u:"Use will keep + -ing or always + -ing for repeated actions.",e:"My neighbour [will keep playing] loud music at night."},
   {n:"Typical of them",v:{ic:"🙄",cap:"He **would** say that!"},u:"A stressed would means that it's typical of this person.",e:"She [would] say it's urgent. She says that about everything."},
   {n:"Please change!",v:{two:[["it happens","you shout"],["I'm fed up","I wish you **wouldn't**",1]]},u:"I wish you would or wouldn't asks for a change.",e:"I [wish you'd tell] me when you're busy."}],
  qs:[["The sink is full again. “You will keep ___ your dishes there!”",["leaving","leave","to leave"]],["Which sentence complains?",["You're always losing your keys!","You always lock the door at night.","You've lost your keys today."]],["“He would say that!” What does the speaker think of the brother's comment?",["It's typical of him.","It's a big surprise.","It's very useful advice."]]]});

 /* ---------- Lesson 3 · disagreeing with a plan: tact (retake: You wouldn't mind…, would you?) ---------- */
 Object.assign(I.l3,{
  sit:Object.assign({},I.l3.sit,{en:"In a team meeting, Ms Shaw proposes a four-day week with longer days. You have doubts. Then you write her a tactful email.",pic:"📅💼🤝"}),
  warmLabel:REM,warmDone:WD(2),
  warm:[
   ["The people upstairs ___ furniture at midnight!",["will keep moving","will keep to move","will keeping move"],"recall","For an annoying habit, use will keep + -ing."],
   ["I wish he ___ his phone off during dinner.",["would turn","will turn","turns"],"recall","To ask for a change, use I wish + person + would."],
   ["You ___ my name wrong! It's Elisa, not Elsa.",["'re always spelling","'re always spell","always are spell"],"recall","Always + -ing shows that the habit annoys you."],
   ["“Tom says it wasn't his fault.” “Well, he ___ say that, wouldn't he?”",["would","will","does"],"recall","A stressed would means that it's typical of Tom."]],
  conv:[
   ["them","So, that's the proposal: four longer days, and Fridays off. Any thoughts?",""],
   ["me","I can see the appeal. Who doesn't love a long weekend?",""],
   ["them","I can hear a “but” coming.",""],
   ["me","Well, **I'm not sure it's** the best option for the support team. Clients call us on Fridays, too.",""],
   ["them","We could have a small Friday rota.",""],
   ["me","That might work. **I'd have thought**, though, that ten-hour days would affect concentration.",""],
   ["them","Hmm. I take your point. What would you suggest?",""],
   ["me","**It might be worth trying** it for a month first and asking the clients for feedback.",""],
   ["them","A trial month. That's not a bad idea. You wouldn't mind putting it in writing, would you?",""],
   ["me","Not at all. And **I was wondering if you could** share the figures with the team.",""],
   ["them","Of course. **Would you mind sending** me your email on Friday?",""],
   ["me","On Friday? Oh. **I was hoping to** start my long weekend!",""],
   ["them","Nice try! So far, it's only a proposal.",""]],
  brk:[0,4,8],
  convQs:[
   ["What is the speaker's overall position?",["Open to the plan, but with reservations.","Against the plan, because of the clients.","In favour of the plan, starting right away."],"gist","The speaker sees the good side, raises two doubts and suggests a trial."],
   ["Why does the speaker mention the long weekend first?",["To show goodwill before raising a doubt.","To ask for more free time than the others.","To check that Fridays will really be free."],"inference","A tactful speaker starts with something positive. Ms Shaw can hear the “but” coming."],
   ["What does Ms Shaw show when she says “I take your point”?",["She accepts that the concern is reasonable.","She has decided to drop the whole idea.","She wants the speaker to be more precise."],"paraphrase","I take your point = I understand and accept what you're saying."],
   ["What does Ms Shaw imply with “Nice try!”?",["Friday is still a working day.","The email isn't so important.","The trial has been a success."],"inference","The four-day week is only a proposal, so nobody is free on Friday yet."]],
  ans:[-1,3,7,11],
  nuT:S,nuLabel:"Grammar for the task",nuEx:{},
  prac:[
   ["I was wondering ___ you could check my translation.",["if","that","what"],"grammar","Use I was wondering if + person + could."],
   ["Would you mind ___ the window a little?",["opening","to open","open"],"grammar","After Would you mind, use -ing."],
   ["I'd have ___ that the evening train was quicker.",["thought","think","thinking"],"grammar","I'd have thought… makes an opinion softer."],
   ["It might be worth ___ a second opinion.",["getting","to get","get"],"grammar","After worth, use -ing."],
   ["A friend shows you a weak business plan. Which comment is the most tactful?",["I'm not sure the numbers quite add up.","The numbers are completely wrong.","You clearly can't add up."],"grammar","I'm not sure… and quite make the criticism softer."],
   ["You wouldn't mind feeding my cat this weekend, ___?",["would you","do you","wouldn't you"],"grammar","The sentence is negative, so the tag is positive: would you? It's a careful request."],
   ["You couldn't lend me a pen, ___?",["could you","couldn't you","can you"],"grammar","A negative sentence with could and a positive tag make a tactful request."]]});
 I.l3.need=[
   ["\\b(i can see|i see|i (do |really |quite )*(think|agree|understand|appreciate|like|love|see|value|welcome|enjoy)|thank(s| you)|appeal\\w*|attractive|benefits?|advantages?|(good|great|interesting|excellent) (idea|proposal|plan|suggestion|point))\\b","Recognise the good side: I can see the appeal of a longer weekend.","Reconheça o lado bom: I can see the appeal of a longer weekend."],
   ["\\b(not (entirely |quite |completely |so )?(sure|convinced|certain)|(i'd|i would) have thought|wonder\\w*|might|may|could|perhaps|slightly|a little|a bit|concern\\w*|worr\\w*|doubts?|afraid)\\b","Soften your concern: I'm not sure it would suit the support team.","Suavize a sua preocupação: I'm not sure it would suit the support team."],
   ["\\b(wondering|hoping|could (you|we)|would you|would it be possible|grateful|(might|may|could) be worth|perhaps we|if (you|we) could)\\b","Suggest something and ask politely: It might be worth a trial. I was wondering if you could share the figures.","Sugira algo e peça com educação: It might be worth a trial. I was wondering if you could share the figures."]];
 Object.assign(G[S],{
  story:'Ms Shaw '+R("wants")+' a four-day week with longer days. You '+R("disagree")+', gently: “'+Y("I'm not sure")+' it\'s the best option. '+Y("It might be worth trying")+' it first.” Then you '+R("ask")+': “'+Y("I was wondering if you could")+' share the figures.”',
  vis:vis("From direct to tactful: share the figures; could you share the figures; I was wondering if you could share the figures",MU("direct")+Y("▮▯▯")+SP("Share the figures.")+MU("polite")+Y("▮▮▯")+SP("Could you share the figures?")+MU("tactful")+Y("▮▮▮")+SP(Y("I was wondering if you could")+" share the figures.")),
  uses:[
   {n:"Tactful requests",v:{sc:[["Can you",1],["Could you",2],["I was wondering",3,1]]},u:"A past form makes a request more distant and polite.",e:"[I was wondering if you could] cover my shift on Friday."},
   {n:"Softer opinions",v:{two:[["direct","That's a bad idea."],["tactful","**I'm not sure** that's the best idea.",1]]},u:"Start with I'm not sure… or I'd have thought…",e:"[I'd have thought] ten-hour days were too long."},
   {n:"Softer suggestions",v:{s:[["It might be worth","k"],["waiting","v"]]},u:"It might be worth + -ing sounds less direct than Let's.",e:"[It might be worth trying] it for a month."}],
  bad:["Would you mind to send me the figures?","Would you mind "+Y("sending")+" me the figures?"],
  tip:"After "+Y("I was wondering if")+", use "+Y("could")+". After "+Y("Would you mind")+" and "+Y("It might be worth")+", use "+Y("-ing")+": It might be worth "+Y("trying")+" it first.",
  qs:[["“I was wondering ___ share the figures with the team.”",["if you could","could you","that you could"]],["Which request is the most tactful?",["I was wondering if you could help me.","Can you help me with this right now?","I want you to help me, please."]],["Why does the speaker say “I'm not sure it's the best option”?",["To disagree gently.","To ask for more information.","To accept the plan."]]]});
 GRSET(id,S,{form:[["requests","I was wondering if you could help me. Would you mind waiting?"],["tag requests","You wouldn't mind waiting, would you?"],["opinions","I'd have thought it was too long. I'm not sure that's the best idea."],["suggestions","It might be worth asking first."]],bad:["Would you mind to help me?","Would you mind helping me?"]});
 var gx=GX[id][2];gx.tips=["The past form sounds more polite: I was wondering if you could share the figures.","After Would you mind and It might be worth, use -ing: Would you mind waiting? It might be worth asking."];

 /* ---------- Lesson 4 · a residents' meeting: cleft sentences ---------- */
 Object.assign(I.l4,{
  sit:Object.assign({},I.l4.sit,{pic:"🌳🚗🗳️"}),
  warmLabel:REM,warmDone:WD(3),
  warm:[
   ["I was wondering ___ leave a little earlier today.",["if I could","could I","that I could"],"recall","After I was wondering if, use the normal order: I could."],
   ["Would you mind ___ the music down?",["turning","to turn","turn"],"recall","After Would you mind, use -ing."],
   ["It might be worth ___ a taxi. It's a long walk.",["booking","to book","book"],"recall","After worth, use -ing."],
   ["A colleague's idea is too complicated. Which answer is the most tactful?",["I'd have thought there was a simpler way.","There's obviously a much simpler way.","Why didn't you find a simpler way?"],"recall","I'd have thought… makes the opinion softer."]],
  conv:[
   ["them","Thanks for coming, everyone. As you know, the plan is to turn the garden into six parking spaces.",""],
   ["me","Can I say something? **What worries me is** that we'd lose the only green space we have.",""],
   ["them","I understand, but several residents have asked for parking.",""],
   ["me","And I do see their point. But **it's** the children **who** use the garden most, not the drivers.",""],
   ["them","The children could play in the park down the road.",""],
   ["me","With respect, that's a twenty-minute walk. **What they need is** somewhere safe, close to home.",""],
   ["them","So what would you suggest?",""],
   ["me","**All we're asking for is** a vote before anything is decided.",""],
   ["them","That's fair. Though **it was** the residents' committee **that** suggested the car park in the first place.",""],
   ["me","I know, and I did read the proposal carefully. **It was** on page nine **that** I found the price: twelve thousand pounds!",""],
   ["them","For six parking spaces? I must have stopped at page eight! Right, let's put it to a vote.",""],
   ["me","Thank you. **What matters is** that everyone gets a say. Even the drivers!",""]],
  brk:[0,4,8],
  convQs:[
   ["What is the speaker trying to achieve?",["A chance for all the residents to decide.","More parking without losing the garden.","A new playground in the local park."],"gist","“All we're asking for is a vote before anything is decided.”"],
   ["What does the speaker think of the residents who want parking?",["Their request is reasonable, but not the priority.","Their cars are a danger to the local children.","Their group is smaller than Rosa says it is."],"inference","The speaker sees their point, but the children use the garden more than the drivers."],
   ["Why isn't the park a good solution, in the speaker's view?",["It's too far away for the children.","It's too crowded for small children.","It's going to become a car park, too."],"inference","It's a twenty-minute walk, and the children need somewhere close to home."],
   ["What does Rosa admit when she says “I must have stopped at page eight”?",["She hadn't read the whole proposal.","She had hidden the price on purpose.","She had written only part of the text."],"inference","The price was on page nine, and she didn't know it."]],
  ans:[-1,3,5,10],
  nuT:K,nuLabel:"New grammar in the story",nuEx:{},
  model:"What worries me is that the last bus now leaves at nine. It's the people who work at night who need it most. All we're asking for is one more bus at eleven.",
  prodIntro:["Choose a change that you don't agree with in your street, at work or at school. Say what worries you, who it affects most and what you're asking for. Be firm, but polite.","Escolha uma mudança de que você discorda na sua rua, no trabalho ou na escola. Diga o que te preocupa, quem é mais afetado e o que você está pedindo. Com firmeza, mas com educação."],
  prod:[
   ["What worries you (What… is…)","O que te preocupa (What… is…)","What worries me is that the last bus now leaves at nine.","long"],
   ["Who it affects most (It's… who…)","Quem é mais afetado (It's… who…)","It's the people who work at night who need it most.","long"],
   ["What you're asking for (All… is…)","O que você está pedindo (All… is…)","All we're asking for is one more bus at eleven.","long"]],
  need:[
   ["\\bwhat\\b.*(\\b(is|was|are|isn't|wasn't)\\b)","Start with What and continue with is: What worries me is…","Comece com What e continue com is: What worries me is…"],
   ["\\b(it's|it is|it was|it isn't|it wasn't|it'll be|it will be|it would be|it's not)\\b.+\\b(who|that|whose)\\b","Put the person between It's and who: It's the children who…","Coloque a pessoa entre It's e who: It's the children who…"],
   ["\\b(all|what|the only thing)\\b.*\\b(is|was)\\b","Use All… is or What… is: All we're asking for is…","Use All… is ou What… is: All we're asking for is…"]],
  prac:[
   ["___ I miss most about my old job is the people.",["What","That","Which"],"grammar","Start with What + subject + verb, and then use is."],
   ["It was my neighbour ___ found the keys.",["who","which","what"],"grammar","The focus is a person, so use who (or that)."],
   ["All I need ___ ten quiet minutes.",["is","it's","there is"],"grammar","After All I need, use is, with no extra it."],
   ["It wasn't until Friday ___ they told us about the meeting.",["that","which","what"],"grammar","It wasn't until + time + that. The focus is on the time."],
   ["“What did you do about the noise?” “What I did was ___ the manager.”",["call","called","calling"],"grammar","After What I did was, use the base verb (or to + verb)."],
   ["I was wondering if we ___ the vote until next month.",["could postpone","can postponing","could to postpone"],"grammar","A tactful request: I was wondering if we could + verb."],
   ["The people next door will keep ___ rubbish by our gate.",["leaving","to leave","leave"],"grammar","An annoying habit: will keep + -ing."]],
  cans:[["I can put the focus on what matters: What worries me is…, It's the children who…","Eu sei destacar o que importa: What worries me is…, It's the children who…"],["I can ask for one thing only: All we're asking for is a vote.","Eu sei pedir uma coisa só: All we're asking for is a vote."],["I can defend my position in a meeting without being rude.","Eu sei defender a minha posição numa reunião sem ser grosseiro(a)."]]});
 Object.assign(G[K],{
  uses:[
   {n:"It + be … that / who",v:{s:[["It's","k"],["the children","v"],["who","k"],["use it most","n"]]},u:"Put the focus between It + be and that or who.",e:"[It was] the committee [that] suggested it."},
   {n:"What … is · All … is",v:{s:[["What I need","k"],["is","k"],["a long holiday","v"]],note:"All I want is… = only this"},u:"Start with What or All. The important part comes last.",e:"[What] I don't understand [is] why he left."},
   {n:"Focus on the verb",v:{s:[["I","n"],["did","k"],["read","v"],["it!","n"]],note:"stress did"},u:"To insist on an action, add do, does or did.",e:"I [did read] the proposal carefully."}],
  tip:"English never drops "+Y("It")+": "+Y("It was")+" Rosa "+Y("who")+" called, not “Was Rosa who called”. After "+Y("What")+" + subject + verb, use only "+Y("is")+", never “it's”.",
  qs:[["“What worries me ___ losing the garden.”",["is","it's","are"]],["“___ the children who use the garden most.”",["It's","Is","What's"]],["“All we're asking for is a vote.” This means…",["We only want a vote.","We all want to vote.","We want everyone's vote."]]]});

 /* ---------- Lesson 5 · Molly and the concert: regret and hesitation (with the uses of rather; retake: regret saying × regret to say) ---------- */
 Object.assign(I.l5,{
  sit:{t:"A regret and a mini-test",en:"Your friend Molly tells you about a concert that she nearly missed. Then you do a mini-test with the grammar of this module.",pt:"A sua amiga Molly conta sobre um show que ela quase perdeu. Depois você faz um miniteste com a gramática deste módulo.",pic:"🎤🍜⏰"},
  warmLabel:REM,warmDone:WD(4),
  warm:[
   ["What I love about winter ___ the silence in the streets.",["is","it's","there's"],"recall","After What + subject + verb, use is, with no extra it."],
   ["It was the neighbours' dog ___ dug up the flowers.",["that","what","whose"],"recall","The focus goes between It was and that."],
   ["___ I wanted was a cup of tea and a comfortable chair.",["All","All what","The all"],"recall","All I wanted = the only thing that I wanted."],
   ["Which sentence puts the focus on the price?",["It's the price that worries me.","The price worries me a little.","The price is worrying, isn't it?"],"recall","It's + focus + that puts the spotlight on the price."]],
  conv:[
   ["them","I nearly missed the concert last night! **If only** I**'d checked** the ticket properly.",""],
   ["me","Oh no! What happened?",""],
   ["them","I thought it started at nine, so I stopped for noodles. **In hindsight**, that was rather silly.",""],
   ["me","It was at eight! So did you get there in time?",""],
   ["them","Just. I ran in with noodles in my hair, and my brother put the video online. **I'd rather he hadn't**!",""],
   ["me","Ah, that video. Well, I **regret to say** that I've watched it five times.",""],
   ["them","Thanks a lot! I was so cross that I didn't speak to him all evening. Now I **regret being** so childish.",""],
   ["me","Then tell him. And was the concert any good?",""],
   ["them","It was the best night of my life! They're playing again in May, actually.",""],
   ["me","Are you going?",""],
   ["them","**I'm in two minds**. The tickets are rather expensive, and **I'd rather not spend** all my savings on music.",""],
   ["me","Shall I book two for us today, before they sell out?",""],
   ["them","**I'd rather you waited** until I've been paid.",""],
   ["me","All right. But this time, I'm looking after your ticket. And your noodles!",""]],
  brk:[0,5,9],
  convQs:[
   ["What is Molly's story about?",["A near miss with an embarrassing side.","A concert that started an hour late.","A quarrel that spoilt a special night."],"gist","She got the time wrong, arrived just in time and became the star of a funny video."],
   ["How does Molly feel about the video?",["Unhappy that everyone can see it.","Proud that so many people like it.","Sorry that it wasn't any longer."],"feeling","“I'd rather he hadn't” = he put it online, and she isn't happy about it."],
   ["Why does the speaker say “I regret to say”?",["To tease Molly by sounding serious.","To apologise for missing the concert.","To give Molly some really bad news."],"inference","Regret to say is for formal bad news. Here it's a joke about a funny video."],
   ["What is keeping Molly from booking today?",["Money is a bit tight.","The date isn't certain.","She's had enough of music."],"inference","The tickets are rather expensive, and she's waiting to be paid."]],
  ans:[-1,4,6,12],
  nuT:RG,nuLabel:"New grammar in the story",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodIntro:["Look back at something small that went wrong. Then say how you feel about a decision that you haven't made yet.","Lembre de algo pequeno que deu errado. Depois diga como você se sente sobre uma decisão que ainda não tomou."],
  prodDone:["Real task: talk about a regret and a decision","Tarefa real: falar de um arrependimento e de uma decisão"],
  prod:[
   ["Something you did or didn't do (I regret… / If only…)","Algo que você fez ou não fez (I regret… / If only…)","I missed the last train home. I regret not leaving the party earlier.","long"],
   ["Something another person did (I'd rather he, she or you hadn't…)","Algo que outra pessoa fez (I'd rather he, she or you hadn't…)","My cousin told everyone about my exam. I'd rather she hadn't.","long"],
   ["A decision that you haven't made (I'm in two minds… / I'd rather not…)","Uma decisão que você ainda não tomou (I'm in two minds… / I'd rather not…)","I'm in two minds about changing jobs. I'd rather not decide just yet.","long"]],
  need:[
   ["\\bregret(s|ted)?\\b|\\bif only\\b|\\bi wish\\b|\\bhindsight\\b|\\bshould(n't| not)?( \\w+)? have\\b|\\bshould've\\b","Show regret: I regret not + -ing, If only I'd… or In hindsight…","Mostre arrependimento: I regret not + -ing, If only I'd… ou In hindsight…"],
   ["\\brather (?!not\\b|than\\b)[\\w']+( [\\w']+)* (hadn't|had|didn't|did not)\\b|\\brather (you|he|she|they|we|it)'d\\b","Use I'd rather + person + had or hadn't: I'd rather she hadn't told them.","Use I'd rather + pessoa + had ou hadn't: I'd rather she hadn't told them."],
   ["\\b(two minds|rather|not sure|unsure|torn|hard to say|might|haven't decided|undecided|hesitat\\w*|think it over|sleep on it|wondering|i suppose)\\b","Show hesitation: I'm in two minds about… I'd rather not decide yet.","Mostre hesitação: I'm in two minds about… I'd rather not decide yet."]],
  checks:[
   ["\\bregret(ted)?\\s+(to not|not to|don't|didn't)\\b","For the past, use regret + not + -ing: I regret not calling her.","Para o passado, use regret + not + -ing: I regret not calling her."],
   ["\\brather (you|he|she|they|we|it) (don't|doesn't|won't|haven't|hasn't|wouldn't)\\b","After I'd rather + person, use didn't (now) or hadn't (the past).","Depois de I'd rather + pessoa, use didn't (agora) ou hadn't (passado)."],
   ["\\brather (not to|to|don't|didn't)\\b","For yourself, use I'd rather + verb or I'd rather not + verb, without to.","Para você, use I'd rather + verbo ou I'd rather not + verbo, sem to."],PP],
  pracLabel:"Mini-test",
  prac:[
   ["I regret ___ my old guitar. I miss it every day.",["selling","to sell","sell"],"grammar","The regret is about the past, so use regret + -ing."],
   ["We regret ___ you that all flights have been cancelled.",["to inform","informing","inform"],"grammar","Regret to inform gives bad news in a formal way."],
   ["You told everyone my news! I'd rather you ___.",["hadn't","haven't","don't"],"grammar","Another person did it in the past: I'd rather you hadn't."],
   ["“Are you coming to the beach?” “I'd rather ___ today. It's too hot.”",["not go","not to go","don't go"],"grammar","For your own choice, use I'd rather not + verb, without to."],
   ["She can't decide about the job offer. She's in two ___.",["minds","heads","thoughts"],"grammar","Be in two minds = be unable to decide."],
   ["What a lovely cake! But you ___ one. My birthday isn't until June.",["needn't have made","needn't make","mustn't have made"],"grammar","You made it, but it wasn't necessary: needn't have + participle."],
   ["I was wondering ___ I could change my seat.",["if","that","what"],"grammar","A tactful request: I was wondering if I could…"],
   ["___ annoys me is the noise, not the heat.",["What","It","That"],"grammar","Use What… is to put the focus on the noise."]],
  cans:[["I can talk about a regret: I regret shouting. If only I'd listened!","Eu sei falar de um arrependimento: I regret shouting. If only I'd listened!"],["I can say how I feel about what other people did: I'd rather you hadn't told him.","Eu sei dizer o que sinto sobre o que os outros fizeram: I'd rather you hadn't told him."],["I can show that I haven't decided, and recognise it in others: I'm in two minds.","Eu sei mostrar que ainda não decidi e reconhecer isso nos outros: I'm in two minds."]]});
 Object.assign(G[RG],{
  story:'Molly '+R("stopped")+' for noodles and nearly '+R("missed")+' the concert. “'+Y("If only I'd checked")+' the ticket!” Her brother '+R("put")+' a video online. “'+Y("I'd rather he hadn't")+'!” Will she go again in May? “'+Y("I'm in two minds")+'.”',
  vis:vis("Four uses of rather: I'd rather not go is my choice; I'd rather you waited is about another person, now; I'd rather you hadn't told him is about another person, in the past; rather expensive means quite expensive",MU("my choice")+Y("rather")+SP("I'd rather "+Y("not go")+".")+MU("you, now")+Y("rather")+SP("I'd rather you "+Y("waited")+".")+MU("you, past")+Y("rather")+SP("I'd rather you "+Y("hadn't told")+" him.")+MU("= quite")+Y("rather")+SP("It's "+Y("rather")+" expensive.")),
  rule:"Regret looks back at a choice. Hesitation is a choice that you haven't made yet.",
  uses:[
   {n:"Regret + -ing or to",v:{two:[["the past","I **regret shouting**."],["bad news now","I **regret to say**…",1]]},u:"Regret + -ing looks back. Regret to say gives bad news.",e:"I [regret not saying] goodbye."},
   {n:"I'd rather you hadn't",v:{two:[["it happened","you told him"],["I'm not happy","I'd rather you **hadn't**",1]]},u:"Another person, in the past: I'd rather + person + had or hadn't.",e:"He filmed me. I['d rather he hadn't]."},
   {n:"Hesitation",v:{m:50,lab:"in two minds"},u:"I'm in two minds and It's hard to say: no decision yet.",e:"[I'm in two minds] about going."}],
  form:["I "+Y("regret not saying")+" goodbye.","regret + (not) + -ing","I'd rather you "+Y("hadn't said")+" that.","person + had + participle"],
  ex:[Y("In hindsight")+", that was rather silly.",Y("I'd rather not")+" decide just yet."],
  bad:["I regret to not say goodbye.","I "+Y("regret not saying")+" goodbye."],
  tip:"After "+Y("I'd rather")+" + person, go one step back: "+Y("waited")+" is about now, and "+Y("hadn't told")+" is about the past.",
  qs:[["“I'm in two minds about May.” How does Molly feel?",["Undecided.","Excited.","Disappointed."]],["My brother put the video online. I'd rather he ___.",["hadn't","hasn't","doesn't"]],["Which sentence is about a mistake in the past?",["I regret shouting at him.","I regret to say we're closed.","I'd rather not shout."]]]});
 GRSET(id,RG,{
  use:"Regret looks back at something you did or didn't do: I regret not…, In hindsight…, If only I'd… When another person did it, say I'd rather you hadn't… Hesitation shows that you haven't decided: I'm in two minds, It's hard to say, I'd rather not decide yet. In C1 Listening and Reading, many questions ask about this attitude.",
  pt:"Arrependimento: I regret not saying goodbye (me arrependo de não ter me despedido), In hindsight, If only I'd… Sobre o que outra pessoa fez: I'd rather you hadn't told him (preferia que você não tivesse contado). Hesitação: I'm in two minds (estou na dúvida). Regret to say dá uma má notícia: lamento dizer.",
  form:[["regret + -ing","I regret not saying goodbye."],["regret to + verb","We regret to inform you that the course is full."],["you, in the past","I'd rather you hadn't told him."],["you, now","I'd rather you waited outside."],["my own choice","I'd rather not go tonight."],["rather = quite","The tickets are rather expensive."],["hesitation","I'm in two minds about it. It's hard to say."]],
  warn:["After **I'd rather** + another person, use the **past simple** for now (I'd rather you **waited**) and the **past perfect** for the past (I'd rather you **hadn't waited**)."]});
 I.l5.name="Molly";HLT[id][1]=["vive interrompendo|will keep interrupting","Queria que você não gritasse|I wish you wouldn't shout"];
 GX[id][4].tips=["Regret + -ing is about the past: I regret not checking the time. Regret to gives bad news: We regret to inform you that the event is cancelled.","I'd rather you hadn't told him means that you told him, and I'm not happy about it.","Be in two minds means that you can't decide: I'm in two minds about moving."];
 GX[id][4].tl=[["Me arrependo de não ter me despedido.","I regret not saying goodbye."],["Preferia que você não tivesse contado.","I'd rather you hadn't told them."],["Estou na dúvida.","I'm in two minds."]];
 if(HLT[id]&&HLT[id][4])HLT[id][4]=["Me arrependo de não ter|I regret not","Preferia que você não tivesse|I'd rather you hadn't","Estou na dúvida|I'm in two minds"];
 KW[id][4]="regret,in hindsight,if only,in two minds,hard to say,rather";HOOK[id][4]="REGRET + -ing = the past. I'D RATHER YOU HADN'T = you did it. IN TWO MINDS = no decision yet.";
 GR[id].qc=[["You ___ have told me! I was worried.",["could","must","can"]],["You ___ have washed the car. It's going to rain!",["needn't","mustn't","can't"]],["He will keep ___ my pen.",["borrowing","to borrow","borrow"]],["I was wondering ___ help me.",["if you could","could you","that you could"]],["___ was my sister who found the keys.",["It","She","What"]],["What I need ___ a good night's sleep.",["is","it's","are"]],["I regret not ___ goodbye.",["saying","to say","say"]],["He read my diary! I'd rather he ___.",["hadn't","hasn't","doesn't"]],["I ___ tell you! You weren't listening.",["did","do","was"]]];
 LESSON_GAME[id][4]="duel";
 CAN[id]="criticise what someone did or didn't do, without losing my temper: You could have told me.";
 if(typeof PTX_CAN!=="undefined"&&PTX_CAN[id])PTX_CAN[id]="Eu consigo criticar o que alguém fez ou deixou de fazer, sem perder a calma: You could have told me.";
 })();

 /* =====================  c1-6  ===================== */
 (function(){
 var id="c1-6",I=INPUT2[id],m=mod(id),G=GSL[id],X="Reading and Use of English: 8 parts in 90 minutes",W="Writing, Listening and Speaking";
 m.sit.pt="Duas semanas antes da prova, o seu professor confere o que você sabe do formato e da sua estratégia.";
 m.sit.pic="⏱️📖🎯";

 /* ---------- Lesson 1 · the briefing: Reading and Use of English only ---------- */
 I.grN=1;
 I.conv=[
  ["them","Two weeks to go! Let's check the basics. How long have you got for Reading and Use of English?",""],
  ["me","**Ninety minutes for eight parts**. I'm planning about thirty minutes for Parts 1 to 4 and an hour for the long texts.",""],
  ["them","Good. And in Part 2, how many words go in each gap?",""],
  ["me","**Only one**. It's usually a small word, such as a preposition or a linker.",""],
  ["them","What about Part 3? You get a word in capitals, say, ABLE.",""],
  ["me","I **change the word to fit the gap**. Last week I wrote “ability”, but the answer was “inability”!",""],
  ["them","The classic trap! And Part 4, the key word transformations?",""],
  ["me","**Between three and six words**, and I **mustn't change the key word**.",""],
  ["them","Exactly. And under no circumstances should you leave one blank. Half an answer can still get **one mark**.",""],
  ["me","That's reassuring. It's the long texts that worry me. I keep running out of time.",""],
  ["them","Don't read every word in Part 8. **Read the questions first**, and then scan the texts for the answers.",""],
  ["me","Had I known that a month ago, I would have saved hours!",""],
  ["them","Well, you've still got two weeks. Where's your timer?",""]];
 I.brk=[0,4,8];
 I.convQs=[
  ["What is the purpose of the conversation?",["To check a candidate's knowledge and tactics.","To mark the answers in a candidate's practice test.","To decide when a candidate should take the exam."],"gist","Mr Grant asks about the format and gives advice for the parts of one paper."],
  ["What does the student's time plan suggest?",["The long texts need more time than the rest.","The first four parts are the most difficult.","There will be half an hour left for checking."],"inference","The student plans thirty minutes for Parts 1 to 4 and an hour for the long texts."],
  ["Why was “ability” the wrong answer?",["The gap needed a negative meaning.","The gap needed an adjective.","The word in capitals can't change."],"inference","The answer was “inability”. In Part 3, always check whether the meaning is negative."],
  ["How does the student feel about the advice on Part 8?",["Sorry not to have heard it sooner.","Doubtful that it will really work.","Relieved that the part is optional."],"feeling","“Had I known that a month ago” = If I had known it then. The student regrets the lost hours."]];
 I.ans=[-1,3,6,11];
 I.text.body=I.text.body.replace("**took off**","took off");
 m.sit.turns=[
  m.sit.turns[0],
  [m.sit.turns[1][0],[m.sit.turns[1][1][0].replace("worth two marks","worth up to two marks")].concat(m.sit.turns[1][1].slice(1)),m.sit.turns[1][2]],
  ["And Part 3? The word in capitals is LEGAL, and the sentence is about a crime.",["I'd check the meaning first. It probably needs a prefix: illegal.","I'd check the meaning first. It probably needs a prefix: unlegal.","I'd check the meaning first. It probably need a prefix: illegal."],"Read the whole sentence. Before l, the negative prefix is often il-."],
  ["You keep running out of time. How will you read faster in Part 8?",["I'll read the questions first and scan the texts for the answers.","I'll read the questions first and scan the texts for find the answers.","I'll read the questions at first and to scan the texts for the answers."],"Part 8 asks you to find information, so you needn't read every word."]];
 if(typeof SITX!=="undefined"&&SITX[id])Object.assign(SITX[id],{b:["I can't spend too long","I'll write something anyway","It probably needs a prefix","scan the texts"],
  pt:[SITX[id].pt[0],[SITX[id].pt[1][0],SITX[id].pt[1][1].replace("vale dois pontos","vale até dois pontos")],["E a Part 3? A palavra em maiúsculas é LEGAL, e a frase fala de um crime.","Eu conferiria o sentido primeiro. Provavelmente precisa de um prefixo: illegal."],["Sempre falta tempo para você. Como você vai ler mais rápido na Part 8?","Vou ler as perguntas primeiro e procurar as respostas nos textos."]],
  q:["What will the student do in Part 4 if unsure?",["Write something anyway","Leave it blank","Ask the examiner"]],
  rem:["Remember the exam teacher? Every answer is a strategy: “I'll write something anyway”, “I'll read the questions first”. The guide shows the strategy for each part.","Lembra do professor da prova? Cada resposta é uma estratégia: “I'll write something anyway”, “I'll read the questions first”. O guia mostra a estratégia de cada parte."]});
 m.build=["Never leave an answer blank.","Most contractions count as two words.","Underline the words that support your answer.","This gap calls for a negative adjective."];
 m.match=[["1️⃣","choose the word that fits"],["2️⃣","write one word in each gap"],["3️⃣","change the word in capitals"],["4️⃣","rewrite with the key word"],["7️⃣","put the missing paragraphs back"],["8️⃣","match the questions to the texts"]];
 WV[id]=WV[id].map(function(x){return /\|interaction\|/.test(x)?"🪤|trap||something that looks easy but makes many people choose the wrong answer":/\|word limit\|/.test(x)?"👀|scan||to look through a text quickly to find particular information":x});
 exp1(id,["c|That's reassuring.|Something makes you less worried.|Isso me tranquiliza.|There are no negative marks? That's reassuring.","c|run out of time|to have no time left|ficar sem tempo|I ran out of time before the last question."]);
 Object.assign(G[X],{
  uses:[
   {n:"Part 2 · one word",v:{ic:"1️⃣",cap:"**one** word per gap"},u:"Often a preposition, a linker or part of a fixed phrase.",e:"I [no] longer live there."},
   {n:"Part 3 · change the word",v:{s:[["ABLE","n"],["inability","k"]],ar:true,note:"check: is the meaning negative?"},u:"Find the word class, and check the meaning.",e:"His [inability] to listen annoyed everyone."},
   {n:"Part 4 · key word",v:{two:[["3–6 words","key word **unchanged**"],["up to 2 marks","half right = **1 mark**",1]]},u:"Rewrite with the key word; a partial answer still scores.",e:"SINCE → It's years [since I saw] her."}]});
 CAN[id]="plan my time and use the right strategy in each part of Reading and Use of English";
 if(typeof PTX_CAN!=="undefined"&&PTX_CAN[id])PTX_CAN[id]="Eu consigo planejar o meu tempo e usar a estratégia certa em cada parte de Reading and Use of English.";
 GR[id].qc=[["In Part 4, your answer needs…",["between three and six words","exactly five words","up to ten words"]],["Part 3: His ___ to listen annoyed everyone. (ABLE)",["inability","unability","disable"]],["The essay is…",["compulsory","optional","in Part 2"]],["In the Listening paper, you hear each recording…",["twice","once","three times"]]];

 /* ---------- Lesson 2 · two candidates: Writing, Listening and Speaking ---------- */
 Object.assign(I.l2,{
  sit:{t:"Practising with a partner",en:"You and Lucas, another candidate, compare your plans for Writing and Listening. Then you practise Speaking Part 3: you discuss a question and must agree on the best idea.",pt:"Você e o Lucas, outro candidato, comparam os planos para Writing e Listening. Depois treinam a Speaking Part 3: discutem uma pergunta e precisam escolher juntos a melhor ideia.",pic:"🗣️🎧✍️"},
  warmLabel:REM,warmDone:WD(1),
  warm:[
   ["In Part 2 (open cloze), how many words go in each gap?",["Only one","Up to three","Between three and six"],"recall","Part 2 is always one word per gap."],
   ["Part 3: “Her explanation was confusing and completely ___.” (LOGIC)",["illogical","unlogical","logicless"],"recall","The meaning is negative, and the prefix before l is il-."],
   ["Part 4: how many words can your answer have?",["Three to six, with the key word","Two to five, without the key word","As many as you need"],"recall","Write three to six words. The key word counts, and you mustn't change it."],
   ["Time is nearly up, and you aren't sure about a gap. What's the best tactic?",["Write your best guess.","Leave the gap empty.","Write two possible answers."],"recall","There are no negative marks, so a guess can only help you."]],
  conv:[
   ["them","How's your Writing going? I spend an hour on the essay, and then I have to rush the second task.",""],
   ["me","Watch the clock! You've got **an hour and a half for two tasks**, so that's forty-five minutes each.",""],
   ["them","Good thinking. And Listening? I panic when I miss an answer.",""],
   ["me","Don't. You **hear everything twice**. Right, Speaking Part 3: how could a town get more people onto buses? You start.",""],
   ["them","OK. I'd say cheaper tickets are the obvious solution.",""],
   ["me","**That's a fair point, but** if the buses are always late, nobody will trust them, however cheap they are.",""],
   ["them","Hmm, I hadn't thought of that. So reliability comes first?",""],
   ["me","Exactly. And **how do you feel about** safe cycle lanes?",""],
   ["them","It depends on the town. In a hilly place, I doubt many people would cycle.",""],
   ["me","True. So, **shall we try to reach a decision**?",""],
   ["them","Sure. **I'd go for** reliable buses. Only then would cheaper tickets make a difference.",""],
   ["me","**I'm with you on that.** So we're agreed, then.",""],
   ["them","We are. And you only interrupted me once!",""],
   ["me","What I wanted was to save you from a monologue!",""]],
  brk:[0,4,9],
  convQs:[
   ["What are the two candidates doing?",["Getting ready for the exam together.","Planning better transport for their town.","Comparing the results of a practice test."],"gist","They compare tactics for two papers, and then they practise a Speaking task."],
   ["What is Lucas's problem with Writing?",["He gives the first task too much time.","He finds the essay topics too difficult.","He never knows how to start a text."],"inference","He spends an hour on the essay, so there isn't enough time for the second task."],
   ["What does “I hadn't thought of that” show about Lucas?",["He's willing to change his mind.","He's annoyed with his partner.","He's lost track of the topic."],"feeling","He accepts a new idea and builds on it. That's good interaction."],
   ["What does Lucas think about cheaper tickets in the end?",["They would work only after another change.","They would be the best place to start.","They would never bring in new passengers."],"inference","“Only then” = only after the buses become reliable."]],
  ans:[-1,2,6,11],
  nuT:W,nuEx:{},
  prac:[
   ["In Speaking Part 3, you don't agree with your partner. What's the best reply?",["I see what you mean, but it could be expensive.","You are wrong, because it is expensive.","I am not agree, because it is expensive."],"grammar","React to your partner's idea first, and then give your view. Agree is a verb: I don't agree."],
   ["How long should each text in the Writing paper be?",["220–260 words","120–160 words","350–400 words"],"grammar","Both texts should have between 220 and 260 words."],
   ["You miss an answer the first time you hear a recording. What should you do?",["Keep listening, and catch it the second time.","Ask the examiner to play that part again.","Stop and think about it until the end."],"grammar","You hear every recording twice, so don't lose the next answers."],
   ["What's your ___ on this idea?",["view","think","mean"],"grammar","What's your view on…? invites your partner to speak."],
   ["We've discussed all the options, so shall we try to ___ a decision?",["reach","arrive","get at"],"grammar","Reach a decision = decide together."],
   ["Only when the music stopped ___ how late it was.",["did we realise","we realised","we did realise"],"grammar","After Only when… at the beginning, the main verb is inverted: did we realise."],
   ["Part 4 (RATHER): Please don't wake the baby. → I'd ___ the baby.",["rather you didn't wake","rather you don't wake","rather you to not wake"],"grammar","After I'd rather + person, use the past simple for now or the future."]],
  cans:[["I can plan my time for Writing: forty-five minutes for each task.","Eu sei planejar o meu tempo no Writing: quarenta e cinco minutos para cada texto."],["I can react to my partner and invite them to respond: That's a fair point, but how do you feel about…?","Eu sei reagir ao parceiro e convidá-lo a responder: That's a fair point, but how do you feel about…?"],["I can lead a discussion to a decision: Shall we try to reach a decision?","Eu sei conduzir uma conversa até uma decisão: Shall we try to reach a decision?"]]});
 I.l2.need=[
   ["\\b(because|since|as|so that|that's why|the reason|due to|otherwise|so)\\b","Give an opinion with a reason: I'd say…, because…","Dê uma opinião com um motivo: I'd say…, because…"],
   ["\\?","Ask your partner a question: How do you feel about that?","Faça uma pergunta ao parceiro: How do you feel about that?"],
   ["\\b(shall we|agreed?|let's|go (for|with)|decide\\w*|decision|settle (on|for)|choose|so we)\\b","Make a decision together: So shall we go for…? I think we're agreed.","Decidam juntos: So shall we go for…? I think we're agreed."]];
 Object.assign(G[W],{
  story:'Lucas '+R("spends")+' an hour on his essay, but Writing is '+Y("an hour and a half for two tasks")+'. Then you '+R("practise")+' Part 3. He '+R("suggests")+' cheaper tickets. You '+R("reply")+': “'+Y("That's a fair point, but")+' if the buses are late, nobody will trust them.”',
  uses:[
   {n:"Writing · two tasks",v:{two:[["Part 1","**essay** (compulsory)"],["Part 2","you choose one",1]]},u:"Spend about 45 minutes on each text of 220–260 words.",e:"[The aim of this proposal is to] suggest a study room."},
   {n:"Listening · twice",v:{two:[["first time","find the answer"],["second time","check it",1]]},u:"Read the questions before the recording starts.",e:"You [hear everything twice]."},
   {n:"Speaking · interact",v:{s:[["react","n"],["add","n"],["invite","k"],["decide","k"]],ar:true},u:"Respond to your partner, and reach a decision together.",e:"[Shall we try to reach a decision]?"}],
  tip:"In Speaking, react to what your partner says before you give your own idea: "+Y("That's a fair point, but")+" if the buses are late, nobody will trust them.",
  qs:[["How long is the Writing paper?",["90 minutes","40 minutes","2 hours 15 minutes"]],["In Speaking Part 3, your partner gives an idea. What's the best reply?",["That's a fair point, but…","According to me, no.","I want to say my idea now."]],["Why does Lucas have to rush his second text?",["He spends too long on the essay.","He starts with the second task.","He writes too few words."]]]});
 })();

 /* ---------- games: options that could also be right, and "wrong" sentences that are possible English ---------- */
 GX["c1-6"][0].note="Many Part 1 and Part 2 errors come from fixed phrases translated word by word. Learn them as blocks.";if(typeof C1SAY!=="undefined"&&C1SAY["c1-6"]&&C1SAY["c1-6"][0])C1SAY["c1-6"][0].note=GX["c1-6"][0].note;
 var FIX={
  "In Part 4, you ___ change the key word.":"can|should","___ was the noise that kept me awake.":"What|Which","We need to ___ awareness of plastic waste.":"rise|lift","I was wondering if you ___ help me.":"could to|can to",
  "I am writing to express my concern ___ the proposed changes.":"of|to","___ to the council, the library costs £2m a year.":"Accordingly|Regarding","The aim of this report is ___ the new canteen.":"evaluate|for evaluate","Which closing is right for this formal email?":"Lots of love,|See you soon,",
  "I was wondering if you ___ send her an update.":"can to|could to","I was wondering if you ___ help me with this.":"could to|would to","It wasn't until March ___ I got the offer.":"which|what",
  "Shall we ___ on to the next picture?":"follow|change","Shall we ___ on to the next option?":"follow|change","That's a ___ point.":"truth|fairly","How do you ___ about that option?":"opinion|believe","So we're ___, then?":"agree|agreement","That's a fair ___. Price matters.":"points|agree"},
  OUT=["I am writing to express my concern with the proposal.","I take your idea, but I disagree.","I was wondering if you can help me.","I was wondering if you can help.","How do you think about this option?","I'd go to the cheaper tickets."],
  /* a real Part 4 answer has three to six words with the key word in it; can't (cannot) counts as one word */
  RN={"Part 4 (TOO): It was so cold that we couldn't swim. → It was ___ to swim.":"Part 4 (TOO): The sea was so cold that we couldn't swim. → The sea was ___ in.|too cold to swim|very cold to swim|too cold for swim","Part 4 (SINCE): I haven't seen her for ages. → It's ages ___ I last saw her.":"Part 4 (SINCE): I last played chess ten years ago. → It's ___ played chess.|ten years since I last|ten years that I last|ten years ago I last"},
  C0="Contractions count as two words.",C1="Most contractions count as two words.",ren=function(L){for(var i=0;i<(L||[]).length;i++)if(L[i]===C0)L[i]=C1},
  one=function(x){if(typeof x==="string"&&RN[x.split("|")[0]])return RN[x.split("|")[0]];if(Array.isArray(x)){if(Array.isArray(x[1])&&FIX[x[0]])x[1]=[x[1][0]].concat(FIX[x[0]].split("|"));return x}if(typeof x!=="string")return x;var p=x.split("|");return FIX[p[0]]?p[0]+"|"+p[1]+"|"+FIX[p[0]]:x},
  all=function(L){for(var i=0;i<(L||[]).length;i++)L[i]=one(L[i])},
  cut=function(L){for(var i=(L||[]).length-1;i>=0;i--)if(OUT.indexOf(String(Array.isArray(L[i])?L[i][0]:L[i]).split("|")[0])>=0)L.splice(i,1)};
 if(BD[C0]){BD[C1]="a"+BD[C0].replace(/\|Contrações contam/,"|A maioria das contrações conta");if(typeof BDE!=="undefined"&&BDE[C0])BDE[C1]=BDE[C0]}
 ["c1-4","c1-5","c1-6"].forEach(function(id){var m=mod(id);ren(m.raceX);
  [LSN1].concat(Object.keys(LSNX).map(function(n){return LSNX[n]})).forEach(function(S){if(S&&S[id]){all(S[id].q);cut(S[id].z);ren(S[id].b)}});
  Object.keys(BK[id]||{}).forEach(function(k){all(BK[id][k])});if(typeof CUQ!=="undefined")all(CUQ[id]);if(typeof XQ!=="undefined")all(XQ[id]);all(m.quiz);cut(ZAPX[id]);cut(m.speed)});
})();
