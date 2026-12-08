/* a2-5 Experiences: L1 life so far · L2 present perfect or past simple? · L3 (new) just, already, yet */
(function(){
 var ID="a2-5",I=INPUT2[ID],A="Present perfect: your life so far",C="Present perfect or past simple?",N="News: just, already, yet",m=mod(ID),U=USES[ID][0],
  Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  leg1=function(b){return '<div class="gsleg"><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  deck=function(t,d,p){d.ptx=p;GSL[ID][t]=d;if(!GSPTX[ID])GSPTX[ID]={};GSPTX[ID][t]=p};
 m.g="Present perfect · just, already, yet";
 CAN[ID]="talk about the experiences in your life";PTX_CAN[ID]="Eu consigo falar das experiências da minha vida.";

 /* ---------- the guide: 4 points, "have = possess" stays last ---------- */
 GRSET(ID,"Present perfect: your life so far and news",{t:A,
  use:"Use the present perfect for experiences in your life so far. You don't say when they happened. Ask with ever. Say never when it didn't happen at any time in your life.",
  pt:"Use o present perfect para experiências da sua vida até agora, sem dizer quando aconteceram. Pergunte com ever (alguma vez). Use never (nunca) quando não aconteceu nenhuma vez. Você já comeu…? vira Have you ever eaten…?",
  form:[["+","I've seen this band twice."],["−","She hasn't been to London."],["?","Have you ever eaten Indian food?"],["Never","He's never been to a quiz night."],["Before","I've been here before."]],
  ex:["Have you ever been to Chile? — Yes, I have. I've been there twice.","My parents have never travelled by plane."],
  bad:["I've never went to a quiz night.","I've never been to a quiz night."],
  warn:["Regular participles end in **-ed**, with the same three sounds as the past simple: **watched** /t/, **travelled** /d/, **visited** /ɪd/."]});
 USES[ID][0]=[U[0]];
 GX[ID][0].tips=["Put never before the participle: I've never eaten sushi.","Learn the third form of irregular verbs: go, went, gone. See, saw, seen.","In short answers, don't contract: Yes, I have."];
 HOOK[ID][0]="Your life so far, with no date? Have + participle.";
 KW[ID][0]="have,has,I've,seen,eaten,been,ever,never,before,past participle";
 GRADD(ID,1,{t:C,
  use:"Use the present perfect for your life so far, with no date. Use the past simple when you ask or say when it happened, and for the details of the story.",
  pt:"Use o present perfect para a sua vida até agora, sem data. Use o past simple para perguntar ou dizer quando aconteceu e para contar os detalhes. Em português, o verbo é igual: já trabalhei num café, trabalhei lá em 2022. Em inglês, ele muda.",
  form:[["No date","I've worked in a café."],["Finished time","I worked there last year."],["First question","Have you ever worked in a café?"],["Next question","When did you work there?"]],
  ex:["Have you ever been to Chile? — Yes, I went there in 2022.","I've met her, but I don't remember when."],
  bad:["I've worked there last year.","I worked there last year."],
  warn:["Look for a finished time: **yesterday**, **last year**, **in 2022** or **two days ago**. With these words, use the past simple."]},
  [[U[0],U[3]],{tips:["If you say when, use the past simple: I saw it last week.","A question with When needs did: When did you see it?"],tl:[["Já trabalhei num café.","I've worked in a café."],["Trabalhei lá em 2022.","I worked there in 2022."],["Quando você trabalhou lá?","When did you work there?"]]},
   "No date? Present perfect. A date? Past simple.","have,has,did,when,last year,ago,yesterday,worked",["Já trabalhei|I've worked","Trabalhei,em 2022|worked,in 2022","Quando,trabalhou|When did,work"],undefined]);
 GRADD(ID,2,{t:N,
  use:"Use the present perfect for recent news. Just means a short time ago. Already means before now. Yet means until now, and we use it in negatives and questions.",
  pt:"Use o present perfect para novidades. I've just eaten = acabei de comer. I've already eaten = já comi. I haven't eaten yet = ainda não comi. Have you eaten yet? = você já comeu?",
  form:[["just","The van has just arrived."],["already","I've already packed the cups."],["yet −","I haven't packed my bedroom yet."],["yet ?","Have you called him yet?"]],
  ex:["Don't cook for me. I've already eaten.","Has the film started yet? — Yes, it's just started."],
  bad:["I've packed already the cups.","I've already packed the cups."],
  warn:["**Just** and **already** go before the participle. **Yet** goes at the end."]},
  [[U[2]],{tips:["Just and already go before the participle: I've just finished.","Yet goes at the end: Have you finished yet?"],tl:[["Acabei de chegar.","I've just arrived."],["Já paguei a conta.","I've already paid the bill."],["Ainda não paguei.","I haven't paid yet."]]},
   "Just = a moment ago. Already = before now. Not yet = not until now.","just,already,yet,have,has,haven't,hasn't",["Acabei de|just","Já|already","Ainda não|haven't,yet"],undefined]);
 GSLX[ID]=[null,null,GSLX[ID][0]];
 if(USUK[ID])USUK[ID][0].pt=/^news/i;
 GXWHY[ID]=[GXWHY[ID][0],
  {x:["When have you worked there?","I've started in January"],pt:["Quando você [trabalhou] lá?","[Comecei] em janeiro."],en:["When [did] you [work] there?","I [started] in January."],tip:"Disse ou perguntou quando? Use o past simple."},
  {x:["I've packed already the cups","I haven't packed already"],pt:["[Já] empacotei as xícaras.","[Ainda não] empacotei."],en:["I've [already] packed the cups.","I haven't packed [yet]."],tip:"Already vem antes do particípio. Yet vem no fim."},GXWHY[ID][1]||null];
 GR[ID].qc=[
  ["“___ your parents ever seen a whale?” “No, never.”",["Have","Has","Did"],"Parents is plural, so use have + participle: Have they ever seen…?"],
  ["I ___ to Asia.",["have never been","did never go","am never been"],"Never goes between have and the participle: I have never been."],
  ["I ___ a great film on Sunday night.",["saw","have seen","have saw"],"Sunday night is a finished time, so use the past simple."],
  ["Take an umbrella. The rain hasn't stopped ___.",["yet","already","just"],"In negatives, use yet at the end."],
  ["Sorry, I ___ a pen.",["don't have","haven't","'m not have"],"Have is the main verb here, so the negative is don't have."]];

 /* ---------- slides ---------- */
 deck(A,{
  story:'Tom '+Y("has")+' never '+Y("seen")+' this band live, but you'+Y("'ve seen")+' them twice. Then he asks: “'+Y("Have")+' you ever '+Y("eaten")+' Indian food?” You '+Y("haven't")+', but you love spicy food!',
  leg:leg1("Yellow = present perfect: your life so far, no date"),
  tl:{aria:"Timeline: your life so far, with two concerts and no dates",real:[],spans:[{x1:40,x2:575,y:160,w:9}],ghost:[],
   boxes:[{x1:40,x2:300,to:170,l:["I<tspan class=\"gsy\">'ve seen</tspan> them","twice."]},{x1:325,x2:565,to:445,l:["I<tspan class=\"gsy\">'ve never eaten</tspan>","Indian food."]}],arrow:null,now:575},
  vrows:[{t:"life",k:"real",tx:"I"+Y("'ve seen")+" this band twice."},{t:"life",k:"real",tx:"I"+Y("'ve never eaten")+" Indian food."}],
  rule:"Use have or has + participle for experiences in your life so far. Don't say when.",
  uses:[
   {n:"Your life so far",v:{t:{L:"born",sp:[[16,230,"your life so far","y"]],d:[[95,"?","q"],[165,"?","q"]]}},u:"It happened at some time in your life. No date.",e:"I[’ve seen] this band twice."},
   {n:"Ever and never",v:{s:[["Have","v"],["you","n"],["ever","k"],["eaten…?","v"]]},u:"Ever is for questions. Both go before the participle.",e:"He[’s] **never** [been] to a quiz night."},
   {alt:1,n:"The participle",v:{two:[["regular","visit**ed**",1],["irregular","**seen**",1]]},u:"Regular verbs take -ed. Learn the irregular verbs.",e:"She[’s visited] ten countries."}],
  pt:"Você já comeu…? = Have you ever eaten…? · Eu nunca vi = I've never seen",
  bad:["Have you ever ate Indian food?",'Have you ever '+Y("eaten")+' Indian food?'],
  tip:'After '+Y("have")+', use the third form of the verb, not the past: eat, ate, '+Y("eaten")+'. See, saw, '+Y("seen")+'.',
  qs:[["“___ you ever been to a quiz night?” “No, never.”",["Have","Did","Were"]],["My sister has never ___ a snake.",["seen","saw","see"]],["What has Tom never done?",["Seen this band live.","Eaten Indian food.","Been to a party."]]]},
 {rule:"Use have ou has + particípio para experiências da sua vida até agora. Não diga quando.",
  n:["Sua vida até agora","Ever e never","O particípio"],
  u:["Aconteceu em algum momento da sua vida. Sem data.","Ever é para perguntas. Os dois vêm antes do particípio.","Verbos regulares levam -ed. Decore os irregulares."],
  two:[null,null,["regular","irregular"]],
  leg:leg1("Amarelo = present perfect: a sua vida até agora, sem data"),
  tip:'Em português, perguntamos “você já comeu…?”. Em inglês, depois de '+Y("have")+' vem a terceira forma do verbo: eat, ate, '+Y("eaten")+'. See, saw, '+Y("seen")+'.'});
 deck(C,{
  story:'Grace asks: “'+Y("Have")+' you ever '+Y("worked")+' in a hostel?” You '+Y("haven't")+', but you'+Y("'ve worked")+' in a café. You '+R("started")+' in January and you '+R("left")+' in July.',
  leg:leg("Pink = past simple: a finished time","Yellow = present perfect: your life so far, no date"),
  tl:{aria:"Timeline: your life so far, and a job that started in January and finished in July last year",
   real:[{x:230,t:"January",lab:"started",rest:"",sub:"last year"},{x:400,t:"July",lab:"left",rest:"",sub:"last year"}],spans:[{x1:40,x2:575,y:130,w:7}],ghost:[],
   boxes:[{x1:40,x2:330,to:120,l:["I<tspan class=\"gsy\">'ve worked</tspan>","in a café."]}],arrow:null,now:575},
  vrows:[{t:"life",k:"real",tx:"No date: I"+Y("'ve worked")+" in a café."},{t:"Jan.",k:"real",tx:"I "+R("started")+" in January."},{t:"July",k:"real",tx:"I "+R("left")+" in July."}],
  rule:"No date? Use the present perfect. A finished time? Use the past simple.",
  uses:[
   {n:"No date",v:{t:{L:"born",sp:[[16,230,"your life so far","y"]],d:[[120,"?","q"]]}},u:"You talk about your life so far.",e:"I**’ve been** to Chile."},
   {n:"Finished time",v:{t:{b:[[70,130,"in 2022"]],d:[[100,"","o"]]}},u:"You say when: last year, in 2022, two days ago.",e:"I [went] there in 2022."},
   {alt:1,n:"Ask, then ask more",v:{s:[["Have you ever…?","k"],["When did you…?","v"]],ar:1},u:"Start with ever. For the details, change to did.",e:"**Have** you ever **been** to Chile? When [did] you [go]?"}],
  pt:"Já trabalhei num café = I've worked in a café · Trabalhei lá em 2022 = I worked there in 2022",
  bad:["I've worked there last year.",'I '+R("worked")+' there last year.'],
  tip:'Look for the time. With last year, the time is finished, so use the past simple: I '+R("worked")+' there last year.',
  qs:[["I ___ to Chile in 2022.",["went","'ve been","have gone"]],["“I've lived in Japan.” “Wow! When ___ there?”",["did you live","have you lived","you lived"]],["Do you work in the café now?",["No, you left last year.","Yes, you started last year.","No, you work in a hostel."]]]},
 {rule:"Sem data? Use o present perfect. Tempo terminado? Use o past simple.",
  n:["Sem data","Tempo terminado","Pergunte e depois pergunte mais"],
  u:["Você fala da sua vida até agora.","Você diz quando: last year, in 2022, two days ago.","Comece com ever. Para os detalhes, mude para did."],
  leg:leg("Rosa = past simple: um tempo terminado","Amarelo = present perfect: a sua vida até agora, sem data"),
  tip:'Em português, o verbo é igual: “já trabalhei”, “trabalhei no ano passado”. Em inglês, com last year o tempo já terminou: I '+R("worked")+' there last year.'});
 deck(N,{
  story:'It\'s moving day. You'+Y("'ve already packed")+' the cups, but you '+Y("haven't packed")+' your bedroom '+Y("yet")+'. Ben '+R("left")+' an hour ago to get the van. Listen! He'+Y("'s just arrived")+'!',
  leg:leg("Pink = past simple: a finished time","Yellow = news: just, already, yet"),
  tl:{aria:"Timeline: Ben left an hour ago, the cups are already packed, and Ben has just arrived",
   real:[{x:130,t:"9:00",lab:"left",rest:"",sub:"an hour ago"}],spans:[],ghost:[],
   boxes:[{x1:150,x2:375,to:300,l:["I<tspan class=\"gsy\">'ve already</tspan>","<tspan class=\"gsy\">packed</tspan> the cups."]},{x1:395,x2:632,to:545,l:["Ben <tspan class=\"gsy\">has just</tspan>","<tspan class=\"gsy\">arrived</tspan>."]}],arrow:null,now:575},
  vrows:[{t:"9:00",k:"real",tx:"Ben "+R("left")+" an hour ago."},{t:"9:30",k:"real",tx:"I"+Y("'ve already packed")+" the cups."},{t:"9:59",k:"real",tx:"Ben "+Y("has just arrived")+"."}],
  rule:"For recent news, use have or has + participle with just, already or yet.",
  uses:[
   {n:"Just",v:{s:[["has","v"],["just","k"],["arrived","v"]]},u:"A short time ago. It goes before the participle.",e:"The van [has] **just** [arrived]."},
   {n:"Already",v:{s:[["I’ve","v"],["already","k"],["packed","v"]]},u:"Before now. It goes before the participle.",e:"I[’ve] **already** [packed] the cups."},
   {n:"Yet",v:{two:[["−","haven’t packed **yet**",1],["?","Have you packed **yet**?",1]]},u:"Until now, in negatives and questions. It goes at the end.",e:"I [haven’t packed] my bedroom **yet**."}],
  pt:"Acabei de chegar = I've just arrived · Já comi = I've already eaten · Ainda não comi = I haven't eaten yet",
  bad:["I've packed already the cups.",'I'+Y("'ve already packed")+' the cups.'],
  tip:'Keep '+Y("have")+', '+Y("already")+' and the participle together. Put the thing after them: I'+Y("'ve already packed")+' the cups.',
  qs:[["Can you wait? I haven't finished ___.",["yet","already","just"]],["“Coffee?” “No, thanks. I've ___ had two cups.”",["already","yet","ever"]],["What do you still need to pack?",["Your bedroom.","The cups.","The van."]]]},
 {rule:"Para novidades, use have ou has + particípio com just, already ou yet.",
  n:["Just = acabar de","Already = já","Yet = ainda não ou já?"],
  u:["Há pouco tempo. Vem antes do particípio.","Antes de agora. Vem antes do particípio.","Até agora, em negativas e perguntas. Vem no fim."],
  leg:leg("Rosa = past simple: um tempo terminado","Amarelo = novidades: just, already, yet"),
  tip:'Mantenha '+Y("have")+', '+Y("already")+' e o particípio juntos. A coisa vem depois: I'+Y("'ve already packed")+' the cups. O nosso “já” em perguntas costuma ser '+Y("yet")+': Have you eaten '+Y("yet")+'?'});

 /* ---------- Lesson 1: only the life so far ---------- */
 I.grN=1;
 I.conv=[
  ["them","Hi, I'm Tom. I love this music! **Have you ever seen** this band live?","Oi, sou o Tom. Adoro essa música! Você já viu essa banda ao vivo?"],
  ["me","Yes, **I have**! **I've seen** them twice in São Paulo.","Já! Vi duas vezes em São Paulo."],
  ["them","Lucky you! **I've never seen** them. **Have you ever eaten** Indian food?","Que sorte! Eu nunca vi. Você já comeu comida indiana?"],
  ["me","No, **I haven't**. But I love spicy food, so let's try it!","Não. Mas adoro comida apimentada, então vamos provar!"],
  ["them","Great! By the way, do you know where the bathroom is?","Ótimo! Aliás, você sabe onde fica o banheiro?"],
  ["me","Yes, it's upstairs, on the left. **I've been** to this house **before**.","Sei, fica lá em cima, à esquerda. Já estive nesta casa antes."],
  ["them","Thanks! So, do you live in London?","Valeu! E você mora em Londres?"],
  ["me","Yes, I moved here in March. My best English lessons are at parties!","Moro, me mudei para cá em março. As minhas melhores aulas de inglês são nas festas!"],
  ["them","Ha ha! **Have you ever visited** the museums here? They're free.","Haha! Você já visitou os museus daqui? São de graça."],
  ["me","Really? I didn't know that! No, **I've never visited** them.","Sério? Eu não sabia! Não, nunca visitei."],
  ["them","Then let's go one day! And **have you ever been** to a quiz night?","Então vamos um dia! E você já foi a uma noite de quiz?"],
  ["me","No, **never**. But I know everything about this band, so I'm ready!","Não, nunca. Mas eu sei tudo sobre essa banda, então já posso ir!"]];
 I.brk=[0,4,8];
 m.sit.en="You're at a party in London. You start talking to Tom, and you like the same music.";m.sit.pt="Você está numa festa em Londres. Começa a conversar com o Tom, e vocês gostam da mesma música.";
 I.convQs=[
  ["What is the conversation about?",["Meeting someone new at a party.","Two old friends talking about a concert.","Planning a trip to the museums in London."],"gist","You meet Tom at a party and talk about your experiences."],
  ["Why does Tom say “Lucky you!”?",["You've seen the band, and he hasn't.","You've met the band, and he hasn't.","You've got tickets, and he hasn't."],"inference","Tom loves this band, but he's never seen them live."],
  ["This is your first time in this house.",["False","True","The text doesn't say"],"tfng","“I've been to this house before” means this is not the first time."],
  ["What do you think about the quiz night?",["It's new for you, but you want to go.","You've been to one, and you liked it.","You want to go to a museum, not a quiz."],"inference","You've never been to one, but you say “I'm ready!”"]];
 I.ans=[-1,2,5,10];
 I.text.body="Hi everyone! I moved to London in March, and **I've learned** a lot! **I've taken** the Tube hundreds of times, **I've tried** fish and chips (not my favourite) and **I've made** friends from five different countries. But **I've never seen** snow, and **I've never been** to a football match here. My English **has improved**, but I still get nervous on the phone. Next month my parents are coming to visit. They **have never travelled** abroad before, so I'm a bit worried… and very excited!";
 I.text.pt="Oi, pessoal! Me mudei para Londres em março e aprendi muita coisa! Já peguei o metrô centenas de vezes, provei fish and chips (não é meu favorito) e fiz amigos de cinco países diferentes. Mas nunca vi neve e nunca fui a um jogo de futebol aqui. Meu inglês melhorou, mas ainda fico nervosa no telefone. Mês que vem meus pais vêm me visitar. Eles nunca viajaram para fora do país, então estou um pouco preocupada… e muito animada!";
 I.textQs=[
  ["What is the post mainly about?",["Her first months in a new city.","Why she wants to leave London.","Her parents' trip to London last year."],"gist","She writes about her experiences since she moved to London."],
  ["What does she think of fish and chips?",["She's tried it but isn't a fan.","It's her favourite British food.","She's never tried it."],"paraphrase","“Not my favourite” means she doesn't love it."],
  ["Why is she a bit worried about her parents' visit?",["They've never left their own country.","They don't speak any English.","They get nervous on the phone."],"inference","They have never travelled abroad before, so this is their first trip to another country."],
  ["She speaks English perfectly now.",["False","True","The text doesn't say"],"tfng","Her English has improved, but she still gets nervous on the phone."]];
 m.build=["Have you ever been to London?","I have never tried Indian food.","My brother has visited ten countries."];

 /* ---------- Lesson 2: the interview, one point ---------- */
 I.l2={who:"Manager",name:"Grace",
  sit:{t:"An interview for a summer job",en:"You want a summer job at a youth hostel. The manager, Grace, asks about your experience.",pt:"Você quer um trabalho de verão num hostel. A gerente, Grace, pergunta sobre a sua experiência."},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["“___ your sister ever lived abroad?” “No, never.”",["Has","Have","Did"],"recall","Your sister is she, so use has + participle: Has she ever lived…?"],
   ["My parents have never ___ on a plane.",["flown","flew","fly"],"recall","After have, use the participle: fly, flew, flown."],
   ["Which sentence is right?",["I've never slept on a boat.","I've slept never on a boat.","I never have sleep on a boat."],"recall","Never goes between have and the participle."],
   ["“Visited” ends in /ɪd/. Which word has the same ending?",["invited","watched","travelled"],"recall","After a t or d sound, -ed is /ɪd/: visited, invited."]],
  conv:[
   ["them","Thanks for coming. So, **have you ever worked** in a hostel?","Obrigada por vir. Então, você já trabalhou num hostel?"],
   ["me","No, **I haven't**. But **I've worked** in a café.","Não. Mas já trabalhei num café."],
   ["them","Good! When **did you work** there?","Que bom! Quando você trabalhou lá?"],
   ["me","Last year. I **started** in January and I **left** in July.","No ano passado. Comecei em janeiro e saí em julho."],
   ["them","OK. **Have you ever had** a problem with a customer?","Certo. Você já teve um problema com um cliente?"],
   ["me","Yes, **I have**. One morning, a man **shouted** at me because his coffee **was** cold.","Já. Uma manhã, um homem gritou comigo porque o café dele estava frio."],
   ["them","Oh dear! What **did you do**?","Nossa! O que você fez?"],
   ["me","I **smiled** and **made** him a hot one. The funny thing is, he **ordered** an iced coffee!","Sorri e fiz um quente para ele. O engraçado é que ele tinha pedido um café gelado!"],
   ["them","Ha ha! Well done. And **have you travelled** much?","Haha! Muito bem. E você já viajou bastante?"],
   ["me","A little. **I've been** to Chile. I **went** there with some friends in 2022.","Um pouco. Já fui ao Chile. Fui para lá com uns amigos em 2022."],
   ["them","Lovely! Our guests love travel stories. Can you start on Monday?","Que legal! Nossos hóspedes adoram histórias de viagem. Você pode começar na segunda?"],
   ["me","Yes, of course! And don't worry, my coffee is always hot!","Claro que sim! E não se preocupe, o meu café é sempre quente!"]],
  brk:[0,4,8],
  convQs:[
   ["Why are you talking to Grace?",["You want to work for her.","You want to book a room.","You want to buy a coffee."],"gist","It's an interview for a summer job at her hostel."],
   ["You work in the café now.",["False","True","The text doesn't say"],"tfng","You left in July last year. “I've worked in a café” is about your life so far."],
   ["What does the coffee story show about you?",["You're calm with difficult people.","You often forget people's orders.","You don't like serving coffee."],"inference","The man shouted, but you smiled and made him a new coffee."],
   ["“Can you start on Monday?” What does Grace mean?",["The job is yours.","The hostel opens on Monday.","You need a second interview."],"paraphrase","She wants you to start work on Monday, so you have the job."]],
  ans:[-1,3,7,10],
  nuT:C,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  prodStep:"Your turn: Prepare for an interview",prodTitle:["Prepare for an interview","Prepare-se para uma entrevista"],prodIntro:["Think of a job you'd like. Write 3 sentences about your experience.","Pense num trabalho que você gostaria de ter. Escreva 3 frases sobre a sua experiência."],prodDone:["Real task: prepare for an interview","Tarefa real: prepare-se para uma entrevista"],prodUnit:["sentences","frases"],
  prod:[
   ["Something you have done in your life, with no date","Algo que você já fez na vida, sem dizer quando","I've worked with children."],
   ["When you did it, with the past simple","Quando você fez isso, com o past simple","I worked in a school in 2022."],
   ["Something you have never done","Algo que você nunca fez","I've never worked at night."]],
  need:[
   ["\\b(have|has|i've|we've|\\w+'s)\\s+((also|often|really|always)\\s+)?(been|done|made|seen|had|gone|met|read|won|lost|bought|brought|taught|thought|caught|built|sent|spent|slept|kept|left|felt|held|told|sold|heard|said|paid|led|dealt|run|cut|put|hit|hurt|sung|swum|drunk|begun|come|become|found|got|stood|understood|learnt|worn|\\w+ed|\\w+en|\\w+wn)\\b","Use have + participle: I've worked with children.","Use have + particípio: I've worked with children."],
   ["\\b(in (19|20)\\d\\d|in (january|february|march|april|may|june|july|august|september|october|november|december)|last \\w+|\\w+ ago|yesterday|when (i|we|he|she|they) (was|were)|when i \\w+ed|on \\w+day|from (19|20)\\d\\d)\\b","Say when it happened: I worked in a school in 2022.","Diga quando aconteceu: I worked in a school in 2022."],
   ["\\b(have|has|i've|we've|\\w+'s)\\s+never\\s+\\w+","Use have + never + participle: I've never worked at night.","Use have + never + particípio: I've never worked at night."]],
  checks:[
   ["\\b(have|has|i've|we've|he's|she's)\\s+(never\\s+|ever\\s+)?(went|saw|did|ate|took|gave|wrote|spoke|drank|began|swam|came|ran|drove|flew|sang|wore)\\b","After have, use the participle: I've seen, I've never driven.","Depois de have, use o particípio: I've seen, I've never driven."],
   ["\\b(have|has|i've|we've)\\s+(never\\s+)?(been|done|made|had|met|taught|seen|\\w+ed)\\b[^.!?]*\\b(yesterday|last (week|month|year|summer|\\w+day)|ago|in (19|20)\\d\\d)\\b","With a finished time, use the past simple: I worked there in 2022.","Com tempo terminado, use o past simple: I worked there in 2022."],
   ["\\b(i|we|they|you)\\s+never\\s+(been|done|seen|eaten|gone|driven|written|taken|spoken|flown)\\b","Don't forget have: I've never been there.","Não esqueça o have: I've never been there."],
   ["\\bdidn't\\s+(worked|went|had|did|was|were|made|saw|took|taught|studied|started|liked)\\b","After didn't, use the base verb: I didn't work there.","Depois de didn't, use o verbo na forma base: I didn't work there."],
   ["\\b(have|has|i've|we've)\\s+(never\\s+)?(work|study|teach|cook|travel|help|play|live|visit|use|start|drive|write|make|do|go|see)\\b","After have, use the participle: I've worked, I've never driven.","Depois de have, use o particípio: I've worked, I've never driven."]],
  prac:[
   ["She ___ to Paris in 2019.",["went","has gone","has went"],"grammar","In 2019 is a finished time, so use the past simple: went."],
   ["“I've met a famous actor!” “Really? When ___ him?”",["did you meet","have you met","you met"],"grammar","A question with When about the past needs did: When did you meet him?"],
   ["My grandma is 90, and she ___ a plane in her life.",["has never taken","didn't take","never takes"],"grammar","In her life means until now, so use the present perfect."],
   ["“Have you ever eaten oysters?” “Yes, I ___ some on holiday last year.”",["ate","'ve eaten","have ate"],"grammar","Last year is a finished time, so the answer uses the past simple: ate."],
   ["We ___ our flat two years ago.",["bought","have bought","have buy"],"grammar","Two years ago is a finished time, so use the past simple: bought."],
   ["Which sentence is right?",["I finished the course in June.","I've finished the course in June.","I have finish the course in June."],"grammar","In June says when it happened, so use the past simple."],
   ["___ you ever been to Salvador?",["Have","Did","Are"],"grammar","For life experiences, ask with have + participle: Have you ever been…?"]],
  cans:[["I can talk about my experience in an interview: I've worked in a café.","Eu sei falar da minha experiência numa entrevista: I've worked in a café."],["I can ask for more details: When did you work there?","Eu sei pedir mais detalhes: When did you work there?"],["I can say when things happened: I started in January.","Eu sei dizer quando as coisas aconteceram: I started in January."]]};

 /* ---------- Portuguese layer ---------- */
 var P=PTX_LS[ID];
 P.l1={sit:{t:"Conversa numa festa"},
  convQs:[
   ["Sobre o que é a conversa?",["Conhecer alguém novo numa festa.","Dois velhos amigos falando de um show.","Planejar uma visita aos museus de Londres."],"Vocês se conhecem na festa e falam das suas experiências."],
   ["Por que o Tom diz “Lucky you!” (Que sorte!)?",["Você já viu a banda, e ele não.","Você já conheceu a banda, e ele não.","Você tem ingressos, e ele não."],"O Tom adora essa banda, mas nunca viu um show dela."],
   ["Esta é a sua primeira vez nesta casa.",["Falso","Verdadeiro","O texto não diz"],"“I've been to this house before” quer dizer que esta não é a primeira vez."],
   ["O que você acha da noite de quiz?",["É novidade para você, mas você quer ir.","Você já foi a uma e gostou.","Você quer ir a um museu, não a um quiz."],"Você nunca foi a uma, mas diz “I'm ready!”."]],
  textQs:P.l1.textQs};
 P.l1.textQs[1][1]=["Ela já provou, mas não é fã.","É a comida britânica favorita dela.","Ela nunca provou."];
 P.l1.textQs[2][1]=["Eles nunca saíram do próprio país.","Eles não falam nada de inglês.","Eles ficam nervosos no telefone."];
 var T=PTX_TEXT[ID]&&PTX_TEXT[ID].l1;if(T){T.p=[I.text.pt];T.qs.forEach(function(q,i){q.o=P.l1.textQs[i][1]})}
 P.l2={sit:{t:"Uma entrevista para um emprego de verão"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Present perfect ou past simple?",prodStep:"Sua vez: prepare-se para uma entrevista",
  warm:[[null,null,"Your sister é she, então use has + particípio: Has she ever lived…?"],[null,null,"Depois de have, use o particípio: fly, flew, flown."],["Qual frase está certa?",null,"Never fica entre have e o particípio."],["“Visited” termina em /ɪd/. Qual palavra tem o mesmo final?",null,"Depois do som de t ou d, o -ed tem som de /ɪd/: visited, invited."]],
  convQs:[
   ["Por que você está conversando com a Grace?",["Você quer trabalhar para ela.","Você quer reservar um quarto.","Você quer comprar um café."],"É uma entrevista para um emprego de verão no hostel dela."],
   ["Você trabalha no café agora.",["Falso","Verdadeiro","O texto não diz"],"Você saiu em julho do ano passado. “I've worked in a café” fala da sua vida até agora."],
   ["O que a história do café mostra sobre você?",["Você tem calma com pessoas difíceis.","Você costuma esquecer os pedidos.","Você não gosta de servir café."],"O homem gritou, mas você sorriu e fez outro café para ele."],
   ["“Can you start on Monday?” O que a Grace quer dizer?",["O emprego é seu.","O hostel abre na segunda.","Você precisa de uma segunda entrevista."],"Ela quer que você comece na segunda, então o emprego é seu."]],
  prac:[[null,null,"In 2019 é um tempo terminado, então use o past simple: went."],[null,null,"Pergunta com When sobre o passado pede did: When did you meet him?"],[null,null,"In her life quer dizer até agora, então use o present perfect."],[null,null,"Last year é um tempo terminado, então a resposta usa o past simple: ate."],[null,null,"Two years ago é um tempo terminado, então use o past simple: bought."],["Qual frase está certa?",null,"In June diz quando aconteceu, então use o past simple."],[null,null,"Para experiências de vida, pergunte com have + particípio: Have you ever been…?"]]};
 P.l3={sit:{t:"Dia de mudança"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Novidades: just, already, yet",prodStep:"Sua vez: conte as novidades",
  nuX:[{t:"Expressões úteis: been ou gone?",use:"Been quer dizer que a pessoa foi e já voltou. Gone quer dizer que a pessoa foi e ainda está lá.",form:["Foi e voltou","Ainda está lá","A sua vida até agora"]}],
  warm:[[null,null,"Last Saturday é um tempo terminado, então use o past simple: got."],[null,null,"When pergunta por um tempo terminado. Use did: When did it happen?"],[null,null,"In my life quer dizer até agora, então use o present perfect."],[null,null,"Three years ago é um tempo terminado, então use o past simple: moved."]],
  convQs:[
   ["O que você e o Tom estão fazendo?",["Se preparando para uma mudança.","Limpando o apartamento depois de uma festa.","Comprando coisas para uma cozinha nova."],"Vocês estão colocando as coisas em caixas e esperando a van."],
   ["Ainda há trabalho para fazer no seu quarto.",["Verdadeiro","Falso","O texto não diz"],"Você ainda não empacotou o quarto, então falta fazer isso."],
   ["Onde está o Ben quando você fala com ele?",["Num lugar com comida.","Na garagem.","Na van, perto do seu apartamento."],"He's been to the garage quer dizer que ele já saiu de lá. He's gone for breakfast quer dizer que ele está lá agora."],
   ["Por que você fica feliz por achar uma caneta?",["Você pode escrever nas caixas.","Você pode abrir as caixas.","Você pode escrever para o Ben."],"As caixas são todas iguais. Com os nomes, dá para saber o que tem dentro."]],
  prac:[[null,null,"Just quer dizer há pouco tempo: acabamos de almoçar."],[null,null,"Na negativa, use yet no fim. Quer dizer até agora: ainda não comecei."],[null,null,"Already quer dizer antes de agora: já comprei. Vem antes do particípio."],[null,null,"A resposta é it hasn't, então a pergunta começa com Has."],["Qual frase está certa?",null,"Yet vem no fim da pergunta."],[null,null,"A Marta ainda está no supermercado, então use gone."],[null,null,"Ten minutes ago é um tempo terminado, então use o past simple."]]};
 LESSON_GAME[ID][2]="race";

 /* ---------- game sentences that had a problem ---------- */
 /* correct in American English, so they can't be "the wrong sentence" */
 var OUT=["Did you ever eat sushi?","Did you ever work in a hostel?","Did you ever try it?","I didn't finish yet.","I never have been to Europe.","I never have eaten sushi."],ok=function(x){return OUT.indexOf(x.split("|")[0])<0};
 [1,2,3].forEach(function(n){var L=LSNX[n]&&LSNX[n][ID];if(L)L.z=L.z.filter(ok)});ZAPX[ID]=ZAPX[ID].filter(ok);
 /* "already" and "never" also fitted the gap; the place in the list must stay (catch-up test) */
 LSN1[ID].q=LSN1[ID].q.map(function(x){return x.indexOf("Have you ___ been to a music festival?")===0?"Have you ___ been to a music festival?|ever|before|twice":x});
 /* good module sentences that also belong to Lesson 1 */
 ["I have saw that film.|I have seen that film.","Have you ever went to London?|Have you ever been to London?","Have you ate breakfast?|Have you eaten breakfast?","We have buy the tickets.|We have bought the tickets.","He has write three books.|He has written three books."].forEach(function(x){if(ZAPX[ID].indexOf(x)>=0&&LSN1[ID].z.indexOf(x)<0)LSN1[ID].z.push(x)});
})();
if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
/* the Portuguese page of the text uses the same words as the lesson */
["a2-5"].forEach(function(id){var T=typeof PTX_TEXT!=="undefined"&&PTX_TEXT[id]&&PTX_TEXT[id].l1,I=INPUT2[id],P=PTX_LS[id].l1.textQs;if(!T||!P)return;if(I.text.pt)T.p=[I.text.pt];T.qs.forEach(function(q,i){q.q=P[i][0]||q.q;q.o=P[i][1]||q.o;q.x=P[i][2]||q.x})});
