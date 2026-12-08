/* B1 interest modules, first part (08/12): Flatmates, At work, Meetings, Our planet. One point per lesson */
var XB1={y:function(s){return '<b class="gsy">'+s+'</b>'},r:function(s){return '<b class="gsr">'+s+'</b>'},
 leg:function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
 /* permission: Could I…? Do you mind if…? Is it OK if…? */
 perm:"\\b(could|can|may)\\s+(i|we|my\\s+\\w+)\\b|\\bmind\\s+if\\s+(i|we|my)\\b|\\b(is|would)\\s+it\\s+(be\\s+)?(ok|okay|o\\.k\\.|all right|alright|fine)\\s+if\\b|\\bmay\\s+i\\b",
 /* par = [uses,gx,hook,kw,hlt] of each point, in the order of GR */
 par:function(id,P){[USES,GX,HOOK,KW,HLT].forEach(function(o,k){o[id]=P.map(function(p){return p[k]})})},
 /* removes old game sentences: the text before the first | */
 out:function(id,L){var f=function(a){if(a)for(var i=a.length-1;i>=0;i--){var x=a[i],t=typeof x==="string"?x.split("|")[0]:x[0];if(L.indexOf(t)>=0)a.splice(i,1)}},m=mod(id);
  Object.keys(LSNX).forEach(function(n){var S=LSNX[n][id];if(S)["q","z","b"].forEach(function(k){f(S[k])})});if(LSN1[id])["q","z","b"].forEach(function(k){f(LSN1[id][k])});Object.keys(BK[id]).forEach(function(k){f(BK[id][k])});f(ZAPX[id]);f(m.raceX);f(m.quiz);f(m.speed)},
 /* changes the wrong options of an old sentence (q = text, r = right answer) */
 opt:function(id,q,r,w){var f=function(a){(a||[]).forEach(function(x,i){if(typeof x==="string"){var p=x.split("|");if(p[0]===q&&p[1]===r)a[i]=[q,r].concat(w).join("|")}else if(x[0]===q&&Array.isArray(x[1])&&x[1][0]===r)x[1]=[r].concat(w)})},m=mod(id);
  Object.keys(LSNX).forEach(function(n){var S=LSNX[n][id];if(S)f(S.q)});if(LSN1[id])f(LSN1[id].q);Object.keys(BK[id]).forEach(function(k){f(BK[id][k])});f(m.quiz)}};
["flatmates","work","meetings","planet"].forEach(function(i){[typeof LSCUTS!=="undefined"&&LSCUTS,typeof LSBRK!=="undefined"&&LSBRK,typeof LSANC!=="undefined"&&LSANC].forEach(function(o){if(o){delete o[i];delete o[i+"#2"]}})});

/* ---------- Flatmates & neighbours: 1 house rules · 2 polite requests and complaints ---------- */
(function(){
 var id="flatmates",m=mod(id),I=INPUT2[id],A="House rules: have to, don't have to, mustn't",Q="Polite requests and complaints: Could you…? Would you mind…?",y=XB1.y,r=XB1.r,leg=XB1.leg;
 m.g="House rules: have to, don't have to, mustn't · Polite requests and complaints: Could you…? Would you mind…?";
 I.name="Josh";Object.assign(m.sit,{pic:"🏠📋🐈",en:"You've moved into a shared flat in London. Your flatmate Josh wants to go through the house rules with you.",pt:"Você se mudou para um apartamento compartilhado em Londres. Seu colega de casa, Josh, quer explicar as regras da casa para você.",
  turns:[["Hey! Have you got a minute? I'd like to talk about the house rules.",["Sure. What do we have to do?","Sure. What we have to do?","Sure. What do we must do?"],"In a question, use do: What do we have to do?"],
   ["We take turns to cook, and everybody has to wash up.",["OK. Do I have to cook every week?","OK. Have I to cook every week?","OK. Must I to cook every week?"],"The question with have to starts with do: Do I have to…?"],
   ["Yes, but you don't have to make anything special.",["Good! Does your sister have to cook too?","Good! Does your sister has to cook too?","Good! Has your sister to cook too?"],"After does, use have: Does your sister have to cook?"],
   ["No, she's only visiting. And there's one rule about the front door.",["I know. We mustn't leave it open.","I know. We don't have to leave it open.","I know. We mustn't to leave it open."],"Mustn't means it isn't allowed. The next verb has no to."]]});
 I.grN=1;
 I.conv=[
  ["them","Hey! Have you got a minute? I'd like to go through the house rules with you.","Oi! Você tem um minutinho? Queria explicar as regras da casa para você."],
  ["me","Sure. What **do** we **have to do**?","Claro. O que a gente tem que fazer?"],
  ["them","Not much, really. We take turns to clean the kitchen. There's a rota on the fridge.","Não muita coisa. A gente se reveza para limpar a cozinha. Tem uma escala na geladeira."],
  ["me","OK. **Do** I **have to clean** the bathroom too?","Tá. Eu tenho que limpar o banheiro também?"],
  ["them","No, you **don't have to**. A cleaner comes every Friday.","Não, não precisa. Uma faxineira vem toda sexta."],
  ["me","Nice! What about the bins?","Legal! E o lixo?"],
  ["them","We **have to take** them out on Monday night. The truck comes at six in the morning!","A gente tem que levar para fora na segunda à noite. O caminhão passa às seis da manhã!"],
  ["me","Got it. And what about visitors?","Entendi. E as visitas?"],
  ["them","You **don't have to ask** me. But we **mustn't make** any noise after eleven. The walls are really thin.","Você não precisa me pedir. Mas a gente não pode fazer barulho depois das onze. As paredes são muito finas."],
  ["me","That's fine. I start work at seven, so I go to bed early.","Tudo bem. Eu começo a trabalhar às sete, então durmo cedo."],
  ["them","Perfect. One last rule, and it's the most important one. You **mustn't feed** Marmalade.","Perfeito. Uma última regra, e é a mais importante. Você não pode dar comida para o Marmalade."],
  ["me","Who's Marmalade?","Quem é Marmalade?"],
  ["them","Mrs Patel's cat, from upstairs. He has a big breakfast every morning, but he always looks hungry.","O gato da Mrs Patel, do andar de cima. Ele toma um café da manhã enorme todo dia, mas sempre faz cara de fome."],
  ["me","A big orange cat? Oh no! I've just given him my tuna!","Um gato laranja, grande? Ah, não! Acabei de dar o meu atum para ele!"]];
 I.brk=[0,5,10];I.ans=[-1,4,8,12];
 I.convQs=[
  ["What are you and Josh doing?",["Talking about how to share the flat.","Making a list of jobs for the cleaner.","Planning a party with the neighbours."],"gist","Josh explains the rules of the flat, and you ask about each one."],
  ["Why isn't the bathroom on the rota?",["Another person takes care of it.","Josh cleans it every morning.","Each flatmate has a bathroom."],"inference","A cleaner comes every Friday, so you don't have to clean it."],
  ["Which of these is against the rules?",["Playing the guitar at midnight.","Inviting a friend without asking.","Going to bed before eleven."],"inference","They mustn't make any noise after eleven. You don't have to ask about visitors."],
  ["Why do they have a rule about the cat?",["He already gets enough food at home.","He makes too much noise at night.","He's ill, and he can't eat any fish."],"inference","He has a big breakfast upstairs. He only looks hungry."]];
 I.text.body="Hello, neighbours! We're having a small dinner on Friday at 7 pm, and we'd love to meet you. There will be Brazilian food and lots of desserts. You **don't have to bring** anything, just come and say hi! You **don't have to dress up** either. We only have one rule: everybody **has to try** the brigadeiros! We're also sorry about the noise last weekend. We've talked about it, and now we have a quiet time. We **mustn't play** music after 11 pm, and we **have to use** headphones. Is there another problem? Please knock on our door. Your new neighbours in 3B";
 I.text.pt="Olá, vizinhos! Vamos fazer um jantarzinho na sexta, às 19h, e adoraríamos conhecer vocês. Vai ter comida brasileira e muitas sobremesas. Vocês não precisam trazer nada, é só vir dar um oi! Também não precisam se arrumar. Só temos uma regra: todo mundo tem que provar os brigadeiros! Também pedimos desculpas pelo barulho do último fim de semana. Conversamos sobre isso e agora temos um horário de silêncio. Não podemos tocar música depois das 23h e temos que usar fones de ouvido. Há algum outro problema? É só bater na nossa porta. Seus novos vizinhos do 3B";
 I.text.genre="Note for the neighbours";
 I.textQs=[
  ["What is the main purpose of the note?",["To start a good relationship with the neighbours.","To sell Brazilian food to people in the building.","To complain about the noise from another flat."],"gist","It invites the neighbours to dinner and says sorry about the noise."],
  ["The neighbours should bring a dessert.",["False","True","The text doesn't say"],"tfng","They don't have to bring anything."],
  ["Why do the writers say sorry?",["They were too loud a few days ago.","They forgot to invite someone.","They can't cook for everybody."],"inference","They are sorry about the noise last weekend."],
  ["“Quiet time” means…",["the hours when you keep the noise down","the hours when you clean the building","the hours when you have dinner alone"],"vocab","After 11 pm, they can't play music, and they use headphones."]];
 I.l2={who:"Neighbour",name:"Mrs Patel",
  sit:{t:"Water from upstairs",en:"Mrs Patel, your upstairs neighbour, knocks on your door. There's a problem with her washing machine, and you have a small complaint too.",pt:"A Mrs Patel, sua vizinha de cima, bate à sua porta. Há um problema com a máquina de lavar dela, e você também tem uma pequena reclamação.",pic:"💧🧺🐈"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["You ___ touch the oven. It's really hot!",["mustn't","don't have to","haven't to"],"recall","It's dangerous, so it isn't allowed: mustn't."],
   ["You ___ bring a towel. We have lots of them.",["don't have to","mustn't","haven't to"],"recall","It isn't necessary, so use don't have to."],
   ["___ your sister have to work at weekends?",["Does","Has","Is"],"recall","With your sister, the question starts with does: Does she have to work?"],
   ["My flatmate ___ walk his dog before breakfast.",["has to","have to","must to"],"recall","With he, she and it, use has to."]],
  conv:[
   ["them","Hello, dear. I'm sorry to bother you. **Could I come** in for a minute?","Olá! Desculpe incomodar. Eu poderia entrar um minutinho?"],
   ["me","Of course, Mrs Patel. Is everything OK?","Claro, Mrs Patel. Está tudo bem?"],
   ["them","There's water all over my kitchen floor. **Could** you **check** your ceiling?","Tem água no chão da minha cozinha inteira. Você poderia olhar o seu teto?"],
   ["me","Oh! There's a big wet patch above the fridge!","Nossa! Tem uma mancha grande de água em cima da geladeira!"],
   ["them","Oh dear. It's my old washing machine. I've called a plumber, and he's coming tomorrow at nine.","Ai, meu Deus. É a minha máquina de lavar velha. Já liguei para um encanador, e ele vem amanhã às nove."],
   ["me","OK. **Would** you **mind not using** it until then?","Tá. A senhora se importaria de não usar a máquina até lá?"],
   ["them","Not at all. And **would** you **mind telling** the landlord? I can never find his number.","De jeito nenhum. E você se importaria de avisar o proprietário? Eu nunca acho o número dele."],
   ["me","No problem. We have to send him a photo. **Could** you **hold** this lamp for me?","Sem problema. A gente tem que mandar uma foto para ele. A senhora poderia segurar esta luminária para mim?"],
   ["them","There you are. Now, is there anything else? You can be honest with me.","Pronto. E tem mais alguma coisa? Pode ser sincero(a) comigo."],
   ["me","Well… **would** you **mind keeping** Marmalade inside at night? He sleeps on my face!","Bom… a senhora se importaria de deixar o Marmalade dentro de casa à noite? Ele dorme na minha cara!"],
   ["them","On your face? Naughty boy! But he only does that with his favourite people.","Na sua cara? Que danado! Mas ele só faz isso com as pessoas favoritas dele."],
   ["me","That's very sweet, but I have to get up at six!","Que fofo, mas eu tenho que acordar às seis!"],
   ["them","I'll close my window tonight. And I've brought you a tuna sandwich to say sorry!","Vou fechar a minha janela hoje à noite. E eu trouxe um sanduíche de atum para pedir desculpas!"],
   ["me","Thank you! But **could** you **hide** it, please? Marmalade's just come in!","Obrigado(a)! Mas a senhora poderia esconder, por favor? O Marmalade acabou de entrar!"]],
  brk:[0,4,8,12],ans:[-1,3,7,10],
  convQs:[
   ["What do you and Mrs Patel do?",["Deal with two problems between neighbours.","Repair a washing machine before nine o'clock.","Complain to the landlord about a noisy cat."],"gist","You talk about the water first, and then about her cat."],
   ["Why does Mrs Patel want you to look up?",["Water from her flat could be in yours.","Your flat has a light like hers.","She can hear a noise on the roof."],"inference","There's water on her floor, and your kitchen is below hers."],
   ["What is the lamp for?",["To take a clear picture of the damage.","To find the landlord's phone number.","To help the plumber with his work."],"inference","You have to send the landlord a photo of the ceiling."],
   ["How does Mrs Patel explain what Marmalade does?",["He's showing that he likes you.","He's looking for your breakfast.","He's afraid of the dark upstairs."],"paraphrase","He only sleeps on the faces of his favourite people."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: at a neighbour's door",use:"Use these sentences when you knock on a neighbour's door.",pt:"Use estas frases quando você bate à porta de um vizinho.",
   form:[["Start kindly","I'm sorry to bother you."],["Ask for time","Have you got a minute?"],["Say yes to “Would you mind…?”","Not at all."],["Someone says sorry","No worries."]],ex:[],bad:[["Sorry for bother you.","Sorry to bother you."]]}],
  prodStep:"Your turn: polite messages",prodTitle:["Write to a neighbour","Escreva para um vizinho"],
  prodIntro:["You like your neighbour, but you need some help and there's a small problem. Write 3 polite messages.","Você gosta do seu vizinho, mas precisa de ajuda e há um pequeno problema. Escreva 3 mensagens educadas."],
  prodDone:["Real task: you wrote polite messages to a neighbour","Tarefa real: você escreveu mensagens educadas para um vizinho"],prodUnit:["messages","mensagens"],
  prod:[["Ask for help, with Could you…?","Peça ajuda, com Could you…?","Could you water my plants this weekend, please?"],
   ["Complain politely, with Would you mind…?","Reclame com educação, com Would you mind…?","Would you mind not parking in front of my gate?"],
   ["Ask if you can do something, with Could I…?","Pergunte se você pode fazer algo, com Could I…?","Could I borrow your ladder on Saturday?"]],
  need:[["\\b(could|can|would|will)\\s+you\\b","Use Could you + verb: Could you water my plants, please?","Use Could you + verbo: Could you water my plants, please?"],
   ["\\b(would|do)\\s+you\\s+mind\\s+(if\\b|(\\w+\\s+){0,3}\\w+ing\\b)","Use Would you mind + -ing: Would you mind not parking here?","Use Would you mind + -ing: Would you mind not parking here?"],
   [XB1.perm,"Use Could I + verb: Could I borrow your ladder?","Use Could I + verbo: Could I borrow your ladder?"]],
  checks:[["\\bmind\\s+(not\\s+)?to\\b|\\bmind\\s+(not\\s+)?(turn|close|open|help|move|stop|use|make|keep|wait|send|take|bring|call|park|leave|put|play|clean|be|tell|walk|speak|talk)\\b","After mind, use -ing: Would you mind closing the door?","Depois de mind, use -ing: Would you mind closing the door?"],
   ["\\bmind\\s+(don't|do not|no)\\b","Put not before the -ing: Would you mind not making noise?","Ponha not antes do -ing: Would you mind not making noise?"],
   ["\\b(could|can)\\s+(you|i|we)\\s+(please\\s+)?(to\\b|(?!bring\\b|sing\\b|ring\\b)\\w+ing\\b)","After could you or could I, use the base verb: Could you help me?","Depois de could you ou could I, use o verbo na forma base: Could you help me?"],
   ["\\byou\\s+borrow\\s+me\\b|\\bi\\s+lend\\s+your\\b","You borrow from a person, and the person lends: Could I borrow…? Could you lend me…?","Borrow é pegar emprestado, lend é emprestar: Could I borrow…? Could you lend me…?"]],
  prac:[
   ["Would you mind ___ your shoes off, please? The floor's wet.",["taking","to take","take"],"grammar","After Would you mind, use -ing."],
   ["Could you ___ more quietly on the stairs at night?",["walk","to walk","walking"],"grammar","After Could you, use the base verb with no to."],
   ["Would you mind ___ your bike in front of my door?",["not leaving","don't leave","not to leave"],"grammar","For a negative request, put not before the -ing."],
   ["Would you mind opening the window? — ___. It's hot in here.",["Not at all","Yes, I would","Nothing"],"grammar","Not at all means that it isn't a problem, so the person will do it."],
   ["Which is the most polite complaint?",["Would you mind using headphones?","You have to use headphones, please.","Why don't you use your headphones?"],"grammar","Would you mind…? is a soft question, not an order."],
   ["You ___ knock. The door's always open for friends.",["don't have to","mustn't","haven't to"],"grammar","It isn't necessary, so use don't have to."],
   ["The lift hasn't worked ___ Tuesday. Could you call someone?",["since","for","from"],"grammar","Tuesday is the start, so use since."]],
  cans:[["I can make a polite request: Could you hold this lamp for me?","Eu sei fazer um pedido educado: Could you hold this lamp for me?"],["I can complain without being rude: Would you mind not using the machine?","Eu sei reclamar sem ser grosseiro(a): Would you mind not using the machine?"],["I can answer a request: Not at all. No problem.","Eu sei responder a um pedido: Not at all. No problem."]]};
 I.l2.nuEx[Q]=["Could you check your ceiling?","Would you mind not using it until then?","Would you mind telling the landlord?"];
 GRSET(id,A,{use:"Use have to for a rule or something necessary. Use don't have to when it isn't necessary, so you can choose. Use mustn't when it isn't allowed. Questions start with do or does.",pt:"Ter que = have to. Não precisa = don't have to. Não pode, é proibido = mustn't. Com he, she e it, use has to e doesn't have to. A pergunta começa com do ou does: Do I have to…?",
  form:[["necessary","We have to take the bins out on Monday."],["he, she, it","Josh has to clean the kitchen this week."],["not necessary","You don't have to clean the bathroom."],["not allowed","You mustn't feed Marmalade."],["question","Do I have to clean the bathroom too?"]],ex:["What do we have to do?","You don't have to ask me.","We mustn't make any noise after eleven."],bad:["Have I to clean the bathroom?","Do I have to clean the bathroom?"]});
 GRSET(id,"Polite requests, complaints and invitations",{t:Q,use:"Use Could you + verb to ask for something. Use Would you mind + -ing to ask for something difficult or to complain politely. Use Could I + verb to ask if you can do something. Not at all means yes, I'll do it.",pt:"Pedido: Could you + verbo (Você poderia…?). Pedido delicado ou reclamação: Would you mind + -ing (Você se importaria de…?). Na negativa, ponha not antes do -ing. Para aceitar, responda Not at all, como em “De jeito nenhum, eu faço”.",
  form:[["Could you + verb","Could you hold this lamp for me?"],["Would you mind + -ing","Would you mind telling the landlord?"],["not + -ing","Would you mind not using the machine?"],["Could I + verb","Could I come in for a minute?"],["to say yes","Not at all. No problem. Of course."]],ex:["Could you check your ceiling?","Would you mind keeping him inside at night?"],bad:["Would you mind to tell the landlord?","Would you mind telling the landlord?"]});
 GR[id].qc=[["It's a holiday, so I ___ get up early today.",["don't have to","mustn't","haven't to"]],["Shh! We ___ wake the baby.",["mustn't","don't have to","haven't to"]],["Would you mind ___ your dog away from my flowers?",["keeping","to keep","keep"]],["Could you ___ me the key, please?",["pass","to pass","passing"]]];
 XB1.par(id,[
  [[["**have to**, **has to**: it's necessary.",["We **have to take** the bins out."]],["**don't have to**: it isn't necessary.",["You **don't have to clean** the bathroom."]],["**mustn't**: it isn't allowed.",["You **mustn't feed** the cat."]]],
   {tips:["Não precisa is don't have to.","Não pode is mustn't.","After mustn't, the verb has no to."],tl:[["A gente tem que tirar o lixo.","We have to take the bins out."],["Você não precisa limpar o banheiro.","You don't have to clean the bathroom."],["Você não pode dar comida para o gato.","You mustn't feed the cat."],["Eu tenho que cozinhar?","Do I have to cook?"]],note:"“Não tem que” can sound like a prohibition in Portuguese. In English, don't have to only means that it isn't necessary. For a prohibition, use mustn't."},
   "DON'T HAVE TO = you choose. MUSTN'T = stop!","have to,has to,don't have to,mustn't,do I have to",["tem que|have to","não precisa|don't have to","não pode|mustn't","Eu tenho que|Do I have to"]],
  [[["**Could you** + verb: a request.",["**Could you check** your ceiling?"]],["**Would you mind** + -ing: a softer request.",["**Would you mind telling** the landlord?"]],["**not** + -ing: ask someone not to do it.",["**Would you mind not using** it?"]]],
   {tips:["After mind, use -ing, never to.","After could, use the base verb.","Not at all means that you'll do it."],tl:[["Você poderia olhar o teto?","Could you check the ceiling?"],["Você se importaria de esperar?","Would you mind waiting?"],["Você se importaria de não correr aqui?","Would you mind not running here?"],["De jeito nenhum.","Not at all."]],note:"After “se importaria de”, Portuguese uses the infinitive. After mind, English uses -ing: Would you mind waiting?"},
   "MIND loves -ING: Would you mind waitING?","could you,could I,would you mind,not at all",["poderia|Could you","se importaria de esperar|Would you mind waiting","não correr|not running","De jeito nenhum|Not at all"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'Josh '+r("explains")+' the rules. You '+y("have to take")+' the bins out on Monday night. You '+y("don't have to clean")+' the bathroom, because a cleaner '+r("comes")+'. And you '+y("mustn't feed")+' Marmalade. Too late! He '+r("is eating")+' your tuna.',
  leg:leg("Pink = the other verbs in the story","Yellow = necessary, not necessary or not allowed"),
  rule:"Have to = it's necessary. Don't have to = it isn't necessary. Mustn't = it isn't allowed.",
  uses:[{n:"A rule: have to",v:{s:[["we have to","k"],["she has to","k"],["clean","v"]]},u:"It’s necessary. Use has to with he, she and it.",e:"We [have to take] the bins out on Monday."},
   {n:"You choose or you can’t?",v:{two:[["not necessary","**don’t have to** ask",0],["not allowed","**mustn’t** feed him",1]]},u:"With don’t have to, you can choose. With mustn’t, you can’t.",e:"You [don’t have to clean] it. You [mustn’t feed] the cat."},
   {n:"Questions",v:{s:[["Do","k"],["I","n"],["have to","k"],["clean?","v"]],note:"✗ Have I to clean?"},u:"Put do or does before the person.",e:"[Do] I [have to clean] the bathroom too?"}],
  pt:"a gente tem que = we have to · não precisa = you don't have to · não pode = you mustn't",
  bad:["You don't have to open the door. It's dangerous!",'You '+y("mustn't open")+' the door. It\'s dangerous!'],
  tip:'“Não precisa” is '+y("don't have to")+'. “Não pode” is '+y("mustn't")+'. You '+y("don't have to")+' cook, but you can. You '+y("mustn't")+' feed the cat, so don\'t!',
  qs:[["Breakfast is free, so we ___ pay for it.",["don't have to","mustn't","haven't to"]],["Nina ___ share a room with her brother.",["has to","have to","must to"]],["What is the problem in the story?",["You broke a rule about the cat.","You forgot to take the bins out.","You cleaned the wrong room."]]],
  ptx:{rule:"Have to = é necessário. Don't have to = não é necessário. Mustn't = não é permitido.",n:["Uma regra: have to","Você escolhe ou não pode?","Perguntas"],u:["É necessário. Use has to com he, she e it.","Com don't have to, você pode escolher. Com mustn't, não pode.","Ponha do ou does antes da pessoa."],note:[null,null,"✗ Have I to clean?"],two:[null,["não é necessário","não é permitido"],null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = necessário, não necessário ou proibido"),
   tip:'“Não precisa” é '+y("don't have to")+'. “Não pode” é '+y("mustn't")+'. You '+y("don't have to")+' cook: você não precisa, mas pode. You '+y("mustn't")+' feed the cat: não dê comida!'}};
 GSL[id][Q]={
  story:'There '+r("is")+' water on Mrs Patel\'s floor. “'+y("Could you check")+' your ceiling?” she '+r("asks")+'. It\'s wet! “'+y("Would you mind not using")+' your machine?” you '+r("say")+'. “Not at all.” Then you '+r("talk")+' about her cat: “'+y("Would you mind keeping")+' him inside?”',
  leg:leg("Pink = the verbs in the story","Yellow = polite requests"),
  rule:"Use Could you + base verb, or Would you mind + -ing. They both make a request polite.",
  uses:[{n:"Could you…?",v:{s:[["Could you","k"],["hold","v"],["this lamp?","n"]],note:"✗ Could you to hold"},u:"For everyday requests. Use the base verb.",e:"Could you [hold] this lamp for me?"},
   {n:"Would you mind…?",v:{s:[["Would you mind","k"],["telling","v"],["him?","n"]],note:"✗ Would you mind to tell"},u:"For bigger requests and complaints. Use -ing.",e:"Would you mind [telling] the landlord?"},
   {n:"Please don’t do it",v:{s:[["Would you mind","k"],["not","k"],["using","v"],["it?","n"]]},u:"Put not before the -ing.",e:"Would you mind [not using] the machine?"}],
  pt:"Você poderia…? = Could you…? · Você se importaria de esperar? = Would you mind waiting? · De jeito nenhum = Not at all",
  bad:["Would you mind to tell the landlord?",'Would you mind '+y("telling")+' the landlord?'],
  tip:'“Would you mind…?” asks if something is a problem. So the kind answer is '+y("Not at all")+'. It means “It isn\'t a problem, I\'ll do it”.',
  qs:[["Would you mind ___ the light on?",["leaving","to leave","leave"]],["Could you ___ me when the bus comes?",["tell","to tell","telling"]],["Is Mrs Patel going to use her machine tonight?",["No. She said “Not at all”.","Yes. She said “Not at all”.","Yes, but only before nine."]]],
  ptx:{rule:"Use Could you + verbo na forma base, ou Would you mind + -ing. Os dois deixam o pedido educado.",n:["Could you…?","Would you mind…?","Por favor, não faça isso"],u:["Para pedidos do dia a dia. Use o verbo na forma base.","Para pedidos maiores e reclamações. Use -ing.","Ponha not antes do -ing."],note:["✗ Could you to hold","✗ Would you mind to tell",null],
   leg:leg("Rosa = os verbos da história","Amarelo = pedidos educados"),
   tip:'“Would you mind…?” pergunta se algo é um problema, como “Você se importaria…?”. Por isso, a resposta gentil é '+y("Not at all")+': “De jeito nenhum, eu faço”.'}};
 GXWHY[id]=[{x:["You don't have to run here (= not allowed)"],pt:["Você [não pode] correr aqui.","Você [não precisa] correr."],en:["You [mustn't] run here.","You [don't have to] run."],tip:"Not allowed is mustn't. Not necessary is don't have to."},
  {x:["Would you mind to turn it down?"],pt:["Você se importaria de [abaixar] a música?","Você poderia [abaixar] a música?"],en:["Would you mind [turning] the music down?","Could you [turn] the music down?"],tip:"Use -ing after mind and the base verb after could."}];
 XB1.out(id,["Would you mind ___ the window?","You ___ leave bikes in the hallway. It's against the rules.","We ___ pay for the cleaner. The landlord pays.","___ come to my birthday party?","My flatmate ___ work early on Mondays."]);
 m.build=["We have to lock the bathroom window.","You don't have to make your bed.","Do we have to pay for hot water?","Visitors mustn't park in the garden."];
 m.quiz=[m.quiz[0],m.quiz[1],m.quiz[2],m.quiz[5],["My flatmate ___ to feed the fish tonight. It's his turn.",["has","have","must"],"With he and she, use has to."],m.quiz[3],["Could you ___ the stairs clear, please?",["keep","to keep","keeping"],"After Could you, use the base verb."],["Would you mind ___ my milk? I need it for breakfast.",["not drinking","don't drink","not to drink"],"For a negative request, put not before the -ing."],m.quiz[6],m.quiz[7]];
 m.quiz[0][2]="It's necessary, so use have to. With we, don't say has to.";m.quiz[1][2]="It isn't necessary, so use don't have to.";m.quiz[2][2]="It isn't allowed, so use mustn't.";m.quiz[3][2]="The question with have to starts with do: Do I have to…?";m.quiz[5][2]="After Would you mind, use -ing.";
 m.quiz.forEach(function(x){if(/next door are/.test(x[0]))x[2]="Your neighbours live next to you. In American English, the spelling is neighbors.";if(/turns to cook/.test(x[0]))x[2]="Say take turns. First one person does it, and then the other."});
 m.speed=m.speed.filter(function(x){return x[0]!=="Would you like to come to my party?"});m.speed.push(["Could you give me a hand?",1],["Could you to open the gate?",0,"Could you open the gate?"]);
 EXP[id]=["p|go through something|read or explain it from beginning to end|repassar, explicar ponto por ponto|Let's go through the rules together.","c|Have you got a minute?|Can we talk now?|Você tem um minutinho?|Have you got a minute? I need to ask you something.","c|Got it.|I understand.|Entendi.|The truck comes on Monday. — Got it.","c|Not at all.|It isn't a problem, I'll do it.|De jeito nenhum, sem problema.|Would you mind waiting? — Not at all."].concat(EXP[id].filter(function(x){return !/Have you got a minute|I'd love to/.test(x)}));
 CAN[id]="agree on house rules, ask your neighbours for help and complain politely about a problem";
})();

/* ---------- At work: 1 your experience · 2 polite requests and offers ---------- */
(function(){
 var id="work",m=mod(id),I=INPUT2[id],A="Talking about your experience",Q="Polite requests and offers at work",y=XB1.y,r=XB1.r,leg=XB1.leg;
 m.g="Your experience: I've worked… for, since · Polite requests and offers: Would you mind…? I'll…";
 m.sit.pic="💼🗣️🌊";m.sit.t="A job interview";
 m.sit.turns=[["Thanks for coming in. So, tell me a little about yourself.",["Sure. I've worked in customer service for three years.","Sure. I work in customer service since three years.","Sure. I work in customer service for three years."],"It started in the past and is still true, so use have worked with for."],
  ["Great. Have you ever worked in a team?",["Yes, I have. I've led a small team since May.","Yes, I worked. I lead a small team since May.","Yes, I did. I'm leading a small team since May."],"The short answer is Yes, I have. Use the present perfect with since."],
  ["Impressive. And what did you study?",["I have a degree in Tourism.","I'm graduated in Tourism.","I'm formed in Tourism."],"Say I have a degree in… or I graduated in…"],
  ["And when did you finish university?",["I graduated in 2021.","I've graduated in 2021.","I'm graduated since 2021."],"2021 is a finished time, so use the past simple."]];
 I.grN=1;
 I.conv=[
  ["them","Thanks for coming in. So, tell me a little about yourself.","Obrigada por vir. Então, me fale um pouco sobre você."],
  ["me","Sure. I**'ve worked** in customer service **for** three years, at a big hotel by the sea.","Claro. Trabalho com atendimento ao cliente há três anos, num hotel grande à beira-mar."],
  ["them","Great. And why did you apply for this job?","Ótimo. E por que você se candidatou a esta vaga?"],
  ["me","I love travelling, and I'd like to use my languages. I**'ve studied** English **since** I was twelve.","Adoro viajar e gostaria de usar os meus idiomas. Estudo inglês desde os doze anos."],
  ["them","**Have** you **ever worked** in a team?","Você já trabalhou em equipe?"],
  ["me","Yes, I **have**. I**'ve led** a team of four receptionists **since** last year.","Sim. Lidero uma equipe de quatro recepcionistas desde o ano passado."],
  ["them","Impressive! And what did you study?","Impressionante! E o que você estudou?"],
  ["me","I **have a degree** in Tourism. I **graduated** in 2021.","Tenho diploma em Turismo. Eu me formei em 2021."],
  ["them","Good. **Have** you **ever had** a really difficult customer?","Bom. Você já teve um cliente muito difícil?"],
  ["me","Oh yes! Last summer, a guest complained about the sea. He said it was too loud!","Ah, sim! No verão passado, um hóspede reclamou do mar. Ele disse que era barulhento demais!"],
  ["them","Ha ha! What did you do?","Haha! E o que você fez?"],
  ["me","I gave him a quiet room near the car park. The next morning, he asked for a sea view!","Dei a ele um quarto tranquilo, perto do estacionamento. Na manhã seguinte, ele pediu vista para o mar!"],
  ["them","You're the right person for us. When can you start?","Você é a pessoa certa para nós. Quando pode começar?"],
  ["me","Next Monday! I**'ve wanted** to work in travel **for** years!","Na próxima segunda! Há anos eu quero trabalhar com viagens!"]];
 I.brk=[0,4,8,12];I.ans=[-1,1,6,11];
 I.convQs=[
  ["What happens in this conversation?",["A person gets a job at an interview.","A manager trains a hotel receptionist.","A guest complains to a travel company."],"gist","Mrs Clarke asks about your experience and then asks when you can start."],
  ["Which sentence is true about the hotel job?",["You still have it now.","You left it three years ago.","You start it next week."],"inference","“I've worked… for three years” means that it started in the past and is still true."],
  ["Why does Mrs Clarke say “Impressive”?",["You're in charge of other people.","You speak four languages at work.","You finished university very young."],"inference","You've led a team of four receptionists since last year."],
  ["What was funny about the guest?",["He missed what he complained about.","He couldn't find the sea from his room.","He parked his car on the beach."],"inference","First the sea was too loud, and then he wanted to see it again."]];
 I.text.body="Congratulations! You've got the job. The first week can be stressful, but a few simple habits help a lot. Arrive ten minutes early, because it shows that you care. Learn people's names, and write them down. When you don't understand something, ask. Nobody expects you to know everything. Talk about your experience too, but keep it short. “I**'ve used** a system like this **for** two years” is useful. “In my last job, everything was better” isn't! At the end of the week, think about everything you**'ve learned**. Olga **has had** five different jobs **since** 2015. “I**'ve never enjoyed** a first day,” she says, “but a month later, I can't remember why I was so nervous.”";
 I.text.pt="Parabéns! Você conseguiu o emprego. A primeira semana pode ser estressante, mas alguns hábitos simples ajudam muito. Chegue dez minutos antes, porque isso mostra que você se importa. Aprenda o nome das pessoas e anote. Quando não entender alguma coisa, pergunte. Ninguém espera que você saiba tudo. Fale da sua experiência também, mas seja breve. “Uso um sistema parecido com este há dois anos” é útil. “No meu último emprego, tudo era melhor” não é! No fim da semana, pense em tudo o que você aprendeu. A Olga já teve cinco empregos diferentes desde 2015. “Nunca gostei de um primeiro dia”, diz ela, “mas, um mês depois, não lembro por que estava com tanto medo.”";
 I.textQs=[
  ["Who is this article for?",["People who are new at a company.","Managers who welcome new workers.","People who have an interview soon."],"gist","It gives advice for your first week in a new job."],
  ["Why should you arrive ten minutes early?",["It shows that the job matters to you.","Your manager checks the time every day.","You need time to learn people's names."],"paraphrase","It shows that you care."],
  ["According to the article, asking questions is…",["normal for a new person","better after the first week","polite only in an email"],"paraphrase","Nobody expects you to know everything."],
  ["What does the writer think about “In my last job, everything was better”?",["New colleagues won't like it.","It's a good way to give ideas.","It helps you to feel less nervous."],"inference","The writer says that this sentence isn't useful."],
  ["Olga thinks that the nerves…",["go away after some time","come back every Monday","are worse after a month"],"paraphrase","A month later, she can't remember why she was so nervous."]];
 I.l2={who:"Coworker",name:"Paula",
  sit:{t:"Your first day",en:"It's your first day at the travel company. Your coworker Paula shows you the office and explains your first task.",pt:"É o seu primeiro dia na empresa de viagens. Sua colega Paula mostra o escritório e explica a sua primeira tarefa.",pic:"☕🖥️📞"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["My uncle ___ taxis since he was twenty. He still loves it!",["has driven","drives","drove"],"recall","It's still true, and you say when it started: has driven… since."],
   ["I've been a nurse ___ eight months.",["for","since","during"],"recall","Eight months is a period, so use for."],
   ["Have you ever worked at night? — No, I ___.",["haven't","didn't","don't"],"recall","The question has have, so the short answer is No, I haven't."],
   ["She ___ in a bakery in 2019. It was her first job.",["worked","has worked","works"],"recall","2019 is a finished time, so use the past simple."]],
  conv:[
   ["them","Hi, welcome! I'm Paula. **I'll show** you around.","Oi, boas-vindas! Eu sou a Paula. Vou te mostrar o escritório."],
   ["me","Hi, Paula. Nice to meet you. How long have you worked here?","Oi, Paula. Prazer. Há quanto tempo você trabalha aqui?"],
   ["them","Since 2020. Before that, I worked at the airport for two years. This is your desk, next to mine.","Desde 2020. Antes disso, trabalhei no aeroporto por dois anos. Esta é a sua mesa, ao lado da minha."],
   ["me","Great. **Is it OK if I put** my bag here?","Ótimo. Tudo bem se eu deixar a minha bolsa aqui?"],
   ["them","Sure. And this is the kitchen. **Would you mind keeping** it tidy? People sometimes forget.","Claro. E esta é a cozinha. Você se importaria de manter tudo arrumado? Às vezes o pessoal esquece."],
   ["me","Of course. **Could you show** me how the coffee machine works?","Claro. Você poderia me mostrar como funciona a máquina de café?"],
   ["them","It's easy. You press the green button and… no, not that one!","É fácil. Você aperta o botão verde e… não, esse não!"],
   ["me","Oh no! There's coffee everywhere! I'm so sorry. **I'll clean** it up.","Ah, não! Tem café por todo lado! Mil desculpas. Eu limpo."],
   ["them","Don't worry, **I'll help** you. The director did the same thing on her first day!","Não se preocupe, eu te ajudo. A diretora fez a mesma coisa no primeiro dia dela!"],
   ["me","Really? So what's my first task, after the floor?","Sério? Então, qual é a minha primeira tarefa, depois do chão?"],
   ["them","Customers' emails. We get about fifty a day.","Os e-mails dos clientes. Recebemos uns cinquenta por dia."],
   ["me","OK. **Would you mind checking** my first answers? I want to get them right.","Tá. Você se importaria de conferir as minhas primeiras respostas? Quero fazer direito."],
   ["them","Not at all. Oh, that's the phone, and my hands are covered in coffee!","De jeito nenhum. Ih, o telefone, e as minhas mãos estão cheias de café!"],
   ["me","**I'll answer** it! Good morning. How can I help you?","Eu atendo! Bom dia. Como posso ajudar?"]],
  brk:[0,4,9],ans:[-1,2,8,11],
  convQs:[
   ["What happens in this conversation?",["You find out how things work in a new place.","You and Paula clean the kitchen after a party.","Paula asks about your experience as a cleaner."],"gist","Paula shows you your desk, the kitchen and your first task."],
   ["Which sentence is true about Paula?",["She doesn't work at the airport any more.","She started her airport job in 2020.","She's worked here for only two years."],"inference","She worked at the airport before 2020. The past simple shows that it's finished."],
   ["Why does Paula talk about the director?",["To make you feel better.","To ask who broke the machine.","To tell you who is angry."],"inference","The director made the same mistake, so you don't have to feel bad."],
   ["How do you feel about the emails?",["You don't want to make a mistake.","You think that fifty is too many.","You'd like to do a different task."],"inference","You ask Paula to check your answers because you want to get them right."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: your first day",prodTitle:["Talk to a new coworker","Fale com um colega novo"],
  prodIntro:["It's your first day in a new job, or the first day of a new coworker. Write 3 things that you say.","É o seu primeiro dia num emprego novo, ou o primeiro dia de um colega. Escreva 3 coisas que você diz."],
  prodDone:["Real task: you asked for help and offered help at work","Tarefa real: você pediu e ofereceu ajuda no trabalho"],prodUnit:["sentences","frases"],
  prod:[["Ask for help, with Could you…? or Would you mind…?","Peça ajuda, com Could you…? ou Would you mind…?","Would you mind showing me the new system?"],
   ["Ask for permission, with Is it OK if I…?","Peça permissão, com Is it OK if I…?","Is it OK if I leave at five today?"],
   ["Offer to do something, with I'll…","Ofereça-se para fazer algo, com I'll…","I'll make some coffee for everyone."]],
  need:[["\\b(could|can|would|will)\\s+you\\b","Use Could you…? or Would you mind + -ing?: Would you mind showing me the new system?","Use Could you…? ou Would you mind + -ing?: Would you mind showing me the new system?"],
   [XB1.perm,"Use Is it OK if I…?: Is it OK if I leave at five today?","Use Is it OK if I…?: Is it OK if I leave at five today?"],
   ["\\b(i|we)('ll|\\s+will|\\s+can)\\b|\\bshall\\s+(i|we)\\b|\\bwould\\s+you\\s+like\\s+(me|us|some|a)\\b|\\blet\\s+me\\b|\\b(can|could|may)\\s+i\\b|\\bdo\\s+you\\s+want\\s+(me|some|a)\\b|\\bdo\\s+you\\s+need\\b","Use I'll + verb: I'll make some coffee.","Use I'll + verbo: I'll make some coffee."]],
  checks:[["\\bmind\\s+(not\\s+)?to\\b|\\bmind\\s+(not\\s+)?(send|show|help|check|give|tell|open|close|call|explain|bring|keep|wait|turn|move|speak|repeat|read)\\b","After mind, use -ing: Would you mind showing me?","Depois de mind, use -ing: Would you mind showing me?"],
   ["\\b(ok|okay|all right|alright|fine)\\s+if\\s+i\\s+(to|can)\\b","Use the verb alone: Is it OK if I leave?","Use só o verbo: Is it OK if I leave?"],
   ["\\b(i'll|i will|shall i)\\s+(to\\b|(?!bring\\b|sing\\b|ring\\b)\\w+ing\\b)","After I'll or Shall I, use the base verb: I'll help you.","Depois de I'll ou Shall I, use o verbo na forma base: I'll help you."],
   ["\\b(could|can)\\s+(you|i|we)\\s+(please\\s+)?(to\\b|(?!bring\\b|sing\\b|ring\\b)\\w+ing\\b)","After could, use the base verb: Could you help me?","Depois de could, use o verbo na forma base: Could you help me?"],
   ["\\bexplain\\s+(me|us)\\b","Say explain something to me: Could you explain it to me?","Diga explain something to me: Could you explain it to me?"]],
  prac:[
   ["Would you mind ___ this letter to the second floor?",["taking","to take","take"],"grammar","After Would you mind, use -ing."],
   ["Is it OK if I ___ lunch at my desk?",["have","to have","having"],"grammar","After Is it OK if I, use the verb alone."],
   ["This bag weighs a ton! — Wait, ___ it for you.",["I'll carry","I carry","I'm carry"],"grammar","You offer at the moment you decide, so use I'll."],
   ["___ I call a taxi for you? — Yes, please!",["Shall","Would","Am"],"grammar","Shall I…? is another way to offer help."],
   ["Could you ___ the new rules to me?",["explain","to explain","explaining"],"grammar","After Could you, use the base verb."],
   ["I ___ this password since March. I'll change it today.",["'ve had","have","had"],"grammar","It's still true, and you say when it started: I've had… since March."],
   ["You ___ wear a suit here. Jeans are fine.",["don't have to","mustn't","doesn't have to"],"grammar","A suit isn't necessary, so use don't have to."]],
  cans:[["I can ask a coworker for help: Would you mind checking my answers?","Eu sei pedir ajuda a um colega: Would you mind checking my answers?"],["I can ask for permission: Is it OK if I put my bag here?","Eu sei pedir permissão: Is it OK if I put my bag here?"],["I can offer help: I'll answer it.","Eu sei oferecer ajuda: I'll answer it."]]};
 I.l2.nuEx[Q]=["Is it OK if I put my bag here?","Would you mind checking my first answers?","I'll clean it up."];
 GRSET(id,A,{use:"In an interview, use the present perfect for your experience up to now. Use for with a period and since with the start. Use the past simple for a finished time, such as 2021 or last summer.",pt:"Na entrevista, use o present perfect para a experiência até agora: I've worked in sales for three years (trabalho com vendas há três anos). Use for com o período e since com o começo. Com um tempo terminado, como in 2021, use o past simple.",
  form:[["up to now","I've worked in customer service for three years."],["since + the start","I've led a team since last year."],["ever","Have you ever worked in a team? Yes, I have."],["finished time","Last summer, a guest complained about the sea."],["studies","I have a degree in Tourism. I graduated in 2021."]],ex:["I've studied English since I was twelve.","I've wanted to work in travel for years!"]});
 GRSET(id,Q,{use:"Use Could you…? or Would you mind + -ing? to ask for help. Use Is it OK if I…? to ask for permission. Use I'll… or Shall I…? to offer help.",pt:"Para pedir ajuda: Could you…? (Você poderia…?) ou Would you mind + -ing? (Você se importaria de…?). Para pedir permissão: Is it OK if I…? (Tudo bem se eu…?). Para oferecer ajuda na hora: I'll do it (Eu faço) ou Shall I…? (Quer que eu…?).",
  form:[["ask for help","Could you show me how it works?"],["ask more softly","Would you mind checking my answers?"],["ask for permission","Is it OK if I put my bag here?"],["offer help","I'll answer it. Shall I call him?"]],ex:["Would you mind keeping it tidy?","I'll clean it up."],bad:["Would you mind to check my answers?","Would you mind checking my answers?"]});
 GR[id].qc=[["I've been in this company ___ 2019.",["since","for","from"]],["Have you ever ___ a company website?",["designed","design","designing"]],["Would you mind ___ the printer off?",["switching","to switch","switch"]],["We need more chairs. — ___ some from the next room.",["I'll get","I get","I'm get"]]];
 XB1.par(id,[
  [[["**have + participle + for / since**: up to now.",["I**'ve worked** here **for** three years.","I**'ve led** a team **since** last year."]],["**Have you ever…?**: your life so far.",["**Have** you **ever worked** in a team? Yes, I **have**."]],["**past simple**: a finished time.",["I **graduated** in 2021."]]],
   {tips:["Há três anos, until now, is for three years with the present perfect.","Desde is since: since 2020, since Monday.","Sou formado em is I have a degree in, or I graduated in."],tl:[["Trabalho aqui há dois anos.","I've worked here for two years."],["Estou aqui desde 2021.","I've been here since 2021."],["Tenho diploma em Direito.","I have a degree in Law."],["Você já trabalhou em equipe?","Have you ever worked in a team?"]],note:"Portuguese uses the present for something that started in the past and continues: “trabalho aqui há dois anos”. English uses the present perfect: I've worked here for two years."},
   "Há três anos = FOR three years. I'VE worked here.","I've worked,for,since,have you ever,a degree in,graduated",["Trabalho aqui há,anos|I've worked here,years","desde|since","Tenho diploma em|I have a degree in","Você já trabalhou|Have you ever worked"]],
  [[["**Could you…?** and **Would you mind + -ing?**: ask for help.",["**Would you mind checking** my answers?"]],["**Is it OK if I…?**: ask for permission.",["**Is it OK if I put** my bag here?"]],["**I'll…** and **Shall I…?**: offer help.",["**I'll answer** it!"]]],
   {tips:["After mind, use -ing, never to.","After Is it OK if I, use the verb alone.","Eu atendo, as an offer, is I'll answer it."],tl:[["Você poderia me ajudar?","Could you help me?"],["Você se importa de esperar?","Would you mind waiting?"],["Tudo bem se eu sair mais cedo?","Is it OK if I leave early?"],["Pode deixar que eu ligo.","I'll call."]],note:"For an offer, Portuguese often uses the present: “Eu atendo!”. English uses will: I'll answer it!"},
   "Eu atendo! = I'LL answer it! Never just “I answer it”.","could you,would you mind,is it OK if,I'll,shall I",["poderia|Could you","se importa de esperar|mind waiting","Tudo bem se eu|Is it OK if I","eu ligo|I'll call"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("graduated")+' in 2021, and later you '+r("found")+' a job at a hotel. You'+y("'ve worked")+' there '+y("for")+' three years, and you'+y("'ve led")+' a team '+y("since")+' last year. Last summer, a guest '+r("complained")+' about the sea!',
  leg:leg("Pink = a finished time: past simple","Yellow = up to now: have + participle, with for or since"),
  tl:{aria:"Timeline: you graduated in 2021, you started at the hotel three years ago and you still work there",
   real:[{x:130,t:"2021",lab:"graduated",rest:"",sub:"past simple"},{x:340,t:"3 years ago",lab:"started",rest:" at the hotel",sub:"past simple"}],
   spans:[{x1:340,x2:575,y:124,w:8}],ghost:[],
   boxes:[{x1:8,x2:262,to:130,l:['You <tspan class="gsr">graduated</tspan>','in 2021.']},{x1:290,x2:632,to:455,l:['You<tspan class="gsy">\'ve worked</tspan> there','<tspan class="gsy">for</tspan> three years.']}],arrow:null,now:575},
  vrows:[{t:"2021",k:"real",tx:'You '+r("graduated")+'.'},{t:"3 years ago",k:"real",tx:'You '+r("started")+' at the hotel.',im:'You'+y("'ve worked")+' there '+y("for")+' three years.'}],
  vnow:"You still work at the hotel.",
  rule:"Up to now: have + participle, with for or since. A finished time: past simple.",
  uses:[{n:"Up to now",v:{two:[["a period","**for** three years",1],["the start","**since** last year",1]]},u:"It started in the past and is still true.",e:"I[’ve worked] in customer service **for** three years."},
   {n:"Have you ever…?",v:{s:[["Have you","k"],["ever","k"],["worked…?","v"]],note:"Yes, I have."},u:"In your life so far, with no date.",e:"[Have] you **ever** [worked] in a team?"},
   {n:"A finished time",v:{t:{b:[[50,130,"2021"]],d:[[90,"","o"]]}},u:"You say when, and it’s over: past simple.",e:"I [graduated] in 2021."}],
  pt:"Trabalho lá há três anos = I've worked there for three years · Lidero uma equipe desde 2024 = I've led a team since 2024",
  bad:["I work here since 2020.",'I'+y("'ve worked")+' here '+y("since")+' 2020.'],
  tip:'Portuguese says “trabalho aqui há três anos”, in the present. English looks back to the start: I'+y("'ve worked")+' here '+y("for")+' three years.',
  qs:[["She ___ her own shop since 2022.",["has had","has","had"]],["I've known my boss ___ ten years.",["for","since","from"]],["Do you still work at the hotel in the story?",["Yes. You've worked there for years.","No. You left when you graduated.","No. You left last summer."]]],
  ptx:{rule:"Até agora: have + particípio, com for ou since. Tempo terminado: past simple.",n:["Até agora","Have you ever…?","Um tempo terminado"],u:["Começou no passado e ainda é verdade.","Na sua vida até hoje, sem data.","Você diz quando foi, e já acabou: past simple."],note:[null,"Yes, I have.",null],two:[["um período","o começo"],null,null],vnow:"Você ainda trabalha no hotel.",
   leg:leg("Rosa = tempo terminado: past simple","Amarelo = até agora: have + particípio, com for ou since"),
   tip:'Em português dizemos “trabalho aqui há três anos”, no presente. O inglês olha para o começo: I'+y("'ve worked")+' here '+y("for")+' three years.'}};
 GSL[id][Q]={
  story:'“'+y("Is it OK if I put")+' my bag here?” you '+r("ask")+'. Then you '+r("press")+' the wrong button, and the coffee '+r("goes")+' everywhere. “'+y("I'll clean")+' it up,” you '+r("say")+'. Paula '+r("smiles")+': “'+y("I'll help")+' you!”',
  leg:leg("Pink = the verbs in the story","Yellow = requests, permission and offers"),
  rule:"Ask for help with Would you mind + -ing. Offer help with I'll + verb.",
  uses:[{n:"Ask for help",v:{s:[["Would you mind","k"],["checking","v"],["this?","n"]],note:"✗ Would you mind to check"},u:"After mind, use -ing. After Could you, use the base verb.",e:"Would you mind [checking] my first answers?"},
   {n:"Ask for permission",v:{s:[["Is it OK if I","k"],["put","v"],["my bag here?","n"]],note:"✗ Is it OK if I to put"},u:"You want to do something. Use the verb alone.",e:"Is it OK if I [put] my bag here?"},
   {n:"Offer help",v:{s:[["I’ll","k"],["answer","v"],["it!","n"]],note:"✗ I answer it!"},u:"You decide at that moment to help.",e:"That’s the phone. I[’ll answer] it!"}],
  pt:"Você se importaria de conferir? = Would you mind checking? · Tudo bem se eu…? = Is it OK if I…? · Eu atendo! = I'll answer it!",
  bad:["The phone's ringing. I answer it!",'The phone\'s ringing. '+y("I'll answer")+' it!'],
  tip:'In Portuguese, you offer help in the present: “Eu atendo!”. In English, use '+y("I'll")+': '+y("I'll answer")+' it!',
  qs:[["Would you mind ___ a little more slowly?",["speaking","to speak","speak"]],["You look busy. ___ the door for you.",["I'll open","I open","I'm open"]],["Who offers to clean the kitchen first?",["You do.","Paula does.","The director does."]]],
  ptx:{rule:"Peça ajuda com Would you mind + -ing. Ofereça ajuda com I'll + verbo.",n:["Pedir ajuda","Pedir permissão","Oferecer ajuda"],u:["Depois de mind, use -ing. Depois de Could you, use o verbo na forma base.","Você quer fazer alguma coisa. Use só o verbo.","Você decide ajudar naquele momento."],note:["✗ Would you mind to check","✗ Is it OK if I to put","✗ I answer it!"],
   leg:leg("Rosa = os verbos da história","Amarelo = pedidos, permissão e ofertas"),
   tip:'Em português, oferecemos ajuda no presente: “Eu atendo!”. Em inglês, use '+y("I'll")+': '+y("I'll answer")+' it!'}};
 GXWHY[id]=[{x:["I work here for two years","I'm formed in Law"],pt:["[Trabalho] aqui [há] dois anos.","[Sou formado(a) em] Direito."],en:["I['ve worked] here [for] two years.","I [have a degree in] Law."],tip:"It's still true now, so use the present perfect with for."},
  {x:["Would you mind to wait?","I answer the phone! (= an offer)"],pt:["Você se importa de [esperar]?","[Eu atendo]!"],en:["Would you mind [waiting]?","[I'll answer] it!"],tip:"Use -ing after mind. Use I'll to offer help."}];
 XB1.out(id,["Paula ___ at the company since 2020.","I worked at a hotel ___ three years before this job.","Would you mind ___ the door?","The phone's ringing! I ___ it.","___ use this computer?"]);
 m.build=["I've worked in customer service for three years.","I've never worked in a factory.","She's had the same desk since 2018.","Have you ever organised an event?"];
 m.quiz=[m.quiz.filter(function(x){return /here since 2022/.test(x[0])})[0],["How long ___ in this office? — Since March.",["have you been","are you","were you"],"It's still true, so use the present perfect: have you been."],["I ___ a waiter for two years, and then I moved to the kitchen.",["was","have been","am"],"The first job is finished, so use the past simple."]].concat(m.quiz.filter(function(x){return /Economics|report by/.test(x[0])}),[["Would you mind ___ at this list for me?",["looking","to look","look"],"After Would you mind, use -ing."],["I can't find my glasses! — Don't worry, ___ you.",["I'll help","I help","I'm help"],"You offer at that moment, so use I'll."]],m.quiz.filter(function(x){return /important ___|the meeting on|works with me|into English/.test(x[0])}));
 XB1.opt(id,"She ___ a degree in Economics.","has",["is graduated","makes"]);
 m.quiz.forEach(function(x){[[/since 2022/,"It's still true, and you say when it started: have worked… since."],[/Economics/,"Say She has a degree in Economics, or She graduated in Economics."],[/report by/,"After Could you, use the base verb."],[/important ___/,"You have a meeting at work. A reunion is a party with old friends or family."],[/the meeting on/,"Attend a meeting means go to it. Assist means help."],[/works with me/,"A colleague works with you. A college is a place where people study."],[/into English/,"You translate a text from one language into another."]].forEach(function(t){if(t[0].test(x[0]))x[2]=t[1]})});
 EXP[id]=["c|apply for a job|ask a company for a job, often with a form or a CV|candidatar-se a uma vaga|I applied for a job at a travel company.","c|customer service|the work of helping customers|atendimento ao cliente|She works in customer service.","c|a sea view|when you can see the sea from your window|vista para o mar|We'd like a room with a sea view."].concat(EXP[id].filter(function(x){return !/get the hang|a day off\|/.test(x)}));
 CAN[id]="talk about your experience in a job interview, and ask for help and offer help at work";
})();

/* ---------- Meetings: 1 opinions and agreeing · 2 suggestions ---------- */
(function(){
 var id="meetings",m=mod(id),I=INPUT2[id],A="Opinions and agreeing in meetings",Q="Suggestions: How about…? Why don't we…? Let's…",y=XB1.y,r=XB1.r,leg=XB1.leg;
 m.g="Opinions and agreeing: I think… I agree. I'm not sure. · Suggestions: How about…? Why don't we…? Let's…";
 m.sit.pic="📱📅💬";
 m.sit.turns=[["Right, let's get started. What do you think about the launch date?",["I think it's a bit early.","I think is a bit early.","I'm think it's a bit early."],"After I think, you need a subject: I think it's…"],
  ["Hmm. I think it's perfect. Do you agree with me?",["I'm not sure. We need more time.","I'm not agree. We need more time.","I don't sure. We need more time."],"Sure is an adjective, so use be: I'm not sure."],
  ["But the client wants the app this month.",["I see your point, but it isn't ready.","I see your point, but isn't ready.","I look your point, but it isn't ready."],"Say I see your point, but… and then a full sentence."],
  ["OK, you're right. Let's wait two more weeks.",["Great. I totally agree.","Great. I'm totally agree.","Great. I totally agreeing."],"Agree is a verb, so there's no am before it."]];
 I.grN=1;
 I.conv=[
  ["them","Right, let's get started. The new app launches on the first of March. **What do you think**?","Certo, vamos começar. O lançamento do aplicativo novo é no dia primeiro de março. O que você acha?"],
  ["me","**I think it's** a bit early. We still need more time for testing.","Acho que é um pouco cedo. Ainda precisamos de mais tempo para os testes."],
  ["them","Hmm. And Dylan? **Does he agree**?","Hum. E o Dylan? Ele concorda?"],
  ["me","He's on holiday, but he's sent me a message. **He agrees** with me.","Ele está de férias, mas me mandou uma mensagem. Ele concorda comigo."],
  ["them","OK. We can move the launch to the fifteenth. Is that enough?","Ok. Podemos passar o lançamento para o dia quinze. É suficiente?"],
  ["me","**That sounds good.** If we have two more weeks, everything will be ready.","Parece bom. Se tivermos mais duas semanas, tudo vai estar pronto."],
  ["them","Great. Now, the budget. **I don't think we can** spend more on ads.","Ótimo. Agora, o orçamento. Acho que não podemos gastar mais com anúncios."],
  ["me","**I see your point, but** nobody knows our name yet. Social media is cheaper, and it works.","Entendo, mas ninguém conhece o nosso nome ainda. As redes sociais são mais baratas e funcionam."],
  ["them","**I'm not sure about that.** Who has time to do it?","Não tenho certeza disso. Quem tem tempo para fazer isso?"],
  ["me","I do. I'm going to make a plan this week.","Eu tenho. Vou fazer um plano esta semana."],
  ["them","Brilliant. Then **I agree** with you.","Ótimo. Então concordo com você."],
  ["me","Just one thing. **In my opinion**, “Slow Snail” is a strange name for a fast app.","Só uma coisa. Na minha opinião, “Slow Snail” (caracol lento) é um nome estranho para um aplicativo rápido."],
  ["them","Oh. That was my idea. I thought about it for weeks!","Ah. A ideia foi minha. Pensei nisso durante semanas!"],
  ["me","Well… now that I look at it again, **I think it's** very original!","Bom… olhando de novo, acho que é bem original!"]];
 I.brk=[0,4,6,11];I.ans=[-1,3,10,12];
 I.convQs=[
  ["What is the meeting mainly about?",["The plans for a new product.","A complaint from a customer.","The holidays of the team."],"gist","You talk about the date, the budget and the name of the new app."],
  ["What do you and Dylan think about the first of March?",["The app won't be ready by then.","The team will be away then.","It's too late to sell the app."],"inference","It's a bit early, because you still need more time for testing."],
  ["Why does Priya change her mind about social media?",["Someone offers to do the work.","She finds more money for it.","Dylan sends her a better plan."],"inference","She asks who has time, and you say “I do”."],
  ["What do you find out about the name of the app?",["Priya chose it herself.","Customers can't say it.","Dylan wants to change it."],"inference","She says that it was her idea."]];
 I.text.title="📝 App launch meeting: notes";
 I.text.body="Date: Monday 10 February\nPresent: Priya (team leader), the design team. Dylan was away.\n\n1. Launch date: The team **thinks** the first of March is too early because testing isn't finished. Dylan **agrees**. Priya moved the launch to 15 March.\n\n2. Budget: Priya **doesn't think** we can spend more on ads. **In the team's opinion**, social media is cheaper and works well. Priya **wasn't sure** at first, but now she **agrees**.\n\n3. Next steps: The design team is going to prepare a social media plan this week. Priya is going to talk to the director about the new date.\n\nNext meeting: Monday 17 February, 10 am. Please bring your ideas for posts!";
 I.text.pt="Data: segunda, 10 de fevereiro\nPresentes: Priya (líder da equipe), a equipe de design. O Dylan não estava.\n\n1. Data de lançamento: A equipe acha que primeiro de março é cedo demais porque os testes não terminaram. O Dylan concorda. A Priya passou o lançamento para 15 de março.\n\n2. Orçamento: A Priya acha que não podemos gastar mais com anúncios. Na opinião da equipe, as redes sociais são mais baratas e funcionam bem. No começo a Priya não tinha certeza, mas agora concorda.\n\n3. Próximos passos: A equipe de design vai preparar um plano de redes sociais esta semana. A Priya vai conversar com a diretora sobre a nova data.\n\nPróxima reunião: segunda, 17 de fevereiro, 10h. Tragam ideias de posts!";
 I.textQs=[
  ["Why did someone write these notes?",["To remember what a team decided.","To invite people to a meeting.","To tell clients about a new app."],"gist","Notes keep the decisions and the next steps."],
  ["Dylan was at the meeting.",["False","True","The text doesn't say"],"tfng","He was away."],
  ["Who still needs to hear about the new launch date?",["The director.","The design team.","Dylan's clients."],"inference","Priya is going to talk to the director about it."],
  ["The director likes the new date.",["The text doesn't say","True","False"],"tfng","Priya is going to talk to the director. We don't know the answer yet."],
  ["What should people do before the next meeting?",["Think about what to post.","Finish the new ads.","Write the next notes."],"paraphrase","They have to bring ideas for posts."]];
 I.l2={who:"Colleague",name:"Tom",
  sit:{t:"Planning a team volunteering day",en:"Your company gives every team one day a year to help the community. Your colleague Tom opens a short meeting to plan it.",pt:"Sua empresa dá a cada equipe um dia por ano para ajudar a comunidade. Seu colega Tom abre uma reunião rápida para planejar esse dia.",pic:"🏫🎨🕶️"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["I think ___ a great photo for the website.",["it's","is","it"],"recall","After I think, you need a subject and a verb: I think it's…"],
   ["My boss ___ with me about the new desks.",["agrees","is agree","agree"],"recall","Agree is a verb. With my boss, add -s."],
   ["I'm not ___ about the red one. It looks old.",["sure","agree","opinion"],"recall","I'm not sure about… is a polite way to show doubt."],
   ["Which is a polite way to disagree?",["I see your point, but it's expensive.","I'm not agree, because it's expensive.","You're wrong. It's too expensive."],"recall","First show that you understand, and then give your reason."]],
  conv:[
   ["them","OK, everyone. We have one day in May to help the community. Any ideas?","Ok, pessoal. Temos um dia em maio para ajudar a comunidade. Alguma ideia?"],
   ["me","**How about cleaning** the beach near the office? It's full of plastic.","Que tal limpar a praia perto do escritório? Está cheia de plástico."],
   ["them","Nice idea, but it often rains in May.","Boa ideia, mas costuma chover em maio."],
   ["me","Good point. **Why don't we paint** the classrooms at the local school, then? If it rains, we'll be inside.","Bem lembrado. Então por que a gente não pinta as salas da escola do bairro? Se chover, vamos estar lá dentro."],
   ["them","I love that! They asked us for help last year. What about lunch?","Adorei! Eles pediram a nossa ajuda no ano passado. E o almoço?"],
   ["me","**Let's order** sandwiches from the café downstairs. I'm going to ask for a discount.","Vamos pedir sanduíches do café lá de baixo. Vou pedir um desconto."],
   ["them","Great. Oh, there's a message from Ravi. He says he painted a door once, and it never opened again!","Ótimo. Ah, chegou uma mensagem do Ravi. Ele diz que uma vez pintou uma porta e ela nunca mais abriu!"],
   ["me","Ha ha! **How about giving** him a job in the garden?","Haha! Que tal dar a ele um trabalho no jardim?"],
   ["them","Perfect. **Shall we invite** the sales team as well?","Perfeito. Vamos convidar a equipe de vendas também?"],
   ["me","There are thirty of them, and it's a very small school. **Why don't we ask** them next year?","Eles são trinta, e a escola é muito pequena. Por que a gente não chama no ano que vem?"],
   ["them","You're right. So who's going to talk to the head teacher?","Tem razão. Então quem vai falar com a diretora?"],
   ["me","I am. I'm going to call her tomorrow morning.","Eu. Vou ligar para ela amanhã de manhã."],
   ["them","Brilliant. By the way, the children have already chosen the colours. They want purple and orange!","Ótimo. Aliás, as crianças já escolheram as cores. Elas querem roxo e laranja!"],
   ["me","Purple and orange? Then **let's take** sunglasses too!","Roxo e laranja? Então vamos levar óculos escuros também!"]],
  brk:[0,4,8,12],ans:[-1,3,7,9],
  convQs:[
   ["What is the meeting mainly about?",["Choosing a way to help people nearby.","Painting the office before the summer.","Finding a new job for one of the team."],"gist","The team has one day in May to help the community."],
   ["Why is the school a better idea than the beach?",["The weather won't be a problem.","It will be cheaper for the team.","It's closer to the office."],"inference","It often rains in May, but the classrooms are inside."],
   ["What does Ravi's message tell the team?",["He isn't very good at painting.","He can't come on that day.","He'd like to paint the doors."],"inference","He painted a door once, and it never opened again."],
   ["Why won't the sales team go this year?",["There isn't enough space for them.","They helped the school last year.","They don't enjoy this kind of work."],"inference","There are thirty of them, and the school is very small."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: plan a day together",prodTitle:["Plan a day with your team or friends","Planeje um dia com a sua equipe ou amigos"],
  prodIntro:["You're planning a day out with your team, your class or your friends. Write 3 things that you say.","Você está planejando um dia diferente com a sua equipe, a sua turma ou os seus amigos. Escreva 3 coisas que você diz."],
  prodDone:["Real task: you made suggestions and gave your opinion","Tarefa real: você deu sugestões e a sua opinião"],prodUnit:["sentences","frases"],
  prod:[["Suggest an activity, with How about…?","Sugira uma atividade, com How about…?","How about having a picnic in the park?"],
   ["Suggest a day or a time, with Why don't we…?","Sugira um dia ou um horário, com Why don't we…?","Why don't we meet at ten on Saturday?"],
   ["A friend suggests the zoo. Say what you think.","Um amigo sugere o zoológico. Diga o que você acha.","I'm not sure about the zoo. It's really far."]],
  need:[["\\b(how|what)\\s+about\\s+\\w+","Use How about + -ing: How about having a picnic?","Use How about + -ing: How about having a picnic?"],
   ["\\bwhy\\s+(don't|do not)\\s+(we|you|i)\\b|\\bwhy\\s+not\\b|\\bshall\\s+(we|i)\\b|\\blet'?s\\b|\\bwe\\s+(could|can)\\b","Use Why don't we + verb: Why don't we meet at ten?","Use Why don't we + verbo: Why don't we meet at ten?"],
   ["\\b(think|agree|disagree|opinion|sounds?|sure|point|idea|love|like|prefer|believe|great|good|nice|perfect|fun|boring|far|expensive|zoo)\\b","Give your opinion: I'm not sure about the zoo. It's really far.","Dê a sua opinião: I'm not sure about the zoo. It's really far."]],
  checks:[["\\b(how|what) about\\s+to\\b|\\b(how|what) about\\s+(go|do|make|have|ask|call|clean|paint|take|start|meet|use|play|visit|try|move|buy|send|organise|organize|help|watch|eat|cook)\\b","After How about, use -ing: How about going to the park?","Depois de How about, use -ing: How about going to the park?"],
   ["\\bwhy (don't|do not) we\\s+(to\\b|(?!bring\\b|sing\\b|ring\\b)[a-z]+ing\\b)","After Why don't we, use the base verb: Why don't we start at ten?","Depois de Why don't we, use o verbo na forma base: Why don't we start at ten?"],
   ["\\b(let's|lets|shall we)\\s+(to\\b|(?!bring\\b|sing\\b|ring\\b)[a-z]+ing\\b)","After Let's or Shall we, use the base verb: Let's meet at ten.","Depois de Let's ou Shall we, use o verbo na forma base: Let's meet at ten."],
   ["\\b(i'm|i am|i'm not|i am not)\\s+agree\\b","Agree is a verb: I agree. I don't agree.","Agree já é verbo: I agree. I don't agree."],
   ["\\bi (don't )?think is\\b","Don't forget the subject: I think it's a good idea.","Não esqueça o sujeito: I think it's a good idea."]],
  prac:[
   ["How about ___ the meeting outside? It's a lovely day.",["having","to have","have"],"grammar","After How about, use -ing."],
   ["Why don't we ___ a present for Clara's baby?",["buy","to buy","buying"],"grammar","After Why don't we, use the base verb."],
   ["We're all tired. ___ a short break.",["Let's take","Let's to take","Let's taking"],"grammar","After Let's, use the base verb with no to."],
   ["___ share a taxi to the station?",["Shall we","How about","Let's we"],"grammar","Shall we takes the base verb. How about needs -ing: How about sharing…?"],
   ["Why ___ we ask the customers first?",["don't","not","aren't"],"grammar","The suggestion is Why don't we + verb?"],
   ["I ___ with Ravi. The garden is a better job for him.",["agree","am agree","agreeing"],"grammar","Agree is a verb, so there's no am before it."],
   ["If we ___ early, we'll finish before lunch.",["start","will start","started"],"grammar","After if, use the present: If we start early, we'll finish…"]],
  cans:[["I can suggest an idea: How about cleaning the beach?","Eu sei sugerir uma ideia: How about cleaning the beach?"],["I can offer a different plan: Why don't we paint the school, then?","Eu sei propor outro plano: Why don't we paint the school, then?"],["I can plan a day with a team: Let's order sandwiches. Shall we invite the sales team?","Eu sei planejar um dia com uma equipe: Let's order sandwiches. Shall we invite the sales team?"]]};
 I.l2.nuEx[Q]=["How about cleaning the beach near the office?","Why don't we paint the classrooms at the local school?","Let's order sandwiches from the café downstairs."];
 GRSET(id,A,{use:"Give your opinion with I think or I don't think, and then a subject and a verb. Agree is a verb: I agree, I don't agree. To disagree politely, say I'm not sure about that, or I see your point, but…",pt:"Para dar a sua opinião: I think ou I don't think, com sujeito e verbo depois. Agree já é verbo, então não use am: I agree. Para discordar com educação: I'm not sure about that (não tenho certeza) ou I see your point, but… (entendo, mas…).",
  form:[["opinion","I think it's a bit early."],["negative opinion","I don't think we can spend more."],["agree","He agrees with me."],["doubt","I'm not sure about that."],["disagree politely","I see your point, but nobody knows our name yet."]],ex:["What do you think?","I agree with you.","In my opinion, it's a strange name."],bad:["I'm agree with you.","I agree with you."]});
 GRSET(id,"Suggestions and plans: How about…? Why don't we…? going to",{t:Q,use:"Use How about + -ing to suggest an idea. Use Why don't we, Shall we or Let's with the base verb. They all mean that you want to do something together.",pt:"Para sugerir: How about + -ing (Que tal…?). Com o verbo na forma base: Why don't we…? (Por que a gente não…?), Shall we…? (Vamos…?) e Let's… (Vamos…).",
  form:[["How about + -ing","How about cleaning the beach?"],["Why don't we + verb","Why don't we paint the classrooms?"],["Shall we + verb","Shall we invite the sales team?"],["Let's + verb","Let's order sandwiches."]],ex:["How about giving him a job in the garden?","Why don't we ask them next year?","Let's take sunglasses too!"],bad:["How about to clean the beach?","How about cleaning the beach?"]});
 GR[id].qc=[["Tim doesn't ___ with the new timetable.",["agree","agrees","agreeing"]],["I don't think ___ a problem.",["it's","is","be"]],["How about ___ a coffee first?",["getting","to get","get"]],["Why don't we ___ the windows?",["open","to open","opening"]]];
 XB1.par(id,[
  [[["**I think** + subject + verb.",["**I think it's** a bit early."]],["**agree** is a verb, with no am or is.",["**He agrees** with me."]],["**I see your point, but…**: a polite no.",["**I see your point, but** nobody knows our name yet."]]],
   {tips:["Concordo is I agree, with no am.","Acho que é is I think it's, with a subject.","To disagree politely, start with I'm not sure or I see your point."],tl:[["Eu concordo com você.","I agree with you."],["Acho que é cedo demais.","I think it's too early."],["Não tenho certeza.","I'm not sure."]],note:"Portuguese has “estar de acordo”, so many Brazilians say “I'm agree”. In English, agree is already the verb: I agree."},
   "I AGREE, never “I'm agree”. I think IT'S…, never “I think is”.","I think,I don't think,I agree,I'm not sure,I see your point,in my opinion",["Eu concordo|I agree","Acho que é|I think it's","Não tenho certeza|I'm not sure"]],
  [[["**How about** + -ing.",["**How about cleaning** the beach?"]],["**Why don't we** + verb.",["**Why don't we paint** the classrooms?"]],["**Let's** and **Shall we** + verb.",["**Let's order** sandwiches.","**Shall we invite** the sales team?"]]],
   {tips:["Que tal + infinitive is How about + -ing.","After Why don't we, use the base verb.","Vamos…, as a suggestion, is Let's."],tl:[["Que tal mudar a reunião?","How about moving the meeting?"],["Por que a gente não começa às dez?","Why don't we start at ten?"],["Vamos fazer uma pausa.","Let's take a break."]],note:"After “que tal”, Portuguese uses the infinitive: “Que tal mudar…?”. After How about, English uses -ing: How about moving…?"},
   "HOW ABOUT + -ING. The others take the verb with nothing more.","how about,why don't we,let's,shall we",["Que tal mudar|How about moving","Por que a gente não|Why don't we","Vamos|Let's"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'Priya '+r("wants")+' to launch the app in March. “'+y("I think it's")+' a bit early,” you '+r("say")+', and Dylan '+y("agrees")+' with you. She '+r("doesn't want")+' more ads. “'+y("I see your point, but")+' nobody '+r("knows")+' our name yet.”',
  leg:leg("Pink = the other verbs in the story","Yellow = opinions, agreeing and a polite no"),
  rule:"After I think, use a subject and a verb. Agree is a verb, with no am or is.",
  uses:[{n:"Your opinion",v:{s:[["I think","k"],["it","n"],["’s early","v"]],note:"✗ I think is early"},u:"Don’t forget the subject after I think.",e:"I think [it’s] a bit early."},
   {n:"Agree",v:{s:[["I","n"],["agree","v"],["with you","k"]],note:"✗ I’m agree"},u:"It’s a verb. Use with before the person.",e:"Dylan [agrees] **with** me."},
   {n:"A polite no",v:{two:[["too strong","You’re wrong.",0],["polite","I see your point, **but**…",1]]},u:"Show that you understand. Then give your reason.",e:"[I see your point, but] nobody knows our name yet."}],
  pt:"Eu concordo = I agree · Acho que é cedo = I think it's early · Entendo, mas… = I see your point, but…",
  bad:["I'm agree with you.",'I '+y("agree")+' with you.'],
  tip:'“Estou de acordo” has the verb estar, but '+y("agree")+' is already a verb. Say I '+y("agree")+', he '+y("agrees")+' and I '+y("don't agree")+'.',
  qs:[["We all ___ with Marta about the price.",["agree","are agree","agreeing"]],["I think ___ a mistake on page two.",["there's","is","has"]],["Who wants more time before the launch?",["You and Dylan.","Priya and Dylan.","Only Priya."]]],
  ptx:{rule:"Depois de I think, use sujeito e verbo. Agree é verbo, sem am nem is.",n:["A sua opinião","Agree","Um não educado"],u:["Não esqueça o sujeito depois de I think.","É um verbo. Use with antes da pessoa.","Mostre que você entende. Depois dê o seu motivo."],note:["✗ I think is early","✗ I'm agree",null],two:[null,null,["forte demais","educado"]],
   leg:leg("Rosa = os outros verbos da história","Amarelo = opiniões, concordar e um não educado"),
   tip:'“Estou de acordo” tem o verbo estar, mas '+y("agree")+' já é um verbo. Diga I '+y("agree")+', he '+y("agrees")+' e I '+y("don't agree")+'.'}};
 GSL[id][Q]={
  story:'Tom '+r("needs")+' ideas for May. “'+y("How about cleaning")+' the beach?” you '+r("ask")+'. But it often '+r("rains")+', so you '+r("try")+' again: “'+y("Why don't we paint")+' the school?” The children '+r("love")+' purple and orange. “'+y("Let's take")+' sunglasses!”',
  leg:leg("Pink = the verbs in the story","Yellow = suggestions"),
  rule:"Use -ing after How about. Use the base verb after Why don't we, Shall we and Let's.",
  uses:[{n:"How about…?",v:{s:[["How about","k"],["cleaning","v"],["the beach?","n"]],note:"✗ How about to clean"},u:"About is a preposition, so use -ing.",e:"How about [cleaning] the beach?"},
   {n:"Why don’t we…?",v:{s:[["Why don’t we","k"],["paint","v"],["the school?","n"]],note:"✗ Why don’t we to paint"},u:"It’s a suggestion, not a real question about reasons.",e:"Why don’t we [paint] the classrooms?"},
   {n:"Let’s and Shall we",v:{two:[["you suggest","**Let’s** order.",0],["you ask the others","**Shall we** order?",1]]},u:"Let’s is stronger. Shall we asks what people think.",e:"**Shall we** [invite] the sales team?"}],
  pt:"Que tal limpar…? = How about cleaning…? · Por que a gente não pinta…? = Why don't we paint…? · Vamos pedir = Let's order",
  bad:["How about to clean the beach?",'How about '+y("cleaning")+' the beach?'],
  tip:'After “que tal”, Portuguese uses the infinitive: “Que tal limpar…?”. After '+y("How about")+', English uses -ing: How about '+y("cleaning")+'…?',
  qs:[["How about ___ a film tonight?",["watching","to watch","watch"]],["Let's ___ for the next bus.",["wait","to wait","waiting"]],["Why do you suggest sunglasses?",["The colours are very strong.","The beach is very sunny.","The school has big windows."]]],
  ptx:{rule:"Use -ing depois de How about. Use o verbo na forma base depois de Why don't we, Shall we e Let's.",n:["How about…?","Why don't we…?","Let's e Shall we"],u:["About é uma preposição, por isso use -ing.","É uma sugestão, e não uma pergunta sobre motivos.","Let's é mais forte. Shall we pergunta o que os outros acham."],note:["✗ How about to clean","✗ Why don't we to paint",null],two:[null,null,["você sugere","você pergunta aos outros"]],
   leg:leg("Rosa = os verbos da história","Amarelo = sugestões"),
   tip:'Depois de “que tal”, o português usa o infinitivo: “Que tal limpar…?”. Depois de '+y("How about")+', o inglês usa -ing: How about '+y("cleaning")+'…?'}};
 GXWHY[id]=[{x:["I'm agree with you","I think is early"],pt:["[Estou de acordo] com você.","Acho que [é] cedo."],en:["I [agree] with you.","I think [it's] early."],tip:"Agree is already a verb. After I think, you need a subject."},
  {x:["How about move the meeting?"],pt:["Que tal [mudar] a reunião?","Por que a gente não [começa] às dez?"],en:["How about [moving] the meeting?","Why don't we [start] at ten?"],tip:"Use -ing after How about and the base verb after Why don't we."}];
 XB1.out(id,["How about ___ sandwiches?","Why don't we ___ the head teacher?","I ___ to send the plan on Friday.","I ___ with Tom. The school is a great idea."]);
 m.build=["I agree with you about the date.","I don't think it's a problem.","What does your team think?","In my opinion, the room is too small."];
 m.quiz=m.quiz.filter(function(x){return /about the deadline|not ___ that's/.test(x[0])}).concat([["I think ___ the best photo of the three.",["it's","is","it"],"After I think, you need a subject and a verb: it's."],["My coworkers ___ think the uniform is comfortable.",["don't","aren't","not"],"Think is a verb, so use don't."]],m.quiz.filter(function(x){return /to Friday|short break/.test(x[0])}),[["Let's ___ the chairs in a circle.",["put","to put","putting"],"After Let's, use the base verb."]],m.quiz.filter(function(x){return /send the report|Sorry to|a decision|the minutes/.test(x[0])}));
 m.quiz.forEach(function(x){if(/about the deadline/.test(x[0]))x[2]="Agree is a verb, so there's no am before it.";if(/to Friday/.test(x[0]))x[2]="After How about, use -ing.";if(/short break/.test(x[0]))x[2]="After Why don't we, use the base verb.";if(/not ___ that's/.test(x[0]))x[2]="I'm not sure is a polite way to disagree.";if(/a decision/.test(x[0])){x[1]=["make","do","have"];x[2]="Say make a decision."}if(/send the report/.test(x[0]))x[2]="For a plan, use am, is or are + going to + verb.";if(/Sorry to/.test(x[0]))x[2]="Say Sorry to interrupt before you speak in the middle of a meeting.";if(/the minutes/.test(x[0]))x[2]="Say take the minutes. They are the written notes of a meeting."});
 CAN[id]="give your opinion, agree and disagree politely, and make suggestions in a meeting";
})();

/* ---------- Our planet: 1 cause and result · 2 environment nouns ---------- */
(function(){
 var id="planet",m=mod(id),I=INPUT2[id],A="Cause and result: If we…, we'll…",Q="Environment nouns: uncountable and no article",y=XB1.y,r=XB1.r,leg=XB1.leg;
 m.g="Cause and result: If we…, we'll… · Nouns with no plural and no article: pollution, waste, nature, energy";
 m.sit.pic="🥤🗑️🚰";
 m.sit.turns=[["So, what's the biggest problem at our school?",["Plastic. If we don't stop now, it'll get worse.","Plastic. If we won't stop now, it gets worse.","Plastic. If we don't stop now, it getting worse."],"After if, use the present. Use will in the result: it'll get worse."],
  ["Interesting. What can we do about it?",["If we use our own bottles, we'll save a lot of plastic.","If we will use our own bottles, we save a lot of plastic.","If we use our own bottles, we'll to save a lot of plastic."],"Use if + present, and then will + verb."],
  ["Good idea. And what if students forget their bottles?",["If they forget, they'll use the fountain.","If they'll forget, they'll use the fountain.","If they forget, they using the fountain."],"Never use will after if: If they forget, they'll use…"],
  ["And if the head teacher says no?",["If she says no, we'll try again.","If she say no, we'll try again.","If she will say no, we'll try again."],"With she, the present needs -s: if she says no."]];
 I.grN=1;
 I.conv=[
  ["them","OK, group three. What's the biggest environmental problem at our school?","Certo, grupo três. Qual é o maior problema ambiental da nossa escola?"],
  ["me","Plastic! We looked in the bins after lunch on Monday. They were full of bottles and cups.","O plástico! Olhamos nas lixeiras depois do almoço na segunda. Estavam cheias de garrafas e copos."],
  ["them","Well done. So what can we do about it?","Muito bem. Então, o que podemos fazer?"],
  ["me","**If** we **bring** our own bottles, we**'ll save** about six hundred plastic ones a week.","Se trouxermos as nossas garrafas, vamos economizar umas seiscentas de plástico por semana."],
  ["them","Good. But **if** students **forget** their bottle, they**'ll buy** water anyway.","Bom. Mas, se os alunos esquecerem a garrafa, vão comprar água do mesmo jeito."],
  ["me","That's why we want a water fountain. **If** the water **is** cold and free, everybody **will use** it.","É por isso que queremos um bebedouro. Se a água for gelada e de graça, todo mundo vai usar."],
  ["them","And what **will** you **do if** the head teacher **says** no?","E o que vocês vão fazer se a diretora disser não?"],
  ["me","**If** she **says** no, we**'ll show** her the photos of the bins. They're horrible!","Se ela disser não, vamos mostrar as fotos das lixeiras. São horríveis!"],
  ["them","Ha ha! And what are you going to do first?","Haha! E o que vocês vão fazer primeiro?"],
  ["me","We're going to put a recycling bin in every classroom next week.","Vamos colocar uma lixeira de reciclagem em cada sala na semana que vem."],
  ["them","Great work! **If** you **need** help, I**'ll be** in room nine after school.","Ótimo trabalho! Se precisarem de ajuda, vou estar na sala nove depois da aula."],
  ["me","Thanks, Ms Ward! Um… is that a plastic cup on your desk?","Obrigado(a), Ms Ward! Hum… isso na sua mesa é um copo de plástico?"],
  ["them","Oh dear! You're right. I always leave my mug at home.","Ai, meu Deus! É verdade. Eu sempre esqueço a minha caneca em casa."],
  ["me","Then here's our first rule. **If** you **forget** it again, you**'ll wash** ours for a week!","Então aqui vai a nossa primeira regra. Se a senhora esquecer de novo, vai lavar as nossas por uma semana!"]];
 I.brk=[0,4,8,11];I.ans=[-1,1,5,12];
 I.convQs=[
  ["What is the conversation mainly about?",["Students' ideas for a greener school.","A teacher's lesson about clean water.","Complaints about the school's lunches."],"gist","The group explains a problem with plastic and what they want to do."],
  ["How did the group find the problem?",["They checked the school's rubbish.","They asked people in the canteen.","They read an article about plastic."],"paraphrase","They looked in the bins after lunch."],
  ["How will the fountain help?",["Students won't need to buy water.","The canteen will sell more bottles.","The bins will be easier to clean."],"inference","If the water is cold and free, everybody will use it."],
  ["Why does Ms Ward say “Oh dear!”?",["She's part of the problem too.","She's broken her favourite mug.","She's lost the photos of the bins."],"inference","The group wants less plastic, and there's a plastic cup on her desk."]];
 I.text.body="Last term, a group of Year 9 students decided to fight plastic waste at our school. First, they counted the bottles in the bins: more than 600 a week! Then they asked the head teacher for a water fountain, and every student received a free reusable bottle. “We told everyone: **if** we **stop** buying bottles, we**'ll cut** our rubbish in half,” says one of the students. They were right. After two months, there is much less plastic in the bins, and the school spends less money on cleaning. The group's next project is energy, and they have big plans. “**If** we **turn** off the lights, the school **will save** money. And **if** it **works** here, other schools **will copy** us!”";
 I.text.pt="No último período, um grupo de alunos do 9º ano decidiu combater o lixo plástico na nossa escola. Primeiro, contaram as garrafas nas lixeiras: mais de 600 por semana! Depois pediram um bebedouro à diretora, e cada aluno recebeu uma garrafa reutilizável de graça. “Dissemos a todo mundo: se pararmos de comprar garrafas, vamos cortar o nosso lixo pela metade”, diz um dos alunos. Eles tinham razão. Depois de dois meses, há muito menos plástico nas lixeiras, e a escola gasta menos com limpeza. O próximo projeto do grupo é a energia, e os planos são grandes. “Se apagarmos as luzes, a escola vai economizar. E, se funcionar aqui, outras escolas vão copiar a gente!”";
 I.textQs=[
  ["What is the article mainly about?",["Students who cut their school's rubbish.","Schools that copied a good idea.","A new way to make water bottles."],"gist","The students cut the plastic waste in half."],
  ["“They were right” means that…",["their idea worked","the teacher agreed with them","they counted the bottles well"],"vocab","They wanted to cut the rubbish in half, and it happened."],
  ["Why does the school spend less on cleaning now?",["There's less rubbish to collect.","The students clean the classrooms.","The school buys cheaper bins."],"inference","There is much less plastic in the bins."],
  ["Every student had to buy a reusable bottle.",["False","True","The text doesn't say"],"tfng","They received it free."],
  ["How does the newsletter feel about the group?",["Proud of what they did.","Worried about their next plan.","Surprised that they need money."],"feeling","It says that they were right, and it shows their good results."]];
 I.l2={who:"Teacher",name:"Ms Ward",
  sit:{t:"Switch-off Week",en:"A month later, there are recycling bins in every classroom. Your group meets Ms Ward again to plan the next project: saving energy at school.",pt:"Um mês depois, há lixeiras de reciclagem em todas as salas. O seu grupo encontra a Ms Ward de novo para planejar o próximo projeto: economizar energia na escola.",pic:"💡🔌🌱"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["If it ___ tonight, I won't water the garden.",["rains","will rain","rained"],"recall","After if, use the present: If it rains…"],
   ["If you leave the fridge open, the milk ___ bad.",["will go","will goes","going"],"recall","In the result, use will and the base verb."],
   ["We'll walk to the beach if it ___ too windy.",["isn't","won't be","not is"],"recall","If can also come in the middle. After it, use the present."],
   ["What ___ if nobody helps us?",["will you do","you will do","do you will"],"recall","In a question, will comes before you."]],
  conv:[
   ["them","Hello, group three! The recycling bins look great. Are people using them?","Olá, grupo três! As lixeiras de reciclagem estão ótimas. O pessoal está usando?"],
   ["me","Yes! There's much **less rubbish** on the floor now.","Sim! Tem muito menos lixo no chão agora."],
   ["them","Fantastic. So, what's your next project?","Fantástico. Então, qual é o próximo projeto de vocês?"],
   ["me","**Energy**. The school uses **too much electricity**, so we want to have a Switch-off Week.","Energia. A escola usa eletricidade demais, então queremos fazer uma Semana do Desligar."],
   ["them","A Switch-off Week? What's that?","Uma Semana do Desligar? O que é isso?"],
   ["me","For five days, we turn off the lights and the computers as soon as we leave a room.","Durante cinco dias, desligamos as luzes e os computadores assim que saímos de uma sala."],
   ["them","I like it. But people forget things!","Gostei. Mas as pessoas esquecem!"],
   ["me","That's why we're making stickers. They give **good advice** in three words: “Turn me off!”","É por isso que estamos fazendo adesivos. Eles dão um bom conselho em três palavras: “Turn me off!” (me desligue)."],
   ["them","Clever! And how will you check the results?","Esperto! E como vocês vão conferir os resultados?"],
   ["me","The caretaker is going to give us **some information** about the electricity every Friday.","O zelador vai nos dar algumas informações sobre a eletricidade toda sexta."],
   ["them","Good. And if the school saves **money**, what will you do with it?","Bom. E, se a escola economizar dinheiro, o que vocês vão fazer com ele?"],
   ["me","We'll buy plants for every classroom. People work better when they're close to **nature**.","Vamos comprar plantas para todas as salas. As pessoas trabalham melhor quando estão perto da natureza."],
   ["them","I love that. And I have **some news**. The head teacher wants to join your group!","Adorei. E tenho uma novidade. A diretora quer entrar no grupo de vocês!"],
   ["me","That's **great news**! We'll put the first sticker in her office. Her lights are always on!","Que notícia ótima! Vamos colocar o primeiro adesivo na sala dela. As luzes de lá estão sempre acesas!"]],
  brk:[0,4,8,12],ans:[-1,1,7,11],
  convQs:[
   ["What are you and Ms Ward doing?",["Planning a week to save power.","Choosing new lights for the school.","Counting the bins in the classrooms."],"gist","You explain how Switch-off Week will work."],
   ["What has changed at the school?",["It's cleaner than it was before.","It uses less electricity than before.","It has fewer recycling bins now."],"paraphrase","There's much less rubbish on the floor."],
   ["What are the stickers for?",["To remind people to do something.","To make the classrooms prettier.","To show which computers are broken."],"inference","People forget things, so the stickers tell them to turn off the lights."],
   ["What will happen if the project works?",["The classrooms will have more plants.","The caretaker will earn more money.","The lessons will be in the garden."],"inference","You'll use the money that the school saves to buy plants."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: a green project",prodTitle:["Plan a green project","Planeje um projeto verde"],
  prodIntro:["Think of your home, your street, your school or your work. What would you like to change? Write 3 sentences.","Pense na sua casa, na sua rua, na sua escola ou no seu trabalho. O que você gostaria de mudar? Escreva 3 frases."],
  prodDone:["Real task: you planned a green project","Tarefa real: você planejou um projeto verde"],prodUnit:["sentences","frases"],
  prod:[["The problem, with too much or a lot of (plastic, noise, rubbish, energy…)","O problema, com too much ou a lot of (plastic, noise, rubbish, energy…)","There's too much rubbish in my street."],
   ["What you need, with some (information, advice, help, money…)","Do que você precisa, com some (information, advice, help, money…)","We need some information about recycling."],
   ["Why it's important, with nature, the environment or the planet","Por que é importante, com nature, the environment ou the planet","I want to protect nature."]],
  need:[["\\b(rubbish|trash|garbage|litter|waste|plastic|pollution|energy|electricity|power|water|noise|traffic|food|paper|smoke|glass|metal|gas|oil|petrol|fuel|air|dust|packaging|wood|furniture|clothing|heat|dirt|mud|time|money)\\b","Use too much or a lot of with an uncountable noun: There's too much rubbish in my street.","Use too much ou a lot of com um substantivo incontável: There's too much rubbish in my street."],
   ["\\b(information|advice|help|money|time|equipment|paper|space|paint|support|soil|earth|wood|water|news|work|research|energy|food|material|permission|knowledge|experience|plastic|furniture|glass|land|training|publicity|advertising|electricity|fun|luck)\\b","Use some with an uncountable noun: We need some information about recycling.","Use some com um substantivo incontável: We need some information about recycling."],
   ["\\bnature\\b|\\bplanet\\b|\\benvironment\\b|\\bwildlife\\b|\\bclimate change\\b|\\bpollution\\b|\\b(the|our|this|my)\\s+(\\w+\\s+)?(environment|planet|sea|ocean|climate|air|world|forests?|rivers?|earth|city|town|animals?|rainforest|amazon)\\b","Use nature with no the, or the environment: I want to protect nature.","Use nature sem the, ou the environment: I want to protect nature."]],
  checks:[["\\bthe nature\\b(?!\\s+(reserve|park|of))","Say nature, with no the: I want to protect nature.","Diga nature, sem the: I want to protect nature."],
   ["\\b(energies|pollutions|rubbishes|informations|electricities|advices|equipments|trashes|garbages|furnitures|natures|researches)\\b","These nouns have no plural: information, rubbish, energy.","Esses substantivos não têm plural: information, rubbish, energy."],
   ["\\ban?\\s+(pollution|rubbish|information|electricity|advice|energy|equipment|waste|news|furniture)\\b(?!\\s+(bin|bag|company|sign|drink|plan|project|desk|problem|bill|lorry|truck|room|website|of|source|crisis|centre|center|point|board|story|article|channel|programme|collection|system|meter|group|poster|campaign|week|day)\\b)","Don't use a or an with uncountable nouns: some information, a lot of pollution.","Não use a ou an com incontáveis: some information, a lot of pollution."],
   ["\\b(many|few|fewer)\\s+(rubbish|trash|waste|plastic|pollution|energy|electricity|water|noise|traffic|food|information|advice|money)\\b(?!\\s+(?!is\\b|was\\b|has\\b|this\\b)\\w+s\\b)","With uncountable nouns, use much, little or less: too much noise, less plastic.","Com incontáveis, use much, little ou less: too much noise, less plastic."],
   ["\\bprotect\\s+(environment|planet)\\b|\\bfor\\s+(environment|planet)\\b","Say the environment and the planet, with the.","Diga the environment e the planet, com the."]],
  prac:[
   ["There's too much ___ in the river after the festival.",["rubbish","rubbishes","a rubbish"],"grammar","Rubbish is uncountable, so it has no plural and no a."],
   ["Could you give me some ___ about solar power?",["advice","advices","an advice"],"grammar","Advice is uncountable: some advice."],
   ["My children love walking in the woods. They love ___.",["nature","the nature","a nature"],"grammar","Nature in general has no article."],
   ["The news about the whales ___ wonderful.",["is","are","were"],"grammar","News ends in -s, but it's uncountable: the news is…"],
   ["Electric buses are better for ___.",["the environment","environment","an environment"],"grammar","There is only one, so say the environment."],
   ["We'll plant the trees as soon as the rain ___.",["stops","will stop","stopped"],"grammar","After as soon as, use the present for the future."],
   ["If everyone ___ off one light, we'll save a lot.",["turns","will turn","turn"],"grammar","After if, use the present. With everyone, add -s."]],
  cans:[["I can talk about environmental problems: The school uses too much electricity.","Eu sei falar de problemas ambientais: The school uses too much electricity."],["I can use nouns that have no plural: some information, good advice, less rubbish.","Eu sei usar substantivos que não têm plural: some information, good advice, less rubbish."],["I can say nature and the environment correctly: I want to protect nature.","Eu sei usar nature e the environment do jeito certo: I want to protect nature."]]};
 I.l2.nuEx[Q]=["There's much less rubbish on the floor now.","They give good advice in three words.","People work better when they're close to nature."];
 GRSET(id,A,{use:"Use the first conditional to talk about a real result in the future. Use if and the present simple, and then will and the verb. Never use will after if.",pt:"Use o first conditional para falar de um resultado real no futuro: if + presente, will + verbo. If we use less plastic, we'll save money = Se usarmos menos plástico, vamos economizar. Nunca use will depois de if. Com if no meio da frase, não há vírgula.",
  form:[["if first","If we bring our own bottles, we'll save plastic."],["if in the middle","We'll show her the photos if she says no."],["negative","If it isn't free, people won't use it."],["question","What will you do if she says no?"],["✗","If we will recycle, we'll save energy."]],ex:["If the water is free, everybody will use it.","If you need help, I'll be in room nine."],bad:["If we will recycle, we will save energy.","If we recycle, we will save energy."]});
 GRSET(id,Q,{use:"Many environment words are uncountable: pollution, waste, rubbish, energy, electricity, information, advice, news. They have no plural and no a or an. Nature in general has no the, but say the environment and the planet.",pt:"Muitas palavras deste tema são incontáveis: pollution, waste, rubbish, energy, information, advice, news. Elas não têm plural nem a/an: some information, e não informations. A natureza em geral = nature, sem the. Mas diga the environment e the planet.",
  form:[["no plural, no a","There's less rubbish on the floor."],["how much","The school uses too much electricity."],["is, not are","The news is great."],["no the","People work better when they're close to nature."],["with the","We want to protect the environment and the planet."]],ex:["They give good advice.","He's going to give us some information."],bad:["We need to protect the nature.","We need to protect nature."]});
 GR[id].qc=[["If we ___ trees, the city will be cooler.",["plant","will plant","planted"]],["The fish ___ if the water gets too warm.",["won't survive","don't will survive","won't to survive"]],["There's too much ___ here.",["rubbish","rubbishes","a rubbish"]],["Photos of ___ help me to relax.",["nature","the nature","a nature"]]];
 XB1.par(id,[
  [[["**if + present, will + verb**.",["**If** we **bring** bottles, we**'ll save** plastic."]],["**if** in the middle, with no comma.",["We**'ll show** her the photos **if** she **says** no."]],["**question**: will goes before the person.",["What **will** you **do if** she **says** no?"]]],
   {tips:["After if, use the present, never will.","Use will or won't in the result.","Economizar energia is save energy."],tl:[["Se a gente reciclar, vamos economizar energia.","If we recycle, we'll save energy."],["Se não chover, as plantas vão morrer.","If it doesn't rain, the plants will die."],["O que você vai fazer se ela disser não?","What will you do if she says no?"]],note:"After “se”, Portuguese uses a special form: “se a gente reciclar”. English uses the present simple: If we recycle."},
   "IF takes the present. WILL stays on the other side.","if,will,'ll,won't",["Se a gente reciclar|If we recycle","vamos economizar|we'll save","vai fazer|will,do"]],
  [[["**No plural, no a**: pollution, waste, information, advice.",["**some information**, **less rubbish**"]],["**Nature** with no the.",["I want to protect **nature**."]],["**the** environment, **the** planet.",["Plastic is bad for **the environment**."]]],
   {tips:["Informações is information, with no -s.","A natureza is nature, with no the.","News takes is: The news is good."],tl:[["A natureza está em perigo.","Nature is in danger."],["Preciso de umas informações.","I need some information."],["Um conselho: apague a luz.","Some advice: turn off the light."],["Precisamos proteger o meio ambiente.","We need to protect the environment."]],note:"Portuguese says “a natureza” and “informações”. English says nature, with no article, and information, with no plural."},
   "NATURE has no THE. INFORMATION has no -S.","pollution,waste,energy,information,advice,news,nature,the environment",["A natureza|Nature","umas informações|some information","Um conselho|Some advice","o meio ambiente|the environment"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'The bins at school '+r("are")+' full of plastic. “'+y("If")+' we '+y("bring")+' our own bottles, we'+y("'ll save")+' six hundred a week,” you '+r("say")+'. And the head teacher? “'+y("If")+' she '+y("says")+' no, we'+y("'ll show")+' her the photos!”',
  leg:leg("Pink = the other verbs in the story","Yellow = if + present, and the result with will"),
  rule:"Use if + present for the action, and will + verb for its result in the future.",
  uses:[{n:"Action and result",v:{s:[["If we bring bottles,","k"],["we’ll save plastic.","v"]],ar:1},u:"It’s possible, and this will be the result.",e:"If we [bring] our own bottles, we[’ll save] plastic."},
   {n:"If in the middle",v:{s:[["We’ll save plastic","v"],["if we bring bottles.","k"]],note:"no comma"},u:"The result can come first. The verbs don’t change.",e:"We[’ll show] her the photos if she [says] no."},
   {n:"Questions",v:{s:[["What will","k"],["you","n"],["do if…?","v"]],note:"✗ What you will do"},u:"Put will before the person.",e:"What [will] you [do] if she [says] no?"}],
  pt:"Se trouxermos garrafas, vamos economizar = If we bring bottles, we'll save · se ela disser não = if she says no",
  bad:["If we will recycle, we'll save energy.",'If we '+y("recycle")+', we\'ll save energy.'],
  tip:'After “se”, Portuguese changes the verb: “se ela disser”, “se for”. English is easier. Use the present: if she '+y("says")+', if it '+y("is")+'.',
  qs:[["If the river ___ too high, they'll close the bridge.",["gets","will get","got"]],["We ___ the beach party if it rains all day.",["won't have","don't will have","won't having"]],["What will you do if the head teacher doesn't agree?",["Show her some pictures.","Buy six hundred bottles.","Take the bins to her office."]]],
  ptx:{rule:"Use if + presente para a ação, e will + verbo para o resultado no futuro.",n:["Ação e resultado","If no meio","Perguntas"],u:["É possível, e este vai ser o resultado.","O resultado pode vir primeiro. Os verbos não mudam.","Ponha will antes da pessoa."],note:[null,"sem vírgula","✗ What you will do"],
   leg:leg("Rosa = os outros verbos da história","Amarelo = if + presente, e o resultado com will"),
   tip:'Depois de “se”, o português muda o verbo: “se ela disser”, “se for”. O inglês é mais fácil. Use o presente: if she '+y("says")+', if it '+y("is")+'.'}};
 GSL[id][Q]={
  story:'The school '+r("uses")+' '+y("too much electricity")+', so your group '+r("is planning")+' a Switch-off Week. Your stickers '+r("give")+' '+y("good advice")+', and the caretaker '+r("has")+' '+y("some information")+' for you. With the '+y("money")+', you\'ll buy plants, because people '+r("need")+' '+y("nature")+'.',
  leg:leg("Pink = the verbs in the story","Yellow = nouns with no plural"),
  rule:"Uncountable nouns have no plural and no a or an. Use much, some or less before them.",
  uses:[{n:"No -s and no a",v:{two:[["✗","an advice, informations",0],["✓","**some** advice, **some** information",1]]},u:"Use some, much, less or a lot of.",e:"He’ll give us [some information] every Friday."},
   {n:"With the verb",v:{s:[["The news","n"],["is","v"],["great!","k"]],note:"✗ The news are"},u:"The verb is always singular, even with news.",e:"The [news is] great!"},
   {n:"The or nothing?",v:{two:[["in general","love **nature**",1],["only one","**the** environment, **the** planet",1]]},u:"Nature in general has no the.",e:"We want to protect [nature] and [the environment]."}],
  pt:"a natureza = nature · informações = information · um conselho = some advice, a piece of advice · o meio ambiente = the environment",
  bad:["We need informations about the nature.",'We need '+y("information")+' about '+y("nature")+'.'],
  tip:'In Portuguese, you can count “um conselho” and “duas informações”. In English, you can\'t. Say '+y("some advice")+' or '+y("a piece of advice")+'.',
  qs:[["How much ___ does this old oven use?",["energy","energies","an energy"]],["The information on the poster ___ wrong.",["is","are","were"]],["Who will tell the group about the electricity?",["The caretaker.","The head teacher.","Ms Ward."]]],
  ptx:{rule:"Substantivos incontáveis não têm plural nem a ou an. Use much, some ou less antes deles.",n:["Sem -s e sem a","Com o verbo","The ou nada?"],u:["Use some, much, less ou a lot of.","O verbo é sempre singular, até com news.","A natureza em geral não leva the."],note:[null,"✗ The news are",null],two:[null,null,["em geral","só existe um"]],
   leg:leg("Rosa = os verbos da história","Amarelo = substantivos sem plural"),
   tip:'Em português, dá para contar “um conselho” e “duas informações”. Em inglês, não. Diga '+y("some advice")+' ou '+y("a piece of advice")+'.'}};
 GXWHY[id]=[{x:["If we will recycle, we'll economize energy"],pt:["Se a gente [reciclar], vamos [economizar] energia."],en:["If we [recycle], we'll [save] energy.","[Save] water!"],tip:"After if, use the present. Economizar is save."},
  {x:["The nature is in danger","I need informations"],pt:["[A natureza] está em perigo.","Preciso de [informações]."],en:["[Nature] is in danger.","I need some [information]."],tip:"Nature has no the, and information has no plural."}];
 XB1.out(id,["If everyone ___ off the lights, we'll save a lot of energy.","If we use less electricity, the school ___ money.","We need some ___ about the costs for the head teacher.","There's much less ___ in the normal bins now.","What will we do if the plan ___?","There are too many plastics in the sea.","Wind power is a ___ energy."]);
 BK[id].g.push("Wind power is ___ energy.|renewable|recyclable|renewing");
 XB1.opt(id,"Which sentence is correct?","There's too much plastic in the sea.",["There are too much plastic in the sea.","There's too many plastic in the sea."]);
 XB1.opt(id,"There's too much ___ in the air.","pollution",["pollutions","a pollution"]);
 XB1.opt(id,"If it doesn't rain soon, the plants ___.","will die",["will dying","would die"]);
 XB1.opt(id,"Put the cans in the recycling ___.","bin",["pan","vase"]);XB1.opt(id,"Plastic bottles go in the recycling ___.","bin",["pan","vase"]);
 m.speed.push(["There are too much noise in this street.",0,"There is too much noise in this street."]);
 m.build=["If we recycle more, we will save energy.","If the shop closes, we'll buy food online.","Will you help me if I plant tomatoes?","The birds won't sing if the cat is there."];
 m.quiz=m.quiz.filter(function(x){return /more trees|rain soon/.test(x[0])}).concat([["The lake ___ clean if the factory closes.",["will be","will","be"],"In the result, use will and be before the adjective."],["What will the animals eat if the winter ___ too long?",["is","will be","was"],"After if, use the present."]],m.quiz.filter(function(x){return /protect ___|too much ___ in big|lot of ___/.test(x[0])}),[["I have good ___ about the turtles!",["news","a news","newses"],"News is uncountable: good news, with no a."]],m.quiz.filter(function(x){return /energy and turn|recycling ___|are ___ energy/.test(x[0])}));
 m.quiz.forEach(function(x){if(/more trees/.test(x[0]))x[2]="After if, use the present: If we plant…";if(/rain soon/.test(x[0]))x[2]="It's a real result in the future, so use will and the base verb.";if(/protect ___/.test(x[0]))x[2]="Nature in general has no article.";if(/too much ___ in big/.test(x[0]))x[2]="Pollution is uncountable, so it has no plural and no a.";
  if(/throw away a lot of/.test(x[0])){x[0]="We throw away too much ___.";x[2]="Food in general is uncountable, so use much and no plural."}if(/energy and turn/.test(x[0]))x[2]="Say save energy, save water and save money.";if(/recycling ___/.test(x[0]))x[2]="You put rubbish in a bin.";if(/are ___ energy/.test(x[0]))x[2]="Renewable energy comes from the sun, the wind or water. It doesn't run out."});
 EXP[id]=["c|That's why…|for this reason|É por isso que…|The water isn't free. That's why people buy bottles.","c|anyway|it makes no difference|mesmo assim, de qualquer jeito|It was raining, but we went anyway.","c|Oh dear!|you say this when something is wrong|Ai, meu Deus!|Oh dear! I've lost my keys."].concat(EXP[id].filter(function(x){return !/reusable bag|climate change\||cut down/.test(x)}));
 CAN[id]="explain the results of our actions on the environment and plan a green project";
})();
