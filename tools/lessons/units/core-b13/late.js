/* b1-3 Space · one point per lesson: predictions · must be / can't be · be likely to · I'd rather (numbers are the FINAL ones) */
(function(){
 var id="b1-3",I=INPUT2[id],m=mod(id),G=GSL[id],
  P="Predictions: will, might, may, could",D="Guessing about now: must be, can't be, might be",L="Be likely to",R="I'd rather… than",
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  vis=function(al,T){return '<div role="img" aria-label="'+al+'" class="gsvis">'+T.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><b class="gsy">'+x[1]+'</b><span>'+x[2]+'</span>'}).join("")+'</div>'};

 /* ---------- Lesson 1 · the planetarium: predictions only ---------- */
 I.grN=1;
 m.g="Predictions: will · might · may · could · must be / can't be · be likely to · I'd rather";
 m.sit.en="You are at a planetarium in São Paulo. The talk about space has just finished, and you chat with the guide.";
 m.sit.pt="Você está num planetário em São Paulo. A palestra sobre o espaço acabou de terminar, e você conversa com o guia.";
 I.conv=[
  ["them","So, what did you think of the talk? **Will** people ever **live** on Mars?","E aí, o que achou da palestra? Será que as pessoas vão morar em Marte um dia?"],
  ["me","I think they **will**, but it **might take** a very long time.","Acho que vão, mas pode levar muito tempo."],
  ["them","I agree. The trip alone takes about seven months, in a very small spaceship.","Concordo. Só a viagem leva uns sete meses, numa nave bem pequena."],
  ["me","Seven months? I'd get so bored! What **will** astronauts **do** all that time?","Sete meses? Eu ia morrer de tédio! O que os astronautas vão fazer esse tempo todo?"],
  ["them","They**'ll** probably **do** experiments. They **may** even **grow** vegetables, and that **could help** farmers in dry places here on Earth.","Provavelmente vão fazer experimentos. Talvez até plantem legumes, e isso pode ajudar agricultores em lugares secos aqui na Terra."],
  ["me","Clever! And ordinary people? **Will** families like mine ever **go** on holiday up there?","Que inteligente! E as pessoas comuns? Será que famílias como a minha vão passar férias lá em cima um dia?"],
  ["them","They **might**, but it **won't be** cheap. One night in a space hotel **could cost** more than your car.","Talvez, mas não vai ser barato. Uma noite num hotel espacial pode custar mais que o seu carro."],
  ["me","Ha ha! Then we**'ll** probably **go** to the beach again.","Haha! Então provavelmente vamos à praia de novo."],
  ["them","Good choice. The beach has air!","Boa escolha. Na praia tem ar!"],
  ["me","True! What time is the next talk?","Verdade! Que horas é a próxima palestra?"],
  ["them","In five minutes. It's about Venus, the hottest planet. Are you staying?","Daqui a cinco minutos. É sobre Vênus, o planeta mais quente. Você vai ficar?"],
  ["me","I can't. My last bus leaves at ten. But I **might come** back on Saturday with my nephew.","Não posso. Meu último ônibus sai às dez. Mas talvez eu volte no sábado com o meu sobrinho."],
  ["them","Great! Is he interested in space?","Ótimo! Ele se interessa pelo espaço?"],
  ["me","Very! He's only six, and he's sure he**'ll be** the first person on Mars.","Muito! Ele só tem seis anos e tem certeza de que vai ser a primeira pessoa em Marte."]];
 I.brk=[0,5,9];
 I.convQs=[
  ["What is the conversation mainly about?",["What space travel may be like one day.","How to book a holiday in a space hotel.","Why it's difficult to grow food on Mars."],"gist","You and the guide talk about the future: life on Mars and space holidays."],
  ["What does the guide say about the vegetables?",["They could be useful on our planet, too.","They will be the astronauts' only food.","They grow better in space than on Earth."],"paraphrase","The guide says that growing them could help farmers in dry places here on Earth."],
  ["Why do you talk about the beach?",["A space holiday would be too expensive.","You would be afraid to travel into space.","The beach is near the planetarium."],"inference","One night up there could cost more than your car, so the beach is a better plan."],
  ["How sure are you about Saturday?",["It's possible, but it isn't certain.","It's certain, because you have tickets.","It isn't possible, because of the bus."],"inference","You say “I might come back”, so it's only possible."]];
 I.ans=[-1,4,7,11];
 I.text.body="Before 2001, space travel was only for astronauts. Since then, a few rich tourists have flown into space, and prices **will** probably **fall**. Experts say ordinary people **might stay** in a space hotel before 2050. It **won't be** cheap at first, and the trip **could be** uncomfortable: you **may feel** sick for the first few days. Still, the view **will be** incredible. Imagine watching the sun rise sixteen times a day! Some scientists are less excited. Rockets cause a lot of pollution, they say, so more space holidays **could be** bad for our planet. What do you think? Would you go?";
 I.text.pt="Antes de 2001, viajar ao espaço era só para astronautas. De lá para cá, alguns turistas ricos já voaram ao espaço, e os preços provavelmente vão cair. Especialistas dizem que pessoas comuns talvez se hospedem num hotel espacial antes de 2050. Não vai ser barato no começo, e a viagem pode ser desconfortável: talvez você sinta enjoo nos primeiros dias. Mesmo assim, a vista vai ser incrível. Imagine ver o sol nascer dezesseis vezes por dia! Alguns cientistas estão menos animados. Foguetes poluem muito, dizem eles, então mais férias no espaço podem fazer mal ao nosso planeta. O que você acha? Você iria?";
 I.textQs=[
  ["What is the writer's main purpose?",["To ask if space holidays are coming, and if they're a good idea.","To advertise a space hotel that will open to tourists before 2050.","To explain why some astronauts feel sick when they are in space."],"gist","The blog talks about the future of space holidays and the arguments against them."],
  ["“Ordinary people” in the text means…",["people who aren't rich or famous.","astronauts with a lot of experience.","people who don't like travelling."],"vocab","Ordinary means normal. The writer compares ordinary people with the few rich tourists."],
  ["Why might some people not enjoy the first space holidays?",["They could feel ill at the start of the trip.","They won't be able to see much from the hotel.","They will have to stay for a very long time."],"inference","The text says you may feel sick for the first few days."],
  ["How does the writer seem to feel about space holidays?",["Excited by the idea, but not blind to its problems.","Strongly against them, because rockets cause pollution.","Worried, because they may make ordinary people sick."],"feeling","The writer loves the view but also gives the scientists' worries."],
  ["Space holidays are cheaper today than they were in 2001.",["The text doesn't say","True","False"],"tfng","The text says prices will probably fall. It doesn't say they have already fallen."]];
 /* the module's real-life chat had one turn with be likely to (now Lesson 3) */
 m.sit.turns[3]=["Will tourists go to the Moon soon?",["They'll probably go in the next twenty years.","They'll probable go in the next twenty years.","They'll probably going in the next twenty years."],"Use will, probably and the verb: they'll probably go."];
 m.sit.turns[0][2]="After might, use the verb with no to and no -s: it might take.";
 m.sit.turns[2][2]="After could, use the verb with no to: it could be scary.";
 if(typeof SITX!=="undefined"&&SITX[id]){var X=SITX[id];X.b=["people will live","they will","it might take","the biggest","much bigger than","It could be","They'll probably go"];X.pt[3][1]="Provavelmente vão nos próximos vinte anos.";
  X.rem=["Remember the planetarium? \"I think they will\" (sure), \"They'll probably go\" (almost sure), \"it might take a hundred years\" (maybe).","Lembra do planetário? \"I think they will\" (certeza), \"They'll probably go\" (quase certeza), \"it might take a hundred years\" (talvez)."]}
 /* sentence builder of Lesson 1: the be likely to sentence goes to Lesson 3 */
 m.build=["People might live on Mars one day.","Space holidays will be cheaper one day.","We will probably see a comet next year.","Scientists could find a new planet."];
 var S3=LSNX[3]&&LSNX[3][id];if(S3&&S3.b.indexOf("Astronauts are likely to return to the Moon soon.")<0)S3.b.push("Astronauts are likely to return to the Moon soon.");
 G[P].uses[0]={n:"Sure",v:{m:100,lab:"will · won’t"},u:"You’re sure. Add probably when you’re almost sure.",e:"It [won’t be] cheap."};
 G[P].uses[1]={n:"Possible",v:{m:50,lab:"might · may · could"},u:"Maybe. It’s only possible.",e:"One night [could cost] more than your car."};
 G[P].uses[2]={n:"Possibly not",v:{m:25,lab:"might not · may not"},u:"Maybe it won’t happen. Don’t use couldn’t here.",e:"He [might not come] tonight."};
 Object.assign(G[P],{
  story:'Rafael, the guide, <b class="gsr">asks</b>: “<b class="gsy">Will</b> people ever <b class="gsy">live</b> on Mars?” You <b class="gsr">think</b> they <b class="gsy">will</b>, but it <b class="gsy">might take</b> a very long time. And holidays in space? One night <b class="gsy">could cost</b> more than your car!',
  leg:leg("Pink = the other verbs in the story","Yellow = how sure you are about the future"),
  vis:vis("Sure: it will be expensive. Possible: it might take a long time.",[["sure","will","It <b class=\"gsy\">will be</b> expensive."],["possible","might · may · could","It <b class=\"gsy\">might take</b> a long time."]]),
  rule:"Use will when you're sure. Use might, may or could when it's only possible. The next verb has no to.",
  ex:['They<b class="gsy">’ll probably do</b> experiments.','They <b class="gsy">may grow</b> vegetables on board.'],
  qs:[["It ___ a very long time to get there.",["might take","might takes","might to take"]],["Nothing is certain, but the hotel ___ a swimming pool.",["may have","will has","may to have"]],["Do you think people will live on Mars?",["Yes, but maybe not soon.","No, it isn't possible.","Yes, in a year or two."]]]});
 GRSET(id,P,{use:"Use will when you are sure about the future. Use might, may or could when it's only possible. After all of them, use the verb without to. Add probably or definitely to say how sure you are.",
  form:[["sure","It won't be cheap."],["almost sure","We'll probably go to the beach."],["possible","It might rain. They may come. It could be late."],["possibly not","He might not come. She may not know."],["no to and no -s","It might take a long time."]]});
 GX[id][0].tips[2]="Probably goes after will and before won't: We'll probably go. We probably won't go.";

 /* ---------- Lesson 2 · the night sky: guesses about now ---------- */
 Object.assign(I.l2,{
  sit:{t:"A light in the night sky",en:"You and your friend Zoe are in the garden at night. A bright light is moving across the sky.",pt:"Você e sua amiga Zoe estão no quintal à noite. Uma luz forte está se movendo no céu.",pic:"🌌💡👽"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["I haven't decided about Sunday. I ___ visit my aunt.",["might","will definitely","am"],"recall","You haven't decided, so it's only possible: I might visit."],
   ["She's ill, so she ___ come to class tomorrow.",["might not","doesn't might","might doesn't"],"recall","The negative is might not and the verb, with no do or does."],
   ["This work could ___ all afternoon.",["take","to take","takes"],"recall","After could, use the verb with no to and no -s."],
   ["There ___ a lot of traffic after the match.",["will probably be","will probably","will probably have"],"recall","The future of there is is there will be: there will probably be."]],
  conv:[
   ["them","Look up! What's that light? It's moving really fast.","Olha pra cima! Que luz é aquela? Está se movendo muito rápido."],
   ["me","It **can't be** a star. Stars don't move like that.","Não pode ser uma estrela. Estrelas não se movem assim."],
   ["them","It **might be** a plane.","Pode ser um avião."],
   ["me","With no sound and no red light? No, it **must be** a satellite!","Sem barulho e sem luz vermelha? Não, deve ser um satélite!"],
   ["them","Wait, I've got an app for this… It's the International Space Station!","Espera, tenho um aplicativo pra isso… É a Estação Espacial Internacional!"],
   ["me","No way! So there **must be** people up there right now.","Não acredito! Então deve ter gente lá em cima agora."],
   ["them","Yes, astronauts! It's midnight on the station, so they **might be sleeping**.","Sim, astronautas! É meia-noite na estação, então eles podem estar dormindo."],
   ["me","Or they **could be doing** experiments. They work really long days.","Ou podem estar fazendo experimentos. Eles trabalham muitas horas por dia."],
   ["them","Hey, look over there! There's a strange bright green light behind the trees.","Ei, olha ali! Tem uma luz verde forte e estranha atrás das árvores."],
   ["me","It isn't moving, so it **can't be** a satellite.","Ela não está se mexendo, então não pode ser um satélite."],
   ["them","Aliens! They **must be looking** for us!","Alienígenas! Devem estar procurando a gente!"],
   ["me","Zoe, it's yellow now. And… now it's red.","Zoe, agora está amarela. E… agora está vermelha."],
   ["them","Oh. Then it **must be** the traffic light. Please don't tell anyone!","Ah. Então deve ser o semáforo. Por favor, não conta pra ninguém!"]],
  brk:[0,4,8],
  convQs:[
   ["What are you and Zoe doing?",["Working out what two lights are.","Waiting for a plane to land.","Taking photos of the stars."],"gist","First you explain the light in the sky, and then the green one."],
   ["Why don't you agree with Zoe's first idea?",["The light doesn't make any noise.","The light moves too slowly for that.","The light is too high in the sky."],"inference","There's no sound and no red light, so you don't think it's a plane."],
   ["The astronauts are asleep.",["The text doesn't say","True","False"],"tfng","They might be sleeping, or they could be working. You can only guess."],
   ["How does Zoe feel at the end?",["A bit silly about her mistake.","Afraid of the light in the trees.","Angry because you don't believe her."],"feeling","She thought it was aliens, but it was a traffic light. She says “Please don't tell anyone!”"]],
  ans:[-1,3,7,11],
  nuT:D,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},nuX:null,
  prodStep:"Your turn: make three guesses",prodTitle:["Guess what is happening right now","Adivinhe o que está acontecendo agora"],prodIntro:["Think about people and things around you. Write 3 guesses, and give a reason when you can.","Pense nas pessoas e nas coisas à sua volta. Escreva 3 palpites e, se puder, dê um motivo."],prodDone:["Real task: make guesses about now","Tarefa real: dar palpites sobre agora"],prodUnit:["guesses","palpites"],
  prod:[
   ["Someone you know, right now (must be + -ing)","Alguém que você conhece, agora (must be + -ing)","My sister must be sleeping now. She works at night."],
   ["Something that isn't true, and how you know (can't be)","Algo que não é verdade, e como você sabe (can't be)","My brother can't be at the gym. His trainers are here!"],
   ["A noise or a light near you (might / may / could be)","Um barulho ou uma luz perto de você (might / may / could be)","The noise outside might be a cat."]],
  need:[
   ["\\bmust\\s+(?:\\w+\\s+)?be\\s+(?:\\w+\\s+)?\\w+ing\\b","Use must be and a verb with -ing: My sister must be sleeping now.","Use must be e um verbo com -ing: My sister must be sleeping now."],
   ["\\b(can't|cannot|can not|couldn't)\\s+(?:\\w+\\s+)?be\\b","Use can't be: My brother can't be at the gym.","Use can't be: My brother can't be at the gym."],
   ["\\b(might|may|could)\\s+(?:\\w+\\s+)?be\\b","Use might be, may be or could be: The noise outside might be a cat.","Use might be, may be ou could be: The noise outside might be a cat."]],
  checks:[
   ["\\bmustn'?t\\s+be\\b","For a negative guess, use can't be. Mustn't is for rules.","Para um palpite negativo, use can't be. Mustn't é para regras."],
   ["\\b(might|may|could|must|can't|will|won't)\\s+to\\s+\\w+|\\bmights\\b|\\bmusts\\b","Use the verb with no to and no -s: it might be, it must be.","Use o verbo sem to e sem -s: it might be, it must be."],
   ["\\b(must|might|may|could|can't)\\s+(?!bring|sing|ring)\\w+ing\\b","Don't forget be: She must be sleeping.","Não esqueça o be: She must be sleeping."]],
  prac:[
   ["Listen to that music! The neighbours ___ a party.",["must be having","must having","must to have"],"grammar","It's happening now, so use must be and -ing."],
   ["Your soup ___ cold already! I made it two minutes ago.",["can't be","must be","can't to be"],"grammar","Two minutes is very short, so you're almost sure it isn't cold."],
   ["I'm not sure whose coat this is. It ___ Carla's. She has one like it.",["might be","must be","can't be"],"grammar","You aren't sure, so it's only possible: it might be Carla's."],
   ["You've just worked for twelve hours. You ___ exhausted!",["must be","must","can't be"],"grammar","You have a good reason to be almost sure, so use must be."],
   ["The shop's number is busy. They ___ to another customer.",["could be talking","could talking","could to talk"],"grammar","It's possible, and it's happening now: they could be talking."],
   ["The sign at the zoo says visitors ___ feed the monkeys.",["mustn't","mustn't be","can't be"],"grammar","A sign gives a rule, so use mustn't and the verb. Can't be is for guesses."],
   ["They live in a ___ house by the river.",["beautiful old stone","stone old beautiful","old stone beautiful"],"grammar","Your opinion comes first, then the age, then the material."]],
  cans:[["I can say what I'm almost sure of: It must be a satellite.","Eu sei dizer do que tenho quase certeza: It must be a satellite."],["I can say what isn't possible: It can't be a star.","Eu sei dizer o que não é possível: It can't be a star."],["I can guess what people are doing now: They might be sleeping.","Eu sei dar palpites sobre o que as pessoas estão fazendo agora: They might be sleeping."]]});
 delete I.l2.nuX;
 I.l2.nuEx[D]=["It can't be a star. Stars don't move like that.","With no sound and no red light? No, it must be a satellite!","It's midnight on the station, so they might be sleeping."];
 G[D].uses=[
  {n:"Almost sure: yes or no",v:{two:[["✓ 95%","**must** be",1],["✗ 5%","**can’t** be",0]]},u:"You have a reason, so you’re almost sure.",e:"You’ve travelled all day. You [must be] hungry."},
  {n:"Maybe",v:{m:50,lab:"might · may · could be"},u:"It’s possible. You’re not sure.",e:"It [might be] a plane."},
  {n:"Happening now",v:{s:[["They","n"],["must be","k"],["sleeping","v"]]},u:"Add a verb with -ing after be.",e:"The astronauts [could be doing] experiments."}];
 Object.assign(G[D],{
  story:'You and Zoe <b class="gsr">see</b> a light in the night sky. It <b class="gsy">can\'t be</b> a star, because stars <b class="gsr">don\'t move</b> like that. It <b class="gsy">might be</b> a plane. But there <b class="gsr">is</b> no sound and no red light, so it <b class="gsy">must be</b> a satellite!',
  leg:leg("Pink = what you can see and know","Yellow = your guesses"),
  rule:"Use must be when you're almost sure, can't be when it isn't possible, and might be when you don't know.",
  tip:'When you are almost sure something is not true, use <b class="gsy">can\'t be</b>: It <b class="gsy">can\'t be</b> a star. Mustn\'t is for rules: You mustn\'t touch the telescope.',
  qs:[["Stars don't move like that. It ___ a star.",["can't be","must be","can't to be"]],["I can hear voices. Somebody ___ in the garden.",["must be","must","can't be"]],["Why is Zoe sure about the green light in the end?",["It turns yellow and then red.","It starts to move very fast.","Her app gives her the answer."]]]});
 G[D].form=['It <b class="gsy">must be</b> a satellite.',"almost sure: yes",'It <b class="gsy">can\'t be</b> a star.',"almost sure: no"];

 /* ---------- Lesson 3 · the science club talk: be likely to ---------- */
 GRSET(id,"Be likely to · comparing planets",{t:L,
  use:"Be likely to + verb means will probably. The opposite is be unlikely to, or not be likely to. It is a little more formal than will probably, and it is common in the news.",
  pt:"Be likely to = é provável que, deve. Be unlikely to = é improvável que, dificilmente. Em inglês a pessoa ou a coisa vem no começo, com o verbo be: The trip is likely to take seven months.",
  form:[["yes","A base on the Moon is likely to be cheaper."],["no","He isn't likely to come. He's unlikely to come."],["question","Is it likely to rain?"],["with there","There are likely to be a lot of questions."]],
  ex:["Tourists are likely to visit the Moon soon.","We're unlikely to see any stars tonight.","Are tickets likely to be expensive?"],
  bad:["The trip is likely take seven months.","The trip is likely to take seven months."]});
 GRMOVE(id,L,2);
 var k=GRIX(id,L);
 USES[id][k]=[["**Be likely to + verb** means **will probably**. It's common in the news.",["The mission **is likely to** start in 2030.","Prices **are likely to** go up."]],["**Be unlikely to** and **not be likely to** mean **probably won't**.",["It**'s unlikely to** rain today.","He **isn't likely to** come."]]];
 GX[id][k]={tips:["Likely is an adjective, so it needs the verb be: It is likely to rain.","After likely, use to and the verb: likely to rain, likely to be.","Unlikely means that something probably won't happen: He's unlikely to come."],
  tl:[["É provável que chova.","It's likely to rain."],["A viagem deve levar sete meses.","The trip is likely to take seven months."],["Ele dificilmente vem hoje.","He's unlikely to come today."]],
  note:"Portuguese starts with é provável que. English usually starts with the person or the thing: The trip is likely to take seven months."};
 HOOK[id][k]="BE + LIKELY + TO + verb = will probably.";
 KW[id][k]="likely,unlikely,is likely to,are likely to,unlikely to";
 HLT[id][k]=["provável|likely","deve levar|is likely to take","dificilmente|unlikely"];
 if(typeof GXWHY!=="undefined"&&GXWHY[id])GXWHY[id][k]={x:["Is likely that rain","The trip is likely take seven months"],pt:["[É provável que chova].","A viagem [deve levar] sete meses."],en:["It[’s likely to rain].","The trip [is likely to take] seven months."],tip:"Use be, likely, to and the verb."};
 /* UK × US: the spelling note was tied to the old title */
 if(typeof USUK!=="undefined"&&USUK[id])USUK[id].forEach(function(n){if(/comparing planets/.test(n.pt.source))n.pt=/^be likely to/i});
 Object.assign(I.l3,{
  sit:{t:"A science club presentation",en:"You and Theo are preparing a talk for the science club. The question is: where will the first space base be, on the Moon or on Mars?",pt:"Você e o Theo estão preparando uma apresentação para o clube de ciências. A pergunta é: onde vai ser a primeira base espacial, na Lua ou em Marte?",pic:"🌙🔴📊"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["That ___ be Paulo's sister. He only has brothers.",["can't","must","might"],"recall","He has no sisters, so you're almost sure it isn't true."],
   ["Your hands are like ice! You ___ cold.",["must be","must","can't be"],"recall","You have a good reason, so you're almost sure: you must be cold."],
   ["Dad isn't answering his phone. He might ___.",["be driving","driving","to drive"],"recall","For something happening now, use might be and -ing."],
   ["The keys ___ in my bag, but I'm not sure at all.",["could be","must be","can't be"],"recall","You aren't sure, so it's only possible: they could be there."]],
  conv:[
   ["them","So, for our talk: where **is** the first space base **likely to be**?","Então, para a nossa apresentação: onde é mais provável que fique a primeira base espacial?"],
   ["me","On the Moon, I think. It's much closer, so it**'s likely to be** cheaper.","Na Lua, eu acho. Ela fica muito mais perto, então deve ser mais barato."],
   ["them","But Mars is about twice as big as the Moon. There's a lot more space!","Mas Marte tem mais ou menos o dobro do tamanho da Lua. Tem muito mais espaço!"],
   ["me","And it's seven months away! People **are unlikely to choose** that first.","E fica a sete meses de viagem! É pouco provável que as pessoas escolham isso primeiro."],
   ["them","Good point. What about Venus?","Bem lembrado. E Vênus?"],
   ["me","Nobody **is likely to visit** Venus. It's over 450 degrees!","Dificilmente alguém vai visitar Vênus. Faz mais de 450 graus!"],
   ["them","Ouch! Mars is nowhere near as hot as that. You need a coat there.","Ai! Marte não chega nem perto disso. Lá você precisa de casaco."],
   ["me","A very good coat! OK, so our prediction is a Moon base before 2040?","Um casaco muito bom! Tá, então a nossa previsão é uma base na Lua antes de 2040?"],
   ["them","Hmm. It**'s likely to take** longer than that. Let's say 2050.","Hmm. Deve demorar mais do que isso. Vamos dizer 2050."],
   ["me","Fine. People **are likely to ask** a lot of questions after the talk.","Tá bom. As pessoas devem fazer muitas perguntas depois da apresentação."],
   ["them","I'll answer the easy ones, and you can answer the hard ones!","Eu respondo as fáceis, e você responde as difíceis!"],
   ["me","Ha ha, thanks a lot! And the old projector? **Is** it **likely to work** this time?","Haha, muito obrigado(a)! E o projetor velho? Será que vai funcionar desta vez?"],
   ["them","Well, it**'s unlikely to survive** the first slide. I'll bring paper copies!","Bom, é difícil ele sobreviver ao primeiro slide. Vou levar cópias em papel!"]],
  brk:[0,4,9],
  convQs:[
   ["What are you and Theo doing?",["Preparing to speak in front of a group.","Answering questions after a presentation.","Choosing a film for the science club."],"gist","You decide what to say in your talk for the science club."],
   ["Why do you choose the Moon?",["It's easier to get to than Mars.","It has more space than Mars.","It's much colder than Mars."],"inference","The Moon is much closer, and Mars is seven months away."],
   ["Theo thinks there will be a Moon base before 2040.",["False","True","The text doesn't say"],"tfng","Theo says it's likely to take longer, so you say 2050."],
   ["What does Theo think about the projector?",["It will probably stop very soon.","It will probably be fine this time.","It will be too heavy to carry."],"paraphrase","It's unlikely to survive the first slide, so he'll bring paper copies."]],
  ans:[-1,3,8,11],
  nuT:L,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: your city in 2050",prodTitle:["Write the last slide: your city in 2050","Escreva o último slide: a sua cidade em 2050"],prodIntro:["The next talk at the club is about your city. Write 3 sentences for the last slide.","A próxima apresentação no clube é sobre a sua cidade. Escreva 3 frases para o último slide."],prodDone:["Real task: write predictions for a talk","Tarefa real: escrever previsões para uma apresentação"],prodUnit:["sentences","frases"],
  prod:[
   ["What will probably happen (be likely to)","O que provavelmente vai acontecer (be likely to)","The summers are likely to be hotter."],
   ["What probably won't happen (be unlikely to)","O que provavelmente não vai acontecer (be unlikely to)","The old market is unlikely to close."],
   ["Compare the future with today (as… as or than)","Compare o futuro com hoje (as… as ou than)","The city will be twice as big as it is today."]],
  need:[
   ["\\blikely to \\w+","Use be likely to and a verb: The summers are likely to be hotter.","Use be likely to e um verbo: The summers are likely to be hotter."],
   ["\\bunlikely to \\w+|\\b(?:not|isn't|aren't|'m not)\\s+(?:\\w+\\s+)?likely to \\w+|\\b(?:nobody|nothing|no one)\\b.*\\blikely to \\w+","Use be unlikely to and a verb: The old market is unlikely to close.","Use be unlikely to e um verbo: The old market is unlikely to close."],
   ["\\bas\\s+(?:\\w+\\s+){1,3}as\\b|\\bthan\\b","Use as… as, or a comparative and than: The city will be twice as big as it is today.","Use as… as, ou um comparativo e than: The city will be twice as big as it is today."]],
  checks:[
   ["\\blikely\\s+(?:be|will|go|have|take|get|become|change|grow|close|open)\\b|\\b(?:is|are)\\s+(?:un)?likely\\s+\\w+ing\\b","After likely, use to and the verb: It's likely to be cold.","Depois de likely, use to e o verbo: It's likely to be cold."],
   ["\\b(?:don't|doesn't|will)\\s+(?:un)?likely\\s+to\\b","Likely needs the verb be: It isn't likely to change.","Likely precisa do verbo be: It isn't likely to change."],
   ["\\bmore\\s+(small|big|hot|cold|close|near|easy|cheap|fast|large|clean|safe|old)(er)?\\b","Use -er with short adjectives: bigger, hotter, safer.","Com adjetivos curtos, use -er: bigger, hotter, safer."],
   ["\\bas\\s+\\w+\\s+than\\b|\\bas\\s+\\w+er\\s+as\\b","Use as two times, with the normal adjective: as big as.","Use as duas vezes, com o adjetivo normal: as big as."]],
  prac:[
   ["Take a jacket. It ___ cold on the boat.",["is likely to be","is likely be","likely to be"],"grammar","Use be, likely, to and the verb: it is likely to be cold."],
   ["The band is very new, so they ___ become famous this year.",["aren't likely to","don't likely to","aren't likely"],"grammar","The negative uses be: they aren't likely to."],
   ["“We're unlikely to be late.” This means…",["we'll probably arrive on time.","we'll probably arrive late.","we'll certainly arrive on time."],"grammar","Unlikely means probably not, but it isn't 100% sure."],
   ["There ___ long queues at the airport on Friday.",["are likely to be","are likely to have","is likely be"],"grammar","With there, use be: there are likely to be long queues."],
   ["___ the new manager likely to change our timetable?",["Is","Does","Will"],"grammar","Likely goes with the verb be: Is she likely to…?"],
   ["My new room is twice ___ my old one.",["as big as","bigger as","as bigger as"],"grammar","Use twice and as… as, with the normal adjective: twice as big as."],
   ["You ___ be Theo's brother. You look just like him!",["must","can't","must to"],"grammar","You have a good reason, so you're almost sure: you must be."]],
  cans:[["I can say what will probably happen: It's likely to take longer.","Eu sei dizer o que provavelmente vai acontecer: It's likely to take longer."],["I can say what probably won't happen: He's unlikely to come.","Eu sei dizer o que provavelmente não vai acontecer: He's unlikely to come."],["I can ask about the future: Is it likely to work?","Eu sei perguntar sobre o futuro: Is it likely to work?"]]});
 I.l3.nuEx[L]=["It's much closer, so it's likely to be cheaper.","People are unlikely to choose that first.","And the old projector? Is it likely to work this time?"];
 G[L]={
  story:'You and Theo <b class="gsr">are preparing</b> a talk. The Moon <b class="gsr">is</b> closer than Mars, so a base there <b class="gsy">is likely to be</b> cheaper. Venus <b class="gsr">is</b> too hot, so people <b class="gsy">are unlikely to visit</b> it. And <b class="gsy">is</b> the old projector <b class="gsy">likely to work</b>?',
  leg:leg("Pink = the other verbs in the story","Yellow = what will probably happen, or probably won’t"),
  vis:vis("likely to means will probably. unlikely to means probably won't.",[["≈ 80%","is likely to","= will probably"],["≈ 20%","is unlikely to","= probably won’t"]]),
  rule:"Use be + likely to + verb for something that will probably happen. The opposite is be + unlikely to.",
  uses:[{n:"Probably yes",v:{m:80,lab:"is likely to = will probably"},u:"It’s a little formal and common in the news.",e:"Tourists [are likely to visit] the Moon soon."},
   {n:"Probably not",v:{m:20,lab:"is unlikely to = probably won’t"},u:"Use unlikely to, or not likely to.",e:"The projector [is unlikely to work]."},
   {n:"Questions",v:{s:[["Is","v"],["it","n"],["likely to","k"],["work?","v"]]},u:"Put am, is or are first. Don’t use do or does.",e:"[Is] it [likely to rain] tonight?"}],
  form:['It<b class="gsy">’s likely to</b> rain.',"it will probably rain",'It<b class="gsy">’s unlikely to</b> rain.',"it probably won’t rain"],
  ex:['The trip <b class="gsy">is likely to take</b> seven months.','There <b class="gsy">are likely to be</b> a lot of questions.'],
  pt:"É provável que chova = It’s likely to rain · Ele dificilmente vem = He’s unlikely to come",
  bad:["The trip is likely take seven months.",'The trip <b class="gsy">is likely to take</b> seven months.'],
  tip:'Portuguese says “é provável que a viagem demore”. English starts with the trip: The trip <b class="gsy">is likely to take</b> a long time.',
  qs:[["A Moon base is likely ___ cheaper.",["to be","be","being"]],["It's raining, so the children ___ play outside.",["are unlikely to","don't likely to","unlikely to"]],["What's the problem with Venus?",["It's too hot for people.","It's too small for a base.","It's too far from the Sun."]]]};

 /* ---------- Lesson 4 · I'd rather… than (new point in the guide, with its deck) ---------- */
 GRADD(id,GR[id].pts.length,{t:R,
  use:"Use would rather + verb to say which choice you want. Add than to compare it with the other choice. I'd rather not is a polite way to say no.",
  pt:"I'd rather = prefiro, preferia. O 'd é would, e o verbo vem sem to: I'd rather stay. Para comparar, use than: I'd rather walk than drive. Para recusar com educação: I'd rather not.",
  form:[["your choice","I'd rather stay at home tonight."],["two choices","I'd rather walk than take the bus."],["no","I'd rather not talk about it."],["question","Would you rather sit inside or outside?"]],
  ex:["She'd rather work alone.","We'd rather cook than eat out.","What would you rather do?"],
  bad:["I'd rather to stay at home.","I'd rather stay at home."]},
  [[["**Would rather + verb** says which choice you want. There's **no to**.",["I**'d rather stay** at home tonight.","She**'d rather work** alone."]],["Use **than** to compare two choices.",["I**'d rather walk than take** the bus."]],["**I'd rather not** is a **polite no**.",["“Do you want to sing?” “I**'d rather not**.”"]]],
   {tips:["'d is short for would: I'd rather = I would rather.","Use the verb with no to on both sides of than: I'd rather walk than drive.","Prefer needs to, but rather doesn't: I'd prefer to walk. I'd rather walk."],
    tl:[["Prefiro ficar em casa.","I'd rather stay at home."],["Prefiro andar a pegar o ônibus.","I'd rather walk than take the bus."],["Prefiro não falar sobre isso.","I'd rather not talk about it."],["Você prefere sentar aqui ou lá fora?","Would you rather sit here or outside?"]],
    note:"Portuguese uses the verb preferir. In English, would rather works like will or can: the next verb has no to, and it's the same for all people."},
   "I'D RATHER + verb + THAN + verb. No to!","rather,would rather,'d rather,rather not,than",["Prefiro ficar|'d rather stay","Prefiro andar|'d rather walk","Prefiro não|'d rather not","Você prefere|Would you rather"],null]);
 if(typeof GXWHY!=="undefined"&&GXWHY[id])GXWHY[id][GRIX(id,R)]={x:["I'd rather to stay","I rather stay","I'd rather don't go"],pt:["[Prefiro ficar] em casa.","[Prefiro não ir]."],en:["I[’d rather stay] at home.","I[’d rather not go]."],tip:"Use 'd (would), rather and the verb with no to."};
 G[R]={
  story:'Zoe <b class="gsr">asks</b>: “<b class="gsy">Would</b> you <b class="gsy">rather live</b> on the Moon or under the sea?” You<b class="gsy">’d rather look</b> at the stars <b class="gsy">than talk</b> to fish. Then she <b class="gsr">has</b> a real question. There <b class="gsr">are</b> cups and chairs, and you<b class="gsy">’d rather do</b> the chairs!',
  leg:leg("Pink = the other verbs in the story","Yellow = the choice you want"),
  vis:vis("I'd rather walk means I want to walk more. than take the bus is the other choice.",[["👍","I’d rather walk","the choice you want"],["👎","than take the bus","the other choice"]]),
  rule:"Use would rather + verb with no to for the choice you want. Use than for the other choice.",
  uses:[{n:"Your choice",v:{s:[["I","n"],["’d rather","k"],["stay","v"]],note:"’d = would"},u:"Say which choice you want. The verb has no to.",e:"I[’d rather stay] at home tonight."},
   {n:"Compare two choices",v:{sc:[["walk",3,1],["bus",1,0]]},u:"Add than and the other verb, also with no to.",e:"I[’d rather walk] **than** [take] the bus."},
   {n:"A polite no",v:{two:[["✓","I’d rather **not**",1],["✗","I’d rather don’t",0]]},u:"Put not after rather. Don’t use don’t.",e:"I[’d rather not talk] about it."}],
  form:['I<b class="gsy">’d rather</b> eat here.',"your choice",'<b class="gsy">Would</b> you <b class="gsy">rather</b> eat here?',"the question"],
  ex:['She<b class="gsy">’d rather work</b> alone.','<b class="gsy">Would</b> you <b class="gsy">rather sit</b> inside or outside?'],
  pt:"Prefiro ficar = I’d rather stay · Prefiro não = I’d rather not",
  bad:["I'd rather to stay at home.",'I<b class="gsy">’d rather stay</b> at home.'],
  tip:'Prefer needs to, but rather doesn’t: I’d prefer to walk. I<b class="gsy">’d rather walk</b>.',
  qs:[["I'm tired. I'd rather ___ a taxi.",["take","to take","taking"]],["We'd rather have a small garden ___ no garden.",["than","that","to"]],["Which job do you choose at the end?",["Putting away the chairs.","Washing all the cups.","Cooking for the club."]]]};

 /* ---------- checks of the guide, lesson game, texts about the module ---------- */
 GR[id].qc=[["We ___ find water, but we're not sure.",["might","will","are going"],"You aren't sure, so it's only possible: we might find."],["It might ___ very cold tonight.",["be","to be","being"],"After might, use the verb with no to."],["He's been running for an hour. He ___ be exhausted.",["must","can't","mustn't"],"You have a good reason, so you're almost sure: he must be."],["That ___ be Maria. She's on holiday in Spain.",["can't","mustn't","must"],"She's in Spain, so you're almost sure it isn't her. Mustn't is for rules."],["Prices are likely ___ go up.",["to","—","for"],"After likely, use to and the verb: likely to go up."],["The boss is ill, so she's ___ to come today.",["unlikely","likely","impossible"],"She probably won't come, so she's unlikely to come."],["I'd rather ___ my own lunch to work.",["bring","to bring","bringing"],"After I'd rather, use the verb with no to."],["They'd rather rent a flat ___ buy one.",["than","that","to"],"Compare two choices with than."]];
 LESSON_GAME[id][3]="race";
 CAN[id]="make predictions with will, might, may and could, and talk about space travel";
 if(typeof STAGS!=="undefined"&&STAGS[id])STAGS[id]="espaço planetas universo astronauta previsões futuro will might may could talvez provável likely unlikely dedução palpite must be can't be preferir prefiro preferia would rather i'd rather than";
 /* "I'm not sure. He must be in the library" is possible */
 [1,2,3,4].forEach(function(n){var S=LSNX[n]&&LSNX[n][id];if(S&&S.q)S.q=S.q.map(tom)});Object.keys(BK[id]||{}).forEach(function(k){BK[id][k]=BK[id][k].map(tom)});
 function tom(x){return typeof x==="string"&&x.indexOf("I'm not sure where Tom is. He ___ be in the library.|might|")===0?"I'm not sure where Tom is. He ___ be in the library.|might|can|must to":x}
 /* bug zapper: sentences whose "wrong" version some people do say (must not as a guess, can be) leave the games */
 var OUT=/^(That mustn't be Mars\. It's blue|It mustn't be a star\. Stars don't move|It can be a plane, I'm not sure)\./;
 [1,2,3,4].forEach(function(n){var S=LSNX[n]&&LSNX[n][id];if(S&&S.z)S.z=S.z.filter(function(x){return !OUT.test(x)})});
 if(ZAPX[id])ZAPX[id]=ZAPX[id].filter(function(x){return !OUT.test(x)});
})();
