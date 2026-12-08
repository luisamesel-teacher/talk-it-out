/* b1-6 Small talk: L1 question tags · L2 verb + preposition · L3 phrasal verbs · L4 (new) prepositional phrases · L5 (new) tricky tags */
(function(){
 var ID="b1-6",I=INPUT2[ID],m=mod(ID),G=GSL[ID],T1="Question tags",VP="Verb + preposition: depend on, wait for, listen to",PV="Phrasal verbs: turn it off, look after",PP="Prepositional phrases: at first, on time, by mistake…",T2="Tricky tags: I'm…, Let's…, there is, nobody",
  Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(b){return '<div class="gsleg"><span><i class="gsdot"></i>Pink = the verbs in the story</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  vis=function(al,L){return '<div class="gsvis" role="img" aria-label="'+al+'">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><span>'+x[1]+'</span><b class="gsy">'+x[2]+'</b>'}).join("")+'</div>'};
 m.g="Question tags · phrasal verbs · fixed prepositions";
 CAN[ID]="start a chat, keep it going and check information with question tags";
 if(typeof PTX_CAN!=="undefined"&&PTX_CAN[ID])PTX_CAN[ID]="Eu consigo puxar conversa, manter o papo e confirmar informações com question tags.";

 /* ---------- the guide: 5 points in the order of the lessons ---------- */
 GRMOVE(ID,PP,3);
 GRSET(ID,T1,{
  use:"Add a short question at the end of a sentence to check information or to start a chat. The tag repeats the auxiliary. A positive sentence takes a negative tag, and a negative sentence takes a positive tag.",
  pt:"Em português, dizemos né? ou não é? para tudo. Em inglês, a tag repete o auxiliar da frase e troca o sujeito por um pronome. Frase afirmativa pede tag negativa. Frase negativa pede tag positiva.",
  form:[["be","You're Brazilian, aren't you?"],["can, will, have","You've got a ticket, haven't you?"],["no auxiliary","She works here, doesn't she?"],["past","The bus left early, didn't it?"],["negative","They can't hear us, can they?"]],
  ex:["It's cold today, isn't it?","Your sister lives near here, doesn't she?"],
  bad:["She likes coffee, isn't she?","She likes coffee, doesn't she?"]});
 GX[ID][0].tl=GX[ID][0].tl.slice(0,3);HLT[ID][0]=HLT[ID][0].slice(0,3);
 GX[ID][0].note="Portuguese uses né for every sentence. English changes the tag each time. It copies the auxiliary, and the subject becomes a pronoun.";
 KW[ID][0]="isn't it,aren't you,doesn't she,doesn't it,haven't you,didn't it,can they,are you,will it";
 GRSET(ID,VP,{
  use:"Many verbs need a fixed preposition before the object, and it is often not the Portuguese one. After the preposition, a verb takes -ing. Some verbs, like discuss and call, take no preposition.",
  pt:"Muitos verbos pedem uma preposição fixa, quase sempre diferente da nossa: depender de = depend on, esperar alguém = wait for someone. Depois da preposição, o verbo vem com -ing. Já discuss, enter, call e marry não levam preposição nenhuma.",
  form:[["on","It depends on the price."],["for","I'm waiting for a reply."],["to","Listen to this song!"],["about","What are you thinking about?"],["preposition + -ing","Thank you for helping me."],["no preposition","We discussed the plan."]],
  ex:["You can rely on my sister.","She apologised for being late."],
  bad:["It depends of the price.","It depends on the price."],
  warn:["The person comes after **to**, and the reason comes after **for**: I apologised **to** my boss **for** the mistake."]});
 var iv=GRIX(ID,VP),ip=GRIX(ID,PV),ix=GRIX(ID,PP);
 GX[ID][iv]={tips:["Write down the verb with its preposition: wait for, not only wait.","In questions, the preposition goes at the end: What are you looking for?","A verb after a preposition takes -ing: Thank you for coming."],tl:[["Depende do preço.","It depends on the price."],["Estou esperando a minha irmã.","I'm waiting for my sister."],["Obrigado por me ajudar.","Thank you for helping me."]],note:"Esperar, ouvir and procurar have no preposition in Portuguese, but wait for, listen to and look for need one. Discutir sobre has one, but discuss doesn't."};
 HLT[ID][iv]=["Depende do|depends on","esperando|waiting for","por me ajudar|for helping me"];
 KW[ID][iv]="depends on,depend on,rely on,waiting for,wait for,apologised for,listen to,listens to,think about,thinking about,for helping,discussed";
 GRSET(ID,PV,{
  use:"A phrasal verb is a verb and a small word, like up, off or away, with a meaning of its own. With many of them, the object can go in the middle or at the end. But it, them, him and her always go in the middle.",
  pt:"Phrasal verb é um verbo com uma palavrinha (up, off, away…) e um sentido próprio. Em muitos deles, o objeto pode ficar no meio ou no fim. Já it, them, him e her ficam sempre no meio: turn it off, nunca turn off it. Alguns, como look after e get on, nunca se separam.",
  form:[["at the end","Turn off the light."],["in the middle","Turn the light off."],["pronoun","Turn it off."],["never separates","I look after the kids. I look after them."],["no object","The car broke down."]],
  ex:["It's cold. Put your coat on!","I'll pick you up at eight.","Can you look after my cat this weekend?"]});
 GX[ID][ip]={tips:["Learn the whole verb in a sentence: The car broke down.","With it or them, put the pronoun in the middle: Write it down.","Look after, get on and run into never separate: Look after it."],tl:[["Desliga isso, por favor.","Turn it off, please."],["Joga isso fora.","Throw it away."],["Você pode cuidar dele?","Can you look after him?"]],note:"Portuguese often has one verb, like desligar or devolver. English uses a short verb and a small word: turn off, give back."};
 HLT[ID][ip]=["Desliga isso|Turn it off","Joga isso fora|Throw it away","cuidar dele|look after him"];
 GRSET(ID,PP,{
  use:"Some phrases always use the same preposition. Learn each one as one block, and don't translate the preposition.",
  pt:"São expressões fixas, e a preposição não segue a lógica do português: de propósito = on purpose, a pé = on foot, com pressa = in a hurry. Aprenda cada uma em bloco.",
  form:[["at","At first, I was nervous."],["by","I opened your letter by mistake."],["in","I left home in a hurry."],["on","She did it on purpose."],["on time","The train left on time, at 8:00."],["in time","I got there in time to have a coffee."]],
  ex:["I met her by chance.","In the end, we went on foot."],
  bad:["I did it in purpose.","I did it on purpose."],
  warn:["We **make a mistake**, but we do something **by mistake**: I made a mistake. I called you by mistake."]});
 USES[ID][ix]=[["Some phrases **always** use the same preposition. Learn each one as a **block**.",["I did it **by mistake**.","She came **on foot**."]],["**On time** means at the planned time. **In time** means early enough.",["The bus left **on time**.","I got there **in time** for the film."]]];
 GXWHY[ID][ix]={x:["I did it without want","I'm with hurry"],pt:["Fiz [sem querer].","Fiz [de propósito].","Estou [com pressa]."],en:["I did it [by accident].","I did it [on purpose].","I'm [in a hurry]."],tip:"Learn these as fixed blocks, not word by word."};
 GXWHY[ID][iv]={x:["It depends of the price","I'm waiting my sister"],pt:["Depende [do] preço.","Estou [esperando] a minha irmã."],en:["It depends [on] the price.","I'm [waiting for] my sister."],tip:"Learn the verb and the preposition together."};
 GXWHY[ID][ip]={x:["Turn off it","Throw away it"],pt:["Desliga [isso].","Joga [isso] fora."],en:["Turn [it] off.","Throw [it] away."],tip:"It and them go in the middle."};
 GRADD(ID,4,{t:T2,
  use:"Most tags repeat the auxiliary and the subject. These are the special ones. Learn them as blocks.",
  pt:"Quase todas as tags seguem a regra. Estas são as especiais. I'm pede aren't I. Let's pede shall we. Ordem ou pedido pede will you. There continua na tag. Never, nobody e nothing já são negativos, então a tag é positiva. Nobody e everybody viram they. Everything e that viram it.",
  form:[["I'm","I'm late, aren't I?"],["Let's","Let's get a coffee, shall we?"],["orders","Close the door, will you?"],["there","There's a bus at six, isn't there?"],["never","He never calls, does he?"],["nobody","Nobody called, did they?"],["everybody","Everybody loves her, don't they?"],["that, everything","Everything's ready, isn't it?"]],
  ex:["I'm in the right place, aren't I?","Let's take the stairs, shall we?","Nobody uses this printer, do they?"],
  bad:["Nobody called, didn't he?","Nobody called, did they?"],
  warn:["**I'm not** follows the normal rule: I'm not late, **am I**?"]},
  [[["After **I'm**, **Let's** and an order, the tag is special.",["I'm early, **aren't I**?","Let's go, **shall we**?"]],["**There** stays in the tag. **That** and **everything** become **it**.",["There's a pool, **isn't there**?","That was fun, **wasn't it**?"]],["**Never** and **nobody** are negative, so the tag is positive.",["He never calls, **does he**?","Nobody came, **did they**?"]]],
   {tips:["In Ireland and Scotland, you may hear amn't I. Everywhere else, say aren't I.","Look for never, nobody or nothing. They already make the sentence negative.","Nobody, everybody and someone take a singular verb, but the tag uses they: Everybody knows, don't they?"],tl:[["Estou atrasado, né?","I'm late, aren't I?"],["Vamos embora, vamos?","Let's go, shall we?"],["Ninguém ligou, né?","Nobody called, did they?"]],note:"Portuguese still uses né here. In English, look at the first words of the sentence: I'm, Let's, there or nobody."},
   "I'm → aren't I? Let's → shall we? Nobody → did they?","aren't I,shall we,will you,isn't there,does he,did they,do they,don't they",["né?|aren't I?","vamos?|shall we?","né?|did they?"],null]);
 GXWHY[ID][4]={x:["I'm late, am not I?","Nobody called, didn't they?"],pt:["Estou atrasado, [né]?","Ninguém ligou, [né]?"],en:["I'm late, [aren't I]?","Nobody called, [did they]?"],tip:"Nobody is already negative, so the tag is positive."};
 HOOK[ID]=["Positive sentence, negative tag. Negative sentence, positive tag.","Learn verb and preposition together: depend ON, wait FOR, listen TO.","The pronoun goes in the MIDDLE: turn it off, pick them up.","Learn them as blocks: ON time, BY mistake, AT first, IN the end.","I'm → aren't I? Let's → shall we? Nobody → did they?"];
 GR[ID].qc=[
  ["You're coming, ___",["aren't you?","don't you?","haven't you?"],"You're is you are, so the tag uses are."],
  ["Your cousins don't eat fish, ___",["do they?","don't they?","are they?"],"The sentence is negative, so the tag is positive."],
  ["It depends ___ the weather.",["on","of","from"],"Depend takes on."],
  ["The TV is too loud. Please turn ___.",["it down","down it","it"],"It goes in the middle: turn it down."],
  ["___ first, I was nervous.",["At","In","On"],"At first means at the beginning."],
  ["Nobody saw it, ___",["did they?","didn't they?","did he?"],"Nobody is negative and becomes they."]];
 if(CUV[ID])CUV[ID]=CUV[ID].filter(function(u){return u.n!=="Special ones"});

 /* ---------- slides ---------- */
 Object.assign(G[T1],{
  story:'At a bus stop in Dublin, Maeve '+R("smiles")+' at the rain: “Lovely weather, '+Y("isn't it")+'?” You '+R("laugh")+': “It rains a lot here, '+Y("doesn't it")+'?” “All the time! You\'re not from Dublin, '+Y("are you")+'?”',
  rule:"Positive sentence, negative tag. Negative sentence, positive tag. Repeat the auxiliary.",
  uses:[
   {n:"Same auxiliary",v:{s:[["You’re taking the 46,","n"],["aren’t you?","k"]]},u:"Repeat be, have, can or will. The subject becomes a pronoun.",e:"The 46 [won’t] be late, **will it**?"},
   {n:"No auxiliary",v:{s:[["It suits me,","n"],["doesn’t it?","k"]]},u:"Use do or does. In the past, use did.",e:"You [bought] that umbrella here, **didn’t you**?"},
   {alt:1,n:"Your voice",v:{two:[["↘ down","I’m sure. Let’s chat.",0],["↗ up","I’m not sure. Tell me.",1]]},u:"Go down for small talk. Go up for a real question.",e:"Lovely weather, **isn’t it**? ↘"}],
  qs:[["It rained all week, ___?",["didn't it","wasn't it","hasn't it"]],["You haven't seen the 46, ___?",["have you","haven't you","did you"]],["Why does Maeve say the weather is lovely?",["She's joking about the rain.","She loves the rain.","She can see the sun."]]]});
 Object.assign(G[VP],{
  story:'It\'s your first day, and you '+R("are")+' at the coffee machine. Ollie '+R("says")+': “Don\'t '+Y("rely on")+' it. It never '+Y("listens to")+' anyone!” He '+R("was")+' late today because he '+Y("waited for")+' the bus for half an hour.',
  vis:vis("depend on, wait for, listen to",[["🚌","depend","on"],["⏳","wait","for"],["👂","listen","to"]]),
  rule:"Many verbs need a fixed preposition, and it is often not the Portuguese one.",
  uses:[
   {n:"Learn them together",v:{two:[["🇧🇷","depender **de**",0],["🇬🇧","depend **on**",1]]},u:"Don’t translate the preposition. Learn the verb with it.",e:"It [depends] **on** the bus."},
   {n:"Preposition + -ing",v:{s:[["Thank you","n"],["for","k"],["helping","v"],["me.","n"]]},u:"After a preposition, the verb takes -ing.",e:"Thank you **for** [making] me feel at home."},
   {alt:1,n:"No preposition",v:{s:[["discuss","v"],["the app","n"]],note:"✗ discuss about the app"},u:"Discuss, enter, call and marry go straight to the object.",e:"We[’re discussing] the new app at three."}],
  ex:["I'm "+Y("waiting for")+" a reply.","She "+Y("apologised for")+" being late."],
  tip:'In Portuguese, we wait, listen and look with no preposition. In English, say '+Y("wait for")+' the bus, '+Y("listen to")+' music and '+Y("look for")+' a job.',
  qs:[["I can't say yes now. It depends ___ my boss.",["on","of","from"]],["Thank you for ___ to our party.",["coming","come","to come"]],["Why was Ollie late today?",["His bus was late.","He slept late.","The machine was slow."]]]});
 Object.assign(G[PV],{
  story:'Mrs Kelly is going to '+Y("look after")+' your cat, Pepper. You '+R("explain")+' everything: “The heating '+Y("comes on")+' at six. If it\'s too warm, just '+Y("turn it down")+'.” She '+R("asks")+': “Could you '+Y("write it down")+' for me?”',
  rule:"Verb + up, off, down… has a new meaning. It and them go in the middle.",
  uses:[
   {n:"Two places",v:{two:[["at the end","turn down **the heating**",0],["in the middle","turn **the heating** down",0]]},u:"With many phrasal verbs, the noun can go in both places.",e:"I can [drop] **the keys** [off] tonight."},
   {n:"It, them, him, her",v:{s:[["turn","v"],["it","k"],["down","v"]],note:"✗ turn down it"},u:"A pronoun always goes in the middle.",e:"The old food? [Throw] **it** [away]."},
   {alt:1,n:"Never separate",v:{s:[["look after","v"],["her","k"]],note:"✗ look her after"},u:"Some never separate: look after, get on, run into.",e:"Pepper is sweet. I love [looking after] **her**."}],
  qs:[["The music is too loud. Please ___.",["turn it down","turn down it","turn it under"]],["Who ___ your dog when you travel?",["looks after","looks behind","cares"]],["Why will you write things down for Mrs Kelly?",["To help her remember.","To thank her.","To teach her English."]]]});
 Object.assign(G[PP],{
  story:'You '+R("got")+' dressed '+Y("in a hurry")+', but the bus '+R("left")+' '+Y("on time")+'. You '+R("went")+' '+Y("on foot")+' and '+R("got")+' to the meeting just '+Y("in time")+'. You '+R("had")+' two different shoes on. “I '+R("did")+' it '+Y("on purpose")+'!”',
  vis:'<div class="gsvis" role="img" aria-label="At first, at last. By mistake, by chance. In a hurry, in the end. On foot, on purpose.">'+[["⏳","at","at first, at last, at least"],["😬","by","by mistake, by chance"],["🏃","in","in a hurry, in the end"],["👣","on","on foot, on purpose"]].map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><b class="gsy">'+x[1]+'</b><span>'+x[2]+'</span>'}).join("")+'</div>',
  rule:"The preposition in these phrases never changes. Learn each phrase as one block.",
  uses:[
   {n:"On time or in time?",v:{t:{now:0,sp:[[40,140,"in time","y"]],d:[[160,"9:00 = on time","o",72]]}},u:"On time = at the planned time. In time = early enough.",e:"I [got] to the meeting just **in time**."},
   {n:"Planned or not?",v:{two:[["😬 not planned","**by** mistake",0],["😈 planned","**on** purpose",1]]},u:"By mistake means it was an accident. On purpose means you planned it.",e:"I [sent] my boss a message **by mistake**."},
   {alt:1,n:"In a story",v:{s:[["At first","k"],["In the end","k"]],ar:1},u:"At first opens the story. In the end gives the result.",e:"**In the end**, my boss [answered]."}],
  ex:["I met her "+Y("by chance")+".","The bus is usually "+Y("on time")+"."],
  tip:'We '+R("make")+' a mistake, but we do something '+Y("by mistake")+'. I '+R("made")+' a mistake. I '+R("called")+' you '+Y("by mistake")+'.',
  qs:[["I'm sorry! I ate your sandwich ___ mistake.",["by","in","for"]],["We ran and got to the cinema just ___ time for the film.",["in","at","by"]],["How did you get to the meeting?",["You walked there.","You took the bus.","You drove there."]]]});
 G[T2]={
  story:'Frank '+R("is")+' alone in his garden. “Nobody told you about the new time, '+Y("did they")+'?” You '+R("look")+' at your watch. “I\'m two hours early, '+Y("aren't I")+'? Let\'s light the barbecue, '+Y("shall we")+'?”',
  leg:leg("Yellow = the special tags"),
  vis:vis("I'm early, aren't I? Let's go, shall we? Close the gate, will you? There's a dog, isn't there?",[["I'm","I'm early,","aren't I?"],["Let's","Let's go,","shall we?"],["order","Close the gate,","will you?"],["there","There's a dog,","isn't there?"]]),
  rule:"Most tags follow the rule. Learn these special ones as blocks.",
  uses:[
   {n:"I’m, Let’s and orders",v:{s:[["I’m early,","n"],["aren’t I?","k"]]},u:"Say aren’t I after I’m, shall we after Let’s, will you after orders.",e:"[Close] the gate, **will you**?"},
   {n:"There, that, everything",v:{two:[["there","isn’t **there**?",1],["that, everything","isn’t **it**?",1]]},u:"There stays in the tag. That and everything become it.",e:"There[’s] a barbecue today, **isn’t there**?"},
   {alt:1,n:"Never and nobody",v:{s:[["Nobody came,","n"],["did they?","k"]]},u:"They’re negative, so the tag is positive. Nobody becomes they.",e:"It never [rains] in July, **does it**?"}],
  form:["I"+Y("'m")+" late, "+Y("aren't I")+"?","I'm → aren't I?","Let's go, "+Y("shall we")+"?","Let's → shall we?"],
  ex:["Everybody "+R("knows")+" Frank, "+Y("don't they")+"?","That "+R("was")+" fun, "+Y("wasn't it")+"?"],
  pt:"Estou atrasado, né? = I'm late, aren't I? · Vamos, né? = Let's go, shall we? · Ninguém ligou, né? = Nobody called, did they?",
  bad:["Nobody called, didn't he?","Nobody called, "+Y("did they")+"?"],
  tip:'Nobody is already negative, so the tag is positive. We don\'t know if it\'s he or she, so we say '+Y("they")+': Nobody called, '+Y("did they")+'?',
  qs:[["I'm next, ___?",["aren't I","am not I","don't I"]],["There's a bank near here, ___?",["isn't there","isn't it","hasn't it"]],["What's your mistake in the story?",["You came at the wrong time.","You came on the wrong day.","You came to the wrong garden."]]]};

 /* ---------- Lesson 1 · the bus stop: only question tags ---------- */
 I.grN=1;
 I.conv=[
  ["them","Lovely weather, **isn't it**?","Que tempo lindo, né?"],
  ["me","Ha ha! Lovely for ducks. It rains a lot here, **doesn't it**?","Haha! Lindo para os patos. Chove muito aqui, né?"],
  ["them","All the time! You're not from Dublin, **are you**?","O tempo todo! Você não é de Dublin, é?"],
  ["me","No, I'm from Brazil. I arrived on Monday, and I haven't seen the sun yet.","Não, sou do Brasil. Cheguei na segunda e ainda não vi o sol."],
  ["them","Then you bought that umbrella here, **didn't you**? I love the little ducks on it!","Então você comprou esse guarda-chuva aqui, não foi? Adorei os patinhos nele!"],
  ["me","Yes. I opened it outside the shop and saw that it was for children. It suits me, **doesn't it**?","Foi. Abri fora da loja e vi que era de criança. Combina comigo, né?"],
  ["them","Perfectly! You're taking the 46, **aren't you**?","Perfeitamente! Você vai pegar o 46, né?"],
  ["me","Yes. It won't be late, **will it**? I'm meeting a friend at eleven.","Vou. Ele não vai atrasar, vai? Vou encontrar uma pessoa às onze."],
  ["them","In this rain? Of course it will! Check the bus app.","Com essa chuva? Claro que vai! Olha no aplicativo do ônibus."],
  ["me","Oh no! My phone's dying, and my cable is at the hotel.","Ah, não! Meu celular está descarregando, e o meu cabo está no hotel."],
  ["them","Here, take this one. You can charge your phone on the bus.","Toma, pega este. Você pode carregar o celular no ônibus."],
  ["me","That's so kind! But you need it, **don't you**?","Que gentileza! Mas você precisa dele, não precisa?"],
  ["them","No, keep it. People leave them on my bus every week. I drive the 46!","Não, pode ficar. As pessoas esquecem cabos no meu ônibus toda semana. Eu dirijo o 46!"],
  ["me","You're the driver? Then it can't leave without you, **can it**?","Você é a motorista? Então ele não pode sair sem você, né?"]];
 I.brk=[0,4,9];
 I.convQs=[
  ["What is happening in this conversation?",["Two strangers are chatting at a bus stop.","Two friends are planning a day out in Dublin.","A driver is explaining how to use the bus app."],"gist","You and Maeve meet at the bus stop and start talking about the weather. ⟦Vocês se conhecem no ponto e puxam papo sobre o tempo.⟧"],
  ["When Maeve says “Lovely weather, isn't it?”, she…",["is being funny about the rain.","really enjoys cold, wet days.","wants to know the forecast."],"inference","It's raining, so she says the opposite to make a joke. ⟦Está chovendo. Ela diz o contrário, de brincadeira.⟧"],
  ["You wanted to buy a children's umbrella.",["False","True","The text doesn't say"],"tfng","You only saw that it was for children after you left the shop. ⟦Você só percebeu fora da loja.⟧"],
  ["Why is Maeve at the bus stop?",["She's going to work.","She's going to the hotel.","She's meeting a friend."],"inference","She drives the 46, so she's waiting for her bus. ⟦Ela dirige o 46 e está esperando o ônibus dela.⟧"]];
 I.ans=[-1,1,5,12];
 I.text.body="Want to chat with people in Ireland? Start with the weather. It's almost the national sport! Say “Cold today, **isn't it**?” or “It didn't stop raining all night, **did it**?” and nearly everyone will answer. Don't take jokes too seriously. If people laugh at your umbrella, they probably like you! When you leave the bus, thank the driver. If you don't understand a word, just ask. People love explaining their slang. And before you go, smile and say “Mind yourself!”, which means “Take care!”";
 I.text.pt="Quer conversar com as pessoas na Irlanda? Comece pelo tempo. É quase o esporte nacional! Diga “Cold today, isn't it?” ou “It didn't stop raining all night, did it?”, e quase todo mundo vai responder. Não leve as piadas muito a sério. Se as pessoas rirem do seu guarda-chuva, é provável que tenham gostado de você! Quando descer do ônibus, agradeça ao motorista. Se não entender uma palavra, é só perguntar. As pessoas adoram explicar as gírias delas. E, antes de ir embora, sorria e diga “Mind yourself!”, que quer dizer “Se cuida!”.";
 I.textQs=[
  ["Who is this text for?",["Visitors who'd like to meet locals.","Drivers who want to be more polite.","Students who are writing about sport."],"gist","It gives tips to people who want to chat in Ireland. ⟦São dicas para visitantes.⟧"],
  ["Why does the writer call the weather “almost the national sport”?",["Everyone talks about it.","People love sport in the rain.","People play games about it."],"inference","It's a joke. The weather is everyone's favourite topic. ⟦É brincadeira: todo mundo fala do tempo.⟧"],
  ["What does it mean if someone makes a joke about you?",["They're being friendly.","They want you to leave.","They think you're rude."],"paraphrase","The writer says that they probably like you. ⟦É provável que a pessoa tenha gostado de você.⟧"],
  ["It's rude to ask what a word means.",["False","True","The text doesn't say"],"tfng","People love explaining their slang. ⟦As pessoas adoram explicar as gírias.⟧"],
  ["When do people say “Mind yourself!”?",["At the end of a chat.","When they get on a bus.","When they hear a joke."],"paraphrase","You say it before you go. It means “Take care!” ⟦É uma despedida: “Se cuida!”⟧"]];
 m.build=["You are from Brazil, aren't you?","She didn't call, did she?","The bus stops here, doesn't it?","We're not late, are we?"];
 m.match=[["🌧️","rain"],["🚏","bus stop"],["☂️","umbrella"],["🔌","cable"],["🧑‍✈️","driver"],["💬","chat"]];
 WV[ID]=["☔|umbrella|guarda-chuva|you open it over your head when it rains","🌦️|forecast|previsão do tempo|what the weather will probably be like later","📲|bus app|aplicativo de ônibus|a phone program that shows where public transport is right now","🔌|cable|cabo|you use it to connect your phone to electricity","🔋|charge|carregar (a bateria)|to put electricity into a phone or a computer","🪫|my phone is dying|meu celular está descarregando|my battery is almost empty","👒|it suits me|combina comigo, fica bem em mim|I look good with it","🚌|driver|motorista|the person who drives a bus, a car or a taxi","🧍|stranger|pessoa desconhecida|a person that you have never met before","💬|chat|bate-papo|a friendly, relaxed conversation with someone"];
 /* the real-life chat used phrases of Lessons 4 and 5 */
 m.sit.turns=[m.sit.turns[0],
  ["You're not from here, are you?",["No, I'm from Brazil. You live here, don't you?","No, I'm from Brazil. You live here, aren't you?","No, I'm from Brazil. You live here, isn't it?"],"You live has no auxiliary, so use do: don't you?"],
  ["Yes, I do. The bus is late again, isn't it?",["It is! It doesn't come very often, does it?","It is! It doesn't come very often, doesn't it?","It is! It doesn't come very often, is it?"],"Negative sentence, positive tag: does it?"],
  ["No, never! Oh look, here it is. You're taking this one too, aren't you?",["Yes, I am. We can sit together, can't we?","Yes, I am. We can sit together, don't we?","Yes, I am. We can sit together, aren't we?"],"The tag repeats can: can't we?"]];
 Object.assign(SITX[ID],{b:["isn't it","hasn't it","are you","don't you","does it","aren't you","can't we"],
  pt:[["Que tempo horrível hoje, né?","Pois é! Está chovendo a semana toda, né?"],["Você não é daqui, é?","Não, sou do Brasil. Você mora aqui, né?"],["Moro. O ônibus está atrasado de novo, né?","Está! Ele não passa com muita frequência, né?"],["Não, nunca! Olha, chegou. Você também vai pegar este, né?","Vou, sim. A gente pode sentar junto, né?"]],
  q:["Who are you talking to?",["A person who lives there.","A friend from Brazil.","The driver of the bus."]]});

 /* ---------- Lesson 2 · the coffee machine: verb + preposition ---------- */
 Object.assign(I.l2,{who:"Coworker",name:"Ollie",
  sit:{t:"First day at a new office",en:"It's your first day as a designer at a new company. Someone starts a chat at the coffee machine.",pt:"É o seu primeiro dia como designer numa empresa nova. Alguém puxa conversa na máquina de café."},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["Your parents live in Bahia, ___?",["don't they","aren't they","haven't they"],"recall","Live has no auxiliary here, so the tag uses do. ⟦Não há auxiliar na frase, então a tag usa do.⟧"],
   ["You haven't met my wife, ___?",["have you","haven't you","did you"],"recall","The sentence is negative, so the tag is positive. ⟦Frase negativa pede tag positiva.⟧"],
   ["It was a long flight, ___?",["wasn't it","didn't it","isn't it"],"recall","The tag repeats was and becomes negative. ⟦A tag repete was e fica negativa.⟧"],
   ["Which sentence is right?",["Tom can drive, can't he?","Tom can drive, can't Tom?","Tom can drive, doesn't he?"],"recall","Repeat can, and change Tom to he. ⟦Repita can e troque Tom por he.⟧"]],
  conv:[
   ["them","Hi! You're the new designer, aren't you? I'm Ollie.","Oi! Você é a pessoa nova do design, né? Eu sou o Ollie."],
   ["me","Yes, hi! It's my first day, and I'm **looking for** a strong coffee.","Sou, oi! É o meu primeiro dia, e estou procurando um café forte."],
   ["them","Then don't **rely on** this machine. It never **listens to** anyone!","Então não conte com esta máquina. Ela nunca escuta ninguém!"],
   ["me","Let's see. Oh no! I pressed coffee, and it's given me hot chocolate.","Vamos ver. Ah, não! Apertei café, e ela me deu chocolate quente."],
   ["them","I told you! So, is it easy for you to get here?","Eu avisei! E é fácil para você chegar aqui?"],
   ["me","Yes, I live near here, so I walk. What about you?","É, moro aqui perto, então venho andando. E você?"],
   ["them","It **depends on** the bus. This morning I **waited for** it for half an hour!","Depende do ônibus. Hoje de manhã, esperei por ele meia hora!"],
   ["me","Oh dear. Did you have to **apologise to** your boss **for** being late?","Nossa. Você teve que pedir desculpas ao seu chefe pelo atraso?"],
   ["them","No, I **apologised to** my team. I'm the boss!","Não, pedi desculpas à minha equipe. Eu sou o chefe!"],
   ["me","Oh! Nobody told me that. I nearly **asked** you **about** him!","Ah! Ninguém me contou isso. Quase perguntei a você sobre ele!"],
   ["them","Ha ha! Listen, we're **discussing** the new app at three. Bring your craziest ideas.","Haha! Olha, vamos discutir o aplicativo novo às três. Traga as suas ideias mais malucas."],
   ["me","I will! You won't **laugh at** them, will you?","Vou trazer! Você não vai rir delas, vai?"],
   ["them","Never. I once had a terrible idea, too. I **paid for** this machine!","Nunca. Eu também já tive uma ideia péssima. Eu paguei por esta máquina!"],
   ["me","Ha ha! **Thank you for making** me feel at home.","Haha! Obrigado(a) por me fazer sentir em casa."]],
  brk:[0,4,9],
  convQs:[
   ["What is happening in this conversation?",["A new employee is meeting the boss.","A manager is interviewing a designer.","Two old coworkers are having a break."],"gist","It's your first day, and Ollie is your new boss. ⟦É o seu primeiro dia, e o Ollie é o seu chefe.⟧"],
   ["What does Ollie think of the coffee machine?",["It often gets things wrong.","It's too difficult to use.","It's good for hot chocolate."],"inference","He says “Don't rely on it”, because it never gives you the right drink. ⟦Não dá para contar com ela.⟧"],
   ["Ollie got to work late today.",["True","False","The text doesn't say"],"tfng","He waited for the bus for half an hour, and then he apologised to his team. ⟦Ele esperou meia hora e pediu desculpas à equipe.⟧"],
   ["Why does Ollie talk about the machine again at the end?",["To show that he makes mistakes, too.","To ask you to pay for your drink.","To tell you about the new app."],"inference","He bought a terrible machine, so he can't laugh at your ideas. ⟦Ele comprou uma máquina péssima, então também erra.⟧"]],
  ans:[-1,3,8,12],
  nuT:VP,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuX:undefined,
  nuEx:{},
  prodStep:"Your turn: Messages to a coworker",prodTitle:["Write to a new coworker","Escreva para um colega novo"],prodIntro:["It's your first week in a new job. Write 3 short messages to a coworker.","É a sua primeira semana num emprego novo. Escreva 3 mensagens curtas para um colega."],prodDone:["Real task: write to a new coworker","Tarefa real: escreva para um colega novo"],prodUnit:["messages","mensagens"],
  prod:[
   ["What you're waiting for or looking for","O que você está esperando ou procurando","I'm still waiting for my new laptop."],
   ["Something that depends on another thing","Algo que depende de outra coisa","My lunch break depends on the meeting."],
   ["Thank the person, with for and a verb in -ing","Agradeça à pessoa, com for e um verbo com -ing","Thank you for helping me on my first day."]],
  need:[
   ["\\b(wait|look)(ing|ed|s)? for\\b","Use wait for or look for: I'm waiting for my new laptop.","Use wait for ou look for: I'm waiting for my new laptop."],
   ["\\bdepend(s|ed|ing)? on\\b","Use depend on: My lunch break depends on the meeting.","Use depend on: My lunch break depends on the meeting."],
   ["\\bthank(s| you)?\\b[^.!?]*\\bfor\\s+(\\w+ly\\s+|not\\s+|always\\s+)?\\w+ing\\b","Use for + -ing: Thank you for helping me.","Use for + -ing: Thank you for helping me."]],
  checks:[
   ["\\bdepend(s|ed|ing)?\\s+(of|from)\\b","Say depend on.","Diga depend on."],
   ["\\bwait(s|ed|ing)?\\s+(the|my|a|an|your|him|her|you|us|them|this|some)\\b(?! (long|few|minute|moment|second|hour|day|week|month|year|time))","Say wait for: I'm waiting for my laptop.","Diga wait for: I'm waiting for my laptop."],
   ["\\blooking\\s+(the|my|a|an|your|some)\\b","Say look for: I'm looking for the kitchen.","Diga look for: I'm looking for the kitchen."],
   ["\\bthank(s| you)?\\s+to\\s+(?!you|the\\b|my\\b|all\\b|every)\\w+|\\bfor\\s+(help|be|come|give|teach|explain|show|invite|make|send|answer)\\s+(me|us|to|my|the|so|with|at)\\b","After for, use -ing: Thank you for helping me.","Depois de for, use -ing: Thank you for helping me."],
   ["\\bdiscuss(es|ed|ing)?\\s+about\\b|\\bexplain(ed|s|ing)?\\s+(me|him|her|us|them)\\b","Discuss takes no preposition, and explain takes to: explain it to me.","Discuss não leva preposição, e explain leva to: explain it to me."]],
  prac:[
   ["The price of the trip ___ the month.",["depends on","depends of","depends from"],"grammar","Depend always takes on. ⟦Depender de = depend on.⟧"],
   ["We ___ the problem for an hour yesterday.",["discussed","discussed about","talked"],"grammar","Discuss goes straight to the object, but talk needs about. ⟦Discuss não leva preposição.⟧"],
   ["Thank you for ___ me with my bags.",["helping","help","to help"],"grammar","After a preposition, use -ing: for helping. ⟦Depois de preposição, use -ing.⟧"],
   ["I've been ___ an email from the bank all week.",["waiting for","waiting","waiting to"],"grammar","You wait for a thing or a person. ⟦Esperar algo = wait for something.⟧"],
   ["Nina ___ the neighbours for the noise.",["apologised to","apologised","apologised with"],"grammar","You apologise to a person for something. ⟦Pedir desculpas a alguém = apologise to someone.⟧"],
   ["Which question is right?",["What are you looking for?","What are you looking?","For what you are looking?"],"grammar","In questions, the preposition goes at the end. ⟦Na pergunta, a preposição vai para o fim.⟧"],
   ["You didn't hear the phone, ___?",["did you","didn't you","have you"],"grammar","The sentence is negative, so the tag is positive. ⟦Frase negativa pede tag positiva.⟧"]],
  cans:[["I can chat with new people at work: I'm looking for a strong coffee.","Eu sei conversar com pessoas novas no trabalho: I'm looking for a strong coffee."],["I can use verbs with the right preposition: depend on, wait for, listen to.","Eu sei usar verbos com a preposição certa: depend on, wait for, listen to."],["I can thank someone for something: Thank you for helping me.","Eu sei agradecer a alguém por algo: Thank you for helping me."]]});
 I.l2.nuEx[VP]=["It depends on the bus.","Did you have to apologise to your boss for being late?","We're discussing the new app at three."];
 delete I.l2.nuX;

 /* ---------- Lesson 3 · the cat-sitter: phrasal verbs ---------- */
 Object.assign(I.l3,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["My uncle ___ the radio every morning.",["listens to","listens","listens at"],"recall","Listen takes to. ⟦Ouvir algo = listen to something.⟧"],
   ["Thanks for ___ me your notes.",["sending","send","to send"],"recall","After the preposition for, use -ing. ⟦Depois da preposição for, use -ing.⟧"],
   ["Let's ___ the menu before the party.",["discuss","discuss about","talk"],"recall","Discuss goes straight to the object. ⟦Discuss não leva preposição.⟧"],
   ["What are they laughing ___?",["at","of","to"],"recall","You laugh at something funny. ⟦Rir de algo = laugh at something.⟧"]],
  sit:{t:"A note for the cat-sitter",en:"You're going away for the weekend, and your neighbour will look after your cat. You talk about what she has to do.",pt:"Você vai viajar no fim de semana, e a sua vizinha vai cuidar da sua gata. Vocês conversam sobre o que ela precisa fazer."},
  conv:[
   ["me","Hi, Mrs Kelly! You can still **look after** Pepper this weekend, can't you?","Oi, Sra. Kelly! A senhora ainda pode cuidar da Pepper neste fim de semana, né?"],
   ["them","Of course! I love cats. When do you leave?","Claro! Eu adoro gatos. Quando você viaja?"],
   ["me","Tomorrow morning. I can **drop** the keys **off** tonight, at about eight.","Amanhã de manhã. Posso deixar as chaves aí hoje à noite, por volta das oito."],
   ["them","Lovely. And what does she eat?","Ótimo. E o que ela come?"],
   ["me","One small bowl in the morning. Please **throw away** the old food first.","Uma tigelinha de manhã. Por favor, jogue fora a comida velha antes."],
   ["them","No problem. Does she ever go out?","Sem problema. Ela costuma sair?"],
   ["me","No! Last month she **ran away** for two days. We looked for her everywhere.","Não! Mês passado ela fugiu por dois dias. Procuramos por ela em todo lugar."],
   ["them","Two days? So the hungry cat in my kitchen was Pepper! I gave her fish.","Dois dias? Então a gata faminta na minha cozinha era a Pepper! Dei peixe para ela."],
   ["me","Ha ha! So that's why she **came back** so happy!","Haha! Então é por isso que ela voltou tão feliz!"],
   ["them","Now, the heating. It **comes on** at six, doesn't it?","Agora, o aquecimento. Ele liga às seis, né?"],
   ["me","Yes. If it's too warm, just **turn it down**.","Isso. Se ficar quente demais, é só abaixar."],
   ["them","Could you **write it down** for me? My memory isn't great.","Você pode anotar para mim? A minha memória não é muito boa."],
   ["me","I've already written a note about everything. It's three pages long!","Já escrevi um bilhete sobre tudo. Tem três páginas!"],
   ["them","Three pages? Wait, let me **put** my glasses **on**!","Três páginas? Espera, deixa eu pôr os óculos!"]],
  brk:[0,5,9],
  convQs:[
   ["What are you and Mrs Kelly organising?",["Help with a cat for a few days.","A weekend trip for two neighbours.","A new home for a hungry cat."],"gist","Mrs Kelly is going to look after Pepper. ⟦A Sra. Kelly vai cuidar da Pepper.⟧"],
   ["What will you do this evening?",["Take something to Mrs Kelly.","Give Pepper her dinner.","Leave for your weekend trip."],"paraphrase","Drop the keys off means take them there and leave them. ⟦Drop off = deixar algo num lugar.⟧"],
   ["What do you find out about Pepper?",["Mrs Kelly fed her last month.","She ran away from Mrs Kelly's house.","She stopped eating for two days."],"inference","When Pepper ran away, she was in Mrs Kelly's kitchen, eating fish. ⟦Quando fugiu, a Pepper estava na cozinha da vizinha.⟧"],
   ["Why does Mrs Kelly want a note?",["She often forgets things.","She can't hear you very well.","She won't see you again today."],"paraphrase","She says “My memory isn't great.” ⟦A memória dela não é muito boa.⟧"]],
  ans:[-1,2,8,11],
  nuT:PV,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: A note for the cat-sitter",prodTitle:["Write a note for a neighbour","Escreva um bilhete para um vizinho"],prodIntro:["You're going away, and a neighbour will help you at home. Write a note in 3 parts.","Você vai viajar, e um vizinho vai ajudar na sua casa. Escreva um bilhete em 3 partes."],prodDone:["Real task: write a note with instructions","Tarefa real: escreva um bilhete com instruções"],
  prod:[
   ["Say hello and thanks, with look after","Diga oi e agradeça, com look after","Hi Mrs Kelly! Thank you for looking after Pepper this weekend.","long"],
   ["Give an instruction with a phrasal verb","Dê uma instrução com um phrasal verb","Please throw away the old food every morning.","long"],
   ["Give one more instruction, with it or them","Dê mais uma instrução, com it ou them","The heating comes on at six. If it's too warm, please turn it down.","long"]],
  need:[
   ["\\blook(ing|s|ed)? after\\b","Use look after: Thank you for looking after Pepper.","Use look after: Thank you for looking after Pepper."],
   [I.l3.need[1][0],"Use a phrasal verb: Please throw away the old food.","Use um phrasal verb: Please throw away the old food."],
   [I.l3.need[2][0],"Put it or them in the middle: turn it down.","Ponha it ou them no meio: turn it down."]],
  checks:[I.l3.checks[0],
   ["\\blook(s|ed|ing)?\\s+(him|her|it|them|my \\w+|the \\w+)\\s+after\\b","Look after never separates: look after her.","Look after nunca se separa: look after her."],
   ["\\bthank(s| you)?\\s+to\\s+(?!you|the\\b|my\\b|all\\b|every)\\w+|\\bfor\\s+(look|help|take|come)\\s+(after|me|care|to)\\b","After for, use -ing: Thank you for looking after my cat.","Depois de for, use -ing: Thank you for looking after my cat."]],
  prac:[
   ["These jeans are too small. I'm going to ___ to the shop.",["take them back","take back them","take them behind"],"grammar","Them goes in the middle: take them back. ⟦Them fica no meio: take them back.⟧"],
   ["I can't read in this light. Could you ___ the lamp?",["turn on","turn in","open"],"grammar","You turn on a lamp. You open a door. ⟦Acender ou ligar = turn on.⟧"],
   ["Who's going to look ___ when you're away?",["after the plants","the plants after","the plants"],"grammar","Look after never separates. ⟦Look after nunca se separa.⟧"],
   ["Your jacket is on the floor. ___, please!",["Pick it up","Pick up it","Pick up"],"grammar","You need it, and it goes in the middle. ⟦O it é necessário e fica no meio.⟧"],
   ["This milk is a week old. Let's ___.",["throw it away","throw away it","throw away"],"grammar","It goes between throw and away. ⟦It fica entre throw e away.⟧"],
   ["The car ___ on the motorway, so we called the garage.",["broke down","broke it down","broke off"],"grammar","Break down means stop working, and it has no object here. ⟦Break down = enguiçar.⟧"],
   ["I've written to them twice, and I'm still waiting ___ a reply.",["for","to","by"],"grammar","Wait takes for. ⟦Esperar algo = wait for something.⟧"]],
  cans:[["I can ask a neighbour for help: Can you look after my cat?","Eu sei pedir ajuda a um vizinho: Can you look after my cat?"],["I can give instructions at home: Throw away the old food.","Eu sei dar instruções em casa: Throw away the old food."],["I can put it and them in the right place: Turn it down.","Eu sei pôr it e them no lugar certo: Turn it down."]]});
 I.l3.nuEx[PV]=["I can drop the keys off tonight.","If it's too warm, just turn it down.","Could you write it down for me?"];
 delete I.l3.nuX;

 /* ---------- games ---------- */
 LESSON_GAME[ID]=["tennis","bridgecar","race","sort","duel"];
 /* “amn't I” is normal in Ireland and Scotland, so it can't be the wrong answer */
 /* sentences with a second right answer: “You live here, do you?”, “by foot”, “on accident”, “at the end” are possible English */
 var FIX={"He's your cousin, ___":["doesn't he?","hasn't he?"],"They can come tomorrow, ___":["don't they?","aren't they?"],"She's coming, isn't she?":["She's coming, doesn't she?","She's coming, hasn't she?"],"You live near here, ___":["aren't you?","haven't you?"],"They were at the beach, ___":["didn't they?","aren't they?"],"Lovely day, isn't it?":["Lovely day, doesn't it?","Lovely day, hasn't it?"],"You speak Spanish, ___":["aren't you?","haven't you?"],"You're coming, ___":["don't you?","haven't you?"],
  "Lovely weather, ___?":["doesn't it","hasn't it"],"It rains a lot here, ___?":["isn't it","hasn't it"],"The bus is late again, ___?":["doesn't it","hasn't it"],"You've got an umbrella, ___?":["aren't you","isn't it"],"You're the new designer, ___?":["don't you","haven't you"],"You'll put it all on paper, ___?":["don't you","aren't you"],"There's a key under the plant pot, ___?":["isn't it","doesn't it"],
  "We should leave now, ___":["don't we?","won't we?"],"It was a great game, ___":["didn't it?","isn't it?"],"Your sister lives in Manaus, ___":["isn't she?","hasn't she?"],"You'll help me, ___":["don't you?","aren't you?"],"There are two tests this week, ___":["aren't they?","isn't it?"],"Everybody liked the party, ___":["didn't he?","weren't they?"],
  "___ the end, we won the game.":["On","For"],"I walk to school. I go on foot.":["I walk to school. I go in foot.","I walk to school. I go with foot."],"No, I came on foot.":["No, I came in foot.","No, I came with foot."],"I came ___ foot.":["in","with"],"I go to school ___ foot.":["in","with"],"I walk to school. I go ___ foot.":["in","with"],"He goes to work ___ foot.":["in","with"],
  "I'm sorry, I did it by accident.":["I'm sorry, I did it with accident.","I'm sorry, I did it in accident."],"Sorry! I broke your glass ___ accident.":["with","in"],"I deleted the photo ___ accident.":["with","in"],"I got here just ___ time for the meeting.":["by","at"],"She apologised ___ the mistake.":["of","by"],"I'm waiting ___ the number 46.":["to","of"],"Sometimes I wait ___ the bus for twenty minutes.":["to","of"],"Who are you waiting ___?":["to","of"],"Can you pick ___ my post, please?":["it up","on"],"Let's say eight o'clock, ___?":["don't we","aren't we"],"I'm late, ___":["am not I?","isn't I?"],"I'm in the right room, ___":["am not I?","don't I?"],"Which tag is correct? “I'm your friend, ___”":["am not I?","isn't I?"],"Nobody wants that again, ___?":["don't they","doesn't it"]},
  fx=function(x){if(typeof x==="string"){var a=x.split("|"),f=FIX[a[0]]||FIX[a[1]];return f&&a.length===4?[a[0],a[1]].concat(f).join("|"):x}var f2=FIX[x[0]]||FIX[x[1][0]];if(f2)x[1]=[x[1][0]].concat(f2);return x},
  all=function(L){for(var i=0;i<(L||[]).length;i++)L[i]=fx(L[i])},
  OUT=["I go to school by foot.","I came by foot.","At the end, we won.","At the end, we won the game.","The bus arrived in time: 8:00 exactly.","The bus came in time: exactly at 7.","You'll call me, will you?","You can look for my cat this weekend?","I'm late, amn't I?","Nobody came, did he?"],
  /* two possible word orders: drop off the keys, throw away the old food */
  BO=["I'll drop the keys off tonight.","Please throw the old food away."],cutB=function(L){for(var i=(L||[]).length-1;i>=0;i--)if(BO.indexOf(L[i])>=0)L.splice(i,1)},
  cut=function(L){for(var i=(L||[]).length-1;i>=0;i--)if(OUT.indexOf(String(Array.isArray(L[i])?L[i][0]:L[i]).split("|")[0])>=0)L.splice(i,1)};
 [LSN1,LSN2,LSN3].forEach(function(S){if(S[ID]){all(S[ID].q);cut(S[ID].z)}});
 Object.keys(LSNX).forEach(function(n){var S=LSNX[n][ID];if(S){all(S.q);cut(S.z)}});
 Object.keys(BK[ID]).forEach(function(k){all(BK[ID][k])});all(XQ[ID]);all(m.quiz);if(typeof CUQ!=="undefined")all(CUQ[ID]);cut(ZAPX[ID]);cut(m.speed);
 [LSN1,LSN2,LSN3].forEach(function(S){if(S[ID])cutB(S[ID].b)});Object.keys(LSNX).forEach(function(n){if(LSNX[n][ID])cutB(LSNX[n][ID].b)});cutB(m.raceX);
 /* good module sentences that also belong to the lessons (each one goes to the lesson of its point) */
 ["He likes pizza, isn't he?|He likes pizza, doesn't he?","They can't come, can't they?|They can't come, can they?","She's a doctor, doesn't she?|She's a doctor, isn't she?","They went home, weren't they?|They went home, didn't they?","Nobody called, didn't they?|Nobody called, did they?","Let's go, don't we?|Let's go, shall we?","There's a problem, isn't it?|There's a problem, isn't there?","She never studies, doesn't she?|She never studies, does she?","He never lies, doesn't he?|He never lies, does he?"].forEach(function(x){var L=LSNX[1][ID].z;if(ZAPX[ID].indexOf(x)>=0&&L.indexOf(x)<0)L.push(x)});
 if(LSNX[1][ID].b.indexOf("We got to the station just in time.")<0)LSNX[1][ID].b.push("We got to the station just in time.");
})();
