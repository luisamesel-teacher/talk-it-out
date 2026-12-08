/* b2-2 Looking back · one point per lesson: third conditional · must have · past perfect continuous · should have · I wish I had (numbers are the FINAL ones) */
(function(){
 var id="b2-2",I=INPUT2[id],m=mod(id),G=GSL[id],
  C3="Third conditional",MH="Must have, can't have, might have: guesses about the past",PC="Past perfect continuous: I'd been waiting for hours",SH="Should have, could have: regrets and criticism",W="I wish I had…: regrets",PV="Phrasal verbs: where the object goes, three-part verbs and formal equivalents",
  Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 m.g="Third conditional · must have · had been waiting · should have · I wish I had";
 CAN[id]="imagine a different past and say what would have happened";
 if(typeof PTX_CAN!=="undefined"&&PTX_CAN[id])PTX_CAN[id]="Eu consigo imaginar um passado diferente e dizer o que teria acontecido.";

 /* ---------- the guide: the points in the order of the lessons ---------- */
 GRMOVE(id,MH,1);GRMOVE(id,PC,2);
 /* phrasal verbs are taught in b2-5: the old point leaves this guide as soon as that module exists (the slides stay in GSL) */
 if(mod("b2-5")){var kp=GRIX(id,PV),np=GR[id].pts.length;GR[id].pts.splice(kp,1);GRPAR(id,np,function(a){a.splice(kp,1)})}
 GRSET(id,C3,{form:[["if part","If + had + participle: If I had known, …"],["result","would have + participle: …I would have come."],["negative","If it hadn't rained, we wouldn't have stayed at home."],["not so sure","might have or could have: You might have won if you'd tried."],["short forms","If I'd known, I'd have come. (I had known, I would have come)"]]});
 GRSET(id,MH,{
  use:"Use these to guess about the past from what you know. Must have: you're almost sure it happened. Can't have: you're almost sure it didn't. Might have, may have or could have: maybe. After have, use the participle.",
  pt:"Must have = deve ter (quase certeza). Can't have = não pode ter (quase certeza de que não). Might have, may have e could have = pode ter (talvez). Depois de have vem sempre o particípio: must have gone, e não must have went.",
  form:[["almost sure: yes","The lights are off. They must have gone out."],["almost sure: no","She can't have seen me. She was looking the other way."],["maybe","He might have missed the bus."],["maybe not","They may not have heard us."],["with nobody","The door was locked. Nobody can have come in."]],
  bad:["They must have went out.","They must have gone out."]});
 GX[id][1].tips=["When you're almost sure something happened, use must have + participle: You must have forgotten to close it.","When you're almost sure something didn't happen, use can't have + participle: It can't have been me.","Nobody is already negative, so say Nobody can have come in, not “Nobody can't have come in”."];
 GX[id][1].note="Deve ter is must have, and não pode ter is can't have. Be careful with devia ter. It isn't a guess, so it isn't must have.";
 if(typeof GXWHY!=="undefined"&&GXWHY[id])GXWHY[id][1]={x:["He must went home","They can't had seen us"],pt:["Ele [deve ter ido] para casa.","Eles [não podem ter visto] a gente."],en:["He [must have gone] home.","They [can't have seen] us."],tip:"Deve ter + participle = must have + participle. The opposite is can't have."};
 GRSET(id,PC,{form:[["yes and no","It had been raining. I hadn't been sleeping well."],["up to a past moment","We'd been waiting for two hours when the flight was cancelled."],["cause of a past result","Her eyes were red. She'd been crying."],["how long","How long had you been living there when you met him?"],["no -ing","I'd known him for years. (know, be, like, own)"]]});
 GRSET(id,SH,{
  use:"Use should have + participle for a past mistake or a criticism. It was a good idea, but it didn't happen. Shouldn't have is the opposite: it was a bad idea, and it happened. Could have means that it was possible, but it didn't happen.",
  pt:"Should have = deveria ter, devia ter (arrependimento ou crítica). Could have = poderia ter, podia ter. Cuidado: devia ter é should have, e deve ter é must have. Depois de have vem sempre o particípio: gone, e não went.",
  form:[["should have","I should have asked for more money."],["shouldn't have","You shouldn't have shouted at him."],["could have","We could have taken a taxi, but we walked."],["criticism","You could have told me! I waited for hours."],["question","What should I have done?"]]});
 GX[id][3].note="Portuguese has two similar forms. Devia ter is a regret, so it's should have. Deve ter is a guess, so it's must have.";
 GRADD(id,4,{t:W,
  use:"Use I wish + had + participle when you want the past to be different. The wish is the opposite of what really happened. If only means the same, but it's stronger.",
  pt:"Use I wish + had + particípio quando você queria que o passado tivesse sido diferente. Queria ter estudado mais = I wish I had studied more. Queria não ter vendido = I wish I hadn't sold it. If only é mais forte: se pelo menos, quem dera.",
  form:[["you didn't do it","I wish I'd kept in touch."],["you did it","I wish I hadn't sold my car."],["with never","I wish I'd never sold it."],["another person","I wish you had told me."],["stronger","If only we'd taken some photos!"]],
  ex:["I wish I had listened to my grandmother.","She wishes she hadn't moved so far away.","If only I'd known!"],
  bad:["I wish I would have studied more.","I wish I had studied more."],
  warn:["For a wish about **now**, use the past simple: I wish I **had** more time."]},
  [[["Use **I wish + had + participle** when you want the **past** to be different.",["I **wish** I'**d kept** in touch. (I didn't.)","I **wish** I **hadn't sold** it. (I sold it.)"]],["**Never** goes between **had** and the **participle**.",["I **wish** I'**d never sold** it."]],["**If only** is **stronger** than I wish.",["**If only** we **had taken** some photos!"]]],
   {tips:["First say what really happened. Then say the opposite: I sold it. I wish I hadn't sold it.","'d is short for had here, so a participle follows it: I wish I'd known.","For a wish about now, use the past simple: I wish I had a car."],
    tl:[["Queria ter chegado mais cedo.","I wish I'd arrived earlier."],["Queria nunca ter vendido o carro.","I wish I'd never sold the car."],["Quem dera eu tivesse sabido!","If only I'd known!"]],
    note:"Portuguese says queria ter + participle. English repeats the person and uses had: I wish I had studied, not “I wish to have studied”."},
   "I WISH + person + HAD + participle: the opposite of what happened.","wish,wishes,if only,had,hadn't,'d,'d never",["Queria ter chegado|wish I'd arrived","Queria nunca ter vendido|wish I'd never sold","Quem dera|If only"],null]);
 if(typeof GXWHY!=="undefined"&&GXWHY[id])GXWHY[id][4]={x:["I wish I would have studied","I wish to have studied"],pt:["[Queria ter estudado] mais."],en:["I wish [I had studied] more."],tip:"After I wish, repeat the person and use had + participle."};
 GR[id].qc=[["If I ___ known, I would have helped.",["had","would have","have"]],["You ___ have loved the film if you'd seen it.",["would","will","had"]],["She ___ have seen us. She was asleep.",["can't","must","can"]],["There's a letter on the floor. The postman must have ___.",["come","came","coming"]],["When we arrived, they ___ for an hour.",["had been waiting","have been waiting","were waiting since"]],["Her eyes were red. She ___.",["had been crying","has been crying","had been cry"]],["You should have ___ me!",["told","tell","telled"]],["We ___ walked. It was only ten minutes away.",["could have","could had","can have"]],["I wish I ___ that photo. Now it's lost.",["had kept","have kept","would have kept"]],["If only we ___ so late! The shop was closed.",["hadn't left","haven't left","didn't left"]]];

 /* ---------- Lesson 1 · the missed flight: third conditional only ---------- */
 I.grN=1;
 I.conv=[
  ["them","You won't believe it. I missed my flight to Lisbon last week!","Você não vai acreditar. Perdi o meu voo para Lisboa semana passada!"],
  ["me","Oh no! What happened?","Ah, não! O que aconteceu?"],
  ["them","I got home exhausted the night before, fell asleep on the sofa and woke up at ten in the morning.","Cheguei em casa exausto na noite anterior, dormi no sofá e acordei às dez da manhã."],
  ["me","Ben! **If** you **had set** an alarm, you **would have woken up** in time.","Ben! Se você tivesse colocado o despertador, teria acordado a tempo."],
  ["them","I know, I know. And then I couldn't find my passport. It was in my other bag.","Eu sei, eu sei. E aí não achei o meu passaporte. Estava na outra bolsa."],
  ["me","It always is! Did you get to the airport at all?","Sempre está! Você chegou a ir ao aeroporto?"],
  ["them","Yes, but the gate had just closed. For once, the plane was on time! **If** it **had been** late, I**'d have caught** it.","Sim, mas o portão tinha acabado de fechar. Justo dessa vez, o avião estava no horário! Se tivesse atrasado, eu teria pegado."],
  ["me","What a shame! **Would** they **have waited** for you **if** you**'d called** from the taxi?","Que pena! Eles teriam esperado se você tivesse ligado do táxi?"],
  ["them","No chance. So I took the next flight, which cost a fortune.","Sem chance. Então peguei o voo seguinte, que custou uma fortuna."],
  ["me","Well, look on the bright side. You got there in the end.","Bom, veja o lado bom. No fim você chegou."],
  ["them","Wait, there's more! On that flight, I sat next to a woman called Rita, who runs a company in Lisbon.","Espera, tem mais! Nesse voo, sentei ao lado de uma mulher chamada Rita, que dirige uma empresa em Lisboa."],
  ["me","Really? And what did you talk about for three hours?","É mesmo? E sobre o que vocês conversaram por três horas?"],
  ["them","My work! Now she wants to interview me for a job. **If** I **hadn't missed** my flight, I **would never have met** her.","Sobre o meu trabalho! Agora ela quer me entrevistar para uma vaga. Se eu não tivesse perdido o voo, nunca a teria conhecido."],
  ["me","So the best thing you've done this year is sleep! Just set an alarm for the interview.","Então a melhor coisa que você fez este ano foi dormir! Só não esquece o despertador no dia da entrevista."]];
 I.brk=[0,4,9];
 I.convQs=[
  ["What is Ben's story mainly about?",["A mistake that had a happy result.","A job that made him miss a flight.","A woman who helped him at the airport."],"gist","He missed his flight, but the next one brought him a chance of a new job."],
  ["Why did Ben sleep for so long?",["Nothing rang to wake him up.","He didn't have to travel until later.","He went to bed early in the morning."],"inference","He was exhausted and he hadn't set an alarm, so he slept until ten."],
  ["What was unlucky about the plane?",["It wasn't delayed.","It left too early.","It was cancelled."],"paraphrase","The plane was on time. If it had been late, Ben would have caught it."],
  ["How does Ben probably feel about missing the flight now?",["Pleased, because of what it led to.","Upset, because of what it cost him.","Nervous, because he may lose his job."],"feeling","If he hadn't missed it, he would never have met Rita, so he's happy about it now."]];
 I.ans=[-1,3,7,12];
 I.text.body="Dear Sam, last year I was offered a place on a study programme in Canada. I got scared and said no at the last minute. Now my friends are posting photos from Toronto, and I feel terrible. **If I had said** yes, I **would have spent** the whole year with them. My English **would have improved**, too! – Regretful, 23\n\nDear Regretful, you're only looking at the happy photos. **If you had gone**, you **might have loved** it, but you **might have felt** lonely and come home after a month. Nobody knows. You said no because you weren't ready, and that's OK. What matters now is the next step. Programmes like that open every year, so stop rewriting the past and start writing your application. – Sam";
 I.text.pt="Querido Sam, no ano passado me ofereceram uma vaga num programa de estudos no Canadá. Fiquei com medo e disse não na última hora. Agora meus amigos estão postando fotos de Toronto, e eu me sinto péssimo(a). Se eu tivesse dito sim, teria passado o ano inteiro com eles. O meu inglês também teria melhorado! – Pessoa arrependida, 23\n\nQuerida pessoa arrependida, você só está olhando as fotos felizes. Se você tivesse ido, talvez tivesse adorado, mas talvez tivesse se sentido só e voltado para casa depois de um mês. Ninguém sabe. Você disse não porque não estava pronto(a), e tudo bem. O que importa agora é o próximo passo. Programas assim abrem todo ano, então pare de reescrever o passado e comece a escrever a sua inscrição. – Sam";
 I.textQs=[
  ["What is the main message of Sam's reply?",["Accept the past and get ready to try again.","Go to Toronto now and join your friends there.","Stop looking at the photos your friends post."],"gist","Sam says the next step matters: apply again next year."],
  ["How does the person who wrote to Sam feel?",["Unhappy about a choice they made.","Proud of making a sensible choice.","Angry with friends for posting photos."],"feeling","They feel terrible, and they imagine how good the year would have been."],
  ["What does Sam think about the year in Canada?",["It wasn't certain to be a success.","It was certain to end very badly.","It was better than the photos show."],"inference","Sam says you might have loved it, but you might have felt lonely. Nobody knows."],
  ["“At the last minute” means…",["very close to the deadline","a minute after the programme started","during the final minutes of a call"],"vocab","At the last minute = very late, just before it was too late. ⟦Na última hora.⟧"],
  ["“Regretful” can try to join a similar programme again.",["True","False","The text doesn't say"],"tfng","Programmes like that open every year, so they can apply next year."]];
 m.sit.pic="⏰✈️😴";
 m.sit.turns=[
  ["I missed my flight to Lisbon last week. I overslept!",["Oh no! If you had set an alarm, you would have caught it.","Oh no! If you would have set an alarm, you would have caught it.","Oh no! If you had set an alarm, you would had caught it."],"Use if + had + participle, and then would have + participle."],
  ["I know. And the plane left exactly on time!",["If it had been late, you might have made it.","If it has been late, you might have made it.","If it had be late, you might have made it."],"In the if part, use had + participle: if it had been."],
  ["So I bought a new ticket. It cost a fortune.",["Would it have been cheaper if you'd bought it online?","Would have it been cheaper if you'd bought it online?","Would it have be cheaper if you'd bought it online?"],"In a question, the person or thing comes after would: Would it have been…?"],
  ["But I sat next to a woman who wants to interview me!",["You wouldn't have met her if you hadn't missed your flight!","You wouldn't have met her if you didn't missed your flight!","You wouldn't have meet her if you hadn't missed your flight!"],"The negative is hadn't in the if part and wouldn't have in the result."]];
 if(typeof SITX!=="undefined"&&SITX[id])Object.assign(SITX[id],{b:["If you had set an alarm, you would have caught it","If it had been late, you might have made it","Would it have been cheaper if you'd bought it","You wouldn't have met her if you hadn't missed"],
  pt:[["Perdi o meu voo para Lisboa semana passada. Dormi demais!","Ah, não! Se você tivesse colocado o despertador, teria pegado."],["Eu sei. E o avião saiu exatamente no horário!","Se tivesse atrasado, talvez você tivesse conseguido."],["Então comprei outra passagem. Custou uma fortuna.","Teria sido mais barato se você tivesse comprado pela internet?"],["Mas sentei ao lado de uma mulher que quer me entrevistar!","Você não teria conhecido essa mulher se não tivesse perdido o voo!"]],
  q:["Why did the friend miss the flight?",["He slept too long.","The plane left early.","He went to the wrong airport."]],
  rem:["Remember the missed flight? \"If you had set an alarm, you would have caught it\" imagines a different past. \"You wouldn't have met her\" is the imagined result.","Lembra do voo perdido? \"If you had set an alarm, you would have caught it\" imagina um passado diferente. \"You wouldn't have met her\" é o resultado imaginado."]});
 m.build=["If I had known, I would have come.","You would have loved the view from our hotel.","If we'd taken a taxi, we'd have arrived in time.","She'd have called you if she'd heard the news."];
 Object.assign(G[C3],{
  story:'At 22:00 Ben '+R("fell asleep")+' on the sofa without an alarm. He '+R("woke up")+' at 10:00 and '+R("missed")+' his flight. You '+R("told")+' him: “'+Y("If")+' you '+Y("had set")+' an alarm, you '+Y("would have woken up")+' in time!”',
  uses:[
   {n:"Imagine a different past",v:{t:{now:262,im:[[80,"alarm"],[175,"on time"]],d:[[80,"no alarm","o",76],[175,"late","o",76]]}},u:"Change the past and imagine its result.",e:"If you [had set] an alarm, you [would have woken up] in time."},
   {n:"A lucky past",v:{t:{now:262,im:[[130,"caught it"]],d:[[130,"missed the flight","o",76]]}},u:"Something bad happened, and something good came from it.",e:"If I [hadn’t missed] my flight, I [would never have met] her."},
   {n:"Maybe",v:{m:50,lab:"might have · could have"},u:"Use might have when you aren’t sure about the result.",e:"If you [had gone], you [might have loved] it."}],
  ex:["If it "+Y("had been")+" late, I"+Y("'d have caught")+" it.","If I "+Y("hadn't missed")+" my flight, I "+Y("would never have met")+" her."],
  qs:[["If Ben ___ an alarm, he would have woken up in time.",["had set","would have set","has set"]],["Ben ___ the plane if it had left late.",["would have caught","will have caught","had caught"]],["“If I hadn't missed my flight, I would never have met her.” What really happened?",["Ben missed the flight and met her.","Ben caught the flight and met her.","Ben missed the flight and met nobody."]]]});
 /* "New expressions" before the conversation: first the ones you hear in it */
 var EX=["c|What a shame!|You feel sorry about something that happened.|Que pena!|You can't come? What a shame!","c|No chance.|It's impossible, or it won't happen.|Sem chance.|Will Dad lend us the car? No chance.","c|for once|this time, but not usually|pelo menos desta vez|The bus came early, for once.","c|in the end|finally, after everything else|no fim, no final das contas|We got lost, but we found the hotel in the end.","c|Wait, there's more!|You have more news to tell.|Espera, tem mais!|I got the job. Wait, there's more! It's in Paris.","i|look on the bright side|to think about the good part of a bad situation|ver o lado bom|Look on the bright side. Nobody was hurt."],
  EH=["learn the hard way","look back on"];
 EXP[id]=EX.concat(EXP[id].filter(function(x){return EH.indexOf(x.split("|")[1])>=0}),EXP[id].filter(function(x){return EH.indexOf(x.split("|")[1])<0}));
 if(typeof CUV!=="undefined"&&CUV[id]&&CUV[id][2])CUV[id][2].e="If I [hadn’t missed] my flight, I [would never have met] her.";

 /* ---------- Lesson 2 · a mystery in the kitchen: guesses about the past ---------- */
 var N={nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],warmLabel:"Do you remember?"},
  OF=["\\b(should|could|would|must|might)\\s+of\\b","Write have, not of: should have, must have. They sound almost the same.","Escreva have, e não of: should have, must have. O som é quase igual."],
  PP=["\\b(should|could|must|might|may|can't|couldn't|would|shouldn't|wouldn't)(\\s+not)?\\s+have\\s+(went|ate|saw|did|took|wrote|forgot|spoke|came|ran|drank|gave|broke|began|chose|drove|wore|knew)\\b","After have, use the participle: gone, eaten, seen, done, taken…","Depois de have, use o particípio: gone, eaten, seen, done, taken…"];
 Object.assign(I.l2,N,{
  sit:{t:"A mystery in the kitchen",en:"You come home from work. Your flatmate Nina shows you the kitchen. The fruit bowl is empty, and the milk has gone.",pt:"Você chega em casa do trabalho. A Nina, que mora com você, mostra a cozinha. A fruteira está vazia, e o leite sumiu.",pic:"🍌🥛🔑"},
  warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["If you ___ me your size, I'd have bought you the T-shirt.",["had told","would have told","have told"],"recall","You didn't tell me. In the if part, use had + participle."],
   ["We ___ the fireworks if the train hadn't stopped.",["would have seen","will have seen","had seen"],"recall","This is the imagined result, so use would have + participle."],
   ["What ___ if nobody had found your wallet?",["would you have done","would have you done","had you done"],"recall","In a question, you comes after would: What would you have done?"],
   ["If it ___ so cold, we'd have eaten in the garden.",["hadn't been","wouldn't have been","hasn't been"],"recall","It was cold. To imagine the opposite, use hadn't + participle."]],
  conv:[
   ["them","Come and look at the kitchen! Somebody's eaten all the fruit, and the milk has gone, too!","Vem ver a cozinha! Alguém comeu todas as frutas, e o leite também sumiu!"],
   ["me","Well, it **can't have been** me. I've been at work all day.","Bom, não pode ter sido eu. Passei o dia todo no trabalho."],
   ["them","But nobody **can have come** in. I locked the door when I went out this morning.","Mas ninguém pode ter entrado. Eu tranquei a porta quando saí hoje de manhã."],
   ["me","That's strange. Is anything else missing?","Que estranho. Está faltando mais alguma coisa?"],
   ["them","No. My laptop and my wallet were on the table, and they're both still here.","Não. Meu laptop e a minha carteira estavam na mesa, e os dois continuam aqui."],
   ["me","Then it **can't have been** a thief. Thieves don't leave a wallet and take the bananas.","Então não pode ter sido um ladrão. Ladrão não deixa a carteira e leva as bananas."],
   ["them","That's true. And look, there's a clean bowl by the sink. I didn't leave it there.","É verdade. E olha, tem uma tigela limpa perto da pia. Não fui eu que deixei ali."],
   ["me","So somebody **must have had** breakfast here and washed up! Does anyone else have a key?","Então alguém deve ter tomado café aqui e lavado a louça! Mais alguém tem a chave?"],
   ["them","My sister has a spare one! She **might have come** by before work.","Minha irmã tem uma cópia! Pode ser que ela tenha passado aqui antes do trabalho."],
   ["me","Check your phone. She **could have sent** you a message.","Olha o seu celular. Ela pode ter mandado uma mensagem."],
   ["them","Oh yes, I **must have missed** it! “Thanks for breakfast! I'll bring more milk tonight.”","Ah, é, eu não devo ter visto! “Obrigada pelo café da manhã! Levo mais leite hoje à noite.”"],
   ["me","It's lucky I took my sandwich to work. If I'd left it here, she'd have eaten that, too!","Ainda bem que levei o meu sanduíche para o trabalho. Se eu tivesse deixado aqui, ela teria comido também!"],
   ["them","Ha! I'll ask her to bring some fruit as well.","Haha! Vou pedir para ela trazer umas frutas também."]],
  brk:[0,3,6,9],
  convQs:[
   ["What are you and Nina doing?",["Working out what happened at home.","Arguing about who should buy more fruit.","Deciding if you should call the police."],"gist","You look at the evidence together and find out who took the fruit and the milk."],
   ["Why does Nina talk about the door?",["To show that nobody could get in.","To explain why she was late today.","To ask you for a new key."],"inference","She locked it, so she's almost sure that nobody came in."],
   ["Why do you think it wasn't a thief?",["Valuable things are still there.","The neighbours didn't see anyone.","Nothing at all has disappeared."],"inference","The laptop and the wallet are still on the table. Only some food has gone."],
   ["Nina's sister ate your sandwich.",["False","True","The text doesn't say"],"tfng","You took it to work. “If I'd left it here” means that you didn't leave it there."]],
  ans:[-1,2,5,11],
  nuT:MH,nuEx:{},
  prodStep:"Your turn: solve three small mysteries",prodTitle:["Solve three small mysteries","Resolva três pequenos mistérios"],prodIntro:["Think of real things: a lost object, a strange noise, a friend who didn't answer. Say what you know, and make a guess.","Pense em coisas reais: um objeto perdido, um barulho estranho, um amigo que não respondeu. Diga o que você sabe e dê um palpite."],prodDone:["Real task: solve three small mysteries","Tarefa real: resolver três pequenos mistérios"],prodUnit:["guesses","palpites"],
  prod:[
   ["You're almost sure it happened (must have)","Você tem quase certeza de que aconteceu (must have)","My umbrella isn't here. I must have left it on the bus."],
   ["You're almost sure it didn't happen (can't have)","Você tem quase certeza de que não aconteceu (can't have)","My sister can't have eaten the cake. She hates chocolate."],
   ["Maybe it happened (might have)","Talvez tenha acontecido (might have)","My neighbours are very quiet today. They might have gone away."]],
  need:[
   ["\\bmust( \\w+)? have\\b|\\bmust've\\b","Use must have + participle: I must have left it on the bus.","Use must have + particípio: I must have left it on the bus."],
   ["\\b(can't|cannot|can not|couldn't|could not)( \\w+)? have\\b|\\b(nobody|no one|nothing)\\b.*\\b(can|could)( \\w+)? have\\b","Use can't have + participle: She can't have eaten the cake.","Use can't have + particípio: She can't have eaten the cake."],
   ["\\b(might|may|could)( \\w+)? have\\b|\\b(might|could)'ve\\b","Use might have, may have or could have: They might have gone away.","Use might have, may have ou could have: They might have gone away."]],
  checks:[OF,PP,
   ["\\bmustn'?t\\s+have\\b","For a negative guess, use can't have. Mustn't is for rules.","Para um palpite negativo, use can't have. Mustn't é para regras."],
   ["\\b(nobody|no one|nothing)\\s+(can't|couldn't)\\b","Use only one negative: Nobody can have seen it.","Use só uma negativa: Nobody can have seen it."]],
  prac:[
   ["Their car's gone, and nobody's answering the door. They ___ out.",["must have gone","must have went","must had gone"],"grammar","You have good reasons, so you're almost sure: must have + participle."],
   ["Eva ___ this letter. It's in French, and she doesn't speak a word of it!",["can't have written","must have written","can't have wrote"],"grammar","She doesn't speak French, so you're almost sure she didn't write it."],
   ["I ___ my glasses at the gym. It's possible, but I'm really not sure.",["might have left","must have left","can't have left"],"grammar","You aren't sure, so it's only possible: might have."],
   ["Nobody ___ my password. I've never told anyone.",["can have guessed","can't have guessed","can guessed"],"grammar","Nobody is already negative, so the verb is positive: nobody can have guessed."],
   ["The dog looks very pleased. Which guess is about the past?",["It must have found my lunch.","It must be looking for my lunch.","It must want my lunch."],"grammar","Must have + participle looks back. The other two are guesses about now."],
   ["We ran all the way and got there just ___ to see the bride arrive.",["in time","on time","at time"],"vocab","In time to do something means early enough. On time means at the planned hour."],
   ["If the lift ___ broken down, I wouldn't have met my neighbours.",["hadn't","wouldn't have","hasn't"],"grammar","The lift broke down. To imagine the opposite, use if + hadn't + participle."]],
  cans:[["I can say what I'm almost sure happened: Somebody must have had breakfast here.","Eu sei dizer o que quase com certeza aconteceu: Somebody must have had breakfast here."],["I can say what can't have happened: It can't have been me.","Eu sei dizer o que não pode ter acontecido: It can't have been me."],["I can say what may have happened: She might have come by before work.","Eu sei dizer o que talvez tenha acontecido: She might have come by before work."]]});
 delete I.l2.nuX;
 I.l2.nuEx[MH]=["Somebody must have had breakfast here.","It can't have been me. I've been at work all day.","She might have come by before work."];
 Object.assign(G[MH],{
  story:'The fruit '+R("has gone")+', and you '+R("were")+' at work. “It '+Y("can't have been")+' me!” There\'s a clean bowl by the sink, so somebody '+Y("must have had")+' breakfast here. Nina\'s sister '+R("has")+' a key. “She '+Y("might have come")+' by before work.”',
  vis:'<div class="gsvis gsstrip" role="img" aria-label="Evidence: no bananas, no milk, a clean bowl. Guess: somebody must have had breakfast here."><span>🍌 🥛 🥣</span><span aria-hidden="true">→</span><span class="gsxtra">Somebody '+Y("must have had")+' breakfast here.<small>evidence → you\'re almost sure</small></span></div>',
  rule:"To guess about the past, use must, might or can't + have + participle.",
  uses:[
   {n:"Almost sure: yes",v:{m:95,lab:"must have"},u:"What you know says that it happened.",e:"Somebody [must have had] breakfast here."},
   {n:"Maybe",v:{m:50,lab:"might · may · could have"},u:"It’s possible, but you aren’t sure.",e:"She [might have come] by before work."},
   {n:"Almost sure: no",v:{m:5,lab:"can’t have"},u:"What you know says that it didn’t happen.",e:"It [can’t have been] a thief."}],
  bad:["She must came before work.","She "+Y("must have come")+" before work."],
  tip:"When you are almost sure that something didn't happen, use "+Y("can't have")+": It "+Y("can't have been")+" me. With nobody, the verb is positive: Nobody "+Y("can have come")+" in.",
  qs:[["There's a clean bowl by the sink. Somebody ___ breakfast here.",["must have had","can't have had","must had"]],["I locked the door, so nobody ___ in without a key.",["can have come","can't have come","can came"]],["“She might have come by before work,” says Nina. How sure is Nina?",["She thinks it's possible.","She's completely sure.","She's sure it didn't happen."]]]});

 /* ---------- Lesson 3 · the concert: past perfect continuous ---------- */
 Object.assign(I.l3,N,{
  sit:{t:"A concert that went wrong",en:"It's Monday morning. Your colleague Kate asks about the concert you went to at the weekend.",pt:"É segunda de manhã. A Kate, que trabalha com você, pergunta sobre o show a que você foi no fim de semana.",pic:"🎤🌧️😩"},
  warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["The cinema's empty! Everyone ___ home already.",["must have gone","must have went","must gone"],"recall","The empty room is your evidence: must have + participle."],
   ["That ___ Tom on the phone. He's on a plane right now.",["can't have been","must have been","can't had been"],"recall","He's on a plane, so you're almost sure it wasn't him."],
   ["I don't know why Lia didn't reply. She ___ my message.",["might not have seen","must not to see","can't saw"],"recall","You don't know, so it's only possible: might not have + participle."],
   ["Nobody ___ us. We were whispering.",["can have heard","can't have heard","can heard"],"recall","Nobody is already negative, so the verb is positive."]],
  conv:[
   ["them","So, how was the concert on Saturday?","E aí, como foi o show no sábado?"],
   ["me","A disaster! We**'d been queuing** for two hours when they announced a delay.","Um desastre! A gente estava na fila havia duas horas quando anunciaram um atraso."],
   ["them","Two hours? In that rain?","Duas horas? Naquela chuva?"],
   ["me","Yes! It **had been raining** since lunchtime, so we were soaked when the doors finally opened.","Sim! Estava chovendo desde a hora do almoço, então a gente estava encharcado quando as portas finalmente abriram."],
   ["them","Poor you! But the band was good, at least?","Coitados! Mas pelo menos a banda foi boa?"],
   ["me","What band? We**'d been staring** at an empty stage for an hour when they called it off.","Que banda? A gente estava olhando para um palco vazio havia uma hora quando cancelaram."],
   ["them","No way! Did they say why?","Não acredito! Disseram por quê?"],
   ["me","The singer had lost his voice. He**'d been touring** for three months without a break.","O cantor tinha ficado sem voz. Ele estava em turnê havia três meses sem parar."],
   ["them","Poor man! And **had** you **been looking forward** to it for long?","Coitado! E fazia tempo que vocês estavam esperando por esse show?"],
   ["me","Since January! And despite having paid ninety pounds each, we haven't got our money back.","Desde janeiro! E, apesar de termos pagado noventa libras cada um, não recebemos o dinheiro de volta."],
   ["them","You need to write to the organisers. Be polite but firm.","Você precisa escrever para os organizadores. Com educação, mas com firmeza."],
   ["me","I tried last night. I**'d been writing** for an hour when my laptop died!","Tentei ontem à noite. Eu estava escrevendo havia uma hora quando o meu laptop pifou!"],
   ["them","What a weekend! Here, use my computer. I'll make you a coffee.","Que fim de semana! Toma, usa o meu computador. Vou fazer um café para você."]],
  brk:[0,4,8],
  convQs:[
   ["What are you mainly telling Kate?",["How a night out was ruined.","How to get cheap concert tickets.","Why you don't like the band now."],"gist","There was a long wait in the rain, and then there was no concert."],
   ["“We were soaked” means that you were…",["completely wet.","extremely cold.","very annoyed."],"vocab","It had been raining for hours, so your clothes were completely wet."],
   ["Why was the concert cancelled?",["The singer wasn't able to perform.","The stage wasn't ready in time.","The rain made it too dangerous."],"inference","He'd been touring for three months, and he'd lost his voice."],
   ["Why haven't the organisers heard from you yet?",["You had a technical problem.","You didn't know what to ask for.","You wanted Kate to read it first."],"inference","You'd been writing for an hour when your laptop stopped working."]],
  ans:[-1,3,7,11],
  nuT:PC,nuEx:{},
  prodStep:"Your turn: an email of complaint",prodTitle:["Write an email of complaint to the organisers","Escreva um e-mail de reclamação para os organizadores"],prodIntro:["Use the concert or a bad experience of your own. Write the three parts of the email. Be polite but firm.","Use o show ou uma experiência ruim sua. Escreva as três partes do e-mail. Com educação, mas com firmeza."],prodDone:["Real task: an email of complaint","Tarefa real: um e-mail de reclamação"],prodUnit:["parts","partes"],
  prod:[
   ["How long you had been waiting, and what happened then","Há quanto tempo você esperava e o que aconteceu então","On Saturday, we had been queuing for two hours when the delay was announced.","long"],
   ["How you felt, and why (had been + -ing)","Como você se sentiu e por quê (had been + -ing)","By ten o'clock, we were exhausted because we had been standing in the rain all evening.","long"],
   ["What you want","O que você quer","I would like a full refund for both tickets. I look forward to your reply.","long"]],
  need:[
   ["(\\bhad|\\bhadn't|'d)\\s+(\\w+\\s+)?been\\s+(\\w+ly\\s+)?\\w+ing\\b","Use had been + -ing: We had been queuing for two hours when…","Use had been + -ing: We had been queuing for two hours when…"],
   ["(\\bhad|\\bhadn't|'d)\\s+(\\w+\\s+)?been\\s+(\\w+ly\\s+)?\\w+ing\\b","Use had been + -ing to give the reason: We were exhausted because we had been standing all evening.","Use had been + -ing para dar o motivo: We were exhausted because we had been standing all evening."],
   ["\\b(expect|request|would like|i'd like|we'd like|appreciate|grateful|insist|ask for|asking for|refund|compensation|money back|look forward|want)\\b","Say what you want: I would like a full refund.","Diga o que você quer: I would like a full refund."]],
  checks:[
   ["\\b(was|were)\\s+(\\w+\\s+)?\\w+ing\\s+(\\w+\\s+){0,4}since\\b|\\b(was|were)\\s+(wait|queu|stand|work)ing\\s+(\\w+\\s+){0,3}for\\s+(\\w+\\s+)?(hours?|minutes?|days?)\\s+when\\b","It continued up to that moment, so use had been + -ing: We had been waiting for two hours when…","Continuou até aquele momento, então use had been + -ing: We had been waiting for two hours when…"],
   ["\\bsince\\s+(a|an|one|two|three|four|five|six|many|some|\\d{1,2})\\s+(hours?|minutes?|days?|weeks?|months?|years?)\\b(?!\\s+(ago|before|earlier))","Use for with a period: for two hours.","Use for com um período: for two hours."],
   ["\\bhad\\s+being\\b|'d\\s+being\\b","Write been, not being: We had been waiting.","Escreva been, e não being: We had been waiting."],
   ["\\bdespite\\s+of\\b|\\bdespite\\s+(i|we|he|she|they|you)\\s+\\w+","After despite, use a noun or -ing, with no of: despite having paid.","Depois de despite, use um substantivo ou -ing, sem of: despite having paid."]],
  prac:[
   ["My hands were black because I ___ the car.",["'d been repairing","'ve been repairing","'d been repair"],"grammar","It explains how your hands looked at a moment in the past: had been + -ing."],
   ["How long ___ when the ambulance finally came?",["had you been waiting","have you been waiting","had been you waiting"],"grammar","The wait continued up to a past moment. In a question, you comes after had."],
   ["They ___ in separate cities for ten years when they got married.",["had been living","have been living","are living"],"grammar","They got married in the past, and the ten years came before that."],
   ["I ___ Paula for years when we became flatmates.",["had known","had been knowing","have known"],"grammar","Know doesn't take -ing, so use had + participle."],
   ["Which sentence is right?",["She'd been driving for six hours.","She'd been driving since six hours.","She'd being driving for six hours."],"grammar","Use had been + -ing, and use for with a period of time."],
   ["Despite ___ the map, we got lost twice.",["having studied","we studied","of studying"],"grammar","After despite, use -ing. Having studied shows that you did it before."],
   ["You ate three plates of pasta last night. You ___ hungry!",["must have been","must be","can't have been"],"grammar","It's a guess about last night, so use must have + participle."]],
  cans:[["I can say how long something had been happening: We'd been queuing for two hours.","Eu sei dizer há quanto tempo algo vinha acontecendo: We'd been queuing for two hours."],["I can explain a result in the past: We were soaked because it had been raining.","Eu sei explicar um resultado no passado: We were soaked because it had been raining."],["I can write a polite but firm email of complaint.","Eu sei escrever um e-mail de reclamação com educação e firmeza."]]});
 delete I.l3.nuX;
 I.l3.nuEx[PC]=["We'd been queuing for two hours when they announced a delay.","It had been raining since lunchtime, so we were soaked.","I'd been writing for an hour when my laptop died!"];
 Object.assign(G[PC],{
  story:'On Saturday you '+R("went")+' to a concert. You'+Y("'d been queuing")+' in the rain for two hours when they '+R("announced")+' a delay. Inside, you'+Y("'d been staring")+' at an empty stage for an hour when they '+R("called")+' it off!',
  rule:"Use had been + -ing for an action in progress up to a moment in the past.",
  uses:[
   {n:"Up to a past moment",v:{t:{now:262,sp:[[40,170,"queuing","y",30]],d:[[170,"the news","o",76]]}},u:"It continued until something else happened.",e:"We[’d been queuing] for two hours when they announced a delay."},
   {n:"The cause of a past result",v:{t:{now:262,sp:[[40,130,"raining","y",30]],d:[[185,"soaked","o",76]],a:[[130,185]]}},u:"It explains how something looked or felt.",e:"We were soaked because it [had been raining]."},
   {n:"Finished: had + participle",v:{two:[["in progress","I**’d been writing** it for an hour.",1],["finished","I**’d written** it before lunch.",0]]},u:"For a completed action, don’t use -ing.",e:"The singer [had lost] his voice."}],
  form:[Y("had been")+" + -ing","in progress up to then","past simple","what happened then"],
  ex:["We"+Y("'d been waiting")+" for hours when the doors opened.","How long "+Y("had")+" you "+Y("been waiting")+"?"],
  tip:"Know, be, like and own don't take -ing. Say I'd known him for years, but I"+Y("'d been working")+" with him for years.",
  qs:[["When they announced the delay, we ___ for two hours.",["had been queuing","have been queuing","had been queue"]],["The singer lost his voice because he ___ for months.",["had been touring","has been touring","was touring since"]],["What were you doing when you heard about the delay?",["Waiting outside in the rain.","Looking at an empty stage.","Writing to the organisers."]]]});

 /* ---------- Lesson 4 · Ben's big news: should have, could have ---------- */
 Object.assign(I.l4,N,{
  sit:{t:"Ben's big news",en:"Do you remember Ben, who missed his flight to Lisbon? He has been to the job interview, and he comes to see you with news.",pt:"Lembra do Ben, que perdeu o voo para Lisboa? Ele fez a entrevista de emprego e vem contar as novidades para você.",pic:"💼👞🎉"},
  warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
  warm:[
   ["I was out of breath because I ___ up the stairs.",["'d been running","'ve been running","'d been run"],"recall","It explains how you felt at a moment in the past: had been + -ing."],
   ["We ___ for three hours when we saw the first petrol station.",["had been driving","have been driving","had being driving"],"recall","The driving continued up to that moment in the past."],
   ["How long ___ there before she became the manager?",["had she been working","has she been working","had she working"],"recall","Ask about the time up to a past moment with had she been + -ing."],
   ["They'd been living next door ___ a year when we first spoke.",["for","since","during"],"recall","Use for with a period of time: for a year."]],
  conv:[
   ["them","Guess what? I got the job in Lisbon!","Adivinha? Consegui o emprego em Lisboa!"],
   ["me","Ben, that's fantastic! You **should have called** me straight away!","Ben, que fantástico! Você devia ter me ligado na hora!"],
   ["them","I wanted to tell you in person. And I still can't believe it, because the interview was awful.","Eu queria contar pessoalmente. E ainda não acredito, porque a entrevista foi péssima."],
   ["me","Awful? But you'd been practising for weeks!","Péssima? Mas você estava treinando havia semanas!"],
   ["them","I know, but I **shouldn't have worn** my new shoes. They squeaked every time I moved.","Eu sei, mas eu não devia ter ido com os sapatos novos. Eles rangiam toda vez que eu me mexia."],
   ["me","Ha ha! Well, you **could have taken** them off.","Haha! Bom, você podia ter tirado."],
   ["them","Very funny! And then I called Rita “Mum” by mistake.","Muito engraçado! E depois chamei a Rita de “mãe” sem querer."],
   ["me","No! Well, she can't have minded. You got the job!","Não! Bom, ela não pode ter se importado. Você conseguiu o emprego!"],
   ["them","True. But I **should have asked** for more money. I just said yes to the first offer.","Verdade. Mas eu devia ter pedido mais dinheiro. Eu simplesmente disse sim para a primeira oferta."],
   ["me","You **could** at least **have tried**! What stopped you?","Você podia pelo menos ter tentado! O que te impediu?"],
   ["them","I didn't want to push my luck. Anyway, I start on Monday. My flight's on Sunday, at six in the morning.","Eu não quis abusar da sorte. Enfim, começo na segunda. O meu voo é no domingo, às seis da manhã."],
   ["me","Six? Ben, you **should have booked** an afternoon flight! I'll call you at three.","Seis? Ben, você devia ter reservado um voo à tarde! Vou te ligar às três."],
   ["them","Thanks. Better call me twice!","Obrigado. Melhor me ligar duas vezes!"]],
  brk:[0,4,8],
  convQs:[
   ["What does Ben mostly talk about?",["Mistakes that didn't cost him the job.","Reasons why he may turn the job down.","Problems with his new boss in Lisbon."],"gist","The shoes, “Mum” and the money were mistakes, but he got the job."],
   ["Why didn't Ben phone you with the news?",["He preferred to say it face to face.","He wasn't sure he had the job yet.","He was too upset about the interview."],"paraphrase","He wanted to tell you in person, so he came to see you."],
   ["How do you react to the story about “Mum”?",["You're sure that it did no harm.","You think that Ben should say sorry.","You're afraid that Rita was hurt."],"inference","You say she can't have minded, because she gave him the job."],
   ["“I didn't want to push my luck” means…",["I was afraid of losing the offer.","I was sure they would say no.","I was happy with the salary."],"paraphrase","Things were going well, and asking for more money was a risk."]],
  ans:[-1,2,7,10],
  nuT:SH,nuEx:{},
  prodStep:"Your turn: a day you'd change",prodTitle:["Tell a friend about a day you'd change","Conte a um amigo sobre um dia que você mudaria"],prodIntro:["Think of a trip, an exam, an interview or a party that didn't go well. Write 3 sentences.","Pense numa viagem, prova, entrevista ou festa que não foi bem. Escreva 3 frases."],prodDone:["Real task: tell a friend about a day you'd change","Tarefa real: contar a um amigo sobre um dia que você mudaria"],prodUnit:["sentences","frases"],
  prod:[
   ["Your mistake (should have or shouldn't have)","O seu erro (should have ou shouldn't have)","I shouldn't have gone to bed so late before the exam."],
   ["A chance you didn't take (could have)","Uma chance que você não aproveitou (could have)","I could have asked the teacher for help, but I was too shy."],
   ["Another person's mistake (should have or could have)","O erro de outra pessoa (should have ou could have)","My brother should have woken me up."]],
  need:[
   ["\\b(should|shouldn't|should not)( \\w+)? have\\b|\\bshould've\\b","Use should have or shouldn't have + participle: I shouldn't have gone to bed so late.","Use should have ou shouldn't have + particípio: I shouldn't have gone to bed so late."],
   ["\\bcould( \\w+){0,2} have\\b|\\bcould've\\b","Use could have + participle: I could have asked for help.","Use could have + particípio: I could have asked for help."],
   ["\\b(should|shouldn't|should not|could)( \\w+){0,2} have\\b|\\b(should|could)'ve\\b","Use should have or could have + participle: My brother should have woken me up.","Use should have ou could have + particípio: My brother should have woken me up."]],
  checks:[OF,PP,
   ["\\b(didn't|don't|doesn't)\\s+should\\b","The negative is shouldn't have: I shouldn't have gone.","A negativa é shouldn't have: I shouldn't have gone."],
   ["\\b(should|could|shouldn't)\\s+to\\s+have\\b","Don't use to after should or could: I should have called.","Não use to depois de should ou could: I should have called."]],
  prac:[
   ["This soup is too salty. I ___ it before I added more.",["should have tasted","should have taste","should tasted"],"grammar","It was a good idea, but I didn't do it: should have + participle."],
   ["The waiter was only doing his job. You ___ so rude to him.",["shouldn't have been","shouldn't have being","shouldn't had been"],"grammar","You were rude, and it was wrong: shouldn't have + participle."],
   ["We paid for a taxi, but we ___ there. It was only ten minutes away.",["could have walked","must have walked","can have walked"],"grammar","Walking was possible, but you didn't do it: could have."],
   ["I failed the test. I ___ more.",["should have studied","must have studied","can't have studied"],"grammar","This is a regret, devia ter, so use should have. Must have is a guess, deve ter."],
   ["“You could have told me!” How does the speaker feel?",["Annoyed that nobody told them.","Unsure if somebody told them.","Pleased that somebody told them."],"grammar","The other person had the chance to speak, and didn't. It's a criticism."],
   ["My back hurt because I ___ boxes all morning.",["'d been carrying","'ve been carrying","'d been carry"],"grammar","It gives the cause of a result in the past: had been + -ing."],
   ["Jo's coat and bag aren't here. She ___ home.",["must have gone","must gone","can have gone"],"grammar","You have evidence, so it's a guess: must have + participle."]],
  cans:[["I can talk about my mistakes: I should have asked for more money.","Eu sei falar dos meus erros: I should have asked for more money."],["I can talk about chances I didn't take: I could have tried.","Eu sei falar de chances que não aproveitei: I could have tried."],["I can criticise a friend gently: You should have called me!","Eu sei criticar um amigo com jeitinho: You should have called me!"]]});
 delete I.l4.nuX;delete I.l4.pracLabel;
 I.l4.nuEx[SH]=["I should have asked for more money.","I shouldn't have worn my new shoes.","You could at least have tried!"];
 Object.assign(G[SH],{
  story:'Ben '+R("got")+' the job, but the interview '+R("was")+' awful. His new shoes '+R("squeaked")+': “I '+Y("shouldn't have worn")+' them!” Then he '+R("said")+' yes to the first offer: “I '+Y("should have asked")+' for more money.” And you '+R("told")+' him: “You '+Y("could have tried")+'!”',
  leg:leg("Pink = what really happened","Yellow = the better idea that didn’t happen"),
  tl:{aria:"Timeline: Ben wore his new shoes and said yes to the first offer. Asking for more money was a good idea that did not happen.",real:[{x:145,t:"10:00",lab:"wore",rest:" new shoes",sub:"they squeaked"},{x:450,t:"11:00",lab:"said",rest:" yes",sub:"to the first offer"}],ghost:[{x:290,t:"10:55"}],boxes:[{x1:140,x2:440,to:290,l:['I <tspan class="gsy">should have asked</tspan>','for more money.']}],arrow:null,now:575},
  vrows:[{t:"10:00",k:"real",tx:"Ben "+R("wore")+" his new shoes, and they "+R("squeaked")+"."},{t:"10:55",k:"ghost",tx:"<i>did not happen</i>",im:"I "+Y("should have asked")+" for more money."},{t:"11:00",k:"real",tx:"He "+R("said")+" yes to the first offer."}],
  vnow:"You "+Y("could have tried")+"!",
  rule:"Use should have + participle for a past mistake, and could have for a chance that wasn't taken.",
  uses:[
   {n:"Regret or criticism",v:{t:{now:262,im:[[130,"ask for more"]],d:[[130,"didn’t ask","o",76]]}},u:"It was the right thing to do, but it didn’t happen.",e:"I [should have asked] for more money."},
   {n:"A bad idea that happened",v:{t:{now:262,im:[[130,"old shoes"]],d:[[130,"new shoes","o",76]]}},u:"Shouldn’t have means that it happened, and it was a mistake.",e:"I [shouldn’t have worn] my new shoes."},
   {n:"A chance not taken",v:{two:[["possible","an afternoon flight",1],["what happened","a flight at six",0]]},u:"You had the chance, but you didn’t take it.",e:"You [could have booked] an afternoon flight."}],
  form:[Y("should have")+" + participle","the right thing to do",Y("could have")+" + participle","a possible thing to do"],
  ex:["You "+Y("should have called")+" me straight away!","We "+Y("could have walked")+", but we took a taxi."],
  pt:"devia ter pedido = should have asked · podia ter tentado = could have tried",
  bad:["I should have went to bed earlier.","I "+Y("should have gone")+" to bed earlier."],
  tip:"Portuguese has two similar forms. “Devia ter” is a regret: I "+Y("should have studied")+". “Deve ter” is a guess: She must have studied.",
  qs:[["My feet hurt. I ___ my old shoes.",["should have worn","should have wore","should worn"]],["Why did you pay? They ___ you a free ticket!",["could have given","could have gave","could given"]],["“I shouldn't have worn my new shoes.” What did Ben wear?",["His new shoes.","His old shoes.","No shoes at all."]]]});

 /* ---------- Lesson 5 · the class reunion: I wish I had (slides of the new point) ---------- */
 G[W]={
  story:'At the reunion, Hugo '+R("asks")+' about your yellow car. You '+R("sold")+' it years ago: “I '+Y("wish")+' I'+Y("'d never sold")+' it!” Then he '+R("shows")+' you an old photo. You '+R("were pushing")+' the car, and he '+R("was eating")+' an ice cream. “Now I '+Y("wish")+' I '+Y("hadn't shown")+' you that one!”',
  leg:leg("Pink = what really happened","Yellow = what you want to change: wish + had"),
  tl:{aria:"Timeline: you really sold the car years ago. Now you wish you had never sold it.",real:[{x:150,t:"years ago",lab:"sold",rest:" the car",sub:"real"}],ghost:[{x:290,t:""}],boxes:[{x1:200,x2:520,to:290,l:['I <tspan class="gsy">wish</tspan> I<tspan class="gsy">’d never sold</tspan> it!']}],arrow:null,now:575},
  vrows:[{t:"🚗",k:"real",tx:"You "+R("sold")+" the car years ago."},{t:"💭",k:"ghost",tx:"<i>imagined, not real</i>",im:"I "+Y("wish")+" I"+Y("'d never sold")+" it!"}],
  vnow:"You feel the regret now, but you can't change the past.",
  rule:"You want the past to be different? Use I wish + had + participle.",
  uses:[
   {n:"The opposite of what happened",v:{two:[["real","I sold it.",0],["wish","I wish I **hadn’t sold** it.",1]]},u:"A real yes becomes a no. A real no becomes a yes.",e:"I [wish] I[’d kept] in touch."},
   {n:"Now or then?",v:{two:[["now","I wish I **had** a car.",0],["the past","I wish I**’d kept** my car.",1]]},u:"For now, use the past. For the past, use had + participle.",e:"I [wish] we[’d taken] some photos."},
   {n:"If only",v:{s:[["I wish","n"],["If only","k"]],ar:1,note:"stronger"},u:"It means the same, but the feeling is stronger.",e:"[If only] I[’d known]!"}],
  form:["I "+Y("wish"),"your feeling now","person + "+Y("had")+" + participle","the past you imagine"],
  ex:["She "+Y("wishes")+" she "+Y("had studied")+" music.","I "+Y("wish")+" you "+Y("hadn't told")+" everyone."],
  pt:"Queria ter chegado mais cedo = I wish I’d arrived earlier · Se pelo menos eu tivesse sabido! = If only I’d known!",
  bad:["I wish I would have studied more.","I wish I "+Y("had studied")+" more."],
  tip:"Say what really happened first: I sold it. Then say the opposite: I wish I "+Y("hadn't sold")+" it. The 'd in I wish I'd is had.",
  qs:[["I wish I ___ to the party earlier. I missed the photo.",["had come","have come","had came"]],["I told Hugo my secret. I wish I ___ him.",["hadn't told","haven't told","hadn't tell"]],["“I wish I'd never sold it.” Has the speaker still got the car?",["No, not any more.","Yes, it's in the garage.","Yes, but it doesn't work."]]]};

 /* ---------- games: lesson game, weak or double-answer items ---------- */
 LESSON_GAME[id][4]="race";
 if(typeof STAGS!=="undefined"&&STAGS[id])STAGS[id]="looking back third conditional terceira condicional terceiro condicional must have can't have might have dedução palpite sobre o passado past perfect continuous had been waiting should have could have devia ter podia ter arrependimento regrets i wish i had if only queria ter";
 /* some speakers do say mustn't have for a guess: these leave the bug zapper */
 var OUT=/^(It mustn't have been me|He mustn't have heard the phone|She mustn't have seen us)\./;
 [1,2,3,4,5].forEach(function(n){var S=LSNX[n]&&LSNX[n][id];if(S&&S.z)S.z=S.z.filter(function(x){return !OUT.test(x)})});
 ZAPX[id]=ZAPX[id].filter(function(x){return !OUT.test(x)});
 m.speed=m.speed.filter(function(x){return !OUT.test(x[0])});m.speed.push(["She can't had seen us.",0,"She can't have seen us."]);
 /* wrong options that could also be right English (mixed conditionals, mustn't have as a guess): text before the last options | new wrong options */
 var FX={"If you had set an alarm, you ___ up in time.":"will have woken|had woken","If I ___ my passport, I wouldn't have missed the flight.":"would have found|have found","We ___ the train if we had left earlier.":"will have caught|had caught",
  "Would you have come if I ___ you?":"have invited|would have invited","I wouldn't have been late if the taxi ___ on time.":"has arrived|would have arrived","If I'd known about the party, I ___.":"will have gone|had gone",
  "If you hadn't fallen asleep, you ___ the flight.":"won't have missed|hadn't missed","If Ben ___ that flight, he wouldn't have met his new boss.":"has caught|would have caught","If they ___ the date, Ben would have started in May.":"haven't changed|wouldn't have changed",
  "That ___ have been me. I opened it while I was cooking.":"can|might to","She ___ have seen me. She was looking the other way.":"must|can","She ___ have seen us. She wasn't there.":"must|can","Ben got the job, so the interview ___ gone badly.":"must have|can have",
  "Nina asks: “Who ate the bananas?” You're sure it wasn't you. You say:":"It must have been me.|It can't be me yesterday.","We ___ have left the fruit on the table.":"didn't should|shouldn't to",
  "Which sentence is a criticism?":"You must have closed the window.|You can't have closed the window."},
  fx=function(x){if(typeof x!=="string")return x;var p=x.split("|");return FX[p[0]]?p[0]+"|"+p[1]+"|"+FX[p[0]]:x};
 [1,2,3,4,5].forEach(function(n){var S=LSNX[n]&&LSNX[n][id];if(S)S.q=S.q.map(fx)});Object.keys(BK[id]).forEach(function(k){BK[id][k]=BK[id][k].map(fx)});
 BK[id].x=BK[id].x.map(function(x){return x.replace("They mustn't have closed the gate already. It's only 9:40.","They can't have close the gate already. It's only 9:40.")});
 m.quiz.forEach(function(q){if(q[1][1]==="mustn't have"){q[1][1]="must have";q[2]="He had his headphones on, so you're almost sure he didn't hear it: can't have."}});
})();
