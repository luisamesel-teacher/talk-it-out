/* Old interest modules of B2 and C1 (08/12): Studying abroad, Phone and video calls, Presenting results, Present and persuade. One point per lesson. */
var XB={y:function(s){return '<b class="gsy">'+s+'</b>'},r:function(s){return '<b class="gsr">'+s+'</b>'},
 rows:function(al,L){return '<div class="gsvis" role="img" aria-label="'+al+'" style="grid-template-columns:auto minmax(0,1fr)">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><span>'+x[1]+'</span>'}).join("")+'</div>'},
 /* par = [uses,gx,hook,kw,hlt] of each point, in the order of GR */
 par:function(id,P){[USES,GX,HOOK,KW,HLT].forEach(function(o,k){o[id]=P.map(function(p){return p[k]})})},
 /* takes out old game sentences (list of exact beginnings) */
 out:function(id,L){var hit=function(x){x=typeof x==="string"?x:x.join("|");return L.some(function(s){return x.indexOf(s)===0})},f=function(a){if(a)for(var i=a.length-1;i>=0;i--)if(hit(a[i]))a.splice(i,1)},m=mod(id);
  Object.keys(LSNX).forEach(function(n){var S=LSNX[n][id];if(S)["q","z","b"].forEach(function(k){f(S[k])})});Object.keys(BK[id]).forEach(function(k){f(BK[id][k])});f(ZAPX[id]);if(typeof XQ!=="undefined")f(XQ[id]);f(m.raceX);f(m.quiz)},
 /* changes the wrong options of an old sentence: {"question|right":"wrong|wrong"} */
 fix:function(id,F){var f=function(a){if(a)a.forEach(function(x,i){if(typeof x!=="string")return;var k=x.split("|").slice(0,2).join("|");if(F[k])a[i]=k+"|"+F[k]})};Object.keys(LSNX).forEach(function(n){var S=LSNX[n][id];if(S)f(S.q)});Object.keys(BK[id]).forEach(function(k){f(BK[id][k])})},
 nl:{warmLabel:"Do you remember?",nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],prodUnit:["sentences","frases"]}};

/* ---------- Studying abroad (B2, living 4): 1 will be doing · 2 should have ---------- */
(function(){
 var id="abroad",m=mod(id),I=INPUT2[id],A="Plans abroad: will be doing",B="Looking back: should have, could have",y=XB.y,r=XB.r,leg=LEG;
 m.g="Plans: This time next year, I'll be living… · Looking back: I should have…";
 REVIEWM[id]=["b2-4","b2-2"];
 Object.assign(m.sit,{en:"You're going to spend a semester at a university in Dublin. You talk to your advisor about your plans.",pt:"Você vai passar um semestre numa universidade em Dublin. Você conversa com a orientadora sobre os seus planos.",pic:"🎓☘️🥁",
  turns:[
   ["So, where will you be this time next year?",["I'll be studying in Dublin.","I'll studying in Dublin.","I'll be study in Dublin."],"For an action in progress at a future moment, use will be and -ing."],
   ["Lovely! Will you be staying in a hotel?",["No, I'll be living with a family.","No, I'll living with a family.","No, I'll be live with a family."],"It's your life during those months: I'll be living."],
   ["And can we talk at eight on Monday?",["Not at eight. I'll be working then.","Not at eight. I was working then.","Not at eight. I'll be work then."],"At eight, the action will be in progress: I'll be working."],
   ["All right. Who's taking you to the airport?",["Nobody. I'll be going by bus.","Nobody. I'll going by bus.","Nobody. I'll be gone by bus."],"It's already in your plan: I'll be going."]]});
 GRSET(id,"Plans abroad: will be doing, will have done",{t:A,use:"Use will be + -ing to picture your life at a future moment, to describe your routine in a new place, and to ask about somebody's plans.",
  pt:"Use will be + -ing para imaginar a sua vida num momento do futuro: This time next year, I'll be living in Dublin = Daqui a um ano, vou estar morando em Dublin. Use também para a rotina que você vai ter lá e para perguntar sobre os planos de alguém. Depois de while, o verbo fica no presente: while you're there.",
  form:[["A future moment","This time next year, I'll be living in Dublin."],["Your routine there","I'll be working at weekends."],["What won't happen","I won't be sharing a room."],["A question about plans","Will you be working while you're there?"]],
  ex:["I'll be speaking English all day.","They'll be waiting for you at the airport.","Will you be working while you're there?"],bad:["This time next year, I'll living in Dublin.","This time next year, I'll be living in Dublin."]});
 GRSET(id,B,{use:"Use should have + past participle for something that was a good idea but didn't happen. Use shouldn't have for something that happened and was a mistake. Use could have for a chance that nobody took.",
  pt:"Use should have + particípio para dizer o que devia ter acontecido: I should have bought a travel card = Eu devia ter comprado um cartão de transporte. Use shouldn't have para o que aconteceu e foi um erro. Use could have para uma chance que ninguém aproveitou: You could have asked me = Você podia ter me pedido.",
  form:[["A regret","I should have bought a travel card."],["A mistake","I shouldn't have left my umbrella at home."],["A missed chance","I could have joined a club much earlier."],["A gentle complaint","You could have asked me!"]],
  ex:["I should have bought a travel card on day one.","I shouldn't have left my umbrella at home.","You could have asked me."],bad:["I should have went to the first class.","I should have gone to the first class."]});
 GR[id].qc=[["Next month, my brother ___ in a student residence.",["will be living","will living","will be live"]],["___ your host family be meeting you at the station?",["Will","Do","Are"]],["I'm freezing! I ___ a warmer coat.",["should have brought","should brought","should have bring"]],["You walked? I ___ you a lift!",["could have given","could have gave","could given"]]];
 XB.par(id,[
  [[["**A moment** in the future.",["This time next year, I**'ll be living** in Dublin."]],["**Your routine** in the new place.",["I**'ll be working** at weekends."]],["**A question** about somebody's plans.",["**Will** you **be working** while you're there?"]]],
   {tips:["Close your eyes and picture the scene: I'll be living with a host family.","The verb needs two things: will be and -ing.","After while, use the present: while you're there."],tl:[["Daqui a um ano, vou estar morando em Dublin.","This time next year, I'll be living in Dublin."],["Vou trabalhar nos fins de semana.","I'll be working at weekends."],["Você vai trabalhar enquanto estiver lá?","Will you be working while you're there?"]],note:"Portuguese often uses a simple future here: Vou trabalhar nos fins de semana. In English, will be + -ing shows that it's part of your future routine."},
   "Close your eyes. What WILL you BE DOING this time next year?","will be,'ll be,won't be,Will you be,This time next year,while",["vou estar morando|'ll be living","Vou trabalhar|'ll be working","Você vai trabalhar|Will,be working"]],
  [[["**should have**: a good idea that didn't happen.",["I **should have bought** a travel card."]],["**shouldn't have**: it happened, and it was a mistake.",["I **shouldn't have left** my umbrella at home."]],["**could have**: a chance that nobody took.",["You **could have asked** me!"]]],
   {tips:["After should have and could have, use the past participle: gone, taken, left.","In speech, should have sounds like should've. Never write should of.","With a friend, You could have asked me is a gentle complaint."],tl:[["Eu devia ter comprado um cartão.","I should have bought a card."],["Não devia ter deixado o guarda-chuva em casa.","I shouldn't have left my umbrella at home."],["Você podia ter me pedido.","You could have asked me."]],note:"Portuguese says devia ter comprado. English has the same three pieces: should have bought."},
   "DEVIA TER comprado is SHOULD HAVE bought.","should have,shouldn't have,could have,should've",["devia ter comprado|should have bought","Não devia ter deixado|shouldn't have left","podia ter me pedido|could have asked"]]]);
 GXWHY[id]=[{x:["I'll living in Dublin","I'll be live in Dublin"],pt:["Daqui a um ano, [vou estar morando] em Dublin."],en:["This time next year, I['ll be living] in Dublin."],tip:"Use will be and the verb with -ing."},
  {x:["I should have went","I must have studied more (regret)"],pt:["Eu [devia ter ido].","Eu [devia ter estudado] mais."],en:["I [should have gone].","I [should have studied] more."],tip:"For a regret, use should have and the past participle."}];
 I.grN=1;I.name="Dr Kelly";delete LSCUTS[id];
 I.conv=[
  ["them","So, a semester in Dublin! What do you see when you close your eyes?","Então, um semestre em Dublin! O que você vê quando fecha os olhos?"],
  ["me","This time next year, I**'ll be living** with a host family, and I**'ll be speaking** English all day!","Daqui a um ano, vou estar morando com uma família anfitriã e falando inglês o dia inteiro!"],
  ["them","That's the spirit! But what about your degree here?","É assim que se fala! Mas e a sua graduação aqui?"],
  ["me","By September, I'll have finished my second year, so it's the perfect moment.","Até setembro, já vou ter terminado o segundo ano, então é o momento perfeito."],
  ["them","Good. And the money? Dublin isn't cheap. **Will** you **be working** while you're there?","Ótimo. E o dinheiro? Dublin não é barata. Você vai trabalhar enquanto estiver lá?"],
  ["me","Only at weekends. I**'ll be doing** four courses, so I'll need my evenings to study.","Só nos fins de semana. Vou fazer quatro disciplinas, então vou precisar das noites para estudar."],
  ["them","Very wise. Now, your host family. The Nolans **will be waiting** for you at the airport with a big sign.","Muito sensato. Agora, a sua família anfitriã. Os Nolan vão estar esperando você no aeroporto com uma placa enorme."],
  ["me","That's so kind! I can't wait to meet them.","Que gentileza! Mal posso esperar para conhecer a família."],
  ["them","There's just one thing. They have a family band. From seven to nine every evening, they**'ll be practising** in the living room.","Só tem um detalhe. Eles têm uma banda de família. Das sete às nove, toda noite, vão estar ensaiando na sala."],
  ["me","Oh, I love a bit of music! What do they play?","Ah, eu adoro um pouco de música! O que eles tocam?"],
  ["them","Two guitars, a violin and the drums. Very loudly!","Duas guitarras, violino e bateria. Bem alto!"],
  ["me","I see. Then from seven to nine every evening, I**'ll be studying** in the library!","Entendi. Então, das sete às nove, toda noite, eu vou estar estudando na biblioteca!"]];
 I.brk=[0,4,8];I.ans=[-1,3,7,10];
 I.convQs=[
  ["What is the purpose of this meeting?",["To get ready for a term in another country.","To choose between two families in Dublin.","To find a part-time job for the next semester."],"gist","You and Dr Kelly talk about your studies, your money and your host family in Dublin."],
  ["Why is September a good time for you to go?",["One stage of your degree will be over.","Your courses in Dublin will be easier then.","You'll have saved enough money by then."],"paraphrase","By September, you'll have finished your second year."],
  ["On weekdays, you'll be working in the evenings.",["False","True","The text doesn't say"],"tfng","You'll be working only at weekends, because you need your evenings to study."],
  ["What changes your mind about evenings at the Nolans'?",["The noise that they make.","The time when they have dinner.","The size of their living room."],"inference","You love the idea of music until you hear that they play very loudly."]];
 I.text={genre:"Email",title:"✉️ Welcome to our noisy home!",
  body:"Hi! We're so happy that you**'ll be staying** with us! Here are a few useful things.\n\nOn Saturday, the whole family **will be waiting** for you at Arrivals. You can't miss my husband Declan, because he**'ll be wearing** his lucky orange hat. After that, we**'ll be taking** you straight home for a big bowl of soup.\n\nYour room is at the back of the house. It's the quietest one, although “quiet” means something different here. You **won't be sharing** a bathroom with the children, who can spend hours in there.\n\nOn Monday, I**'ll be driving** to work past the university, so you can come with me. From Tuesday, the bus is easy.\n\nOne last question: **will** you **be bringing** warm clothes? Nobody ever believes us about the rain!\n\nSee you on Saturday,\nAoife Nolan",
  pt:"Oi! Estamos muito felizes porque você vai ficar com a gente! Aqui vão algumas informações úteis.\n\nNo sábado, a família inteira vai estar esperando você no desembarque. Não tem como não ver o meu marido, Declan, porque ele vai estar com o chapéu laranja da sorte. Depois, vamos levar você direto para casa, para uma tigela grande de sopa.\n\nO seu quarto fica nos fundos da casa. É o mais silencioso, embora “silencioso” tenha outro significado aqui. Você não vai dividir o banheiro com as crianças, que conseguem passar horas lá dentro.\n\nNa segunda, vou passar de carro pela universidade a caminho do trabalho, então você pode ir comigo. A partir de terça, é fácil ir de ônibus.\n\nUma última pergunta: você vai trazer roupas quentes? Ninguém nunca acredita na gente sobre a chuva!\n\nAté sábado,\nAoife Nolan"};
 I.textQs=[
  ["Why is Aoife writing?",["To help a guest feel welcome before the trip.","To explain the rules of the house to a guest.","To ask a guest to arrive on another day."],"gist","She explains what will happen on the first days and sounds happy about the visit."],
  ["How will you recognise Declan?",["By what he has on his head.","By the name on his jacket.","By the instrument in his hand."],"paraphrase","He'll be wearing his lucky orange hat."],
  ["What does Aoife suggest about her house?",["It's rarely silent.","It's too small for a guest.","It's far from the bus stop."],"inference","She says that “quiet” means something different there."],
  ["Aoife works at the university.",["The text doesn't say","True","False"],"tfng","She drives past the university on her way to work, but she doesn't say where she works."],
  ["Why does she ask about warm clothes?",["Other people have arrived unprepared.","The house has no heating at the moment.","The weather report for Saturday is bad."],"inference","Nobody ever believes the family about the rain."]];
 I.l2=Object.assign({},XB.nl,{who:"Host mum",name:"Aoife",
  sit:{t:"Two months in Dublin",en:"You've been in Dublin for two months. At dinner, your host mum Aoife asks how things are going, and you look back on your first weeks.",pt:"Você está em Dublin há dois meses. No jantar, a sua mãe anfitriã, Aoife, pergunta como estão as coisas, e você relembra as primeiras semanas.",pic:"🚌☔🎸"},
  warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["This time next month, we ___ in our new flat.",["'ll be sleeping","'ll sleeping","'ll be sleep"],"recall","For an action in progress at a future moment, use will be and -ing."],
   ["___ you be taking the bus to class every day?",["Will","Do","Are"],"recall","It's a question about plans: Will you be taking…?"],
   ["I'll be thinking of you while you ___ your exam.",["'re taking","'ll be taking","'ll take"],"recall","After while, use the present to talk about the future."],
   ["Which sentence is right?",["My aunt won't be working in July.","My aunt won't working in July.","My aunt doesn't will be working in July."],"recall","The negative is won't be and -ing."]],
  conv:[
   ["them","Two months already! So, how are you finding Dublin?","Dois meses já! E aí, o que está achando de Dublin?"],
   ["me","I love it! But I **should have bought** a travel card on day one. I've spent a fortune on bus tickets.","Estou adorando! Mas eu devia ter comprado um cartão de transporte no primeiro dia. Gastei uma fortuna em passagem de ônibus."],
   ["them","Oh no! You **could have asked** me. There's a spare card in that drawer.","Ah, não! Você podia ter me pedido. Tem um cartão sobrando naquela gaveta."],
   ["me","In that drawer? The one where I put my bus tickets every day!","Naquela gaveta? Aquela onde eu guardo as minhas passagens todo dia!"],
   ["them","That's the one! And tell me, why are your shoes on the radiator?","Essa mesma! E me diga, por que os seus sapatos estão em cima do aquecedor?"],
   ["me","I got soaked yesterday. I **shouldn't have left** my umbrella at home.","Fiquei ensopado(a) ontem. Não devia ter deixado o guarda-chuva em casa."],
   ["them","Welcome to Ireland! And have you made any Irish friends?","Bem-vindo(a) à Irlanda! E você já fez amigos irlandeses?"],
   ["me","A few. At first, I only spent time with other Brazilians. I **could have joined** a club much earlier.","Alguns. No começo, eu só ficava com outros brasileiros. Podia ter entrado num clube bem antes."],
   ["them","It isn't too late. Doesn't the university have a hiking club?","Ainda dá tempo. A universidade não tem um clube de trilhas?"],
   ["me","Yes, I signed up this morning! We'll be climbing our first mountain on Sunday.","Tem, eu me inscrevi hoje de manhã! No domingo, vamos subir a nossa primeira montanha."],
   ["them","On Sunday? But that's our big concert! We **should have told** you sooner.","No domingo? Mas é o nosso grande show! A gente devia ter avisado você antes."],
   ["me","The one you've been practising for? Oh dear, I **should have checked** the date first!","Aquele para o qual vocês estão ensaiando? Puxa, eu devia ter conferido a data antes!"],
   ["them","Don't be sad. On Monday, we'll play the whole thing again, just for you!","Não fique triste. Na segunda, a gente toca tudo de novo, só para você!"]],
  brk:[0,4,8],ans:[-1,3,7,11],
  convQs:[
   ["What are you and Aoife mainly talking about?",["How your stay has gone so far.","How you can save money on transport.","What you'll do after the semester."],"gist","You look back on two months in Dublin, with its good moments and its mistakes."],
   ["“You could have asked me.” What does Aoife mean?",["She'd have been happy to help.","She wanted you to ask someone else.","She asked you, but you didn't listen."],"paraphrase","She had a spare card, so it was possible to help you, but you didn't ask."],
   ["What would you do differently in your first weeks?",["Look for local company sooner.","Choose a house near the university.","Stay at home whenever it rained."],"inference","You only spent time with other Brazilians, and now you think that it was a mistake."],
   ["What does Aoife offer you at the end?",["A private performance.","A place in the family band.","A lift to the mountains."],"paraphrase","On Monday, the family will play the whole concert again, just for you."]],
  nuT:B,nuEx:{},
  prodStep:"Your turn: look back",prodTitle:["Look back on a trip, a course or a new job","Relembre uma viagem, um curso ou um emprego novo"],
  prodIntro:["Think of the first weeks in a new place, or of a trip with a few mistakes. Write 3 sentences to a friend.","Pense nas primeiras semanas num lugar novo ou numa viagem com alguns erros. Escreva 3 frases para um amigo ou uma amiga."],
  prodDone:["Real task: you looked back on an experience and its mistakes","Tarefa real: você relembrou uma experiência e os seus erros"],
  prod:[["A good idea that you didn't have in time (should have)","Uma boa ideia que você não teve a tempo (should have)","I should have learnt some Spanish before the trip."],
   ["A mistake that you made (shouldn't have)","Um erro que você cometeu (shouldn't have)","I shouldn't have packed so many shoes."],
   ["A chance that you or another person didn't take (could have)","Uma chance que você ou outra pessoa não aproveitou (could have)","We could have stayed with my cousin for free."]],
  need:[["\\bshould\\s+(\\w+\\s+)?have\\s+(\\w+\\s+){0,2}\\w+|\\bshould've\\s+\\w+|\\bshould\\s+\\w+\\s+have\\s+\\w+","Use should have and the past participle: I should have learnt some Spanish.","Use should have e o particípio: I should have learnt some Spanish."],
   ["\\b(shouldn't|should not|should never)(\\s+\\w+)?(\\s+have|'ve)\\s+\\w+|\\bshould've never\\s+\\w+|\\bshould have never\\s+\\w+","Use shouldn't have and the past participle: I shouldn't have packed so many shoes.","Use shouldn't have e o particípio: I shouldn't have packed so many shoes."],
   ["\\bcould(n't)?(\\s+(i|you|he|she|we|they))?(\\s+\\w+){0,3}\\s+have\\s+\\w+|\\bcould've\\s+\\w+","Use could have and the past participle: We could have stayed with my cousin.","Use could have e o particípio: We could have stayed with my cousin."]],
  checks:[["\\b(should|could|shouldn't|couldn't)\\s+have\\s+(never\\s+)?(went|did|took|ate|saw|came|wrote|spoke|gave|knew|began|chose|forgot|drove|flew|wore|broke|go|do|take|eat|see|buy|bring|leave|learn|study|ask|stay|book|pack|start|choose|speak|tell|spend)\\b","After have, use the past participle: should have gone, could have taken.","Depois de have, use o particípio: should have gone, could have taken."],
   ["\\b(should|could|shouldn't|couldn't)\\s+(bought|studied|started|learned|learnt|packed|asked|joined|called|saved|left|stayed|visited|travelled|traveled|gone|taken|booked|brought|spent|told)\\b","Don't forget have: I should have bought it.","Não esqueça o have: I should have bought it."],
   ["\\b(should|could|shouldn't|couldn't)\\s+(had|has)\\s+[a-z]+","Use have, not had: should have gone.","Use have, e não had: should have gone."],
   ["\\b(should|could|shouldn't|couldn't)\\s+of\\b","Write should have or should've, never should of.","Escreva should have ou should've, nunca should of."]],
  prac:[
   ["The museum was free on Sunday. We ___ then!",["should have gone","should have went","should gone"],"grammar","It was a good idea, but it didn't happen: should have and the participle gone."],
   ["My suitcase is too heavy. I ___ six books.",["shouldn't have packed","shouldn't packed","shouldn't have pack"],"grammar","You packed them, and it was a mistake: shouldn't have packed."],
   ["Why did you wait in the cold? You ___ the bell!",["could have rung","could have rang","could rung"],"grammar","It was possible, but you didn't do it. The participle of ring is rung."],
   ["The party was yesterday? Somebody ___ me!",["should have told","should had told","should told"],"grammar","After should, always use have, for every person."],
   ["“You shouldn't have paid in cash.” What happened?",["You paid in cash.","You paid by card.","You didn't pay."],"grammar","Shouldn't have talks about something that really happened."],
   ["Call me after nine. By then, I ___ dinner.",["'ll have finished","'ll have finish","'ll finished"],"grammar","The dinner will be complete before nine, so use will have and the participle."],
   ["I ___ study in Canada, but then I got a job in Dublin.",["was going to","am going to","was going"],"grammar","It's an old plan that changed: was going to and the verb."]],
  cans:[["I can talk about my regrets: I should have bought a travel card.","Eu sei falar dos meus arrependimentos: I should have bought a travel card."],["I can admit a mistake: I shouldn't have left my umbrella at home.","Eu sei admitir um erro: I shouldn't have left my umbrella at home."],["I can talk about a missed chance: I could have joined a club much earlier.","Eu sei falar de uma chance perdida: I could have joined a club much earlier."]]});
 I.l2.nuEx[B]=["I should have bought a travel card on day one.","I shouldn't have left my umbrella at home.","You could have asked me."];
 GSL[id]={};
 GSL[id][A]={
  story:'Dr Kelly '+r("asks")+' you to close your eyes. This time next year, you'+y("'ll be living")+' with a host family and '+y("speaking")+' English all day. You '+r("love")+' the plan. But every evening, the Nolans '+y("will be practising")+' very loudly in the living room!',
  leg:leg("Pink = the other verbs in the story","Yellow = will be + -ing"),
  vis:XB.rows("Now: you live in Brazil. This time next year: you will be living in Dublin.",[["📍 now","You "+r("live")+" in Brazil."],["📅 next year","You"+y("'ll be living")+" in Dublin."]]),
  rule:"Use will be + -ing to picture your life at a future moment.",
  uses:[{n:"Picture the moment",v:{t:{now:60,sp:[[130,255,"","y"]],d:[[195,"next year","o",76]]}},u:"The action will be in progress at that time.",e:"This time next year, I[’ll be living] in Dublin."},
   {n:"Your routine there",v:{s:[["📚 weekdays","n"],["☕ weekends","n"]],ar:1},u:"Say what will happen again and again.",e:"They[’ll be practising] every evening."},
   {n:"A question about plans",v:{s:[["Will you be working","v"],["while","k"],["you’re there?","n"]]},u:"After while, use the present for the future.",e:"[Will] you [be working] **while** you’re there?"}],
  pt:"Daqui a um ano, vou estar morando em Dublin = This time next year, I’ll be living in Dublin",
  bad:["This time next year, I'll living in Dublin.","This time next year, I"+y("'ll be living")+" in Dublin."],
  tip:'“Vou estar morando” has estar, and English has '+y("be")+': I'+y("'ll be living")+'. When Portuguese says “enquanto você estiver lá”, English uses the present: '+y("while you're there")+'.',
  qs:[["In May, my cousins ___ a tiny flat in Cork.",["will be renting","will renting","will be rent"]],["Will you be cooking while you ___ with the family?",["'re living","'ll be living","'ll live"]],["In the story, what might be a problem?",["The noise at home.","The price of the room.","The distance to class."]]],
  ptx:{rule:"Use will be + -ing para imaginar a sua vida num momento do futuro.",n:["Imagine o momento","A sua rotina lá","Uma pergunta sobre planos"],u:["A ação vai estar em andamento naquele momento.","Diga o que vai acontecer várias vezes.","Depois de while, use o presente para falar do futuro."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = will be + -ing"),
   tip:'“Vou estar morando” tem estar, e o inglês tem '+y("be")+': I'+y("'ll be living")+'. Onde dizemos “enquanto você estiver lá”, o inglês usa o presente: '+y("while you're there")+'.'}};
 GSL[id][B]={
  story:'You '+r("spent")+' a fortune on bus tickets. You '+y("should have bought")+' a travel card! Aoife '+r("had")+' a spare one in the drawer, so you '+y("could have asked")+' her. Then it '+r("rained")+'. You '+y("shouldn't have left")+' your umbrella at home.',
  leg:leg("Pink = what really happened","Yellow = what you think about it now"),
  vis:XB.rows("What happened: you bought bus tickets every day. A better idea: you should have bought a travel card.",[["🎫 what happened","You "+r("paid")+" every day."],["💡 a better idea","You "+y("should have bought")+" a card."]]),
  rule:"Use should have + participle for a good idea that didn’t happen.",
  uses:[{n:"A regret",v:{s:[["should have","v"],["+ participle","n"]],note:"✗ should have went"},u:"It was a good idea, but it didn’t happen.",e:"I [should have bought] a travel card."},
   {n:"A mistake",v:{two:[["it happened","☔ no umbrella",0],["a better idea","🌂 umbrella",1]]},u:"Shouldn’t have means that it happened, and it was wrong.",e:"I [shouldn’t have left] my umbrella at home."},
   {n:"A gentle complaint",v:{ic:"🤷‍♀️",cap:"You **could have** asked!"},u:"It was possible, and the other person would have helped.",e:"You [could have asked] me."}],
  pt:"Eu devia ter comprado = I should have bought · Você podia ter me pedido = You could have asked me",
  bad:["I should have went to the first class.","I "+y("should have gone")+" to the first class."],
  tip:'Think of “devia ter comprado”: '+y("should have bought")+'. The last piece is always the participle: gone, taken, left. In speech, you’ll hear '+y("should’ve")+'.',
  qs:[["The film was awful. We ___ at home.",["should have stayed","should stayed","should have stay"]],["You carried it alone? We ___ you!",["could have helped","could helped","could have help"]],["In the story, where was the umbrella when it rained?",["At home.","In your bag.","On the bus."]]],
  ptx:{rule:"Use should have + particípio para uma boa ideia que não aconteceu.",n:["Um arrependimento","Um erro","Uma bronca gentil"],u:["Era uma boa ideia, mas não aconteceu.","Shouldn’t have quer dizer que aconteceu e foi um erro.","Era possível, e a outra pessoa teria ajudado."],note:["✗ should have went",null,null],
   leg:leg("Rosa = o que aconteceu de verdade","Amarelo = o que você pensa disso agora"),
   tip:'Pense em “devia ter comprado”: '+y("should have bought")+'. A última peça é sempre o particípio: gone, taken, left. Na fala, você vai ouvir '+y("should’ve")+'.'}};
 XB.out(id,["I needn't have","You ___ have cooked for me","The lecture hall was half empty","You needn't","We needn't","She needn't","By Christmas, I'll be knowing","I had a cultural shock.","They will be waiting us","This time tomorrow, I ___ to Dublin.","Which sentence is correct?|This time next year, I'll be living abroad."]);
 XB.fix(id,{"By December, I ___ my course.|will have finished":"will have finish|will finished","By the time you read this, I ___ in Canada.|will have arrived":"will have arrive|will arrived","When you arrive, you may have ___ shock.|culture":"cultured|culturing","Choque cultural in English is…|culture shock":"shock of culture|culture choke"});
 m.build=["I'll be living near the sea.","Will you be bringing your guitar?","We won't be having classes in August.","She'll be helping the new students."];
 ["By June, I'll have finished my second year.","This time next year, I'll be living in Dublin.","I should have packed warmer clothes."].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 m.quiz=[["This time next month, we ___ on a beach in Spain.",["will be lying","will lying","will be lie"],"The action will be in progress at that moment: will be and -ing."],
  ["What ___ be studying in Galway, history or law?",["will you","you will","do you"],"In a question, will comes before you."],
  ["I can't come on Friday. I ___ my sister move house.",["'ll be helping","'ll helping","'ll be help"],"It's already in your plan for Friday: I'll be helping."],
  ["My host family won't be ___ at home in August.",["staying","stay","stayed"],"After won't be, the verb takes -ing."],
  ["I've applied ___ a scholarship.",["for","to","at"],"Say apply for a scholarship, a visa or a job."],
  ["I didn't learn any French before I went. I ___ an online course.",["should have done","should do","should had done"],"It was a good idea, but it didn't happen: should have done."],
  ["She lives with a ___ family in Dublin.",["host","guest","house"],"A host family receives a student at home."],
  ["He felt ___ during his first month in London.",["homesick","house sick","missing home"],"Homesick means sad because you're far from home."],
  ["They ___ the last bus. We were only two minutes late!",["could have held","could have hold","could held"],"It was possible, but it didn't happen: could have held."]];
 m.speed=[["I'll be flying to Toronto on Monday.",1],["I'll be meet my tutor at ten.",0,"I'll be meeting my tutor at ten."],["Will you be living on campus?",1],["We'll sharing a kitchen.",0,"We'll be sharing a kitchen."],["She should have checked the visa rules.",1],["He should studied more.",0,"He should have studied more."],["I miss my family a lot.",1],["I could have went by train.",0,"I could have gone by train."]];
 CAN[id]="picture your life in another country, and look back on what you should have done";PTX_CAN[id]="Eu consigo imaginar a minha vida em outro país e relembrar o que eu devia ter feito.";
 LESSON_GAME[id]=["tennis","penalty"];
})();

/* ---------- Phone and video calls (B2, work 3): 1 phone language · 2 polite indirect requests ---------- */
(function(){
 var id="calls",m=mod(id),I=INPUT2[id],A="Phone and video call language",B="Requests on a call: Could you tell me when…?",y=XB.y,r=XB.r,leg=LEG;
 m.g="Phone language: I'm calling about… · Polite requests: Could you tell me when…?";
 Object.assign(m.sit,{en:"You organise events in Brazil. You have a video call with a supplier in the UK, but the connection is bad and a delivery is late.",pt:"Você organiza eventos no Brasil. Você tem uma videochamada com um fornecedor do Reino Unido, mas a conexão está ruim e uma entrega está atrasada.",pic:"💻📦🐶",
  turns:[
   ["Hello? Can you hear me?",["Yes, but you're breaking up a bit.","Yes, but your voice is cutting a bit.","Yes, but you're breaking down a bit."],"When the sound comes and goes, say You're breaking up."],
   ["Is that better?",["Much better. I'm calling about our order.","Much better. I'm calling for talk about our order.","Much better. I'm calling of our order."],"Give the reason with I'm calling about and a noun."],
   ["Sure. Could you hold on a second?",["Of course. Take your time.","Of course. I hold you.","Of course. Hold your time."],"Hold on means wait on the line. Take your time is a kind answer."],
   ["Thanks for holding. I can see that your order is…",["Sorry, I think you're on mute.","Sorry, I think you're in mute.","Sorry, I think you're in silence."],"When a microphone is off, the person is on mute."]]});
 GRSET(id,A,{use:"Calls have fixed phrases. Learn each one as a whole piece. Use them to say why you're calling, to ask someone to wait, to solve a problem with the connection and to end the call.",
  pt:"As ligações têm frases prontas. Aprenda cada uma como um bloco. “Estou ligando por causa do pedido” é I'm calling about our order. “A sua voz está cortando” é You're breaking up. “Você está no mudo” é You're on mute. “Pode aguardar na linha?” é Could you hold on?",
  form:[["Say why you're calling","I'm calling about our order."],["With a verb","I'm calling to ask about our order."],["Ask someone to wait","Could you hold on a second?"],["Deal with a problem","Sorry, you're breaking up."],["End the call","I'll call you back before five."]],
  ex:["Hi, I'm calling about the invoice you sent.","Sorry, you're on mute.","Thanks for holding."],bad:["I'm calling for talk about the order.","I'm calling about the order."]});
 GRSET(id,"Polite questions and news on calls",{t:B,use:"On a call, nobody sees your smile, so a direct question can sound cold. Start with a soft opening, such as Could you tell me or Do you happen to know. Then use normal word order: subject and verb.",
  pt:"Numa ligação, ninguém vê o seu sorriso, e uma pergunta direta pode soar fria. Comece com uma abertura gentil, como Could you tell me ou Do you happen to know. Depois use a ordem normal, com o sujeito antes do verbo: Could you tell me when it will be ready? Para pedir um favor, use I was wondering if you could ou Would you mind + -ing.",
  form:[["Ask for information","Could you tell me when the report will be ready?"],["A yes or no question","Do you happen to know whether prices are going up?"],["Ask for a favour","I was wondering if you could explain the numbers."],["Would you mind + -ing","Would you mind saying that again?"],["Would it be possible + to","Would it be possible to send me his questions?"]],
  ex:["Could you tell me when our report will be ready?","Would you mind saying that again?","I was wondering if you could explain the numbers."],bad:["Could you tell me when will it be ready?","Could you tell me when it will be ready?"]});
 GR[id].qc=[["I'm calling ___ ask about the job.",["to","for","about"]],["The call is bad. Could you ___ up? I can hardly hear you.",["speak","say","tell"]],["Could you tell me where ___ the samples?",["they store","do they store","store they"]],["Would you mind ___ me the link?",["sending","to send","send"]]];
 XB.par(id,[
  [[["**Say why** you're calling.",["I'm calling **about** our order.","I'm calling **to ask** about our order."]],["**Solve a problem** on the line.",["Sorry, you**'re breaking up**.","I think you're **on mute**."]],["**Wait** and come back.",["Could you **hold on** a second?","I'll **call you back** before five."]]],
   {tips:["After about, use a noun. After to, use a verb.","You're breaking up is about the sound. You're on mute is about the microphone.","When you come back to the line, say Thanks for holding."],tl:[["Estou ligando por causa do pedido.","I'm calling about the order."],["A sua voz está cortando.","You're breaking up."],["Obrigado(a) por aguardar.","Thanks for holding."]],note:"In Portuguese, the voice is cutting. In English, the person is breaking up: You're breaking up."},
   "I'm calling ABOUT the order. You're breaking UP. You're ON mute.","I'm calling about,I'm calling to,hold on,holding,breaking up,on mute,call you back",["Estou ligando por causa do|I'm calling about","está cortando|'re breaking up","por aguardar|for holding"]],
  [[["**Ask for information**: soft opening, then subject and verb.",["**Could you tell me** when the report **will be** ready?"]],["**whether**: for a yes or no question.",["**Do you happen to know whether** prices are going up?"]],["**Ask for a favour**.",["**I was wondering if you could** explain the numbers.","**Would you mind saying** that again?"]]],
   {tips:["After the soft opening, the question is over. Use normal word order: when it will be ready.","For a yes or no question, use whether or if.","After Would you mind, use -ing. The answer Not at all means yes."],tl:[["Você pode me dizer quando vai ficar pronto?","Could you tell me when it will be ready?"],["Por acaso você sabe se os preços vão subir?","Do you happen to know whether prices are going up?"],["Você se importaria de repetir?","Would you mind saying that again?"]],note:"Portuguese keeps the same word order after Você pode me dizer. English changes it: When will it be ready? becomes Could you tell me when it will be ready?"},
   "A soft opening, then subject and verb: Could you tell me when IT WILL BE ready?","Could you tell me,Could you let me know,Do you happen to know,whether,I was wondering if,Would you mind,Would it be possible",["Você pode me dizer|Could you tell me","Por acaso você sabe se|Do you happen to know whether","Você se importaria de|Would you mind"]]]);
 GXWHY[id]=[{x:["I'm calling for talk about the order","Your voice is cutting"],pt:["Estou ligando [para falar] do pedido.","A sua voz está [cortando]."],en:["I'm calling [to talk] about the order.","You're [breaking up]."],tip:"Use calling about and a noun, or calling to and a verb."},
  {x:["Could you tell me when will it be ready?","Would you mind to repeat?"],pt:["Você pode me dizer quando [vai ficar] pronto?","Você se importaria [de repetir]?"],en:["Could you tell me when [it will be] ready?","Would you mind [repeating] that?"],tip:"After a soft opening, the subject comes before the verb."}];
 I.grN=1;delete LSCUTS[id+"#2"];
 I.conv=[
  ["them","Hello? **Can you hear me?**","Alô? Você está me ouvindo?"],
  ["me","Just about, but **you're breaking up**. Could you turn your camera off?","Mais ou menos, mas a sua voz está cortando. Você pode desligar a câmera?"],
  ["them","Sure. Is that any better?","Claro. Melhorou?"],
  ["me","Much better, thanks. **I'm calling about** our boxes. They still haven't arrived, and our event is on Friday.","Bem melhor, obrigado(a). Estou ligando por causa das nossas caixas. Elas ainda não chegaram, e o nosso evento é na sexta."],
  ["them","Oh dear! **Could you hold on** a second while I look up your order?","Puxa! Você pode aguardar um segundo enquanto eu procuro o seu pedido?"],
  ["me","Of course. It's number 4471.","Claro. É o número 4471."],
  ["them","**Thanks for holding.** Your boxes left the UK last Monday, but they're stuck at customs in São Paulo.","Obrigado por aguardar. As suas caixas saíram do Reino Unido na segunda passada, mas estão paradas na alfândega em São Paulo."],
  ["me","Is there any way to have them delivered by Thursday? We've invited two hundred people, and those are their welcome bags!","Tem algum jeito de recebermos até quinta? Convidamos duzentas pessoas, e aquelas são as sacolas de boas-vindas delas!"],
  ["them","Two hundred people? Then we can't let them down. First of all, I'll…","Duzentas pessoas? Então não podemos decepcioná-las. Antes de mais nada, eu vou…"],
  ["me","Oliver? You've gone quiet. I think **you're on mute**.","Oliver? Você ficou sem som. Acho que você está no mudo."],
  ["them","Sorry! I've just given the best answer of my career, and nobody heard it!","Desculpe! Acabei de dar a melhor resposta da minha carreira, e ninguém ouviu!"],
  ["me","What a shame! Could you say it again?","Que pena! Você pode repetir?"],
  ["them","If they're still at customs tomorrow, I'll send new bags by air, for free. **I'll call you back** before five!","Se elas ainda estiverem na alfândega amanhã, mando sacolas novas por avião, de graça. Ligo de volta antes das cinco!"]];
 I.brk=[0,4,8];I.ans=[-1,3,7,11];
 I.convQs=[
  ["Why are you talking to Oliver?",["You need something that is late.","You want to change your order.","You've paid too much for a delivery."],"gist","Your boxes haven't arrived, and you need them for an event on Friday."],
  ["Why do you ask Oliver to turn his camera off?",["To make his voice clearer.","To hide your own screen.","To save his phone battery."],"inference","He's breaking up, and a call without video needs less internet."],
  ["What do we learn about the guests at your event?",["There will be a lot of them.","They're coming from the UK.","They've paid for their own bags."],"paraphrase","You've invited two hundred people, and the boxes have their welcome bags."],
  ["What will Oliver do if the problem continues?",["Replace the goods at no cost.","Return the money for the bags.","Collect the boxes himself."],"paraphrase","He'll send new bags by air, for free."]];
 I.text={genre:"Follow-up email",title:"✉️ Re: Order 4471, welcome bags",
  body:"Hello again,\n\nThank you for your call this morning, and I'm sorry about **the bad line**. At least you didn't hear me singing while you were **on hold**.\n\nAs promised, I've **been on the phone** to customs. Your boxes left the airport an hour ago, and they should reach your office on Wednesday afternoon. That's two days before your event.\n\nIf there are any more delays, I'll **give you a call** straight away, and we'll send new bags by air at no extra cost.\n\nCould you let me know who will sign for the boxes? I tried to **get through to** your reception twice, but the line was busy.\n\nPlease don't hesitate to call me. My direct number is below, so nobody needs to **put you through**.\n\nBest regards,\nOliver Grant\nCustomer Service",
  pt:"Olá de novo,\n\nObrigado pela sua ligação hoje de manhã, e desculpe pela ligação ruim. Pelo menos você não me ouviu cantando enquanto aguardava na linha.\n\nComo prometido, falei por telefone com a alfândega. As suas caixas saíram do aeroporto há uma hora e devem chegar ao seu escritório na quarta à tarde. São dois dias antes do seu evento.\n\nSe houver mais algum atraso, ligo para você na mesma hora, e mandamos sacolas novas por avião, sem custo extra.\n\nVocê poderia me avisar quem vai assinar o recebimento das caixas? Tentei falar com a sua recepção duas vezes, mas a linha estava ocupada.\n\nNão hesite em me ligar. O meu número direto está abaixo, então ninguém precisa transferir a sua ligação.\n\nAtenciosamente,\nOliver Grant\nAtendimento ao Cliente"};
 I.textQs=[
  ["Why does Oliver write this email?",["To report what he did after the call.","To apologise for losing the boxes.","To ask for a different delivery date."],"gist","He called customs, and now he gives you the news."],
  ["Oliver's company will charge you for new bags if there's another delay.",["False","True","The text doesn't say"],"tfng","They'll send new bags at no extra cost."],
  ["When should the boxes arrive?",["In time for the event.","On the morning of the event.","Too late for the event."],"inference","They should arrive on Wednesday, two days before the event."],
  ["What does Oliver still need from you?",["A person's name.","Your direct number.","A signed contract."],"paraphrase","He asks who will sign for the boxes."],
  ["“Please don't hesitate to call me.” What does Oliver mean?",["You can call whenever you like.","You should call only in an emergency.","You must call before you decide."],"paraphrase","Don't hesitate means that you don't need to feel shy about calling."]];
 I.l2=Object.assign({},XB.nl,{who:"Client",name:"Rachel",
  sit:{t:"A client calls about a late report",en:"You work for a market research company in Brazil. Rachel, a client in Toronto, calls you about a report that she is waiting for.",pt:"Você trabalha numa empresa de pesquisa de mercado no Brasil. A Rachel, uma cliente de Toronto, liga para você por causa de um relatório que ela está esperando.",pic:"☕📊📞"},
  warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["Good afternoon. I'm calling ___ your advert for a driver.",["about","of","at"],"recall","Give the reason with I'm calling about and a noun."],
   ["I only heard every second word. You were ___ up.",["breaking","cutting","falling"],"recall","When the sound comes and goes, the person is breaking up."],
   ["I'm on a train now. Can I ___ you back at six?",["call","return","speak"],"recall","Call back means phone the person again."],
   ["She's talking, but there's no sound. She's ___.",["on mute","in mute","at silent"],"recall","When the microphone is off, the person is on mute."]],
  conv:[
   ["them","Hi, it's Rachel Moore from Maple Foods in Toronto. **Could you tell me when our coffee report will be ready?**","Oi, aqui é a Rachel Moore, da Maple Foods, em Toronto. Você pode me dizer quando o nosso relatório sobre café vai ficar pronto?"],
   ["me","Hi, Rachel! Sorry, the line's bad today. **Would you mind saying that again?**","Oi, Rachel! Desculpe, a ligação está ruim hoje. Você se importaria de repetir?"],
   ["them","The coffee report! My boss has already asked me about it three times this morning.","O relatório sobre café! O meu chefe já me perguntou dele três vezes hoje de manhã."],
   ["me","I'm sorry. We were still waiting for some numbers. **Could I ask you to hold on** while I check my inbox?","Peço desculpas. Ainda estávamos esperando alguns números. Posso pedir que você aguarde enquanto eu olho a minha caixa de entrada?"],
   ["them","Of course. I'll be right here, hiding from him.","Claro. Vou ficar bem aqui, me escondendo dele."],
   ["me","Thanks for holding. The numbers have just arrived, so you'll have the report tonight.","Obrigado(a) por aguardar. Os números acabaram de chegar, então você vai receber o relatório hoje à noite."],
   ["them","Perfect! And **do you happen to know whether prices are going up?**","Perfeito! E por acaso você sabe se os preços vão subir?"],
   ["me","They probably are, but I'd rather read everything before I say yes.","Provavelmente sim, mas prefiro ler tudo antes de confirmar."],
   ["them","Fair enough. One more thing. **I was wondering if you could explain the report** to my boss on Thursday.","É justo. Mais uma coisa. Queria saber se você poderia explicar o relatório para o meu chefe na quinta."],
   ["me","I'd be glad to. **Would it be possible to send me his questions** first, so that I can prepare?","Com prazer. Seria possível me mandar as perguntas dele antes, para eu me preparar?"],
   ["them","He only ever has one question. He asks everybody the same thing.","Ele só tem uma pergunta. Pergunta a mesma coisa para todo mundo."],
   ["me","Really? **Could you let me know what it is?**","É mesmo? Você poderia me dizer qual é?"],
   ["them","“Is there any coffee left?”","“Ainda tem café?”"]],
  brk:[0,5,8],ans:[-1,4,7,11],
  convQs:[
   ["Why does Rachel call you?",["To ask about work that isn't finished.","To complain about a report with mistakes.","To order coffee for a meeting in Toronto."],"gist","She's waiting for a report, and she wants to know when it will be ready."],
   ["What do we learn about Rachel's situation?",["She's under pressure at work.","She's new in the company.","She's on the phone to her boss."],"inference","Her boss has asked about the report three times, and she jokes about hiding from him."],
   ["Why don't you give a clear answer about prices?",["You want to study the data first.","You aren't allowed to discuss them.","You expect them to stay the same."],"paraphrase","You'd rather read everything before you say yes."],
   ["What will you do on Thursday?",["Talk to Rachel's boss.","Fly to a meeting in Toronto.","Send Rachel some questions."],"inference","Rachel asks you to explain the report to him, and you say that you'd be glad to."]],
  nuT:B,nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: when you need more time",use:"Use these sentences when a client asks something and you don't have the answer yet.",pt:"Use estas frases quando um cliente pergunta algo e você ainda não tem a resposta.",
   form:[["You're checking now","Bear with me while I check."],["You'll answer later","Let me get back to you on that."],["You'll solve it","Leave it with me."],["You'll send news","I'll keep you posted."]],ex:[],
   bad:[["Let me to check.","Let me check."],["I'll give you a return.","I'll get back to you."]]}],
  prodStep:"Your turn: your part of a call",prodTitle:["Prepare your part of a call","Prepare a sua parte de uma ligação"],
  prodIntro:["You're going to call a company, a school or a client. Write 3 polite requests.","Você vai ligar para uma empresa, uma escola ou um cliente. Escreva 3 pedidos educados."],
  prodDone:["Real task: you prepared a polite call","Tarefa real: você preparou uma ligação educada"],
  prod:[["Ask for information (Could you tell me when / where / how much…?)","Peça uma informação (Could you tell me when / where / how much…?)","Could you tell me how much the course costs?"],
   ["Ask a yes or no question politely (Do you know whether…?)","Faça com educação uma pergunta de sim ou não (Do you know whether…?)","Do you happen to know whether there are any places left?"],
   ["Ask for a favour (I was wondering if you could… / Would you mind…?)","Peça um favor (I was wondering if you could… / Would you mind…?)","I was wondering if you could send me the timetable."]],
  need:[["\\b(tell me|let me know|let us know|tell us|find out|do you (happen to )?know|wondering|like to know|explain|confirm)\\b.*\\b(when|where|who|which|what|how|why|whose)\\b","Use a soft opening and a question word: Could you tell me how much the course costs?","Use uma abertura gentil e uma palavra de pergunta: Could you tell me how much the course costs?"],
   ["\\b(whether|if)\\b","Use whether or if: Do you happen to know whether there are any places left?","Use whether ou if: Do you happen to know whether there are any places left?"],
   ["\\b(wondering (if|whether)|would you mind|do you mind|grateful if|appreciate it if|would it be possible|is it possible|could (you|i|we)|do you think you could|would you be able)\\b","Use a polite opening: I was wondering if you could send me the timetable.","Use uma abertura educada: I was wondering if you could send me the timetable."]],
  checks:[["\\b(tell me|let me know|do you know|happen to know|like to know|find out)\\s+(what time|what|where|when|how much|how many \\w+|how|why|who|which \\w+|if|whether)\\s+(is|are|does|do|did|will|can|was|were|has|have)\\s+(the|a|an|my|your|it|he|she|they|we|you|i|this|that|our|their|his|her|there)\\b","After the soft opening, use normal order: Could you tell me when it will be ready?","Depois da abertura, use a ordem normal: Could you tell me when it will be ready?"],
   ["\\bmind\\s+to\\s+[a-z]+","After mind, use -ing: Would you mind sending it?","Depois de mind, use -ing: Would you mind sending it?"],
   ["\\b(say|explain) me\\b","Say tell me, not say me: Could you tell me…?","Use tell me, e não say me: Could you tell me…?"],
   ["\\bwondering if (could|can|would) you\\b","Use normal order: I was wondering if you could help me.","Use a ordem normal: I was wondering if you could help me."]],
  prac:[
   ["Could you tell me what time ___?",["the office closes","does the office close","closes the office"],"grammar","After the soft opening, the subject comes before the verb."],
   ["Do you happen to know ___ the price includes the batteries?",["whether","about","what"],"grammar","For a yes or no question, use whether or if."],
   ["I was wondering if ___ me through to the manager.",["you could put","could you put","you could putting"],"grammar","After if, use normal order: you could put."],
   ["Would you mind ___ a little closer to the microphone?",["sitting","to sit","sit"],"grammar","After Would you mind, use -ing."],
   ["“Would you mind calling later?” “Not at all.” What will happen?",["The person will call later.","The person will never call.","The person wants to talk now."],"grammar","Not at all means that the person doesn't mind, so the answer is yes."],
   ["We're going to have the new phones ___ on Monday.",["installed","installing","install"],"grammar","Somebody else will do it for you: have something done."],
   ["Did you remember ___ the client? She's still waiting.",["to call","calling","call"],"grammar","It's a task, so use remember to and the verb."]],
  cans:[["I can ask for information politely on a call: Could you tell me when it will be ready?","Eu sei pedir informações com educação numa ligação: Could you tell me when it will be ready?"],["I can ask a polite yes or no question: Do you happen to know whether prices are going up?","Eu sei fazer uma pergunta educada de sim ou não: Do you happen to know whether prices are going up?"],["I can ask for a favour: I was wondering if you could explain the report.","Eu sei pedir um favor: I was wondering if you could explain the report."]]});
 I.l2.nuEx[B]=["Could you tell me when our coffee report will be ready?","Do you happen to know whether prices are going up?","I was wondering if you could explain the report."];
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("need")+' two hundred welcome bags for an event. “'+y("I'm calling about")+' our boxes,” you '+r("say")+'. Oliver '+r("looks up")+' the order: “'+y("Could you hold on")+' a second?” Then his voice '+r("disappears")+'. “Oliver? I think '+y("you're on mute")+'!”',
  leg:leg("Pink = the verbs in the story","Yellow = fixed phrases for calls"),
  rule:"Calls have fixed phrases. Learn each one as a whole piece.",
  uses:[{n:"Say why you’re calling",v:{s:[["calling about","k"],["+ noun","n"],["calling to","k"],["+ verb","n"]]},u:"Use about and a noun, or to and a verb.",e:"I’m calling [about] our boxes."},
   {n:"Solve a problem",v:{two:[["the sound","You’re **breaking up**.",1],["the microphone","You’re **on mute**.",1]]},u:"Start with Sorry. It sounds more polite.",e:"Sorry, I think [you’re on mute]."},
   {n:"Wait and come back",v:{s:[["hold on","k"],["Thanks for holding","v"]],ar:1},u:"Ask the person to wait, and then say thank you.",e:"[Could you hold on] a second? … [Thanks for holding]."}],
  pt:"Estou ligando por causa do pedido = I’m calling about the order · A sua voz está cortando = You’re breaking up",
  bad:["I'm calling for talk about the order.","I"+y("'m calling about")+" the order."],
  tip:'“Estou ligando para falar do pedido” never takes for in English. Say '+y("I'm calling about")+' the order, or '+y("I'm calling to")+' ask about the order.',
  qs:[["Hi, I'm calling ___ the invoice you sent.",["about","of","at"]],["Thanks for ___. I've found your booking.",["holding","hold","to hold"]],["In the story, why does Oliver's voice disappear?",["His microphone is off.","He has ended the call.","He's looking for the boxes."]]],
  ptx:{rule:"As ligações têm frases prontas. Aprenda cada uma como um bloco.",n:["Diga o motivo da ligação","Resolva um problema","Aguarde e volte"],u:["Use about e um substantivo, ou to e um verbo.","Comece com Sorry. Soa mais educado.","Peça para a pessoa aguardar e depois agradeça."],note:[null,null,null],
   leg:leg("Rosa = os verbos da história","Amarelo = frases prontas para ligações"),
   tip:'“Estou ligando para falar do pedido” nunca leva for em inglês. Diga '+y("I'm calling about")+' the order ou '+y("I'm calling to")+' ask about the order.'}};
 GSL[id][B]={
  story:'Rachel’s boss '+r("wants")+' the coffee report. She '+r("doesn’t say")+', “When will it be ready?” She '+r("asks")+', “'+y("Could you tell me")+' when '+y("it will be")+' ready?” Then she '+r("needs")+' a favour: “'+y("I was wondering if you could")+' explain it to him.”',
  leg:leg("Pink = the other verbs in the story","Yellow = soft openings and normal word order"),
  vis:XB.rows("Direct: When will it be ready? On a call: Could you tell me when it will be ready?",[["😐 direct","When "+r("will it be")+" ready?"],["📞 on a call","Could you tell me when "+y("it will be")+" ready?"]]),
  rule:"Nobody sees your smile on a call. Use a soft opening, and then subject + verb.",
  uses:[{n:"Ask for information",v:{s:[["Could you tell me","k"],["when","n"],["it will be…","v"]]},u:"The subject comes before the verb.",e:"Could you tell me when [it will be] ready?"},
   {n:"Yes or no? whether",v:{s:[["Do you happen to know","k"],["whether…","v"]]},u:"Use whether or if when there’s no question word.",e:"Do you happen to know [whether] prices are going up?"},
   {n:"Ask for a favour",v:{two:[["wondering if","**you could** help",1],["Would you mind","help**ing**?",1]]},u:"Choose the opening, and then check the verb.",e:"[Would you mind saying] that again?"}],
  pt:"Você pode me dizer quando vai ficar pronto? = Could you tell me when it will be ready?",
  bad:["Could you tell me when will it be ready?","Could you tell me when "+y("it will be")+" ready?"],
  tip:'“Queria saber se você poderia…” is '+y("I was wondering if you could")+'. “Você se importaria de…” is '+y("Would you mind")+' and a verb with -ing.',
  qs:[["Could you tell me who ___ for the samples?",["paid","did he pay","did pay he"]],["I was wondering if ___ the date.",["you could change","could you change","you could changing"]],["In the story, who wants the report?",["Rachel's boss.","Rachel's client.","A coffee farmer."]]],
  ptx:{rule:"Ninguém vê o seu sorriso numa ligação. Use uma abertura gentil e depois sujeito + verbo.",n:["Peça uma informação","Sim ou não? whether","Peça um favor"],u:["O sujeito vem antes do verbo.","Use whether ou if quando não há palavra de pergunta.","Escolha a abertura e depois confira o verbo."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = aberturas gentis e ordem normal"),
   tip:'“Queria saber se você poderia…” é '+y("I was wondering if you could")+'. “Você se importaria de…” é '+y("Would you mind")+' e o verbo com -ing.'}};
 XB.out(id,["My battery is about to die.","It didn't arrive yet.","Have a problem with the connection?","Just a moment, please. I'll ___ you through","Sorry, you're ___ up.|","Sorry, you're breaking ___.","Could you hold ___, please?","We ___ the numbers yet.","The parcel ___ arrived yet.","Which sentence is correct?|It hasn't arrived yet."]);
 XB.fix(id,{"I'm calling ___ the contract.|about":"of|at","You're on ___. Unmute, please.|mute":"silence|silent","Which sentence is correct?|I'm calling about the invoice.":"I'm calling for talk about the invoice.|I'm call about the invoice.","Your colleague is talking on the video call, but nobody can hear them. You say:|You're on mute.":"You're in silence.|You're at mute.","I'll send you a follow-up ___.|email":"mailing|emailing","Could you ___ your camera on?|turn":"make|do"});
 BK[id].g.push("Let me ___ you through to the right department.|put|give|call");
 BK[id].x.push("Which sentence is correct?|Do you know whether she's in?|Do you know whether is she in?|Do you know that whether she's in?","You want to finish a call and continue it later. You say:|I'll call you back.|I'll call you behind.|I'll call back to you.");
 m.build=["I'm calling about the late delivery.","Could you hold on a moment, please?","I'll call you back in ten minutes.","I think you're still on mute."];
 m.quiz=[["Sorry, you're ___ up. Can you repeat that?",["breaking","cutting","falling"],"When the sound comes and goes, the person is breaking up."],
  ["Good morning. I'm calling ___ the invoice you sent.",["about","of","at"],"Give the reason with I'm calling about and a noun."],
  ["Could you ___ on a moment? I'll check.",["hold","wait","keep"],"Hold on means wait on the line."],
  ["You're on ___. We can't hear you.",["mute","silent","silence"],"When the microphone is off, the person is on mute."],
  ["Everyone's ready. Could you ___ your screen, please?",["share","divide","spread"],"To show your screen to the others, share it."],
  ["I missed your call. Sorry, I was ___ another line.",["on","in","at"],"Say on another line when you're talking to somebody else."],
  ["Could you tell me when ___?",["it was sent","was it sent","did it send"],"After the soft opening, the subject comes before the verb."],
  ["Would you mind ___ your name for me?",["spelling","to spell","spell"],"After Would you mind, use -ing."],
  ["I was wondering if you ___ recommend a hotel.",["could","to","are"],"For a polite favour, use I was wondering if you could."]];
 m.speed=[["I'm calling about our last order.",1],["I'm calling for talk about our order.",0,"I'm calling about our order."],["Could you tell me when it was sent?",1],["Could you tell me when was it sent?",0,"Could you tell me when it was sent?"],["You're on mute.",1],["You are in mute.",0,"You're on mute."],["Would you mind waiting?",1],["Would you mind to wait?",0,"Would you mind waiting?"]];
 m.match=m.match.map(function(x){return x[1]==="turn on your camera"?["📹","turn your camera on"]:x});
 EXP[id]=EXP[id].map(function(x){return x.replace("|Your voice is cutting.|","|I can only hear parts of what you say.|")});
 CAN[id]="handle a work call, solve connection problems and ask for what you need politely";PTX_CAN[id]="Eu consigo conduzir uma ligação de trabalho, resolver problemas de conexão e pedir o que preciso com educação.";
 LESSON_GAME[id]=["tennis","hoops"];
})();

/* ---------- Presenting results (B2, work 1): 1 describing change · 2 cause and effect ---------- */
(function(){
 var id="results",m=mod(id),I=INPUT2[id],A="Describing change: rose sharply / a sharp rise",B="Cause and effect: due to, as a result, which means",y=XB.y,r=XB.r,leg=LEG;
 REVIEWM[id]=["a2-4","b2-1"];
 Object.assign(m.sit,{pic:"📈☕📉",
  turns:[["So, how did sales go this quarter?",["They rose sharply in July.","They raised sharply in July.","They rose sharp in July."],"Rise has no object, and the adverb is sharply."],
   ["And in Europe?",["There was a slight fall.","There was a slightly fall.","There was a slight fell."],"Before a noun, use an adjective: a slight fall."],
   ["By how much?",["They fell by three per cent.","They fell in three per cent.","They felt by three per cent."],"Use by for the size of the change. The past of fall is fell."],
   ["And what about September?",["Sales levelled off at ten thousand bags.","Sales levelled out of ten thousand bags.","Sales were level off at ten thousand bags."],"Level off means stop rising or falling."]]});
 GRSET(id,A,{use:"You can describe figures in two ways. Use a verb and an adverb: sales rose sharply. Or use an adjective and a noun: a sharp rise in sales. Use by for the size of the change.",
  pt:"Há dois jeitos de descrever números. Use verbo e advérbio: sales rose sharply = as vendas subiram muito. Ou use adjetivo e substantivo: a sharp rise in sales = uma forte alta nas vendas. Para dizer quanto mudou, use by: rose by eight per cent. Rise não tem objeto (sales rose). Raise precisa de um objeto (we raised our prices).",
  form:[["Verb and adverb","Sales rose sharply in July."],["Adjective and noun","There was a sharp rise in sales."],["The size of the change","Total sales rose by eight per cent."],["The end of a change","After that, they levelled off."],["raise and an object","We raised our prices."]],bad:["Sales raised sharply in July.","Sales rose sharply in July."]});
 GRSET(id,B,{use:"Use due to or because of and a noun to give the cause. Use as a result, so or which means to give the effect.",
  pt:"Para a causa, use due to ou because of e um substantivo: due to the strike = por causa da greve. Para o efeito, use as a result (como resultado), so (então) ou which means (o que significa). Depois de because sozinho, use uma frase completa: because costs went up.",
  form:[["The cause with a noun","The delay was due to a strike."],["The cause with a sentence","It's late because the workers are on strike."],["The effect in a new sentence","As a result, two buyers left."],["The effect in the same sentence","A café chain called us, so orders jumped."],["What the fact means","Orders have doubled, which means we need more people."]],bad:["The delay was due the strike.","The delay was due to the strike."]});
 GR[id].qc=[["Rents have ___ sharply in our area.",["risen","raised","rose"]],["There was a ___ drop in temperature at night.",["sudden","suddenly","suddenness"]],["The road is closed ___ a fallen tree.",["because of","because","so"]],["The last bus has gone, ___ means we're walking.",["which","what","who"]]];
 XB.par(id,[
  [[["**Verb + adverb**.",["Sales **rose sharply** in July."]],["**Adjective + noun**.",["There was **a slight fall** in Europe."]],["**by**: the size of the change.",["Total sales **rose by** eight per cent."]]],
   {tips:["Keep the pairs together: rose sharply, a sharp rise.","The past of rise is rose, and the past of fall is fell.","We raised our prices has an object. Sales rose doesn't have one."],tl:[["As vendas subiram muito.","Sales rose sharply."],["Houve uma pequena queda.","There was a slight fall."],["Elas subiram 8%.","They rose by 8%."]],note:"Portuguese uses subir for both ideas. English says Sales rose, but We raised our prices. Portuguese says subiram 8%, and English usually adds by: rose by 8%."},
   "Sales ROSE SHARPLY. It was A SHARP RISE.","rose,fell,sharply,slightly,a slight fall,a dramatic increase,doubled,levelled off,peak,by",["subiram muito|rose sharply","uma pequena queda|a slight fall","subiram 8%|rose by 8%"]],
  [[["**The cause**: due to or because of + noun.",["The fall was **due to** the cost of shipping."]],["**The effect**: as a result or so.",["**As a result**, two buyers left.","A big chain called us, **so** orders jumped."]],["**What it means**: which means.",["Orders have doubled, **which means** the team can't keep up."]]],
   {tips:["After due to and because of, use a noun. After because, use a sentence.","As a result starts a new sentence, and a comma follows it.","Which means explains the whole idea before it."],tl:[["Foi por causa da greve.","It was due to the strike."],["Como resultado, perdemos clientes.","As a result, we lost customers."],["Os pedidos dobraram, o que significa mais trabalho.","Orders doubled, which means more work."]],note:"Portuguese says o que significa. English uses which, not what, for the whole idea before it: Orders doubled, which means more work."},
   "DUE TO gives the cause. AS A RESULT gives the effect.","due to,because of,As a result,so,which means",["por causa da|due to","Como resultado|As a result","o que significa|which means"]]]);
 GXWHY[id]=[{x:["Sales raised sharply","Sales rose 8% of"],pt:["As vendas [subiram] [8%].","[Aumentamos] os preços."],en:["Sales [rose] [by 8%].","We [raised] our prices."],tip:"Rise has no object. Raise needs one."},
  {x:["due the strike","…, what means more work"],pt:["[por causa da] greve","…, [o que significa] mais trabalho"],en:["[due to] the strike","…, [which means] more work"],tip:"Use due to and a noun, and which for the whole idea."}];
 I.grN=1;
 I.conv=[
  ["them","Right, let's look at the numbers. How did the third quarter go?","Certo, vamos ver os números. Como foi o terceiro trimestre?"],
  ["me","Quite well, overall. As you can see on this chart, total sales **rose by** eight per cent.","Bem, no geral. Como você pode ver neste gráfico, as vendas totais subiram oito por cento."],
  ["them","Not bad! Which market did best?","Nada mal! Qual mercado foi melhor?"],
  ["me","Japan, by far. Sales there **rose sharply** in July and **reached a peak** of twelve thousand bags in August.","O Japão, de longe. As vendas lá subiram muito em julho e atingiram um pico de doze mil sacas em agosto."],
  ["them","Impressive. And after that?","Impressionante. E depois disso?"],
  ["me","They **fell slightly** in early September, and then they **levelled off**.","Elas caíram um pouco no começo de setembro e depois se estabilizaram."],
  ["them","And Europe, which worries me much more?","E a Europa, que me preocupa muito mais?"],
  ["me","There was **a slight fall** of about three per cent. Germany was the main problem.","Houve uma pequena queda, de uns três por cento. A Alemanha foi o principal problema."],
  ["them","I see. What about online? I hear the web shop is busy.","Entendo. E a internet? Ouvi dizer que a loja virtual está movimentada."],
  ["me","Orders **have doubled** since March. That's **a dramatic increase** for a shop that's only a year old.","Os pedidos dobraram desde março. É um aumento enorme para uma loja que só tem um ano."],
  ["them","Excellent! But what's this last chart? The line **drops to zero** in September!","Excelente! Mas o que é este último gráfico? A linha cai para zero em setembro!"],
  ["me","Ah, that's the coffee in our own kitchen. The machine broke.","Ah, esse é o café da nossa própria cozinha. A máquina quebrou."],
  ["them","A coffee company without coffee? Now that's what I call a crisis!","Uma empresa de café sem café? Isso, sim, é o que eu chamo de crise!"]];
 I.brk=[0,4,8];I.ans=[-1,3,7,11];
 I.convQs=[
  ["What is the purpose of this meeting?",["To review three months of business.","To choose a new market for next year.","To plan the opening of a web shop."],"gist","You show Martin the results of the third quarter, market by market."],
  ["How do you describe the quarter in general?",["Good, but not perfect.","The best one so far.","Worse than you expected."],"inference","You say that it went quite well, overall."],
  ["What happened to sales in Japan in September?",["They stopped changing after a small drop.","They went back to the level of early July.","They kept falling until the end of the month."],"paraphrase","They fell slightly, and then they levelled off."],
  ["What does Martin find the most alarming?",["The situation in the kitchen.","The growth of the web shop.","The age of the online shop."],"inference","He jokes that a coffee company without coffee is a real crisis."]];
 I.l2=Object.assign({},XB.nl,{who:"Finance director",name:"Ms Okoye",
  sit:{t:"Explaining the figures to the board",en:"A week later, you present the same results to the board. Ms Okoye, the finance director, wants to know why the figures changed.",pt:"Uma semana depois, você apresenta os mesmos resultados à diretoria. A Sra. Okoye, diretora financeira, quer saber por que os números mudaram.",pic:"📊🚢☕"},
  warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["The price of bread ___ twice last year.",["rose","raised","risen"],"recall","The past of rise is rose. Raise needs an object."],
   ["There was a ___ drop in traffic during the holidays.",["sharp","sharply","sharpen"],"recall","Before a noun, use an adjective: a sharp drop."],
   ["The number of students fell ___ forty this term.",["by","in","at"],"recall","Use by for the size of the change."],
   ["After a busy summer, bookings levelled ___ in autumn.",["off","up","in"],"recall","Level off means stop rising or falling."]],
  conv:[
   ["them","Thank you. Now, the fall in Europe. What was behind it?","Obrigada. Agora, a queda na Europa. O que causou isso?"],
   ["me","It was mainly **due to** the cost of shipping from Santos, which went up by fifteen per cent in July.","Foi principalmente por causa do custo do frete de Santos, que subiu quinze por cento em julho."],
   ["them","So we raised our prices?","Então nós aumentamos os nossos preços?"],
   ["me","We did, slightly. **As a result**, two German buyers moved to a cheaper supplier.","Aumentamos, um pouco. Como resultado, dois compradores alemães mudaram para um fornecedor mais barato."],
   ["them","I see. And the rise in Japan? Was that luck?","Entendo. E a alta no Japão? Foi sorte?"],
   ["me","Partly. A big café chain started buying from us in June, **so** orders jumped in July.","Em parte. Uma grande rede de cafeterias começou a comprar da gente em junho, então os pedidos deram um salto em julho."],
   ["them","And the web shop?","E a loja virtual?"],
   ["me","Orders have doubled **because of** our new ads, **which means** the team can't keep up.","Os pedidos dobraram por causa dos nossos anúncios novos, o que significa que a equipe não está dando conta."],
   ["them","What do you suggest, then?","O que você sugere, então?"],
   ["me","Hiring two more people. That way, we could answer every customer within a day.","Contratar mais duas pessoas. Assim, poderíamos responder a todos os clientes em até um dia."],
   ["them","Send me the costs, and we'll vote next month. By the way, why does everyone look so sleepy today?","Me mande os custos, e votamos no mês que vem. Aliás, por que está todo mundo com cara de sono hoje?"],
   ["me","That's **due to** the coffee machine in the kitchen. It's been broken since September.","É por causa da máquina de café da cozinha. Ela está quebrada desde setembro."],
   ["them","In a coffee company? We can't wait for a vote. Buy a new one today!","Numa empresa de café? Não dá para esperar uma votação. Compre uma nova hoje!"]],
  brk:[0,4,8],ans:[-1,3,7,11],
  convQs:[
   ["What does Ms Okoye mainly want to understand?",["Why the figures changed.","How the charts were made.","Who prepared the results."],"gist","She asks what was behind the fall, and if the rise was luck."],
   ["Why did two German buyers leave?",["They found a better price elsewhere.","Their coffee arrived late from Santos.","They preferred to buy online."],"inference","Your prices went up slightly, so they moved to a cheaper supplier."],
   ["What is the problem with the web shop?",["It has more orders than it can handle.","It spends too much money on its ads.","It depends on a single big customer."],"paraphrase","The orders have doubled, and the team can't keep up."],
   ["What does Ms Okoye decide straight away?",["To replace a machine.","To hire two people.","To vote on the costs."],"inference","The new jobs need a vote, but she wants a new coffee machine today."]],
  nuT:B,nuEx:{},
  prodStep:"Your turn: explain the reasons",prodTitle:["Explain a change and its effects","Explique uma mudança e os seus efeitos"],
  prodIntro:["Think of something that changed at work, at school or in your city. Write 3 sentences.","Pense em algo que mudou no trabalho, na escola ou na sua cidade. Escreva 3 frases."],
  prodDone:["Real task: you explained a change and its effects","Tarefa real: você explicou uma mudança e os seus efeitos"],
  prod:[["The cause of the change (due to / because of)","A causa da mudança (due to / because of)","Rents went up because of the new metro station."],
   ["The effect of the change (As a result, … / …, so …)","O efeito da mudança (As a result, … / …, so …)","As a result, some families moved to other areas."],
   ["What the change means for you (…, which means …)","O que a mudança significa para você (…, which means …)","My friends live far away now, which means I see them less."]],
  need:[["\\b(due to|because of|owing to|thanks to|as a result of|caused by)\\b","Use due to or because of and a noun: Rents went up because of the new metro station.","Use due to ou because of e um substantivo: Rents went up because of the new metro station."],
   ["\\b(as a result|so|therefore|consequently|that's why|that is why|which is why|led to|resulted in)\\b","Use as a result or so: As a result, some families moved to other areas.","Use as a result ou so: As a result, some families moved to other areas."],
   ["\\bwhich (also |probably |really )?(means|meant|will mean)\\b","Use which means: My friends live far away now, which means I see them less.","Use which means: My friends live far away now, which means I see them less."]],
  checks:[["\\b(in result|as result|as a consequence of that that)\\b","Say as a result: As a result, some families moved.","Diga as a result: As a result, some families moved."],
   ["\\bdue (?!to\\b|date|diligence|in\\b|on\\b|by\\b|for\\b|at\\b)(the|a|an|our|their|my|higher|lower|bad|good)\\b","Use due to and a noun: due to the strike.","Use due to e um substantivo: due to the strike."],
   ["\\bwhat means\\b","Use which for the whole idea: …, which means more work.","Use which para a ideia toda: …, which means more work."],
   ["\\b(sales|prices|costs|profits|orders|exports|rents) (raised|raises)\\b","Without an object, use rise: Prices rose.","Sem objeto, use rise: Prices rose."]],
  prac:[
   ["The concert started late ___ a problem with the lights.",["due to","due","because"],"grammar","Before a noun, use due to or because of."],
   ["The factory closed. ___, hundreds of people lost their jobs.",["As a result","In result","Because of"],"grammar","To give the effect in a new sentence, use As a result."],
   ["The gym is being repaired, ___ means we're training outside.",["which","what","who"],"grammar","Which refers to the whole idea before the comma."],
   ["We stayed at home ___ the roads were covered in ice.",["because","because of","due to"],"grammar","The roads were covered in ice is a full sentence, so use because."],
   ["Two waiters were ill, ___ the manager served the tables.",["so","due to","because of"],"grammar","So gives the effect in the same sentence."],
   ["The airline has ___ its prices again.",["raised","risen","rose"],"grammar","There's an object, its prices, so use raise."],
   ["___ lost two clients, the company changed its strategy.",["Having","Have","Had been"],"grammar","The first action was finished before the second: Having and the participle."]],
  cans:[["I can explain why something changed: It was due to the cost of shipping.","Eu sei explicar por que algo mudou: It was due to the cost of shipping."],["I can say what happened next: As a result, two buyers left.","Eu sei dizer o que aconteceu depois: As a result, two buyers left."],["I can say what a fact means: Orders have doubled, which means we need more people.","Eu sei dizer o que um fato significa: Orders have doubled, which means we need more people."]]});
 I.l2.nuEx[B]=["It was mainly due to the cost of shipping from Santos.","As a result, two German buyers moved to a cheaper supplier.","Orders have doubled, which means the team can't keep up."];
 Object.assign(GSL[id][A],{
  story:'You '+r("show")+' Martin the charts. Sales in Japan '+y("rose sharply")+' in July. In Europe, there '+r("was")+' '+y("a slight fall")+'. Online orders '+y("have doubled")+'. Then he '+r("sees")+' a line that '+y("drops to zero")+'. It '+r("is")+' the coffee in your own kitchen!',
  vis:XB.rows("Verb and adverb: sales rose sharply. Adjective and noun: there was a sharp rise in sales.",[["📈 verb + adverb","Sales "+y("rose sharply")+"."],["📈 adjective + noun","There was "+y("a sharp rise")+" in sales."]]),
  rule:"Describe a change with a verb and an adverb, or with an adjective and a noun.",
  uses:[{n:"Verb + adverb",v:{s:[["Sales","n"],["rose","v"],["sharply","k"]]},u:"The adverb says how the figure moved.",e:"Sales in Japan [fell slightly] in September."},
   {n:"Adjective + noun",v:{s:[["a","n"],["slight","k"],["fall","v"]]},u:"The idea is the same. Start with There was.",e:"There was [a slight fall] in Europe."},
   {n:"rise or raise?",v:{two:[["no object","Sales **rose** by 8%.",1],["an object","We **raised** our prices.",1]]},u:"Use by for the size of the change.",e:"Total sales [rose by] eight per cent."}],
  pt:"As vendas subiram muito = Sales rose sharply · uma pequena queda = a slight fall",
  tip:'“Subir” has two verbs in English. Sales '+y("rose")+' on their own, but we '+y("raised")+' our prices. And don’t forget '+y("by")+': they rose '+y("by")+' 8%.',
  qs:[["The number of visitors ___ sharply in spring.",["rose","raised","risen"]],["There was a ___ increase in complaints.",["slight","slightly","slightness"]],["In the story, which chart is a surprise for Martin?",["The one about the kitchen.","The one about Japan.","The one about Europe."]]],
  ptx:{rule:"Descreva uma mudança com verbo e advérbio ou com adjetivo e substantivo.",n:["Verbo + advérbio","Adjetivo + substantivo","rise ou raise?"],u:["O advérbio diz como o número mudou.","A ideia é a mesma. Comece com There was.","Use by para dizer quanto mudou."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = como os números mudaram"),
   tip:'“Subir” tem dois verbos em inglês. Sales '+y("rose")+' sozinhas, mas we '+y("raised")+' our prices. E não esqueça o '+y("by")+': they rose '+y("by")+' 8%.'}});
 Object.assign(GSL[id][B],{
  story:'Ms Okoye '+r("wants")+' reasons. The fall in Europe '+r("was")+' '+y("due to")+' the cost of shipping. You '+r("raised")+' your prices. '+y("As a result")+', two buyers '+r("left")+'. Online orders '+r("have doubled")+', '+y("which means")+' the team '+r("can’t keep up")+'.',
  vis:XB.rows("Cause: shipping got more expensive. Effect: as a result, two buyers left.",[["🚢 cause",y("due to")+" the cost of shipping"],["📉 effect",y("As a result")+", two buyers left."]]),
  rule:"Due to gives the cause. As a result, so and which means give the effect.",
  uses:[{n:"The cause",v:{s:[["due to","k"],["+ noun","n"],["because","k"],["+ sentence","n"]]},u:"After due to and because of, use a noun.",e:"The fall was [due to] the cost of shipping."},
   {n:"The effect",v:{two:[["new sentence","**As a result**, …",1],["same sentence","…, **so** …",1]]},u:"Say what happened next.",e:"[As a result], two German buyers left."},
   {n:"What it means",v:{ic:"➡️",cap:"which = the whole idea before it"},u:"Explain why the fact is important.",e:"Orders have doubled, [which means] the team can’t keep up."}],
  pt:"por causa do frete = due to the cost of shipping · o que significa = which means",
  bad:["The fall was due the cost of shipping.","The fall was "+y("due to")+" the cost of shipping."],
  tip:'“Como resultado” is '+y("as a result")+', and never “in result”. “O que significa” is '+y("which means")+', and never “what means”.',
  qs:[["The game was stopped ___ the heavy rain.",["due to","due","because"]],["My laptop broke, ___ means I can't work today.",["which","what","who"]],["In the story, why did two buyers leave?",["Because of the new prices.","Because of the late ships.","Because of the web shop."]]],
  ptx:{rule:"Due to dá a causa. As a result, so e which means dão o efeito.",n:["A causa","O efeito","O que significa"],u:["Depois de due to e because of, use um substantivo.","Diga o que aconteceu depois.","Explique por que o fato é importante."],note:[null,null,null],
   leg:leg("Rosa = os verbos da história","Amarelo = causas e efeitos"),
   tip:'“Como resultado” é '+y("as a result")+', e nunca “in result”. “O que significa” é '+y("which means")+', e nunca “what means”.'}});
 XB.out(id,["Electricity is expected to get cheaper."]);
 XB.fix(id,{"Orders doubled, ___ means more work.|which":"what|who","Which sentence is correct?|Orders doubled, which means more work.":"Orders doubled, what means more work.|Orders doubled, which mean more work.","The highest point on a chart is the…|peak":"pick|beak"});
 m.build=["Our costs fell slightly in May.","There was a sharp rise in exports.","Visitor numbers have doubled this year.","Profits reached a peak in August."];
 ["Sales rose sharply in July.","There was a slight fall in Europe.","The delay was due to bad weather.","Orders doubled, which means more work."].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 m.quiz=[["Sales ___ by 12% in the second quarter.",["rose","raised","arose"],"Rise has no object, and its past is rose."],
  ["There was a ___ increase in online orders.",["sharp","sharply","sharpen"],"Before a noun, use an adjective: a sharp increase."],
  ["Prices fell ___ after the new contract.",["slightly","slight","slighter"],"After a verb, use an adverb: fell slightly."],
  ["Costs went up ___ 5%.",["by","in","of"],"Use by for the size of the change."],
  ["Exports reached a ___ of 40,000 bags in July.",["peak","top","pick"],"The highest point is a peak."],
  ["The delay was ___ to bad weather at the port.",["due","because","caused"],"Before a noun, use due to."],
  ["Demand grew, ___ we hired more staff.",["so","due to","because of"],"So gives the effect in the same sentence."],
  ["Online sales doubled, ___ means we need a bigger team.",["which","what","who"],"Which refers to the whole idea before the comma."],
  ["___ a result, profits went up.",["As","In","For"],"The fixed phrase is As a result."]];
 CAN[id]="describe figures in a results meeting, and explain their causes and effects";PTX_CAN[id]="Eu consigo descrever números numa reunião de resultados e explicar as causas e os efeitos deles.";
 LESSON_GAME[id]=["duel","race"];
})();

/* ---------- Present and persuade (C1, work and lab 5): 1 signposting · 2 negotiating · 3 hedging ---------- */
(function(){
 var id="persuade",m=mod(id),I=INPUT2[id],A="Signposting a presentation",N="Persuading and negotiating",H="Hedging and softening",y=XB.y,r=XB.r,mu=function(s){return '<span style="color:var(--muted)">'+s+'</span>'};
 m.g="Signposting a presentation · Negotiating a deal · Careful claims";
 Object.assign(m.sit,{pic:"🎤🚐⚡",turns:[
   ["Right, the floor is yours.",["Thank you. I'd like to begin by outlining the problem.","Thank you. I'd like to begin outline the problem.","Thank you. I'd like to begin by outline the problem."],"After begin by, use -ing."],
   ["Those fuel bills look high.",["They are, as you can see from this chart.","They are, how you can see from this chart.","They are, as you can see of this chart."],"To refer to a visual, say As you can see from this chart."],
   ["Fine. So what's the answer?",["This brings me to my proposal: electric vans.","This takes me for my proposal: electric vans.","This passes me to my proposal: electric vans."],"To move on to a new point, say This brings me to."],
   ["We're nearly out of time.",["To sum up, the plan is cheap and safe.","To resume, the plan is cheap and safe.","In resume, the plan is cheap and safe."],"To close, say To sum up. Resume means start again after a pause."]]});
 /* same order as the lessons */
 GRMOVE(id,H,2);[C1USES[id],C1SAY[id]].forEach(function(a){if(a)a.push(a.splice(1,1)[0])});
 GRSET(id,A,{use:"Signposts tell the audience where you are and where you're going. Open with your aim, mark each move to a new point, refer to your visuals, and close with a summary and an invitation to ask questions.",
  form:[["Open","I'd like to begin by outlining the problem."],["Move on","Moving on to the costs, charging is far cheaper."],["Put a point off","I'll come back to that in a moment."],["Show a visual","As you can see from this chart, fuel is a third of our costs."],["Close","To sum up, the plan means low risk and lower costs."]],bad:["To resume, the plan saves money.","To sum up, the plan saves money."]});
 GRSET(id,N,{use:"In a negotiation, never give something for nothing. Attach a condition to every offer, explore an idea before you promise it, and ask the other side to move.",
  form:[["Set a condition","Provided that the price stays the same, we'll sign."],["Give it more weight","We'll sign on condition that the price stays the same."],["Explore an idea","Were we to go that low, we'd need something in return."],["Ask for a move","Would you be willing to meet us halfway?"]],bad:["Provided that we will get approval, we'll start in May.","Provided that we get approval, we'll start in May."]});
 GRSET(id,H,{use:"Hedging makes a claim sound careful, so people find it easier to believe. Use seem or appear, modal verbs and softening adverbs, and admit a weakness before your opponent finds it.",
  form:[["Seem and appear","The figures would appear to suggest a saving."],["Quite possibly","Diesel prices may well have helped."],["Not completely","That's true to some extent."],["A gentle suggestion","It might be worth adding two chargers."]],bad:["It might be worth to add two chargers.","It might be worth adding two chargers."]});
 GR[id].qc=[["I'd like to begin by ___ a question.",["asking","ask","to ask"]],["Let me come ___ to that point later.",["back","behind","return"]],["Provided we ___ on time, the client will sign.",["deliver","will deliver","would deliver"]],["There ___ to be a gap in the data.",["seems","seem","is seeming"]]];
 HOOK[id]=["Open, move on, show, close. And TO SUM UP, never to resume.","Never give something for nothing: PROVIDED THAT…, WERE WE TO…","Careful sounds credible: the figures WOULD APPEAR TO SUGGEST…"];
 C1USES[id]=[[["**Open** with begin by + -ing.",["I'd like to **begin by outlining** the problem."]],["**Move on** to a new point.",["**This brings me to** my main point.","**Moving on to** the costs, charging is far cheaper."]],["**Close** with a summary.",["**To sum up**, it means low risk and lower costs."]]],
  [["**Set a condition**, with the present.",["**Provided that** the price **stays** the same, we'll sign."]],["**Explore** an idea without a promise.",["**Were we to** go that low, we'd need something in return."]],["**Ask** the other side to move.",["**Would you be willing to** meet us halfway?"]]],
  [["**Careful claims**: seem and appear.",["**There seems to be** a clear saving on repairs."]],["**Admit** a weakness, but not all of it.",["That's true **to some extent**."]],["**Suggest** gently: worth + -ing.",["It might be **worth adding** two chargers."]]]];
 I.grN=1;
 I.conv=[
  ["them","Right, you've got fifteen minutes. Convince me.",""],
  ["me","Thank you. **I'd like to begin by outlining** the problem. Last year, our vans burnt almost two hundred thousand litres of diesel.",""],
  ["them","And fuel prices are only heading one way. Yes, yes, go on.",""],
  ["me","Exactly. **As you can see from** this chart, fuel and repairs now account for nearly a third of our delivery costs.",""],
  ["them","That's hardly news to me. So what are you proposing?",""],
  ["me","**This brings me to** my main point: a six-month pilot with three electric vans.",""],
  ["them","Electric vans cost a fortune. I've seen the prices.",""],
  ["me","**I'll come back to** the costs in a moment, if I may. **Let's turn first to** the drivers. I interviewed six of them last week.",""],
  ["them","Let me guess. They hate the idea.",""],
  ["me","Four were keen, in fact, and the others were willing to try. **Moving on to** the costs, charging comes to about a quarter of what we spend on diesel.",""],
  ["them","“About” a quarter? I'd want something more solid than that before I signed anything.",""],
  ["me","Which is precisely what a pilot would give us. **To sum up**, it means low risk, lower costs and quieter streets. **I'd be happy to take** any questions.",""],
  ["them","Just the one. When can I drive one?",""]];
 I.brk=[0,4,8];I.ans=[-1,3,7,11];
 I.convQs=[
  ["What are you mainly trying to do?",["Win support for testing an idea on a small scale.","Persuade Catherine to replace every van at once.","Report on an experiment that has just finished."],"gist","You propose a pilot with only three vans, and you want Catherine's approval."],
  ["How does Catherine react to your first point?",["She's impatient, as it's obvious to her.","She's doubtful and asks for evidence.","She's impressed by how much fuel you use."],"feeling","She finishes the idea herself, and then she says “Yes, yes, go on.”"],
  ["Why don't you discuss the prices as soon as Catherine mentions them?",["You want to keep to your own order.","You haven't compared any prices yet.","You agree that the vans are too dear."],"inference","You promise to come back to the costs, and you turn to the drivers first."],
  ["What does Catherine's final question suggest?",["She's warming to the idea.","She's lost all her patience.","She hasn't been listening."],"inference","She began with doubts, but now she'd like to drive one of the vans herself."]];
 I.cans=[["I can open and close a talk: I'd like to begin by… To sum up,…","Eu sei abrir e fechar uma apresentação: I'd like to begin by… To sum up,…"],["I can guide my audience from one point to the next: This brings me to…","Eu sei conduzir o público de um ponto para o outro: This brings me to…"],["I can put off a difficult question politely: I'll come back to that in a moment.","Eu sei adiar uma pergunta difícil com educação: I'll come back to that in a moment."]];
 I.textQs=[
  ["What is the writer's main argument?",["Reducing the sense of risk persuades people.","A logical plan is bound to win in the end.","A proposal should never mention its price."],"gist","The writer says that decision-makers rarely object to the logic of a plan. They object to risk."],
  ["Why might a pilot make a director more likely to agree?",["It limits how much they stand to lose.","It proves that the idea will make money.","It moves the decision to somebody else."],"inference","Directors are afraid of looking foolish, and a small test makes that less likely."],
  ["According to the writer, confident predictions make presenters more credible.",["False","True","The text doesn't say"],"tfng","Presenters who overstate their case invite scepticism."],
  ["What does “invite scepticism” mean in paragraph 2?",["Make people more likely to doubt you.","Ask doubtful people to your meeting.","Welcome criticism in a polite way."],"vocab","Here, invite means cause a reaction that you don't want."],
  ["Why does the writer use the word “paradoxically”?",["The result is the opposite of what you'd expect.","The advice comes from people who disagree.","The evidence for the claim is rather weak."],"inference","You'd expect a weakness to damage your argument, but admitting it helps."]];
 I.l2=Object.assign({},XB.nl,{who:"Supplier",name:"Daniel",
  sit:{t:"Six months on: the van contract",en:"The pilot went well, and the board wants twenty electric vans. You meet Daniel, from the leasing company. You want a lower price, and he wants a longer contract.",pt:"O piloto deu certo, e a diretoria quer vinte vans elétricas. Você se reúne com o Daniel, da empresa de leasing. Você quer um preço menor, e ele quer um contrato mais longo.",pic:"🤝🚐💷"},
  warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["I'd like to begin ___ thanking our hosts.",["by","in","for"],"recall","Use begin by and a verb with -ing."],
   ["___, the new library will be cheaper and greener. Any questions?",["To sum up","To resume","To summary"],"recall","To close a talk, say To sum up. Resume means start again after a pause."],
   ["This ___ me to the question of safety.",["brings","passes","arrives"],"recall","To move on to a new point, say This brings me to."],
   ["As you can see ___ the map, the two schools are very close.",["from","of","by"],"recall","To refer to a visual, say As you can see from."]],
  conv:[
   ["them","Good to see you again. I hear the pilot was a success.",""],
   ["me","It was, so the board wants twenty vans. What we need before we sign, though, is a price that makes sense at that scale.",""],
   ["them","Our standard rate is four hundred pounds a month per van, on a three-year contract.",""],
   ["me","I take your point, but twenty vans is hardly a standard order. **Would you be willing to come** down to three hundred and fifty?",""],
   ["them","That's quite a drop. **Were we to go** that low, we'd need something in return.",""],
   ["me","Such as?",""],
   ["them","A longer commitment. You can have three-fifty, **provided that** you **sign** for five years.",""],
   ["me","Five years is a long time in a market that's changing so fast. **Could you meet us halfway**? Four years, at three hundred and seventy.",""],
   ["them","Possibly, **as long as** you **use** our charging service as well.",""],
   ["me","That's fine by me, **on condition that** the charging price **stays** the same for the whole four years.",""],
   ["them","You drive a hard bargain! All right, it's a deal. I'll put it in writing by Wednesday.",""],
   ["me","Wonderful. Oh, and our director has one last condition. Hers has to be red.",""]],
  brk:[0,3,7],ans:[-1,2,6,10],
  convQs:[
   ["What is your main aim in this meeting?",["To get better terms for a bigger order.","To show Daniel the results of the pilot.","To end a contract earlier than planned."],"gist","You want twenty vans, and you want a lower price because of the number."],
   ["Why do you mention the scale of the order?",["To hint that it deserves a discount.","To show that the pilot was too small.","To explain why you need more time."],"inference","You ask for a price that makes sense at that scale, so you expect to pay less per van."],
   ["How does Daniel respond to your first offer?",["He might accept it, but not for nothing.","He rejects it and repeats his standard rate.","He accepts it and asks for a faster payment."],"inference","Were we to go that low is a possibility, not a promise, and he wants something in return."],
   ["What do both sides finally accept?",["A figure between the two positions.","The price that you asked for first.","The length of a standard contract."],"paraphrase","They agree on £370, which is between £350 and £400."]],
  nuT:N,nuEx:{},
  prodStep:"Your turn: negotiate",prodTitle:["Negotiate something that you want","Negocie algo que você quer"],
  prodIntro:["Think of a rent, a salary, a project or a holiday with friends. Write 3 sentences to the other side.","Pense num aluguel, num salário, num projeto ou numas férias com amigos. Escreva 3 frases para o outro lado."],
  prodDone:["Real task: you negotiated a deal","Tarefa real: você negociou um acordo"],
  prod:[["Ask the other side to move (Would you be willing to…?)","Peça que o outro lado ceda (Would you be willing to…?)","Would you be willing to include the furniture in the rent?"],
   ["Explore an idea without a promise (Were we to… / If we were to…)","Explore uma ideia sem prometer (Were we to… / If we were to…)","Were I to stay for two years, could you lower the deposit?"],
   ["Make an offer with a condition (provided that / as long as / on condition that)","Faça uma oferta com uma condição (provided that / as long as / on condition that)","I'll paint the flat myself, provided that you pay for the materials."]],
  need:[["\\b(willing|prepared|ready|open|able) to\\b|\\bmeet (me|us) halfway\\b|\\bwould you (consider|mind)\\b|\\bwould it be possible\\b","Use Would you be willing to: Would you be willing to include the furniture?","Use Would you be willing to: Would you be willing to include the furniture?"],
   ["\\bwere (\\w+\\s+){1,4}to\\b|\\bif (\\w+\\s+){1,4}(were|was) to\\b|\\b(suppose|supposing|what if|should (i|you|we|they))\\b|\\bif\\b.*\\b(could|would|might|'d)\\b|\\b(could|would|might|'d)\\b.*\\bif\\b","Use Were we to or If we were to: Were I to stay for two years, could you lower the deposit?","Use Were we to ou If we were to: Were I to stay for two years, could you lower the deposit?"],
   ["\\b(provided|providing|as long as|so long as|on (the )?condition|unless|only if)\\b","Add a condition: I'll paint the flat, provided that you pay for the materials.","Acrescente uma condição: I'll paint the flat, provided that you pay for the materials."]],
  checks:[["\\b((provided|providing)( that)?|as long as|on condition that)\\s+(we|you|they|it|he|she|i|the \\w+)\\s+(will|would)\\b","After a condition, use the present: Provided that you deliver on time, we'll sign.","Depois da condição, use o presente: Provided that you deliver on time, we'll sign."],
   ["\\bwilling\\s+(?!to\\b)[a-z]+ing\\b","Use willing to and the verb: Would you be willing to wait?","Use willing to e o verbo: Would you be willing to wait?"],
   ["\\bin condition that\\b","Say on condition that.","Diga on condition that."],
   ["(^|[.!?,]\\s*)if (we|i|they) would\\b(?! like)","For a careful hypothesis, say Were we to or If we were to.","Para uma hipótese cuidadosa, diga Were we to ou If we were to."]],
  prac:[
   ["You can use my car, as long as you ___ it back clean.",["bring","will bring","would bring"],"grammar","After as long as, use the present, even about the future."],
   ["___ we to pay for a whole year now, would the price go down?",["Were","Would","Should"],"grammar","Were we to pay means If we were to pay. It explores an idea without a promise."],
   ["Would you be willing ___ the furniture?",["to leave","leaving","leave"],"grammar","After willing, use to and the verb."],
   ["They'll lend us the hall on ___ that we tidy up afterwards.",["condition","case","agreement"],"grammar","On condition that is a strong way to say only if."],
   ["We'd be happy to train your staff, but we'd need something in ___.",["return","turn","change"],"vocab","In return means in exchange for something that you give."],
   ["___ worries the tenants most is the noise at night.",["What","That","Which"],"grammar","To put one idea in focus, start with What."],
   ["I'd rather you ___ this offer with anyone else.",["didn't share","don't share","not share"],"grammar","After I'd rather you, use the past to talk about now."]],
  cans:[["I can ask the other side to move: Would you be willing to come down to £350?","Eu sei pedir que o outro lado ceda: Would you be willing to come down to £350?"],["I can explore an offer without a promise: Were we to go that low, we'd need something in return.","Eu sei explorar uma oferta sem prometer nada: Were we to go that low, we'd need something in return."],["I can attach a condition to an offer: Provided that you sign for five years…","Eu sei pôr uma condição numa oferta: Provided that you sign for five years…"]]});
 I.l2.nuEx[N]=["Would you be willing to come down to three hundred and fifty?","Were we to go that low, we'd need something in return.","You can have three-fifty, provided that you sign for five years."];
 I.l3=Object.assign({},XB.nl,{who:"Board member",name:"Mr Hale",
  sit:{t:"A year later: hard questions",en:"A year after the deal, you present the results of the electric vans to the board. One member, Mr Hale, doesn't trust your figures.",pt:"Um ano depois do acordo, você apresenta à diretoria os resultados das vans elétricas. Um dos conselheiros, o Sr. Hale, não confia nos seus números.",pic:"📊🤨🔌"},
  warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["Provided that the weather ___ dry, the wedding will be outdoors.",["stays","will stay","would stay"],"recall","After provided that, use the present, even about the future."],
   ["Were they ___ the hotel, dozens of people would lose their jobs.",["to close","to closing","close"],"recall","Were they to close means If they were to close."],
   ["Would the school be willing ___ us the projector?",["to lend","lending","lend"],"recall","After willing, use to and the verb."],
   ["I'll share my recipe ___ you keep it secret.",["on condition that","in condition that","on condition of"],"recall","The phrase is on condition that, and then a sentence."]],
  conv:[
   ["them","Your report says the vans have saved us a fortune. Frankly, I find that hard to believe.",""],
   ["me","“A fortune” may be overstating it. But **the figures would appear to suggest** a saving of around twenty-eight per cent on fuel.",""],
   ["them","That's a remarkably high number.",""],
   ["me","It is, admittedly. Diesel prices rose sharply last winter, which **may well have inflated** the difference **to some extent**.",""],
   ["them","So the saving might disappear if diesel gets cheaper?",""],
   ["me","Not entirely. **There seems to be** a clear saving on repairs as well, since electric vans have far fewer moving parts.",""],
   ["them","And the drivers? I've heard complaints about charging.",""],
   ["me","**It would seem that** most of those came from the long routes in the north. **It might be worth adding** two rapid chargers up there.",""],
   ["them","More spending, in other words.",""],
   ["me","**Arguably**, yes. But it's **a relatively small** cost compared with what we've saved so far.",""],
   ["them","Hmm. I'll look at the data again before I vote. One last thing. Does the red van outside really belong to Catherine?",""],
   ["me","**It would appear so**. She **tends to** take it home at weekends.",""]],
  brk:[0,4,8],ans:[-1,3,7,10],
  convQs:[
   ["What is your main strategy with Mr Hale?",["Admitting limits while defending the result.","Promising that the savings will continue.","Changing the subject when he disagrees."],"gist","You accept some of his doubts, but you keep your main argument."],
   ["Why do you mention last winter's diesel prices?",["They partly explain such a good result.","They prove that fuel will stay expensive.","They show that your report was late."],"inference","With dearer diesel, the difference looks bigger than in a normal year."],
   ["What do we learn about the drivers' complaints?",["They were mainly from one area.","They have already been dealt with.","They were about the size of the vans."],"paraphrase","Most of them came from the long routes in the north."],
   ["By the end, Mr Hale has decided how to vote.",["False","True","The text doesn't say"],"tfng","He'll look at the data again before he votes."]],
  nuT:H,nuEx:{},
  prodStep:"Your turn: sound careful",prodTitle:["Answer someone who doubts you","Responda a alguém que duvida de você"],
  prodIntro:["Think of a result, a trend or an opinion that people question. Write 3 careful sentences.","Pense num resultado, numa tendência ou numa opinião que as pessoas questionam. Escreva 3 frases cuidadosas."],
  prodDone:["Real task: you defended an idea with care","Tarefa real: você defendeu uma ideia com cuidado"],
  prod:[["A careful claim (would appear to / seems to / tends to)","Uma afirmação cuidadosa (would appear to / seems to / tends to)","The results would appear to suggest that people read more on paper."],
   ["A weakness that you admit (admittedly / may well / to some extent)","Um ponto fraco que você admite (admittedly / may well / to some extent)","Admittedly, the survey may well have been too short."],
   ["A gentle suggestion (It might be worth + -ing)","Uma sugestão gentil (It might be worth + -ing)","It might be worth asking younger readers as well."]],
  need:[["\\b(appear|seem|suggest|indicate|tend|arguabl|likely|may|might|could)\\w*\\b","Make the claim careful: The results would appear to suggest…","Deixe a afirmação cuidadosa: The results would appear to suggest…"],
   ["\\b(admittedly|to some extent|to a certain extent|to a degree|may well|might well|could well|somewhat|slightly|arguably|partly|not entirely|not necessarily|relatively|granted|i (accept|admit))\\b","Admit a weakness: Admittedly, the survey may well have been too short.","Admita um ponto fraco: Admittedly, the survey may well have been too short."],
   ["\\bworth\\b(\\s+\\w+)?\\s+\\w+ing\\b|\\b(might|could|may|perhaps|maybe)\\b.*\\b(want to|consider|try|help|wise|better|idea|look|ask|wait)\\w*\\b","Suggest gently: It might be worth asking younger readers.","Sugira com gentileza: It might be worth asking younger readers."]],
  checks:[["\\bworth\\s+to\\s+[a-z]+","After worth, use -ing: It might be worth waiting.","Depois de worth, use -ing: It might be worth waiting."],
   ["\\bmight worth\\b","Don't forget be: It might be worth waiting.","Não esqueça o be: It might be worth waiting."],
   ["\\bwould (appears|seems|suggests)\\b","After would, use the basic verb: would appear.","Depois de would, use o verbo na forma base: would appear."],
   ["\\bin some extent\\b","Say to some extent.","Diga to some extent."]],
  prac:[
   ["The survey would ___ to confirm what teachers already knew.",["appear","appears","appearing"],"grammar","After would, use the basic verb: would appear to confirm."],
   ["It might be worth ___ the neighbours before we build the wall.",["asking","to ask","ask"],"grammar","After worth, use -ing."],
   ["The exam was hard, but the heat may ___ have made it worse.",["well","good","much"],"grammar","May well means quite possibly."],
   ["I agree with you ___ some extent, but there's another side to it.",["to","in","at"],"grammar","The phrase is to some extent. It means partly."],
   ["Which reply is the most tactful?",["I'm not entirely convinced that's the cause.","You're wrong, and that isn't the cause at all.","That obviously isn't the cause, is it?"],"grammar","Not entirely convinced leaves some space for the other opinion."],
   ["Never ___ so many people at a board meeting.",["have I seen","I have seen","I saw"],"grammar","After Never at the beginning, the auxiliary comes before the subject."],
   ["If we hadn't run the pilot, we ___ in a much weaker position today.",["would be","will be","would have"],"grammar","The past is different in your imagination, and the result is now: would be."]],
  cans:[["I can make a careful claim: The figures would appear to suggest a saving.","Eu sei fazer uma afirmação cuidadosa: The figures would appear to suggest a saving."],["I can admit a weakness and keep my argument: That's true to some extent.","Eu sei admitir um ponto fraco e manter o meu argumento: That's true to some extent."],["I can suggest something tactfully: It might be worth adding two chargers.","Eu sei sugerir algo com tato: It might be worth adding two chargers."]]});
 I.l3.nuEx[H]=["The figures would appear to suggest a saving of around twenty-eight per cent.","There seems to be a clear saving on repairs as well.","It might be worth adding two rapid chargers up there."];
 var S=GSL[id];
 Object.assign(S[A],{
  story:'Catherine '+r("looks")+' at her watch. “'+y("I'd like to begin by outlining")+' the problem,” you '+r("say")+'. You '+r("show")+' a chart: “'+y("This brings me to")+' my main point.” She '+r("asks")+' about prices: “'+y("I'll come back to")+' the costs.” You '+r("finish")+': “'+y("To sum up")+', low risk!”',
  leg:LEG("Pink = the verbs in the story","Yellow = signposts"),
  rule:"Signposts guide your audience. Open, move on, show your visuals and close.",
  uses:[{n:"Open",v:{s:[["begin","n"],["by","k"],["outlining","v"]]},u:"Say how you will start.",e:"I’d like to begin [by outlining] the problem."},
   {n:"Keep control",v:{two:[["next","**Moving on to**…",1],["later","**I’ll come back to**…",1]]},u:"Mark each new point, and choose when to answer.",e:"[I’ll come back to] the costs in a moment."},
   {n:"Close",v:{ic:"🎯",cap:"**To sum up** (✗ to resume)"},u:"Summarise in one sentence. Then invite questions.",e:"[To sum up], it means low risk and lower costs."}],
  tip:'To resume is a false friend. It means start again after a pause. To close a talk, say '+y("To sum up")+' or In short.',
  qs:[["I'd like to begin ___ showing you a photo.",["by","in","for"]],["A question comes too early. What do you say?",["I'll come back to that.","I'll come behind to that.","I'll turn back of that."]],["Why does Catherine have to wait for the costs?",["You've planned another order.","You've lost the right chart.","You don't know the prices."]]]});
 Object.assign(S[N],{
  story:'You '+r("ask")+' for £350. Daniel '+r("hesitates")+': “'+y("Were we to go")+' that low, we’d need something in return.” You can have it, '+y("provided that")+' you '+r("sign")+' for five years. So you '+r("smile")+': “'+y("Could you meet us halfway")+'?”',
  leg:LEG("Pink = the verbs in the story","Yellow = offers and conditions"),
  rule:"Never give something for nothing. Attach a condition to every offer.",
  uses:[{n:"Set a condition",v:{s:[["provided that","k"],["you","n"],["sign","v"]],note:"✗ you will sign"},u:"Use the present, even about the future.",e:"You can have it, [provided that] you [sign] for five years."},
   {n:"Explore, don’t promise",v:{ic:"🤔",cap:"**Were we to**… = If we were to…"},u:"Talk about an offer before you accept it.",e:"[Were we to go] that low, we’d need something in return."},
   {n:"Ask for a move",v:{s:[["£350","n"],["£370","k"],["£400","n"]],note:"meet us halfway"},u:"Invite the other side to give a little.",e:"[Would you be willing to] come down to £350?"}],
  tip:'In Portuguese, “desde que você assine” has a special verb form. In English, use the simple present: '+y("provided that you sign")+', and never “you will sign”.',
  qs:[["As long as the price ___ fixed, we'll agree.",["stays","will stay","would stay"]],["___ we to sign for five years, would you lower the price?",["Were","Did","Would"]],["What does Daniel want in return for a lower price?",["A longer contract.","A faster payment.","A bigger order."]]]});
 Object.assign(S[H],{
  story:'Mr Hale '+r("doesn’t believe")+' your report. You '+r("stay")+' calm: “The figures '+y("would appear to suggest")+' a saving.” You '+r("admit")+' that diesel prices '+y("may well")+' have helped '+y("to some extent")+'. Then you '+r("add")+': “'+y("It might be worth")+' adding two chargers.”',
  leg:LEG("Pink = the verbs in the story","Yellow = careful language"),
  rule:"Say as much as the evidence shows, and no more. Careful sounds credible.",
  uses:[{n:"A careful claim",v:{s:[["would appear to","k"],["suggest","v"]]},u:"You report the evidence, not a certainty.",e:"The figures [would appear to suggest] a saving."},
   {n:"Admit a weakness",v:{ic:"⚖️",cap:"**may well** · **to some extent** · **admittedly**"},u:"Say it first. Then nobody can use it against you.",e:"Diesel prices [may well] have helped [to some extent]."},
   {n:"Suggest gently",v:{two:[["direct","You must add chargers.",0],["tactful","It might be worth adding chargers.",1]]},u:"After worth, use a verb with -ing.",e:"[It might be worth adding] two chargers."}],
  bad:["It might be worth to add two chargers.","It might be worth "+y("adding")+" two chargers."],
  tip:'“Parece haver um problema” has no subject in Portuguese. In a careful English sentence, start with '+y("There")+': '+y("There seems to be")+' a problem.',
  qs:[["The results would ___ to suggest a clear improvement.",["appear","appears","appearing"]],["It might be worth ___ a second opinion.",["getting","to get","get"]],["Why does the speaker mention diesel prices?",["They may partly explain the big saving.","They show that diesel is cheaper now.","They prove that the vans have failed."]]]});
 XB.out(id,["Now I'll pass to the costs."]);
 XB.fix(id,{"Let me begin ___ giving you some background.|by":"in|for","To ___ up, the proposal is low-risk.|sum":"resume|summary"});
 m.build=["I'd like to begin with a question.","This brings me to the results.","I'll come back to that later.","To sum up, we need your help."];
 ["I'd like to begin by outlining the problem.","It might be worth looking at the costs.","There seems to be a misunderstanding.","What we need is a clear plan."].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 m.quiz=[["I'd like to begin ___ outlining the main problem.",["by","in","for"],"Use begin by and a verb with -ing."],
  ["Let's now move ___ to the costs.",["on","in","at"],"Move on to means go to the next point."],
  ["To ___ up, the plan saves both money and time.",["sum","resume","summary"],"To close a talk, say To sum up."],
  ["I'll come ___ to your question at the end.",["back","behind","return"],"Come back to a point means discuss it later."],
  ["As you can see ___ this graph, the trend is clear.",["from","of","by"],"To refer to a visual, say As you can see from."],
  ["___ that the costs stay within budget, we'll go ahead.",["Provided","Unless","In case"],"Provided that means only if."],
  ["___ we to cancel the contract, we would lose the deposit.",["Were","Did","Would"],"Were we to cancel means If we were to cancel."],
  ["It might be worth ___ a smaller pilot first.",["running","to run","run"],"After worth, use -ing."],
  ["There ___ to be some confusion about the figures.",["seems","seem","is seeming"],"Confusion is singular, so say There seems to be."]];
 m.speed[7]=["There seems be a problem with the figures.",0,"There seems to be a problem with the figures."];
 CAN[id]="structure a talk, negotiate a deal and defend your ideas with careful language";PTX_CAN[id]="Eu consigo estruturar uma apresentação, negociar um acordo e defender as minhas ideias com uma linguagem cuidadosa.";
 LESSON_GAME[id]=["lift","duel","hoops"];
})();

/* colours, task and Portuguese of the new "build" sentences */
Object.assign(BD,{
 "I'll be living near the sea.":"svvddd|Describe your new address with a smile.|Vou morar perto do mar.",
 "Will you be bringing your guitar?":"vsvvoo|A musical friend is coming to stay. Ask.|Você vai trazer o seu violão?",
 "We won't be having classes in August.":"svvvodd|Tell a new student about the summer.|Não vamos ter aula em agosto.",
 "She'll be helping the new students.":"svvoao|Say what your friend's job is on the first day.|Ela vai ajudar os alunos novos.",
 "I'm calling about the late delivery.":"svooao|Say why you're ringing the shop.|Estou ligando por causa da entrega atrasada.",
 "Could you hold on a moment, please?":"vsvvddd|You need to check something. Ask the caller.|Você pode aguardar um momento, por favor?",
 "I'll call you back in ten minutes.":"svodddd|You're busy now. Make a promise.|Ligo de volta para você em dez minutos.",
 "I think you're still on mute.":"svsddd|A colleague is talking, but there's no sound.|Acho que você ainda está no mudo.",
 "Our costs fell slightly in May.":"ssvddd|Give your boss some small good news.|Os nossos custos caíram um pouco em maio.",
 "There was a sharp rise in exports.":"svoaooo|Describe a line that goes up fast.|Houve uma forte alta nas exportações.",
 "Visitor numbers have doubled this year.":"ssvvdd|Share a museum's success.|O número de visitantes dobrou este ano.",
 "Profits reached a peak in August.":"svoodd|Name the company's best month.|Os lucros atingiram o pico em agosto.",
 "I'd like to begin with a question.":"svvvooo|Open your talk and wake up the audience.|Gostaria de começar com uma pergunta.",
 "This brings me to the results.":"svoooo|Move on to the next part of your talk.|Isso me leva aos resultados.",
 "I'll come back to that later.":"svdood|Someone asks too early. Put it off politely.|Volto a esse ponto mais tarde.",
 "To sum up, we need your help.":"lllsvoo|Close your talk with one clear message.|Resumindo, precisamos da sua ajuda."});
