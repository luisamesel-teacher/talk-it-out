/* A2 everyday modules (08/12): eating out, the doctor and the pharmacy, one point per lesson */
var XA={y:function(s){return '<b class="gsy">'+s+'</b>'},r:function(s){return '<b class="gsr">'+s+'</b>'},
 leg:function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
 /* p = [uses,gx,hook,kw,hlt] of the point in position i of GR */
 par:function(id,i,p){[USES,GX,HOOK,KW,HLT].forEach(function(o,k){if(!o[id])o[id]=[];o[id][i]=p[k]})},
 /* old sentences that leave the games (two right answers or repeated): beginning of the text */
 out:function(id,L){var t=function(x){return typeof x==="string"?x:Array.isArray(x[1])?x[0]+"|"+x[1].join("|"):String(x[0])},f=function(a){if(a)for(var i=a.length-1;i>=0;i--){var s=t(a[i]);if(L.some(function(p){return s.indexOf(p)===0}))a.splice(i,1)}},m=mod(id);
  Object.keys(LSNX).forEach(function(n){var S=LSNX[n][id];if(S)["q","z","b"].forEach(function(k){f(S[k])})});Object.keys(BK[id]).forEach(function(k){f(BK[id][k])});f(ZAPX[id]);f(XQ[id]);f(m.raceX);f(m.quiz);f(m.speed)}};

/* ---------- Eating out: 1 ordering politely · 2 very or absolutely? ---------- */
(function(){
 var id="eatout",m=mod(id),I=INPUT2[id],A="Ordering politely",Q="Very or absolutely? Describing the food",y=XA.y,r=XA.r,leg=XA.leg;
 m.g="Ordering politely · very or absolutely?";m.sit.pic="🍽️🥩🍋";
 m.sit.en="You are at Rosie's, a restaurant in Los Angeles, with three friends. The server comes to your table.";m.sit.pt="Você está no Rosie's, um restaurante em Los Angeles, com três amigos. A garçonete chega à mesa.";
 I.grN=1;
 I.conv=[
  ["them","Hi, guys! **Can I get** you something to drink?","Oi, pessoal! Posso trazer algo para beber?"],
  ["me","Yes! **Could we have** some tap water? And **I'd like** a lemonade.","Sim! Pode trazer água da torneira? E eu queria uma limonada."],
  ["them","Coming right up! Are you ready to order?","É pra já! Vocês já querem pedir?"],
  ["me","We're still deciding. **Could we have** a few more minutes?","Ainda estamos escolhendo. Pode nos dar uns minutinhos?"],
  ["them","Of course! Take your time.","Claro! Fiquem à vontade."],
  ["me","(Later) Excuse me, what do you recommend for a vegetarian?","(Mais tarde) Com licença, o que você recomenda para quem é vegetariano?"],
  ["them","The mushroom pasta. It's our most popular dish.","A massa com cogumelos. É o nosso prato mais pedido."],
  ["me","Great. **Could I have** the pasta for my friend? And **I'll have** the steak, medium-rare.","Ótimo. Pode trazer a massa para a minha amiga? E eu vou querer o bife, ao ponto para mal passado."],
  ["them","Good choice! **Would you like** fries or a salad with that?","Boa escolha! Quer batata frita ou salada para acompanhar?"],
  ["me","Fries, please. And **can we get** the nachos to start?","Batata frita, por favor. E pode trazer os nachos de entrada?"],
  ["them","Sure! But they're huge. One plate is for six people!","Claro! Mas são enormes. Um prato dá para seis pessoas!"],
  ["me","And we're only four! **Can we have** a box too, please?","E nós somos só quatro! Pode trazer uma embalagem para viagem também, por favor?"],
  ["them","No problem. There's your lunch for tomorrow!","Sem problema. O seu almoço de amanhã está garantido!"]];
 I.brk=[0,5,8];I.ans=[-1,3,7,11];
 I.convQs=[
  ["What are you and Kayla talking about?",["The food you want tonight.","A problem with your food.","A table for next weekend."],"gist","You order drinks, main dishes and nachos."],
  ["Why does Kayla go away and come back later?",["You need time to choose.","The kitchen isn't open yet.","One of your friends is late."],"inference","“We're still deciding” means that you need a few more minutes."],
  ["Who is the vegetarian?",["A friend at your table.","The server called Kayla.","The person who orders."],"inference","You order the pasta for your friend and the steak for you."],
  ["Why do you ask for a box?",["There is too much food for four.","The nachos are for another table.","You want to eat outside."],"inference","One plate of nachos is for six people, so you take the rest home."]];
 I.text.body="We went to Rosie's on our first night in LA, and we loved it. The server, Kayla, was friendly and patient. First we asked, “**Could we have** some tap water?” It was free! Then I ordered an entrée salad, and a giant plate arrived. In the US, the entrée is the main dish, not the starter! My friend said, “**I'll have** the steak, medium-rare,” and it was perfect. At the end we asked, “**Can we get** a box, please?” A lot of people take the rest home. Be careful with the check. Tax isn't in the menu prices, and people usually leave a tip of about 20%. We only made one mistake. We ate too much! Next time, **I'd like** to try the burger.";
 I.text.pt="Fomos ao Rosie's na nossa primeira noite em LA e adoramos. A garçonete, a Kayla, foi simpática e paciente. Primeiro perguntamos: “Pode trazer água da torneira?” Era de graça! Depois eu pedi uma “entrée salad”, e chegou um prato gigante. Nos EUA, entrée é o prato principal, e não a entrada! Um amigo meu disse: “Vou querer o bife, ao ponto para mal passado”, e estava perfeito. No final perguntamos: “Pode trazer uma embalagem para viagem, por favor?” Muita gente leva o resto para casa. Cuidado com a conta. O imposto não está nos preços do cardápio, e as pessoas costumam deixar uma gorjeta de uns 20%. Só cometemos um erro. Comemos demais! Na próxima vez, eu quero provar o hambúrguer.";
 I.textQs=[
  ["What is this text?",["A visitor's opinion of a restaurant.","A server's advice to new cooks.","A complaint about a bad dinner."],"gist","A tourist tells other people about a good dinner at Rosie's."],
  ["In the US, an “entrée” is…",["the main part of the meal.","a small dish before the meal.","something sweet after the meal."],"vocab","Be careful! In Brazil, entrada is the first dish. In the US, the entrée is the main dish."],
  ["What was the surprise with the salad?",["The size.","The price.","The taste."],"inference","A giant plate arrived, because the entrée is the main dish."],
  ["At Rosie's, you pay more than the price on the menu.",["True","False","The text doesn't say"],"tfng","You also pay tax, and people usually leave a tip."]];
 I.l2={who:"Server",name:"Kayla",
  sit:{t:"A problem with the soup",en:"Your mom is visiting you in Los Angeles, and today is her birthday. You are having dinner at Rosie's, and the server asks about the food.",pt:"A sua mãe está visitando você em Los Angeles, e hoje é o aniversário dela. Vocês estão jantando no Rosie's, e a garçonete pergunta sobre a comida.",pic:"🍲🧂🎂"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["Good evening! ___ have the chicken, please.",["I'll","I'm","I'll to"],"recall","To order your food, say I'll have…"],
   ["___ we have a table outside, please?",["Could","Are","Would"],"recall","To ask politely, use Could we have…?"],
   ["I'd ___ a glass of orange juice, please.",["like","likes","liking"],"recall","I'd like is always the same: I'd like a glass of juice."],
   ["Would you like ___ the dessert menu?",["to see","see","seeing"],"recall","After would like, use to + verb: to see."]],
  conv:[
   ["them","So, how is everything tonight?","E aí, está tudo bem com o jantar?"],
   ["me","My steak is **absolutely** delicious! But there's a problem with my mom's soup.","O meu bife está simplesmente delicioso! Mas tem um problema com a sopa da minha mãe."],
   ["them","Oh no! What's wrong with it?","Ah, não! O que tem de errado com ela?"],
   ["me","I'm sorry, but it's **a bit** cold, and it's **too** salty for her.","Desculpe, mas está um pouco fria, e está salgada demais para ela."],
   ["them","I'm so sorry! Would you like the tomato soup instead?","Mil desculpas! Vocês querem a sopa de tomate no lugar dessa?"],
   ["me","Yes, please. She's **really** hungry!","Sim, por favor. Ela está com muita fome!"],
   ["them","Here it is. Is this one better?","Aqui está. Esta está melhor?"],
   ["me","Much better! It's **very** hot, and the taste is **absolutely** perfect.","Muito melhor! Está bem quente, e o sabor está simplesmente perfeito."],
   ["them","Great! And is the music OK for you?","Que bom! E a música, está boa para vocês?"],
   ["me","Well, it's **too** loud. My mom can't hear my jokes!","Bom, está alta demais. A minha mãe não consegue ouvir as minhas piadas!"],
   ["them","Maybe she's **very** lucky! Now, here's a surprise from the chef.","Talvez ela tenha muita sorte! Agora, uma surpresa do chef."],
   ["me","A birthday cake! Wow, it's **absolutely** huge! Thank you, Kayla!","Um bolo de aniversário! Uau, é simplesmente enorme! Obrigado(a), Kayla!"]],
  brk:[0,4,8],ans:[-1,3,7,10],
  convQs:[
   ["What happens at the birthday dinner?",["The server solves a problem.","The family leaves very early.","The server forgets the cake."],"gist","Kayla brings a better soup, and then a surprise from the chef."],
   ["What does your mom need?",["A warmer soup with less salt.","A bigger soup with more salt.","A steak and some cold water."],"paraphrase","The first soup is a bit cold, and it's too salty."],
   ["How does your mom probably feel about the second soup?",["She likes it.","It's too hot for her.","It isn't a big change."],"inference","It's very hot, and the taste is absolutely perfect."],
   ["Why does Kayla say “Maybe she's very lucky”?",["She's joking about your jokes.","She loves this kind of music.","She thinks the dinner is cheap."],"inference","Your mom can't hear your jokes. Kayla says that this is maybe a good thing!"]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: a problem with your food",use:"Start with sorry or excuse me. Then say the problem and ask for help.",pt:"Comece com sorry ou excuse me. Depois diga o problema e peça ajuda.",
   form:[["The problem","Excuse me, there's a problem with my soup."],["The wrong dish","Sorry, I didn't order this."],["Hot food","Could you heat it up, please?"],["Another one","Could I have another one, please?"]],
   ex:["Excuse me, there's a problem with my soup.","Sorry, I didn't order this.","Could you heat it up, please?"],bad:[["I not ordered this.","I didn't order this."],["Could you to heat it up?","Could you heat it up?"]]}],
  prodStep:"Your turn: a restaurant review",prodTitle:["Write a short restaurant review","Escreva uma avaliação curta de um restaurante"],
  prodIntro:["Think of a restaurant, a café or a snack bar you know. Write 3 sentences about it.","Pense num restaurante, num café ou numa lanchonete que você conhece. Escreva 3 frases sobre o lugar."],
  prodDone:["Real task: you wrote a restaurant review","Tarefa real: você escreveu uma avaliação de restaurante"],prodUnit:["sentences","frases"],
  prod:[["Something you loved, with absolutely","Uma coisa que você adorou, com absolutely","The chocolate cake was absolutely delicious."],
   ["How the place or the people are, with very or really","Como é o lugar ou como são as pessoas, com very ou really","The waiters are very friendly."],
   ["A small problem, with a bit or too","Um probleminha, com a bit ou too","The music was a bit loud."]],
  need:[["\\babsolutely\\s+\\w+","Use absolutely and a strong adjective: The cake was absolutely delicious.","Use absolutely e um adjetivo forte: The cake was absolutely delicious."],
   ["\\b(very|really)\\s+\\w+","Use very or really and an adjective: The waiters are very friendly.","Use very ou really e um adjetivo: The waiters are very friendly."],
   ["\\b(a bit|a little|too)\\s+\\w+","Use a bit or too and an adjective: The music was a bit loud.","Use a bit ou too e um adjetivo: The music was a bit loud."]],
  checks:[["\\bvery\\s+(perfect|delicious|amazing|terrible|huge|tiny|fantastic|freezing|enormous|awful|wonderful|excellent|horrible)\\b","Strong adjectives take absolutely or really: absolutely delicious.","Adjetivo forte pede absolutely ou really: absolutely delicious."],
   ["\\babsolutely\\s+(good|bad|big|small|cold|hot|nice|cheap|expensive|old|new|tasty|salty|sweet|noisy|loud|quiet|friendly|comfortable|tired|hungry)\\b","Good and cold are normal adjectives, so use very: very good.","Good e cold são adjetivos normais, então use very: very good."],
   ["\\b(too|very) much (expensive|cheap|big|small|hot|cold|salty|sweet|spicy|loud|noisy|slow|long|dry|hard|full|good|bad|nice|friendly|tasty)\\b","Say too or very and the adjective, with no much: too salty.","Diga too ou very e o adjetivo, sem much: too salty."],
   ["(?<!\\b(like|liked|love|loved|enjoyed|find|found|thought)\\s+(the|their|this|that)\\s+(\\w+\\s+)?)\\b(food|soup|cake|place|service|music|restaurant|waiter|coffee|pizza) (absolutely|very|too|a bit)\\s+\\w+","Don't forget is or was: The soup was very good.","Não esqueça is ou was: The soup was very good."]],
  prac:[
   ["Try this ice cream! It's ___ amazing!",["absolutely","very much","too much"],"grammar","Amazing is a strong adjective, so use absolutely."],
   ["I can't eat this curry. It's ___ spicy for me.",["too","too much","absolutely"],"grammar","It's more spicy than you want. It's a problem, so use too."],
   ["The waiter was ___ nice to our children.",["very","absolutely","a lot"],"grammar","Nice is a normal adjective, so use very."],
   ["Sorry, but my coffee is ___ cold.",["a bit","a lot","much"],"grammar","A bit makes the problem sound smaller and more polite."],
   ["The portions are ___ enormous. One plate is for three people!",["absolutely","a bit","very much"],"grammar","Enormous is a strong adjective. It means very, very big."],
   ["We can't order dessert. We don't have ___ money.",["enough","many","a few"],"grammar","You need more money for dessert, so you don't have enough."],
   ["This café is ___ than the place in the hotel.",["cheaper","more cheap","cheap"],"grammar","Cheap is a short adjective, so it takes -er: cheaper."]],
  cans:[["I can say I love the food: The cake is absolutely delicious!","Eu sei dizer que adorei a comida: The cake is absolutely delicious!"],["I can say what is wrong with a dish: It's too salty.","Eu sei dizer o que há de errado com um prato: It's too salty."],["I can complain politely: I'm sorry, but my soup is a bit cold.","Eu sei reclamar com educação: I'm sorry, but my soup is a bit cold."]]};
 I.l2.nuEx[Q]=["My steak is absolutely delicious!","The soup is too salty for her.","It's a bit cold.","She's really hungry!"];
 GRSET(id,A,{use:"To order, say I'll have… or I'd like… To ask for something, say Can I get…? or Could we have…? With a server, I want… sounds rude.",pt:"Em português pedimos com “me vê” ou “quero”. Em inglês, I want soa grosseiro com o garçom. Para pedir a comida, use I'll have… ou I'd like… Para pedir qualquer outra coisa, use Can I get…? ou Could we have…?",
  form:[["order","I'll have the steak, medium-rare."],["ask for something","Could we have some tap water?"],["ask for more time","Could we have a few more minutes?"],["book a table","I'd like to book a table for four people."],["the server asks","Would you like fries or a salad?"],["at the end","Can we get the check, please?"],["✗","I want the steak. I'd like order now."]],
  ex:["Could we have a few more minutes?","I'll have the steak, medium-rare.","Can we get the nachos to start?"],bad:["I want a lemonade.","I'd like a lemonade, please."]});
 GRSET(id,"Very or absolutely? Adjective collocations",{t:Q,use:"Use very with normal adjectives: very good, very cold. Use absolutely with strong adjectives: absolutely delicious, absolutely huge. Too means more than you want, so there is a problem. A bit makes a complaint polite. Really works with both kinds of adjective.",pt:"Use very com adjetivos normais (very good, very cold). Use absolutely com adjetivos fortes, que já querem dizer “muito” (absolutely delicious, absolutely huge). Really combina com os dois. Too é “demais” e mostra um problema (too salty). A bit é “um pouco” e deixa a reclamação mais educada (a bit cold).",
  form:[["very + normal","The soup is very hot."],["absolutely + strong","My steak is absolutely delicious!"],["really + both","She's really hungry."],["too = a problem","The music is too loud."],["a bit = polite","My soup is a bit cold."],["✗","The soup is too much salty."]],
  ex:["My steak is absolutely delicious!","The soup is a bit cold, and it's too salty.","The cake is absolutely huge!"],bad:["The soup is too much salty.","The soup is too salty."],warn:["**Too** is not very. Too hot = you can't eat it. Very hot = hot, and maybe perfect for you."]});
 GRMOVE(id,Q,1);
 /* no real brands in the menu words */
 GRSET(id,"Drinks, steak and menu words",{form:[["Soft drinks","soda (most of the US) · pop (Midwest, Canada) · fizzy drink (UK)"],["Water","still: no gas · sparkling: with gas · tap water: free, from the tap"],["Steak","rare: red inside · medium-rare: red and warm · medium: pink · well-done: no pink"],["Menu","appetizer: before the main dish · entrée: the main dish (US) · side: a small extra dish · dessert"],["Extras","free refills · to go · a box for the rest of the food"],["The check","subtotal + tax + tip (18–20%) = total"]]});
 USES[id][3][0]=["**Drinks**: soda, pop, fizzy drink.",["Can I get a **soda**? (US)","**Still** or **sparkling** water?"]];
 GR[id].qc=[["I'll ___ the fish and a small salad, please.",["have","to have","having"]],["___ we get some more napkins, please?",["Could","Are","Would"]],["The view from our table was ___ wonderful!",["absolutely","very much","too much"]],["This chair is ___ low for my daughter.",["too","too much","absolutely"]]];
 XA.par(id,0,[[["**I'll have**, **I'd like**: order your food.",["**I'll have** the steak, medium-rare."]],["**Can I get**, **Could we have**: ask for something.",["**Could we have** some tap water?"]],["**Would you like**: the server offers something.",["**Would you like** fries or a salad?"]]],
  {tips:["With a server, I want sounds rude. Say I'll have or I'd like.","After can, could and I'll, use the verb with no to.","After I'd like, use a thing or to + verb: I'd like to order."],tl:[["Me vê um bife.","I'll have the steak."],["Ainda estamos decidindo.","We're still deciding."],["Pode trazer a conta?","Can we get the check?"],["Deixa que eu pago.","It's on me."]],note:"Portuguese orders with “me vê” or “quero”. English uses I'll have, I'd like or Can I get. Mal passado is rare, ao ponto is medium and bem passado is well-done."},
  "Never I want. Always I'll have… or Can I get…?","I'll have,I'd like,Can I get,Could we,Would you like,still deciding,check",["Me vê|I'll have","Ainda estamos decidindo|still deciding","Pode trazer|Can we get","Deixa que eu pago|It's on me"]]);
 XA.par(id,1,[[["**very** + normal adjective.",["The soup is **very** hot."]],["**absolutely** + strong adjective.",["My steak is **absolutely** delicious!"]],["**too** = a problem. **a bit** = a polite problem.",["The music is **too** loud.","My soup is **a bit** cold."]]],
  {tips:["Delicious, perfect, huge and freezing are already strong. Use absolutely.","Really works with normal and strong adjectives.","Say too salty, not too much salty."],tl:[["Está simplesmente delicioso.","It's absolutely delicious."],["Está salgada demais.","It's too salty."],["Está um pouco fria.","It's a bit cold."],["Está muito quente.","It's very hot."]],note:"Portuguese puts demais after the adjective: “salgada demais”. English puts too before it: too salty."},
  "Very good, absolutely delicious. Too = a problem.","very,really,absolutely,too,a bit",["simplesmente delicioso|absolutely delicious","salgada demais|too salty","um pouco fria|a bit cold","muito quente|very hot"]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("are")+' at Rosie\'s with three friends. '+y("“Could we have")+' some tap water?” you '+r("ask")+'. Your friend '+r("wants")+' the pasta, and you '+r("say")+', '+y("“I'll have")+' the steak.” Then you '+r("order")+' nachos for six people!',
  leg:leg("Pink = the other verbs in the story","Yellow = ordering politely"),
  rule:"Say I'll have or I'd like to order. Say Can I get or Could we have to ask for something.",
  uses:[{n:"Order your food",v:{two:[["I’ll have","the steak",1],["I’d like","a lemonade",1]]},u:"You decide, and you tell the server.",e:"[I’ll have] the steak, medium-rare."},
   {n:"Ask for something",v:{s:[["Can / Could","k"],["I / we","n"],["have / get…?","v"]],note:"✗ Could we to have"},u:"After can and could, the verb has no to.",e:"[Could we have] a few more minutes?"},
   {n:"The server offers",v:{s:[["Would you like","v"],["fries?","n"]],note:"Yes, please. / No, thanks."},u:"Would you like…? is a polite offer.",e:"[Would you like] fries or a salad?"}],
  pt:"Me vê um bife = I'll have the steak · Pode trazer a conta? = Can we get the check?",
  bad:["I want a lemonade.",y("I'd like")+' a lemonade, please.'],
  tip:'In Portuguese, “Eu quero uma limonada” is normal in a restaurant. In English, I want sounds rude to a server. Say '+y("I'd like")+' or '+y("I'll have")+'.',
  qs:[["___ we have two more forks, please?",["Could","Are","Would"]],["I'd like ___ the soup, please.",["to try","try","trying"]],["What did you order for your friend in the story?",["The pasta.","The steak.","Some fries."]]],
  ptx:{rule:"Diga I'll have ou I'd like para pedir a comida. Diga Can I get ou Could we have para pedir alguma coisa.",n:["Pedir a comida","Pedir alguma coisa","O garçom oferece"],u:["Você decide e fala para o garçom.","Depois de can e could, o verbo vem sem to.","Would you like…? é um jeito educado de oferecer."],note:[null,"✗ Could we to have","Yes, please. / No, thanks."],
   leg:leg("Rosa = os outros verbos da história","Amarelo = pedir com educação"),
   tip:'Em português, “Eu quero uma limonada” é normal num restaurante. Em inglês, I want soa grosseiro com o garçom. Diga '+y("I'd like")+' ou '+y("I'll have")+'.'}};
 GSL[id][Q]={
  story:'It '+r("is")+' your mom\'s birthday. Your steak '+r("is")+' '+y("absolutely")+' delicious, but her soup '+r("is")+' '+y("a bit")+' cold and '+y("too")+' salty. Kayla '+r("brings")+' another soup. It '+r("is")+' '+y("very")+' hot. Then a cake '+r("arrives")+', and it '+r("is")+' '+y("absolutely")+' huge!',
  leg:leg("Pink = the verbs in the story","Yellow = how strong the adjective is"),
  rule:"Use very with normal adjectives and absolutely with strong ones. Use too for a problem.",
  uses:[{n:"Normal or strong?",v:{two:[["very","good, hot, big",1],["absolutely","delicious, huge",1]]},u:"Strong adjectives already mean very good or very big.",e:"My steak is [absolutely] delicious!"},
   {n:"too = a problem",v:{ic:"🧂🧂🧂 😖",cap:"**too** salty, with no much"},u:"It’s more than you want.",e:"This soup is [too] salty for her."},
   {n:"a bit = polite",v:{ic:"🍲 🥶 🙂",cap:"I’m sorry, but it’s **a bit** cold."},u:"It makes a complaint sound kind.",e:"My soup is [a bit] cold."}],
  pt:"salgada demais = too salty · um pouco fria = a bit cold",
  bad:["The soup is too much salty.",'The soup is '+y("too")+' salty.'],
  tip:'In Portuguese, demais comes after the adjective: “salgada demais”. In English, '+y("too")+' comes before it, with no much: '+y("too")+' salty.',
  qs:[["Dad's pizza was ___ fantastic! We all loved it.",["absolutely","very much","too much"]],["The tea is ___ hot to drink. Wait a minute.",["too","too much","absolutely"]],["What was the problem in the story?",["The first soup was cold.","The steak was too salty.","The cake was too small."]]],
  ptx:{rule:"Use very com adjetivos normais e absolutely com os fortes. Use too para um problema.",n:["Normal ou forte?","too = um problema","a bit = educado"],u:["O adjetivo forte já quer dizer “muito bom” ou “muito grande”.","É mais do que você quer.","Deixa a reclamação mais gentil."],note:[null,null,null],
   leg:leg("Rosa = os verbos da história","Amarelo = a força do adjetivo"),
   tip:'Em português, “demais” vem depois do adjetivo: “salgada demais”. Em inglês, '+y("too")+' vem antes, sem much: '+y("too")+' salty.'}};
 GXWHY[id][0]={x:["I want the steak","I'd like order"],pt:["[Quero] o bife.","[Me vê] o bife."],en:["[I'll have] the steak.","[I'd like] the steak, please."],tip:"No restaurante, I want soa grosseiro. Use I'll have ou I'd like."};
 GXWHY[id][1]={x:["too much salty","very much cold"],pt:["salgada [demais]","[muito] fria"],en:["[too] salty","[very] cold"],tip:"Antes de adjetivo, use too ou very, sem much."};
 EXP[id]=["c|We're still deciding.|You need more time with the menu.|Ainda estamos escolhendo.|Sorry, we're still deciding. The menu is very long!","c|Take your time.|You don't need to be quick.|Fique à vontade, sem pressa.|We close at eleven, so take your time.","c|medium-rare|red and warm inside, for a steak|ao ponto para mal passado|I'd like my steak medium-rare.","c|Can we have a box?|You want to take the rest of the food home.|Pode trazer uma embalagem para viagem?|This pizza is huge! Can we have a box?"].concat(EXP[id]);
 WV[id]=WV[id].concat(["🧂|salty|salgado|with a lot of salt","🍽️|main dish|prato principal|the biggest part of the meal (US: entrée)"]);
 m.sit.turns[0]=["Hi guys! Are you ready to order?",["Sorry, could we have a few more minutes?","Sorry, could we to have a few more minutes?","Sorry, could us have a few more minutes?"],"Ask for time with Could we have…?"];
 m.sit.turns[2]=["Okay! What can I get you?",["I'll have the steak, medium-rare, please.","I'll to have the steak, medium-rare, please.","I have like the steak, medium-rare, please."],"To order your food, say I'll have…"];
 m.build=["We'd like to order now, please.","Could we have a few more minutes?","I'll have the steak and a salad.","Can I get a box for this?","Could we get the check, please?","I'd like to book a table for four."];
 XA.out(id,["You want to order a burger:","Can I ___ a box for this?","How do you say $1,300?","In the US, an entrée is…","The main dish in a US menu","Steak with no pink at all is…","More soda, no extra cost:","Water with bubbles is…","___ a vegetarian option?|Is there|Are there|There is","___ any nuts in this salad?","A table for three ___","You need more time to choose.","You want the rest of your food at home:","The cake was very delicious.","My steak was too wonderful.","The cake was ___ delicious!","Can I get a ___ water?","On the phone, you want a table:","The dinner was ___ wonderful! Thank you, Jess."]);
 EXP[id]=EXP[id].map(function(x){return x.replace("Sou alérgico a","Sou alérgico(a) a")});
 m.quiz=m.quiz.filter(function(q){return !/^(A table for four|Can I ___ to the manager|___ a vegetarian|In the US, the entr|You pay for|How much do people|Host: |Water with gas|In the UK|Burger \$|I can't eat this soup)/.test(q[0])});
 m.quiz=[["___ the mushroom soup, please.",["I'll have","I'm have","I have to"],"To order your food, say I'll have…"],["Could we ___ some ice, please?",["have","to have","having"],"After could we, use the verb with no to."],["What ___ to drink?",["would you like","you would like","do you would like"],"In a question, would comes before you."],["We'd like ___ a table for tonight.",["to book","book","booking"],"After we'd like, use to + verb."],["Can I ___ a glass of water for my son?",["get","to get","getting"],"After can I, use the verb with no to."],["This lemonade is ___ perfect on a hot day!",["absolutely","very much","too much"],"Perfect is a strong adjective, so use absolutely."],["My burger is ___ big. I can't finish it!",["too","too much","absolutely"],"It's a problem, so use too."]].concat(m.quiz,[["In the US, the entrée is…",["the main dish","the starter","the dessert"],"Be careful! In Brazil, entrada is the starter."],["You pay for everyone. You say…",["It's on me.","It's for me.","I'm on it."],"It's on me means that you pay for all the food."],["Water with gas is…",["sparkling water","tap water","still water"],"Sparkling water has gas."]]);
 m.speed=[["I'd like order now, please.",0,"I'd like to order now, please."],["Is there a vegetarian option?",1],["Could we to have the check?",0,"Could we have the check?"],["We're still deciding.",1],["The soup is too much salty.",0,"The soup is too salty."],["Keep the change.",1],["What you would like to eat?",0,"What would you like to eat?"],["It's on me.",1]];
 ["I'd like to book a table for four, please.","Can I talk to the manager?"].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 CAN[id]="order politely in a restaurant, describe the food and solve a problem with a dish";PTX_CAN[id]="Eu consigo pedir com educação num restaurante, descrever a comida e resolver um problema com um prato.";
 PTX_LS[id]={
  l1:{sit:{t:"Jantar em Los Angeles"},convQs:[
   ["Sobre o que você e a Kayla estão conversando?",["A comida que vocês querem hoje à noite.","Um problema com a comida.","Uma mesa para o próximo fim de semana."],"Vocês pedem as bebidas, os pratos principais e os nachos."],
   ["Por que a Kayla sai e volta mais tarde?",["Vocês precisam de tempo para escolher.","A cozinha ainda não abriu.","Um dos seus amigos está atrasado."],"“We're still deciding” quer dizer que vocês precisam de mais uns minutos."],
   ["Quem é vegetariano?",["Uma pessoa amiga que está na sua mesa.","A garçonete chamada Kayla.","A pessoa que faz o pedido."],"Você pede a massa para a sua amiga e o bife para você."],
   ["Por que você pede uma embalagem?",["Tem comida demais para quatro pessoas.","Os nachos são para outra mesa.","Você quer comer lá fora."],"Um prato de nachos dá para seis pessoas, então vocês levam o resto para casa."]],
   textQs:[
   ["O que é este texto?",["A opinião de um visitante sobre um restaurante.","Conselhos de uma garçonete para cozinheiros novos.","Uma reclamação sobre um jantar ruim."],"Um turista conta a outras pessoas sobre um bom jantar no Rosie's."],
   ["Nos EUA, “entrée” é…",["a parte principal da refeição.","um prato pequeno antes da refeição.","uma coisa doce depois da refeição."],"Cuidado! No Brasil, entrada é o primeiro prato. Nos EUA, entrée é o prato principal."],
   ["Qual foi a surpresa com a salada?",["O tamanho.","O preço.","O sabor."],"Chegou um prato gigante, porque entrée é o prato principal."],
   ["No Rosie's, você paga mais do que o preço do cardápio.",["Verdadeiro","Falso","O texto não diz"],"Você também paga o imposto, e as pessoas costumam deixar gorjeta."]]},
  l2:{sit:{t:"Um problema com a sopa"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Very ou absolutely? Descrever a comida",prodStep:"Sua vez: uma avaliação de restaurante",
   nuX:[{t:"Expressões úteis: um problema com a comida",use:"Comece com sorry ou excuse me. Depois diga o problema e peça ajuda.",form:["O problema","O prato errado","Comida quente","Outro prato"]}],
   warm:[[null,null,"Para pedir a comida, diga I'll have…"],[null,null,"Para pedir com educação, use Could we have…?"],[null,null,"I'd like não muda: I'd like a glass of juice."],[null,null,"Depois de would like, use to + verbo: to see."]],
   convQs:[
   ["O que acontece no jantar de aniversário?",["A garçonete resolve um problema.","A família vai embora muito cedo.","A garçonete esquece o bolo."],"A Kayla traz uma sopa melhor e depois uma surpresa do chef."],
   ["Do que a sua mãe precisa?",["De uma sopa mais quente e com menos sal.","De uma sopa maior e com mais sal.","De um bife e água gelada."],"A primeira sopa está um pouco fria e salgada demais."],
   ["O que a sua mãe provavelmente acha da segunda sopa?",["Ela gosta.","Está quente demais para ela.","Não muda muita coisa."],"Está bem quente, e o sabor está perfeito."],
   ["Por que a Kayla diz “Maybe she's very lucky”?",["Ela está brincando sobre as suas piadas.","Ela adora esse tipo de música.","Ela acha que o jantar é barato."],"A sua mãe não consegue ouvir as suas piadas. A Kayla diz que talvez isso seja bom!"]],
   prac:[[null,null,"Amazing é um adjetivo forte, então use absolutely."],[null,null,"Está mais apimentado do que você quer. É um problema, então use too."],[null,null,"Nice é um adjetivo normal, então use very."],[null,null,"A bit faz o problema parecer menor e deixa a frase mais educada."],[null,null,"Enormous é um adjetivo forte. Quer dizer muito, muito grande."],[null,null,"Falta dinheiro para a sobremesa, então vocês não têm o suficiente: enough."],[null,null,"Cheap é um adjetivo curto, então leva -er: cheaper."]]}};
 LESSON_GAME[id]=["race","penalty"];
})();

/* ---------- At the doctor: 1 symptoms · 2 should ---------- */
(function(){
 var id="doctor",m=mod(id),I=INPUT2[id],A="Talking about symptoms",Q="Should: the doctor's advice",H="How long? for · since",y=XA.y,r=XA.r,leg=XA.leg;
 m.g="Symptoms: have, hurt, feel · should";m.sit.pic="🤢👩‍⚕️🍦";
 m.sit.en="You are on holiday in Dublin, and you feel ill. You have an appointment with a doctor.";m.sit.pt="Você está de férias em Dublin e não se sente bem. Você tem uma consulta com uma médica.";
 I.grN=1;
 I.conv=[
  ["them","Hello, come in and sit down. What seems to be the problem?","Olá, entre e sente-se. Qual é o problema?"],
  ["me","Hi, Doctor. I**'ve got** a terrible stomach ache, and my head **hurts** too.","Oi, doutora. Estou com uma dor de barriga terrível, e a minha cabeça também dói."],
  ["them","Oh dear. How long have you had the pain?","Puxa. Há quanto tempo você está com essa dor?"],
  ["me","For two days. And I **feel** dizzy in the mornings.","Há dois dias. E fico com tontura de manhã."],
  ["them","Let me check. No, you **don't have** a fever. **Does** your back **hurt**?","Deixe eu ver. Não, você não está com febre. As suas costas doem?"],
  ["me","No, but it **hurts** here, on the left.","Não, mas dói aqui, do lado esquerdo."],
  ["them","Here?","Aqui?"],
  ["me","Ouch! Yes, right there! I **felt** sick all night.","Ai! Sim, bem aí! Passei a noite toda com enjoo."],
  ["them","I see. What did you have for dinner?","Entendi. O que você jantou?"],
  ["me","Fish and chips. Then ice cream. Then more ice cream!","Peixe com batata frita. Depois sorvete. Depois mais sorvete!"],
  ["them","Ah! Don't worry, it isn't serious. Today, have soup and drink lots of water.","Ah! Não se preocupe, não é grave. Hoje, tome sopa e beba bastante água."],
  ["me","What a relief! Can I have ice cream after the soup?","Que alívio! Posso tomar sorvete depois da sopa?"],
  ["them","Not today! Get well soon!","Hoje não! Melhoras!"]];
 I.brk=[0,4,8];I.ans=[-1,3,7,10];
 I.convQs=[
  ["What happens at the doctor's?",["You find out why you feel ill.","You get some strong tablets.","You make a new appointment."],"gist","The doctor asks questions and finds the reason: too much food."],
  ["The pain started this morning.",["False","True","The text doesn't say"],"tfng","You had the pain for two days before the appointment."],
  ["Why do you say “Ouch!”?",["The doctor touches the bad place.","The doctor says you have a fever.","Your back hurts when you sit."],"inference","The doctor touches your left side, and it hurts right there."],
  ["What does Dr Morgan probably think?",["You ate too much.","You work too hard.","You slept too much."],"inference","She hears about the fish and chips and the ice cream, and says it isn't serious."]];
 I.text.body="Last month I got ill on a trip to Dublin. On my second day, I **had** a bad cough, and my back **hurt**. I didn't know what to do! Here's what I learned. First, don't wait. I waited, and I **felt** worse every day. Second, talk to a pharmacist. In Ireland, they help you, and you don't need an appointment. Third, learn some phrases before your trip: “I**'ve got** a fever”, “My ear **hurts**”, “I **feel** sick”. The doctor asked me, “How long have you had the cough?” I was ready! And finally, buy health insurance before you travel. My visit was quick, and the insurance paid for everything. The next day, I **felt** better, and I went to the beach!";
 I.text.pt="No mês passado eu fiquei doente numa viagem a Dublin. No segundo dia, eu estava com uma tosse forte, e as minhas costas doíam. Eu não sabia o que fazer! Veja o que aprendi. Primeiro, não espere. Eu esperei e me senti pior a cada dia. Segundo, fale com um farmacêutico. Na Irlanda, eles ajudam, e você não precisa marcar hora. Terceiro, aprenda algumas frases antes da viagem: “Estou com febre”, “O meu ouvido dói”, “Estou com enjoo”. A médica me perguntou: “Há quanto tempo você está com essa tosse?” Eu sabia responder! E, por fim, faça um seguro-saúde antes de viajar. A minha consulta foi rápida, e o seguro pagou tudo. No dia seguinte, eu me senti melhor e fui à praia!";
 I.textQs=[
  ["What is the blog post mainly about?",["Tips for people who get ill on a trip.","The best beaches and cafés in Dublin.","Problems with a health insurance company."],"gist","The writer got ill on a trip and shares some tips."],
  ["Why does the writer say “don't wait”?",["Waiting was a bad idea.","The doctor was late.","The pharmacy was closed."],"inference","The writer waited and felt worse every day."],
  ["You can talk to a pharmacist…",["without an appointment.","only with insurance.","only in the morning."],"paraphrase","In Ireland, you don't need an appointment to talk to a pharmacist."],
  ["The writer paid a lot of money for the doctor.",["False","True","The text doesn't say"],"tfng","The insurance paid for everything."]];
 I.l2={who:"Doctor",name:"Dr Morgan",
  sit:{t:"Back at the doctor's",en:"Three days later, you are back at Dr Morgan's. Your stomach is fine, but you fell on a walk near the sea.",pt:"Três dias depois, você está de volta ao consultório da Dra. Morgan. A barriga está ótima, mas você caiu numa caminhada perto do mar.",pic:"🦶🧊✈️"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["My shoulders ___ after a day at the computer.",["hurt","hurts","hurting"],"recall","Shoulders is plural, so use hurt with no -s."],
   ["Tom is in bed today. He ___ a bad cold.",["has","is with","is"],"recall","In English you have a cold. Don't say is with."],
   ["I ___ dizzy on boats.",["feel","feel me","am feel"],"recall","Use feel and an adjective, with no me: I feel dizzy."],
   ["Where ___ it hurt?",["does","is","do"],"recall","Hurt is a verb. With it, the question takes does."]],
  conv:[
   ["them","Hello again! How's your stomach?","Olá de novo! Como está a barriga?"],
   ["me","Fine, thanks! But I fell on some wet rocks, and my foot hurts.","Ótima, obrigado(a)! Mas caí numas pedras molhadas, e o meu pé está doendo."],
   ["them","Oh no! Let me have a look. Can you walk on it?","Ah, não! Deixe eu dar uma olhada. Você consegue pisar?"],
   ["me","A little. **Should** I **go** to the hospital?","Um pouco. Eu devo ir ao hospital?"],
   ["them","No, it isn't broken. But you **should rest** it for a few days.","Não, não está quebrado. Mas você deveria repousar por alguns dias."],
   ["me","OK. What else **should** I **do**?","Certo. O que mais eu devo fazer?"],
   ["them","You **should put** ice on it. And you **shouldn't wear** those shoes!","Você deveria colocar gelo. E não deveria usar esses sapatos!"],
   ["me","These? But they're my favourite party shoes!","Estes? Mas são os meus sapatos de festa favoritos!"],
   ["them","They're lovely. They're just not for rocks!","São lindos. Só não servem para andar nas pedras!"],
   ["me","You're right. I'm flying home on Saturday. **Should** I **change** my flight?","Tem razão. Eu volto para casa no sábado. Devo mudar o meu voo?"],
   ["them","No, but you **should ask** for a wheelchair at the airport.","Não, mas você deveria pedir uma cadeira de rodas no aeroporto."],
   ["me","A wheelchair? Is it free?","Uma cadeira de rodas? É de graça?"],
   ["them","Yes, and you don't have to wait in the long queues.","É, e você não precisa esperar nas filas longas."],
   ["me","No queues? Maybe I **should hurt** my foot every year!","Sem filas? Acho que eu deveria machucar o pé todo ano!"]],
  brk:[0,5,9],ans:[-1,4,8,12],
  convQs:[
   ["What does Dr Morgan do in this conversation?",["She tells you how to get better.","She sends you to the hospital.","She helps you book a new flight."],"gist","She looks at your foot and gives you advice for the next days."],
   ["How bad is the problem?",["You only need some rest.","You need an operation.","You can't walk at all."],"inference","Your foot isn't broken, and you can walk a little."],
   ["Why did you probably fall?",["You had the wrong shoes.","You were tired that day.","You ran down to the sea."],"inference","You went for a walk on wet rocks in your party shoes."],
   ["What do you like about the wheelchair?",["You pass through the airport faster.","You can take it home with you.","You get a better seat on the plane."],"inference","With the wheelchair, you don't have to wait in the queues."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: advice for a friend",prodTitle:["Help a friend who is ill","Ajude uma pessoa amiga que está doente"],
  prodIntro:["A friend writes: “I have a bad cold, and I'm travelling tomorrow!” Write 3 sentences.","Uma pessoa amiga escreve: “I have a bad cold, and I'm travelling tomorrow!” Escreva 3 frases."],
  prodDone:["Real task: you gave advice to a friend","Tarefa real: você deu conselhos a uma pessoa amiga"],prodUnit:["messages","mensagens"],
  prod:[["A good idea for your friend, with should","Uma boa ideia para a pessoa, com should","You should drink lots of warm tea."],
   ["A bad idea, with shouldn't","Uma má ideia, com shouldn't","You shouldn't go to bed late tonight."],
   ["A question that your friend can ask the doctor, with Should I…?","Uma pergunta que a pessoa pode fazer ao médico, com Should I…?","Should I change my flight?"]],
  need:[["\\bshould\\s+\\w+","Use should + verb: You should drink lots of warm tea.","Use should + verbo: You should drink lots of warm tea."],
   ["\\b(shouldn't|should not|should never|should avoid)\\b|\\bdon't think\\b.*\\bshould\\b","Use shouldn't + verb: You shouldn't go to bed late.","Use shouldn't + verbo: You shouldn't go to bed late."],
   ["\\bshould\\s+(i|we|my|he|she|they|you)\\b","Put should before I: Should I change my flight?","Coloque should antes de I: Should I change my flight?"]],
  checks:[["\\bshould(n't| not)?\\s+to\\b","After should, use the verb with no to: You should rest.","Depois de should, use o verbo sem to: You should rest."],
   ["\\bshoulds\\b","Should never changes: she should rest.","Should nunca muda: she should rest."],
   ["\\b(don't|doesn't|not)\\s+should\\b","The negative is shouldn't: You shouldn't travel.","A negativa é shouldn't: You shouldn't travel."],
   ["\\b(do|does)\\s+(i|you|he|she|we|they)\\s+should\\b|^\\s*(what|when|where|how|how often)\\s+(i|he|she|we|they)\\s+should\\b","In a question, should comes before the person: What should I take?","Na pergunta, should vem antes da pessoa: What should I take?"],
   ["\\bshould(n't)?\\s+(drinks|takes|goes|rests|stays|sees|eats|sleeps|calls|uses|puts|going|resting|drinking|taking|staying)\\b","After should, use the base verb: She should rest.","Depois de should, use o verbo na forma base: She should rest."]],
  prac:[
   ["You look terrible! You ___ home and sleep.",["should go","should to go","should going"],"grammar","After should, use the verb with no to."],
   ["My son has a fever. ___ him to a doctor?",["Should I take","Should I to take","Do I should take"],"grammar","In a question, should comes before I."],
   ["Your eyes are red. You ___ look at your phone all day.",["shouldn't","don't should","should"],"grammar","It's a bad idea for red eyes, so use shouldn't."],
   ["She ___ some ice on her knee. It's a good idea.",["should put","shoulds put","should puts"],"grammar","With she, should and the verb don't change."],
   ["What ___ for a bad cough?",["should I take","I should take","should I to take"],"grammar","The order is what + should + I + verb."],
   ["Have you ever ___ your arm?",["broken","broke","break"],"grammar","After have you ever, use the participle: broken."],
   ["My knee is fine now. I ___ see the doctor again.",["don't have to","haven't to","don't must"],"grammar","It isn't necessary, so use don't have to."]],
  cans:[["I can ask for advice: Should I go to the hospital?","Eu sei pedir conselho: Should I go to the hospital?"],["I can understand and give advice: You should rest your foot.","Eu sei entender e dar conselhos: You should rest your foot."],["I can say what is a bad idea: You shouldn't wear those shoes.","Eu sei dizer o que é uma má ideia: You shouldn't wear those shoes."]]};
 I.l2.nuEx[Q]=["Should I go to the hospital?","You should rest it for a few days.","You shouldn't wear those shoes!"];
 GRSET(id,A,{use:"Use have or have got + a + noun for an illness or a symptom. Use the verb hurt with a part of the body. Use feel + adjective to say how you are.",pt:"Em português, a gente “está com” dor ou febre. Em inglês, use have ou have got: I have a headache. Para dizer o que dói, use a parte do corpo e hurt: My back hurts. Para dizer como você se sente, use feel + adjetivo: I feel dizzy.",
  form:[["have, have got","I've got a stomach ache."],["hurt: one part","My head hurts."],["hurt: two parts","My feet hurt."],["feel + adjective","I feel dizzy in the mornings."],["question","Does your back hurt?"],["ready phrase","How long have you had the pain?"],["✗","I'm with a headache. I feel me sick."]],
  ex:["I've got a terrible stomach ache, and my head hurts too.","I feel dizzy in the mornings.","Does your back hurt?"],bad:["I am with a headache.","I have a headache."]});
 GRADD(id,1,{t:Q,use:"Use should + verb for a good idea and shouldn't + verb for a bad idea. To ask for advice, put should before the person: Should I…?",pt:"Use should + verbo para dizer que algo é uma boa ideia (você deveria) e shouldn't + verbo para uma má ideia. Para pedir conselho, coloque should antes da pessoa: Should I go to the hospital? O verbo vem sem to, e should nunca muda.",
  form:[["a good idea","You should rest your foot."],["a bad idea","You shouldn't wear those shoes."],["ask for advice","Should I change my flight?"],["what, how often","What else should I do?"],["✗","You should to rest. She shoulds rest."]],
  ex:["You should put ice on it.","You shouldn't wear those shoes!","Should I go to the hospital?"],bad:["You should to rest.","You should rest."]},[null,null,"","",[]]);
 GRSET(id,H,{form:[["How long have you had…?","How long have you had this cough?"],["for + period","I've had it for three days."],["since + starting point","I've had it since Sunday."],["✗","I have this cough since Sunday."]]});
 GR[id].qc=[["My sister ___ a terrible cough.",["has","is with","have"]],["Do your eyes ___?",["hurt","hurts","hurting"]],["You ___ more water on hot days.",["should drink","should to drink","should drinks"]],["___ I take an umbrella? It's cloudy.",["Should","Am","Have"]]];
 XA.par(id,0,[[["**have**, **have got** + a symptom.",["I**'ve got** a stomach ache."]],["part of the body + **hurt**.",["My head **hurts**.","My feet **hurt**."]],["**feel** + adjective.",["I **feel** dizzy in the mornings."]]],
  {tips:["In English you have an illness. You are not with it.","Hurt is a verb. One thing hurts. Two things hurt.","Don't use me after feel. Say I feel sick."],tl:[["Estou com dor de cabeça.","I have a headache."],["As minhas costas doem.","My back hurts."],["Os meus pés doem.","My feet hurt."],["Estou com tontura.","I feel dizzy."]],note:"Portuguese says “estar com” for symptoms. English uses have: I have a fever. Receita médica is a prescription, but receita de bolo is a recipe."},
  "You HAVE a cold. It HURTS. You FEEL sick.","have,has,have got,hurt,hurts,feel,feels",["Estou com dor|have","doem|hurts","doem|hurt","Estou com tontura|feel dizzy"]]);
 XA.par(id,1,[[["**should** + verb: a good idea.",["You **should rest** your foot."]],["**shouldn't** + verb: a bad idea.",["You **shouldn't wear** those shoes."]],["**Should I**…?: ask for advice.",["**Should I go** to the hospital?"]]],
  {tips:["After should, use the verb with no to.","Should is the same for everybody: she should rest.","Don't use do in the question. Say Should I go?"],tl:[["Você deveria descansar.","You should rest."],["Você não deveria correr.","You shouldn't run."],["Devo ir ao hospital?","Should I go to the hospital?"]],note:"Portuguese changes the verb: “eu deveria, nós deveríamos”. English uses should for everybody."},
  "SHOULD + verb, no TO. She should rest.","should,shouldn't,Should I",["deveria descansar|should rest","não deveria correr|shouldn't run","Devo ir|Should I go"]]);
 XA.par(id,2,[[["**For** + a period of time.",["I've had a cold **for** a week."]],["**Since** + the starting point.",["My back has hurt **since** Monday."]]],
  {tips:["For + a period: for three days.","Since + a starting point: since Monday."],tl:[["Estou com febre há três dias.","I've had a fever for three days."],["Estou com tosse desde domingo.","I've had a cough since Sunday."]],note:"Portuguese uses the present: “estou com febre há três dias”. English uses the present perfect: I've had a fever for three days."},
  "FOR a period. SINCE a starting point.","for,since,have had,How long",["Estou com,há três dias|I've had,for three days","Estou com,desde|I've had,since"]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("are")+' on holiday in Dublin, and you '+y("feel")+' ill. You '+y("have")+' a stomach ache, and your head '+y("hurts")+' too. Dr Morgan '+r("touches")+' your left side. Ouch! Then you '+r("tell")+' her about the ice cream, and she '+r("smiles")+'.',
  leg:leg("Pink = the other verbs in the story","Yellow = symptoms: have, hurt, feel"),
  rule:"You have an illness. A part of the body hurts. You feel + adjective.",
  uses:[{n:"have + a symptom",v:{ic:"🤒 🤧 🤢",cap:"**have** a fever, a cold, a stomach ache"},u:"Have and have got mean the same here.",e:"I [have] a stomach ache. I[’ve got] a fever."},
   {n:"hurt",v:{two:[["My head","hurts",1],["My feet","hurt",1]]},u:"The part of the body comes first.",e:"My head [hurts]. **Does** your back [hurt]?"},
   {n:"feel + adjective",v:{s:[["I","n"],["feel","v"],["dizzy · sick · better","k"]],note:"✗ I feel me dizzy"},u:"Say how you are, with no me.",e:"I [feel] dizzy in the mornings."}],
  pt:"estou com febre = I have a fever · a minha cabeça dói = my head hurts",
  bad:["I'm with a headache.",'I '+y("have")+' a headache.'],
  tip:'In Portuguese, you “are with” a fever. In English, you '+y("have")+' a fever. To say what hurts, start with the part of the body: My back '+y("hurts")+'.',
  qs:[["My little sister ___ a cold.",["has","is with","have"]],["These boots are small, and my toes ___.",["hurt","hurts","hurting"]],["What was probably the problem in the story?",["Too much ice cream.","A fall near the sea.","A very cold hotel."]]],
  ptx:{rule:"Você tem (have) uma doença. Uma parte do corpo dói (hurts). Você se sente: feel + adjetivo.",n:["have + um sintoma","hurt","feel + adjetivo"],u:["Aqui, have e have got querem dizer a mesma coisa.","A parte do corpo vem primeiro.","Diga como você está, sem me."],note:[null,null,"✗ I feel me dizzy"],
   leg:leg("Rosa = os outros verbos da história","Amarelo = sintomas: have, hurt, feel"),
   tip:'Em português, você “está com” febre. Em inglês, você '+y("have")+' a fever. Para dizer o que dói, comece pela parte do corpo: My back '+y("hurts")+'.'}};
 GSL[id][Q]={
  story:'You '+r("fell")+' on some wet rocks in your party shoes! Dr Morgan '+r("says")+' that you '+y("should rest")+' your foot and '+y("should put")+' ice on it. You '+y("shouldn't wear")+' those shoes on walks. And at the airport, you '+y("should ask")+' for a wheelchair.',
  leg:leg("Pink = the other verbs in the story","Yellow = advice: should, shouldn't"),
  rule:"Use should + verb for a good idea and shouldn't + verb for a bad idea.",
  uses:[{n:"A good idea",v:{s:[["You","n"],["should","k"],["rest","v"]],note:"✗ should to rest"},u:"The verb has no to and no -s.",e:"She [should rest] her foot."},
   {n:"A bad idea",v:{s:[["You","n"],["shouldn’t","k"],["wear…","v"]],note:"✗ don’t should"},u:"Use shouldn’t + verb.",e:"You [shouldn’t wear] those shoes."},
   {n:"Ask for advice",v:{s:[["Should","k"],["I","n"],["go…?","v"]],note:"✗ Do I should go?"},u:"Should comes before the person.",e:"[Should] I [go] to the hospital?"}],
  pt:"você deveria descansar = you should rest · devo ir? = should I go?",
  bad:["You should to rest your foot.",'You '+y("should rest")+' your foot.'],
  tip:'In Portuguese, the word changes: “eu deveria, nós deveríamos”. In English, '+y("should")+' is the same for everybody: I '+y("should")+', she '+y("should")+', we '+y("should")+'.',
  qs:[["Your hands are very dry. You ___ this cream.",["should use","should to use","should uses"]],["It's late. ___ a taxi to the hospital?",["Should we take","Should we to take","Do we should take"]],["What is good advice for the person in the story?",["Put ice on the foot.","Go for a long walk.","Change the flight."]]],
  ptx:{rule:"Use should + verbo para uma boa ideia e shouldn't + verbo para uma má ideia.",n:["Uma boa ideia","Uma má ideia","Pedir conselho"],u:["O verbo vem sem to e sem -s.","Use shouldn’t + verbo.","Should vem antes da pessoa."],note:["✗ should to rest","✗ don’t should","✗ Do I should go?"],
   leg:leg("Rosa = os outros verbos da história","Amarelo = conselhos: should, shouldn't"),
   tip:'Em português, a palavra muda: “eu deveria, nós deveríamos”. Em inglês, '+y("should")+' é igual para todo mundo: I '+y("should")+', she '+y("should")+', we '+y("should")+'.'}};
 GXWHY[id]=[{x:["I'm with a headache","I feel me sick"],pt:["[Estou com] dor de cabeça.","[Me sinto] mal."],en:["I [have] a headache.","I [feel] sick."],tip:"Sintoma usa have. Feel vem sem me."},
  {x:["You should to rest","Do I should go?"],pt:["Você [deveria descansar].","[Devo ir]?"],en:["You [should rest].","[Should] I [go]?"],tip:"Depois de should, o verbo vem sem to. Na pergunta, should vem primeiro."},
  {x:["I have a fever since Monday"],pt:["[Estou com] febre [há] três dias."],en:["I['ve had] a fever [for] three days."],tip:"Um problema que começou antes e continua usa have had, com for ou since."}];
 WV[id]=["🤢|stomach ache|dor de barriga|a pain in your stomach","🤕|headache|dor de cabeça|a pain in your head","🌡️|fever|febre|your body is too hot because you are ill","🤧|cold|resfriado|an illness with a runny nose","😷|cough|tosse|air comes out of your mouth with a noise","😵‍💫|dizzy|tonto(a)|you feel that the room is moving","🦵|knee|joelho|the middle part of your leg","🦶|foot|pé|the part of the body inside your shoe (plural: feet)","💪|shoulder|ombro|the part of the body at the top of your arm","👂|earache|dor de ouvido|a pain in your ear","🧊|ice|gelo|very cold water that is hard","📋|prescription|receita médica|the doctor's paper for your medicine","📅|appointment|consulta, hora marcada|a time to see the doctor"];
 EXP[id]=["c|How long have you had it?|The doctor asks when the problem started.|Há quanto tempo você está com isso?|You have a bad cough. How long have you had it?","c|What a relief!|You say this when you stop worrying.|Que alívio!|It isn't broken. What a relief!","c|Get well soon!|You say this to a person who is ill.|Melhoras!|I heard you have a cold. Get well soon!"].concat(EXP[id]);
 m.match=[["🦷","tooth"],["👂","ear"],["🦵","leg"],["🦶","foot"],["🌡️","thermometer"],["📋","prescription"],["🤕","headache"],["🧊","ice"]];
 m.sit.turns=[["Good afternoon. What seems to be the problem?",["I've got a fever and my stomach hurts.","I'm with fever and my stomach hurt me.","I have fever and my stomach is hurts."],"To talk about symptoms, say I've got a fever and My stomach hurts."],
  ["I see. Where does it hurt?",["It hurts here, on the right.","It hurt me here, in right.","Here is hurting me, in right."],"Use it hurts, with no me: It hurts here."],
  ["And how do you feel at night?",["I feel hot, and I can't sleep.","I feel me hot, and I can't sleep.","I'm feel hot, and I can't sleep."],"Use feel and an adjective: I feel hot."],
  ["Right. Are you allergic to any medicine?",["No, I'm not.","No, I don't.","No, I haven't."],"The question is Are you…?, so the answer is No, I'm not."]];
 m.build=["My throat hurts when I eat.","Does your back hurt at night?","I don't feel well today.","She has a terrible headache."];
 m.quiz=[["My back ___ when I sit for a long time.",["hurts","hurt me","is hurt"],"My back is one thing, so use hurts."],["I've got ___ headache.",["a","an","—"],"Use a with headache, cold, cough and fever."],["Do you feel ___ today?",["better","more good","weller"],"Use feel and an adjective. The comparative of well is better."],["My son ___ a sore throat and a runny nose.",["has","is with","have"],"In English you have a symptom."],["My ears ___ when the plane goes down.",["hurt","hurts","hurting"],"Ears is plural, so use hurt with no -s."],["I feel ___. I need to sit down.",["sick","sickness","a sick"],"After feel, use an adjective: sick, dizzy, tired."],["You ___ stay in bed today. You have a fever.",["should","should to","shoulds"],"After should, use the verb with no to."],["The paper the doctor gives you to buy medicine is a ___.",["prescription","recipe","receipt"],"A recipe is for cooking. A receipt is from a shop."]];
 m.speed=[["I have a pain of head.",0,"I have a headache."],["My legs hurt.",1],["I'm feeling dizzy.",1],["I am with a cold.",0,"I have a cold."],["She has a sore throat.",1],["My throat hurt me now.",0,"My throat hurts now."],["You should to see a doctor.",0,"You should see a doctor."],["I need to make an appointment.",1]];
 XA.out(id,["My head ___.|","My ear ___.|","My back ___.|","My feet ___ after the walk.","I have a sore throath."]);
 BD["I'm allergic to bees."]=BD["I'm allergic to bees."].replace("alérgico a","alérgico(a) a");
 /* Portuguese that was missing */
 [["He has a food allergy.","Ele tem alergia alimentar."],["My little brother has a cold.","O meu irmãozinho está resfriado."],["Every spring I sneeze because I have hay fever.","Toda primavera eu espirro porque tenho rinite alérgica."],["You must see a doctor.","Você precisa ir ao médico."],["She has a high temperature.","Ela está com febre alta."],["I think I have the flu.","Acho que estou com gripe."],["I ate too much and now I have a stomachache.","Comi demais e agora estou com dor de barriga."]].forEach(function(x){var p=BD[x[0]]&&BD[x[0]].split("|");if(p&&!p[2]){p[2]=x[1];BD[x[0]]=p.join("|")}});
 ["You should stay in bed today."].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 CAN[id]="explain your symptoms to a doctor and understand the advice";PTX_CAN[id]="Eu consigo explicar os meus sintomas ao médico e entender os conselhos.";
 PTX_LS[id]={
  l1:{sit:{t:"Uma consulta médica no exterior"},convQs:[
   ["O que acontece na consulta?",["Você descobre por que está passando mal.","Você recebe comprimidos fortes.","Você marca uma nova consulta."],"A médica faz perguntas e descobre o motivo: comida demais."],
   ["A dor começou hoje de manhã.",["Falso","Verdadeiro","O texto não diz"],"Você já estava com a dor há dois dias antes da consulta."],
   ["Por que você diz “Ouch!”?",["A médica toca no lugar que dói.","A médica diz que você está com febre.","As suas costas doem quando você se senta."],"A médica toca no seu lado esquerdo, e dói bem ali."],
   ["O que a Dra. Morgan provavelmente pensa?",["Você comeu demais.","Você trabalha demais.","Você dormiu demais."],"Ela ouve sobre o peixe com batata frita e o sorvete e diz que não é grave."]],
   textQs:[
   ["Qual é o assunto principal do texto?",["Dicas para quem fica doente numa viagem.","As melhores praias e os melhores cafés de Dublin.","Problemas com uma empresa de seguro-saúde."],"A pessoa ficou doente numa viagem e dá algumas dicas."],
   ["Por que a pessoa diz “don't wait”?",["Esperar foi uma má ideia.","O médico se atrasou.","A farmácia estava fechada."],"A pessoa esperou e se sentiu pior a cada dia."],
   ["Você pode falar com um farmacêutico…",["sem marcar hora.","só com seguro.","só de manhã."],"Na Irlanda, você não precisa marcar hora para falar com um farmacêutico."],
   ["A pessoa pagou muito dinheiro pela consulta.",["Falso","Verdadeiro","O texto não diz"],"O seguro pagou tudo."]]},
  l2:{sit:{t:"De volta à médica"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Should: os conselhos da médica",prodStep:"Sua vez: conselhos para uma pessoa amiga",
   warm:[[null,null,"Shoulders é plural, então use hurt, sem -s."],[null,null,"Em inglês, você “tem” um resfriado: has a cold. Não diga is with."],[null,null,"Use feel e um adjetivo, sem me: I feel dizzy."],[null,null,"Hurt é um verbo. Com it, a pergunta leva does."]],
   convQs:[
   ["O que a Dra. Morgan faz nesta conversa?",["Ela diz como você pode melhorar.","Ela manda você para o hospital.","Ela ajuda você a reservar um voo novo."],"Ela examina o seu pé e dá conselhos para os próximos dias."],
   ["O problema é muito sério?",["Você só precisa de repouso.","Você precisa de uma operação.","Você não consegue andar nada."],"O pé não está quebrado, e você consegue andar um pouco."],
   ["Por que você provavelmente caiu?",["Você estava com os sapatos errados.","Você estava com cansaço naquele dia.","Você desceu correndo até o mar."],"Você foi caminhar em pedras molhadas com sapatos de festa."],
   ["O que você acha bom na cadeira de rodas?",["Você passa mais rápido pelo aeroporto.","Você pode levar a cadeira para casa.","Você ganha um assento melhor no avião."],"Com a cadeira de rodas, você não precisa esperar nas filas."]],
   prac:[[null,null,"Depois de should, use o verbo sem to."],[null,null,"Na pergunta, should vem antes de I."],[null,null,"É uma má ideia para olhos vermelhos, então use shouldn't."],[null,null,"Com she, should e o verbo não mudam."],[null,null,"A ordem é what + should + I + verbo."],[null,null,"Depois de have you ever, use o particípio: broken."],[null,null,"Não é necessário, então use don't have to."]]}};
 LESSON_GAME[id]=["hoops","darts"];
})();

/* ---------- At the pharmacy: 1 at the counter · 2 instructions ---------- */
(function(){
 var id="pharmacy",m=mod(id),I=INPUT2[id],A="At the pharmacy counter",Q="Instructions: take, don't take, how often",y=XA.y,r=XA.r,leg=XA.leg;
 m.g="Can I have something for…? · Take… Don't take…";m.sit.pic="💊🤧🍓";
 m.sit.en="You are in London with your family. You wake up with a headache and a sore throat, and you go to a pharmacy.";m.sit.pt="Você está em Londres com a família. Acorda com dor de cabeça e dor de garganta e vai a uma farmácia.";
 I.grN=1;
 I.conv=[
  ["them","Hello! Can I help you?","Olá! Posso ajudar?"],
  ["me","Yes, please. **Can I have something for** a headache? I woke up with a terrible one.","Sim, por favor. Pode me dar alguma coisa para dor de cabeça? Acordei com uma dor horrível."],
  ["them","Of course. Any other symptoms?","Claro. Algum outro sintoma?"],
  ["me","Yes, I **have** a sore throat and a runny nose. It's the cold weather!","Sim, estou com dor de garganta e com o nariz escorrendo. É o frio!"],
  ["them","London in winter! Are you allergic to anything?","Londres no inverno! Você tem alergia a alguma coisa?"],
  ["me","No, I'm not. **Do I need** a prescription?","Não. Preciso de receita?"],
  ["them","No, you don't. These tablets are good for all your symptoms.","Não precisa. Estes comprimidos são bons para todos os seus sintomas."],
  ["me","Great! I **have** a lot of them today.","Ótimo! Hoje eu estou com vários."],
  ["them","Poor you! Anything else?","Coitado(a)! Mais alguma coisa?"],
  ["me","Yes. My son **has** a cough, but he hates medicine. **Do you have** anything for him?","Sim. O meu filho está com tosse, mas odeia remédio. Você tem alguma coisa para ele?"],
  ["them","This syrup. It's strawberry, and children love it!","Este xarope. É de morango, e as crianças adoram!"],
  ["me","Lovely! **Do you have** strawberry tablets for me too?","Que bom! Você tem comprimidos de morango para mim também?"],
  ["them","Ha ha! Sorry, only the boring white ones. That's £8.50, please.","Haha! Desculpe, só estes brancos sem graça. São £8,50, por favor."]];
 I.brk=[0,4,8];I.ans=[-1,3,6,10];
 I.convQs=[
  ["Why do you go to the pharmacy?",["To get medicine for two people.","To get medicine only for your son.","To leave a prescription there."],"gist","You want something for your headache and something for your son."],
  ["Why are you ill, in your opinion?",["It's winter here.","You ate bad food.","You had a long flight."],"inference","You say “It's the cold weather!”"],
  ["You need to see a doctor before you buy the tablets.",["False","True","The text doesn't say"],"tfng","You don't need a prescription, so you can buy them now."],
  ["Why is the syrup a good idea for your son?",["It tastes like fruit.","It looks like water.","It works in one hour."],"inference","He hates medicine, but this syrup is strawberry."]];
 I.text={genre:"Travel forum",title:"💊 How do I buy medicine in London?",
  body:"Hi everyone! I'm from Brazil, and I'm in London this week. I **have** a blocked nose and a sore throat, and my friend **has** an earache. Where do I buy medicine here? (Igor)<br><br>Hi Igor! You can buy simple medicine at a pharmacy or in a supermarket. At the pharmacy, say, “**Can I have something for** a sore throat?” The pharmacist will ask about your symptoms and your allergies. You **don't need** a prescription for a cold. But for antibiotics, you do! In the UK, people also say “chemist's”, so look for a green cross and one of those two words. For your friend's ear, talk to the pharmacist first. They're very helpful, and the advice is free. Get well soon! (Emily)",
  pt:"Oi, pessoal! Sou do Brasil e estou em Londres esta semana. Estou com o nariz entupido e dor de garganta, e o meu amigo está com dor de ouvido. Onde eu compro remédio aqui? (Igor)<br><br>Oi, Igor! Você pode comprar remédios simples numa farmácia ou num supermercado. Na farmácia, diga: “Can I have something for a sore throat?” O farmacêutico vai perguntar sobre os seus sintomas e as suas alergias. Você não precisa de receita para um resfriado. Mas, para antibióticos, precisa! No Reino Unido, as pessoas também dizem “chemist's”, então procure uma cruz verde e uma dessas duas palavras. Para o ouvido do seu amigo, fale primeiro com o farmacêutico. Eles ajudam muito, e o conselho é de graça. Melhoras! (Emily)"};
 I.textQs=[
  ["What does Igor want to know?",["How to get medicine in another country.","How to find a doctor for his nose.","How to work in a pharmacy in London."],"gist","He is ill in London, and he asks where people buy medicine."],
  ["A “chemist's” is…",["a pharmacy.","a hospital.","a supermarket."],"vocab","In the UK, chemist's is another word for pharmacy."],
  ["Igor can buy antibiotics without a doctor.",["False","True","The text doesn't say"],"tfng","You need a prescription for antibiotics."],
  ["What does Emily think of pharmacists?",["They can help Igor a lot.","They ask too many questions.","They are very expensive."],"inference","She says that they are very helpful and the advice is free."]];
 I.l2={who:"Pharmacist",name:"Mr Shah",
  sit:{t:"The pink medicine",en:"Three days later, you go back to Mr Shah's pharmacy. Your son's cough is gone, but now he has an earache.",pt:"Três dias depois, você volta à farmácia do Mr Shah. A tosse do seu filho passou, mas agora ele está com dor de ouvido.",pic:"👂🥄🧊"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["Can I have something ___ a toothache?",["for","to","of"],"recall","Say the problem with for: something for a toothache."],
   ["My daughter ___ a blocked nose.",["has","is with","have"],"recall","In English you have a symptom: she has a blocked nose."],
   ["Excuse me, ___ any eye drops?",["do you have","you has","have"],"recall","In a shop, the question is Do you have…?"],
   ["___ a prescription for this cream?",["Do I need","Does I need","Am I need"],"recall","Need is a verb, so the question starts with Do I."]],
  conv:[
   ["them","Hello again! How's your son's cough?","Olá de novo! Como está a tosse do seu filho?"],
   ["me","It's gone, thanks! But now he has an earache.","Passou, obrigado(a)! Mas agora ele está com dor de ouvido."],
   ["them","Oh dear. This is good for children. **Give** him one spoon **every eight hours**.","Puxa. Este é bom para crianças. Dê uma colher a ele a cada oito horas."],
   ["me","So **three times a day**?","Então três vezes por dia?"],
   ["them","Exactly. And **don't give** him more than that.","Isso mesmo. E não dê mais do que isso."],
   ["me","Before or after meals?","Antes ou depois das refeições?"],
   ["them","**After meals**. And **shake** the bottle first.","Depois das refeições. E agite o frasco antes."],
   ["me","OK. **Shake** it, one spoon, **three times a day**, **after meals**.","Certo. Agitar, uma colher, três vezes por dia, depois das refeições."],
   ["them","Perfect! And **keep** it in the fridge.","Perfeito! E guarde na geladeira."],
   ["me","The fridge? It's pink! My mum will think it's strawberry juice.","Na geladeira? É cor-de-rosa! A minha mãe vai achar que é suco de morango."],
   ["them","Then **write** “medicine” on it in big letters!","Então escreva “remédio” nele em letras grandes!"],
   ["me","Good idea! And can he go swimming tomorrow?","Boa ideia! E ele pode nadar amanhã?"],
   ["them","No, sorry. **Don't take** him to the pool this week.","Não, sinto muito. Não leve o menino à piscina esta semana."]],
  brk:[0,5,8],ans:[-1,4,7,10],
  convQs:[
   ["What is Mr Shah doing?",["Explaining how to use a medicine.","Choosing a new medicine for adults.","Asking about your mum's health."],"gist","He tells you how much, how often and when."],
   ["How many spoons can your son have in one day?",["Three.","Eight.","Two."],"inference","One spoon every eight hours is three spoons in 24 hours."],
   ["Why do you repeat the instructions?",["To check that you understood.","To show that you don't agree.","To help Mr Shah remember."],"inference","You say the instructions again, and Mr Shah answers “Perfect!”"],
   ["Why is it good to write on the bottle?",["It looks like a drink.","It has no date on it.","It's the same as the syrup."],"inference","The medicine is pink, and your mum could think it's juice."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: a note with instructions",prodTitle:["Leave a note with instructions","Deixe um bilhete com instruções"],
  prodIntro:["You are going out, and a friend is staying with your son, your grandma or your cat, who is ill. Write 3 instructions.","Você vai sair, e uma pessoa amiga vai ficar com o seu filho, a sua avó ou o seu gato, que está doente. Escreva 3 instruções."],
  prodDone:["Real task: you left clear instructions","Tarefa real: você deixou instruções claras"],prodUnit:["instructions","instruções"],
  prod:[["How much and how often, with a day or every","Quanto e de quanto em quanto tempo, com a day ou every","Give her one tablet twice a day."],
   ["When, with before, after, with or at","Quando, com before, after, with ou at","Give it to her after dinner."],
   ["Something not to do, with don't","Uma coisa para não fazer, com don't","Don't give her coffee at night."]],
  need:[["\\b(once|twice|times)\\b.*\\b(day|week|daily)\\b|\\bevery\\s+\\w+|\\ba (day|week)\\b|\\bin 24 hours\\b","Say how often: twice a day, every six hours.","Diga a frequência: twice a day, every six hours."],
   ["\\b(before|after|with|at|in the (morning|afternoon|evening))\\b","Say when: before lunch, after meals, with food, at night.","Diga quando: before lunch, after meals, with food, at night."],
   ["\\b(don't|do not|never)\\s+\\w+","Use don't + verb: Don't give her coffee.","Use don't + verbo: Don't give her coffee."]],
  checks:[["\\b(once|twice|(two|three|four|\\d+) times) (for|by|in|at|to) (a |the )?(day|week)\\b","Say how often with a: three times a day.","Diga a frequência com a: three times a day."],
   ["\\b(two|three|four|five|six|\\d+) time\\b","Use times with two, three and four: three times a day.","Com two, three e four, use times: three times a day."],
   ["(^|[.!?,]\\s*)(please,?\\s+)?(no|not)\\s+(take|give|use|drink|eat|put|open|forget|let|leave)\\b","For a negative instruction, use don't: Don't give her coffee.","Na instrução negativa, use don't: Don't give her coffee."],
   ["\\b(before|after) of\\b","Say before lunch or after lunch, with no of.","Diga before lunch ou after lunch, sem of."],
   ["\\bdon't\\s+to\\b","After don't, use the verb with no to: Don't open it.","Depois de don't, use o verbo sem to: Don't open it."],
   ["\\b(give|help|call|take)\\s+(he|she|they)\\b","After the verb, use him, her or them: Give her one tablet.","Depois do verbo, use him, her ou them: Give her one tablet."],
   ["\\b(each|all|every)\\s+(two|three|four|five|six|eight|ten|twelve|\\d+)\\s+hour\\b|\\b(all|each)\\s+(the\\s+)?(two|three|four|five|six|eight|ten|twelve|\\d+)\\s+hours\\b","Say every and hours: every eight hours.","Diga every e hours: every eight hours."]],
  prac:[
   ["___ this cream on your face. It's only for hands.",["Don't use","Not use","No use"],"grammar","For a negative instruction, use don't + verb."],
   ["Take one vitamin ___ day, with breakfast.",["a","for","in"],"grammar","Say how often with a: one a day, twice a day."],
   ["Put two drops in each eye ___ four hours.",["every","all","always"],"grammar","A cada quatro horas is every four hours."],
   ["First, ___ your hands with warm water.",["wash","washing","you washes"],"grammar","An instruction starts with the base verb: wash."],
   ["Take the tablets ___ lunch, with a glass of water.",["after","later","then"],"grammar","Use before or after with a meal: after lunch."],
   ["The tablets ___ I bought yesterday are very big.",["that","who","where"],"grammar","Tablets are things, so use that."],
   ["Have you taken your tablets ___? — No, I forgot!",["yet","still","ago"],"grammar","In a question about something you plan to do, use yet at the end."]],
  cans:[["I can understand how often to take a medicine: every eight hours.","Eu sei entender de quanto em quanto tempo tomar um remédio: every eight hours."],["I can give instructions: Shake the bottle first.","Eu sei dar instruções: Shake the bottle first."],["I can say what not to do: Don't take him to the pool.","Eu sei dizer o que não fazer: Don't take him to the pool."]]};
 I.l2.nuEx[Q]=["Give him one spoon every eight hours.","Don't take him to the pool this week.","Shake it, one spoon, three times a day, after meals."];
 GRSET(id,A,{use:"Ask for medicine with Can I have something for…? Say the symptom with have: I have a sore throat. Ask about a product with Do you have…? Ask about the doctor's paper with Do I need a prescription?",pt:"Peça um remédio com Can I have something for…? (alguma coisa para…). Diga o sintoma com have: I have a sore throat (✗ I'm with). “Tem xarope?” é Do you have any cough syrup? Remédio é medicine. Receita médica é prescription, porque recipe é receita de comida.",
  form:[["ask for help","Can I have something for a headache?"],["say the symptom","I have a sore throat and a runny nose."],["another person","My son has a cough."],["ask about a product","Do you have any cough syrup?"],["the doctor's paper","Do I need a prescription?"],["✗","I want a remedy for headache. Have syrup?"]],
  ex:["Can I have something for a headache?","I have a sore throat and a runny nose.","Do I need a prescription?"],bad:["I'm with a sore throat. Have medicine?","I have a sore throat. Do you have any medicine?"]});
 GRSET(id,Q,{use:"For an instruction, start with the verb: Take, Give, Shake. For a negative one, use don't + verb. Say how often with a day or every eight hours. Say when with before meals, after meals or at night.",pt:"A instrução começa com o verbo: Take two tablets (tome dois comprimidos). Na negativa, use don't + verbo: Don't take more than six. Para a frequência, diga three times a day (✗ for day) ou every eight hours (a cada oito horas). Para o momento, diga before meals, after meals ou at night.",
  form:[["do","Give him one spoon."],["don't","Don't give him more than that."],["how often","Take it three times a day."],["every","Take it every eight hours."],["when","Take it after meals."],["✗","No take it. Three times for day."]],
  ex:["Give him one spoon every eight hours.","Shake the bottle first.","Don't take him to the pool this week."],bad:["Take it three times for day.","Take it three times a day."]});
 GR[id].qc=[["Can I have something ___ my son's cough?",["for","to","of"]],["I ___ a runny nose and red eyes.",["have","am with","am"]],["___ give this medicine to your dog!",["Don't","Not","No"]],["Use the spray twice ___ day.",["a","for","in"]]];
 XA.par(id,0,[[["**Can I have something for**…?: ask for medicine.",["**Can I have something for** a headache?"]],["**have** + a symptom.",["I **have** a sore throat."]],["**Do you have**…? **Do I need**…?: ask questions.",["**Do you have** any cough syrup?","**Do I need** a prescription?"]]],
  {tips:["Remédio is medicine. A remedy is usually something simple you make at home.","Receita médica is a prescription. A recipe is for cooking.","In a shop, Tem…? is Do you have…? In the UK, you can also say Have you got…?"],tl:[["Você tem algo para dor de cabeça?","Can I have something for a headache?"],["Estou com dor de garganta.","I have a sore throat."],["Preciso de receita?","Do I need a prescription?"],["Tem xarope?","Do you have any cough syrup?"]],note:"Portuguese says “estou com dor de garganta”. English says I have a sore throat. In a shop, “Tem…?” is Do you have…?"},
  "Remédio = MEDICINE. Receita = PRESCRIPTION.","something for,Can I have,Do you have,Do I need,prescription,have,has",["algo para|something for","Estou com|have","receita|prescription","Tem|Do you have"]]);
 XA.par(id,1,[[["**Verb first**: what to do.",["**Shake** the bottle first."]],["**Don't** + verb: what not to do.",["**Don't give** him more than that."]],["**a day**, **every**, **after**: how often and when.",["Take it **three times a day**, **after meals**.","**every eight hours**"]]],
  {tips:["Instructions start with the verb, with no you.","Say three times a day, not for day.","Say every eight hours, with -s on hours."],tl:[["Tome dois comprimidos.","Take two tablets."],["Três vezes por dia.","Three times a day."],["A cada oito horas.","Every eight hours."],["Não dê mais do que isso.","Don't give him more than that."]],note:"Portuguese says “três vezes por dia” and “à noite”. English says three times a day and at night."},
  "Take it three times A day, AT night.","Take,Give,Shake,Don't,a day,twice,every,before,after,at night",["Tome|Take","por dia|a day","A cada|Every","Não dê|Don't give"]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("wake up")+' in London with a headache. At the pharmacy you '+r("ask")+', “'+y("Can I have something for")+' a headache?” You '+y("have")+' a sore throat too. Your son '+y("has")+' a cough, but he '+r("hates")+' medicine. Mr Shah '+r("finds")+' a strawberry syrup!',
  leg:leg("Pink = the other verbs in the story","Yellow = words for the counter"),
  rule:"Ask with Can I have something for…? Say the symptom with have.",
  uses:[{n:"Ask for medicine",v:{s:[["Can I have","v"],["something","n"],["for","k"],["a cough?","n"]]},u:"After for, say the problem or the person.",e:"[Can I have something for] a headache?"},
   {n:"Say the symptom",v:{two:[["I","have a sore throat",1],["My son","has a cough",1]]},u:"Use have or has. Don’t say I’m with.",e:"I [have] a sore throat."},
   {n:"Ask about a product",v:{s:[["Do","k"],["you","n"],["have…?","v"]],note:"✗ Have cough syrup?"},u:"The question starts with Do.",e:"[Do you have] any cough syrup?"}],
  pt:"estou com tosse = I have a cough · receita médica = prescription · remédio = medicine",
  bad:["I'm with a sore throat.",'I '+y("have")+' a sore throat.'],
  tip:'Receita has two words in English. The paper from the doctor is a '+y("prescription")+'. The paper with the cake is a recipe!',
  qs:[["Can I have something ___ a stomach ache?",["for","to","of"]],["___ any plasters for children?",["Do you have","Have","You has"]],["What does your son hate in the story?",["Medicine.","Strawberries.","Cold weather."]]],
  ptx:{rule:"Peça com Can I have something for…? Diga o sintoma com have.",n:["Pedir um remédio","Dizer o sintoma","Perguntar sobre um produto"],u:["Depois de for, diga o problema ou a pessoa.","Use have ou has. Não diga I’m with.","A pergunta começa com Do."],note:[null,null,"✗ Have cough syrup?"],
   leg:leg("Rosa = os outros verbos da história","Amarelo = palavras para o balcão"),
   tip:'“Receita” tem duas palavras em inglês. O papel do médico é '+y("prescription")+'. O papel do bolo é recipe!'}};
 GSL[id][Q]={
  story:'Your son '+r("has")+' an earache. “'+y("Give")+' him one spoon every eight hours,” Mr Shah '+r("says")+'. “'+y("Don't give")+' him more than that. '+y("Keep")+' it in the fridge.” But the medicine '+r("is")+' pink, like strawberry juice! “'+y("Write")+' ‘medicine’ on it!”',
  leg:leg("Pink = the other verbs in the story","Yellow = instructions"),
  rule:"Start with the verb: Take, Give, Shake. For a negative instruction, use don't + verb.",
  uses:[{n:"Do it, don’t do it",v:{two:[["✓","Shake the bottle.",1],["✗","Don’t open it.",1]]},u:"The verb comes first, with no you.",e:"[Keep] it in the fridge. [Don’t drink] it!"},
   {n:"How often?",v:{ic:"🕗 🕓 🕛",cap:"three times **a** day = **every** eight hours"},u:"Use a day or every + hours.",e:"Take it [three times a day]."},
   {n:"When?",v:{ic:"🍽️ ➡️ 💊",cap:"**after** meals · **before** bed · **at** night"},u:"Use before, after, with or at.",e:"Take it [after meals]."}],
  pt:"três vezes por dia = three times a day · a cada oito horas = every eight hours",
  bad:["Take it three times for day.",'Take it three times '+y("a")+' day.'],
  tip:'In Portuguese, we say “três vezes por dia”. In English, use '+y("a")+', not for: three times '+y("a")+' day, once '+y("a")+' week.',
  qs:[["___ more than two tablets a day.",["Don't take","Not take","No take"]],["Drink a glass of water ___ two hours.",["every","all","for"]],["Why did you need to write on the bottle?",["It looked like juice.","It was for your mum.","It was too old."]]],
  ptx:{rule:"Comece com o verbo: Take, Give, Shake. Na instrução negativa, use don't + verbo.",n:["Faça, não faça","De quanto em quanto tempo?","Quando?"],u:["O verbo vem primeiro, sem you.","Use a day ou every + horas.","Use before, after, with ou at."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = instruções"),
   tip:'Em português, dizemos “três vezes por dia”. Em inglês, use '+y("a")+', e não for: three times '+y("a")+' day, once '+y("a")+' week.'}};
 GXWHY[id]=[{x:["I'm with a sore throat","Have cough syrup?"],pt:["[Estou com] dor de garganta.","[Tem] xarope?"],en:["I [have] a sore throat.","[Do you have] any cough syrup?"],tip:"Sintoma usa have. Na loja, a pergunta é Do you have…?"},
  {x:["three times for day","No take it"],pt:["três vezes [por] dia","[a cada] oito horas","[Não tome]."],en:["three times [a] day","[every] eight hours","[Don't take] it."],tip:"Frequência usa a: three times a day. Instrução negativa usa don't."}];
 WV[id]=WV[id].map(function(w){return w.replace("plaster (UK) / Band-Aid (US)","plaster (UK) / bandage (US)").replace("cotton swabs, Q-tips (US)","cotton swabs (US)")});
 EXP[id]=EXP[id].slice(0,1).concat(["c|Do I need a prescription?|you ask if you need a paper from the doctor|Preciso de receita?|Do I need a prescription for these eye drops?","c|Poor you!|you feel sorry for a person|Coitado de você!|You have a cold on your holiday? Poor you!","c|Anything else?|the shop assistant asks if you want more things|Mais alguma coisa?|Here are your tablets. Anything else?"],EXP[id].slice(1));
 m.sit.turns=[["Hi there. Can I help you?",["Yes, please. Can I have something for a headache?","Yes, please. Can I have something of headache?","Yes, please. Can I to have something to headache?"],"Ask for medicine with Can I have something for…?"],
  ["Sure. Do you have any other symptoms?",["Yes, I have a sore throat and a runny nose.","Yes, I'm with sore throat and nose running.","Yes, I have throat sore and nose runny."],"Say the symptom with have: I have a sore throat."],
  ["These tablets are good for both. Are you allergic to anything?",["No, I'm not.","No, I don't.","No, I haven't."],"The question is Are you…?, so the answer is No, I'm not."],
  ["Great. Anything else?",["Yes. Do you have any cough syrup?","Yes. Have cough syrup?","Yes. You has syrup of cough?"],"In a shop, Tem…? is Do you have…?"]];
 m.build=["Can I have something for a cough?","Do I need a prescription for these?","My daughter has a blocked nose.","Do you have any eye drops?"];
 m.quiz=m.quiz.filter(function(q){return !/^(Remédio in|___ a pharmacy near)/.test(q[0])});
 m.quiz=[["Do you have anything ___ a sore throat?",["for","to","of"],"Say the problem with for: anything for a sore throat."],["My wife ___ a terrible cold.",["has","is with","have"],"In English you have a cold."],["___ any throat sweets?",["Do you have","Have","Has you"],"In a shop, the question is Do you have…?"],["___ I need to see a doctor for this?",["Do","Am","Have"],"Need is a verb, so the question starts with Do."]].concat(m.quiz);
 m.speed=[["Do I need a prescription?",1],["I'm with a cold.",0,"I have a cold."],["I have a sore throat.",1],["Can I have something of a cough?",0,"Can I have something for a cough?"],["Take it three times for day.",0,"Take it three times a day."],["Take one tablet at night.",1],["No take this with coffee.",0,"Don't take this with coffee."],["Shake well before use.",1]];
 XA.out(id,["Take two tablets twice ___ day.","Take it three times ___.","Can I have something ___ a cold?|for|to|of","I have a ___ nose.|","Which sentence is correct?|Do you have any sunscreen?","Which word means remédio?","I want a remedy for headache.","Take one tablet three times ___ day."]);
 BD["Are you tired all the time?"]=BD["Are you tired all the time?"].replace("cansado o","cansado(a) o");
 [["I need something ___ a","Say the problem with for: something for a headache."],["Do I need a ___ for these","The doctor gives you a prescription. A recipe is for cooking, and a receipt is from a shop."],["Take this ___, before","With night, use at: at night."],["I have a ___ nose. I","When you have a cold, you often have a runny nose.",["runny","runner","run"]],["Don't ___ more than six","After don't, use the verb with no to and no -ing."],["Put some ___ on the cut","Antiseptic cream cleans a cut. Syrup is for a cough, and drops are for your eyes."]].forEach(function(n){m.quiz.forEach(function(q){if(q[0].indexOf(n[0])===0){q[2]=n[1];if(n[2])q[1]=n[2]}})});
 CAN[id]="buy medicine at a pharmacy, say your symptoms and understand the instructions";PTX_CAN[id]="Eu consigo comprar remédio na farmácia, dizer os meus sintomas e entender as instruções.";
 PTX_LS[id]={
  l1:{sit:{t:"Uma farmácia em Londres"},convQs:[
   ["Por que você vai à farmácia?",["Para comprar remédio para duas pessoas.","Para comprar remédio só para o seu filho.","Para deixar uma receita lá."],"Você quer alguma coisa para a sua dor de cabeça e alguma coisa para o seu filho."],
   ["Na sua opinião, por que você está doente?",["Aqui é inverno.","Você comeu comida ruim.","Você fez um voo longo."],"Você diz “It's the cold weather!”"],
   ["Você precisa ir ao médico antes de comprar os comprimidos.",["Falso","Verdadeiro","O texto não diz"],"Você não precisa de receita, então pode comprar agora."],
   ["Por que o xarope é uma boa ideia para o seu filho?",["Ele tem gosto de fruta.","Ele parece água.","Ele funciona em uma hora."],"O menino odeia remédio, mas este xarope é de morango."]],
   textQs:[
   ["O que o Igor quer saber?",["Como conseguir remédio em outro país.","Como achar um médico para o nariz dele.","Como trabalhar numa farmácia em Londres."],"Ele está doente em Londres e pergunta onde as pessoas compram remédio."],
   ["“Chemist's” é…",["uma farmácia.","um hospital.","um supermercado."],"No Reino Unido, chemist's é outra palavra para farmácia."],
   ["O Igor pode comprar antibióticos sem ir ao médico.",["Falso","Verdadeiro","O texto não diz"],"Para antibióticos, você precisa de receita."],
   ["O que a Emily acha dos farmacêuticos?",["Eles podem ajudar muito o Igor.","Eles fazem perguntas demais.","Eles são muito caros."],"Ela diz que eles ajudam muito e que o conselho é de graça."]]},
  l2:{sit:{t:"O remédio cor-de-rosa"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Instruções: tome, não tome, de quanto em quanto tempo",prodStep:"Sua vez: um bilhete com instruções",
   warm:[[null,null,"Diga o problema com for: something for a toothache."],[null,null,"Em inglês, você “tem” um sintoma: she has a blocked nose."],[null,null,"Numa loja, a pergunta é Do you have…?"],[null,null,"Need é um verbo, então a pergunta começa com Do I."]],
   convQs:[
   ["O que o Mr Shah está fazendo?",["Explicando como usar um remédio.","Escolhendo um remédio novo para adultos.","Perguntando sobre a saúde da sua mãe."],"Ele diz quanto, de quanto em quanto tempo e quando."],
   ["Quantas colheres o seu filho pode tomar em um dia?",["Três.","Oito.","Duas."],"Uma colher a cada oito horas são três colheres em 24 horas."],
   ["Por que você repete as instruções?",["Para conferir se entendeu.","Para mostrar que não concorda.","Para ajudar o Mr Shah a lembrar."],"Você diz as instruções de novo, e o Mr Shah responde “Perfect!”"],
   ["Por que é bom escrever no frasco?",["Parece uma bebida.","Não tem data nele.","É igual ao xarope."],"O remédio é cor-de-rosa, e a sua mãe pode achar que é suco."]],
   prac:[[null,null,"Na instrução negativa, use don't + verbo."],[null,null,"Diga a frequência com a: one a day, twice a day."],[null,null,"A cada quatro horas é every four hours."],[null,null,"A instrução começa com o verbo na forma base: wash."],[null,null,"Use before ou after com uma refeição: after lunch."],[null,null,"Tablets são coisas, então use that."],[null,null,"Na pergunta sobre uma coisa que você planeja fazer, use yet no final."]]}};
 LESSON_GAME[id]=["tennis","darts"];
})();
if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
