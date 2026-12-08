/* b1-5 Opinions · one point per lesson (numbers are the FINAL ones) */
(function(){
 var id="b1-5",I=INPUT2[id],m=mod(id),G=GSL[id],
  V="Verb + -ing or to + verb",R="Relative clauses, level 2",D="Indirect questions",C="Contrast: although, even though, despite",P="Purpose: to, so that, in order to",
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  vis=function(al,L){return '<div role="img" aria-label="'+al+'" class="gsvis">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><b class="gsy">'+x[1]+'</b><span>'+x[2]+'</span>'}).join("")+'</div>'},
  y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  W=function(n){return {warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson "+n,"Aquecimento: você relembrou a Lesson "+n],nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"]}};

 /* ---------- the five points of the guide, in the order of the lessons ---------- */
 GRSET(id,V,{use:"After some verbs we use verb + -ing, and after others we use to + verb. The first verb decides, so learn the two together: enjoy doing, decide to do.",
  pt:"Depois de alguns verbos usamos o segundo verbo com -ing; depois de outros, to + verbo. Quem decide é o primeiro verbo. Por isso, aprenda os dois juntos: enjoy doing, decide to do.",
  form:[["+ -ing","enjoy, miss, mind, avoid, finish, keep, suggest, recommend, imagine: I miss seeing my colleagues."],["+ to","want, need, hope, plan, decide, agree, offer, promise, refuse, learn, manage, can't afford: I've decided to ask."],["both","like, love, hate, prefer, start: I prefer to walk. I prefer walking."],["negative","I enjoy not working on Mondays. We decided not to go."],["preposition + -ing","She's good at solving problems. I'm thinking of starting a course."]]});
 HOOK[id][0]="ENJOY doing, DECIDE to do. The first verb decides.";
 KW[id][0]="working,doing,seeing,trying,cooking,solving,starting,walking,to walk,to ask,to move,to go,-ing";
 GRSET(id,R,{use:"You know who, which, that and where from A2. Now there are two new steps. Use whose for possession, and put extra information between commas. After a comma, use who, which or where, never that.",
  pt:"Você já conhece who, which, that e where do A2. Agora são dois passos novos: whose para posse (cujo) e a informação extra entre vírgulas (como a explicativa do português). Depois da vírgula, use who, which ou where, nunca that.",
  form:[["whose","the man whose car was stolen, a friend whose son plays in a band"],["extra information","My sister, who lives in Lisbon, is a nurse."],["things and places","My phone, which is new, is slow. Lisbon, where she lives, is beautiful."],["no commas","You need the information to know which one: the sister who lives in Lisbon."],["review: drop it","The film (that) I saw was great."]]});
 GRSET(id,"Linkers",{t:C,use:"Use these words when the second idea is different or surprising. Although and even though go with a subject and a verb, and even though is stronger. Despite and in spite of go with a noun or -ing. However starts a new sentence.",
  pt:"Use estas palavras quando a segunda ideia é diferente ou surpreende. Although (embora) e even though (mesmo, embora) pedem sujeito e verbo, e even though é mais forte. Despite e in spite of (apesar de) pedem substantivo ou -ing. However (no entanto) começa uma frase nova.",
  form:[["although + sentence","Although it was late, we continued."],["even though + sentence","I went to work even though I was ill."],["despite + noun or -ing","Despite the rain, we went out. In spite of being tired, she helped us."],["However, + new sentence","It was late. However, we continued."]],
  ex:["Although it was raining, we went for a walk.","In spite of the traffic, we arrived on time.","The plan was good. However, it was too expensive.","She still runs every morning, even though she is eighty."],
  bad:["Despite of the rain, we went out.","Despite the rain, we went out."]});
 GRSET(id,"Purpose and contrast: to, so that, despite",{t:P,use:"Say why you do something. Use to + verb, or so that + subject + can or could. In order to is more formal, and so as not to is the negative.",
  pt:"Para dizer por que você faz algo, use to + verbo (nunca for to) ou so that + sujeito + can ou could (para que). In order to é mais formal, e so as not to é a forma negativa (para não).",
  form:[["to + verb","I went to the bakery to buy bread."],["so that + subject","I left early so that I could catch the bus."],["formal","We save energy in order to spend less."],["negative","I whispered so as not to wake the baby."],["for + noun","I went to the bakery for bread."]],
  ex:["I'm saving money to buy a new bike.","She spoke slowly so that everyone could understand.","We left early so as not to miss the start."],
  bad:["I went out for buy bread.","I went out to buy bread."]});
 GRMOVE(id,C,3);
 (function(){var c=GRIX(id,C),p=GRIX(id,P),d=GRIX(id,D);
  USES[id][d]=[["After **Could you tell me** or **Do you know**, put the **subject before the verb**.",["Do you know where **the station is**?","Could you tell me what time **it opens**?"]],["No question word? Use **if** or **whether**.",["Do you know **if** it's open?","I'm not sure **whether** there's a bus."]]];
  GX[id][d]={tips:["Find the subject first, and then add the verb: where + the station + is.","Do, does and did disappear: What does it cost? → Do you know what it costs?","If and whether mean the same here."],tl:[["Você sabe onde fica o banheiro?","Do you know where the toilet is?"],["Queria saber se tem desconto.","I'd like to know if there's a discount."]],note:"In Portuguese, both orders are fine: “onde fica a estação” and “onde a estação fica”. In an English indirect question, only one is right: where the station is."};
  HLT[id][d]=["onde fica o banheiro|where the toilet is","se|if"];
  USES[id][c]=[["**Although** and **even though** go with a **subject and a verb**. Even though is stronger.",["**Although it was** late, we went out.","I went to work **even though I was** ill."]],["**Despite** and **in spite of** go with a **noun** or **-ing**.",["**Despite the rain**, we went out.","**In spite of feeling** tired, I went out."]],["**However** starts a **new sentence**, with a comma.",["It was late. **However**, we went out."]]];
  GX[id][c]={tips:["Look at the next words. A subject and a verb? Use although. Only a noun or -ing? Use despite.","Use although or but, never both in the same sentence.","Despite has no of, but in spite of has."],tl:[["Embora estivesse tarde, continuamos.","Although it was late, we continued."],["Apesar da chuva, fomos ao parque.","Despite the rain, we went to the park."],["Fui trabalhar mesmo estando doente.","I went to work even though I was ill."]],note:"“Embora” needs a special verb form in Portuguese: embora estivesse. After although, the verb is normal: although it was late. “Apesar de” has de, but despite has no of."};
  HOOK[id][c]="ALTHOUGH + sentence. DESPITE + noun, with no OF.";KW[id][c]="although,even though,however,despite,in spite of";HLT[id][c]=["Embora estivesse|Although it was","Apesar da chuva|Despite the rain","mesmo estando|even though I was"];
  USES[id][p]=[["Use **to + verb** to say why.",["I went out **to buy** bread.","She called **to say** thank you."]],["Use **so that + subject + can** or **could**.",["Write it down **so that you can** remember.","She spoke slowly **so that we could** understand."]],["**In order to** is more formal. **So as not to** is the negative.",["We met **in order to** discuss the plan.","I whispered **so as not to** wake him."]]];
  GX[id][p]={tips:["Para + verb is to + verb. Never for to.","Use for with a noun: I went out for bread.","So that always needs a subject: so that I can, so that we could."],tl:[["Fui à padaria para comprar pão.","I went to the bakery to buy bread."],["Anote para que você possa lembrar.","Write it down so that you can remember."],["Saímos cedo para não perder o trem.","We left early so as not to miss the train."]],note:"Portuguese uses para before a verb and before a noun. English uses to before a verb (to buy bread) and for before a noun (for bread)."};
  HOOK[id][p]="TO + verb. SO THAT + subject + can or could.";KW[id][p]="to,in order to,so that,so as not to,can,could";HLT[id][p]=["para comprar|to buy","para que você possa|so that you can","para não perder|so as not to miss"];
  if(typeof GXWHY!=="undefined"&&GXWHY[id]){
   GXWHY[id][d]={x:["Do you know where is the bank?","Could you tell me what time does it open?"],pt:["Você sabe onde [fica o banco]?"],en:["Do you know where [the bank is]?"],tip:"In an indirect question, the subject comes before the verb, with no do."};
   GXWHY[id][c]={x:["Despite of the rain","Although it was late, but we continued"],pt:["[Apesar da] chuva, fomos ao parque.","[Embora] estivesse tarde, continuamos."],en:["[Despite] the rain, we went to the park.","[Although] it was late, we continued."],tip:"Despite has no of. Although doesn't go with but."};
   GXWHY[id][p]={x:["I went to the bakery for buy bread","I called for to ask"],pt:["Fui à padaria [para comprar] pão."],en:["I went to the bakery [to buy] bread."],tip:"Purpose is to + verb, never for to."}}
  if(typeof USUK!=="undefined"&&USUK[id])USUK[id].forEach(function(u){if(u.pt.test("purpose and contrast")||u.pt.test("linkers"))u.pt=/^contrast/i});
  if(typeof DWN!=="undefined"&&DWN[id])[].concat(DWN[id]).forEach(function(u){if(u.pt&&u.pt.test("linkers"))u.pt=/^contrast/i});
 })();
 GR[id].qc=[["She offered ___ us to the airport.",["to drive","driving","drive"]],["I don't mind ___ for ten minutes.",["waiting","to wait","wait"]],["That's the neighbour ___ dog barks all night.",["whose","who","who's"]],["Do you know who ___?",["that man is","is that man","does that man"]],["___ the rain, the match continued.",["Despite","Despite of","Although"]],["I went to the bakery ___ buy bread.",["to","for to","for"]]];
 m.g="Verb + -ing or to · Relative clauses · Indirect questions · Contrast · Purpose";

 /* ---------- Lesson 1 · dinner debate: verb + -ing or to ---------- */
 I.grN=1;
 I.conv=[
  ["them","So, do you still work from home? I **can't imagine doing** that every day.","E aí, você ainda trabalha de casa? Não consigo me imaginar fazendo isso todo dia."],
  ["me","Three days a week. I **enjoy having** quiet mornings, but I **miss seeing** my colleagues.","Três dias por semana. Eu gosto de ter manhãs tranquilas, mas sinto falta de ver os meus colegas."],
  ["them","You see? People need company. Life isn't only emails and coffee!","Viu só? As pessoas precisam de companhia. A vida não é só e-mail e café!"],
  ["me","I see your point, but I'm not alone all week. I have lunch with the team on Tuesdays.","Entendo o seu ponto, mas eu não fico só a semana toda. Almoço com a equipe às terças."],
  ["them","To be honest, I **prefer to keep** work out of my flat. And what did your boss say?","Para ser sincero, eu prefiro deixar o trabalho fora do meu apartamento. E o que a sua chefe disse?"],
  ["me","I **suggested trying** it for a month, and she **agreed to wait** and see.","Eu sugeri testar por um mês, e ela concordou em esperar para ver."],
  ["them","Lucky you! My boss **refuses to try** anything new. He still prints his emails!","Que sorte! O meu chefe se recusa a testar qualquer coisa nova. Ele ainda imprime os e-mails!"],
  ["me","Ha ha! Then **offer to send** him a short report every Friday. Bosses love paper.","Haha! Então se ofereça para mandar um relatório curto toda sexta. Chefe adora papel."],
  ["them","And what about lunch? At home, I'd **keep eating** toast.","E o almoço? Em casa, eu ia viver comendo torrada."],
  ["me","I used to do that. Now I **don't mind cooking**, because I save an hour on the bus.","Eu também fazia isso. Agora não me importo de cozinhar, porque economizo uma hora de ônibus."],
  ["them","An hour a day? That's a lot of sleep!","Uma hora por dia? Dá para dormir muito!"],
  ["me","So are you going to ask him?","Então você vai pedir para ele?"],
  ["them","I'm on the fence. I've **decided to think** about it tomorrow, after a very long sleep!","Estou em cima do muro. Decidi pensar no assunto amanhã, depois de dormir muito!"]];
 I.brk=[0,4,8];
 I.convQs=[
  ["What is the conversation about?",["The good and bad sides of working from home.","A new rule about working from home at Leo's job.","A plan to find a new job with more free time."],"gist","You like it, and Leo isn't sure. You both give reasons. ⟦Você gosta, o Leo não tem certeza, e os dois dão motivos.⟧"],
  ["What do you think about your days at home?",["They're good, but you want company.","They're great, and you want more.","They're fine, but the work is boring."],"inference","You enjoy the quiet mornings, but you miss your colleagues. ⟦Você gosta do silêncio, mas sente falta dos colegas.⟧"],
  ["Leo's company has a rule against working from home.",["The text doesn't say","True","False"],"tfng","Leo only talks about his boss. Nobody mentions a company rule. ⟦O Leo só fala do chefe. Ninguém fala de uma regra da empresa.⟧"],
  ["What does Leo like most about your routine?",["He could stay in bed longer.","He could eat better at lunch.","He could send fewer emails."],"inference","You save an hour a day, and he only thinks about sleep. ⟦Você economiza uma hora por dia, e ele só pensa em dormir.⟧"]];
 I.ans=[-1,3,7,10];
 EXP[id]=EXP[id].map(function(x){return x.replace("to accept someone's idea or plan, even if it wasn't yours","to accept someone else's idea or plan")});
 I.text.body="I'm a dad of two teenagers, and I **want to share** a rule that changed our family life. Last year we **decided to leave** our phones in a box during dinner. My kids hated the idea! For three days they **refused to talk** to me. But after two weeks they **stopped complaining**, and now dinner is the time when we really talk. I put my phone in the box too, so nobody can say it's unfair. Some friends think the rule is too strict. It wasn't easy, but it was worth it, and I **recommend trying** it for a month. What do you do in your family?";
 I.text.pt="Sou pai de dois adolescentes e quero compartilhar uma regra que mudou a nossa vida em família. No ano passado, decidimos deixar os celulares numa caixa durante o jantar. Meus filhos odiaram a ideia! Por três dias, eles se recusaram a falar comigo. Mas, depois de duas semanas, pararam de reclamar, e agora o jantar é a hora em que a gente conversa de verdade. Eu também coloco o meu celular na caixa, então ninguém pode dizer que é injusto. Alguns amigos acham a regra rígida demais. Não foi fácil, mas valeu a pena, e recomendo testar por um mês. O que vocês fazem na sua família?";
 I.textQs=[
  ["What is the writer's main point?",["Putting phones away made dinners better.","Teenagers shouldn't have their own phones.","Parents need stricter rules than their kids."],"gist","Now dinner is the time when the family really talks. ⟦Agora o jantar é a hora em que a família conversa.⟧"],
  ["How did the kids react at the beginning?",["They were strongly against it.","They tried it for a month and gave up.","They didn't mind, but their friends did."],"paraphrase","They hated the idea and didn't talk to him for three days. ⟦Eles odiaram a ideia e ficaram três dias sem falar com ele.⟧"],
  ["“It was worth it” means…",["the result was good, so the effort was OK.","it cost a lot of money in the first weeks.","the problems in the family were not real."],"vocab","It wasn't easy, but the result was good. ⟦Valeu a pena.⟧"],
  ["Why does the dad put his own phone in the box?",["The same rule for everybody is fair.","His children asked him to do it first.","He gets too many messages from friends."],"inference","He doesn't want anybody to say the rule is unfair. ⟦Ele não quer que ninguém diga que a regra é injusta.⟧"],
  ["What does the writer want from other readers?",["Ideas from other families.","Help with a strict friend.","A month without phones."],"inference","He ends with a question about their families. ⟦Ele termina com uma pergunta sobre a família dos leitores.⟧"]];
 m.build=m.build.filter(function(x){return !/^(That is the book|Although he was|Could you tell me)/.test(x)}).concat(["My neighbours don't mind helping us.","We can't afford to lose this match.","Please keep talking to the baby."]);
 m.sit.turns[1]=["Fair point. But I'd be so lonely at home!",["I understand. I can't imagine staying at home every day.","I understand. I can't imagine to stay at home every day.","I understand. I can't imagine stay at home every day."],"imagine + -ing."];
 m.sit.turns[2]=["So what are you going to do next year?",["I've decided to ask for one more day at home.","I've decided asking for one more day at home.","I've decided ask for one more day at home."],"decide + to + verb."];
 m.sit.turns[3]=["Nice. Do you think your boss will agree?",["I hope so. She's promised to think about it.","I hope so. She's promised thinking about it.","I hope so. She's promised think about it."],"promise + to + verb."];
 if(typeof SITX!=="undefined"&&SITX[id]){var sx=SITX[id];sx.b=["I love working","I enjoy working","I miss seeing","imagine staying","I've decided to ask","promised to think"];
  sx.pt[1]=["Bom argumento. Mas eu ia me sentir tão só em casa!","Eu entendo. Não consigo me imaginar em casa todo dia."];sx.pt[2]=["Então, o que você vai fazer no ano que vem?","Decidi pedir mais um dia em casa."];sx.pt[3]=["Legal. Você acha que a sua chefe vai concordar?","Espero que sim. Ela prometeu pensar no assunto."];
  sx.q=["What have you decided?",["To ask for one more day at home","To work in the office every day","To change jobs"]]}
 Object.assign(G[V],{
  story:'Leo '+y("can't imagine working")+' from home. You '+y("enjoy having")+' quiet mornings, but you '+y("miss seeing")+' your colleagues. You '+r("save")+' an hour a day, and Leo '+r("loves")+' sleep. So he'+y("'s decided to think")+' about it.',
  leg:leg("Pink = the other verbs","Yellow = verb + -ing or verb + to"),
  vis:vis("enjoy and miss take -ing, decide and agree take to",[["enjoy, miss","+ -ing","I miss seeing them."],["decide, agree","+ to","I've decided to ask."]]),
  rule:"Some verbs take -ing, and others take to + verb. The first verb decides.",
  uses:[{n:"verb + -ing",v:{s:[["enjoy","k"],["miss","k"],["mind","k"],["avoid","k"],["keep","k"],["suggest","k"],["+ -ing","v"]]},u:"Learn the two together: enjoy doing, miss doing, keep doing.",e:"I [miss seeing] my colleagues."},
   {n:"verb + to",v:{s:[["want","k"],["hope","k"],["decide","k"],["agree","k"],["offer","k"],["refuse","k"],["+ to","v"]]},u:"Many of these verbs look at the future, like plans and promises.",e:"She [agreed to wait] and see."},
   {n:"The negative",v:{two:[["-ing","enjoy **not** working",0],["to","decide **not** to go",0]]},u:"Put not before -ing or before to.",e:"We [decided] **not** [to go] out."}],
  form:["enjoy, miss + "+y("-ing"),"I enjoy cooking.","want, decide + "+y("to"),"I want to cook."],
  ex:["I don't mind "+y("cooking")+" at home.","My boss refuses "+y("to try")+" anything new."],
  pt:"Gosto de cozinhar = I enjoy cooking · Decidi cozinhar = I decided to cook",
  tip:'Portuguese uses the same form every time: “gosto de cozinhar”, “decidi cozinhar”. In English, look at the first verb: enjoy '+y("cooking")+', decide '+y("to cook")+'.',
  qs:[["My flatmate suggested ___ pizza tonight.",["ordering","to order","order"]],["We've decided not ___ a car this year.",["to buy","buying","buy"]],["In the story, what makes you a little sad?",["Not seeing your colleagues.","Having very quiet mornings.","Losing an hour on the bus."]]]});

 /* ---------- Lesson 2 · a film you loved: whose and extra information ---------- */
 Object.assign(I.l2,W(1),{
  sit:{t:"A film you loved",en:"Your friend Nina needs an idea for a film. You recommend one that you saw on Sunday.",pt:"A sua amiga Nina precisa de uma ideia de filme. Você recomenda um que viu no domingo."},
  warm:[
   ["We've finished ___ the bedroom. It's green now!",["painting","to paint","paint"],"recall","After finish, use -ing. ⟦Depois de finish, use -ing.⟧"],
   ["My uncle promised ___ me his old camera.",["to give","giving","give"],"recall","After promise, use to + verb. ⟦Depois de promise, use to + verbo.⟧"],
   ["Would you mind ___ the door?",["closing","to close","close"],"recall","After mind, use -ing. ⟦Depois de mind, use -ing.⟧"],
   ["They can't afford ___ a new fridge.",["to buy","buying","buy"],"recall","After can't afford, use to + verb. ⟦Depois de can't afford, use to + verbo.⟧"]],
  conv:[
   ["them","I need a good film. I was so bored last night. I even cleaned the oven!","Preciso de um filme bom. Ontem à noite eu estava tão entediada. Até limpei o forno!"],
   ["me","Poor you! I saw one on Sunday about a girl **whose** dream is to fly planes.","Coitada! No domingo eu vi um sobre uma menina cujo sonho é pilotar aviões."],
   ["them","A film about planes? Is it interesting?","Um filme sobre aviões? É interessante?"],
   ["me","Very interesting, and the last half hour is absolutely thrilling. She flies through a storm!","Muito interessante, e a última meia hora é simplesmente eletrizante. Ela atravessa uma tempestade!"],
   ["them","Wow! Who's in it?","Nossa! Quem está no filme?"],
   ["me","That Irish actress **whose** voice you love. And her dad**, who** is afraid of heights**,** is really funny.","Aquela atriz irlandesa cuja voz você adora. E o pai dela, que tem medo de altura, é muito engraçado."],
   ["them","Ha ha! And where does it happen?","Haha! E onde se passa?"],
   ["me","In a small town in Scotland**, where** it rains all the time.","Numa cidadezinha da Escócia, onde chove o tempo todo."],
   ["them","And the ending? No spoilers, please!","E o final? Sem spoilers, por favor!"],
   ["me","It's very moving. I cried on the bus home!","É muito emocionante. Eu chorei no ônibus, voltando para casa!"],
   ["them","Then my brother**, who** hates sad films**,** can stay at home.","Então o meu irmão, que odeia filme triste, pode ficar em casa."],
   ["me","Good idea. The Star Cinema**, which** is near your flat**,** is showing it on Friday.","Boa ideia. O Star Cinema, que fica perto do seu apartamento, vai passar o filme na sexta."],
   ["them","Perfect! You get the tickets, and I'll bring the tissues. A big box!","Perfeito! Você compra os ingressos, e eu levo os lenços de papel. Uma caixa grande!"]],
  brk:[0,4,8],
  convQs:[
   ["What happens in this conversation?",["You and Nina make a plan for Friday.","You and Nina disagree about a film.","You and Nina plan a trip to Scotland."],"gist","You recommend a film, and you decide to see it together on Friday. ⟦Você recomenda um filme, e vocês combinam de ver na sexta.⟧"],
   ["What do you say about the film?",["The best part is near the end.","The flying scenes are too long.","The story is true and very sad."],"paraphrase","The last half hour is absolutely thrilling. ⟦A última meia hora é eletrizante.⟧"],
   ["Nina has never heard of the main actress.",["False","True","The text doesn't say"],"tfng","Nina loves this actress's voice, so she knows her. ⟦A Nina adora a voz da atriz, então já a conhece.⟧"],
   ["Why does Nina want to bring a big box?",["She thinks she'll cry too.","She wants to share some food.","She's getting a cold this week."],"inference","Tissues are for your eyes and nose. The ending is very moving. ⟦Tissues são lenços de papel, e o final é emocionante.⟧"]],
  ans:[-1,3,5,11],
  nuT:R,nuEx:{},
  prodStep:"Your turn: A film, a person, a place",prodTitle:["Tell a friend about a film, a person and a place","Conte a um amigo sobre um filme, uma pessoa e um lugar"],prodIntro:["Write 3 sentences. Add some extra information.","Escreva 3 frases. Acrescente alguma informação extra."],prodDone:["Real task: recommend and describe","Tarefa real: recomendar e descrever"],prodUnit:["sentences","frases"],
  prod:[
   ["A film, a series or a book, with whose","Um filme, uma série ou um livro, com whose","It's a series about a doctor whose patients are all famous."],
   ["A person you know, with who between commas","Uma pessoa que você conhece, com who entre vírgulas","My aunt, who is a nurse, loves sad films."],
   ["A place or a thing you love, with where or which after a comma","Um lugar ou uma coisa que você adora, com where ou which depois da vírgula","Olinda, where my parents live, is beautiful in February."]],
  need:[
   ["\\bwhose\\s+\\w+","Use whose and a noun: a doctor whose patients are all famous.","Use whose e um substantivo: a doctor whose patients are all famous."],
   [",\\s*who(se)?\\b","Put a comma before who: My aunt, who is a nurse, loves sad films.","Coloque vírgula antes de who: My aunt, who is a nurse, loves sad films."],
   [",\\s*(where|which)\\b","Put a comma before where or which: Olinda, where my parents live, is beautiful.","Coloque vírgula antes de where ou which: Olinda, where my parents live, is beautiful."]],
  checks:[
   [",\\s*that\\s+(is|was|lives|lived|works|worked|has|had|loves|plays)\\b","After a comma, use who or which, never that.","Depois da vírgula, use who ou which, nunca that."],
   ["\\b(who|which)\\s+(he|she|it|they)\\s+(is|was|lives|works|has|plays|loves)\\b","Don't repeat the subject: my uncle, who lives in Natal.","Não repita o sujeito: my uncle, who lives in Natal."],
   ["\\b(who|that)\\s+(his|her|their|its)\\s+\\w+","For possession, use whose: a girl whose dream is to fly.","Para posse, use whose: a girl whose dream is to fly."],
   ["\\bwhose\\s+(his|her|their|its|the)\\b","After whose comes the noun: whose songs, not whose her songs.","Depois de whose vem o substantivo: whose songs, e não whose her songs."]],
  prac:[
   ["I have a friend ___ mother was a pilot.",["whose","who","who her"],"grammar","Your friend's mother is whose mother. ⟦A mãe do amigo: whose mother.⟧"],
   ["My grandfather, ___ loves westerns, knows every actor.",["who","that","which"],"grammar","He's a person, and there is a comma. Use who. ⟦É uma pessoa, e há vírgula. Use who.⟧"],
   ["This sofa, ___ was very cheap, is perfect for film nights.",["which","that","what"],"grammar","A sofa is a thing, and there is a comma. Use which. ⟦Sofá é uma coisa, e há vírgula. Use which.⟧"],
   ["Gramado, ___ they have a film festival, is busy in August.",["where","which","that"],"grammar","The festival is in that place, so use where. ⟦O festival é naquele lugar, então use where.⟧"],
   ["Which sentence is right?",["That's the singer whose songs I love.","That's the singer whose her songs I love.","That's the singer who songs I love."],"grammar","After whose comes the noun: whose songs. ⟦Depois de whose vem o substantivo: whose songs.⟧"],
   ["The ending was very ___. Everybody cried.",["moving","moved","move"],"grammar","The film gives the feeling, so use -ing. ⟦O filme causa a emoção, então use -ing.⟧"],
   ["The last scene was ___ thrilling!",["absolutely","very much","too much"],"grammar","Thrilling is a strong adjective, so use absolutely. ⟦Thrilling é um adjetivo forte, então use absolutely.⟧"]],
  cans:[["I can use whose: It's about a girl whose dream is to fly.","Eu sei usar whose: It's about a girl whose dream is to fly."],["I can add extra information: My brother, who hates sad films, can stay at home.","Eu sei acrescentar informação extra: My brother, who hates sad films, can stay at home."],["I can recommend a film and say why it's good.","Eu sei recomendar um filme e dizer por que ele é bom."]]});
 I.l2.nuEx[R]=["I saw a film about a girl whose dream is to fly planes.","My brother, who hates sad films, can stay at home.","The Star Cinema, which is near your flat, is showing it on Friday.","It happens in a small town in Scotland, where it rains all the time."];
 Object.assign(G[R],{
  story:'You '+r("tell")+' Nina about a girl '+y("whose")+' dream '+r("is")+' to fly planes. Her dad'+y(", who")+' '+r("is")+' afraid of heights'+y(",")+' '+r("is")+' very funny. Nina '+r("loves")+' the idea, but her brother'+y(", who")+' '+r("hates")+' sad films'+y(",")+' '+r("is staying")+' at home.',
  leg:leg("Pink = the verbs in the story","Yellow = whose and the commas with who"),
  vis:vis("whose for possession, and commas for extra information",[["possession","whose","a girl whose dream is to fly"],["extra",", who ,","My brother, who hates sad films, …"]]),
  rule:"Use whose for possession. Put extra information between commas, with who, which or where.",
  uses:[{n:"whose",v:{s:[["a girl","n"],["whose","k"],["dream is to fly","n"]],ar:1},u:"Her dream, his voice, their dog: use whose + noun.",e:"I [have] a friend **whose** sister is a pilot."},
   {n:"Extra information",v:{two:[["extra","My brother**, who** hates sad films**,** …",1],["necessary","the man **who** lives next door",0]]},u:"You can take it out, and the sentence still works.",e:"My boss**, who** [is] usually calm**,** got angry."},
   {n:"who, which or where?",v:{s:[["👤 , who","k"],["📦 , which","k"],["📍 , where","k"]],note:"✗ , that"},u:"People, things and places. Never use that after the comma.",e:"The cinema**, which** [is] near here**,** is very old."}],
  form:["a girl "+y("whose")+" dream is…","possession: whose + noun","My brother"+y(", who")+" …"+y(","),"extra information: commas"],
  ex:["My boss"+y(", who")+" is usually calm"+y(",")+" got angry yesterday.","Lisbon"+y(", where")+" my sister lives"+y(",")+" is beautiful in spring."],
  pt:"cujo sonho = whose dream · , que odeia filme triste, = , who hates sad films,",
  bad:["My sister, that lives in Lisbon, is a nurse.","My sister"+y(", who")+" lives in Lisbon"+y(",")+" is a nurse."],
  tip:'Portuguese uses que for people and things: “meu irmão, que odeia…”. After a comma, English needs '+y("who")+' for people and '+y("which")+' for things.',
  qs:[["I know a man ___ cat is bigger than my dog.",["whose","who","who his"]],["My laptop, ___ is very old, still works well.",["which","that","what"]],["Why is Nina's brother staying at home in the story?",["He doesn't like that kind of film.","He's afraid of planes and heights.","He's seen the film with her dad."]]]});

 /* ---------- Lesson 3 · calling a sports centre: indirect questions ---------- */
 Object.assign(I.l3,W(2),{
  sit:{t:"Calling a sports centre",en:"You want to learn to swim. You call a sports centre to ask some questions. Later, you write an email to another course.",pt:"Você quer aprender a nadar. Liga para um centro esportivo para fazer algumas perguntas. Depois, escreve um e-mail para outro curso."},
  warm:[
   ["That's the girl ___ brother teaches yoga.",["whose","who","who's"],"recall","The brother is hers, so use whose. ⟦O irmão é dela, então use whose.⟧"],
   ["My dentist, ___ is 70, runs every morning.",["who","that","which"],"recall","A dentist is a person, and there is a comma. Use who. ⟦É uma pessoa, e há vírgula. Use who.⟧"],
   ["These shoes, ___ were a present, are perfect for running.",["which","that","what"],"recall","Shoes are things, and there is a comma. Use which. ⟦São coisas, e há vírgula. Use which.⟧"]],
  conv:[
   ["them","Good morning, City Sports Centre. How can I help?","Bom dia, City Sports Centre. Como posso ajudar?"],
   ["me","Hi. Could you tell me **what time the pool opens** on Saturdays?","Oi. Você poderia me dizer que horas a piscina abre aos sábados?"],
   ["them","It opens at seven, but the water is much warmer after nine!","Abre às sete, mas a água fica bem mais quente depois das nove!"],
   ["me","Good to know! I'd also like to know **if there are classes** for adults.","Bom saber! Também queria saber se há aulas para adultos."],
   ["them","Yes, on Tuesday and Thursday evenings. Our teacher, Dan, is very patient.","Sim, às terças e quintas à noite. O nosso professor, o Dan, é muito paciente."],
   ["me","Perfect, I'm a terrible student! Do you know **how much a month costs**?","Perfeito, sou um desastre como aluno(a)! Você sabe quanto custa por mês?"],
   ["them","It's thirty pounds, and you don't pay anything for the first class.","São trinta libras, e você não paga nada pela primeira aula."],
   ["me","Great! And where is the centre?","Ótimo! E onde fica o centro?"],
   ["them","We're on Mill Road, behind the library.","Ficamos na Mill Road, atrás da biblioteca."],
   ["me","Oh, I'm next to the library now! Could you tell me **where the entrance is**?","Ah, estou do lado da biblioteca agora! Você poderia me dizer onde é a entrada?"],
   ["them","Look for a big blue door. It's next to the car park.","Procure uma porta azul grande. Fica ao lado do estacionamento."],
   ["me","I can see it, thank you! Do you know **whether there's a class** tonight?","Estou vendo, obrigado(a)! Você sabe se tem aula hoje à noite?"],
   ["them","There is, at seven, and there are still two places. Come in!","Tem, às sete, e ainda há duas vagas. Pode entrar!"]],
  brk:[0,5,9],
  convQs:[
   ["Why are you calling?",["To find out about swimming lessons.","To book the pool for a Saturday party.","To ask for a job as a swimming teacher."],"gist","You ask about times, classes, the price and the place. ⟦Você pergunta sobre horários, aulas, preço e lugar.⟧"],
   ["Who could easily go to the swimming classes?",["Someone who works in the daytime.","Someone who is only free at weekends.","Someone who works every evening."],"inference","The classes are on Tuesday and Thursday evenings. ⟦As aulas são às terças e quintas à noite.⟧"],
   ["You have to pay before you can try a class.",["False","True","The text doesn't say"],"tfng","You don't pay anything for the first class. ⟦A primeira aula é grátis.⟧"],
   ["What do you find out when Amy gives you the address?",["You're already very close.","You're in the wrong part of town.","You need to take a bus."],"inference","The centre is behind the library, and you're next to the library now. ⟦O centro fica atrás da biblioteca, e você está do lado dela.⟧"]],
  ans:[-1,4,6,9],
  nuT:D,nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: a polite email",use:"These sentences work in almost any email to a school, a club or a shop.",pt:"Estas frases servem para quase todo e-mail a uma escola, um clube ou uma loja.",form:[["start","I'm writing to ask about your evening course."],["ask","I'd also like to know if there is a free class."],["end","I look forward to hearing from you."]],ex:["I'm writing to ask about your photography course.","I'd also like to know if there are evening classes.","I look forward to hearing from you soon."],bad:[["I look forward to hear from you.","I look forward to hearing from you."],["I want know about the course.","I'd like to know about the course."]]}],
  prodStep:"Your turn: An email to a course",prodIntro:["Write the three parts of the email.","Escreva as três partes do e-mail."],prodDone:["Real task: write to a course","Tarefa real: escreva para um curso"],
  prod:[
   ["Who you are and why you're writing","Quem você é e por que está escrevendo","Hello, my name is Paula, and I'm writing to ask about your photography course.","long"],
   ["Two polite questions, with Could you tell me… and I'd like to know if…","Duas perguntas educadas, com Could you tell me… e I'd like to know if…","Could you tell me how much the course costs? I'd also like to know if there is a free class.","long"],
   ["A polite ending","Um final educado","Thank you for your help. I look forward to hearing from you.","long"]],
  need:[
   ["\\b(my name|i'm|i am|interested|writing|would like|i'd like)\\b","Say who you are and why you're writing: My name is Paula, and I'm writing to ask about your course.","Diga quem você é e por que escreve: My name is Paula, and I'm writing to ask about your course."],
   ["\\b((could|can|would) you (please )?(tell me|let me know)|do you know|i was wondering|i wonder|i('d| would) (also )?like to (know|ask))\\b","Use an indirect question: Could you tell me how much the course costs?","Use uma pergunta indireta: Could you tell me how much the course costs?"],
   ["\\b(thank|thanks|look(ing)? forward|regards|best wishes|sincerely)\\b","End politely: Thank you for your help. I look forward to hearing from you.","Termine com educação: Thank you for your help. I look forward to hearing from you."]],
  prac:[
   ["Could you tell me where the changing room ___?",["is","is it","does it"],"grammar","The subject is the changing room, and the verb comes after it. ⟦O sujeito é the changing room, e o verbo vem depois.⟧"],
   ["Do you know what time the gym ___?",["closes","does close","close"],"grammar","There is no does, so the -s goes on the verb. ⟦Não há does, então o -s vai no verbo.⟧"],
   ["I'd like to know ___ I need a swimming cap.",["if","what","do"],"grammar","The answer is yes or no, so use if. ⟦A resposta é sim ou não, então use if.⟧"],
   ["Can you tell me when ___?",["the course started","did the course start","started the course"],"grammar","With no did, the verb shows the past: started. ⟦Sem did, o verbo mostra o passado: started.⟧"],
   ["Which question is right?",["Do you know who the teacher is?","Do you know who is it the teacher?","Do you know who does the teacher is?"],"grammar","Put the subject before the verb: the teacher is. ⟦O sujeito vem antes do verbo: the teacher is.⟧"],
   ["Excuse me. Where ___?",["is the pool","the pool is","does the pool is"],"grammar","This is a direct question, so is comes before the subject. ⟦Esta pergunta é direta, então is vem antes do sujeito.⟧"],
   ["Our coach, ___ is from Wales, sings all the time.",["who","that","which"],"grammar","A coach is a person, and there is a comma. Use who. ⟦É uma pessoa, e há vírgula. Use who.⟧"]],
  cans:[["I can ask politely: Could you tell me what time the pool opens?","Eu sei perguntar com educação: Could you tell me what time the pool opens?"],["I can ask yes or no questions politely: I'd like to know if there are classes.","Eu sei perguntar com if: I'd like to know if there are classes."],["I can write a short email to a school or a club.","Eu sei escrever um e-mail curto para uma escola ou um clube."]]});
 I.l3.nuEx[D]=["Could you tell me what time the pool opens on Saturdays?","I'd also like to know if there are classes for adults.","Do you know how much a month costs?","Could you tell me where the entrance is?"];
 Object.assign(G[D],{
  story:'You '+r("call")+' a sports centre. “Could you tell me what time '+y("the pool opens")+'? Do you know how much '+y("a month costs")+'?” Then you '+r("ask")+' where '+y("the entrance is")+'. It'+r("'s")+' next to the car park, and you '+r("can see")+' it already!',
  leg:leg("Pink = the other verbs","Yellow = subject + verb, with no do"),
  rule:"After Could you tell me or Do you know, use subject + verb, with no do.",
  uses:[{n:"Subject + verb",v:{two:[["direct","Where **is it**?",0],["indirect","Do you know where **it is**?",1]]},u:"Put the subject first, and then the verb.",e:"Do you know where the entrance [is]?"},
   {n:"No do, does or did",v:{two:[["direct","What time **does** it **open**?",0],["indirect","Do you know what time it **opens**?",1]]},u:"The -s or the past goes back to the verb.",e:"Can you tell me why she [left]?"},
   {n:"Yes or no? Use if",v:{s:[["if","k"],["there","n"],["are","v"],["classes","n"]]},u:"No question word? Use if or whether.",e:"I’d like to know **if** there [are] classes."}],
  form:["Where "+y("is it")+"?","direct question","Could you tell me where "+y("it is")+"?","indirect question: subject + verb"],
  pt:"Você sabe onde fica? = Do you know where it is?",
  bad:["Could you tell me where is the entrance?","Could you tell me where the entrance "+y("is")+"?"],
  tip:'In Portuguese, “onde é a entrada” works in both questions. In English, the order changes: Where '+y("is the entrance")+'? Do you know where '+y("the entrance is")+'?',
  qs:[["Could you tell me what ___?",["this word means","does this word mean","means this word"]],["Do you know ___ the shop sells towels?",["if","what","does"]],["Where is the entrance in the story?",["Near the car park.","Inside the library.","Behind the pool."]]]});

 /* ---------- Lesson 4 · should we move?: contrast ---------- */
 Object.assign(G[C],{
  story:'You and Theo '+r("are comparing")+' two areas. You '+r("like")+' Oak Hill, '+y("even though")+' it never '+r("sleeps")+'. In Riverside, '+y("although")+' the kitchen '+r("is")+' tiny, the living room '+r("is")+' huge. You '+r("love")+' the flat, '+y("despite")+' the stairs.',
  leg:leg("Pink = the verbs in the story","Yellow = the words of contrast"),
  vis:vis("although and even though with a sentence, despite with a noun or -ing",[["🍳","although","it is tiny"],["🚌","even though","it is far"],["🪜","despite","the stairs"]]),
  rule:"Although and even though take a subject and a verb. Despite and in spite of take a noun or ‑ing.",
  uses:[{n:"although, even though",v:{two:[["surprising","**although** it’s far",0],["very surprising","**even though** it’s far",1]]},u:"Use a subject and a verb next. Even though is stronger.",e:"I like the flat, **even though** it [is] far."},
   {n:"despite, in spite of",v:{two:[["noun","**despite** the stairs",1],["-ing","**despite** having no lift",1]]},u:"Use a noun or -ing next, not a subject and a verb.",e:"**Despite** [having] no lift, it’s a great flat."},
   {n:"however",v:{two:[["one sentence","**Although** it’s far, I like it.",0],["two sentences","It’s far. **However**, I like it.",1]]},u:"However starts a new sentence, with a comma. It’s more formal.",e:"The flat [is] great. **However**, it [is] far."}],
  form:[y("Although")+" it was late, we continued.","although + subject + verb",y("Despite")+" the rain, we went out.","despite + noun or -ing"],
  ex:["The plan was good. "+y("However")+", it was too expensive.",y("In spite of")+" the traffic, we arrived on time."],
  pt:"Embora chova = although it rains · Mesmo estando doente = even though I was ill · Apesar da chuva = despite the rain",
  bad:["Despite of the stairs, I loved the flat.",y("Despite")+" the stairs, I loved the flat."],
  tip:'“Apesar de” has de. In English, '+y("in spite of")+' has of, but '+y("despite")+' doesn\'t: '+y("in spite of")+' the rain, '+y("despite")+' the rain.',
  qs:[["___ it was cold, the beach was full.",["Although","Despite","However,"]],["She finished the race ___ the pain in her foot.",["despite","although","despite of"]],["In the story, what is the problem with the new flat?",["There are too many stairs.","The living room is too small.","The area is too noisy at night."]]]});

 /* ---------- Lesson 5 · Leo's month at home: purpose, and the mini-test of the module ---------- */
 Object.assign(I.l5,W(4),{
  sit:{t:"Leo's month at home",en:"Remember your friend Leo? He tried working from home for a month, and now he tells you how it went. Then you do a mini-test about this module.",pt:"Lembra do seu amigo Leo? Ele testou trabalhar de casa por um mês e agora conta como foi. Depois você faz um mini-teste sobre este módulo."},
  warm:[
   ["___ she was tired, she helped me with the boxes.",["Although","Despite","However,"],"recall","A subject and a verb come next, so use although. ⟦Depois vem sujeito e verbo, então use although.⟧"],
   ["They went swimming ___ the cold water.",["in spite of","although","in spite"],"recall","The cold water is a noun, so use in spite of. ⟦The cold water é um substantivo, então use in spite of.⟧"],
   ["I laughed at his joke, ___ I didn't understand it.",["even though","despite","in spite of"],"recall","A subject and a verb come next, so use even though. ⟦Depois vem sujeito e verbo, então use even though.⟧"],
   ["Despite ___ no experience, Rita got the job.",["having","she had","to have"],"recall","After despite, the verb takes -ing. ⟦Depois de despite, o verbo leva -ing.⟧"]],
  conv:[
   ["them","Guess what? I tried working from home for a month, like you suggested.","Adivinha? Testei trabalhar de casa por um mês, como você sugeriu."],
   ["me","Really? How did it go?","Sério? Como foi?"],
   ["them","Not bad! I got up at seven every day **to go** for a run.","Nada mal! Eu acordava às sete todo dia para correr."],
   ["me","You? Running? I don't believe it!","Você? Correndo? Não acredito!"],
   ["them","Well, I ran to the bakery **to get** warm bread. It still counts!","Bom, eu corria até a padaria para comprar pão quentinho. Conta também!"],
   ["me","Ha ha! And the noise from your neighbours?","Haha! E o barulho dos seus vizinhos?"],
   ["them","I bought headphones **so that** I **could** concentrate.","Comprei fones para conseguir me concentrar."],
   ["me","Smart. What about your boss? He hates new ideas!","Esperto. E o seu chefe? Ele odeia novidade!"],
   ["them","I sent him a report every Friday **so that** he **could** see my results.","Eu mandava um relatório toda sexta para que ele pudesse ver os meus resultados."],
   ["me","Just like I said! Bosses love paper.","Como eu falei! Chefe adora papel."],
   ["them","They do! Then he wrote to everybody: “**In order to** save paper, we will all work from home on Mondays.”","Adora mesmo! Aí ele escreveu para todo mundo: “A fim de economizar papel, todos trabalharemos de casa às segundas.”"],
   ["me","To save paper? The man who prints his emails?","Economizar papel? O homem que imprime os e-mails?"],
   ["them","That's him! But I still go in on Fridays, **so as not to** miss the team lunch.","Ele mesmo! Mas eu ainda vou às sextas, para não perder o almoço da equipe."],
   ["me","You see? People need company!","Viu só? As pessoas precisam de companhia!"]],
  brk:[0,5,10],
  convQs:[
   ["What is Leo telling you about?",["How his month at home went.","Why he's looking for a new job.","How he became a good runner."],"gist","He talks about his mornings, the noise and his boss. ⟦Ele fala das manhãs, do barulho e do chefe.⟧"],
   ["What was the real reason for Leo's morning run?",["He wanted a nice breakfast.","He needed to feel less stressed.","He was training for a race."],"inference","He only ran to the bakery, and he came back with warm bread. ⟦Ele só corria até a padaria e voltava com pão quentinho.⟧"],
   ["Leo's neighbours were quieter after he spoke to them.",["The text doesn't say","True","False"],"tfng","He bought headphones. We don't know if he spoke to them. ⟦Ele comprou fones. Não sabemos se ele falou com os vizinhos.⟧"],
   ["Why is the boss's message a bit funny?",["He uses a lot of paper himself.","He never works on Mondays.","He forgot to send it to Leo."],"inference","He wants to save paper, but he prints his emails. ⟦Ele quer economizar papel, mas imprime os e-mails.⟧"]],
  ans:[-1,4,9,11],
  nuT:P,nuEx:{},
  prodStep:"Your turn: Say why",prodTitle:["Say why you do things","Diga por que você faz as coisas"],prodIntro:["Write 3 sentences about your life and your work or studies.","Escreva 3 frases sobre a sua vida e o seu trabalho ou estudo."],prodDone:["Real task: explain your reasons","Tarefa real: explique os seus motivos"],prodUnit:["sentences","frases"],
  prod:[
   ["Why you are learning English, with to + verb","Por que você está aprendendo inglês, com to + verbo","I'm learning English to get a better job."],
   ["A good habit and the reason, with so that","Um bom hábito e o motivo, com so that","I leave my phone in the kitchen so that I can sleep better."],
   ["A formal sentence for your boss or teacher, with in order to or so as not to","Uma frase formal para o seu chefe ou professor, com in order to ou so as not to","I'd like to leave at four in order to catch my train."]],
  need:[
   ["\\bto\\s+\\w+","Use to + verb: I'm learning English to get a better job.","Use to + verbo: I'm learning English to get a better job."],
   ["\\bso (that )?(i|you|he|she|it|we|they|my|our|the|nobody|everyone|everybody)\\b","Use so that and a subject: so that I can sleep better.","Use so that e um sujeito: so that I can sleep better."],
   ["\\b(in order (not )?to|so as (not )?to)\\b","Use in order to or so as not to: I'd like to leave at four in order to catch my train.","Use in order to ou so as not to: I'd like to leave at four in order to catch my train."]],
  checks:[
   ["\\bfor to\\s+\\w+|\\bfor (study|learn|buy|get|see|meet|practise|relax|speak|understand|find|save|have|be)\\b(?!\\s+(permits?|experience|visas?|reasons|purposes))","To say why, use to + verb: I went out to buy bread.","Para dizer por quê, use to + verbo: I went out to buy bread."],
   ["\\bso that to\\b|\\bso that (not )?(can|could)\\b","So that needs a subject: so that I can.","So that precisa de sujeito: so that I can."],
   ["\\bin order (?!to\\b|not to\\b|that\\b)\\w+","Say in order to and the verb: in order to save time.","Diga in order to e o verbo: in order to save time."],
   ["\\bfor (that )?(i|you|he|she|it|we|they) (can|could)\\b","Para que eu possa is so that I can.","Para que eu possa = so that I can."]],
  pracLabel:"Mini-test",
  prac:[
   ["I called the school ___ about the timetable.",["to ask","for ask","for to ask"],"grammar","To say why, use to + verb. ⟦Para dizer por quê, use to + verbo.⟧"],
   ["He turned the music down ___ the baby could sleep.",["so that","in order to","for"],"grammar","A subject and could come next, so use so that. ⟦Depois vem sujeito e could, então use so that.⟧"],
   ["We took a taxi so as ___ late.",["not to be","to not being","don't be"],"grammar","The negative is so as not to + verb. ⟦A negativa é so as not to + verbo.⟧"],
   ["She went to the market ___ some fresh fish.",["for","to","so that"],"grammar","Fresh fish is a noun, with no verb, so use for. ⟦Só há substantivo, sem verbo, então use for.⟧"],
   ["My parents miss ___ in a small town.",["living","to live","live"],"grammar","After miss, use -ing. ⟦Depois de miss, use -ing.⟧"],
   ["I have a colleague ___ husband is a chef.",["whose","who","who's"],"grammar","The husband is hers, so use whose. ⟦O marido é dela, então use whose.⟧"],
   ["Could you tell me how long ___?",["the meeting takes","does the meeting take","takes the meeting"],"grammar","In an indirect question, the subject comes before the verb. ⟦Na pergunta indireta, o sujeito vem antes do verbo.⟧"],
   ["___ the bad weather, the concert was fantastic.",["Despite","Although","Despite of"],"grammar","The bad weather is a noun, so use despite, with no of. ⟦The bad weather é um substantivo, então use despite, sem of.⟧"]],
  cans:[["I can say why I do something: I ran to the bakery to get bread.","Eu sei dizer por que faço algo: I ran to the bakery to get bread."],["I can explain a reason with so that: I bought headphones so that I could concentrate.","Eu sei explicar um motivo com so that: I bought headphones so that I could concentrate."],["I can sound more formal: In order to save paper, we will work from home.","Eu sei ser mais formal: In order to save paper, we will work from home."]]});
 I.l5.nuEx[P]=["I ran to the bakery to get warm bread.","I bought headphones so that I could concentrate.","In order to save paper, we will all work from home on Mondays.","I go in on Fridays, so as not to miss the team lunch."];
 Object.assign(G[P],{
  story:'Leo '+r("tried")+' working from home. He '+r("ran")+' to the bakery '+y("to get")+' warm bread, and he '+r("bought")+' headphones '+y("so that he could")+' concentrate. He still '+r("goes")+' to the office on Fridays '+y("so as not to miss")+' the team lunch.',
  leg:leg("Pink = what Leo does","Yellow = why he does it"),
  vis:vis("to plus verb, so that plus subject plus can or could, so as not to for the negative",[["🥖","to","I went out to get bread."],["🎧","so that","so that I could concentrate"],["🚫","so as not to","so as not to miss lunch"]]),
  rule:"To say why, use to + verb, or so that + subject + can or could.",
  uses:[{n:"to + verb",v:{s:[["run","n"],["to get","k"],["🥖","n"]],ar:1,note:"✗ for get, ✗ for to get"},u:"This is the short answer to the question Why?",e:"I [ran] to the bakery **to** [get] bread."},
   {n:"so that",v:{two:[["now","so that I **can** hear",0],["past","so that I **could** hear",0]]},u:"Add a subject and can. In the past, use could.",e:"She [spoke] slowly **so that** we [could] understand."},
   {n:"in order to, so as not to",v:{s:[["in order to","k"],["save paper","n"]],ar:1},u:"In order to is more formal. So as not to is the negative.",e:"We [left] early **so as not to** [miss] the train."}],
  form:["I study at night "+y("to")+" practise.","to + verb","I wrote it down "+y("so that")+" I "+y("could")+" remember.","so that + subject + can or could"],
  ex:["She spoke slowly "+y("so that")+" everyone "+y("could")+" understand.","We met "+y("in order to")+" discuss the plan."],
  pt:"para comprar = to buy · para que eu possa = so that I can · para não perder = so as not to miss",
  bad:["I went out for buy bread.","I went out "+y("to")+" buy bread."],
  tip:'Portuguese uses para before verbs and nouns. English uses '+y("to")+' before a verb and '+y("for")+' before a noun: I went out '+y("to")+' buy bread. I went out '+y("for")+' bread.',
  qs:[["I need my glasses ___ the menu.",["to read","for read","for to read"]],["Dad whispered so that we ___ hear him.",["couldn't","not could","don't could"]],["Why does Leo go to the office on Fridays in the story?",["To eat with his colleagues.","To get away from the noise.","To buy bread at the bakery."]]]});

 /* “I'd like to know that…” is possible English, so that can't be a wrong option */
 var KN=function(L){for(var i=0;i<(L||[]).length;i++){var x=L[i];if(typeof x==="string")L[i]=x.replace(/^(I'd like to know ___ [^|]*\|(?:if|whether)\|)that\|/,"$1what|");else if(/^I'd like to know ___/.test(x[0]))x[1]=x[1].map(function(o){return o==="that"?"what":o})}};
 [LSN1,LSN2,LSN3].concat(Object.keys(LSNX).map(function(n){return LSNX[n]})).forEach(function(S){if(S[id])KN(S[id].q)});Object.keys(BK[id]).forEach(function(k){KN(BK[id][k])});KN(m.quiz);KN(XQ[id]);

 /* ---------- lesson games ---------- */
 LESSON_GAME[id]=["penalty","hoops","darts","race","cross"];
 /* let / make + person + verb is not taught in this module: these sentences stay in the Arcade but leave the lesson games */
 [1,2,3,4,5].forEach(function(n){var S=LSNX[n]&&LSNX[n][id];if(S)["q","z","b"].forEach(function(k){S[k]=S[k].filter(function(x){return !/\b(let me (___|to choose)|lets us|let you watch|made every\w+ (laugh|to cry))/.test(x)})})});
})();
