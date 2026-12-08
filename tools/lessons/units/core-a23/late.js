/* a2-3 · one point per lesson: L1 should · L2 have to and must (new) · L3 mustn't or don't have to · L4 had to */
(function(){
 var ID="a2-3",S1="Should: advice",S2="Have to and must: rules",S3="Mustn't or don't have to?",S4="Had to / didn't have to: rules in the past",I=INPUT2[ID],G=GSL[ID],g=GR[ID];
 /* ---------- grammar guide ---------- */
 GRSET(ID,"Should, have to, must",{t:S1,
  use:"Use should to say what is a good idea, and shouldn't to say what is a bad idea. It is advice, so the other person can choose.",
  pt:"Use should para dizer o que é uma boa ideia e shouldn't para dizer o que é uma má ideia. É um conselho, então a outra pessoa pode escolher.",
  form:[["a good idea","You should drink warm water."],["a bad idea","You shouldn't talk too much."],["question","Should I see a doctor? What should I do?"],["another way","It's important to rest. It's a good idea to change the day."]],
  ex:["You should take them with food.","You shouldn't spend all day in the cold wind.","What else should I do?"],
  bad:["You should to rest.","You should rest."]});
 g.pts[0].warn=["**Should** is the same for everybody, and the next verb never changes: She **should rest**."];
 USES[ID][0]=[["Use **should** to give **advice**. You think it is **a good idea**.",["You **should** sleep more.","He **should** see a dentist."]],
  ["Use **shouldn't** when you think it is **a bad idea**.",["You **shouldn't** drink coffee at night.","She **shouldn't** drive today."]],
  ["To **ask for advice**, put **should** before the person.",["**Should** I call her?","What **should** we do now?"]],
  ["You can also start with **It's important to** or **It's a good idea to**.",["**It's important to** drink water.","**It's a good idea to** arrive early."]]];
 GX[ID][0]={tips:["After should, use the simple verb. There is no to and no -s.","Do not use do, does or don't with should. Say Should I…? and You shouldn't…","Use It's at the beginning of the sentence: It's important to rest."],
  tl:[["Você deveria descansar.","You should rest."],["Ela não deveria dirigir.","She shouldn't drive."],["O que eu devo fazer?","What should I do?"],["É importante dormir bem.","It's important to sleep well."]],
  note:"In Portuguese you say deveria, devia or é melhor. In English, should does all these jobs."};
 HOOK[ID][0]="SHOULD = a good idea 👍 · SHOULDN'T = a bad idea 👎";
 KW[ID][0]="should,shouldn't,It's important to,It's a good idea to";
 HLT[ID][0]=["deveria|should","não deveria|shouldn't","devo|should","É importante|It's important to"];
 GRADD(ID,1,{t:S2,
  use:"Use have to and must to say that something is necessary, often because there is a rule. The meaning is almost the same. Have to is more common in conversation. Must is very common in signs and written rules.",
  pt:"Use have to e must para dizer que algo é necessário, muitas vezes porque existe uma regra. O sentido é quase o mesmo. Have to é mais comum na conversa. Must é muito comum em placas e regras escritas.",
  form:[["I, you, we, they","You have to bring a towel."],["he, she, it","He has to wear a cap."],["question","Do I have to pay today? Does he have to wear one?"],["must","You must have a shower first."]],
  ex:["Nurses have to wear a uniform at work.","Does she have to work on Saturdays?","Drivers must stop at a red light."],
  bad:["You must to fill in the form.","You must fill in the form."],
  warn:["With he, she, it and everybody, say **has to**: Everybody **has to** wear a cap."]},
  [[["Use **have to** for **rules** and for things that are **necessary**.",["I **have to** wear a uniform at work.","She **has to** be at school at seven."]],
    ["Use **do** or **does** to **ask** about rules.",["**Do** we **have to** pay now?","What time **does** he **have to** leave?"]],
    ["Use **must** for a **strong** rule. It is common in **signs** and written rules.",["Passengers **must** wear a seat belt.","You **must** show your ticket."]]],
   {tips:["Have to changes with the person: I have to, she has to. Must never changes.","Questions with have to need do or does: Do I have to…?","After must there is no to: You must wait."],
    tl:[["Eu tenho que estudar hoje.","I have to study today."],["Ela tem que usar uniforme.","She has to wear a uniform."],["A gente tem que pagar?","Do we have to pay?"],["Vocês têm que esperar aqui.","You must wait here."]],
    note:"Ter que is have to, never have that. The word que becomes to: Tenho que ir = I have to go."},
   "HAVE TO has a to. MUST has no to.","have to,has to,must",["tenho que|have to","tem que|has to","tem que|have to","têm que|must"],undefined]);
 USES[ID][2]=[["**Mustn't** = it is **not allowed**. You have no choice.",["You **mustn't** eat here.","We **mustn't** be late for the exam."]],
  ["**Don't have to** = it is **not necessary**. You can choose.",["You **don't have to** come.","She **doesn't have to** pay."]]];
 GX[ID][2]={tips:["Stop and think: is it not allowed, or is it just not necessary?","With he and she, say doesn't have to: He doesn't have to work today.","For a rule, you can also say can't: You can't use your phone here."],
  tl:[["Você não pode dirigir.","You mustn't drive."],["Você não precisa pagar.","You don't have to pay."],["Ela não precisa vir.","She doesn't have to come."]],
  note:"Ter que and have to are almost the same, but the negative is a trap. Não tem que can sound like a prohibition in Portuguese. Don't have to only means that it is not necessary."};
 HLT[ID][2]=["não pode|mustn't","não precisa|don't have to","não precisa|doesn't have to"];
 GRADD(ID,3,{t:S4,
  use:"Use had to when something was necessary in the past, and didn't have to when it wasn't necessary. Must has no past form, so use had to.",
  pt:"Use had to quando algo era necessário no passado e didn't have to quando não era necessário. Must não tem passado, então use had to.",
  form:[["necessary","I had to wear a uniform at my last job."],["not necessary","We didn't have to work on Sundays."],["question","Did you have to work at the weekend?"],["must","Now: I must finish this. Yesterday: I had to finish it."]],
  ex:["At my old school, we had to wear a uniform.","She didn't have to pay for the course.","Did you have to work late yesterday?"],
  bad:["I must work yesterday.","I had to work yesterday."],
  warn:["After did and didn't, use **have to**: We **didn't have to** pay."]},
  [[["**Had to** = it **was necessary**.",["I **had to** get up at five.","She **had to** take a taxi."]],
    ["**Didn't have to** = it **wasn't necessary**.",["We **didn't have to** wait.","He **didn't have to** cook."]],
    ["To **ask** about the past, use **Did … have to**.",["**Did** you **have to** pay?","Why **did** they **have to** leave?"]]],
   {tips:["Had to is the same for everybody: I had to, she had to, they had to.","After did and didn't, say have to, not had to.","Must has no past. Say had to."],
    tl:[["Eu tive que trabalhar ontem.","I had to work yesterday."],["A gente não precisou pagar.","We didn't have to pay."],["Você teve que esperar?","Did you have to wait?"]],
    note:"Tive que and tinha que are both had to in English."},
   "MUST and HAVE TO have the same past: HAD TO.","had to,didn't have to,have to",["tive que|had to","não precisou|didn't have to","teve que|have to"],undefined]);
 if(typeof GXWHY!=="undefined"){var W=(GXWHY[ID]||[])[0];GXWHY[ID]=[
  {x:["You should to rest","You don't should drive"],pt:["Você deveria [descansar].","Você [não deveria] dirigir."],en:["You should [rest].","You [shouldn't] drive."],tip:"Depois de should, o verbo vem sem to. A negativa é shouldn't, sem don't."},
  {x:["I have that study","She have to pay"],pt:["Eu [tenho que] estudar.","Ela [tem que] pagar."],en:["I [have to] study.","She [has to] pay."],tip:"Ter que é have to. Com he e she, use has to."},W,
  {x:["I must work yesterday","We didn't had to pay"],pt:["Eu [tive que] trabalhar ontem.","A gente [não precisou] pagar."],en:["I [had to] work yesterday.","We [didn't have to] pay."],tip:"O passado de must e de have to é had to. Depois de didn't, use have to."}]}
 if(typeof CU!=="undefined"&&CU[ID])CU[ID][1]=2;
 if(typeof DWN!=="undefined"&&DWN[ID])DWN[ID].pt=/^have to and must/i;
 g.qc=[["You look cold. You ___ a jacket.",["should wear","should to wear","should wearing"],"After should, use the simple verb with no to."],["I can't sleep at night. What ___ do?",["should I","I should","do I should"],"In questions, should comes before the person."]].concat(g.qc);

 /* ---------- slides ---------- */
 G[S1]={story:'The plane <b class="gsr">was</b> freezing, and now you <b class="gsr">have</b> a sore throat. Nadia <b class="gsr">says</b>: “You <b class="gsy">should drink</b> warm water, and you <b class="gsy">shouldn\'t talk</b> too much.” But you <b class="gsr">love</b> talking!',
  leg:LEG("Pink = the verbs in the story","Yellow = advice: should, shouldn't"),
  vis:'<div role="img" aria-label="should is a good idea, shouldn\'t is a bad idea, Should I asks for advice" class="gsvis"><span style="color:var(--muted)">👍 a good idea</span><b class="gsy">should</b><span>drink water</span><span style="color:var(--muted)">👎 a bad idea</span><b class="gsy">shouldn\'t</b><span>talk a lot</span><span style="color:var(--muted)">🙋 ask for advice</span><b class="gsy">Should I</b><span>see a doctor?</span></div>',
  rule:"should + verb = a good idea. shouldn't + verb = a bad idea.",
  uses:[{n:"Give advice",v:{ic:"👍",cap:"**should** · **shouldn’t**"},u:"Say what is a good or a bad idea. The person can choose.",e:"He [should go] to bed early."},
   {n:"Ask for advice",v:{s:[["Should","v"],["I","n"],["call her?","v"]],note:"⇄ should goes first"},u:"Should comes before the person. There is no do.",e:"What [should] I [wear]?"},
   {n:"Another way",v:{ic:"💬",cap:"It’s **important to** · It’s **a good idea to**"},u:"Start with It’s and use to before the verb.",e:"It’s a good idea [to arrive] early."}],
  pt:"deveria, devia = should. Não deveria = shouldn't.",
  bad:["You should to rest.",'You <b class="gsy">should rest</b>.'],
  tip:'The verb after <b class="gsy">should</b> never changes. There is no to and no -s: She <b class="gsy">should rest</b>.',
  qs:[["It's late. ___ a taxi?",["Should we take","Do we should take","Should we to take"]],["Rita works too much. She ___ a holiday.",["should have","should has","should to have"]],["In the story, what is a bad idea?",["Talking a lot.","Drinking water.","Asking for help."]]],
  ptx:{rule:"should + verbo = uma boa ideia. shouldn't + verbo = uma má ideia.",n:["Dar um conselho","Pedir um conselho","Outro jeito"],
   u:["Diga o que é uma boa ou uma má ideia. A pessoa escolhe.","Should vem antes da pessoa. Não existe do.","Comece com It’s e use to antes do verbo."],note:[null,"⇄ should vem primeiro",null],
   leg:LEG("Rosa = os verbos da história","Amarelo = conselhos: should, shouldn't"),
   tip:'O verbo depois de <b class="gsy">should</b> nunca muda. Não tem to nem -s: She <b class="gsy">should rest</b>.'}};
 G[S2]={story:'You <b class="gsr">can\'t</b> swim, so you <b class="gsr">go</b> to a swimming course with Rui. Everybody <b class="gsy">has to wear</b> a cap. Rui <b class="gsr">has</b> no hair, but he <b class="gsy">has to wear</b> one too! And you <b class="gsy">must have</b> a shower first.',
  leg:LEG("Pink = the verbs in the story","Yellow = rules: have to, has to, must"),
  vis:'<div role="img" aria-label="I, you, we, they have to; he, she, everybody has to; must for everybody with no to" class="gsvis"><span style="color:var(--muted)">I, you, we, they</span><b class="gsy">have to</b><span>pay</span><span style="color:var(--muted)">he, she, everybody</span><b class="gsy">has to</b><span>pay</span><span style="color:var(--muted)">the same for all</span><b class="gsy">must</b><span>pay</span></div>',
  rule:"have to + verb and must + verb = it's necessary. With he and she, say has to.",
  uses:[{n:"Rules",v:{ic:"📋",cap:"you **have to** · she **has to**"},u:"It’s necessary, often because of a job, a place or the law.",e:"My brother [has to wear] a uniform."},
   {n:"Questions",v:{s:[["Do","v"],["we","n"],["have to pay?","v"]],note:"do or does + have to"},u:"Use do or does, as with other verbs.",e:"[Does] she [have to work] today?"},
   {n:"Strong rules: must",v:{ic:"❗",cap:"**must** + verb, with no to"},u:"Common in signs and written rules. Must never changes.",e:"All visitors [must sign] this book."}],
  pt:"ter que = have to, must",
  bad:["I have that study today.",'I <b class="gsy">have to study</b> today.'],
  tip:'In “ter que”, the word que becomes <b class="gsy">to</b> in English: I have <b class="gsy">to</b> go. After <b class="gsy">must</b> there is no to: I <b class="gsy">must go</b>.',
  qs:[["My mum ___ take two buses to work.",["has to","have to","must to"]],["___ we have to bring our lunch?",["Do","Have","Must"]],["Why is the rule funny for Rui?",["He has no hair.","He has no towel.","He has no time."]]],
  ptx:{rule:"have to + verbo e must + verbo = é necessário. Com he e she, diga has to.",n:["Regras","Perguntas","Regras fortes: must"],
   u:["É necessário, muitas vezes por causa do trabalho, do lugar ou da lei.","Use do ou does, como com os outros verbos.","Comum em placas e regras escritas. Must nunca muda."],note:[null,"do ou does + have to",null],cap:[null,null,"**must** + verbo, sem to"],
   leg:LEG("Rosa = os verbos da história","Amarelo = regras: have to, has to, must"),
   tip:'Em “ter que”, o que vira <b class="gsy">to</b> em inglês: I have <b class="gsy">to</b> go. Depois de <b class="gsy">must</b> não tem to: I <b class="gsy">must go</b>.'}};
 Object.assign(G[S3],{story:'“You <b class="gsy">mustn\'t play</b> football for three weeks,” Mark <b class="gsr">says</b>. “But you <b class="gsy">don\'t have to stop</b> all sport.” You <b class="gsr">can</b> watch the match on Saturday, but you <b class="gsy">mustn\'t jump</b>!',
  rule:"mustn't = it's not allowed. don't have to = it's not necessary, so you can choose.",
  bad:["You don't have to park here. It's forbidden.",'You <b class="gsy">mustn\'t park</b> here. It\'s forbidden.'],
  tip:'In Portuguese, “não tem que” can sound like “não pode”. In English, <b class="gsy">don\'t have to</b> only means “não precisa”. For “não pode”, say <b class="gsy">mustn\'t</b>.',
  qs:[["You ___ use the lift in a fire. It's dangerous.",["mustn't","don't have to","mustn't to"]],["The concert is free. You ___ pay.",["don't have to","mustn't","doesn't have to"]],["“You don't have to stop all sport.” What does Mark mean?",["Some sport is OK.","All sport is bad.","You must play on Saturday."]]]});
 [G[S3].ptx,(typeof GSPTX!=="undefined"&&GSPTX[ID]||{})[S3]].forEach(function(p){if(p)Object.assign(p,{rule:"mustn't = não é permitido. don't have to = não é necessário, então você escolhe.",
  tip:'Em português, “não tem que” pode soar como “não pode”. Em inglês, <b class="gsy">don\'t have to</b> só quer dizer “não precisa”. Para “não pode”, diga <b class="gsy">mustn\'t</b>.'})});
 G[S4]={story:'Last summer, you <b class="gsr">worked</b> in a chicken restaurant, and you <b class="gsy">had to wear</b> a chicken costume! Jo <b class="gsy">didn\'t have to try</b> all forty flavours, but she <b class="gsr">did</b>. Then she <b class="gsy">had to stay</b> in bed.',
  leg:LEG("Pink = the verbs in the story","Yellow = rules in the past"),
  vis:'<div role="img" aria-label="now I have to or I must; last year I had to" class="gsvis"><span style="color:var(--muted)">📅 now</span><b class="gsy">have to, must</b><span>work</span><span style="color:var(--muted)">⏪ last summer</span><b class="gsy">had to</b><span>work</span><span style="color:var(--muted)">⏪ not necessary</span><b class="gsy">didn\'t have to</b><span>work</span></div>',
  rule:"had to = it was necessary. didn't have to = it wasn't necessary.",
  uses:[{n:"It was necessary",v:{t:{now:230,d:[[90,"had to work","o"]]}},u:"The past of have to and the past of must.",e:"We [had to wait] for two hours."},
   {n:"It wasn’t necessary",v:{ic:"🤷",cap:"**didn’t have to**"},u:"There was no rule, so you could choose.",e:"She [didn’t have to pay]. It was free."},
   {n:"Questions",v:{s:[["Did","v"],["you","n"],["have to work?","v"]],note:"did + have to"},u:"After did, say have to, not had to.",e:"Why [did] he [have to leave]?"}],
  pt:"tive que, tinha que = had to. Não precisei = didn't have to.",
  bad:["I must work yesterday.",'I <b class="gsy">had to work</b> yesterday.'],
  tip:'<b class="gsy">Must</b> has no past form. Say <b class="gsy">had to</b>. After did and didn\'t, use have to: We <b class="gsy">didn\'t have to</b> wait.',
  qs:[["Last night we ___ sleep at the airport.",["had to","have to","must"]],["My grandad ___ to wear a uniform at school.",["didn't have","didn't had","doesn't had"]],["Why did Jo have to stay in bed?",["She tried forty flavours.","She worked all night.","She fell in the shop."]]],
  ptx:{rule:"had to = era necessário. didn't have to = não era necessário.",n:["Era necessário","Não era necessário","Perguntas"],
   u:["O passado de have to e o passado de must.","Não havia regra, então você podia escolher.","Depois de did, diga have to, e não had to."],
   leg:LEG("Rosa = os verbos da história","Amarelo = regras no passado"),
   tip:'<b class="gsy">Must</b> não tem passado. Diga <b class="gsy">had to</b>. Depois de did e didn\'t, use have to: We <b class="gsy">didn\'t have to</b> wait.'}};
 if(typeof GSPTX!=="undefined"&&GSPTX[ID])[S1,S2,S4].forEach(function(t){GSPTX[ID][t]=G[t].ptx});

 /* ---------- Lesson 1 · At the pharmacy: should ---------- */
 I.grN=1;
 I.conv=[
  ["them","Good afternoon. How can I help you?","Boa tarde. Como posso ajudar?"],
  ["me","Hi. I'm not feeling well. I've got a sore throat.","Oi. Não estou me sentindo bem. Estou com dor de garganta."],
  ["them","Oh dear. How did it start?","Ah, que pena. Como começou?"],
  ["me","On a freezing plane! **Should I see** a doctor?","Num avião gelado! Eu devo ir ao médico?"],
  ["them","Not yet. You **should drink** lots of warm water, and **it's important to rest**.","Ainda não. Você deveria beber bastante água morna, e é importante descansar."],
  ["me","OK. Can you give me something for the pain?","Certo. Você pode me dar algo para a dor?"],
  ["them","Sure. These tablets are good. You **should take** them with food.","Claro. Estes comprimidos são bons. É melhor tomar com comida."],
  ["me","Great. What else **should I do**?","Ótimo. O que mais eu devo fazer?"],
  ["them","You **shouldn't talk** too much. Your throat needs a break.","Você não deveria falar muito. A sua garganta precisa de um descanso."],
  ["me","But I love talking! **Should I cancel** my boat tour?","Mas eu adoro falar! Devo cancelar o passeio de barco?"],
  ["them","You **shouldn't spend** all day in the cold wind. **It's a good idea to change** the day.","Você não deveria passar o dia todo no vento frio. É uma boa ideia mudar o dia."],
  ["me","You're right. I'll call them now.","Você tem razão. Vou ligar para eles agora."],
  ["them","Ha ha, no! Send a message! Get well soon!","Haha, não! Mande uma mensagem! Melhoras!"],
  ["me","Oops! OK. Thanks so much. Take care!","Ops! Tá bom. Muito obrigado(a). Se cuida!"]];
 I.brk=[0,5,9];
 I.convQs=[
  ["What is the conversation mainly about?",["Help for a sore throat on holiday.","Changing a tour because of the weather.","Finding a good doctor in a new city."],"gist","The customer is travelling, feels ill and asks the pharmacist for advice."],
  ["Why does the customer mention the plane?",["The cold air is probably the problem.","The customer is flying home tomorrow.","The customer was ill before the flight."],"inference","The plane was freezing, and the sore throat started there."],
  ["It's best to take the tablets when your stomach is empty.",["False","True","The text doesn't say"],"tfng","Nadia says you should take them with food, so you should eat something too."],
  ["“I'll call them now.” Why does Nadia laugh?",["Talking is a bad idea for the customer.","The boat company is closed at that time.","It's too late to change the boat tour."],"inference","The customer shouldn't talk too much, so a message is better than a call."]];
 I.ans=[-1,3,6,12];
 Object.assign(I.text,{
  body:"Everyone gets colds, but a lot of the advice we hear is wrong. Myth 1: “You **should eat** lots of oranges.” Fruit is good for you, but it won't stop a cold. Myth 2: “You **should take** antibiotics.” Antibiotics don't work on colds, so you **shouldn't take** them without a doctor's advice. Myth 3: “You **shouldn't go out** with wet hair.” Only a virus can give you a cold. Myth 4: “You **should stay** in bed all day.” A short walk is fine when you feel OK. Myth 5: “A cold goes away in a day.” Most colds last about a week, so be patient. And one piece of advice is true: you **should wash** your hands often. It's the best way to protect the people around you.",
  pt:"Todo mundo pega resfriado, mas muitos conselhos que ouvimos estão errados. Mito 1: “Você deveria comer muitas laranjas.” Fruta faz bem, mas não vai impedir um resfriado. Mito 2: “Você deveria tomar antibióticos.” Antibióticos não funcionam contra resfriados, então você não deveria tomá-los sem orientação médica. Mito 3: “Você não deveria sair com o cabelo molhado.” Só um vírus pode causar um resfriado. Mito 4: “Você deveria ficar na cama o dia todo.” Uma caminhada curta não tem problema quando você se sente bem. Mito 5: “Resfriado passa em um dia.” A maioria dura cerca de uma semana, então tenha paciência. E um conselho é verdade: você deveria lavar as mãos com frequência. É a melhor forma de proteger as pessoas à sua volta."});
 I.textQs[2][3]="“Only a virus can give you a cold.”";
 I.textQs[3][1][2]="You should stay in bed until it goes away.";
 I.textQs[1][3]="Many people believe these ideas, but they are not true.";
 (function(T){if(!T)return;T.p=[I.text.pt];T.qs[2].x="“Only a virus can give you a cold.” Só um vírus pode causar um resfriado.";T.qs[3].o[2]="Você deveria ficar na cama até passar."})(typeof PTX_TEXT!=="undefined"&&PTX_TEXT[ID]&&PTX_TEXT[ID].l1);
 mod(ID).build=["You should drink more water.","Should I call the doctor?","You shouldn't go to bed late.","It's important to sleep well."];
 var P=PTX_LS[ID];
 P.l1.convQs=[
  ["Sobre o que é a conversa, principalmente?",["Ajuda para uma dor de garganta nas férias.","Mudar um passeio por causa do tempo.","Encontrar um bom médico numa cidade nova."],"A pessoa está viajando, se sente mal e pede conselhos à farmacêutica."],
  ["Por que a pessoa fala do avião?",["O ar gelado provavelmente é o problema.","A pessoa vai voltar de avião amanhã.","A pessoa já estava doente antes do voo."],"O avião estava gelado, e a dor de garganta começou lá."],
  ["É melhor tomar os comprimidos com o estômago vazio.",["Falso","Verdadeiro","O texto não diz"],"A Nadia diz para tomar com comida, então é bom comer alguma coisa também."],
  ["“I'll call them now.” Por que a Nadia ri?",["Falar é uma má ideia para essa pessoa.","A empresa do barco está fechada a essa hora.","É tarde demais para mudar o passeio de barco."],"A pessoa não deveria falar muito, então uma mensagem é melhor do que uma ligação."]];
 P.l1.textQs[2][2]="“Only a virus can give you a cold.” Só um vírus pode causar um resfriado.";
 P.l1.textQs[3][1][2]="Você deveria ficar na cama até passar.";
 P.l1.textQs[1][2]="Myth = mito. Muita gente acredita nessas ideias, mas elas não são verdade.";

 /* ---------- Lesson 2 · Portuguese layer ---------- */
 P.l2={sit:{t:"Um curso de natação"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Have to e must: regras",prodStep:"Sua vez: as regras para um amigo",
  warm:[[null,null,"Na pergunta, should vem antes da pessoa. Não existe do."],[null,null,"A negativa é shouldn't + verbo. Não tem don't nem to."],[null,null,"Depois de should, o verbo nunca muda. Não tem -s nem to."],[null,null,"Depois de It's a good idea, use to + verbo."]],
  convQs:[
   ["O que a Gwen está fazendo?",["Explicando as regras do curso.","Dando a primeira aula na piscina.","Ajudando o Rui a escolher uma touca."],"Ela diz o que é preciso trazer, usar e fazer antes da aula."],
   ["O Rui pode nadar sem touca porque não tem cabelo.",["Falso","Verdadeiro","O texto não diz"],"A regra é a mesma para todo mundo, então o Rui também tem que usar touca."],
   ["Por que você deveria chegar antes das sete?",["Para tomar uma ducha antes da aula.","Para pagar o curso inteiro.","Para preencher a ficha de saúde."],"A aula começa às sete, e é obrigatório tomar uma ducha antes."],
   ["“So I can just stand there!” O que isso nos mostra?",["Você tem medo de água funda.","Você nada muito bem.","Você não gosta da professora."],"Você não sabe nadar, então fica feliz porque a água tem só um metro de profundidade."]],
  prac:[[null,null,"Com she, diga has to. Depois de must não tem to."],[null,null,"A pergunta com have to precisa de do: What time do we have to leave?"],[null,null,"Depois de must, use o verbo simples, sem to."],[null,null,"Com he, a pergunta começa com does: Does he have to…?"],[null,null,"Só have combina com to. Must e should não têm to."],[null,null,"É um conselho: should + verbo, sem to."],[null,null,"Dia da semana pede on: on Monday."]]};

 /* ---------- Lesson 3 · A sports injury: mustn't or don't have to ---------- */
 Object.assign(I.l3,{warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lessons 1 and 2","Aquecimento: você relembrou as Lessons 1 e 2"],
  warm:[
   ["Luana drives a taxi. She ___ her licence with her.",["has to have","have to have","must to have"],"recall","With she, say has to. After must there is no to."],
   ["What ___ bring to the first class?",["do I have to","I have to","do I must"],"recall","Questions with have to need do: What do I have to bring?"],
   ["The sign says: “Visitors ___ at the reception.”",["must wait","must to wait","must waiting"],"recall","After must, use the simple verb with no to."],
   ["This soup is cold. ___ the waiter?",["Should we tell","Do we should tell","Should we to tell"],"recall","This question asks for advice. Should comes before the person, with no do and no to."]],
  conv:[
   ["them","So, how's the ankle today?","E aí, como está o tornozelo hoje?"],
   ["me","Better, but it still hurts when I walk downstairs.","Melhor, mas ainda dói quando desço escadas."],
   ["them","OK. You have to do these exercises twice a day.","Certo. Você tem que fazer estes exercícios duas vezes por dia."],
   ["me","Twice a day? Do I have to go to the gym?","Duas vezes? Eu tenho que ir para a academia?"],
   ["them","No, you **don't have to go** to the gym. You can do them at home.","Não, você não precisa ir para a academia. Pode fazer em casa."],
   ["me","Good. Can I play football on Saturday? We've got a big match.","Que bom. Posso jogar futebol no sábado? Temos um jogo importante."],
   ["them","No, you **mustn't play** for three weeks. Better safe than sorry!","Não, você não pode jogar por três semanas. Melhor prevenir do que remediar!"],
   ["me","Three weeks! Oh no. Do I have to stop all sport?","Três semanas! Ah, não. Tenho que parar com todos os esportes?"],
   ["them","No, you **don't have to stop** everything. You should swim. It's great for ankles.","Não, você não precisa parar com tudo. Você deveria nadar. É ótimo para o tornozelo."],
   ["me","And should I use ice?","E devo usar gelo?"],
   ["them","Yes, but you **mustn't put** it directly on your skin. Use a towel.","Sim, mas não pode colocar direto na pele. Use uma toalha."],
   ["me","OK. Can I go and watch the match, at least?","Tá. Posso pelo menos ir ver o jogo?"],
   ["them","Of course! You **don't have to stay** at home. But you **mustn't jump** when your team scores!","Claro! Você não precisa ficar em casa. Mas não pode pular quando o seu time fizer gol!"],
   ["me","Ha ha! That's going to be the hard part!","Haha! Essa vai ser a parte difícil!"]],
  brk:[0,5,9],
  convQs:[
   ["What is the conversation mainly about?",["What's safe to do while an injury heals.","How to get ready for a big football match.","Which exercises to do at the gym."],"gist","Mark explains the rules for the next weeks and gives some advice."],
   ["“You don't have to go to the gym” means…",["You can go, but it isn't necessary.","You can't go, because it's dangerous.","You should go when you feel better."],"paraphrase","Don't have to means it isn't necessary. The exercises are easy to do at home."],
   ["How does the patient feel about the next three weeks?",["Disappointed","Relieved","Bored"],"feeling","“Three weeks! Oh no.” The patient wanted to play in the big match."],
   ["The patient can go to the match on Saturday.",["True","False","The text doesn't say"],"tfng","Playing isn't allowed, but the patient can go and watch."]],
  ans:[-1,4,7,12],
  nuT:S3,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{},
  prodStep:"Your turn: a guest in your home",prodTitle:["Write to a guest","Escreva para um hóspede"],prodIntro:["A friend is going to stay at your home for a week. Write 3 messages.","Um amigo vai ficar na sua casa por uma semana. Escreva 3 mensagens."],prodDone:["Real task: write to a guest","Tarefa real: escreva para um hóspede"],prodUnit:["messages","mensagens"],
  prod:[
   ["Something that isn't necessary (don't have to)","Algo que não é necessário (don't have to)","You don't have to bring a towel."],
   ["Something that isn't allowed in your home or building (mustn't)","Algo que não é permitido na sua casa ou no seu prédio (mustn't)","You mustn't make noise after ten."],
   ["Something that is necessary (have to or must)","Algo que é necessário (have to ou must)","You have to lock the door at night."]],
  need:[
   ["\\b(don't|doesn't|do not|does not) have to\\b","Use don't have to: You don't have to bring a towel.","Use don't have to: You don't have to bring a towel."],
   ["\\b(mustn't|must not)\\b","Use mustn't: You mustn't make noise after ten.","Use mustn't: You mustn't make noise after ten."],
   ["\\b(have|has) to\\b|\\bmust\\b","Use have to or must: You have to lock the door at night.","Use have to ou must: You have to lock the door at night."]],
  checks:[
   ["\\b(should|shouldn't|must|mustn't|must not)\\s+to\\b","There is no to after must and mustn't: You mustn't run.","Não existe to depois de must e mustn't: You mustn't run."],
   ["\\b(don't|doesn't|do not|does not) must\\b","Say mustn't, with no don't: You mustn't run.","Diga mustn't, sem don't: You mustn't run."],
   ["\\b(haven't|hasn't) to\\b","Say don't have to: You don't have to pay.","Diga don't have to: You don't have to pay."],
   ["\\b(he|she|it|everybody|my \\w+)\\s+don't\\s+have\\s+to\\b","With he and she, say doesn't have to: She doesn't have to pay.","Com he e she, diga doesn't have to: She doesn't have to pay."],
   ["\\bdoesn't has\\b","After doesn't, say have to: She doesn't have to pay.","Depois de doesn't, diga have to: She doesn't have to pay."],
   ["\\b(i|you|we|they)\\s+has\\s+to\\b","With I, you, we and they, say have to: You have to lock the door.","Com I, you, we e they, diga have to: You have to lock the door."]],
  prac:[
   ["You ___ use your phone in the X-ray room. It's against the rules.",["mustn't","don't have to","shouldn't to"],"grammar","It's against the rules, so it isn't allowed. Use mustn't."],
   ["It's a holiday tomorrow, so we ___ go to work.",["don't have to","mustn't","haven't to"],"grammar","On a holiday, work isn't necessary. Use don't have to."],
   ["My daughter ___ get up early on Saturdays. She stays in bed until ten!",["doesn't have to","don't have to","mustn't"],"grammar","It isn't necessary. With she, say doesn't have to."],
   ["This water isn't clean. You ___ it.",["mustn't drink","mustn't to drink","don't must drink"],"grammar","Mustn't goes before the simple verb. There is no to and no don't."],
   ["“You don't have to wear a tie.” This means…",["You can wear one or not.","Ties aren't allowed here.","A tie is a good idea."],"grammar","Don't have to means it isn't necessary, so you can choose."],
   ["My brother ___ wear glasses to drive.",["has to","have to","must to"],"grammar","It's necessary. With he, say has to."],
   ["You look terrible. You ___ see a doctor.",["should","should to","have"],"grammar","This is advice: should + verb, with no to."]],
  cans:[
   ["I can say what isn't allowed: You mustn't run.","Eu sei dizer o que não é permitido: You mustn't run."],
   ["I can say what isn't necessary: You don't have to pay.","Eu sei dizer o que não é necessário: You don't have to pay."],
   ["I can understand what to do after an injury.","Eu sei entender o que fazer depois de uma lesão."]]});
 I.l3.nuEx[S3]=["You mustn't play for three weeks.","You don't have to go to the gym.","You mustn't jump when your team scores!"];
 P.l3={sit:{t:"Uma lesão no esporte"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Mustn't ou don't have to?",prodStep:"Sua vez: um hóspede na sua casa",
  warm:[[null,null,"Com she, diga has to. Depois de must não tem to."],[null,null,"A pergunta com have to precisa de do: What do I have to bring?"],[null,null,"Depois de must, use o verbo simples, sem to."],[null,null,"A pergunta pede um conselho. Should vem antes da pessoa, sem do e sem to."]],
  convQs:[
   ["Sobre o que é a conversa, principalmente?",["O que é seguro fazer enquanto a lesão melhora.","Como se preparar para um jogo de futebol importante.","Quais exercícios fazer na academia."],"O Mark explica as regras para as próximas semanas e dá alguns conselhos."],
   ["“You don't have to go to the gym” quer dizer…",["Você pode ir, mas não é necessário.","Você não pode ir, porque é perigoso.","Você deveria ir quando se sentir melhor."],"Don't have to quer dizer que não é necessário. Dá para fazer os exercícios em casa."],
   ["Como a pessoa se sente sobre as próximas três semanas?",["Decepcionada","Aliviada","Entediada"],"“Three weeks! Oh no.” A pessoa queria jogar a partida importante."],
   ["A pessoa pode ir ao jogo no sábado.",["Verdadeiro","Falso","O texto não diz"],"Jogar não é permitido, mas a pessoa pode ir assistir."]],
  prac:[[null,null,"É contra as regras, então não é permitido. Use mustn't."],[null,null,"No feriado, trabalhar não é necessário. Use don't have to."],[null,null,"Não é necessário. Com she, diga doesn't have to."],[null,null,"Mustn't vem antes do verbo simples. Não tem to nem don't."],["“You don't have to wear a tie.” Isso quer dizer…",["Você pode usar uma ou não.","Gravatas não são permitidas aqui.","Uma gravata é uma boa ideia."],"Don't have to quer dizer que não é necessário, então você escolhe."],[null,null,"É necessário. Com he, diga has to."],[null,null,"É um conselho: should + verbo, sem to."]]};

 /* ---------- Lesson 4 · Rules at a new job: had to ---------- */
 delete I.l4.nu;
 Object.assign(I.l4,{sit:{t:"Rules at a new job",en:"It's your first day at a summer job in an ice-cream shop. You and Jo, the manager, talk about old jobs and new rules.",pt:"É o seu primeiro dia num emprego de férias numa sorveteria. Você e a Jo, a gerente, conversam sobre empregos antigos e regras novas."},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
  warm:[
   ["It's a casual party. You ___ wear a suit.",["don't have to","mustn't","haven't to"],"recall","The party is casual, so a suit isn't necessary. Use don't have to."],
   ["You ___ take photos in this room. It's against the rules.",["mustn't","don't have to","mustn't to"],"recall","It's against the rules, so it isn't allowed. Use mustn't."],
   ["Diego works from home. He ___ take the bus.",["doesn't have to","don't have to","mustn't"],"recall","It isn't necessary. With he, say doesn't have to."],
   ["Which sentence means “It isn't allowed”?",["You mustn't feed the birds.","You don't have to feed the birds.","You have to feed the birds."],"recall","Mustn't means it isn't allowed. Don't have to means it isn't necessary."]],
  conv:[
   ["them","Welcome! Is this your first job?","Que bom ter você aqui! Este é o seu primeiro emprego?"],
   ["me","No. Last summer I worked in a chicken restaurant.","Não. No verão passado eu trabalhei num restaurante de frango."],
   ["them","Oh, nice! **Did you have to wear** a uniform?","Ah, legal! Você tinha que usar uniforme?"],
   ["me","Yes. I **had to wear** a big chicken costume!","Tinha. Eu tinha que usar uma fantasia enorme de galinha!"],
   ["them","Ha ha! Here you only have to wear a cap and a T-shirt.","Haha! Aqui você só tem que usar um boné e uma camiseta."],
   ["me","Great! I also **had to work** on Sundays. And I couldn't use my phone at all!","Ótimo! Eu também tinha que trabalhar aos domingos. E nunca podia usar o celular!"],
   ["them","We're closed on Sundays. You can use your phone on your break, but you mustn't use it here.","Fechamos aos domingos. Você pode usar o celular no intervalo, mas aqui não pode."],
   ["me","Fair enough. What do I have to learn first?","Justo. O que eu tenho que aprender primeiro?"],
   ["them","The flavours. On my first day, I **had to learn** forty names!","Os sabores. No meu primeiro dia, eu tive que aprender quarenta nomes!"],
   ["me","Forty! **Did you have to try** them all?","Quarenta! Você teve que provar todos?"],
   ["them","No, I **didn't have to try** them. But I did!","Não, eu não precisava provar. Mas provei!"],
   ["me","All forty? In one day?","Todos os quarenta? Num dia só?"],
   ["them","Yes! And the next day I **had to stay** in bed.","Sim! E no dia seguinte eu tive que ficar de cama."],
   ["me","OK… I'll only try one today!","Tá… Hoje eu só vou provar um!"]],
  brk:[0,5,9],
  convQs:[
   ["What do you and Jo talk about?",["Rules at work, now and in the past.","The best ice cream in the shop.","A problem with your new uniform."],"gist","You talk about your old job, the new rules and Jo's first day."],
   ["At the restaurant, you wore your normal clothes.",["False","True","The text doesn't say"],"tfng","You had to wear a big chicken costume."],
   ["“I couldn't use my phone at all” means…",["It was never allowed at work.","It was allowed only on my break.","It was always at home."],"paraphrase","Couldn't is the past of can't. The phone wasn't allowed at any time."],
   ["Why did Jo have to stay in bed?",["She ate ice cream all day.","She worked until very late.","She caught a cold in the shop."],"inference","Jo tried all forty flavours on her first day, so she felt ill the next day."]],
  ans:[-1,3,5,12],
  nuT:S4,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: your old job or school",prodTitle:["Write about your old job or school","Escreva sobre o seu antigo emprego ou escola"],
  prodIntro:["Jo wants to know more about you. Write 3 sentences.","A Jo quer saber mais sobre você. Escreva 3 frases."],prodDone:["Real task: your old job or school","Tarefa real: o seu antigo emprego ou escola"],prodUnit:["sentences","frases"],
  prod:[
   ["Something that was necessary (had to)","Algo que era necessário (had to)","At my old school, we had to wear a uniform."],
   ["Something that wasn't necessary (didn't have to)","Algo que não era necessário (didn't have to)","We didn't have to study on Saturdays."],
   ["A question for Jo about her old job (Did you have to…?)","Uma pergunta para a Jo sobre o emprego antigo dela (Did you have to…?)","Did you have to work at night?"]],
  need:[
   ["\\bhad to\\b","Use had to: At my old school, we had to wear a uniform.","Use had to: At my old school, we had to wear a uniform."],
   ["\\b(didn't|did not) have to\\b","Use didn't have to: We didn't have to study on Saturdays.","Use didn't have to: We didn't have to study on Saturdays."],
   ["\\bdid (you|jo)\\b.*\\bhave to\\b","Start with Did you have to: Did you have to work at night?","Comece com Did you have to: Did you have to work at night?"]],
  checks:[
   ["\\b(should|shouldn't|must|mustn't)\\s+to\\b","There is no to after must and should: You must wait.","Não existe to depois de must e should: You must wait."],
   ["\\bmusted\\b|\\bmust\\b[^.!?]*\\b(yesterday|last (week|year|month|summer))\\b|\\b(yesterday|last (week|year|month|summer))\\b[^.!?]*\\bmust\\b","Must has no past form. Say had to: I had to work yesterday.","Must não tem passado. Diga had to: I had to work yesterday."],
   ["\\b(didn't|did not|did (i|you|we|they|he|she|jo))\\s+had\\s+to\\b","After did and didn't, say have to: We didn't have to pay.","Depois de did e didn't, diga have to: We didn't have to pay."],
   ["\\bhadn't to\\b","Say didn't have to: We didn't have to pay.","Diga didn't have to: We didn't have to pay."],
   ["\\bhad to (went|wore|worked|did|made|got|took|studied|arrived|used|paid|waited|stayed)\\b","After had to, use the simple verb: We had to wait.","Depois de had to, use o verbo simples: We had to wait."]],
  prac:[
   ["Last summer I ___ work every Saturday.",["had to","must","have to"],"grammar","Last summer is the past, so use had to."],
   ["We ___ wear a uniform at my old school. We wore our normal clothes.",["didn't have to","mustn't","hadn't to"],"grammar","It wasn't necessary in the past. Use didn't have to."],
   ["___ you have to work late yesterday?",["Did","Do","Had"],"grammar","Questions about the past start with did: Did you have to…?"],
   ["The lift was broken, so we ___ the stairs.",["had to use","had to used","have to used"],"grammar","After had to, use the simple verb."],
   ["At my old job, I ___ use my phone. It wasn't allowed.",["couldn't","can't","didn't can"],"grammar","The past of can't is couldn't."],
   ["You ___ touch the ice cream with your hands. Use the spoon!",["mustn't","don't have to","mustn't to"],"grammar","It isn't allowed. Use mustn't, with no to."],
   ["You look tired. You ___ take a break.",["should","must to","have"],"grammar","This is advice: should + verb, with no to."]],
  cans:[
   ["I can talk about rules in the past: I had to wear a uniform.","Eu sei falar de regras no passado: I had to wear a uniform."],
   ["I can say what wasn't necessary: We didn't have to pay.","Eu sei dizer o que não era necessário: We didn't have to pay."],
   ["I can ask about an old job: Did you have to work late?","Eu sei perguntar sobre um emprego antigo: Did you have to work late?"]]});
 I.l4.nuEx[S4]=["I had to wear a big chicken costume!","I didn't have to try them.","Did you have to wear a uniform?"];
 P.l4={sit:{t:"Regras num emprego novo"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Had to / didn't have to: regras no passado",prodStep:"Sua vez: o seu antigo emprego ou escola",
  warm:[[null,null,"A festa é informal, então o terno não é necessário. Use don't have to."],[null,null,"É contra as regras, então não é permitido. Use mustn't."],[null,null,"Não é necessário. Com he, diga doesn't have to."],["Qual frase quer dizer “Não é permitido”?",null,"Mustn't quer dizer que não é permitido. Don't have to quer dizer que não é necessário."]],
  convQs:[
   ["Sobre o que você e a Jo conversam?",["Regras no trabalho, agora e no passado.","O melhor sorvete da loja.","Um problema com o seu uniforme novo."],"Vocês falam do seu emprego antigo, das regras novas e do primeiro dia da Jo."],
   ["No restaurante, você usava as suas roupas normais.",["Falso","Verdadeiro","O texto não diz"],"Você tinha que usar uma fantasia enorme de galinha."],
   ["“I couldn't use my phone at all” quer dizer…",["Ele nunca era permitido no trabalho.","Ele só era permitido no intervalo.","Ele ficava sempre em casa."],"Couldn't é o passado de can't. O celular não era permitido em nenhum momento."],
   ["Por que a Jo teve que ficar de cama?",["Ela tomou sorvete o dia todo.","Ela trabalhou até muito tarde.","Ela pegou um resfriado na loja."],"A Jo provou os quarenta sabores no primeiro dia e, por isso, passou mal no dia seguinte."]],
  prac:[[null,null,"Last summer é passado, então use had to."],[null,null,"Não era necessário no passado. Use didn't have to."],[null,null,"Pergunta sobre o passado começa com did: Did you have to…?"],[null,null,"Depois de had to, use o verbo simples."],[null,null,"O passado de can't é couldn't."],[null,null,"Não é permitido. Use mustn't, sem to."],[null,null,"É um conselho: should + verbo, sem to."]]};
 if(typeof PTX_WHO!=="undefined")PTX_WHO["Swimming teacher"]="professor(a) de natação";
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
 LESSON_GAME[ID][1]="hoops";if(!hasGame(mod(ID),"race"))LESSON_GAME[ID][3]="zap";
})();
