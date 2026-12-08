/* Interest modules A2 (08/12): transport, airport and market, one point per lesson */
var XA={y:function(s){return '<b class="gsy">'+s+'</b>'},r:function(s){return '<b class="gsr">'+s+'</b>'},
 leg:function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
 /* par = [uses,gx,hook,kw,hlt] of the first points, in the order of GR */
 par:function(id,P){[USES,GX,HOOK,KW,HLT].forEach(function(o,k){var a=o[id]||(o[id]=[]);P.forEach(function(p,i){a[i]=p[k]})})},
 each:function(id,f){var m=mod(id);Object.keys(LSNX).forEach(function(n){var S=LSNX[n][id];if(S)["q","z","b"].forEach(function(k){f(S[k])})});Object.keys(BK[id]).forEach(function(k){f(BK[id][k])});f(ZAPX[id]);f(m.raceX);f(m.quiz);f(m.speed)},
 /* takes old sentences out of every game */
 out:function(id,re){XA.each(id,function(a){if(a)for(var i=a.length-1;i>=0;i--)if(re.test(typeof a[i]==="string"?a[i]:a[i][0]))a.splice(i,1)})},
 /* new wrong options for an old question (same question, same right answer) */
 opt:function(id,L){XA.each(id,function(a){if(a)a.forEach(function(x,i){L.forEach(function(n){var p=n.split("|");if(typeof x==="string"){if(x.indexOf(p[0]+"|"+p[1]+"|")===0)a[i]=n}else if(x[0]===p[0]&&Array.isArray(x[1])&&x[1][0]===p[1])x[1]=p.slice(1)})})})},
 race:function(id,L){var m=mod(id);m.raceX=m.raceX||[];L.forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)})}};

/* ---------- Transport (A2, after a2-1): 1 by, on, in · 2 timetables ---------- */
(function(){
 var id="transport",m=mod(id),I=INPUT2[id],A="By, on, in: transport · How long does it take?",Q="Timetables: present simple",y=XA.y,r=XA.r,leg=XA.leg;
 m.g="By, on, in: transport · Timetables";m.sit.pic="🚆🎫🧳";
 m.sit.pt="Você está viajando pelo Reino Unido e precisa ir de Londres a Oxford. Você vai à bilheteria da estação.";
 m.sit.turns=[
  ["Good morning. How can I help you?",["I'd like a return ticket to Oxford, please.","I want one ticket of go and back to Oxford.","I like a ticket return to Oxford, please."],"A ticket to go and come back is a return ticket in the UK and a round-trip ticket in the US."],
  ["Of course. Are you travelling today?",["Yes, by train. I don't like buses.","Yes, of train. I don't like buses.","Yes, with train. I don't like buses."],"Use by + transport, with no article: by train."],
  ["OK. It's a direct train to Oxford.",["Great. How long does it take?","Great. How long time it takes?","Great. How much time does it takes?"],"To ask about the time of a trip, say How long does it take?"],
  ["It takes about an hour. Do you need a taxi in Oxford?",["No, thanks. I can go on foot.","No, thanks. I can go in foot.","No, thanks. I can go with foot."],"When you walk, you go on foot."]];
 I.grN=1;
 I.conv=[
  ["them","Good morning! Where are you travelling to today?","Bom dia! Para onde você vai viajar hoje?"],
  ["me","Hi! I'd like a return ticket to Oxford, please. Is it far **by train**?","Oi! Eu queria uma passagem de ida e volta para Oxford, por favor. É longe de trem?"],
  ["them","No, not very far. And the next train is direct.","Não, não muito. E o próximo trem é direto."],
  ["me","Great! **How long does it take**?","Ótimo! Quanto tempo leva?"],
  ["them","**It takes** about an hour. You can sit down and read a book.","Leva mais ou menos uma hora. Você pode sentar e ler um livro."],
  ["me","Perfect. And how do I get to the city centre? **By bus**?","Perfeito. E como eu chego ao centro? De ônibus?"],
  ["them","You can, but most people go **on foot**. **It** only **takes** ten minutes.","Pode ser, mas a maioria das pessoas vai a pé. Leva só dez minutos."],
  ["me","Hmm. Look at this suitcase! It's very big and heavy.","Hum. Olhe esta mala! Ela é muito grande e pesada."],
  ["them","Then go **by taxi**! They wait outside. Just **get in** and say the address.","Então vá de táxi! Eles esperam lá fora. É só entrar e dizer o endereço."],
  ["me","Good idea. Last week I **got off** a train at the wrong station with this suitcase!","Boa ideia. Na semana passada, desci do trem na estação errada com esta mala!"],
  ["them","Oh no! Don't worry. Oxford is the last stop, so everybody **gets off** there.","Ah, não! Não se preocupe. Oxford é a última parada, então todo mundo desce lá."],
  ["me","That's good news! Can I pay by card?","Que boa notícia! Posso pagar com cartão?"],
  ["them","Of course. That's £29. Platform 4, please. And hurry! You have three minutes.","Claro. São 29 libras. Plataforma 4, por favor. E corra! Você tem três minutos."],
  ["me","Three minutes? Come on, suitcase! We're running!","Três minutos? Vamos, mala! É hora de correr!"]];
 I.brk=[0,3,7,11];I.ans=[-1,2,6,8];
 I.convQs=[
  ["What is the conversation mainly about?",["How to get to a place.","What to see in a city.","How to find a lost suitcase."],"gist","You buy a ticket and ask how to get to Oxford and to the city centre."],
  ["You need two trains to get to Oxford.",["False","True","The text doesn't say"],"tfng","Oliver says that the train is direct, so one train is OK."],
  ["How do visitors usually get to the city centre?",["They walk.","They take a bus.","They call a taxi."],"paraphrase","Oliver says that most people go on foot, so they walk."],
  ["Why is a taxi a good idea for you?",["It's hard to walk with your bag.","It's a long way to the centre.","It's cheap to go by taxi."],"inference","The walk is only ten minutes, but your suitcase is big and heavy."]];
 I.text.body="Hi! We're so excited about your visit! Here's how to get to our flat from the airport. Please don't come **by taxi**. It's very expensive! The airport bus is the number 100, and it stops outside Arrivals. You can pay the driver when you **get on**. **It takes** about thirty minutes. **Get off** at Waverley Bridge, the last stop. From there, you can come **on foot**. **It takes** fifteen minutes, but it's all up the hill! It often rains in Edinburgh, so call me if you need help. I can meet you there **by car**. And don't be afraid when you **get in**. There's always a big dog **in the car**! His name is Biscuit, and he loves visitors. See you on Friday, Kate";
 I.text.pt="Oi! Estamos muito animados com a sua visita! Veja como chegar ao nosso apartamento saindo do aeroporto. Por favor, não venha de táxi. É muito caro! O ônibus do aeroporto é o número 100 e para em frente ao desembarque. Você pode pagar ao motorista quando subir. Leva uns trinta minutos. Desça na Waverley Bridge, o último ponto. De lá, você pode vir a pé. Leva quinze minutos, mas é tudo subida! Chove muito em Edimburgo, então me ligue se precisar de ajuda. Posso encontrar você lá de carro. E não tenha medo quando entrar. Sempre tem um cachorro grande no carro! O nome dele é Biscuit, e ele adora visitas. Até sexta, Kate";
 I.textQs=[
  ["Why is Kate writing?",["To explain the way to her home.","To ask for help with her dog.","To say that she can't see you."],"gist","She tells you which bus to take, where to get off and how to walk from there."],
  ["“The last stop” is…",["the end of the bus route.","the stop before the airport.","the last bus of the day."],"vocab","After the last stop, the bus doesn't go any further, so everybody gets off."],
  ["Why is it a good idea to call Kate on a wet day?",["You don't need to walk up the hill.","The buses don't run in the rain.","The dog can meet you at the stop."],"inference","The walk is fifteen minutes up a hill, and Kate can come by car."],
  ["Kate's dog is friendly with new people.",["True","False","The text doesn't say"],"tfng","Kate says that Biscuit loves visitors."]];
 I.l2={who:"Information desk",name:"Amy",
  sit:{t:"The train that didn't come",en:"You spent the day at a palace near Oxford. Your bus back was late, and you missed your train to London. You ask for help at the station.",pt:"Você passou o dia num palácio perto de Oxford. O ônibus de volta atrasou, e você perdeu o trem para Londres. Você pede ajuda na estação.",pic:"🏰🚆🥪"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["My dentist goes to work ___ bike.",["by","of","with"],"recall","Use by + transport, with no article: by bike."],
   ["The bus was full, so I came ___ foot.",["on","with","in"],"recall","When you walk, you go on foot."],
   ["How long ___ to get to the stadium?",["does it take","it takes","takes it"],"recall","In a question, does comes before it: does it take."],
   ["We paid the driver and got out ___ the taxi.",["of","off","from"],"recall","With a car or a taxi, say get out of."]],
  conv:[
   ["them","Hi there! Can I help you?","Oi! Posso ajudar?"],
   ["me","Yes, please. My bus was late, and I missed the 6:10 to London.","Sim, por favor. O meu ônibus atrasou, e eu perdi o trem das 6:10 para Londres."],
   ["them","Oh, I'm sorry! The traffic was terrible today. The next train **leaves** at 6:40.","Ah, que pena! O trânsito estava terrível hoje. O próximo trem sai às 6:40."],
   ["me","Good! And what time **does** it **arrive**?","Que bom! E a que horas ele chega?"],
   ["them","At 7:45. Oh, wait… It's cancelled! There's a problem with the doors.","Às 7:45. Ah, espera… Foi cancelado! Tem um problema com as portas."],
   ["me","Oh no! When **does** the next one **leave**?","Ah, não! Quando sai o próximo?"],
   ["them","At 7:25. But it **doesn't go** to London. It **stops** in Reading, and you change there.","Às 7:25. Mas ele não vai até Londres. Ele para em Reading, e você troca de trem lá."],
   ["me","Two more trains? No, thanks! I don't want to miss another one.","Mais dois trens? Não, obrigado(a)! Não quero perder outro."],
   ["them","Then take the coach. It's a big bus for long trips, and it **leaves every** twenty minutes.","Então pegue o coach. É um ônibus grande para viagens longas, e ele sai a cada vinte minutos."],
   ["me","Perfect! I'm really hungry. What time **does** the café **close**?","Perfeito! Estou com muita fome. A que horas o café fecha?"],
   ["them","It **closes** at seven. The next coach **leaves** at 6:50 from stop 1.","Fecha às sete. O próximo coach sai às 6:50 do ponto 1."],
   ["me","Great! I have time for a sandwich.","Ótimo! Dá tempo de comer um sanduíche."],
   ["them","A quick one! The coach is never late, and it **doesn't wait** for sandwiches!","Um bem rápido! O coach nunca atrasa e não espera sanduíche nenhum!"],
   ["me","Ha ha! Thanks, Amy. One very small sandwich, then!","Haha! Obrigado(a), Amy. Então vai ser um sanduíche bem pequeno!"]],
  brk:[0,3,7,11],ans:[-1,2,7,12],
  convQs:[
   ["What does Amy help you to do?",["Find another way to London.","Plan a visit to a palace.","Get your money back."],"gist","You missed your train, and Amy looks for another train and then a coach."],
   ["Why did you miss the 6:10?",["The roads were very busy.","The palace closed very late.","The train left too early."],"inference","Your bus was late, and Amy says that the traffic was terrible."],
   ["What don't you like about the 7:25 train?",["You need to change trains.","It stops at every station.","It's an expensive train."],"inference","It goes to Reading, and you need another train from there."],
   ["“It doesn't wait for sandwiches” means that…",["the coach leaves on time.","you can't eat on the coach.","the café has no more food."],"paraphrase","The coach is never late, so you need to eat quickly."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: Transport in your city",prodTitle:["Help a visitor in your city","Ajude um visitante na sua cidade"],
  prodIntro:["A friend wants to visit your city for the first time. Write 2 messages about transport, and 1 question about the trip.","Um amigo quer visitar a sua cidade pela primeira vez. Escreva 2 mensagens sobre transporte e 1 pergunta sobre a viagem."],
  prodDone:["Real task: you helped a visitor with timetables","Tarefa real: você ajudou um visitante com os horários"],prodUnit:["messages","mensagens"],
  prod:[["Say when something leaves, opens or closes","Diga quando alguma coisa sai, abre ou fecha","The last bus leaves at midnight."],
   ["Say how often something comes, with every","Diga de quanto em quanto tempo alguma coisa passa, com every","The metro comes every five minutes."],
   ["Ask about your friend's train, bus or flight","Pergunte sobre o trem, o ônibus ou o voo do seu amigo","What time does your flight arrive?"]],
  need:[["\\b(leaves?|arrives?|comes?|go|goes|runs?|stops?|opens?|closes?|starts?|finish(es)?|ends?|begins?|departs?|gets?|pass(es)?)\\b","Use the present simple: The last bus leaves at midnight.","Use o present simple: The last bus leaves at midnight."],
   ["\\b(every|once|twice|times)\\b","Use every + time: The metro comes every five minutes.","Use every + tempo: The metro comes every five minutes."],
   ["\\b(what time|when|how often|where|which \\w+|what \\w+|how long)\\s+(do|does|is|are)\\b|(^|[.!?,]\\s*)(do|does|is|are)\\s+\\w+","Ask with does: What time does your flight arrive?","Pergunte com does: What time does your flight arrive?"]],
  checks:[["(?<!\\b(does|doesn't|did|didn't|can|can't|will|won't|to|should|must|let|make|help|not) )\\b(the (last |first |next )?(bus|train|metro|coach|plane|flight|subway|tram|boat)|it) (leave|arrive|come|go|take|stop|run)\\b","With the bus, the train or it, the verb has -s: The bus leaves at eight.","Com the bus, the train ou it, o verbo tem -s: The bus leaves at eight."],
   ["\\bwhat time\\s+(the|your|it|leaves?|arrives?|opens?|closes?|starts?|comes?)\\b","In a question, use does before the train: What time does the train leave?","Na pergunta, use does antes de the train: What time does the train leave?"],
   ["\\b(does|doesn't)\\s+((the|your|this|that|my)\\s+)?(\\w+\\s+){0,2}(leaves|arrives|comes|goes|stops|runs|opens|closes|starts)\\b","After does and doesn't, the verb has no -s: Does it stop here?","Depois de does e doesn't, o verbo fica sem -s: Does it stop here?"],
   ["\\bevery\\s+(two|three|four|five|six|eight|ten|twelve|fifteen|twenty|thirty|forty|\\d\\d*)\\s+(minute|hour)\\b","After a number, use the plural: every ten minutes.","Depois de um número, use o plural: every ten minutes."],
   ["\\bin\\s+(\\w+\\s+o'clock|midnight|noon|midday)\\b","Use at with a clock time: at eight o'clock, at midnight.","Use at com a hora: at eight o'clock, at midnight."]],
  prac:[
   ["Hurry! Our boat ___ in ten minutes.",["leaves","leave","is leave"],"grammar","Our boat is one thing, so the verb has -s: leaves."],
   ["What time ___ in Rome tomorrow?",["does your plane land","your plane lands","lands your plane"],"grammar","In a question, does comes before your plane."],
   ["The trams ___ on the first of January.",["don't run","doesn't run","aren't run"],"grammar","The trams are plural, so use don't + verb."],
   ["The bus to the zoo comes ___.",["every ten minutes","all ten minutes","every ten minute"],"grammar","Use every + number + plural: every ten minutes."],
   ["Which question is right?",["When does the ticket office close?","When the ticket office closes?","When closes the ticket office?"],"grammar","Put does before the ticket office, and use the verb with no -s."],
   ["My train ___ late last night, so I got home at one.",["was","were","did"],"grammar","Last night is in the past, and my train is one thing: was."],
   ["The café was closed, so I didn't eat ___.",["anything","nothing","nobody"],"grammar","Use only one negative: didn't eat anything."]],
  cans:[["I can understand a timetable: The next coach leaves at 6:50.","Eu sei entender um horário: The next coach leaves at 6:50."],["I can ask about times: What time does it arrive?","Eu sei perguntar horários: What time does it arrive?"],["I can say how often a bus comes: It leaves every twenty minutes.","Eu sei dizer de quanto em quanto tempo um ônibus passa: It leaves every twenty minutes."]]};
 I.l2.nuEx[Q]=["The next coach leaves at 6:50.","What time does the café close?","It doesn't go to London."];
 GRSET(id,A,{use:"Use by + transport to say how you travel. Get on and get off a bus, a train or a plane. Get in and get out of a car or a taxi.",pt:"Use by + meio de transporte para dizer como você viaja, sem artigo: by bus. A pé é on foot. Para ônibus, trem e avião, use get on e get off. Para carro e táxi, use get in e get out of.",
  form:[["by","I go to work by bus."],["on foot","Most people go on foot."],["get on, get off","We got off the train in Oxford."],["get in, get out of","She got out of the taxi."],["time of a trip","How long does it take? It takes an hour."],["✗","I go of bus. How long it takes?"]],ex:["Is it far by train?","Most people go on foot.","It takes about an hour."],bad:["I go to work of bus.","I go to work by bus."]});
 GRSET(id,Q,{use:"Use the present simple for timetables: trains, buses, flights, shops. Use it for today and tomorrow too.",pt:"Use o present simple para horários: trens, ônibus, voos, lojas. Ele vale também para hoje e amanhã: The train leaves at ten tomorrow. Na pergunta, use does: What time does it leave?",
  form:[["he, she, it: -s","The next train leaves at 6:40."],["negative","It doesn't go to London."],["question","What time does it arrive?"],["how often","It leaves every twenty minutes."],["✗","The train leave at six. What time arrives the train?"]],ex:["The next coach leaves at 6:50.","When does the next one leave?","It stops in Reading."],bad:[["The train leave at 10:15.","The train leaves at 10:15."],["What time arrives the train?","What time does the train arrive?"]]});
 GR[id].qc=[["They came here ___ taxi.",["by","on","with"]],["We got ___ the train in Oxford.",["off","out","down"]],["What time ___ the bus to the airport leave?",["does","do","is"]],["The museum ___ on Mondays.",["doesn't open","don't open","doesn't opens"]]];
 XA.par(id,[
  [[["**by + transport**: how you travel.",["I go to work **by bus**.","Walking is different: I go **on foot**."]],["**get on / get off**: bus, train, plane. **get in / get out of**: car, taxi.",["**Get on** the bus here.","She **got out of** the taxi."]],["**How long does it take?** The time of a trip.",["**How long does it take** by train?","**It takes** about an hour."]]],
   {tips:["After by, there is no article: by bus, not by the bus.","You can walk inside a bus, a train or a plane. Say on. You only sit in a car. Say in.","With my, your or a name, use in: in my car, in Ana's car."],tl:[["Vou de ônibus.","I go by bus."],["Vou a pé.","I go on foot."],["Peguei um táxi.","I took a taxi."],["Desci do ônibus.","I got off the bus."]],note:"Portuguese uses “de” for transport: “de ônibus”. English uses by. Portuguese says “descer do ônibus”, and English says get off the bus."},
   "Can you walk inside it? Get ON. Can you only sit? Get IN.","by,on foot,get on,get off,get in,take,takes",["de|by","a pé|on foot","Peguei|took","Desci do|got off"]],
  [[["**present simple**: timetables.",["The next coach **leaves** at 6:50.","It **doesn't go** to London."]],["**does** before the train: questions.",["What time **does** it **arrive**?","When **does** the café **close**?"]],["**every** + time: how often.",["It leaves **every** twenty minutes.","The metro comes **every** hour."]]],
   {tips:["Use the present simple for tomorrow too: The train leaves at ten tomorrow.","After does and doesn't, the verb has no -s.","After every + number, use the plural: every ten minutes."],tl:[["O trem sai às seis.","The train leaves at six."],["A que horas ele chega?","What time does it arrive?"],["Sai a cada vinte minutos.","It leaves every twenty minutes."]],note:"Portuguese says “A que horas chega o trem?”, with the verb first. English needs does: What time does the train arrive?"},
   "Is it on the timetable? Use the present simple: it LEAVES at six.","leaves,arrives,does,doesn't,every",["sai|leaves","chega|does,arrive","a cada|every"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("want")+' to go to Oxford '+y("by train")+'. '+y("It takes")+' an hour. In Oxford, most people '+r("go")+' to the centre '+y("on foot")+', but your suitcase '+r("is")+' very heavy. So you '+r("choose")+' a taxi. You only '+r("need")+' to '+y("get in")+' and say the address!',
  leg:leg("Pink = the other verbs in the story","Yellow = how you travel, and the time"),
  rule:"Use by with no article: by bus. Get on a train, but get in a car.",
  uses:[{n:"How you go",v:{two:[["by","bus, train, plane, car",1],["on","foot",1]]},u:"No article after by. Walking is different: on foot.",e:"I [go] to work **by bus**."},
   {n:"On or in?",v:{two:[["🚌 🚆 ✈️","get **on**, get **off**",1],["🚗 🚕","get **in**, get **out of**",1]]},u:"You can walk inside a bus. You only sit in a car.",e:"We [got] **off** the train and [got] **in** a taxi."},
   {n:"The time of a trip",v:{s:[["How long","k"],["does","v"],["it","n"],["take?","v"]],note:"✗ How long it takes?"},u:"Start the answer with It takes.",e:"**How long** [does] it [take]? It [takes] an hour."}],
  pt:"de ônibus = by bus · a pé = on foot · Quanto tempo leva? = How long does it take?",
  bad:["I go to work of bus.",'I go to work '+y("by bus")+'.'],
  tip:'In Portuguese, you go “de ônibus” or “de trem”. In English, use '+y("by")+', with no article: '+y("by bus")+', '+y("by train")+'.',
  qs:[["My cousins always travel ___ plane.",["by","of","with"]],["How long ___ to get to the beach?",["does it take","it takes","takes"]],["Why do you choose a taxi in the story?",["You have a heavy bag.","You are late for lunch.","You don't know Oxford."]]],
  ptx:{rule:"Use by sem artigo: by bus. Para trem, use get on. Para carro, use get in.",n:["Como você vai","On ou in?","O tempo da viagem"],u:["Sem artigo depois de by. A pé é diferente: on foot.","Dentro do ônibus dá para andar. No carro, só dá para sentar.","Comece a resposta com It takes."],note:[null,null,"✗ How long it takes?"],
   leg:leg("Rosa = os outros verbos da história","Amarelo = como você viaja e o tempo"),
   tip:'Em português, vamos “de ônibus” ou “de trem”. Em inglês, use '+y("by")+', sem artigo: '+y("by bus")+', '+y("by train")+'.'}};
 GSL[id][Q]={
  story:'You '+r("missed")+' the 6:10 to London. The next train '+y("leaves")+' at 6:40, but it '+r("is")+' cancelled! The 7:25 '+y("doesn't go")+' to London. Then Amy '+r("has")+' an idea. A coach '+y("leaves")+' every twenty minutes, so you '+r("have")+' time for a sandwich.',
  leg:leg("Pink = the other verbs in the story","Yellow = the timetable: present simple"),
  rule:"Use the present simple for timetables, for today and for tomorrow too.",
  uses:[{n:"A fixed time",v:{t:{now:70,d:[[180,"6:50 🚌","o"]]}},u:"The timetable decides. With one bus, the verb has -s.",e:"The next coach [leaves] **at 6:50**."},
   {n:"Ask about the time",v:{s:[["What time","k"],["does","v"],["it","n"],["arrive?","v"]],note:"✗ What time arrives the train?"},u:"Put does first. Then the verb has no -s.",e:"**When** [does] the café [close]?"},
   {n:"How often?",v:{two:[["⏱️ 20 min","**every** twenty minutes",1],["⏱️ 60 min","**every** hour",1]]},u:"Use every when it happens again and again.",e:"It [leaves] **every twenty minutes**."}],
  pt:"O trem sai às seis = The train leaves at six · a cada dez minutos = every ten minutes",
  bad:["What time arrives the train?",'What time '+y("does")+' the train '+y("arrive")+'?'],
  tip:'Portuguese says “A que horas chega o trem?”, with the verb before the train. In English, use '+y("does")+' before the train, and the verb at the end.',
  qs:[["The museum shop ___ at five on Sundays.",["closes","close","is close"]],["When ___ the first bus arrive?",["does","is","do"]],["What is wrong with the 6:40 in the story?",["It isn't running.","It doesn't stop in London.","It has no café."]]],
  ptx:{rule:"Use o present simple para horários, tanto de hoje quanto de amanhã.",n:["Uma hora fixa","Perguntar a hora","De quanto em quanto tempo?"],u:["Quem decide é o horário. Com um ônibus só, o verbo tem -s.","Coloque does primeiro. Depois, o verbo fica sem -s.","Use every quando a coisa se repete."],note:[null,"✗ What time arrives the train?",null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = o horário: present simple"),
   tip:'Em português dizemos “A que horas chega o trem?”, com o verbo antes do trem. Em inglês, use '+y("does")+' antes de the train e o verbo no final.'}};
 GXWHY[id]=[{x:["I go of bus","I went down the bus"],pt:["Vou [de] ônibus.","Vou [a pé].","[Desci do] ônibus."],en:["I go [by] bus.","I go [on foot].","I [got off] the bus."],tip:"De ônibus é by bus, a pé é on foot e descer do ônibus é get off the bus."},
  {x:["The train leave at six","What time arrives the train?"],pt:["O trem [sai] às seis.","A que horas [chega] o trem?"],en:["The train [leaves] at six.","What time [does] the train [arrive]?"],tip:"Com the train, o verbo tem -s. Na pergunta, entra o does."}];
 EXP[id]=["c|a return ticket|a ticket to go and come back|passagem de ida e volta|A return ticket to Oxford, please.","c|How long does it take?|you ask about the time of a trip|Quanto tempo leva?|How long does it take by train?","c|the last stop|the place where the trip finishes|a última parada|Oxford is the last stop, so everybody gets off there.","c|Come on!|you say this when you want to go quickly|Vamos!|Come on! We only have three minutes."].concat(EXP[id].filter(function(x){return !/^c\|(a return ticket|How long does)/.test(x)}),["c|It's cancelled.|the train, the bus or the flight isn't running|Foi cancelado.|Don't wait for the 6:40. It's cancelled."]);
 WV[id]=["🚆|train|trem|it goes from station to station","🚇|underground|metrô|trains under the city","🚌|bus|ônibus|it takes a lot of people around the city","🚍|coach|ônibus de viagem|a big bus for long trips","🚕|taxi|táxi|a car with a driver that you pay","🚲|bike|bicicleta|it has two wheels and no engine","⛴️|boat|barco|it goes on the water","🛤️|platform|plataforma|you wait for a train there","🚏|bus stop|ponto de ônibus|you wait for a bus there","🎫|return ticket|passagem de ida e volta|a ticket to go and come back","⏰|delayed|atrasado|late (a train, a bus or a flight)","🚦|traffic|trânsito|a lot of cars on the road"];
 m.match=[["✈️","plane"],["🚆","train"],["🚌","bus"],["🚇","underground"],["🚕","taxi"],["🚲","bike"],["⛴️","boat"],["🎫","ticket"]];
 m.build=["How long does it take to get there?","I usually go to work by bus.","The tourists got in the first taxi.","We got off the bus at the museum."];
 XA.race(id,["What time does the next train leave?"]);
 XA.out(id,/quicker by metro|faster than my car|takes longer in the rain|^I got in the train at 8|^He got in the plane|by foot/);XA.opt(id,["She goes to school ___ foot.|on|with|in"]); /* “by foot” is possible English */
 m.speed.push(["We went to the beach with bus.",0,"We went to the beach by bus."],["Does the train stops here?",0,"Does the train stop here?"]);
 m.quiz[0][2]="Use by + transport, with no article: by bus, by train, by car.";m.quiz[1][2]="You get on a bus, a train or a plane. You get in a car or a taxi.";m.quiz[2][2]="A single ticket is for one way. A return ticket is to go and come back.";m.quiz[3][2]="In a question, use does before it: How long does it take?";m.quiz[4][2]="You wait for a train on a platform, for a plane at a gate and for a bus at a stop.";
 m.quiz.push(["There were no taxis, so we came home ___ foot.",["on","with","in"],"When you walk, you go on foot."],["The airport bus ___ every fifteen minutes.",["leaves","leave","is leave"],"The airport bus is one thing, so the verb has -s."],["What time ___ the last boat come back?",["does","do","is"],"The last boat is one thing, so use does in the question."]);
 CAN[id]="buy a ticket and ask how to get to a place and how long it takes";PTX_CAN[id]="Eu consigo comprar uma passagem e perguntar como chegar a um lugar e quanto tempo leva.";
 PTX_LS[id]={
  l1:{sit:{t:"Na estação de trem"},convQs:[
   ["Sobre o que é a conversa, principalmente?",["Como chegar a um lugar.","O que ver numa cidade.","Como achar uma mala perdida."],"Você compra uma passagem e pergunta como chegar a Oxford e ao centro da cidade."],
   ["Você precisa de dois trens para chegar a Oxford.",["Falso","Verdadeiro","O texto não diz"],"O Oliver diz que o trem é direto, então um trem só resolve."],
   ["Como os visitantes costumam ir para o centro da cidade?",["Eles vão andando.","Eles pegam um ônibus.","Eles chamam um táxi."],"O Oliver diz que a maioria das pessoas vai a pé (on foot), ou seja, andando."],
   ["Por que o táxi é uma boa ideia para você?",["É difícil andar com a sua mala.","O centro fica muito longe.","É barato ir de táxi."],"A caminhada é de só dez minutos, mas a sua mala é grande e pesada."]],
   textQs:[
   ["Por que a Kate está escrevendo?",["Para explicar o caminho até a casa dela.","Para pedir ajuda com o cachorro dela.","Para dizer que não pode ver você."],"Ela conta qual ônibus pegar, onde descer e como ir a pé dali."],
   ["“The last stop” é…",["o fim da linha do ônibus.","o ponto antes do aeroporto.","o último ônibus do dia."],"Depois do último ponto, o ônibus não vai mais longe, então todo mundo desce."],
   ["Por que é uma boa ideia ligar para a Kate num dia de chuva?",["Você não precisa subir o morro a pé.","Os ônibus não circulam na chuva.","O cachorro pode encontrar você no ponto."],"São quinze minutos de subida a pé, e a Kate pode ir de carro."],
   ["O cachorro da Kate é simpático com pessoas novas.",["Verdadeiro","Falso","O texto não diz"],"A Kate diz que o Biscuit adora visitas."]]},
  l2:{sit:{t:"O trem que não veio"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Horários: present simple",prodStep:"Sua vez: o transporte na sua cidade",
   warm:[[null,null,"Use by + meio de transporte, sem artigo: by bike."],[null,null,"Quando você vai a pé, diga on foot."],[null,null,"Na pergunta, does vem antes de it: does it take."],[null,null,"Para sair do carro ou do táxi, diga get out of."]],
   convQs:[
   ["O que a Amy ajuda você a fazer?",["Achar outro jeito de ir para Londres.","Planejar uma visita a um palácio.","Receber o seu dinheiro de volta."],"Você perdeu o trem, e a Amy procura outro trem e depois um ônibus de viagem."],
   ["Por que você perdeu o trem das 6:10?",["As ruas estavam muito cheias.","O palácio fechou muito tarde.","O trem saiu cedo demais."],"O seu ônibus atrasou, e a Amy diz que o trânsito estava terrível."],
   ["Do que você não gosta no trem das 7:25?",["Você precisa trocar de trem.","Ele para em todas as estações.","É um trem caro."],"Ele vai até Reading, e de lá você precisa de outro trem."],
   ["“It doesn't wait for sandwiches” quer dizer que…",["o ônibus sai na hora certa.","você não pode comer no ônibus.","o café não tem mais comida."],"O ônibus nunca atrasa, então você precisa comer rápido."]],
   prac:[[null,null,"Our boat é uma coisa só, então o verbo tem -s: leaves."],[null,null,"Na pergunta, does vem antes de your plane."],[null,null,"The trams está no plural, então use don't + verbo."],[null,null,"Use every + número + plural: every ten minutes."],["Qual pergunta está certa?",null,"Coloque does antes de the ticket office e use o verbo sem -s."],[null,null,"Last night é passado, e my train é uma coisa só: was."],[null,null,"Use só uma negativa: didn't eat anything."]]}};
 LESSON_GAME[id]=["genius:transport","race"];
})();

/* ---------- Airport (A2, after a2-2): 1 anything, nothing, everything · 2 questions that end with a preposition ---------- */
(function(){
 var id="airport",m=mod(id),I=INPUT2[id],A="Anything, nothing, everything at the airport",Q="Questions that end with a preposition: Who are you staying with?",y=XA.y,r=XA.r,leg=XA.leg;
 m.g="Anything, nothing, everything · Who are you staying with?";
 Object.assign(m.sit,{t:"Security at the airport",who:"Security officer",pic:"🧳🛃🦖",en:"You spent a week in London with your daughter, Lara. Now you're flying to Los Angeles. At security, an officer wants to look in your bags.",pt:"Você passou uma semana em Londres com a sua filha, Lara. Agora vocês vão voar para Los Angeles. Na segurança, uma agente quer olhar as suas malas."});
 m.sit.turns=[
  ["Good morning. Do you have anything in your pockets?",["No, I have nothing in them.","No, I don't have nothing in them.","No, I have anything in them."],"Use only one negative: I have nothing, or I don't have anything."],
  ["Is everything in this suitcase yours?",["Yes, everything is mine.","Yes, everything are mine.","Yes, all the thing is mine."],"Everything takes a singular verb: everything is."],
  ["Do you have any food in your bag?",["No, I don't have anything to eat.","No, I don't have nothing to eat.","No, I not have anything to eat."],"The verb is negative, so use anything."],
  ["Did anyone give you a bag to carry?",["No, nobody gave me a bag.","No, nobody didn't give me a bag.","No, anybody gave me a bag."],"Nobody is already negative, so the verb is positive."]];
 GRSET(id,"Anything, nothing, everything · answer short",{t:A,use:"Use any- in questions and after a negative verb. Use no- with a positive verb. Use every- for all the things, people or places.",pt:"Em português dizemos “não temos nada”, com dois negativos. Em inglês, use só um: We have nothing ou We don't have anything. Everything e everybody levam o verbo no singular: Everything is here.",
  form:[["things","Do you have anything to declare? No, nothing."],["people","Did anyone help you? No, nobody."],["places","We didn't go anywhere."],["all","Everything is in this suitcase."],["✗","We don't have nothing. Everything are here."]],ex:["Is everything in these trays yours?","There isn't anything dangerous in it.","No, nobody. We packed everything at the hotel."],bad:["We don't have nothing to declare.","We don't have anything to declare."],warn:["Luggage has no plural. Say How much luggage? or How many **bags**?"]});
 GRMOVE(id,A,0);
 GRADD(id,1,{t:Q,use:"When the answer starts with a preposition, the question ends with it: With Carol. Who are you staying with?",pt:"Em português, a preposição abre a pergunta: “Com quem você vai ficar?”. Em inglês, ela vai para o fim: Who are you staying with? A ordem da pergunta não muda.",
  form:[["from","Where are you coming from?"],["with","Who did you travel with?"],["for (reason)","What are you here for?"],["to, about, at","Who is she talking to?"],["✗","With who you are staying? Who are you staying?"]],ex:["Where are you coming from?","Who are you staying with?","What are you here for?"],bad:["With who you are staying?","Who are you staying with?"]},null);
 I.grN=1;I.who="Security officer";I.name="Zara";
 I.conv=[
  ["them","Hello! Is **everything** in these trays yours?","Olá! Tudo nestas bandejas é de vocês?"],
  ["me","Yes, **everything**. The pink backpack is my daughter's.","Sim, tudo. A mochila rosa é da minha filha."],
  ["them","OK. Do you have **anything** in your pockets?","Certo. Você tem alguma coisa nos bolsos?"],
  ["me","No, **nothing**. My phone is in the tray.","Não, nada. O meu celular está na bandeja."],
  ["them","Good. Did **anyone** give you **anything** for this flight?","Ótimo. Alguém deu alguma coisa para vocês levarem neste voo?"],
  ["me","No, **nobody**. We packed **everything** at the hotel this morning.","Não, ninguém. Fizemos todas as malas no hotel hoje de manhã."],
  ["them","The machine can see a strange thing in the pink backpack. Can I open it?","A máquina está vendo uma coisa estranha na mochila rosa. Posso abrir?"],
  ["me","Of course. But there isn't **anything** dangerous in it.","Claro. Mas não tem nada perigoso aí dentro."],
  ["them","Well, this bottle of water can't go on the plane.","Bom, esta garrafa de água não pode ir no avião."],
  ["me","Oh, I'm sorry! Lara, drink it now, please.","Ah, desculpe! Lara, beba agora, por favor."],
  ["them","And… oh! Why is this green thing moving?","E… opa! Por que esta coisa verde está se mexendo?"],
  ["me","Don't worry! That's Rex, her toy dinosaur. He walks and sings!","Não se preocupe! É o Rex, o dinossauro de brinquedo dela. Ele anda e canta!"],
  ["them","Ha ha! Well, Rex has **nothing** to hide. **Everything** is fine!","Haha! Bom, o Rex não tem nada a esconder. Está tudo certo!"],
  ["me","Thank you! Come on, you two. We have a plane to catch!","Obrigado(a)! Vamos, vocês dois. Temos um avião para pegar!"]];
 I.brk=[0,4,8,10];I.ans=[-1,3,6,12];
 I.convQs=[
  ["What is happening in this conversation?",["Someone is checking your bags.","Someone is looking for a lost bag.","Someone is selling you a toy."],"gist","You are at security, and the officer looks in your trays and in the backpack."],
  ["Who is travelling with you?",["Your child.","Your boss.","Nobody."],"inference","The pink backpack is your daughter's, so she is with you."],
  ["Why does Zara want to open the backpack?",["She isn't sure what's inside.","She thinks it's very heavy.","She needs to put a bottle in it."],"inference","The machine can see a strange thing, and she wants to know what it is."],
  ["Why does Zara laugh at the end?",["The strange thing is only a toy.","Lara drinks the water very fast.","You're afraid of the dinosaur."],"inference","The green thing is Rex, a toy that walks and sings."]];
 I.text={genre:I.text.genre,title:"📱 Message to Grandma",body:"Hi Grandma! We're at the gate in London, and our plane to Los Angeles leaves in an hour. Don't worry, **nothing** is wrong! Security was funny. **Nobody** knew what was moving in Lara's backpack. It was Rex! **Everyone** laughed, and the officer took a photo with him. Lara didn't eat **anything** this morning, so now she's having a giant sandwich. I didn't buy **anything**, because **everything** in the shops is expensive. Before we land, we need to write about our food on a form. We only have your cookies, and we're going to eat them all on the plane. So we'll have **nothing** to declare! Love you!",
  pt:"Oi, vó! Estamos no portão em Londres, e o nosso avião para Los Angeles sai daqui a uma hora. Não se preocupe, não tem nada errado! A segurança foi engraçada. Ninguém sabia o que estava se mexendo na mochila da Lara. Era o Rex! Todo mundo riu, e a agente tirou uma foto com ele. A Lara não comeu nada hoje de manhã, então agora está comendo um sanduíche gigante. Eu não comprei nada, porque tudo nas lojas é caro. Antes de pousar, precisamos escrever sobre a nossa comida num formulário. Só temos os seus biscoitos, e vamos comer todos no avião. Então não vamos ter nada a declarar! Te amo!"};
 I.textQs=[
  ["Why is the writer sending this message?",["To tell a relative about the trip.","To ask Grandma for more cookies.","To say that the plane is late."],"gist","The message gives Grandma the news: security, food and the next flight."],
  ["Why is Lara so hungry?",["She had no breakfast.","She doesn't like sandwiches.","Rex ate her food."],"inference","She didn't eat anything in the morning."],
  ["The officer was angry about Rex.",["False","True","The text doesn't say"],"tfng","Everyone laughed, and the officer took a photo with Rex."],
  ["Why is there going to be nothing to declare?",["The cookies won't get to Los Angeles.","Food is not a problem at customs.","Grandma is going to keep the cookies."],"inference","They're going to eat all the cookies on the plane."]];
 I.l2={who:"Immigration officer",name:"Officer Ruiz",
  sit:{t:"Passport control in Los Angeles",en:"You land in Los Angeles with your daughter, Lara. An officer checks your passports and asks a lot of questions.",pt:"Você chega a Los Angeles com a sua filha, Lara. Um agente confere os passaportes e faz muitas perguntas.",pic:"🛂🌴🦖"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["It was late, and there was ___ at the hotel desk.",["nobody","anybody","anything"],"recall","The verb is positive, so use nobody."],
   ["I'm not hungry. I don't want ___, thanks.",["anything","nothing","nobody"],"recall","Don't is already negative, so use anything."],
   ["___ in this shop is old: the chairs, the lamps, the books.",["Everything","Nothing","Everyone"],"recall","Everything means all the things."],
   ["Nobody ___ the way to the beach.",["knew","didn't know","not knew"],"recall","Nobody is already negative, so the verb is positive."]],
  conv:[
   ["them","Good afternoon. Passports, please. **Where** are you coming **from**?","Boa tarde. Passaportes, por favor. De onde vocês estão vindo?"],
   ["me","From London. We live in Brazil, but we spent a week there.","De Londres. Moramos no Brasil, mas passamos uma semana lá."],
   ["them","OK. And **who** are you travelling **with**?","Certo. E com quem você está viajando?"],
   ["me","With my daughter, Lara. She's eight.","Com a minha filha, Lara. Ela tem oito anos."],
   ["them","Hi, Lara! So, what's the purpose of your visit?","Oi, Lara! Então, qual é o propósito da sua visita?"],
   ["me","Sorry, could you repeat that?","Desculpe, pode repetir?"],
   ["them","Sure. **What** are you here **for**? Work or vacation?","Claro. Vocês estão aqui para quê? Trabalho ou férias?"],
   ["me","Oh! Vacation. We're going to stay for two weeks.","Ah! Férias. Vamos ficar duas semanas."],
   ["them","Great. And **who** are you staying **with**?","Ótimo. E com quem vocês vão ficar?"],
   ["me","With my friend Carol. We're going to sleep in her living room!","Com a minha amiga Carol. Vamos dormir na sala dela!"],
   ["them","**Where** do you know her **from**?","De onde você conhece a Carol?"],
   ["me","From school. We sat next to each other for five years.","Da escola. A gente se sentou lado a lado por cinco anos."],
   ["them","Nice! One last question. **Who** is Lara talking **to**?","Que legal! Uma última pergunta. Com quem a Lara está falando?"],
   ["me","To Rex, her dinosaur. He wants a stamp too!","Com o Rex, o dinossauro dela. Ele também quer um carimbo!"]],
  brk:[0,4,8,12],ans:[-1,1,6,11],
  convQs:[
   ["What does the officer want to know?",["The reasons for your trip.","The problems on your flight.","The price of your hotel."],"gist","He asks where you were, who you are with and why you are there."],
   ["You and Lara live in London.",["False","True","The text doesn't say"],"tfng","You live in Brazil. You only spent a week in London."],
   ["Why does the officer ask the same thing in another way?",["You didn't understand him.","You gave him a wrong answer.","Lara was making a noise."],"inference","You asked him to repeat the question, so he used easy words."],
   ["Who is Carol?",["An old classmate of yours.","A teacher at Lara's school.","The owner of a hotel."],"paraphrase","You know her from school, and you sat next to each other."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: Meet a new person",prodTitle:["Start a conversation on a plane","Comece uma conversa no avião"],
  prodIntro:["You're on a long flight, and the person next to you is friendly. Write 3 questions.","Você está num voo longo, e a pessoa do seu lado é simpática. Escreva 3 perguntas."],
  prodDone:["Real task: you started a conversation with a traveller","Tarefa real: você puxou conversa com um viajante"],prodUnit:["questions","perguntas"],
  prod:[["Ask about the place the person comes from. End with from.","Pergunte de onde a pessoa vem. Termine com from.","Which city are you from?"],
   ["Ask about the other people on the trip. End with with.","Pergunte com quem a pessoa viaja ou vai ficar. Termine com with.","Who are you travelling with?"],
   ["Ask one more question. End with to, for, about, in or at.","Faça mais uma pergunta. Termine com to, for, about, in ou at.","What is your book about?"]],
  need:[["\\b(where|which|what|who)\\b.*\\bfrom\\b","Start with where or which, and end with from: Which city are you from?","Comece com where ou which e termine com from: Which city are you from?"],
   ["\\b(who|whom|what|which)\\b.*\\bwith\\b","Start with who, and end with with: Who are you travelling with?","Comece com who e termine com with: Who are you travelling with?"],
   ["\\b(who|what|which|where|whose)\\b.*\\b(to|for|about|in|at|of|on|from|with|like|by|near)\\b(\\s+(\\w+\\s*){1,3})?\\s*[?.!]*\\s*$","Leave the preposition at the end: What is your book about?","Deixe a preposição no fim: What is your book about?"]],
  checks:[["^\\s*(and\\s+|so,?\\s+)?(with|from|to|for|about|at|in|of)\\s+(who|what|where|which)\\b","In conversation, put the preposition at the end: Who are you travelling with?","Na conversa, coloque a preposição no fim: Who are you travelling with?"],
   ["\\b(who|what|where)\\s+(you|he|she|they|we)\\s+(are|is|do|did|come|comes|live|lives|work|works|travel|stay)\\b","In a question, are, do or did comes before the person: Who are you travelling with?","Na pergunta, are, do ou did vem antes da pessoa: Who are you travelling with?"],
   ["\\bwhere\\s+(do|does)\\s+(you|he|she|they)\\s+from\\b","Say Where are you from? or Where do you come from?","Diga Where are you from? ou Where do you come from?"],
   ["\\bwho\\s+are\\s+you\\s+(travelling|traveling|staying|flying|going)\\s*\\?","Don't forget with at the end: Who are you staying with?","Não esqueça o with no fim: Who are you staying with?"]],
  prac:[
   ["Who are you going to have lunch ___? — With my boss.",["with","for","of"],"grammar","The answer is with my boss, so the question ends with with."],
   ["What ___ for? — My keys. I can't find them.",["are you looking","you are looking","do you looking"],"grammar","In a question, are comes before you."],
   ["Which question is right?",["Where does this cheese come from?","From where this cheese comes?","Where does this cheese come?"],"grammar","The question starts with where and ends with from."],
   ["Who did you give the tickets ___?",["to","of","at"],"grammar","You give something to a person, so the question ends with to."],
   ["What are your kids afraid ___? — The dark.",["of","with","for"],"grammar","We say afraid of the dark, so the question ends with of."],
   ["I have the tickets! We ___ fly to Chile in July.",["'re going to","going to","'re go to"],"grammar","It's a plan, so use are + going to + verb."],
   ["This bag is heavy! — Give it to me. ___ it for you.",["I'll carry","I carrying","I'll to carry"],"grammar","You offer to help now, so use I'll + verb."]],
  cans:[["I can answer the officer: From London. With my daughter.","Eu sei responder ao agente: From London. With my daughter."],["I can ask questions with the preposition at the end: Who are you staying with?","Eu sei fazer perguntas com a preposição no fim: Who are you staying with?"],["I can ask for help when I don't understand: Sorry, could you repeat that?","Eu sei pedir ajuda quando não entendo: Sorry, could you repeat that?"]]};
 I.l2.nuEx[Q]=["Where are you coming from?","Who are you staying with?","What are you here for?"];
 GR[id].qc=[["We have ___ to declare.",["nothing","anything","nobody"]],["Everybody ___ a seat near the window.",["wants","want","wanting"]],["Who are you waiting ___? — My sister.",["for","to","of"]],["Where ___ from?",["is your friend","your friend is","does your friend"]]];
 XA.par(id,[
  [[["**any-**: questions, and after a negative verb.",["Do you have **anything** in your pockets?","I don't have **anything** sharp."]],["**no-**: with a positive verb.",["We have **nothing** to declare.","**Nobody** gave us a bag."]],["**every-**: all of them, with a singular verb.",["**Everything** is in this suitcase.","**Everyone** was very kind."]]],
   {tips:["Use only one negative: nothing, or not + anything.","-one and -body are for people, -thing is for things and -where is for places.","Everything, everybody, nothing and nobody take a singular verb."],tl:[["Não temos nada a declarar.","We have nothing to declare."],["Alguém ajudou você?","Did anyone help you?"],["Tudo isso é seu?","Is everything yours?"]],note:"Portuguese uses two negatives: “não temos nada”. English uses only one. You can make the verb negative, or use nothing."},
   "One NO is enough: we have NOTHING, or we DON'T have anything.","anything,nothing,everything,anyone,nobody,everyone",["nada|nothing","Alguém|anyone","Tudo|everything"]],
  [[["**who… with / to / for?** People.",["**Who** are you staying **with**?","**Who** is she talking **to**?"]],["**where… from?** The place.",["**Where** are you coming **from**?","**Which** city are you **from**?"]],["**what… for?** The reason.",["**What** are you here **for**?","**What** is this key **for**?"]]],
   {tips:["Think of the answer: With Carol. Then put with at the end of the question.","Are, do or did comes before the person, as in every question.","Don't lose the preposition: Who are you staying with?"],tl:[["Com quem você vai ficar?","Who are you staying with?"],["De onde você está vindo?","Where are you coming from?"],["Para que serve esta chave?","What is this key for?"]],note:"Portuguese starts with the preposition: “Com quem?”, “De onde?”. In English conversation, the preposition goes to the end."},
   "In English, the little word waits at the END: Who are you staying WITH?","who,where,what,with,from,for,to",["Com quem|Who,with","De onde|Where,from","Para que|What,for"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:y("Everything")+' in the trays '+r("is")+' yours. '+y("Nobody")+' '+r("gave")+' you a bag, and you '+r("don't have")+' '+y("anything")+' dangerous. But a green thing '+r("is moving")+' in the pink backpack! The officer '+r("opens")+' it. It\'s only Rex, and he '+r("has")+' '+y("nothing")+' to hide.',
  leg:leg("Pink = the verbs in the story","Yellow = all, zero, or any"),
  rule:"Use only one negative: We have nothing, or We don't have anything.",
  uses:[{n:"Ask with any-",v:{s:[["Do you have","v"],["anything","k"],["in your pockets?","n"]]},u:"Use anything for things, anyone for people, anywhere for places.",e:"[Did] **anyone** [help] you?"},
   {n:"One negative only",v:{two:[["have","**nothing**",1],["don’t have","**anything**",1]]},u:"The verb or the word is negative, never the two.",e:"We [have] **nothing** to declare."},
   {n:"All of them",v:{s:[["everything · everyone","k"],["is","v"]],note:"✗ Everything are"},u:"There are many, but the verb is singular.",e:"**Everything** [is] in this suitcase."}],
  pt:"Não temos nada = We have nothing / We don't have anything · Tudo é meu = Everything is mine",
  bad:["We don't have nothing to declare.",'We don\'t have '+y("anything")+' to declare.'],
  tip:'In Portuguese, “não temos nada” has two negatives. In English, use only one. After don\'t, say '+y("anything")+': We don\'t have '+y("anything")+'.',
  qs:[["I didn't put ___ in this box.",["anything","nothing","nobody"]],["Everyone ___ tired after the trip.",["was","were","be"]],["What was the problem in the story?",["A toy was moving.","A bag was lost.","A tray was dirty."]]],
  ptx:{rule:"Use só uma negativa: We have nothing ou We don't have anything.",n:["Pergunte com any-","Só uma negativa","Todos, tudo"],u:["Use anything para coisas, anyone para pessoas, anywhere para lugares.","Ou o verbo é negativo, ou a palavra. Nunca os dois.","São muitos, mas o verbo fica no singular."],note:[null,null,"✗ Everything are"],
   leg:leg("Rosa = os verbos da história","Amarelo = tudo, nada ou algum"),
   tip:'Em português, “não temos nada” tem duas negativas. Em inglês, use só uma. Depois de don\'t, diga '+y("anything")+': We don\'t have '+y("anything")+'.'}};
 GSL[id][Q]={
  story:'The officer '+r("has")+' a lot of questions. '+y("Where")+' are you coming '+y("from")+'? '+y("Who")+' are you staying '+y("with")+'? You '+r("answer")+' them all. Then he '+r("looks")+' at Lara. '+y("Who")+' is she talking '+y("to")+'? It\'s Rex, and he '+r("wants")+' a stamp!',
  leg:leg("Pink = the other verbs in the story","Yellow = the first and the last word"),
  rule:"Start with who, what or where, and leave the preposition at the end.",
  uses:[{n:"Think of the answer",v:{two:[["answer","**with** Carol",1],["question","Who are you staying **with**?",1]]},u:"The preposition of the answer goes to the end.",e:"**Who** [are] you [staying] **with**? With Carol."},
   {n:"What … for?",v:{s:[["What","k"],["are you here","v"],["for?","k"]]},u:"It asks about the reason, like why.",e:"**What** [is] this key **for**? It opens my suitcase."},
   {n:"The order stays the same",v:{s:[["Who","k"],["did","v"],["you","n"],["travel","v"],["with?","k"]],note:"✗ Who you travelled with?"},u:"Put are, do or did before the person.",e:"**Which hotel** [did] you [stay] **at**?"}],
  pt:"Com quem você vai ficar? = Who are you staying with? · De onde você é? = Where are you from?",
  bad:["With who you are staying?",'Who are you staying '+y("with")+'?'],
  tip:'Portuguese starts with the preposition: “Com quem?”, “De onde?”. In English, it waits at the end: Who are you staying '+y("with")+'? Where are you '+y("from")+'?',
  qs:[["Who ___ to on the phone?",["is she talking","she is talking","does she talking"]],["What are you waiting ___? — The bus to the beach.",["for","of","at"]],["Who is Lara talking to in the story?",["A toy.","A friend from school.","The officer."]]],
  ptx:{rule:"Comece com who, what ou where e deixe a preposição no fim.",n:["Pense na resposta","What … for?","A ordem não muda"],u:["A preposição da resposta vai para o fim da pergunta.","Pergunta o motivo, como why.","Coloque are, do ou did antes da pessoa."],note:[null,null,"✗ Who you travelled with?"],two:[["resposta","pergunta"],null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = a primeira e a última palavra"),
   tip:'Em português, a preposição vem primeiro: “Com quem?”, “De onde?”. Em inglês, ela espera no fim: Who are you staying '+y("with")+'? Where are you '+y("from")+'?'}};
 GXWHY[id]=[{x:["We don't have nothing to declare","Everything are here"],pt:["[Não] temos [nada] a declarar.","[Tudo está] aqui."],en:["We have [nothing] to declare.","[Everything is] here."],tip:"Use só uma negativa. Everything leva o verbo no singular."},
  {x:["With who you are staying?","From where you are?"],pt:["[Com quem] você vai ficar?","[De onde] você é?"],en:["[Who] are you staying [with]?","[Where] are you [from]?"],tip:"A preposição vai para o fim da pergunta."},
  {x:["This bus goes to the airport?","She no speaks Spanish"],pt:["Esse ônibus vai para o aeroporto?","Ela [não] fala espanhol."],en:["[Does] this bus [go] to the airport?","She [doesn't speak] Spanish."],tip:"Com does e doesn't, o verbo perde o -s."}];
 EXP[id]=["c|Do you have anything to declare?|the officer asks about special things in your bags|Você tem algo a declarar?|Do you have anything to declare? — No, nothing.","c|nothing to hide|no secrets|nada a esconder|Open my bag, please. I have nothing to hide.","c|Everything is fine.|there are no problems|Está tudo certo.|Don't worry, Mum. Everything is fine.","c|I have a plane to catch.|you need to go now, because your flight leaves soon|Tenho um avião para pegar.|Sorry, I can't talk now. I have a plane to catch."].concat(EXP[id],["c|What are you here for?|you ask about the reason for a visit|Você está aqui para quê?|What are you here for? — Vacation.","c|anything else|one more thing|mais alguma coisa|Do you need anything else? — No, thanks.","c|the purpose of your visit|the reason why you are in the country|o propósito da sua visita|What's the purpose of your visit? — Tourism."]);
 EXP[id]=EXP[id].map(function(x){return x.replace(/traveling/g,"travelling")});
 WV[id]=WV[id].concat(["🛃|customs|alfândega|where an officer asks about the things in your bags","📥|tray|bandeja|you put your things in it at security"]);
 m.build=["Do you have anything to declare?","No, we have nothing to declare.","I have everything in this backpack.","Nobody is waiting at the gate."];
 XA.race(id,["What's the purpose of your visit?","We're staying for two weeks.","Sorry, could you repeat that?","My wife doesn't eat meat.","Does this bus go to the airport?","Where is baggage claim?","Can I have a window seat?","How much is a taxi to the hotel?","Our daughter speaks English very well."]);
 XA.out(id,/^Do you have ___ to declare\?|^Is ___ in this bag yours|^Is ___ traveling|^Is anyone traveling|too many clothes/);
 m.speed.push(["Is anyone travelling with you?",1],["Who are you travelling?",0,"Who are you travelling with?"]);
 m.quiz[0][2]="With my husband, use doesn't + verb.";m.quiz[1][2]="This bus is one thing, so the question starts with does.";m.quiz[2][2]="After doesn't, the verb has no -s.";m.quiz[3][2]="Luggage has no plural, so count the bags.";m.quiz[4][2]="When you don't understand, ask again. Don't just say yes.";m.quiz[6][2]="The aisle is the space where people walk on a plane.";m.quiz[7][2]="A layover is a stop between two flights.";
 m.quiz.unshift(["Sorry, I don't have ___ to write with. Do you have a pen?",["anything","nothing","anybody"],"Don't is already negative, so use anything."],["___ took my seat, so I can sit by the window!",["Nobody","Anybody","Nothing"],"Nobody means no person, and the verb is positive."]);
 m.quiz.push(["Who are you flying ___? — With my grandparents.",["with","for","to"],"The answer is with my grandparents, so the question ends with with."]);
 CAN[id]="answer the officers' questions at the airport";PTX_CAN[id]="Eu consigo responder às perguntas dos agentes no aeroporto.";
 PTX_LS[id]={
  l1:{sit:{t:"A segurança do aeroporto"},convQs:[
   ["O que está acontecendo nesta conversa?",["Alguém está conferindo as suas malas.","Alguém está procurando uma mala perdida.","Alguém está vendendo um brinquedo para você."],"Você está na segurança, e a agente olha as bandejas e a mochila."],
   ["Quem está viajando com você?",["A sua filha.","O seu chefe.","Ninguém."],"A mochila rosa é da sua filha, então ela está com você."],
   ["Por que a Zara quer abrir a mochila?",["Ela não tem certeza do que tem dentro.","Ela acha que é muito pesada.","Ela precisa colocar uma garrafa nela."],"A máquina mostra uma coisa estranha, e ela quer saber o que é."],
   ["Por que a Zara ri no final?",["A coisa estranha é só um brinquedo.","A Lara bebe a água muito rápido.","Você tem medo do dinossauro."],"A coisa verde é o Rex, um brinquedo que anda e canta."]],
   textQs:[
   ["Por que a pessoa está mandando esta mensagem?",["Para contar da viagem a alguém da família.","Para pedir mais biscoitos para a avó.","Para dizer que o avião está atrasado."],"A mensagem dá notícias para a avó: a segurança, a comida e o próximo voo."],
   ["Por que a Lara está com tanta fome?",["Ela não tomou café da manhã.","Ela não gosta de sanduíche.","O Rex comeu a comida dela."],"Ela não comeu nada de manhã."],
   ["A agente ficou brava por causa do Rex.",["Falso","Verdadeiro","O texto não diz"],"Todo mundo riu, e a agente tirou uma foto com o Rex."],
   ["Por que eles não vão ter nada a declarar?",["Os biscoitos não vão chegar a Los Angeles.","Comida não é problema na alfândega.","A avó vai ficar com os biscoitos."],"Eles vão comer todos os biscoitos no avião."]]},
  l2:{sit:{t:"A imigração em Los Angeles"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Perguntas que terminam com preposição: Who are you staying with?",prodStep:"Sua vez: conheça uma pessoa nova",
   warm:[[null,null,"O verbo é positivo, então use nobody."],[null,null,"Don't já é negativo, então use anything."],[null,null,"Everything quer dizer todas as coisas."],[null,null,"Nobody já é negativo, então o verbo fica positivo."]],
   convQs:[
   ["O que o agente quer saber?",["Os motivos da sua viagem.","Os problemas do seu voo.","O preço do seu hotel."],"Ele pergunta onde você estava, com quem você está e por que você foi para lá."],
   ["Você e a Lara moram em Londres.",["Falso","Verdadeiro","O texto não diz"],"Vocês moram no Brasil. Só passaram uma semana em Londres."],
   ["Por que o agente pergunta a mesma coisa de outro jeito?",["Você não entendeu o que ele disse.","Você deu uma resposta errada.","A Lara estava fazendo barulho."],"Você pediu para ele repetir, então ele usou palavras fáceis."],
   ["Quem é a Carol?",["Uma antiga colega de turma sua.","Uma professora da escola da Lara.","A dona de um hotel."],"Você conhece a Carol da escola, e vocês se sentavam lado a lado."]],
   prac:[[null,null,"A resposta é with my boss, então a pergunta termina com with."],[null,null,"Na pergunta, are vem antes de you."],["Qual pergunta está certa?",null,"A pergunta começa com where e termina com from."],[null,null,"Você dá uma coisa para alguém (to), então a pergunta termina com to."],[null,null,"Ter medo do escuro é afraid of the dark, então a pergunta termina com of."],[null,null,"É um plano, então use are + going to + verbo."],[null,null,"Você oferece ajuda agora, então use I'll + verbo."]]}};
 LESSON_GAME[id]=["zap","cross"];
})();

/* ---------- Market (A2, after a2-3): 1 containers · 2 where can I find…? how much…? ---------- */
(function(){
 var id="market",m=mod(id),I=INPUT2[id],A="Containers and quantities",Q="Where can I find…? · How much is / are…?",y=XA.y,r=XA.r,leg=XA.leg;
 m.g="A bottle of, a carton of · Where can I find…?";
 Object.assign(m.sit,{t:"Two cans of condensed milk",who:"Store clerk",pic:"🛒🥫🍫",en:"You're staying in the US, and you want to make brigadeiros for your new friends. You take your shopping list to FreshMart.",pt:"Você está passando um tempo nos EUA e quer fazer brigadeiros para os seus novos amigos. Você leva a sua lista de compras ao FreshMart."});
 m.sit.turns=[
  ["Hi! What do you need today?",["I need two cans of condensed milk.","I need two can of condensed milk.","I need two cans condensed milk."],"Put the container in the plural and use of: two cans of milk."],
  ["Sure. Do you want a gallon of milk too?",["No, thanks. A small carton is OK.","No, thanks. A carton small is OK.","No, thanks. A small cartons is OK."],"The adjective comes before the container: a small carton."],
  ["And what about bread?",["Yes, two loaves of bread, please.","Yes, two loafs of bread, please.","Yes, two loaves of breads, please."],"One loaf, two loaves. Bread has no plural."],
  ["Your total is $12. Paper or plastic?",["Paper, please. Can I pay by card?","Of paper, please. I can pay by card?","Paper, please. Can I to pay by card?"],"The cashier is asking about your bag. Then ask with Can I + verb."]];
 I.grN=1;
 I.conv=[
  ["them","Hi! Can I help you?","Oi! Posso ajudar?"],
  ["me","Yes, please! I'm making brigadeiros for my friends. They're Brazilian chocolate balls.","Sim, por favor! Vou fazer brigadeiros para os meus amigos. São bolinhas de chocolate brasileiras."],
  ["them","Mmm! I love chocolate. What do you need?","Hum! Eu adoro chocolate. Do que você precisa?"],
  ["me","First, **two cans of** condensed milk. Do you know it?","Primeiro, duas latas de leite condensado. Você conhece?"],
  ["them","Of course! I put it in my coffee. And what else?","Claro! Eu ponho no meu café. E o que mais?"],
  ["me","**A box of** cocoa powder, and **a small piece of** butter.","Uma caixa de cacau em pó e um pedacinho de manteiga."],
  ["them","Sorry, we don't sell one piece. You have to buy **a pack of** four.","Desculpe, não vendemos um pedaço só. Você tem que comprar um pacote com quatro."],
  ["me","Four! What can I do with all that butter?","Quatro! O que eu faço com tanta manteiga?"],
  ["them","Breakfast! You should get **a loaf of** bread and **a gallon of** milk too.","Café da manhã! Você deveria levar um pão de forma e um galão de leite também."],
  ["me","**A gallon of** milk? That's almost four litres! I'm not a football team!","Um galão de leite? São quase quatro litros! Eu não sou um time de futebol!"],
  ["them","Ha ha! OK, **a small carton of** milk, then. And **a jar of** honey?","Haha! Tá bom, uma caixinha de leite, então. E um pote de mel?"],
  ["me","Stop, Dana! I only wanted to make a dessert!","Pare, Dana! Eu só queria fazer uma sobremesa!"],
  ["them","And now you have breakfast too! Here, take a cart.","E agora você tem o café da manhã também! Tome, pegue um carrinho."],
  ["me","You're very good at your job!","Você é muito boa no que faz!"]];
 I.brk=[0,3,7,10];I.ans=[-1,6,9,12];
 I.convQs=[
  ["What are you doing in the store?",["Buying food for a recipe.","Teaching Dana to cook.","Having breakfast with friends."],"gist","You need condensed milk, cocoa and butter for your brigadeiros."],
  ["What is the problem with the butter?",["You don't need a lot of it.","You can't find it in the store.","You think it's very old."],"inference","You want only a small piece, but the store sells a pack of four."],
  ["Why do you say “I'm not a football team”?",["A gallon is a lot for you.","You don't like milk very much.","You never play any sports."],"inference","A gallon is almost four litres. That's milk for many people."],
  ["Why is Dana good at her job?",["You buy more than you wanted.","She knows a lot of recipes.","She gives you a special price."],"inference","You came for a dessert, and now you have food for breakfast too."]];
 I.text={genre:I.text.genre,title:I.text.title,body:"★★★★☆ I went to FreshMart on Saturday, because I wanted to make breakfast for my neighbours. The store is huge, and the staff are great. A clerk helped me with my list: **a carton of** eggs, **a jar of** honey, **two loaves of** bread and **a bag of** apples. The bakery is amazing, and the bread was warm! There is only one problem: everything is very big. I wanted **a small bottle of** juice, and they only had gallons. I also bought **a box of** cereal, and now I have breakfast for three months! One tip: you shouldn't go there when you're hungry. I ate **a whole bar of** chocolate in the car.",
  pt:"★★★★☆ Fui ao FreshMart no sábado porque queria fazer um café da manhã para os meus vizinhos. A loja é enorme, e os funcionários são ótimos. Uma atendente me ajudou com a lista: uma caixa de ovos, um pote de mel, dois pães de forma e um saco de maçãs. A padaria é incrível, e o pão estava quentinho! Só tem um problema: tudo é muito grande. Eu queria uma garrafa pequena de suco, e eles só tinham galões. Também comprei uma caixa de cereal, e agora tenho café da manhã para três meses! Uma dica: você não deveria ir lá com fome. Eu comi uma barra inteira de chocolate no carro."};
 I.textQs=[
  ["What is the review about?",["A customer's visit to a store.","A clerk's first day at work.","A recipe for a big breakfast."],"gist","The writer went shopping and gives an opinion about the store."],
  ["What does the writer think of the people who work there?",["They are really helpful.","They are too busy to help.","They don't know the store."],"feeling","The staff are great, and a clerk helped with the list."],
  ["Why does the writer give four stars and not five?",["There are no small sizes.","The bread wasn't fresh.","The store is far away."],"inference","The one problem is that everything is very big."],
  ["What happened after the shopping?",["The writer ate something sweet.","The writer lost the apples.","The neighbours ate the chocolate."],"inference","The writer ate a whole bar of chocolate in the car."]];
 I.l2={who:"Store clerk",name:"Dana",
  sit:{t:"Shopping for a picnic",en:"A week later, you're back at FreshMart. You're going to have a picnic in the park with your friends, and you don't want to spend a lot of money.",pt:"Uma semana depois, você volta ao FreshMart. Você vai fazer um piquenique no parque com os amigos e não quer gastar muito.",pic:"🧺🍑🧊"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["We ate two ___ of bread at the party!",["loaves","loafs","loaf"],"recall","One loaf, two loaves."],
   ["Can you open this jar ___ olives for me?",["of","from","with"],"recall","Use of between the container and the food: a jar of olives."],
   ["My sister bought three ___ of soup.",["cans","can","canned"],"recall","Three is plural, so say cans."],
   ["There was a small ___ of soap in the bathroom.",["bar","loaf","slice"],"recall","Soap comes in bars, like chocolate."]],
  conv:[
   ["them","Hi again! How were the chocolate balls?","Oi de novo! Como ficaram as bolinhas de chocolate?"],
   ["me","Everybody loved them! Today I'm shopping for a picnic. **Where can I find** paper plates?","Todo mundo adorou! Hoje estou fazendo compras para um piquenique. Onde encontro pratos de papel?"],
   ["them","In aisle 9, next to the napkins.","No corredor 9, ao lado dos guardanapos."],
   ["me","Thanks. And **how much is** the lemonade?","Obrigado(a). E quanto custa a limonada?"],
   ["them","**It's** $3. It's on sale today, so you get two bottles for that price!","Custa 3 dólares. Está em promoção hoje, então você leva duas garrafas por esse preço!"],
   ["me","Great! And **how much are** these strawberries?","Ótimo! E quanto custam estes morangos?"],
   ["them","**They're** $6 a box. They're from a farm near here.","Custam 6 dólares a caixa. São de uma fazenda aqui perto."],
   ["me","Hmm. **How much is** one peach?","Hum. Quanto custa um pêssego?"],
   ["them","**It's** $1.50. Or you can have a bag of four for $5.","Custa 1,50. Ou você pode levar um saco com quatro por 5 dólares."],
   ["me","The bag, please! I can do maths!","O saco, por favor! Eu sei fazer conta!"],
   ["them","Ha ha! Do you need anything else?","Haha! Precisa de mais alguma coisa?"],
   ["me","Yes, one last thing. **Where can I find** ice?","Sim, uma última coisa. Onde encontro gelo?"],
   ["them","In the freezer by the door. But you should take it last. You don't want a bag of water!","No freezer perto da porta. Mas você deveria pegar por último. Você não quer um saco de água!"],
   ["me","Good advice! It's really hot today. Thanks, Dana!","Bom conselho! Está muito quente hoje. Obrigado(a), Dana!"]],
  brk:[0,3,7,10],ans:[-1,4,9,12],
  convQs:[
   ["Why are you at FreshMart today?",["To prepare lunch outdoors.","To take back some bad fruit.","To buy more chocolate for Dana."],"gist","You're buying food and other things for a picnic in the park."],
   ["“On sale” means that the lemonade…",["has a special price.","is new in the store.","is cold and fresh."],"vocab","You get two bottles for $3, so today's price is special."],
   ["Why do you choose the bag of peaches?",["It saves you a dollar.","It comes from a farm.","It's the last bag."],"inference","Four peaches at $1.50 are $6, but the bag is only $5."],
   ["What does Dana say about the ice?",["Get it just before you pay.","Put it in the lemonade bottles.","Buy it on a cold day."],"paraphrase","You should take it last, because it's hot and the ice can become water."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: Ask in the store",prodTitle:["Shop for your own picnic","Faça as compras do seu piquenique"],
  prodIntro:["You're in a supermarket in another country. You need things for a picnic. Write 3 questions to the clerk.","Você está num supermercado em outro país. Precisa de coisas para um piquenique. Escreva 3 perguntas para o atendente."],
  prodDone:["Real task: you asked about places and prices in a store","Tarefa real: você perguntou onde ficam as coisas e quanto custam"],prodUnit:["questions","perguntas"],
  prod:[["Ask where something is, with Where can I find…?","Pergunte onde fica alguma coisa, com Where can I find…?","Where can I find the paper cups?"],
   ["Ask the price of one thing","Pergunte o preço de uma coisa","How much is this watermelon?"],
   ["Ask the price of two or more things","Pergunte o preço de duas ou mais coisas","How much are the strawberries?"]],
  need:[["\\bwhere\\s+(can|could)\\s+(i|we)\\s+(find|get|buy|see)\\b","Use Where can I find…?: Where can I find the paper cups?","Use Where can I find…?: Where can I find the paper cups?"],
   ["\\bhow much\\s*('s|is|does|would|for)\\b|\\bwhat('s|\\s+is)\\s+the\\s+price\\b","For one thing, use How much is…?: How much is this watermelon?","Para uma coisa, use How much is…?: How much is this watermelon?"],
   ["\\bhow much\\s*('re|are|do|would|for)\\b|\\bwhat('s|\\s+is)\\s+the\\s+price\\b","For two or more, use How much are…?: How much are the strawberries?","Para duas ou mais, use How much are…?: How much are the strawberries?"]],
  checks:[["\\bwhere\\s+(i|we)\\s+(can|find)\\b","In a question, can comes before I: Where can I find the eggs?","Na pergunta, can vem antes de I: Where can I find the eggs?"],
   ["\\bcan\\s+(i|we)\\s+(to\\s+\\w+|finding|buying|getting)\\b","After can I, use the verb with no to and no -ing: Where can I find it?","Depois de can I, use o verbo sem to e sem -ing: Where can I find it?"],
   ["\\bhow much\\s+(costs?|the|this|that|these|those|it|they)\\b","Put is or are after How much: How much is this cheese?","Coloque is ou are depois de How much: How much is this cheese?"],
   ["\\bhow much\\s+is\\s+(these|those)\\b","With these and those, use are: How much are these?","Com these e those, use are: How much are these?"],
   ["\\bhow much\\s+are\\s+(this|that|a|an|one)\\b","With one thing, use is: How much is this?","Com uma coisa, use is: How much is this?"],
   ["\\bhow many\\s+(is|are|costs?)\\b","For a price, use How much: How much is it?","Para o preço, use How much: How much is it?"]],
  prac:[
   ["Excuse me, where ___ sun cream?",["can I find","I can find","can I to find"],"grammar","In a question, can comes before I, and find has no to."],
   ["How much ___ these plastic forks?",["are","is","do"],"grammar","These forks are plural, so use are."],
   ["How much ___ this picnic blanket?",["is","are","costs"],"grammar","This blanket is one thing, so use is after how much."],
   ["How much are the cookies? — ___ two dollars.",["They're","They","Their"],"grammar","The cookies are plural, so answer with They're."],
   ["Which question is right?",["How much is a bag of oranges?","How much are a bag of oranges?","How much costs a bag of oranges?"],"grammar","You ask about one bag, so use is."],
   ["You ___ bring a hat. It's very sunny in the park.",["should","should to","have"],"grammar","For advice, use should + verb, with no to."],
   ["We need two ___ of orange juice for the picnic.",["cartons","carton","loaves"],"grammar","Two is plural, and juice comes in cartons."]],
  cans:[["I can ask where things are: Where can I find paper plates?","Eu sei perguntar onde ficam as coisas: Where can I find paper plates?"],["I can ask the price of one thing: How much is the lemonade?","Eu sei perguntar o preço de uma coisa: How much is the lemonade?"],["I can ask the price of two or more things: How much are these strawberries?","Eu sei perguntar o preço de duas ou mais coisas: How much are these strawberries?"]]};
 I.l2.nuEx[Q]=["Where can I find paper plates?","How much is the lemonade?","How much are these strawberries?"];
 GRSET(id,A,{use:"To count food like milk, bread and rice, count the container or the piece, and use of: a carton of milk, two loaves of bread.",pt:"Em inglês, milk, bread e rice não se contam. Conte a embalagem ou o pedaço e use of: a carton of milk, two loaves of bread. O plural vai na embalagem, não na comida.",
  form:[["a can of","two cans of condensed milk"],["a carton of","a small carton of milk"],["a box of, a bag of","a box of cocoa, a bag of rice"],["a jar of, a bottle of","a jar of honey, a bottle of water"],["a loaf of","one loaf of bread, two loaves of bread"],["a bar of, a piece of","a bar of chocolate, a piece of butter"],["✗","two breads, a bottle water"]],ex:["Two cans of condensed milk, please.","You should get a loaf of bread.","A small carton of milk is OK."],bad:["I bought two bottle of water and a bread.","I bought two bottles of water and a loaf of bread."],warn:["Loaf changes in the plural: two **loaves**. A gallon is an American size, almost four litres."]});
 GRSET(id,Q,{use:"Ask Where can I find…? for the place. Ask How much is…? for one thing and How much are…? for two or more.",pt:"Onde encontro…? é Where can I find…?, com can antes de I. Para o preço, use How much is…? com uma coisa e How much are…? com duas ou mais. Não diga How much costs.",
  form:[["the place","Where can I find paper plates?"],["one thing","How much is the lemonade? It's $3."],["two or more","How much are the strawberries? They're $6."],["another way","How much does it cost?"],["✗","Where I can find ice? How much costs the cheese?"]],ex:["Where can I find ice?","How much is one peach?","How much are these strawberries?"],bad:["Where I can find the rice?","Where can I find the rice?"]});
 GR[id].qc=[["I'd like a ___ of chocolate.",["bar","loaf","pair"]],["There are three ___ on the table.",["bottles of water","bottle of waters","bottles water"]],["Where can I ___ the rice?",["find","to find","finding"]],["How much ___ those red apples?",["are","is","costs"]]];
 XA.par(id,[
  [[["**container + of + food**.",["I need **a can of** tuna.","Can I have **a bottle of** water?"]],["The **container** has the plural.",["two **cartons of** milk","three **loaves of** bread"]],["**a piece of**, **a slice of**: a part of it.",["**a small piece of** butter","two **slices of** cheese"]]],
   {tips:["Milk, bread and rice have no plural. Count the container.","One loaf, two loaves.","Don't forget of: a bottle of water."],tl:[["Uma caixa de leite","a carton of milk"],["Um pão de forma","a loaf of bread"],["Duas latas de refrigerante","two cans of soda"],["Uma barra de chocolate","a bar of chocolate"]],note:"Portuguese says “caixa” for milk and for cereal. English has two words: a carton of milk, a box of cereal. Portuguese counts “um pão”, and English counts a loaf of bread."},
   "Milk? Count the CARTON. Bread? Count the LOAF.","bottle,carton,can,jar,box,bag,loaf,loaves,bar,piece",["caixa de leite|carton of milk","pão|loaf of bread","latas|cans","barra|bar"]],
  [[["**Where can I find…?** The place.",["**Where can I find** paper plates?","**Where can I find** ice?"]],["**How much is…?** One thing.",["**How much is** the lemonade?","**It's** $3."]],["**How much are…?** Two or more.",["**How much are** these strawberries?","**They're** $6 a box."]]],
   {tips:["Can comes before I: Where can I find it?","Use is for one thing and are for two or more.","Don't say How much costs. Say How much is it?"],tl:[["Onde encontro os ovos?","Where can I find the eggs?"],["Quanto custam as maçãs?","How much are the apples?"],["Quanto custa este queijo?","How much is this cheese?"]],note:"Portuguese says “Onde encontro?”, and English needs can before I: Where can I find? “Custa” is How much is, and “custam” is How much are."},
   "One thing? How much IS. Two or more? How much ARE.","Where can I find,How much is,How much are",["Onde encontro|Where can I find","Quanto custam|How much are","Quanto custa|How much is"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("want")+' to make brigadeiros, so you '+r("need")+' '+y("two cans of")+' condensed milk and '+y("a box of")+' cocoa. But Dana '+r("has")+' more ideas: '+y("a pack of")+' butter, '+y("a loaf of")+' bread and '+y("a gallon of")+' milk! Now you '+r("need")+' a cart.',
  leg:leg("Pink = the verbs in the story","Yellow = the container + of"),
  rule:"Count the container, not the food, and use of: two cans of milk.",
  uses:[{n:"Container + of",v:{s:[["a can","k"],["of","v"],["tuna","n"]],note:"✗ a can tuna"},u:"Put of between the container and the food.",e:"I [need] **a box of** cocoa."},
   {n:"The plural",v:{two:[["1","a **loaf** of bread",1],["2","two **loaves** of bread",1]]},u:"Only the container changes. Bread has no plural.",e:"We [bought] **two loaves of** bread."},
   {n:"The right container",v:{ic:"🥛 🍯 🍫",cap:"a **carton** of milk, a **jar** of honey, a **bar** of chocolate"},u:"Learn the container and the food together.",e:"Dana [has] **a jar of** honey."}],
  pt:"duas latas de atum = two cans of tuna · um pão de forma = a loaf of bread",
  bad:["I bought a bread and two milk.",'I bought '+y("a loaf of")+' bread and '+y("two cartons of")+' milk.'],
  tip:'In Portuguese, you can count bread: “um pão, dois pães”. In English, you count the loaf: '+y("a loaf of")+' bread, '+y("two loaves of")+' bread.',
  qs:[["Can you buy three ___ for the soup?",["cans of corn","can of corns","cans corn"]],["I put a ___ of jam in your bag.",["jar","loaf","bar"]],["Why do you need a cart in the story?",["You have a lot of things.","The store is very big.","Your bag is broken."]]],
  ptx:{rule:"Conte a embalagem, não a comida, e use of: two cans of milk.",n:["Embalagem + of","O plural","A embalagem certa"],u:["Coloque of entre a embalagem e a comida.","Só a embalagem muda. Bread não tem plural.","Aprenda a embalagem e a comida juntas."],note:["✗ a can tuna",null,null],
   leg:leg("Rosa = os verbos da história","Amarelo = a embalagem + of"),
   tip:'Em português, dá para contar o pão: “um pão, dois pães”. Em inglês, você conta o loaf: '+y("a loaf of")+' bread, '+y("two loaves of")+' bread.'}};
 GSL[id][Q]={
  story:'It '+r("is")+' picnic day! “'+y("Where can I find")+' paper plates?” They '+r("are")+' in aisle 9. “'+y("How much are")+' these strawberries?” They '+r("are")+' $6. “'+y("How much is")+' one peach?” It '+r("is")+' $1.50, but four '+r("are")+' only $5. You '+r("take")+' the bag!',
  leg:leg("Pink = the verbs in the answers and the story","Yellow = how to ask in a store"),
  rule:"Ask Where can I find…? Then How much is…? for one, and How much are…? for more.",
  uses:[{n:"The place",v:{s:[["Where","k"],["can","v"],["I","n"],["find","v"],["ice?","n"]],note:"✗ Where I can find ice?"},u:"Can comes before I, and find has no to.",e:"**Where** [can] I [find] the eggs?"},
   {n:"One thing",v:{s:[["How much","k"],["is","v"],["this cheese?","n"]],note:"✗ How much costs this cheese?"},u:"Use is, and answer with It’s.",e:"**How much** [is] the lemonade? It[’s] $3."},
   {n:"Two or more",v:{s:[["How much","k"],["are","v"],["the peaches?","n"]],note:"✗ How much is the peaches?"},u:"Use are, and answer with They’re.",e:"**How much** [are] the peaches? They[’re] $5."}],
  pt:"Onde encontro gelo? = Where can I find ice? · Quanto custam os morangos? = How much are the strawberries?",
  bad:["How much costs this cheese?",y("How much is")+' this cheese?'],
  tip:'In Portuguese, you ask “Quanto custa?” or “Quanto custam?”. In English, use '+y("is")+' or '+y("are")+': How much '+y("is")+' it? How much '+y("are")+' they?',
  qs:[["How much ___ the paper cups?",["are","is","costs"]],["Where ___ the bread?",["can I find","I can find","can find I"]],["Why do you take the bag in the story?",["It's a good price.","It's very small.","It has strawberries in it."]]],
  ptx:{rule:"Pergunte Where can I find…? Depois, How much is…? para uma coisa e How much are…? para mais.",n:["O lugar","Uma coisa","Duas ou mais"],u:["Can vem antes de I, e find fica sem to.","Use is e responda com It’s.","Use are e responda com They’re."],note:["✗ Where I can find ice?","✗ How much costs this cheese?","✗ How much is the peaches?"],
   leg:leg("Rosa = os verbos das respostas e da história","Amarelo = como perguntar numa loja"),
   tip:'Em português, perguntamos “Quanto custa?” ou “Quanto custam?”. Em inglês, use '+y("is")+' ou '+y("are")+': How much '+y("is")+' it? How much '+y("are")+' they?'}};
 GXWHY[id]=[{x:["a bottle water","a bread"],pt:["uma garrafa [de] água","um [pão]","[dois pães]"],en:["a bottle [of] water","a [loaf of] bread","[two loaves of] bread"],tip:"Use of depois da embalagem. Bread não se conta, então conte o loaf."},
  {x:["Where I find the eggs?","How much costs this cheese?"],pt:["Onde [encontro] os ovos?","Quanto [custa] este queijo?"],en:["Where [can I find] the eggs?","How much [is] this cheese?","How much [are] the apples?"],tip:"Na pergunta, can, is ou are vem antes."}];
 EXP[id]=["c|What do you need?|the clerk asks about your shopping list|Do que você precisa?|What do you need? — A can of tuna, please.","c|What else?|you ask about one more thing|O que mais?|Bread, milk… What else?","c|Is that a lot?|you ask because you don't know the size|Isso é muito?|A gallon of milk? Is that a lot?","c|You're good at your job.|you say this to a person who works well|Você é bom (boa) no que faz.|Thanks for your help. You're good at your job!"].concat(EXP[id].map(function(x){return x.replace("cheaper than usual","with a special price")}),["c|Do you need anything else?|the clerk asks if you want more things|Precisa de mais alguma coisa?|Do you need anything else? — No, that's all."]);
 WV[id]=WV[id].map(function(x){return x.replace("cheaper than usual","with a special price")}).concat(["🧻|napkin|guardanapo|you clean your mouth and hands with it","🏬|aisle|corredor (de loja)|the space between the shelves in a store"]);
 m.build=["There's a jar of honey on the shelf.","I need a carton of milk.","She bought two loaves of bread.","Can I pay by card?"];
 XA.race(id,["Where can I find the milk?","How much is a loaf of bread?"]);
 XA.out(id,/^I bought two milks|^A box of milk|^This honey ___ more|costs more in summer|is enough\.|isn't enough\.|too much for one lemon/);
 XA.opt(id,["How much are the napkins? — ___ $2.|They're|Their|There are","A ___ of cereal.|box|loaf|slice","A ___ of chips (UK: crisps).|bag|bar|loaf","A ___ of chocolate, please.|bar|loaf|pair","I need a ___ of milk.|carton|loaf|bar","Can you buy a ___ of bread?|loaf|bar|jar","A ___ of soap.|bar|loaf|slice","A ___ of jam, please.|jar|loaf|bar"]);
 m.speed.push(["We need two bottle of water.",0,"We need two bottles of water."],["How much are the eggs?",1]);
 m.quiz[0][2]="Milk comes in a carton.";m.quiz[1][2]="A loaf is one whole bread.";m.quiz[2][2]="Chocolate and soap come in bars.";m.quiz[3][2]="After can I, use the verb with no to.";m.quiz[4][2]="Apples are plural, so use are.";m.quiz[5][2]="You pay at the checkout. An aisle is the space between the shelves.";
 m.quiz.push(["My uncle gave us three ___ of honey from his farm.",["jars","jar","loaves"],"Three is plural, and honey comes in jars."],["How much ___ these orange flowers?",["are","is","does"],"These flowers are plural, so use are."]);
 CAN[id]="ask for food in a supermarket and say how much you need";PTX_CAN[id]="Eu consigo pedir comida num supermercado e dizer a quantidade.";
 PTX_LS[id]={
  l1:{sit:{t:"Duas latas de leite condensado"},convQs:[
   ["O que você está fazendo na loja?",["Comprando comida para uma receita.","Ensinando a Dana a cozinhar.","Tomando café da manhã com amigos."],"Você precisa de leite condensado, cacau e manteiga para os brigadeiros."],
   ["Qual é o problema com a manteiga?",["Você não precisa de muita.","Você não acha na loja.","Você acha que está muito velha."],"Você quer só um pedacinho, mas a loja vende um pacote com quatro."],
   ["Por que você diz “I'm not a football team”?",["Um galão é muito para você.","Você não gosta muito de leite.","Você nunca pratica esportes."],"Um galão tem quase quatro litros. É leite para muita gente."],
   ["Por que a Dana é boa no que faz?",["Você compra mais do que queria.","Ela conhece muitas receitas.","Ela faz um preço especial para você."],"Você foi comprar uma sobremesa e agora tem comida para o café da manhã também."]],
   textQs:[
   ["Sobre o que é a avaliação?",["A visita de um cliente a uma loja.","O primeiro dia de trabalho de uma atendente.","Uma receita para um café da manhã grande."],"A pessoa foi fazer compras e dá uma opinião sobre a loja."],
   ["O que a pessoa acha de quem trabalha lá?",["São muito prestativos.","Estão ocupados demais para ajudar.","Não conhecem a loja."],"Os funcionários são ótimos, e uma atendente ajudou com a lista."],
   ["Por que a pessoa dá quatro estrelas, e não cinco?",["Não há tamanhos pequenos.","O pão não estava fresco.","A loja fica longe."],"O único problema é que tudo é muito grande."],
   ["O que aconteceu depois das compras?",["A pessoa comeu uma coisa doce.","A pessoa perdeu as maçãs.","Os vizinhos comeram o chocolate."],"A pessoa comeu uma barra inteira de chocolate no carro."]]},
  l2:{sit:{t:"Compras para um piquenique"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Onde encontro…? Quanto custa…? Quanto custam…?",prodStep:"Sua vez: pergunte na loja",
   warm:[[null,null,"Um loaf, dois loaves."],[null,null,"Use of entre a embalagem e a comida: a jar of olives."],[null,null,"Three é plural, então diga cans."],[null,null,"Soap (sabonete) vem em bars, como o chocolate."]],
   convQs:[
   ["Por que você está no FreshMart hoje?",["Para preparar um almoço ao ar livre.","Para devolver frutas estragadas.","Para comprar mais chocolate para a Dana."],"Você está comprando comida e outras coisas para um piquenique no parque."],
   ["“On sale” quer dizer que a limonada…",["tem um preço especial.","é novidade na loja.","está gelada e fresca."],"Você leva duas garrafas por 3 dólares, então o preço de hoje é especial."],
   ["Por que você escolhe o saco de pêssegos?",["Você economiza um dólar.","Ele vem de uma fazenda.","É o último saco."],"Quatro pêssegos a 1,50 custam 6 dólares, mas o saco custa só 5."],
   ["O que a Dana diz sobre o gelo?",["Pegue logo antes de pagar.","Coloque nas garrafas de limonada.","Compre num dia frio."],"Você deveria pegar por último, porque está quente e o gelo pode virar água."]],
   prac:[[null,null,"Na pergunta, can vem antes de I, e find fica sem to."],[null,null,"These forks está no plural, então use are."],[null,null,"This blanket é uma coisa só, então use is depois de how much."],[null,null,"The cookies está no plural, então responda com They're."],["Qual pergunta está certa?",null,"Você pergunta sobre um saco só, então use is."],[null,null,"Para dar conselho, use should + verbo, sem to."],[null,null,"Two é plural, e suco vem em cartons."]]}};
 LESSON_GAME[id]=["duel","hoops"];
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
})();
