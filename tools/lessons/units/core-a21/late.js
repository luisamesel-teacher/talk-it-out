/* a2-1: um ponto por lição. L1 past simple (com os sons do -ed) · L2 past continuous · L3 -ed / -ing · L4 adjetivo + preposição · L5 uma negativa só */
(function(){
 var id="a2-1",I=INPUT2[id],G=GSL[id],P=GSPTX[id],m=mod(id),PL=PTX_LS[id],
  S="Past simple",SD="-ed sounds: /t/, /d/ or /ɪd/",C="Past continuous",F="Feelings: -ed or -ing?",A="Adjective + preposition: afraid of, good at, interested in",N="One negative only",
  y=function(s){return s.replace(/\[([^\]]+)\]/g,'<b class="gsy">$1</b>').replace(/\{([^}]+)\}/g,'<b class="gsr">$1</b>')},
  up=function(t,o){Object.assign(G[t],o)},pt=function(t,o){if(P&&P[t])Object.assign(P[t],o);if(G[t].ptx&&G[t].ptx!==(P&&P[t]))Object.assign(G[t].ptx,o)},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};

 /* Guia de gramática na ordem das lições (GXWHY e CU andam junto: 0-help) */
 GRMOVE(id,SD,1);GRMOVE(id,N,GR[id].pts.length-1);
 if(typeof GXWHY!=="undefined"&&GXWHY[id]){var w=GXWHY[id][GRIX(id,C)];if(w){w.en=["When I was a child, I [swam] every day."];w.tip="Hábito no passado = past simple, não -ing."}}
 I.grN=2;
 GR[id].qc=[["I ___ my keys yesterday.",["lost","lose","losed"]],["Which verb ends with an extra syllable /ɪd/?",["needed","stopped","cleaned"]],["They ___ sleeping when I arrived.",["were","was","did"]],["I'm really good ___ maths.",["at","in","on"]],["She was afraid ___ the big dog.",["of","from","with"]]];

 /* ---------- Lesson 1: past simple ---------- */
 I.conv=[
  ["them","Morning, Ana! How **was** your weekend?","Bom dia, Ana! Como foi o seu fim de semana?"],
  ["me","It **was** great, thanks! I **went** to the beach with my sister.","Foi ótimo, obrigada! Fui à praia com a minha irmã."],
  ["them","Lucky you! **Was** it hot?","Que sorte! Estava calor?"],
  ["me","Yes, very. But something funny **happened**. A dog **took** my sandwich!","Sim, muito. Mas aconteceu uma coisa engraçada. Um cachorro pegou o meu sanduíche!"],
  ["them","No way! **Were** you angry?","Não acredito! Você ficou brava?"],
  ["me","No, I **was** surprised! And my sister **laughed** for ten minutes.","Não, fiquei surpresa! E a minha irmã riu por dez minutos."],
  ["them","Ha! Are you afraid of dogs?","Ha! Você tem medo de cachorro?"],
  ["me","Not at all. I'm good with animals. And the dog **looked** so happy with my lunch!","Nem um pouco. Eu me dou bem com animais. E o cachorro parecia tão feliz com o meu almoço!"],
  ["them","What **did** you **do** after that?","O que vocês fizeram depois disso?"],
  ["me","We **didn't buy** another sandwich. We **walked** to a café and **had** ice cream.","Não compramos outro sanduíche. Andamos até um café e tomamos sorvete."],
  ["them","Good idea. My weekend **was** boring. I **cleaned** the flat all Saturday.","Boa ideia. O meu fim de semana foi chato. Limpei o apartamento o sábado todo."],
  ["me","Oh no! **Were** you tired on Sunday?","Ah, não! Você estava cansada no domingo?"],
  ["them","Very. I **stayed** at home and **watched** an old film. I love old films!","Muito. Fiquei em casa e vi um filme antigo. Adoro filmes antigos!"],
  ["me","Me too! Next time, tell me. I **wanted** to watch one this weekend!","Eu também! Da próxima vez, me avisa. Eu queria ver um neste fim de semana!"]];
 I.brk=[0,2,6,10];
 I.convQs=[
  ["What are you and Mia mainly talking about?",["How your weekends were.","Your plans for a day at the beach.","A funny film Mia watched on Sunday."],"gist","You both tell the story of last weekend."],
  ["How did you feel when the dog took your sandwich?",["I thought it was funny.","I was angry about my lunch.","I wanted to go home."],"feeling","You weren't angry. You call it something funny."],
  ["“I'm good with animals.” What do you mean?",["Animals usually like me.","I take good photos of animals.","I have a lot of animals at home."],"paraphrase","Good with animals means you know how to be with them."],
  ["Why do you say “Next time, tell me”?",["I want to watch a film with Mia.","I want to take Mia to the beach.","I want to help Mia clean her flat."],"inference","You both love old films, so you want to watch one with Mia."]];
 I.ans=[-1,5,7,12];
 I.text.body="What a day! In the morning I **walked** to the bakery, but on the way it **started** to rain. I **didn't have** an umbrella, so I **waited** under a tree. A man **was** there too. He **was** very friendly. We **talked** for half an hour and he **told** me about his job. He's a pilot! I love planes, so I **asked** him a lot of questions. When the rain **stopped**, I **didn't want** to leave! I **got** home late, but I **was** very happy.";
 I.text.pt="Que dia! De manhã eu fui a pé para a padaria, mas no caminho começou a chover. Eu não tinha guarda-chuva, então esperei embaixo de uma árvore. Um homem também estava lá. Ele era muito simpático. Conversamos por meia hora e ele me contou sobre o trabalho dele. Ele é piloto! Eu adoro aviões, então fiz muitas perguntas para ele. Quando a chuva parou, eu não queria ir embora! Cheguei em casa tarde, mas estava muito feliz.";
 I.textQs=[
  ["What is the diary mainly about?",["A chat that made a wet morning better.","Waiting for a late flight with a pilot.","Getting wet on the way to a new job."],"gist","The rain was bad, but the talk with the pilot made the day good."],
  ["Why did the writer stop under a tree?",["She had nothing to keep her dry.","She wanted to talk to the pilot.","She arrived before the bakery opened."],"paraphrase","She didn't have an umbrella."],
  ["The writer bought bread that morning.",["The text doesn't say","True","False"],"tfng","She wanted to go to the bakery, but the text doesn't say what she bought."],
  ["Why did she get home late?",["She enjoyed talking to the man.","She went to the airport with the pilot.","The bakery was very busy that morning."],"inference","They talked for half an hour, and she didn't want to leave."]];
 PL.l1={sit:{t:"Segunda de manhã no trabalho"},
  convQs:[
   ["Sobre o que você e a Mia estão falando, principalmente?",["Como foram os fins de semana de vocês.","Os planos para um dia na praia.","Um filme engraçado que a Mia viu no domingo."],"Vocês duas contam como foi o último fim de semana."],
   ["Como você se sentiu quando o cachorro pegou o seu sanduíche?",["Achei engraçado.","Fiquei brava por causa do almoço.","Quis ir para casa."],"Você não ficou brava. Você diz que foi uma coisa engraçada."],
   ["“I'm good with animals.” O que você quer dizer?",["Os animais normalmente gostam de mim.","Eu tiro boas fotos de animais.","Tenho muitos animais em casa."],"Good with animals quer dizer que você sabe lidar com animais."],
   ["Por que você diz “Next time, tell me”?",["Quero ver um filme com a Mia.","Quero levar a Mia à praia.","Quero ajudar a Mia a limpar o apartamento."],"Vocês duas adoram filmes antigos, então você quer ver um com a Mia."]],
  textQs:[
   ["Sobre o que é o diário, principalmente?",["Uma conversa que melhorou uma manhã de chuva.","Esperar um voo atrasado com um piloto.","Se molhar no caminho para um trabalho novo."],"A chuva foi ruim, mas a conversa com o piloto deixou o dia bom."],
   ["Por que a autora parou embaixo de uma árvore?",["Ela não tinha nada para se proteger da chuva.","Ela queria conversar com o piloto.","Ela chegou antes de a padaria abrir."],"Ela não tinha guarda-chuva."],
   ["A autora comprou pão naquela manhã.",["O texto não diz","Verdadeiro","Falso"],"Ela queria ir à padaria, mas o texto não diz o que ela comprou."],
   ["Por que ela chegou em casa tarde?",["Ela gostou de conversar com o homem.","Ela foi ao aeroporto com o piloto.","A padaria estava muito cheia naquela manhã."],"Eles conversaram por meia hora, e ela não queria ir embora."]]};
 if(typeof PTX_TEXT!=="undefined"&&PTX_TEXT[id]&&PTX_TEXT[id].l1){PTX_TEXT[id].l1.p=[I.text.pt];PTX_TEXT[id].l1.qs=PL.l1.textQs.map(function(q){return {q:q[0],o:q[1],x:q[2]}})}
 m.build=["I met my best friend at school.","What did you do last weekend?","She didn't call me yesterday.","We moved here two years ago.","Did you have a good weekend?","He didn't close the window.","Why did they sell the house?"];
 /* "tired from waiting" também existe */
 m.quiz.forEach(function(q){if(/^I'm tired ___ waiting/.test(q[0]))q[1]=["of","about","with"]});
 [LSN1,LSN2,LSN3].forEach(function(L){if(L[id])L[id].q=L[id].q.map(function(x){return x==="We're tired ___ waiting.|of|to|from"?"We're tired ___ waiting.|of|to|with":x})});

 /* as 4 primeiras expressões aparecem na Lição 1: a reação simples entra no lugar da gíria, que continua na lista */
 (function(){var E=EXP[id],a=E.findIndex(function(x){return /^i\|spill the tea/.test(x)}),b=E.findIndex(function(x){return /^c\|That's awful!/.test(x)});if(a===3&&b>3){var x=E[a];E[a]=E[b];E[b]=x}})();

 /* ---------- Lesson 2: past continuous ---------- */
 up(C,{story:y('On Friday night, Ana [was having] a shower when the lights {went} out. Mrs Lane [was going] up in the lift with a pizza. Nick [was cooking], and he [was drying] his hair too!'),
  tl:{aria:"Timeline: Ana's shower in progress, interrupted when the lights went out at 20:00",real:[{x:360,t:"20:00",lab:"went",rest:" out",sub:"short action"}],spans:[{x1:150,x2:520,y:130,w:9}],ghost:[],boxes:[{x1:8,x2:300,to:200,l:['Ana <tspan class="gsy">was having</tspan>',"a shower…"]},{x1:330,x2:632,to:470,l:["…when the lights",'<tspan class="gsr">went</tspan> out!']}],arrow:null,now:575},
  vrows:[{t:"19:50",k:"real",tx:y("Ana [was having] a shower…")},{t:"20:00",k:"real",tx:y("…when the lights {went} out!")}],
  uses:[{n:"In progress at a moment",v:{t:{sp:[[50,200,"was cooking","y",72]],d:[[125,"8 p.m.","o"]]}},u:"What was happening at that time?",e:"At eight o'clock, Nick [was cooking] dinner."},
   {n:"Interrupted",v:{t:{sp:[[50,180,"was going up","y",72]],d:[[130,"stopped!","o"]]}},u:"A short action (past simple) stops the long one.",e:"Mrs Lane [was going] up when the lift [stopped]."},
   {n:"At the same time",v:{t:{sp:[[40,180,"drying","y",30,43],[60,190,"making tea","o",74,57]]}},u:"Two long actions together: while.",e:"Nick [was drying] his hair while he [was making] tea."}],
  pt:"was having = estava tomando · when = quando · while = enquanto",
  bad:["I was have a shower at eight.",y("I [was having] a shower at eight.")],
  tip:y("Use [was / were + -ing] for the long action and the past simple for the short action: Ana [was having] a shower when the lights went out."),
  qs:[["We ___ a film when the lights went out.",["were watching","was watching","were watch"]],["I was driving home when I ___ a horse on the road.",["saw","seed","see"]],["What was Mrs Lane doing when the lift stopped?",["She was going up.","She was making tea.","She was having a shower."]]]});
 pt(C,{tip:y("Use [was / were + -ing] para a ação longa e o past simple para a ação curta: Ana [was having] a shower when the lights went out.")});
 PL.l2={sit:{t:"A noite em que acabou a luz"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: responda no grupo dos vizinhos",
  warm:[[null,null,"Last weekend já terminou, então use o past simple: visited."],[null,null,"Depois de didn't, o verbo volta para a forma base: didn't go."],[null,null,"Aqui have é o verbo principal, então a pergunta no passado precisa de did."],["Qual verbo tem uma sílaba a mais no final?",null,"Start termina em t, então o -ed vira uma sílaba nova: start-id."]],
  convQs:[
   ["Sobre o que você e o Nick conversam?",["Uma noite sem energia.","Um jantar para os vizinhos.","Um elevador que está sempre quebrado."],"A luz acabou, e vocês falam daquela noite."],
   ["Por que o seu colega de apartamento não ajudou você?",["Ele não me ouviu.","Ele não estava em casa.","Ele estava no elevador."],"Ele estava ouvindo música com fones, então não ouviu você."],
   ["A Sra. Lane jantou no elevador.",["Verdadeiro","Falso","O texto não diz"],"Verdadeiro. Ela estava no elevador quando ele parou, e comeu a pizza ali mesmo."],
   ["“So it was you!” O que você quer dizer?",["O problema começou no apartamento do Nick.","Eu ouvi o Nick na escada ontem à noite.","O Nick estava no elevador com a Sra. Lane."],"O Nick estava usando quatro aparelhos ao mesmo tempo, e a luz acabou."]],
  prac:[[null,null,"Com they, use were + -ing: were playing."],[null,null,"Na pergunta, were vem antes de you: What were you doing?"],[null,null,"A ação longa pede was + -ing: was washing."],[null,null,"A ação curta fica no past simple: woke up."],[null,null,"Antes de -ing, use wasn't ou weren't. Com he, use wasn't."],[null,null,"Go é irregular. No past simple, é went."],[null,null,"Dia da semana pede on. Por isso, on a Friday night."]]};

 /* ---------- Lesson 3: -ed or -ing ---------- */
 /* Leo é o marido da Ana e Sam é o colega de apartamento (A1): o amigo da Lição 3 é Finn e o colega de trabalho da Lição 4 é Joel */
 I.l3.name="Finn";I.l3.sit=Object.assign({},I.l3.sit,{en:"Your friend Finn calls you. Last night you went to a concert and something went wrong.",pt:"Seu amigo Finn liga para você. Ontem à noite você foi a um show e algo deu errado."});
 I.l4.name="Joel";I.l4.sit=Object.assign({},I.l4.sit,{en:"It is Monday. Your colleague Joel asks about your trip to the mountains. Later, you write a short post about it.",pt:"É segunda-feira. Seu colega Joel pergunta sobre a sua viagem para a serra. Depois, você escreve um post curto sobre ela."});
 [LSN1,LSN2,LSN3].forEach(function(L){if(L[id])L[id].q=L[id].q.map(function(x){return x.replace(/^Leo asks: “How was/,"Finn asks: “How was").replace(/^Sam asks: “Are you afraid/,"Joel asks: “Are you afraid")})});
 Object.assign(I.l3,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["___ they sleeping at midnight?",["Were","Did","Was"],"recall","With they and -ing, use were: Were they sleeping?"],
   ["It ___ when we left the office, so we took a taxi.",["was raining","were raining","raining"],"recall","The rain was in progress, so use was + -ing: was raining."],
   ["My brother hurt his knee while he ___ basketball.",["was playing","were playing","was play"],"recall","After while, use the long action: he was playing."],
   ["The teacher was speaking when my phone ___.",["rang","rings","ringed"],"recall","The short action is in the past simple: rang."]],
  conv:[
   ["them","Hey! How was the concert last night?","Oi! Como foi o show ontem à noite?"],
   ["me","Well… it was a bit **disappointing**, to be honest.","Bom… foi um pouco decepcionante, para ser sincera."],
   ["them","Really? Why? You were so **excited** about it!","Sério? Por quê? Você estava tão animada!"],
   ["me","We were waiting outside when it started to rain. Really hard!","A gente estava esperando lá fora quando começou a chover. Muito forte!"],
   ["them","Oh no! Did you have an umbrella?","Ah, não! Você tinha guarda-chuva?"],
   ["me","No, I didn't. I was completely wet when we got in.","Não. Eu estava completamente molhada quando a gente entrou."],
   ["them","That's so **annoying**. And the band? Were they good?","Que chato. E a banda? Eles foram bons?"],
   ["me","They were **amazing**, but the sound was terrible. We couldn't hear the singer.","Eles foram incríveis, mas o som estava péssimo. A gente não conseguia ouvir o cantor."],
   ["them","What a shame! Were you **bored**?","Que pena! Você ficou entediada?"],
   ["me","No, not **bored**, just **disappointed**. But at the end, they played my favourite song!","Entediada, não, só decepcionada. Mas no final eles tocaram a minha música favorita!"],
   ["them","So it wasn't all bad!","Então não foi tudo ruim!"],
   ["me","No! I sang every word. I was so happy that I forgot the rain.","Não! Eu cantei cada palavra. Fiquei tão feliz que esqueci a chuva."]],
  brk:[0,4,8],
  convQs:[
   ["What is the call mainly about?",["A night out with some problems.","A concert that Finn didn't enjoy.","A plan to see a band next week."],"gist","You tell Finn about a concert where some things went wrong."],
   ["How did you feel before the concert?",["I couldn't wait for it.","I was worried about the rain.","I didn't really want to go."],"feeling","Finn says you were so excited about it."],
   ["Why was it hard to hear the singer?",["The speakers didn't work well.","The singer had a cold that night.","The rain outside was very loud."],"inference","The sound was terrible, so the problem was the speakers."],
   ["The concert ended with a song you love.",["True","False","The text doesn't say"],"tfng","True. At the end, they played your favourite song."]],
  ans:[-1,2,7,9],
  nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{"Feelings: -ed or -ing?":["It was a bit disappointing, to be honest.","You were so excited about it!","That's so annoying."]},
  prodStep:"Your turn: Tell a friend how you felt",prodTitle:["Tell a friend how you felt","Conte para um amigo como você se sentiu"],prodIntro:["Write 3 sentences about your life. Say what happened and how you felt.","Escreva 3 frases sobre a sua vida. Diga o que aconteceu e como você se sentiu."],prodDone:["Real task: tell a friend how you felt","Tarefa real: conte para um amigo como você se sentiu"],prodUnit:["sentences","frases"],
  prac:[
   ["The film was so long. I was really ___.",["bored","boring","bore"],"grammar","Say how you feel with -ed: bored."],
   ["That was an ___ trip! I loved it.",["exciting","excited","excite"],"grammar","The trip causes the feeling, so use -ing: exciting."],
   ["Are you ___ in old photos? I have hundreds!",["interested","interesting","interest"],"grammar","This is a person's feeling, so use -ed: interested."],
   ["The bus is late again. It's so ___!",["annoying","annoyed","annoy"],"grammar","The situation causes the feeling, so use -ing: annoying."],
   ["My mum was ___ when forty people shouted “Happy birthday!”",["surprised","surprising","surprise"],"grammar","Mum had the feeling, so use -ed: surprised."],
   ["We ___ the bus, so we took a taxi.",["missed","were missing","miss"],"grammar","A short finished action is in the past simple: missed."],
   ["She ___ her best song when the rain started.",["was singing","were singing","was sing"],"grammar","The long action needs was + -ing: was singing."]],
  cans:[["I can say how I felt: I was disappointed.","Eu sei dizer como me senti: I was disappointed."],["I can say what caused the feeling: The film was boring.","Eu sei dizer o que causou o sentimento: The film was boring."],["I can tell a friend about a bad night out: It was raining when we arrived.","Eu sei contar para um amigo sobre um passeio que deu errado: It was raining when we arrived."]]});
 PL.l3={sit:{t:"Uma ligação: o que aconteceu ontem à noite?"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Sentimentos: -ed ou -ing?",prodStep:"Sua vez: conte para um amigo como você se sentiu",
  warm:[[null,null,"Com they e -ing, use were: Were they sleeping?"],[null,null,"A chuva estava em andamento, então use was + -ing: was raining."],[null,null,"Depois de while vem a ação longa: he was playing."],[null,null,"A ação curta fica no past simple: rang."]],
  convQs:[
   ["Sobre o que é a ligação, principalmente?",["Uma noite fora com alguns problemas.","Um show de que o Finn não gostou.","Um plano de ver uma banda na semana que vem."],"Você conta para o Finn sobre um show em que algumas coisas deram errado."],
   ["Como você se sentia antes do show?",["Eu mal podia esperar.","Eu estava preocupada com a chuva.","Eu não queria muito ir."],"O Finn diz que você estava muito animada com o show."],
   ["Por que era difícil ouvir o cantor?",["As caixas de som não funcionavam bem.","O cantor estava resfriado naquela noite.","A chuva lá fora fazia muito barulho."],"O som estava péssimo, então o problema eram as caixas de som."],
   ["O show terminou com uma música que você adora.",["Verdadeiro","Falso","O texto não diz"],"Verdadeiro. No final, eles tocaram a sua música favorita."]],
  prac:[[null,null,"Como a pessoa se sente leva -ed: bored."],[null,null,"A viagem causa o sentimento, então use -ing: exciting."],[null,null,"É o sentimento de uma pessoa, então use -ed: interested."],[null,null,"A situação causa o sentimento, então use -ing: annoying."],[null,null,"Quem sentiu foi a mãe, então use -ed: surprised."],[null,null,"Ação curta e terminada fica no past simple: missed."],[null,null,"A ação longa pede was + -ing: was singing."]]};
 up(F,{story:y('Ana {was} [excited] about the concert, but it {was} a bit [disappointing]. The band {was} [amazing], but the sound {was} terrible. Ana {wasn\'t} [bored]. She {was} just [disappointed].'),
  vis:'<div role="img" aria-label="-ed adjectives say how a person feels; -ing adjectives describe the thing that causes the feeling" class="gsvis"><span style="color:var(--muted)">🙁 the person feels</span><b class="gsy">-ed</b><span>Ana was <b class="gsy">disappointed</b>.</span><span style="color:var(--muted)">🎤 the thing causes it</span><b class="gsy">-ing</b><span>The sound was <b class="gsy">disappointing</b>.</span></div>',
  tip:y("Use [-ed] for how you feel and [-ing] for the thing that causes it: Ana was disappoint[ed] because the sound was disappoint[ing]."),
  qs:[["After the long walk, the children were very ___.",["tired","tiring","tire"]],["I love this book about the sea. It's so ___!",["interesting","interested","interest"]],["Finn says “I'm bored.” What does he mean?",["He has nothing fun to do.","People think he isn't fun.","He wants to go to bed."]]]});
 G[F].uses[0].e="I [was] **surprised** when I heard my name.";
 pt(F,{tip:y("Use [-ed] para o que você sente e [-ing] para a coisa que causa: Ana was disappoint[ed] because the sound was disappoint[ing].")});

 /* ---------- Lesson 4: adjective + preposition ---------- */
 Object.assign(I.l4,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
  warm:[
   ["This traffic is so ___! We're late.",["annoying","annoyed","annoy"],"recall","The traffic causes the feeling, so use -ing: annoying."],
   ["Dad was ___ with his new phone. The camera was bad.",["disappointed","disappointing","disappoint"],"recall","This is Dad's feeling, so use -ed: disappointed."],
   ["The museum was really ___. We stayed for three hours.",["interesting","interested","interest"],"recall","The museum causes the feeling, so use -ing: interesting."],
   ["After ten hours at work, I was very ___.",["tired","tiring","tire"],"recall","Say how you feel with -ed: tired."]],
  conv:[
   ["them","Morning! How was your trip to the mountains?","Bom dia! Como foi a sua viagem para a serra?"],
   ["me","Fantastic! But I was a bit **afraid of** the cable car at first.","Fantástica! Mas no começo eu fiquei com um pouco de medo do bondinho."],
   ["them","Ha! I'm **afraid of** heights too. Did you go up?","Ha! Eu também tenho medo de altura. Você subiu?"],
   ["me","Yes, I did. The view was amazing. I'm so glad I tried it.","Subi. A vista era incrível. Estou tão feliz que tentei."],
   ["them","Nice. Did you do anything else?","Que legal. Você fez mais alguma coisa?"],
   ["me","We visited a chocolate factory. My nephew is really **interested in** machines.","A gente visitou uma fábrica de chocolate. O meu sobrinho se interessa muito por máquinas."],
   ["them","Chocolate! You're lucky. Was it expensive?","Chocolate! Que sorte. Foi caro?"],
   ["me","No, it wasn't. And they gave us free samples!","Não. E eles deram amostras grátis!"],
   ["them","I'm **jealous of** you now. Did you take photos?","Agora estou com inveja de você. Você tirou fotos?"],
   ["me","Lots! I want to post them, but I'm not very **good at** writing captions.","Muitas! Quero postar, mas não sou muito boa em escrever legendas."],
   ["them","Easy! “I was **afraid of** the mountain, but not the chocolate.”","Fácil! “Eu estava com medo da montanha, mas não do chocolate.”"],
   ["me","Ha! You're really **good at** this. Thanks, Joel!","Ha! Você é muito bom nisso. Obrigada, Joel!"]],
  brk:[0,4,8],
  convQs:[
   ["What do you tell Joel about?",["A family trip with a scary moment.","A work trip to a chocolate factory.","A trip you want to take with him."],"gist","You went to the mountains with your family, and the cable car was scary at first."],
   ["How do you feel about the cable car now?",["I'm happy that I went up.","I'm still a bit afraid of it.","I'm sorry it cost so much."],"feeling","You say “I'm so glad I tried it”. Glad means happy."],
   ["Why was the factory a good place for your nephew?",["He likes to see how things work.","He wanted chocolate for his friends.","He needed photos for his school."],"inference","He is interested in machines, and a factory has a lot of them."],
   ["“I'm not very good at writing captions.” What do you need?",["Some words for my photos.","A better camera for my trips.","More time to choose my photos."],"inference","A caption is a short text under a photo. Joel gives you one."]],
  ans:[-1,3,7,9],
  nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{"Adjective + preposition: afraid of, good at, interested in":["I was a bit afraid of the cable car at first.","My nephew is really interested in machines.","I'm not very good at writing captions."]},
  prodStep:"Your turn: Write a post about a trip",prodDone:["Real task: write a post about a trip","Tarefa real: escreva um post sobre uma viagem"],
  prac:[
   ["My daughter is really good ___ maths.",["at","in","on"],"grammar","Good takes at: good at maths."],
   ["Are you interested ___ history?",["in","on","about"],"grammar","Interested takes in: interested in history."],
   ["I'm afraid ___ spiders.",["of","with","from"],"grammar","Afraid takes of: afraid of spiders."],
   ["She was proud ___ her son.",["of","for","with"],"grammar","Proud takes of: proud of her son."],
   ["We were tired ___ waiting, so we left.",["of","with","about"],"grammar","When you don't want to wait any more, you're tired of waiting."],
   ["My uncle is good at ___ old bikes.",["repairing","repair","to repair"],"grammar","After a preposition, the verb takes -ing: good at repairing."],
   ["The walk up the hill was ___, but the view was great.",["tiring","tired","tire"],"grammar","The walk causes the feeling, so use -ing: tiring."]],
  cans:[["I can say what people like and fear: My nephew is interested in machines.","Eu sei dizer do que as pessoas gostam e têm medo: My nephew is interested in machines."],["I can say what I do well: I'm good at cooking.","Eu sei dizer o que faço bem: I'm good at cooking."],["I can write a short post about a trip: I was excited about the snow.","Eu sei escrever um post curto sobre uma viagem: I was excited about the snow."]]});
 I.l4.prod[0][0]="Where did you go, and who did you go with?";
 PL.l4={sit:{t:"Segunda no trabalho: a sua viagem de fim de semana"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: um post sobre uma viagem",nuT:"Adjetivo + preposição: afraid of, good at, interested in",
  warm:[[null,null,"O trânsito causa o sentimento, então use -ing: annoying."],[null,null,"É o sentimento do pai, então use -ed: disappointed."],[null,null,"O museu causa o sentimento, então use -ing: interesting."],[null,null,"Como a pessoa se sente leva -ed: tired."]],
  convQs:[
   ["Sobre o que você fala com o Joel?",["Uma viagem em família com um momento de medo.","Uma viagem de trabalho a uma fábrica de chocolate.","Uma viagem que você quer fazer com ele."],"Você foi para a serra com a família, e no começo teve medo do bondinho."],
   ["Como você se sente agora sobre o bondinho?",["Estou feliz por ter subido.","Ainda tenho um pouco de medo dele.","Lamento que tenha custado tanto."],"Você diz “I'm so glad I tried it”. Glad quer dizer feliz."],
   ["Por que a fábrica foi um bom lugar para o seu sobrinho?",["Ele gosta de ver como as coisas funcionam.","Ele queria chocolate para os amigos.","Ele precisava de fotos para a escola."],"Ele se interessa por máquinas, e uma fábrica tem muitas."],
   ["“I'm not very good at writing captions.” Do que você precisa?",["De umas palavras para as minhas fotos.","De uma câmera melhor para as minhas viagens.","De mais tempo para escolher as minhas fotos."],"Caption é o texto curto embaixo da foto. O Joel dá uma ideia para você."]],
  prac:[[null,null,"Em português é “bom em”, mas em inglês good pede at: good at maths."],[null,null,"Interested pede in: interested in history."],[null,null,"“Medo de” é afraid of."],[null,null,"“Orgulhoso de” é proud of."],[null,null,"Quem não quer mais esperar está tired of waiting."],[null,null,"Depois de preposição, o verbo leva -ing: good at repairing."],[null,null,"A subida causa o sentimento, então use -ing: tiring."]]};
 up(A,{story:y('Ana {was} a bit [afraid of] the cable car, but she {went} up. Her nephew {is} [interested in] machines, so they {visited} a factory. Joel {is} [good at] writing captions!'),
  vis:'<div role="img" aria-label="Adjective plus fixed preposition: afraid of, good at, interested in" class="gsvis"><span style="color:var(--muted)">😨</span><b class="gsy">afraid of</b><span>heights · the dark</span><span style="color:var(--muted)">👍</span><b class="gsy">good at</b><span>drawing · maths</span><span style="color:var(--muted)">🏭</span><b class="gsy">interested in</b><span>machines · music</span></div>',
  tip:y("Learn each adjective with its preposition: Ana's nephew is interested [in] machines, and Joel is afraid [of] heights."),
  qs:[["My little brother is afraid ___ big dogs.",["of","from","with"]],["I'm very interested ___ old cars.",["in","on","about"]],["What is Joel good at?",["Writing captions.","Making chocolate.","Going up mountains."]]]});
 G[A].uses[2].u="Compare: the English preposition is often different.";
 pt(A,{tip:y("Aprenda cada adjetivo junto com a preposição: Ana's nephew is interested [in] machines, and Joel is afraid [of] heights.")});

 /* ---------- Lesson 5: one negative only ---------- */
 Object.assign(I.l5,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 4","Aquecimento: você relembrou a Lesson 4"],
  warm:[
   ["Are your kids interested ___ music?",["in","on","for"],"recall","Interested takes in: interested in music."],
   ["My grandmother was afraid ___ flying.",["of","from","with"],"recall","Afraid takes of: afraid of flying."],
   ["Our neighbour is great at ___ broken chairs.",["fixing","fix","to fix"],"recall","After at, the verb takes -ing: great at fixing."],
   ["The students were excited ___ the school trip.",["about","of","in"],"recall","Excited takes about: excited about the trip."]],
  conv:[
   ["them","You won't believe what happened last night!","Você não vai acreditar no que aconteceu ontem à noite!"],
   ["me","What? Tell me!","O quê? Me conta!"],
   ["them","I was reading in bed when I heard a strange noise in the hall.","Eu estava lendo na cama quando ouvi um barulho estranho no corredor."],
   ["me","Were you scared?","Você ficou com medo?"],
   ["them","A little! I opened the door, but there **was nobody** in the hall.","Um pouco! Eu abri a porta, mas não tinha ninguém no corredor."],
   ["me","Maybe it was the wind?","Será que foi o vento?"],
   ["them","No, **nothing was** open. And then the lights started to go on and off!","Não, não tinha nada aberto. E aí as luzes começaram a acender e apagar!"],
   ["me","That's really frightening! What did you do?","Que assustador! O que você fez?"],
   ["them","I **didn't touch anything**. I called the porter, and he was laughing when he arrived.","Não toquei em nada. Liguei para o porteiro, e ele estava rindo quando chegou."],
   ["me","Why? What was so funny?","Por quê? Qual era a graça?"],
   ["them","It was his cat! It was playing with the light switch.","Era o gato dele! Ele estava brincando com o interruptor."],
   ["me","Ha! So **nobody was** in danger.","Ha! Então ninguém estava em perigo."],
   ["them","No. But please **don't tell anybody**. I was hiding from a cat!","Não. Mas, por favor, não conta para ninguém. Eu estava me escondendo de um gato!"],
   ["me","Don't worry, Rosa. I **didn't hear anything**!","Fica tranquila, Rosa. Eu não ouvi nada!"]],
  brk:[0,4,7,11],
  convQs:[
   ["What is Rosa's story about?",["A scary night with a funny end.","A noisy neighbour with a big cat.","A storm that broke the lights."],"gist","The noise and the lights were scary, but it was only the porter's cat."],
   ["“Nothing was open.” What does Rosa mean?",["It wasn't the wind.","She couldn't go out.","The shops were closed."],"inference","The doors and windows were closed, so the wind couldn't come in."],
   ["Why did the lights go on and off?",["An animal was touching the switch.","The porter was working on the lights.","Rosa was pressing the wrong switch."],"paraphrase","The cat was playing with the light switch."],
   ["“I didn't hear anything!” What do you mean?",["Your secret is safe with me.","I was asleep when it happened.","Your cat was very quiet."],"inference","It's a joke. You heard the story, but you promise to tell nobody."]],
  ans:[-1,6,10,12],
  nuT:"One negative only",nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{"One negative only":["There was nobody in the hall.","I didn't touch anything.","Nobody was in danger."]},
  prodStep:"Your turn: Tell a short story",
  prodIntro:["A strange, funny or scary moment. Use one negative in the middle of your story.","Um momento estranho, engraçado ou assustador. Use uma negativa no meio da sua história."],
  prodDone:["Real task: tell a short story","Tarefa real: conte uma história curta"],
  prod:[
   ["Start the story. What were you doing?","Comece a história. O que você estava fazendo?","I was walking home last Friday."],
   ["Say what you didn't see, hear or do, with nobody, anybody, nothing or anything","Diga o que você não viu, não ouviu ou não fez, com nobody, anybody, nothing ou anything","I heard my name, but there was nobody behind me."],
   ["Say how you felt and how it ended","Diga como você se sentiu e como terminou","I was surprised, but it was only a parrot in a window!"]],
  prac:[
   ["There was ___ in the fridge, so we ordered a pizza.",["nothing","anything","not anything"],"grammar","The verb is positive, so use nothing."],
   ["I looked in every room, but I couldn't find my keys ___.",["anywhere","nowhere","somewhere"],"grammar","Couldn't is already negative, so use anywhere."],
   ["___ was at home, so I left the box with a neighbour.",["Nobody","Anybody","Not anybody"],"grammar","To start a negative sentence, use nobody with a positive verb."],
   ["She's new here, so she ___ anybody.",["doesn't know","knows","knows not"],"grammar","Anybody needs a negative verb here: doesn't know anybody."],
   ["Which sentence is right?",["I didn't tell anyone.","I didn't tell nobody.","I not told anyone."],"grammar","English uses one negative only: didn't + anyone."],
   ["We ___ dinner when the phone rang.",["were having","was having","were have"],"grammar","The long action needs were + -ing: were having."],
   ["She ___ to the party last night.",["didn't go","didn't went","not went"],"grammar","After didn't, use the base form: didn't go."],
   ["The lesson was really ___.",["interesting","interested","interest"],"grammar","The lesson causes the feeling, so use -ing: interesting."],
   ["He was afraid ___ the dark when he was a child.",["of","from","with"],"grammar","Afraid takes of: afraid of the dark."]],
  cans:[["I can use only one negative in a sentence: I didn't see anybody.","Eu sei usar só uma negativa na frase: I didn't see anybody."],["I can say that a place was empty: There was nobody in the hall.","Eu sei dizer que um lugar estava vazio: There was nobody in the hall."],["I can tell a short story: I was reading when I heard a noise.","Eu sei contar uma história curta: I was reading when I heard a noise."]]});
 var ing="\\b(was|were|wasn't|weren't)\\s+(\\w+\\s+){0,2}\\w+ing\\b";
 I.l5.need=[[ing,"was / were + -ing: I was walking home last Friday.","was / were + -ing: I was walking home last Friday."],
  ["\\b(nobody|nothing|nowhere|no one|anybody|anything|anywhere|anyone)\\b","one negative: There was nobody behind me. I didn't see anybody.","uma negativa: There was nobody behind me. I didn't see anybody."],
  I.l5.need[2]];
 I.l5.checks=[
  ["\\b(didn't|did not|wasn't|weren't|couldn't|don't|doesn't|isn't|can't)\\b[^.!?,]*\\b(nothing|nobody|nowhere|no one)\\b","One negative only: I didn't see anything. I saw nothing.","Só uma negativa: I didn't see anything. I saw nothing."],
  ["\\b(nobody|nothing|no one) (didn't|did not|wasn't|weren't|doesn't|don't|couldn't)\\b","Nobody is already negative: Nobody came. Nothing happened.","Nobody já é negativo: Nobody came. Nothing happened."],
  ["\\bi were\\b|\\b(we|they|you) was\\b","Say I was, we were, they were.","Diga I was, we were, they were."],
  ["\\b(nobody|nothing|no one) were\\b","Use was: Nobody was there.","Use was: Nobody was there."],
  ["\\b(had|have) (nobody|nothing|no one) (in|at|on|behind|outside|inside|there)\\b","To say that a place was empty, use there was: There was nobody there.","Para dizer que não tinha ninguém, use there was: There was nobody there."]].concat(I.l5.checks.filter(function(c){return !/nothing/.test(c[0])}));
 PL.l5={sit:{t:"Uma noite estranha no prédio"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: uma história curta",pracLabel:"Miniteste",
  warm:[[null,null,"Interested pede in: interested in music."],[null,null,"“Medo de” é afraid of."],[null,null,"Depois de at, o verbo leva -ing: great at fixing."],[null,null,"Excited pede about: excited about the trip."]],
  convQs:[
   ["Sobre o que é a história da Rosa?",["Uma noite assustadora com um final engraçado.","Um vizinho barulhento com um gato grande.","Uma tempestade que estragou as luzes."],"O barulho e as luzes davam medo, mas era só o gato do porteiro."],
   ["“Nothing was open.” O que a Rosa quer dizer?",["Não foi o vento.","Ela não conseguia sair.","As lojas estavam fechadas."],"As portas e as janelas estavam fechadas, então o vento não podia entrar."],
   ["Por que as luzes acendiam e apagavam?",["Um animal estava mexendo no interruptor.","O porteiro estava consertando as luzes.","A Rosa estava apertando o interruptor errado."],"O gato estava brincando com o interruptor."],
   ["“I didn't hear anything!” O que você quer dizer?",["O seu segredo está seguro comigo.","Eu estava dormindo quando aconteceu.","O seu gato fez muito silêncio."],"É uma brincadeira. Você ouviu a história, mas promete não contar para ninguém."]],
  prac:[[null,null,"O verbo está na afirmativa, então use nothing."],[null,null,"Couldn't já é negativo, então use anywhere."],[null,null,"Para começar uma frase negativa, use nobody com o verbo na afirmativa."],[null,null,"Aqui anybody precisa de um verbo na negativa: doesn't know anybody."],["Qual frase está certa?",null,"O inglês usa só uma negativa: didn't + anyone."],[null,null,"A ação longa pede were + -ing: were having."],[null,null,"Depois de didn't, use a forma base: didn't go."],[null,null,"A aula causa o sentimento, então use -ing: interesting."],[null,null,"“Medo de” é afraid of."]]};
 up(N,{story:y('Rosa {heard} a noise and {opened} the door, but there {was} [nobody] in the hall. She [didn\'t touch anything]. The porter {found} his cat, so [nobody] {was} in danger.'),
  vis:'<div role="img" aria-label="One negative only: didn\'t plus anybody, anything, anywhere, or a positive verb plus nobody, nothing, nowhere" class="gsvis"><span style="color:var(--muted)">👤</span><b class="gsy">anybody · nobody</b><span>there was <b class="gsy">nobody</b></span><span style="color:var(--muted)">📦</span><b class="gsy">anything · nothing</b><span>didn\'t touch <b class="gsy">anything</b></span><span style="color:var(--muted)">📍</span><b class="gsy">anywhere · nowhere</b><span>didn\'t go <b class="gsy">anywhere</b></span></div>',
  qs:[["We didn't go ___ on Sunday. We stayed at home.",["anywhere","nowhere","not anywhere"]],["There was ___ at the reception, so we waited.",["nobody","anybody","not nobody"]],["What did Rosa see when she opened the door?",["An empty hall.","A laughing porter.","A cat on the stairs."]]],
  tip:y("Use only one negative, so with didn't use [any-], and with a positive verb use [no-]: Rosa didn't see [anybody]. She saw [nobody].")});
 pt(N,{tip:y("Use só uma negativa: com didn't use [any-], e com verbo afirmativo use [no-]: Rosa didn't see [anybody]. She saw [nobody].")});

 I.l5.sit=Object.assign({},I.l5.sit,{pt:"A sua vizinha Rosa conta sobre uma noite estranha no prédio. Depois você faz um miniteste com tudo deste módulo."});
 /* o dicionário da interface traduzia a opção "of" (de) e entregava a resposta */
 if(typeof ptxDict2==="function"){var d1=ptxDict,d2=ptxDict2;ptxDict=function(){var D=d1();delete D.of;return D};ptxDict2=function(){var D=d2();delete D.of;return D}}

 LESSON_GAME[id][1]="race";LESSON_GAME[id][3]="hoops";LESSON_GAME[id][4]="zap";
 ["","#2","#3","#4","#5"].forEach(function(k){delete LSCUTS[id+k]});
})();
