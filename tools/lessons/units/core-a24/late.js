/* a2-4 Compare · one point per lesson (numbers are the FINAL ones) */
(function(){
 var id="a2-4",I=INPUT2[id],m=mod(id),G=GSL[id],P=PTX_LS[id],
  C="Comparatives and superlatives",V="Very, really, too or absolutely?",A="Adjective or adverb? quick / quickly, good / well",Q="How much? a few, a little, too much, enough",N="Not as good as: comparing with (not) as … as",
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  vis=function(al,L){return '<div role="img" aria-label="'+al+'" class="gsvis">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><b class="gsy">'+x[1]+'</b><span>'+x[2]+'</span>'}).join("")+'</div>'},
  up=function(t,o,x){Object.assign(G[t],o);var X=G[t].ptx||(G[t].ptx={});Object.assign(X,x);if(typeof GSPTX!=="undefined"&&GSPTX[id]&&GSPTX[id][t]&&GSPTX[id][t]!==X)Object.assign(GSPTX[id][t],x)};

 /* ---------- Lesson 1 · buying a phone: comparatives and superlatives only ---------- */
 I.grN=1;
 I.conv=[
  ["them","Hello! Are you looking for anything special?","Olá! Procurando algo em especial?"],
  ["me","Yes, a new phone. My phone is **older than** my car!","Sim, um celular novo. O meu celular é mais velho que o meu carro!"],
  ["them","Ha! OK. This one is **cheaper**, and this one is **the most popular** in the shop.","Haha! Certo. Este é mais barato, e este é o mais popular da loja."],
  ["me","What's the difference between them?","Qual é a diferença entre eles?"],
  ["them","The popular one has a **better** camera, and it's **faster**.","O popular tem uma câmera melhor e é mais rápido."],
  ["me","And the battery? My battery is always empty at lunchtime.","E a bateria? A minha sempre acaba na hora do almoço."],
  ["them","It has **the best** battery in the shop.","Ele tem a melhor bateria da loja."],
  ["me","Wow! It's **more expensive than** my last holiday!","Nossa! É mais caro que as minhas últimas férias!"],
  ["them","I understand. Look at the cheap one again. It's **easier** to use, too.","Entendo. Veja de novo o barato. Ele também é mais fácil de usar."],
  ["me","Is it **heavier**?","Ele é mais pesado?"],
  ["them","Yes, but only a little. And it comes in three colours.","É, mas só um pouco. E vem em três cores."],
  ["me","I love the green one! Can I try it?","Adorei o verde! Posso testar?"],
  ["them","Of course. Take your time. Most people need an hour to choose!","Claro. Fique à vontade. A maioria das pessoas precisa de uma hora para escolher!"],
  ["me","Ha! Not me. I'll take the green one.","Haha! Eu não. Vou levar o verde."]];
 I.brk=[0,3,8,11];
 I.convQs=[
  ["What is the conversation about?",["Finding a good phone at a good price.","Finding a phone with a great camera.","Repairing a phone that is very old."],"gist","You compare two phones and buy the cheaper one."],
  ["What's the problem with the most popular phone?",["The price is very high.","The battery is bad.","The camera is old."],"paraphrase","It costs more than your last holiday."],
  ["The cheap phone is lighter than the popular one.",["False","True","The text doesn't say"],"tfng","The cheap phone is a little heavier."],
  ["“Ha! Not me” means…",["I'm faster than most people.","I need more than an hour.","I don't like any of these phones."],"inference","Most people need an hour, but you choose now."]];
 I.ans=[-1,7,10,12];
 I.text.body="I bought this phone last month. It isn't **the fastest** phone in the shop, but it works well for me. The camera is **better than** my old one, and the battery lasts **longer**: almost two days! The screen is a little small, and the phone is **heavier than** I expected. There are a few problems with the music app, but nothing serious. If you don't have much money and you don't need **the best** camera, it's a great choice. — Ana S.";
 ["She likes it. She only talks about a few small problems.","It lasts longer, so she charges it less often.","It's a great choice for people who don't need the best camera.","The review doesn't say how she paid."].forEach(function(x,i){I.textQs[i][3]=x});
 I.textQs[3][1]=["The text doesn't say","True","False"];
 ["Ela gosta do celular. Só fala de alguns probleminhas.","A bateria dura mais, então ela carrega menos vezes.","É uma ótima escolha para quem não precisa da melhor câmera."].forEach(function(x,i){P.l1.textQs[i][2]=x});
 Object.assign(P.l1,{convQs:[
  ["Sobre o que é a conversa?",["Encontrar um bom celular por um bom preço.","Encontrar um celular com uma câmera ótima.","Consertar um celular que é muito velho."],"Você compara dois celulares e compra o mais barato."],
  ["Qual é o problema do celular mais popular?",["O preço é muito alto.","A bateria é ruim.","A câmera é velha."],"Ele custa mais que as suas últimas férias."],
  ["O celular barato é mais leve que o popular.",["Falso","Verdadeiro","O texto não diz"],"O celular barato é um pouco mais pesado."],
  ["“Ha! Not me” quer dizer…",["Eu sou mais rápida(o) que a maioria das pessoas.","Eu preciso de mais de uma hora.","Eu não gosto de nenhum destes celulares."],"A maioria das pessoas precisa de uma hora, mas você escolhe na hora."]]});
 /* the real-life chat of the shop had one as … as turn (now Lesson 5) */
 m.sit.turns[2]=["Yes, a little. It's also lighter and faster.",["Hmm. And is the battery better, too?","Hmm. And is the battery gooder, too?","Hmm. And is the battery more better, too?"],"good → better."];
 m.sit.turns[3][0]="Yes. It's the best battery in the shop.";
 if(typeof SITX!=="undefined"&&SITX[id]){SITX[id].b=["the cheapest","a better camera","more expensive than","lighter and faster","the battery better","the best battery"];SITX[id].pt[2][1]="Hum. E a bateria é melhor também?";SITX[id].pt[3][0]="É. É a melhor bateria da loja."}
 m.g="Comparatives & superlatives · Adverbs · a few / a little / enough · (not) as … as";
 var g0=GR[id].pts[GRIX(id,C)];g0.form=g0.form.filter(function(f){return f[0]!=="equal"});g0.bad=["It's more cheap that the other one.","It's cheaper than the other one."];
 GX[id][0].tl=GX[id][0].tl.filter(function(x){return x[1]!=="as good as"});GX[id][0].note="Portuguese uses mais for every adjective. English uses more only for long adjectives. Short ones take -er. Melhor and pior are irregular in both languages: better and worse.";
 if(HLT[id]&&HLT[id][0])HLT[id][0]=HLT[id][0].filter(function(x){return x.indexOf("quanto")<0});
 G[C].uses[0].u="Short adjectives: -er + than. Heavy → heavier, big → bigger.";
 G[C].uses[0].e="The cheap phone [is] **heavier than** the popular one.";
 G[C].uses[2].u="Use more than or the most. Don’t use -er or -est.";
 G[C].uses[2].e="This one [is] **more expensive than** my holiday.";
 up(C,{story:'Ana <b class="gsr">needs</b> a new phone. Her phone <b class="gsr">is</b> <b class="gsy">older than</b> her car! Priya <b class="gsr">shows</b> her two phones. One <b class="gsr">is</b> <b class="gsy">cheaper</b>, and the other <b class="gsr">is</b> <b class="gsy">the most popular</b> in the shop.',
  rule:"Two things: use -er than or more than. One in the whole group: use the -est or the most.",
  qs:[["My new phone is ___ than my old one.",["cheaper","more cheap","cheapest"]],["It's ___ phone in the shop. Everybody buys it.",["the most popular","more popular than","the popularest"]],["What's the problem with Ana's phone in the story?",["It's very old.","It's very heavy.","It's very expensive."]]]},
  {rule:"Duas coisas: use -er than ou more than. Uma no grupo todo: use the -est ou the most.",u:["Adjetivos curtos: -er + than. Heavy → heavier, big → bigger.","Uma contra todas as outras: the -est. good → the best.","Use more than ou the most. Não use ‑er nem ‑est."]});

 /* ---------- Lesson 2 · choosing a flat: very, really, too, absolutely ---------- */
 Object.assign(I.l2,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["My brother's house is ___ than my house.",["bigger","more big","biggest"],"recall","Big is short, so use -er and than."],
   ["Monday is ___ day for me. I have five classes.",["the worst","the worse","the most bad"],"recall","Bad → worse → the worst."],
   ["Is your laptop ___ than your phone?",["more expensive","expensiver","most expensive"],"recall","Expensive is long, so use more and than."]],
  conv:[
   ["them","OK, flat A or flat B? I can't decide.","Tá, apartamento A ou B? Eu não consigo decidir."],
   ["me","Flat A is bigger, but it's **really** far from the centre.","O A é maior, mas é muito longe do centro."],
   ["them","Yes, and flat B is **very** close to my work. It's **absolutely** perfect for me!","É, e o B é muito perto do meu trabalho. É simplesmente perfeito para mim!"],
   ["me","Now look at the kitchen in flat B. It's **too** small for two people!","Agora olha a cozinha do B. É pequena demais para duas pessoas!"],
   ["them","Hmm, true. And flat B is a bit more expensive.","Hmm, é verdade. E o B é um pouco mais caro."],
   ["me","How much more?","Quanto a mais?"],
   ["them","Two hundred reais. That isn't **very** expensive for two people.","Duzentos reais. Não é muito caro para duas pessoas."],
   ["me","What about the view from flat A? It's **absolutely** amazing!","E a vista do A? É simplesmente incrível!"],
   ["them","It is! But two hours on the bus every day…","É mesmo! Mas duas horas de ônibus todo dia…"],
   ["me","You're right. Time is more important than a view.","Você tem razão. Tempo é mais importante que vista."],
   ["them","So… flat B? I can cook, and you can wait outside the kitchen!","Então… o B? Eu cozinho, e você espera do lado de fora da cozinha!"],
   ["me","Ha! Flat B. Let's call the owner now!","Haha! O B. Vamos ligar para o dono agora!"]],
  brk:[0,3,7],
  convQs:[
   ["What do you and Rafa decide in the end?",["To rent the flat near Rafa's job.","To rent the flat with the nice view.","To look for another flat together."],"gist","You choose flat B. It's very close to his work."],
   ["Why does Rafa like flat B?",["His job isn't far from there.","It has more space than flat A.","The kitchen is good for cooking."],"paraphrase","Flat B is very close to his work."],
   ["Flat B is cheaper than flat A.",["False","True","The text doesn't say"],"tfng","Flat B costs two hundred reais more."],
   ["What is the main problem with flat A?",["The bus journey is too long.","The kitchen is too small.","The view isn't very good."],"inference","It's two hours on the bus every day."]],
  ans:[-1,2,6,8],
  nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{},
  prodStep:"Your turn: Describe your home",prodTitle:["Describe your home to a friend","Descreva a sua casa para um amigo"],prodIntro:["A friend wants to know about your home. Write 3 sentences.","Um amigo quer saber como é a sua casa. Escreva 3 frases."],prodDone:["Real task: describe your home","Tarefa real: descreva a sua casa"],prodUnit:["sentences","frases"],
  prod:[
   ["How your home or your street is, with very or really","Como é a sua casa ou a sua rua, com very ou really","My street is very quiet at night."],
   ["A problem at home, with too","Um problema em casa, com too","My kitchen is too small for my family."],
   ["Something you love there, with absolutely","Algo que você adora lá, com absolutely","The view from my window is absolutely amazing."]],
  need:[
   ["\\b(very|really)\\s+\\w+","Use very or really and an adjective: My street is very quiet.","Use very ou really e um adjetivo: My street is very quiet."],
   ["\\btoo\\s+\\w+","Use too and an adjective: My kitchen is too small.","Use too e um adjetivo: My kitchen is too small."],
   ["\\babsolutely\\s+\\w+","Use absolutely and a strong adjective: The view is absolutely amazing.","Use absolutely e um adjetivo forte: The view is absolutely amazing."]],
  checks:[
   ["\\bvery\\s+(perfect|delicious|amazing|terrible|huge|tiny|fantastic|freezing|enormous|awful|wonderful)\\b","Strong adjectives take absolutely or really: absolutely perfect.","Adjetivo forte pede absolutely ou really: absolutely perfect."],
   ["\\babsolutely\\s+(good|bad|big|small|cold|hot|nice|cheap|expensive|old|new|far|close|near|tired|quiet|noisy|comfortable)\\b","Big and nice are normal adjectives, so use very: very big.","Big e nice são adjetivos normais, então use very: very big."],
   ["\\b(too|very) much (expensive|cheap|big|small|hot|cold|long|short|far|late|early|heavy|difficult|easy|tired|busy|noisy|old|young|dark|quiet)\\b","Say too and the adjective, with no much: too small.","Diga too e o adjetivo, sem much: too small."],
   ["\\bmore\\s+\\w+er\\b","Don't use more with -er: cheaper.","Não use more com -er: cheaper."]],
  prac:[
   ["The film was ___ amazing! I loved it.",["absolutely","very","too"],"grammar","Amazing is a strong adjective, so use absolutely."],
   ["This bag is ___ heavy. I can't carry it.",["too","very much","absolutely"],"grammar","The bag is heavier than you want. It's a problem, so use too."],
   ["It's ___ cold today, so wear a coat.",["very","absolutely","too much"],"grammar","Cold is a normal adjective, so use very."],
   ["These shoes are ___ small. My feet hurt!",["too","too much","absolutely"],"grammar","Small is an adjective, so use too with no much."],
   ["Which sentence is right?",["The soup is really hot.","The soup is too much hot.","The soup is absolutely hot."],"grammar","Hot is a normal adjective, so use really or very."],
   ["My new job is ___ than my old job.",["easier","more easy","easyer"],"grammar","Easy ends in -y, so it changes to easier."]],
  cans:[["I can describe a place: The flat is very close to my work.","Eu sei descrever um lugar: The flat is very close to my work."],["I can say something is a problem: The kitchen is too small.","Eu sei dizer que algo é um problema: The kitchen is too small."],["I can say I love something: The view is absolutely amazing!","Eu sei dizer que adoro algo: The view is absolutely amazing!"]]});
 I.l2.nuEx[V]=["Flat A is really far from the centre.","Flat B is very close to my work.","The kitchen is too small for two people!","The view is absolutely amazing!"];
 P.l2={sit:{t:"Escolhendo um apartamento com um amigo"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: descreva a sua casa",
  warm:[[null,null,"Big é curto, então use -er e than."],[null,null,"Bad → worse → the worst."],[null,null,"Expensive é longo, então use more e than."]],
  convQs:[
   ["O que você e o Rafa decidem no final?",["Alugar o apartamento perto do trabalho do Rafa.","Alugar o apartamento com a vista bonita.","Procurar outro apartamento juntos."],"Vocês escolhem o apartamento B, que é muito perto do trabalho dele."],
   ["Por que o Rafa gosta do apartamento B?",["O trabalho dele não fica longe de lá.","Tem mais espaço que o apartamento A.","A cozinha é boa para cozinhar."],"O apartamento B é muito perto do trabalho dele."],
   ["O apartamento B é mais barato que o A.",["Falso","Verdadeiro","O texto não diz"],"O apartamento B custa duzentos reais a mais."],
   ["Qual é o principal problema do apartamento A?",["O trajeto de ônibus é longo demais.","A cozinha é pequena demais.","A vista não é muito boa."],"São duas horas de ônibus todo dia."]],
  prac:[[null,null,"Amazing é um adjetivo forte, então use absolutely."],[null,null,"A bolsa é mais pesada do que você quer. É um problema, então use too."],[null,null,"Cold é um adjetivo normal, então use very."],[null,null,"Small é um adjetivo, então use too, sem much."],["Qual frase está certa?",null,"Hot é um adjetivo normal, então use really ou very."],[null,null,"Easy termina em -y, então vira easier."]]};
 G[V].uses[0].e="This street [is] **very** quiet at night.";
 G[V].uses[1].u="They are already very strong. Use absolutely or really.";
 up(V,{story:'Flat B <b class="gsr">is</b> <b class="gsy">very</b> close to Rafa\'s work, but the kitchen <b class="gsr">is</b> <b class="gsy">too</b> small. The view from flat A <b class="gsr">is</b> <b class="gsy">absolutely</b> amazing, but the flat <b class="gsr">is</b> <b class="gsy">really</b> far from the centre.',
  vis:vis("very or really with normal adjectives, absolutely with strong adjectives, too for a problem",[["normal","very, really","close, far"],["strong","absolutely, really","amazing, perfect"],["a problem","too","too small"]]),
  rule:"Use very with normal adjectives and absolutely with strong ones. Use too when there is a problem.",
  tip:'Amazing and perfect are already very strong. Don\'t use very with them. Say <b class="gsy">absolutely</b> perfect or <b class="gsy">really</b> amazing.',
  qs:[["This coffee is ___ hot to drink.",["too","too much","absolutely"]],["The hotel garden was ___ beautiful!",["absolutely","very much","too much"]],["What's the problem with the kitchen in flat B?",["It's too small.","It's too dark.","It's too old."]]]},
  {rule:"Use very com adjetivos normais e absolutely com os fortes. Use too quando há um problema.",n:["Adjetivos normais","Adjetivos fortes","too = um problema"],u:["Deixam um adjetivo normal mais forte.","Eles já são muito fortes. Use absolutely ou really.","Too quer dizer mais do que você quer ou precisa."],
   tip:'Amazing e perfect já são muito fortes. Não use very com eles. Diga <b class="gsy">absolutely</b> perfect ou <b class="gsy">really</b> amazing.'});
 G[V].uses[1].n="Strong adjectives";

 /* ---------- Lesson 3 · back at the shop: adjective or adverb only ---------- */
 delete I.l3.nuX;
 Object.assign(I.l3,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["My room is ___ small for a big bed.",["too","too much","absolutely"],"recall","Small is a problem here, so use too with no much."],
   ["This cake is ___ delicious!",["absolutely","very much","too much"],"recall","Delicious is a strong adjective, so use absolutely."],
   ["Which sentence is right?",["Your garden is very nice.","Your garden is absolutely nice.","Your garden is too much nice."],"recall","Nice is a normal adjective, so use very."]],
  conv:[
   ["them","Hi again! How's the new phone?","Oi de novo! Como está o celular novo?"],
   ["me","The camera works **well**, but the battery goes down very **quickly**.","A câmera funciona bem, mas a bateria descarrega muito rápido."],
   ["them","Oh! How **fast** does it go down?","Nossa! Em quanto tempo ela acaba?"],
   ["me","Really **fast**! I charge it twice a day.","Rápido mesmo! Eu carrego duas vezes por dia."],
   ["them","That isn't normal. Do you have a lot of apps open?","Isso não é normal. Você tem muitos aplicativos abertos?"],
   ["me","No, I always close them.","Não, eu sempre fecho."],
   ["them","Let me check… Ah, the screen is too bright. The battery is working very **hard**.","Deixa eu ver… Ah, a tela está clara demais. A bateria está trabalhando muito."],
   ["me","Oh! I didn't know. Can we change that?","Ah! Eu não sabia. Dá para mudar isso?"],
   ["them","**Easily**! Press here and move your finger **slowly** to the left.","Fácil! Aperte aqui e mova o dedo devagar para a esquerda."],
   ["me","So it isn't a **bad** battery?","Então não é uma bateria ruim?"],
   ["them","No, it's a **good** battery with a **hard** job!","Não, é uma bateria boa com um trabalho difícil!"],
   ["me","Ha! Poor battery. You explain things really **clearly**. Thank you!","Haha! Coitada da bateria. Você explica as coisas com muita clareza. Obrigado(a)!"]],
  brk:[0,4,9],
  convQs:[
   ["What happens in this conversation?",["Priya finds the problem and helps you.","Priya gives you a new phone.","Priya sells you a better battery."],"gist","The screen was too bright, and she shows you how to change it."],
   ["Why do you charge the phone twice a day?",["The battery is soon empty.","The phone charges slowly.","The phone is always on."],"inference","The battery goes down very quickly."],
   ["What was the real problem?",["The light was very strong.","There were a lot of open apps.","The battery was broken."],"paraphrase","The screen was too bright."],
   ["What does Priya mean by “a hard job”?",["The battery did a lot of work.","Her work in the shop is difficult.","It's difficult to change a battery."],"inference","With a bright screen, the battery works hard."]],
  ans:[-1,3,6,10],
  nuT:A,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodIntro:["Think of something you bought. Write what it is, how it works and what you think of it.","Pense em algo que você comprou. Escreva o que é, como funciona e o que você acha."],
  prod:[
   ["What did you buy and why?","O que você comprou e por quê?","I bought these headphones last month because my old ones broke.","long"],
   ["How does it work? Use well, badly, quickly or another adverb","Como funciona? Use well, badly, quickly ou outro advérbio","They work really well and they charge quickly, but they break easily.","long"],
   ["Your opinion, with good, bad or another adjective","A sua opinião, com good, bad ou outro adjetivo","They're good headphones, and they aren't very expensive. Four stars!","long"]],
  need:[I.l3.need[0],I.l3.need[1],
   ["\\b(a|an|is|are|isn't|aren't|was|were|not|very|really|too|absolutely|good|great|bad|nice|perfect|the best|love|like)\\b|'(s|re)\\b","Use an adjective: They're good headphones.","Use um adjetivo: They're good headphones."]],
  checks:[
   ["\\b(works?|worked|speaks?|plays?|sings?|cooks?|runs?|drives?|charges?|cleans?|cuts?)\\s+(very\\s+|really\\s+)?(good|bad|quick|slow|easy|clear|careful|perfect)\\b","After a verb, use an adverb: works well, charges quickly.","Depois do verbo, use advérbio: works well, charges quickly."],
   ["\\b(fastly|goodly|hardy|slowlier)\\b","Good → well. Fast and hard don't change.","Good → well. Fast e hard não mudam."],
   ["\\ba\\s+(very\\s+|really\\s+)?(well|quickly|slowly|easily|badly|clearly)\\s+(phone|camera|battery|computer|laptop|book|product|thing|car|bike|bag|chair|table|shoe|sound)\\b","Before a thing, use an adjective: a good phone.","Antes de uma coisa, use adjetivo: a good phone."]],
  prac:[
   ["She speaks English very ___.",["well","good","goodly"],"grammar","Well tells us how she speaks."],
   ["Please drive ___. The road is wet.",["carefully","careful","care"],"grammar","Carefully tells us how to drive."],
   ["My dad is a ___ cook. I love his food!",["good","well","goodly"],"grammar","Cook is a person here, so use an adjective: a good cook."],
   ["I worked ___ yesterday, so I'm tired today.",["hard","hardly","a hard"],"grammar","Hard doesn't change: I worked hard."],
   ["The children are playing ___ in the garden.",["happily","happy","happyly"],"grammar","Happily tells us how they are playing. The y changes to i."],
   ["Which sentence is right?",["She plays the piano beautifully.","She plays beautifully the piano.","She plays the piano beautiful."],"grammar","The adverb comes after the piano, not after plays."],
   ["I can't drink this coffee. It's ___ strong!",["too","too much","very much"],"grammar","Strong is an adjective, so use too with no much."]],
  cans:[["I can say how something works: The camera works well.","Eu sei dizer como algo funciona: The camera works well."],["I can describe a thing: It's a good battery.","Eu sei descrever uma coisa: It's a good battery."],["I can write a short review of a product.","Eu sei escrever uma avaliação curta de um produto."]]});
 I.l3.nuEx[A]=["The battery goes down very quickly.","It's a good battery with a hard job!","The battery is working very hard.","You explain things really clearly."];
 P.l3={sit:{t:"De volta à loja: um problema com o celular"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: uma avaliação de produto",
  warm:[[null,null,"Small é um problema aqui, então use too, sem much."],[null,null,"Delicious é um adjetivo forte, então use absolutely."],["Qual frase está certa?",null,"Nice é um adjetivo normal, então use very."]],
  convQs:[
   ["O que acontece nesta conversa?",["A Priya acha o problema e ajuda você.","A Priya dá um celular novo para você.","A Priya vende uma bateria melhor para você."],"A tela estava clara demais, e ela mostra como mudar."],
   ["Por que você carrega o celular duas vezes por dia?",["A bateria logo acaba.","O celular carrega devagar.","O celular fica sempre ligado."],"A bateria descarrega muito rápido."],
   ["Qual era o problema de verdade?",["A luz era muito forte.","Tinha muitos aplicativos abertos.","A bateria estava quebrada."],"A tela estava clara demais."],
   ["O que a Priya quer dizer com “a hard job”?",["A bateria trabalhou muito.","O trabalho dela na loja é difícil.","É difícil trocar uma bateria."],"Com a tela muito clara, a bateria trabalha muito."]],
  prac:[[null,null,"Well diz como ela fala."],[null,null,"Carefully diz como dirigir."],[null,null,"Cook aqui é uma pessoa, então use adjetivo: a good cook."],[null,null,"Hard não muda: I worked hard."],[null,null,"Happily diz como elas estão brincando. O y vira i."],["Qual frase está certa?",null,"O advérbio vem depois de the piano, não depois de plays."],[null,null,"Strong é um adjetivo, então use too, sem much."]]};
 up(A,{story:'The camera <b class="gsr">works</b> <b class="gsy">well</b>, but the battery <b class="gsr">goes down</b> <b class="gsy">quickly</b>. It <b class="gsr">isn\'t</b> a <b class="gsy">bad</b> battery. The screen <b class="gsr">is</b> too bright, so the battery <b class="gsr">works</b> very <b class="gsy">hard</b>!',
  leg:leg("Pink = the verbs in the story","Yellow = adjective (a bad battery) or adverb (works well)"),
  vis:vis("An adjective describes a noun and an adverb describes a verb",[["adjective + noun","good, quick","a good camera"],["verb + adverb","well, quickly","it works well"]]),
  rule:"An adjective describes a noun. An adverb describes a verb, and it often ends in -ly.",
  tip:'In Portuguese, “ela aprende rápido” is fine. In English, most adverbs need <b class="gsy">-ly</b>: She learns <b class="gsy">quickly</b>. But <b class="gsy">fast</b> and <b class="gsy">hard</b> don\'t change.',
  qs:[["The new phone charges very ___.",["quickly","quick","more quick"]],["Our team played ___ yesterday. We lost 5–0.",["badly","bad","a bad"]],["Why does the battery go down quickly in the story?",["The screen is too bright.","The camera is broken.","The phone is very old."]]]},
  {rule:"O adjetivo descreve um substantivo. O advérbio descreve um verbo e muitas vezes termina em -ly.",
   leg:leg("Rosa = os verbos da história","Amarelo = adjetivo (a bad battery) ou advérbio (works well)"),
   tip:'Em português, “ela aprende rápido” está certo. Em inglês, a maioria dos advérbios precisa de <b class="gsy">-ly</b>: She learns <b class="gsy">quickly</b>. Mas <b class="gsy">fast</b> e <b class="gsy">hard</b> não mudam.'});

 /* ---------- Lesson 4 · the barbecue: quantities ---------- */
 G[Q].uses[0].v={ic:"🍅 🍅 🍅",cap:"**a few** tomatoes"};G[Q].uses[0].e="We [need] **a few** tomatoes for the salad.";G[Q].uses[0].u="Plural nouns: a few. More than you want: too many.";
 G[Q].uses[1].v={ic:"🍚",cap:"**a little** rice"};G[Q].uses[1].e="There[’s] **too much** rice in this bag.";G[Q].uses[1].u="Uncountable nouns: a little. More than you want: too much.";
 up(Q,{story:'Ana and Rafa <b class="gsr">have</b> <b class="gsy">a little</b> rice at home, and they <b class="gsr">buy</b> <b class="gsy">a few</b> tomatoes. They <b class="gsr">don\'t have</b> <b class="gsy">enough</b> money for a dessert. Then eight friends <b class="gsr">make</b> eight cakes. That<b class="gsr">\'s</b> <b class="gsy">too many</b>!',
  vis:vis("a few and too many with plural nouns, a little and too much with uncountable nouns, enough with both",[["🍅","a few, too many","+ plural: tomatoes"],["🍚","a little, too much","+ uncountable: rice"],["✅","enough","the right amount"]]),
  rule:"Plural nouns: a few, too many. Uncountable nouns: a little, too much. Use enough with both.",
  tip:'In Portuguese, “suficiente” can come after the thing. In English, <b class="gsy">enough</b> comes before a thing and after an adjective: <b class="gsy">enough</b> rice, big <b class="gsy">enough</b>.',
  qs:[["Can I have ___ milk in my coffee, please?",["a little","a few","a little of"]],["There are ___ tourists here. Let's find a quiet street.",["too many","too much","enough of"]],["Why don't Ana and Rafa buy a dessert in the story?",["They can't pay for it.","They have a cake at home.","They don't like sweet things."]]]},
  {rule:"Substantivos no plural: a few, too many. Incontáveis: a little, too much. Use enough com os dois.",u:["Plural: a few. Mais do que você quer: too many.","Incontável: a little. Mais do que você quer: too much.","Antes de um substantivo, mas depois de um adjetivo."],
   tip:'Em português, “suficiente” pode vir depois da coisa: arroz suficiente. Em inglês, <b class="gsy">enough</b> vem antes da coisa e depois do adjetivo: <b class="gsy">enough</b> rice, big <b class="gsy">enough</b>.'});
 GR[id].pts[GRIX(id,Q)].pt="A few (alguns) vai com plural, e a little (um pouco) vai com incontável. Too much e too many = demais. Enough vem ANTES do substantivo (enough money) e DEPOIS do adjetivo (old enough).";
 P.l4={sit:{t:"Um churrasco com pouco dinheiro"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: escreva para o grupo",
  warm:[[null,null,"Well diz como ele desenha."],[null,null,"Swimmer é uma pessoa, então use adjetivo: a fast swimmer."],[null,null,"Carefully diz como ler."],[null,null,"Quickly diz como nós comemos."]],
  convQs:[
   ["O que você e o Rafa estão fazendo?",["Comprando comida barata para alguns amigos.","Cozinhando um jantar grande para a sua família.","Escolhendo um restaurante para uma festa."],"Oito amigos vão à sua casa, e vocês só têm cem reais."],
   ["Por que você não leva o primeiro pacote de arroz?",["É mais do que vocês precisam.","Custa mais que a carne.","Tem muito arroz em casa."],"Cinco quilos é arroz demais para uma noite."],
   ["Depois das compras, você e o Rafa ainda têm um pouco de dinheiro.",["Verdadeiro","Falso","O texto não diz"],"Vocês têm cem reais e pagam noventa e quatro."],
   ["Por que há oito bolos?",["Todo mundo teve a mesma ideia.","O Rafa pediu um bolo a cada amigo.","Eles estavam em promoção no supermercado."],"Você pediu alguma coisa doce, e todos os amigos escolheram bolo."]],
  prac:[[null,null,"Não dá para contar money, então use a little."],[null,null,"Problems está no plural, então use a few."],[null,null,"Pepper aqui é incontável, e tem mais do que você quer: too much."],[null,null,"Enough vem depois do adjetivo: big enough."],[null,null,"Precisamos de mais cadeiras, então there aren't enough."],["Qual frase está certa?",null,"Emails está no plural, então use too many."],[null,null,"Com isn't, use any."]]};

 /* ---------- Lesson 5 · two holidays: (not) as … as (new point in the guide, with its deck) ---------- */
 GRADD(id,GRIX(id,Q)+1,{t:N,
  use:"Use as + adjective + as when two things are the same. Use not as + adjective + as when they are different and the second one has more.",
  pt:"As + adjetivo + as = tão … quanto. Not as + adjetivo + as = não é tão … quanto (o segundo é mais). O adjetivo fica na forma normal, sem -er e sem more.",
  form:[["the same","This room is as big as the kitchen."],["different","The mountains aren't as hot as the beach."],["question","Is the blue one as good as the red one?"],["normal adjective","as good as, as cheap as, as expensive as"]],
  ex:["My son is as tall as me.","The second film wasn't as good as the first one.","Is your new job as difficult as the old one?"],
  bad:["This hotel isn't as good than that one.","This hotel isn't as good as that one."]},
  [null,{tips:["Use as two times: as big as.","The adjective doesn't change between as and as: as good as, not as better as.","Not as cheap as means more expensive."],tl:[["tão bom quanto","as good as"],["não é tão caro quanto","isn't as expensive as"],["Ela é tão alta quanto a mãe.","She's as tall as her mother."]],note:"Portuguese uses two different words: tão … quanto. English uses the same word two times: as … as."},
   "The same: AS big AS. Different: NOT AS big AS.","as,not as,as good as,as big as,isn't as",null,null]);
 if(typeof GXWHY!=="undefined"&&GXWHY[id])GXWHY[id][GRIX(id,N)]={x:["as good than","as better as"],pt:["[tão] bom [quanto]","[não é tão] caro [quanto]"],en:["[as] good [as]","[not as] expensive [as]"],tip:"Use as duas vezes, com o adjetivo normal no meio."};
 G[N]={story:'The mountain rooms <b class="gsr">are</b> <b class="gsy">as big as</b> the beach rooms. The breakfast <b class="gsr">isn\'t</b> <b class="gsy">as big as</b> the beach breakfast, and the mountains <b class="gsr">aren\'t</b> <b class="gsy">as hot as</b> the beach. But Ana <b class="gsr">loves</b> the fireplace!',
  leg:leg("Pink = the verbs in the story","Yellow = as + adjective + as"),
  vis:vis("as big as means the same, not as hot as means less",[["🛏️ = 🛏️","as big as","the same"],["⛰️ &lt; 🏖️","not as hot as","less hot"]]),
  rule:"The same: as + adjective + as. Different: not as + adjective + as.",
  uses:[{n:"The same",v:{sc:[["mountain room",2,1],["beach room",2,0]]},u:"The two things are equal.",e:"This room [is] **as big as** that one."},
   {n:"Different",v:{sc:[["mountains",1,1],["beach",3,0]]},u:"The second thing is bigger, hotter or better.",e:"The mountains [aren’t] **as hot as** the beach."},
   {n:"How to build it",v:{s:[["as","k"],["good","n"],["as","k"]],note:"✗ as better as, ✗ as good than"},u:"Use the normal adjective. Don’t use -er or more.",e:"My coffee [is] **as good as** your coffee."}],
  pt:"as big as = tão grande quanto · not as hot as = não tão quente quanto",
  bad:["This hotel isn't as good than that one.",'This hotel isn\'t <b class="gsy">as good as</b> that one.'],
  tip:'Portuguese has two words: “tão … quanto”. English uses the same word two times: <b class="gsy">as</b> good <b class="gsy">as</b>. Than is for better, cheaper and more expensive.',
  qs:[["My bag is as heavy ___ a fridge!",["as","than","like"]],["The beach isn't as ___ as the pool today.",["busy","busier","busiest"]],["Which hotel has the bigger breakfast in the story?",["The beach hotel.","The mountain hotel.","They are the same."]]],
  ptx:{rule:"Igual: as + adjetivo + as. Diferente: not as + adjetivo + as.",n:["Igual","Diferente","Como montar"],u:["As duas coisas são iguais.","A segunda coisa é maior, mais quente ou melhor.","Use o adjetivo normal. Não use -er nem more."],note:[null,null,null],
   leg:leg("Rosa = os verbos da história","Amarelo = as + adjetivo + as"),
   tip:'Em português são duas palavras: “tão … quanto”. Em inglês, a mesma palavra aparece duas vezes: <b class="gsy">as</b> good <b class="gsy">as</b>. Than é para better, cheaper e more expensive.'}};
 P.l5={sit:{t:"Dois pacotes de viagem"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: compare dois lugares",
  warm:[[null,null,"Photos está no plural, então use a few."],[null,null,"People está no plural, e tem mais gente do que você quer."],[null,null,"Precisamos de mais tempo, então we don't have enough."],[null,null,"Enough vem depois do adjetivo: big enough."]],
  convQs:[
   ["O que você faz nesta conversa?",["Você escolhe uma de duas viagens.","Você reserva um hotel só para a sua irmã.","Você muda as datas da sua viagem."],"Você compara a praia e a serra, e escolhe."],
   ["Os quartos da serra são menores que os da praia.",["Falso","Verdadeiro","O texto não diz"],"A Nora diz que são do mesmo tamanho, e mais silenciosos."],
   ["O que sabemos sobre o hotel da praia?",["Tem um café da manhã maior.","Faz muito frio à noite.","Só tem pão e frutas."],"O café da manhã da serra não é tão grande quanto o da praia."],
   ["Por que você fala de dois casacos quentes?",["Você pode comprar os casacos e ainda pagar menos.","Você esqueceu os casacos no hotel da praia.","Eles são um presente da agência da Nora."],"A serra é mais barata, então sobra dinheiro para os casacos."]],
  prac:[[null,null,"Use as duas vezes, com o adjetivo normal."],["“This bag isn't as heavy as that one.” Isso quer dizer…",["Aquela bolsa é mais pesada.","Esta bolsa é mais pesada.","Elas têm o mesmo peso."],"A segunda bolsa, that one, é mais pesada."],[null,null,"Eles são iguais, então use as tall as."],[null,null,"Entre as e as, use o adjetivo normal."],[null,null,"Use as duas vezes: as strong as."],[null,null,"Com than, use o comparativo: more expensive."],[null,null,"Não dá para contar milk, então use a little."]]};

 /* ---------- checks of the guide, lesson games, sentences ---------- */
 GR[id].qc=[["Rio is ___ than Curitiba.",["hotter","more hot","hottest"]],["This is ___ film of the year.",["the most boring","the boringest","more boring"]],["The bus was ___ late for the first class.",["too","too much","absolutely"]],["She sings really ___.",["well","good","goodly"]],["Drive ___! The road is wet.",["carefully","careful","care"]],["There are only ___ students in the class today.",["a few","a little","much"]],["Is this room big ___ for ten people?",["enough","too","very"]],["My bike isn't ___ your bike.",["as fast as","as faster as","as fast than"]]];
 LESSON_GAME[id][3]="race";LESSON_GAME[id][4]="darts";
 /* so / such is not taught in this module: these sentences stay in the module bank (Arcade) but leave the lesson games */
 [1,2,3].forEach(function(n){var S=LSNX[n]&&LSNX[n][id];if(S)["z","b"].forEach(function(k){S[k]=S[k].filter(function(x){return !/\b(such|so (tired|excited|quiet|hard))\b/.test(x)})})});
})();
/* the Portuguese page of the text uses the same words as the lesson */
["a2-4"].forEach(function(id){var T=typeof PTX_TEXT!=="undefined"&&PTX_TEXT[id]&&PTX_TEXT[id].l1,I=INPUT2[id],P=PTX_LS[id].l1.textQs;if(!T||!P)return;if(I.text.pt)T.p=[I.text.pt];T.qs.forEach(function(q,i){q.q=P[i][0]||q.q;q.o=P[i][1]||q.o;q.x=P[i][2]||q.x})});
