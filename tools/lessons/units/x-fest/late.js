/* Fun modules (08/12): Halloween, Christmas and 15 anos, one point per lesson */
var XF={y:function(s){return '<b class="gsy">'+s+'</b>'},r:function(s){return '<b class="gsr">'+s+'</b>'},
 leg:function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
 past:"\\b(\\w+ed|was|were|did|didn't|went|said|told|met|saw|had|got|gave|took|came|became|began|sat|spoke|thought|found|left|made|knew|fell|felt|ran|ate|drank|bought|brought|paid|heard|lost|broke|wrote|put|sent|sang|stood|held|kept|won|drove|forgot|understood|hit|cut|caught|rang|flew|threw|woke|hid|wore|slept|rode|swam|stole|bit|blew|shook|shut|hurt|lit|froze|read|let|grew|built|spent|set|stuck|taught|drew|chose|rose|sank|lay|burnt)\\b",
 /* par = [uses,gx,hook,kw,hlt] of each point, in the order of GR */
 par:function(id,P){[USES,GX,HOOK,KW,HLT].forEach(function(o,k){o[id]=P.map(function(p){return p[k]})})},
 out:function(id,re){var f=function(a){if(a)for(var i=a.length-1;i>=0;i--)if(re.test(typeof a[i]==="string"?a[i]:JSON.stringify(a[i])))a.splice(i,1)},m=mod(id);
  Object.keys(LSNX).forEach(function(n){var S=LSNX[n][id];if(S)["q","z","b"].forEach(function(k){f(S[k])})});Object.keys(BK[id]).forEach(function(k){f(BK[id][k])});f(ZAPX[id]);f(XQ[id]);f(m.raceX);f(m.quiz)}};

/* ---------- Halloween (A2): 1 past simple · 2 past continuous ---------- */
(function(){
 var id="halloween",m=mod(id),I=INPUT2[id],A="Past simple: finished actions",Q="Past continuous: was / were + -ing",y=XF.y,r=XF.r,leg=XF.leg;
 m.sit.pic="🎃🍬🚪";
 m.sit.pt="É 31 de outubro, e você está visitando amigos nos EUA. Você sai para pedir doces com os filhos deles e bate na porta de uma vizinha.";
 I.grN=1;
 I.conv=[
  ["them","Well, hello there! What do we say?","Ora, olá! O que é que a gente diz?"],
  ["me","Trick or treat! Happy Halloween!","Gostosuras ou travessuras! Feliz Halloween!"],
  ["them","Happy Halloween! Great costumes! **Did** you **make** them?","Feliz Halloween! Que fantasias ótimas! Foram vocês que fizeram?"],
  ["me","Yes, we **made** them last night. We **finished** at ten o'clock!","Sim, fizemos ontem à noite. Terminamos às dez!"],
  ["them","Wow! Are you from around here? I **didn't see** you last year.","Nossa! Você é daqui? Não vi você no ano passado."],
  ["me","No, I'm from Brazil. I'm visiting my friends next door this week.","Não, eu sou do Brasil. Estou visitando os meus amigos aqui do lado esta semana."],
  ["them","How nice! Do you have Halloween in Brazil?","Que legal! Vocês têm Halloween no Brasil?"],
  ["me","Not really. Some schools have parties, but I **didn't go** trick-or-treating as a child.","Não muito. Algumas escolas fazem festa, mas eu não saía pedindo doces quando era criança."],
  ["them","Well, now you can! **Did** you **see** the big pumpkin at number 12?","Bom, agora você pode! Você viu a abóbora grande no número 12?"],
  ["me","Yes! Its eyes **lit up**, and the kids **screamed**!","Vi! Os olhos dela acenderam, e as crianças gritaram!"],
  ["them","Ha ha! That's Mr Lopez. Last year he **wore** a mask, and a little boy **cried** and **ran** home!","Haha! Isso é coisa do Sr. Lopez. No ano passado ele usou uma máscara, e um menininho chorou e correu para casa!"],
  ["me","Oh no! Poor boy! What **did** Mr Lopez **do**?","Ah, não! Coitadinho! O que o Sr. Lopez fez?"],
  ["them","He **felt** terrible, so he **gave** the boy a giant chocolate bar. Here, take some candy!","Ele se sentiu péssimo, então deu uma barra de chocolate gigante para o menino. Tomem, peguem uns doces!"],
  ["me","Thank you so much! Have a great night!","Muito obrigado(a)! Tenha uma ótima noite!"]];
 I.brk=[0,4,8,11];I.ans=[-1,3,5,12];
 I.convQs=[
  ["What is happening in this conversation?",["A neighbour is giving sweets to visitors.","A neighbour is making costumes with children.","Some neighbours are planning a party."],"gist","It's Halloween. You knock on the door, say “Trick or treat!” and get candy."],
  ["What did you do the night before?",["You worked on the costumes.","You went to a costume party.","You bought clothes in a shop."],"paraphrase","You made the costumes, and you finished at ten o'clock."],
  ["Mrs Carter knows you from last year.",["False","True","The text doesn't say"],"tfng","She didn't see you last year, and she asks if you are from around here."],
  ["Why did the boy get chocolate from Mr Lopez?",["Mr Lopez wanted to say sorry.","The boy's costume was the best.","The boy said “Trick or treat!”."],"inference","The boy ran home because of the mask, and Mr Lopez felt terrible."]];
 I.text.body="Dear diary, tonight I **went** trick-or-treating for the first time! I **was** a bit nervous, but it **was** so much fun. The streets **were** full of witches, ghosts and superheroes. On Maple Street it **started** to rain, so we **ran** under a big tree and **laughed** a lot. One woman **had** a giant pumpkin costume. She **gave** us apples, not candy, and the kids **weren't** happy! We **got** home at ten. I **ate** my last chocolate, and then my phone **rang**. It **was** my mum in Brazil: “So, **did** you **like** Halloween?” Of course I **did**!";
 I.text.pt="Querido diário, hoje à noite eu saí pedindo doces pela primeira vez! Fiquei com um friozinho na barriga, mas foi muito divertido. As ruas estavam cheias de bruxas, fantasmas e super-heróis. Na Maple Street começou a chover, então corremos para baixo de uma árvore grande e rimos muito. Uma mulher tinha uma fantasia de abóbora gigante. Ela nos deu maçãs, e não doces, e as crianças não ficaram felizes! Chegamos em casa às nove. Comi o meu último chocolate, e aí o meu celular tocou. Era a minha mãe, do Brasil: “E aí, gostou do Halloween?” Claro que gostei!";
 I.textQs=[
  ["What is the diary about?",["A new experience in another country.","A Halloween party at a school in Brazil.","A rainy night when the writer got lost."],"gist","It's the writer's first trick-or-treating, far from home."],
  ["Why did they stand under a tree?",["Because of the weather.","Because a ghost was behind them.","Because it was time to eat."],"inference","It started to rain, so they ran under the tree."],
  ["The children wanted sweets from the pumpkin woman.",["True","False","The text doesn't say"],"tfng","She gave them apples, not candy, and they weren't happy."],
  ["How did the writer feel at the end of the night?",["Glad about the new experience.","Sorry about the apples.","Sad and far from family."],"feeling","“Of course I did!” means that the writer really liked Halloween."]];
 I.l2={who:"Neighbour",name:"Mrs Carter",
  sit:{t:"The morning after",en:"The next morning, you meet Mrs Carter in the street. She heard a scream last night, and she wants to know what happened.",pt:"Na manhã seguinte, você encontra a Mrs Carter na rua. Ela ouviu um grito ontem à noite e quer saber o que aconteceu.",pic:"🐈‍⬛🍬😱"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["We ___ a pumpkin soup last weekend.",["made","maked","make"],"recall","The past of make is made."],
   ["Where ___ your costume?",["did you buy","you bought","did you bought"],"recall","In a question, use did + you + the base verb: did you buy."],
   ["I ___ any candy yesterday.",["didn't eat","didn't ate","not ate"],"recall","After didn't, use the base verb: didn't eat."],
   ["The dog ___ my sandwich last night!",["took","taked","takes"],"recall","The past of take is took."]],
  conv:[
   ["them","Good morning! I heard a scream at nine. What **were** you **doing**?","Bom dia! Ouvi um grito às nove. O que vocês estavam fazendo?"],
   ["me","Sorry! That was my friend. We **were waiting** at Mrs Kim's door.","Desculpe! Foi a minha amiga. Nós estávamos esperando na porta da Mrs Kim."],
   ["them","And what happened?","E o que aconteceu?"],
   ["me","Her black cat jumped out! I dropped my bag, and all my candy fell on the ground.","A gata preta dela pulou na nossa frente! Derrubei a sacola, e os doces caíram no chão."],
   ["them","Oh no! Did you lose it?","Ah, não! Você perdeu tudo?"],
   ["me","No, but when I turned around, the cat **was sitting** on it!","Não, mas quando me virei, a gata estava sentada em cima!"],
   ["them","Ha ha! That's Pepper! **Was** she **wearing** her little witch hat?","Haha! É a Pepper! Ela estava usando o chapeuzinho de bruxa dela?"],
   ["me","Yes! She **was looking** at us like a queen, and she didn't move!","Estava! Ela estava olhando para a gente como uma rainha e nem se mexeu!"],
   ["them","And where was Mrs Kim?","E onde estava a Mrs Kim?"],
   ["me","She **was watching** us from the window! We **were** all **laughing**, so she gave us extra candy.","Ela estava olhando a gente da janela! Todo mundo estava rindo, então ela deu mais doces para nós."],
   ["them","What a night! Were you tired when you got home?","Que noite! Você chegou em casa com sono?"],
   ["me","Very! I fell asleep while I **was taking off** my costume.","Muito! Eu dormi enquanto estava tirando a fantasia."],
   ["them","Ha ha! So that's why your face is green!","Haha! Então é por isso que o seu rosto está verde!"],
   ["me","Green? Oh no! I went to the bakery like this!","Verde? Ah, não! Eu fui à padaria assim!"]],
  brk:[0,4,8,10],ans:[-1,1,9,12],
  convQs:[
   ["What is the conversation about?",["A funny moment last night.","A black cat that is lost.","Plans for a costume party."],"gist","You tell Mrs Carter about the cat, the candy and the scream."],
   ["Why does Mrs Carter ask about nine o'clock?",["She heard a noise at that time.","She was at Mrs Kim's house.","She wanted more visitors."],"inference","She heard a scream at nine, and it was your friend."],
   ["Why did Mrs Kim give you more candy?",["She enjoyed the funny moment.","Pepper ate all your candy.","You knocked on her door again."],"inference","She was watching from the window while you were laughing."],
   ["What didn't you do before you went to sleep?",["Wash your face.","Eat your candy.","Say goodbye to your friend."],"inference","Your face is still green, so you didn't wash it."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{},
  prodStep:"Your turn: A funny moment",prodTitle:["Tell a funny or scary moment","Conte um momento engraçado ou assustador"],
  prodIntro:["Think of a party, a trip or a night with friends when something surprising happened. Write 3 sentences.","Pense numa festa, numa viagem ou numa noite com amigos em que aconteceu uma surpresa. Escreva 3 frases."],
  prodDone:["Real task: you told a story about a surprising moment","Tarefa real: você contou a história de um momento surpreendente"],prodUnit:["sentences","frases"],
  prod:[["What you were doing, with was or were + -ing","O que você estava fazendo, com was ou were + -ing","We were telling stories in the garden."],
   ["What happened, in the past simple","O que aconteceu, no past simple","A big bird flew over our heads!"],
   ["What another person was doing at that moment","O que outra pessoa estava fazendo naquele momento","My cousin was hiding under the table."]],
  need:[["\\b(was|were|wasn't|weren't)\\s+(\\w+\\s+){0,3}\\w+ing\\b","Use was or were + -ing: We were telling stories.","Use was ou were + -ing: We were telling stories."],
   [XF.past,"Use the past simple: A big bird flew over our heads!","Use o past simple: A big bird flew over our heads!"],
   ["\\b(was|were|wasn't|weren't)\\s+(\\w+\\s+){0,3}\\w+ing\\b","Use was or were + -ing: My cousin was hiding.","Use was ou were + -ing: My cousin was hiding."]],
  checks:[["\\b(did|didn't|did not)\\s+((i|you|he|she|it|we|they|(the|my|your|our)\\s+\\w+)\\s+)?(went|saw|had|made|got|came|gave|ate|ran|fell|took|liked|played|danced|watched|wanted|walked|enjoyed|visited|started|stayed|loved|screamed|laughed)\\b","After did or didn't, use the base verb: I didn't see it.","Depois de did ou didn't, use o verbo na forma base: I didn't see it."],
   ["\\b(was|were)\\s+(go|walk|dance|wait|sit|eat|play|watch|run|take|wear|laugh|scream|tell|talk|sleep|hide|cook|drive|listen|look)\\b","After was or were, add -ing: We were walking.","Depois de was ou were, use -ing: We were walking."],
   ["(?<!and )\\b(i|he|she|it)\\s+were\\s+\\w+ing\\b","With I, he, she and it, use was: I was walking.","Com I, he, she e it, use was: I was walking."],
   ["\\b(we|they|you)\\s+was\\b","With we, you and they, use were: We were waiting.","Com we, you e they, use were: We were waiting."],
   ["\\b(i|he|she|we|they)\\s+(going|walking|dancing|waiting|sitting|eating|playing|watching|running|wearing|laughing|telling|talking|sleeping|hiding|cooking|driving|listening|looking)\\b","Don't forget was or were: We were walking.","Não esqueça was ou were: We were walking."]],
  prac:[
   ["At ten last night, my neighbour ___ the drums!",["was playing","were playing","was play"],"grammar","With my neighbour, use was + -ing."],
   ["The kids ___ home when the rain started.",["were running","was running","were run"],"grammar","With the kids, use were + -ing."],
   ["What ___ when you heard the noise?",["were you doing","you were doing","did you doing"],"grammar","In a question, were comes before you."],
   ["I was putting on my shoes when I ___ a spider!",["saw","seed","was see"],"grammar","The short action is in the past simple: saw."],
   ["She didn't hear us because she ___ to music.",["was listening","was listen","listening"],"grammar","The action was in progress, so use was + -ing."],
   ["___ the cat jump on the table last night?",["Did","Was","Were"],"grammar","With the base verb jump, use did."],
   ["The party is ___ 31 October.",["on","in","at"],"grammar","Use on with a date: on 31 October."]],
  cans:[["I can ask about a moment in the past: What were you doing?","Eu sei perguntar sobre um momento do passado: What were you doing?"],["I can say what was happening: The cat was sitting on my candy.","Eu sei dizer o que estava acontecendo: The cat was sitting on my candy."],["I can tell what happened in the middle: I fell asleep while I was taking off my costume.","Eu sei contar o que aconteceu no meio: I fell asleep while I was taking off my costume."]]};
 I.l2.nuEx[Q]=["We were waiting at Mrs Kim's door.","The cat was sitting on my candy!","I fell asleep while I was taking off my costume."];
 GRSET(id,A,{use:"Use the past simple for finished actions at a finished time: last night, last year, when I was a child.",pt:"Use o past simple para ações terminadas no passado. Os verbos regulares levam -ed (finished, screamed). Os irregulares têm forma própria (made, gave, ran). Na pergunta e na negativa, use did e o verbo na forma base.",
  form:[["regular: -ed","The kids screamed."],["irregular","We made the costumes last night."],["negative","I didn't see you last year."],["question","Did you make them?"],["✗","Did you made them? I didn't saw you."]],ex:["We made them last night.","I didn't see you last year.","What did Mr Lopez do?"],bad:["Did you made them?","Did you make them?"]});
 GRSET(id,Q,{use:"Use was or were + -ing for an action in progress at a moment in the past. Use the past simple for the short action in the middle.",pt:"Use was ou were + -ing para uma ação em andamento num momento do passado (estava fazendo). A ação curta que acontece no meio vai no past simple: The cat was sitting on it when I turned around.",
  form:[["I, he, she, it","The cat was sitting on it."],["you, we, they","We were waiting at the door."],["question","What were you doing at nine?"],["when, while","I fell asleep while I was taking off my costume."],["✗","We was waiting. She was sit."]],ex:["What were you doing?","We were waiting at Mrs Kim's door.","She was watching us from the window."],bad:["We was wait at the door.","We were waiting at the door."]});
 GR[id].qc=[["Who ___ the pumpkin last night?",["broke","breaked","did broke"]],["They ___ on our door this year.",["didn't knock","didn't knocked","not knocked"]],["I ___ dinner when the doorbell rang.",["was having","have","were having"]],["The boys ___ behind the sofa at ten.",["were hiding","was hiding","were hide"]]];
 XF.par(id,[
  [[["**past simple**: finished actions.",["We **made** them last night."]],["**didn't** + base verb: what didn't happen.",["I **didn't see** you last year."]],["**Did** + person + base verb: questions.",["**Did** you **make** them?"]]],
   {tips:["After did and didn't, the verb goes back to the base form.","Many common verbs are irregular: make, made; give, gave; run, ran.","With be, use was and were, with no did: It was fun."],tl:[["Nós fizemos ontem à noite.","We made them last night."],["Eu não vi você.","I didn't see you."],["Você que fez?","Did you make them?"]],note:"In Portuguese, the verb changes in questions too: “Você fez?”. In English, did shows the past, and the verb stays in the base form."},
   "DID already shows the past, so the verb relaxes: Did you MAKE?","did,didn't,made,-ed,last night,ago",["fizemos|made","não vi|didn't see","fez|Did,make"]],
  [[["**was / were + -ing**: in progress at a moment.",["What **were** you **doing** at nine?"]],["**when** + past simple: the short action.",["The cat **was sitting** on it **when** I turned around."]],["**while** + was / were + -ing: the long action.",["I fell asleep **while** I **was taking off** my costume."]]],
   {tips:["Use was with I, he, she and it. Use were with you, we and they.","The long action has -ing. The short action is in the past simple.","In questions, was or were comes first: Were you sleeping?"],tl:[["O que você estava fazendo?","What were you doing?"],["O gato estava sentado em cima.","The cat was sitting on it."],["Nós estávamos esperando.","We were waiting."]],note:"Portuguese says “estava esperando”. English is the same: was or were + waiting."},
   "The long action has -ING. The short action jumps in, like the cat!","was,were,-ing,when,while",["estava fazendo|were,doing","estava sentado|was sitting","estávamos esperando|were waiting"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'Last night, you and the kids '+r("made")+' costumes. Then you '+r("knocked")+' on Mrs Carter\'s door. She '+y("didn't know")+' you! She '+r("told")+' you about Mr Lopez and his mask. A little boy '+r("ran")+' home, so Mr Lopez '+r("gave")+' him chocolate.',
  leg:leg("Pink = what happened: past simple","Yellow = what did not happen: didn't + verb"),
  rule:"Use the past simple for finished actions at a finished time.",
  uses:[{n:"Finished time",v:{t:{b:[[60,140,"last night"]],d:[[100,"","o"]]}},u:"It happened, and it’s over.",e:"We [made] the costumes last night."},
   {n:"One after the other",v:{t:{d:[[50,"cried","o"],[115,"ran","o"],[180,"got home","o"]]}},u:"Tell a story with short actions in order.",e:"The boy [cried] and [ran] home."},
   {n:"Negatives and questions",v:{s:[["did / didn’t","k"],["+","n"],["make · see","v"]],note:"✗ Did you made"},u:"After did, use the base verb.",e:"**Did** you [make] them? I **didn’t** [see] you."}],
  pt:"fizemos = we made · eu não vi você = I didn't see you · Você que fez? = Did you make it?",
  bad:["Did you made the costumes?",'Did you '+y("make")+' the costumes?'],
  tip:'In Portuguese, the verb changes in questions: “Você fez?”. In English, '+y("did")+' already shows the past, so the verb stays in the base form: '+y("Did")+' you make it?',
  qs:[["We ___ home at nine last night.",["got","getted","get"]],["She ___ the door. She was in bed.",["didn't open","didn't opened","not opened"]],["Why did the boy get chocolate in the story?",["Mr Lopez was sorry.","It was his birthday.","He won a competition."]]],
  ptx:{rule:"Use o past simple para ações terminadas, num tempo que já terminou.",n:["Tempo terminado","Uma depois da outra","Negativas e perguntas"],u:["Aconteceu e acabou.","Conte uma história com ações curtas, em ordem.","Depois de did, use o verbo na forma base."],note:[null,null,"✗ Did you made"],
   leg:leg("Rosa = o que aconteceu: past simple","Amarelo = o que não aconteceu: didn't + verbo"),
   tip:'Em português, o verbo muda na pergunta: “Você fez?”. Em inglês, '+y("did")+' já mostra o passado, então o verbo fica na forma base: '+y("Did")+' you make it?'}};
 GSL[id][Q]={
  story:'At nine o\'clock, you '+y("were waiting")+' at Mrs Kim\'s door when a cat '+r("jumped")+' out. Your candy '+r("fell")+' on the ground. When you '+r("turned")+' around, the cat '+y("was sitting")+' on it! Mrs Kim '+y("was watching")+' from the window.',
  tl:{aria:"Timeline: you were waiting at the door when the cat jumped out at nine o'clock",real:[{x:360,t:"21:00",lab:"jumped",rest:" out",sub:"short action"}],spans:[{x1:150,x2:520,y:130,w:9}],ghost:[],boxes:[{x1:8,x2:300,to:200,l:['You <tspan class="gsy">were waiting</tspan>','at the door…']},{x1:330,x2:632,to:470,l:['…when a cat','<tspan class="gsr">jumped</tspan> out!']}],arrow:null,now:575},
  vrows:[{t:"20:58",k:"real",tx:'You '+y("were waiting")+' at the door…'},{t:"21:00",k:"real",tx:'…when a cat '+r("jumped")+' out!'}],
  leg:leg("Pink = the short action: past simple","Yellow = the long action: was / were + -ing"),
  rule:"was / were + -ing: an action in progress at a moment in the past.",
  uses:[{n:"At that moment",v:{t:{sp:[[50,200,"were waiting","y",72]],d:[[125,"9 p.m.","o"]]}},u:"What was happening at that time?",e:"At nine, we [were waiting] at the door."},
   {n:"Something happened",v:{t:{sp:[[50,180,"was sitting","y",72]],d:[[130,"turned","o"]]}},u:"Use when and the past simple for the short action.",e:"She [was sitting] on it **when** I [turned] around."},
   {n:"While",v:{s:[["while","k"],["I","n"],["was taking off…","v"]]},u:"While comes before the long action.",e:"I [fell] asleep **while** I [was taking off] my costume."}],
  pt:"estava sentada = was sitting · estávamos esperando = we were waiting · enquanto = while",
  bad:["We was wait at the door.",'We '+y("were waiting")+' at the door.'],
  tip:'Use two pieces, as in “estava esperando”: '+y("was")+' or '+y("were")+', and the verb with '+y("-ing")+'. The cat '+y("was sitting")+' on my candy.',
  qs:[["Mum ___ a film when the lights went out.",["was watching","were watching","was watch"]],["We were singing when the door ___.",["opened","was open up","opening"]],["Where was Mrs Kim in the story?",["At the window.","In the garden.","Behind a bush."]]],
  ptx:{rule:"was / were + -ing: uma ação em andamento num momento do passado.",n:["Naquele momento","Uma coisa aconteceu","While"],u:["O que estava acontecendo naquela hora?","Use when e o past simple para a ação curta.","While vem antes da ação longa."],note:[null,null,null],
   leg:leg("Rosa = a ação curta: past simple","Amarelo = a ação longa: was / were + -ing"),
   tip:'São duas peças, como em “estava esperando”: '+y("was")+' ou '+y("were")+' e o verbo com '+y("-ing")+'. The cat '+y("was sitting")+' on my candy.'}};
 GXWHY[id]=[{x:["Did you made…?","I didn't saw"],pt:["Você [fez]?","Eu não [vi]."],en:["[Did] you [make] it?","I [didn't see] it."],tip:"Did já mostra o passado. O verbo volta para a forma base."},
  {x:["we was waiting","she was sit"],pt:["Nós [estávamos esperando].","Ela [estava sentada]."],en:["We [were waiting].","She [was sitting]."],tip:"Use was ou were e o verbo com -ing."}];
 EXP[id]=["c|Trick or treat!|Children say this at the door on Halloween.|Gostosuras ou travessuras!|The kids shouted: Trick or treat!","c|Are you from around here?|you ask if a person lives near this place|Você é daqui?|I don't know your face. Are you from around here?","c|next door|in the house beside this one|na casa ao lado|My friends live next door.","c|Not really.|a kind way to say no|Não muito.|Do you like horror films? — Not really.","c|What a night!|you say this after a very good or a very strange night|Que noite!|The cat, the rain, the candy… What a night!"].concat(EXP[id].filter(function(x){return !/Trick or treat|skeleton in the closet/.test(x)}));
 WV[id]=["🎃|pumpkin|abóbora|a big orange vegetable with a face on Halloween","👻|ghost|fantasma|the spirit of a dead person in stories","🧙|witch|bruxa|a woman with magic in stories","🧛|costume|fantasia|special clothes to look like another person or thing","🎭|mask|máscara|you wear it on your face","🍬|candy|doces, balas|sweets in American English","🦇|bat|morcego|a small animal that flies at night","🕷️|spider|aranha|a small animal with eight legs","🕸️|web|teia|a spider makes it","😱|scream|gritar, grito|shout because you are afraid","🚪|knock|bater (na porta)|hit a door with your hand","🍫|chocolate bar|barra de chocolate|a long piece of chocolate"];
 m.match=[["🎃","pumpkin"],["👻","ghost"],["🦇","bat"],["🕷️","spider"],["🍬","candy"],["🧙","witch"],["🎭","mask"],["🌧️","rain"]];
 m.build=["We carved a pumpkin last night.","I heard a strange noise in the attic.","Did you go trick-or-treating?","Our neighbour gave everyone an apple."];
 if(m.raceX.indexOf("The children were wearing scary costumes.")<0)m.raceX.push("The children were wearing scary costumes.");
 m.quiz[2][2]="The film was in progress when the lights went out, so use were watching.";m.quiz[3][2]="Last year is finished, so use the past simple.";
 m.quiz.push(["My friends ___ me a black hat last year.",["gave","gived","give"],"The past of give is gave."],["___ you knock on the last door?",["Did","Were","Was"],"With the base verb knock, use did."],["The wind ___ when we left the house.",["was blowing","were blowing","was blow"],"With the wind, use was + -ing."],["I was eating an apple when I ___ a tooth!",["broke","breaked","was break"],"The short action is in the past simple: broke."]);
 m.sit.turns[1][2]="Say dressed as with a costume: I'm dressed as a vampire.";m.sit.turns[2][2]="Last night is finished, so use the past simple: carved.";
 CAN[id]="talk about Halloween and tell a story about a surprising night";PTX_CAN[id]="Eu consigo falar do Halloween e contar a história de uma noite surpreendente.";
 PTX_LS[id]={
  l1:{sit:{t:"Gostosuras ou travessuras!"},convQs:[
   ["O que está acontecendo nesta conversa?",["Uma vizinha está dando doces a visitantes.","Uma vizinha está fazendo fantasias com crianças.","Alguns vizinhos estão planejando uma festa."],"É Halloween. Vocês batem na porta, dizem “Trick or treat!” e ganham doces."],
   ["O que você fez na noite anterior?",["Você trabalhou nas fantasias.","Você foi a uma festa à fantasia.","Você comprou roupas numa loja."],"Vocês fizeram as fantasias e terminaram às dez."],
   ["A Mrs Carter conhece você do ano passado.",["Falso","Verdadeiro","O texto não diz"],"Ela não viu você no ano passado e pergunta se você é daqui."],
   ["Por que o menino ganhou chocolate do Mr Lopez?",["O Mr Lopez queria pedir desculpas.","A fantasia do menino era a melhor.","O menino disse “Trick or treat!”."],"O menino correu para casa por causa da máscara, e o Mr Lopez se sentiu péssimo."]],
   textQs:[
   ["Sobre o que é o diário?",["Uma experiência nova em outro país.","Uma festa de Halloween numa escola no Brasil.","Uma noite de chuva em que quem escreve se perdeu."],"É a primeira vez que a pessoa sai pedindo doces, longe de casa."],
   ["Por que eles ficaram embaixo de uma árvore?",["Por causa do tempo.","Porque havia um fantasma atrás deles.","Porque era hora de comer."],"Começou a chover, então eles correram para baixo da árvore."],
   ["As crianças queriam doces da mulher fantasiada de abóbora.",["Verdadeiro","Falso","O texto não diz"],"Ela deu maçãs, e não doces, e as crianças não ficaram felizes."],
   ["Como a pessoa que escreve se sentiu no fim da noite?",["Feliz com a experiência nova.","Chateada por causa das maçãs.","Triste e longe da família."],"“Of course I did!” quer dizer que a pessoa gostou muito do Halloween."]]},
  l2:{sit:{t:"Na manhã seguinte"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Past continuous: was / were + -ing",prodStep:"Sua vez: um momento engraçado",
   warm:[[null,null,"O passado de make é made."],[null,null,"Na pergunta, use did + you + o verbo na forma base: did you buy."],[null,null,"Depois de didn't, use o verbo na forma base: didn't eat."],[null,null,"O passado de take é took."]],
   convQs:[
   ["Sobre o que é a conversa?",["Um momento engraçado da noite passada.","Uma gata preta que está perdida.","Planos para uma festa à fantasia."],"Você conta à Mrs Carter sobre a gata, os doces e o grito."],
   ["Por que a Mrs Carter pergunta sobre as nove horas?",["Ela ouviu um barulho nessa hora.","Ela estava na casa da Mrs Kim.","Ela queria mais visitas."],"Ela ouviu um grito às nove, e era a sua amiga."],
   ["Por que a Mrs Kim deu mais doces para vocês?",["Ela gostou do momento engraçado.","A Pepper comeu todos os seus doces.","Você bateu na porta dela de novo."],"Ela estava olhando da janela enquanto vocês riam."],
   ["O que você não fez antes de dormir?",["Lavar o rosto.","Comer os doces.","Se despedir da sua amiga."],"O seu rosto ainda está verde, então você não lavou."]],
   prac:[[null,null,"Com my neighbour, use was + -ing."],[null,null,"Com the kids, use were + -ing."],[null,null,"Na pergunta, were vem antes de you."],[null,null,"A ação curta vai no past simple: saw."],[null,null,"A ação estava em andamento, então use was + -ing."],[null,null,"Com o verbo na forma base (jump), use did."],[null,null,"Com uma data, use on: on 31 October."]]}};
 LESSON_GAME[id]=["tubes:irregular","race"];
})();

/* ---------- Christmas (A2): 1 going to · 2 will ---------- */
(function(){
 var id="christmas",m=mod(id),I=INPUT2[id],A="Going to: plans",Q="Will: offers and promises",y=XF.y,r=XF.r,leg=XF.leg;
 m.g="Going to · will";m.sit.pic="🎄🎁🏖️";m.sit.pt="A sua equipe internacional está organizando um amigo secreto. Uma colega pergunta sobre os seus planos de Natal.";
 GRSET(id,"Will: decisions now, offers and predictions",{t:Q,use:"Use will + verb when you decide now, when you offer to help and when you promise something. Use will you…? to ask for help. The negative is won't.",pt:"Use will + verbo para decidir na hora, oferecer ajuda e prometer. Em português, quase sempre usamos o presente: “Eu embrulho para você”. Em inglês, diga I'll wrap it for you. A negativa é won't.",
  form:[["decide now","What a funny mug! I'll take it."],["offer","I'll wrap it for you tonight."],["ask for help","Will you help me with the paper?"],["promise","I won't say a word."],["✗","I'll to wrap it. I wrap it for you."]],ex:["OK, I'll take it.","I'll wrap it for you tonight.","I won't say a word. I promise!"],bad:["I wrap it for you tonight.","I'll wrap it for you tonight."]});
 GRSET(id,A,{use:"Use am, is or are + going to + verb for plans. You made the decision before this conversation.",pt:"Use am, is ou are + going to + verbo para planos. Você já decidiu antes desta conversa: I'm going to fly home = Vou para casa de avião. Não esqueça o am, is ou are.",
  form:[["plan","I'm going to fly home."],["negative","I'm not going to cook."],["question","What are you going to do?"],["✗","I going to fly. What you going to do?"]],ex:["I'm going to fly home to Salvador.","My parents are going to visit us.","Are you going to stay in London?"],bad:["I going to fly home.","I'm going to fly home."]});
 GRSET(id,"Present simple: timetables and habits",{form:[["timetable","My flight leaves on the 22nd."],["habit","We usually have dinner late on Christmas Eve."]]});
 I.grN=1;
 I.conv=[
  ["them","So, are you ready for Christmas? What **are** you **going to do**?","E aí, tudo pronto para o Natal? O que você vai fazer?"],
  ["me","I**'m going to fly** home to Salvador. I bought my ticket in August!","Vou de avião para casa, em Salvador. Comprei a passagem em agosto!"],
  ["them","Lovely! Is it cold there in December?","Que bom! Faz frio lá em dezembro?"],
  ["me","No, it's summer! On the 24th, we**'re going to have** dinner late, and then we**'re going to swim**!","Não, é verão! No dia 24, vamos jantar tarde e depois vamos nadar!"],
  ["them","Christmas on the beach! That sounds amazing.","Natal na praia! Parece incrível."],
  ["me","And you? **Are** you **going to stay** in London?","E você? Vai ficar em Londres?"],
  ["them","Yes. My parents **are going to visit** us, and I**'m not going to cook**. My dad's the chef!","Vou. Os meus pais vão nos visitar, e eu não vou cozinhar. O chef é o meu pai!"],
  ["me","Lucky you! Oh, by the way, I still need a gift for Secret Santa.","Que sorte! Ah, falando nisso, ainda preciso de um presente para o amigo secreto."],
  ["them","Me too! Who did you get?","Eu também! Quem você tirou?"],
  ["me","I can't tell you. It's a secret! But I want to buy something funny.","Não posso contar. É segredo! Mas quero comprar alguma coisa engraçada."],
  ["them","Good idea. Remember, the shops near here close early on Friday.","Boa ideia. Lembre que as lojas aqui perto fecham cedo na sexta."],
  ["me","I know. I**'m going to look** for it tomorrow at lunchtime. Do you want to come?","Eu sei. Vou procurar amanhã na hora do almoço. Quer ir junto?"],
  ["them","Yes, please! And… is it a gift for me?","Quero, sim! E… o presente é para mim?"],
  ["me","Nice try, Hannah! I**'m not going to tell** you!","Boa tentativa, Hannah! Não vou contar!"]];
 I.brk=[0,4,7,10];I.ans=[-1,6,9,12];
 I.convQs=[
  ["What are you and Hannah talking about?",["Holiday plans and a secret gift.","A Christmas party at the office.","Hannah's trip to Salvador."],"gist","You talk about your plans for Christmas, and then about Secret Santa."],
  ["Who is going to make the food at Hannah's home?",["Her father.","Her mother.","Hannah."],"inference","Hannah isn't going to cook, because her dad is the chef."],
  ["“Who did you get?” means…",["Who is your gift for?","Who gave you a gift?","Who is your best friend?"],"paraphrase","In Secret Santa, you get a name, and you buy a gift for that person."],
  ["What does Hannah try to do at the end?",["Discover your secret.","Buy you a present.","Change the day."],"inference","She asks if the gift is for her, but it's a secret."]];
 I.text.body="Hi team, here's the plan for Secret Santa! We**'re going to have** the party on Thursday 18 December, at 4 pm, in the meeting room. Everyone **is going to buy** one gift for a secret person. Please spend no more than £15. Write that person's name on the gift, but don't write your name! I**'m going to make** mince pies, and Tom **is going to play** the guitar. We **aren't going to work** after four! You can't come? Don't worry. I**'m going to leave** your gift on your desk. I'm so excited! Best, Karen";
 I.text.pt="Oi, pessoal, este é o plano para o amigo secreto! Vamos fazer a festa na quinta, 18 de dezembro, às 16h, na sala de reuniões. Cada um vai comprar um presente para uma pessoa secreta. Por favor, não gastem mais de 15 libras. Escrevam o nome da pessoa no presente, mas não escrevam o seu nome! Eu vou fazer mince pies (tortinhas de Natal), e o Tom vai tocar violão. Não vamos trabalhar depois das quatro! Você não pode vir? Não se preocupe. Vou deixar o seu presente na sua mesa. Estou muito animada! Abraços, Karen";
 I.textQs=[
  ["Why did Karen write this email?",["To explain how the party works.","To ask people for food and music.","To say that the office is closed."],"gist","She gives the date, the rules for the gifts and the plan."],
  ["“Spend no more than £15” means…",["your gift can cost £15 or less.","your gift must cost exactly £15.","the office gives you £15."],"vocab","No more than £15 means that £15 is the maximum."],
  ["People write their own name on the gift.",["False","True","The text doesn't say"],"tfng","They write the name of the other person, because it's a secret."],
  ["How does Karen feel about the party?",["Happy and excited.","Worried about the food.","Sorry about the date."],"feeling","She says that she is so excited."]];
 I.l2={who:"Coworker",name:"Hannah",
  sit:{t:"Shopping for Secret Santa",en:"The next day at lunchtime, you go to the shops near the office with Hannah. You want to find a gift for your secret person.",pt:"No dia seguinte, na hora do almoço, você vai às lojas perto do escritório com a Hannah. Você quer achar um presente para a sua pessoa secreta.",pic:"🛍️☕🤫"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["What ___ you going to do on Christmas Day?",["are","do","is"],"recall","With going to and you, use are."],
   ["My sister ___ make a chocolate cake. She has a recipe.",["is going to","going to","is go to"],"recall","A plan needs is + going to + verb."],
   ["They're going ___ their cousins in Belém.",["to visit","visit","visiting"],"recall","After going, use to + verb."],
   ["I ___ going to work on the 25th. The office is closed.",["'m not","don't","isn't"],"recall","For the negative, say I'm not going to."]],
  conv:[
   ["them","OK, we have forty minutes. Where do you want to look first?","Certo, temos quarenta minutos. Onde você quer procurar primeiro?"],
   ["me","In the bookshop. My secret person likes reading.","Na livraria. A minha pessoa secreta gosta de ler."],
   ["them","Look at this cookbook! It's only twelve pounds.","Olha este livro de receitas! Custa só doze libras."],
   ["me","Hmm, it's very heavy. Oh, look! What a funny mug! OK, I**'ll take** it.","Hum, é muito pesado. Ah, olha! Que caneca engraçada! Tá, vou levar."],
   ["them","Good choice! I love it!","Boa escolha! Adorei!"],
   ["me","**Will** you **help** me with the paper? I'm terrible with gifts.","Você me ajuda com o papel? Eu sou péssimo(a) para embrulhar."],
   ["them","Of course! I**'ll wrap** it for you tonight.","Claro! Eu embrulho para você hoje à noite."],
   ["me","Thanks! But it's a secret. Please don't tell anyone about the mug.","Obrigado(a)! Mas é segredo. Por favor, não conte a ninguém sobre a caneca."],
   ["them","I **won't say** a word. I promise!","Não vou dizer uma palavra. Prometo!"],
   ["me","Great. It's cold today! I**'ll buy** you a hot chocolate.","Ótimo. Está frio hoje! Eu pago um chocolate quente para você."],
   ["them","Lovely! And I**'ll carry** the bags. You know, I want a mug like that too.","Que delícia! E eu levo as sacolas. Sabe, eu também quero uma caneca dessas."],
   ["me","Really? Well… don't buy one this week!","Sério? Bom… não compre uma esta semana!"],
   ["them","Why not? Oh! Wait… Is it for me?","Por que não? Ah! Espera… É para mim?"],
   ["me","I **won't answer** that! Drink your chocolate, Hannah!","Não vou responder a isso! Toma o seu chocolate, Hannah!"]],
  brk:[0,4,7,9],ans:[-1,3,8,12],
  convQs:[
   ["What are you and Hannah doing?",["Buying a gift for a coworker.","Looking for a place to eat.","Taking a gift back to a shop."],"gist","You are looking for your Secret Santa gift, and you choose a mug."],
   ["Why don't you buy the cookbook?",["It isn't easy to carry.","It's more than fifteen pounds.","Your person can't read it."],"paraphrase","You say that it's very heavy."],
   ["What does Hannah promise?",["To keep your secret.","To buy another mug.","To pay for lunch."],"paraphrase","She won't say a word about the mug."],
   ["Why do you say “Don't buy one this week”?",["The mug is probably for Hannah.","The mugs are cheaper next week.","The shop has no more mugs."],"inference","Hannah is going to get a mug on Thursday, so she doesn't need to buy one."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: Help with a party",prodTitle:["Offer, ask and promise","Ofereça, peça e prometa"],
  prodIntro:["Your friends are planning a Christmas dinner. Write 3 messages to the group.","Os seus amigos estão planejando um jantar de Natal. Escreva 3 mensagens para o grupo."],
  prodDone:["Real task: you helped your friends with a dinner","Tarefa real: você ajudou os amigos com um jantar"],prodUnit:["messages","mensagens"],
  prod:[["Offer to bring or do something, with I'll","Ofereça-se para levar ou fazer algo, com I'll","I'll bring the dessert."],
   ["Ask for help, with Will you…?","Peça ajuda, com Will you…?","Will you help me with the music?"],
   ["Promise something, with won't","Prometa algo, com won't","I won't be late, I promise!"]],
  need:[["\\b(i|we)('ll|\\s+will)\\s+\\w+","Use I'll + verb: I'll bring the dessert.","Use I'll + verbo: I'll bring the dessert."],
   ["(^|[.!?,]\\s*)will\\s+\\w+\\s+\\w+|\\bwill\\s+(you|someone|somebody|anyone|anybody)\\s+\\w+","Use Will you + verb: Will you help me with the music?","Use Will you + verbo: Will you help me with the music?"],
   ["\\b(won't|will\\s+(not|never))\\s+\\w+","Use won't + verb: I won't be late.","Use won't + verbo: I won't be late."]],
  checks:[["(\\bwill|'ll|\\bwon't)\\s+to\\s+\\w+","Use will with no to: I'll buy it.","Use will sem to: I'll buy it."],
   ["(\\bwill|'ll|\\bwon't)\\s+(\\w+\\s+)?(bringing|buying|making|helping|cooking|taking|coming|doing|going)\\b","After will, use the base verb: I'll bring it.","Depois de will, use o verbo na forma base: I'll bring it."],
   ["\\b(don't|doesn't)\\s+will\\b|\\bwilln't\\b|\\bwill\\s+no\\b|\\bwill\\s+don't\\b","The negative of will is won't: I won't be late.","A negativa de will é won't: I won't be late."],
   ["^\\s*(i|we)\\s+(bring|buy|make|take|cook|help|do)\\b","For an offer, say I'll: I'll bring the dessert.","Para oferecer, diga I'll: I'll bring the dessert."]],
  prac:[
   ["This bag is so heavy! — Give it to me. ___ it for you.",["I'll carry","I carry","I'll to carry"],"grammar","It's an offer, so use I'll + verb."],
   ["I promise I ___ open my present before Christmas.",["won't","won't to","willn't"],"grammar","Won't is the negative of will. Use it with no to."],
   ["Tea or coffee? — ___ tea, please.",["I'll have","I have","I'll having"],"grammar","You decide now, so use I'll have."],
   ["___ help me with the lights, please?",["Will you","Do you will","Are you"],"grammar","To ask for help, use Will you + verb."],
   ["Which sentence is an offer?",["I'll wash the plates for you.","I washed the plates for you.","I wash the plates every day."],"grammar","I'll shows that you want to help now."],
   ["I have my ticket. I ___ spend Christmas in Recife.",["'m going to","going to","'m go to"],"grammar","You already have the plan, so use 'm going to."],
   ["My sister wants ___ a surprise party for Mum.",["to plan","plan","planning"],"grammar","After want, use to + verb."]],
  cans:[["I can decide and say it: What a funny mug! I'll take it.","Eu sei decidir na hora e dizer: What a funny mug! I'll take it."],["I can offer help and ask for it: I'll wrap it for you. Will you help me?","Eu sei oferecer e pedir ajuda: I'll wrap it for you. Will you help me?"],["I can make a promise: I won't say a word.","Eu sei fazer uma promessa: I won't say a word."]]};
 I.l2.nuEx[Q]=["What a funny mug! OK, I'll take it.","I'll wrap it for you tonight.","I won't say a word. I promise!"];
 GR[id].qc=[["I ___ going to buy a new tree this year.",["'m","do","'s"]],["Is your brother going to ___ a song?",["sing","sings","singing"]],["I'm cold. — OK, I ___ the window.",["'ll close","close","'ll to close"]],["Don't worry, we ___ forget your gift.",["won't","don't","not will"]]];
 XF.par(id,[
  [[["**am / is / are + going to**: a plan.",["I**'m going to fly** home."]],["**not going to**: it isn't in the plan.",["I**'m not going to cook**."]],["**Are you going to…?**: ask about a plan.",["**Are** you **going to stay** in London?"]]],
   {tips:["Don't forget am, is or are: I'm going to fly home.","After going to, use the base verb: She's going to make a cake.","I want to go is a wish. I'm going to go is a plan."],tl:[["Vou para casa de avião.","I'm going to fly home."],["Não vou cozinhar.","I'm not going to cook."],["O que você vai fazer?","What are you going to do?"]],note:"Portuguese has two pieces: “vou viajar”. English has three: I'm + going to + travel."},
   "BE + GOING TO + VERB. The plan was in your head before you spoke.","going to,am,is,are,plan",["Vou|I'm going to","Não vou|I'm not going to","vai fazer|are,going to do"]],
  [[["**I'll** + verb: decide now.",["What a funny mug! I**'ll take** it."]],["**I'll** + verb: offer help.",["I**'ll wrap** it for you."]],["**won't** + verb: promise.",["I **won't say** a word."]]],
   {tips:["Use will with no to: I'll take it.","Will is the same for everybody: I will, she will, they will.","The negative is won't: I won't be late."],tl:[["Vou levar esta.","I'll take this one."],["Eu embrulho para você.","I'll wrap it for you."],["Não vou dizer uma palavra.","I won't say a word."]],note:"To offer help, Portuguese uses the present: “Eu embrulho para você”. English needs will: I'll wrap it for you."},
   "The doorbell rings. I'LL get it! You decide, and you help, right now.","will,won't,I'll,promise",["Vou levar|I'll take","embrulho|I'll wrap","Não vou dizer|won't say"]],
  [undefined,{tips:[],tl:[]},undefined,undefined,undefined]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("bought")+' a ticket in August. You'+y("'re going to fly")+' home to Salvador, and you'+y("'re going to swim")+' at Christmas! Hannah '+r("is")+' lucky too. Her parents '+y("are going to visit")+' her, and she '+y("isn't going to cook")+'.',
  tl:{aria:"Timeline: you bought the ticket in August; now you say your plan; the flight is in December",real:[{x:140,t:"August",lab:"bought",rest:"",sub:"the ticket"}],ghost:[{x:470,t:"December"}],boxes:[{x1:300,x2:632,to:470,l:["I<tspan class=\"gsy\">'m going to</tspan>",'<tspan class="gsy">fly</tspan> home.']}],arrow:[160,450],now:300},
  vrows:[{t:"August",k:"real",tx:'You '+r("bought")+' the ticket.'}],vnow:'“I'+y("'m going to fly")+' home in December.”',
  leg:leg("Pink = the other verbs in the story","Yellow = the plans: be + going to + verb"),
  rule:"am, is or are + going to + verb: a plan that you already have.",
  uses:[{n:"Your plan",v:{t:{now:110,d:[[60,"decided","o",76],[220,"fly","i"]],a:[[60,220]]}},u:"You decided before this conversation.",e:"I[’m going to fly] home to Salvador."},
   {n:"Not in the plan",v:{s:[["I’m","v"],["not","k"],["going to cook","v"]]},u:"Put not after am, is or are.",e:"I[’m] **not** [going to cook]."},
   {n:"Ask about a plan",v:{s:[["Are","v"],["you","n"],["going to stay?","v"]],note:"✗ Do you going to"},u:"Am, is or are comes before the person.",e:"[Are] you [going to stay] in London?"}],
  pt:"vou viajar = I'm going to travel · não vou cozinhar = I'm not going to cook · você vai ficar? = are you going to stay?",
  bad:["I going to fly home.",'I'+y("'m going to")+' fly home.'],
  tip:'Portuguese uses two pieces: “vou viajar”. English uses three: '+y("I'm")+' + '+y("going to")+' + travel. Don\'t forget '+y("am, is")+' or '+y("are")+'.',
  qs:[["We ___ have lunch at my aunt's house. She invited us.",["'re going to","going to","'re going"]],["___ your parents going to travel?",["Are","Do","Is"]],["What isn't in Hannah's plans?",["Cooking.","Seeing her parents.","Having a visit."]]],
  ptx:{rule:"am, is ou are + going to + verbo: um plano que você já tem.",n:["O seu plano","Fora do plano","Pergunte sobre um plano"],u:["Você decidiu antes desta conversa.","Coloque not depois de am, is ou are.","Am, is ou are vem antes da pessoa."],note:[null,null,"✗ Do you going to"],
   leg:leg("Rosa = os outros verbos da história","Amarelo = os planos: be + going to + verbo"),
   tip:'Em português são duas peças: “vou viajar”. Em inglês são três: '+y("I'm")+' + '+y("going to")+' + travel. Não esqueça o '+y("am, is")+' ou '+y("are")+'.'}};
 GSL[id][Q]={
  story:'You '+r("see")+' a funny mug and '+r("decide")+' in one second: “I'+y("'ll take")+' it!” Hannah '+r("offers")+' to help: “I'+y("'ll wrap")+' it for you.” Then she '+r("makes")+' a promise: “I '+y("won't say")+' a word.” But who '+r("is")+' the mug for?',
  leg:leg("Pink = the verbs in the story","Yellow = will: you decide, offer or promise"),
  rule:"will + verb, with no to: you decide now, offer help or make a promise.",
  uses:[{n:"Decide now",v:{t:{now:110,d:[[110,"","o"],[200,"take it","i"]],a:[[110,200]],tx:[[78,36,"decide!","cu-tr"]]}},u:"You didn’t have a plan. You decide as you speak.",e:"What a funny mug! I[’ll take] it."},
   {n:"Offer and ask for help",v:{two:[["offer","**I’ll** help you.",1],["ask","**Will you** help me?",1]]},u:"Say what you can do for the other person.",e:"I[’ll wrap] it for you tonight."},
   {n:"Promise",v:{s:[["won’t","k"],["=","n"],["will not","k"]],note:"✗ don’t will"},u:"Use won’t for the things you promise not to do.",e:"I [won’t say] a word."}],
  pt:"vou levar = I'll take it · eu embrulho para você = I'll wrap it for you · não vou dizer nada = I won't say anything",
  bad:["Don't worry. I wrap it for you.",'Don\'t worry. I'+y("'ll wrap")+' it for you.'],
  tip:'To offer help, Portuguese uses the present: “Eu embrulho para você”. English needs '+y("will")+': I'+y("'ll wrap")+' it for you.',
  qs:[["The phone is ringing. — OK, I ___ it.",["'ll get","get","'ll to get"]],["I promise we ___ be late.",["won't","don't","not will"]],["What does Hannah offer to do in the story?",["Wrap the gift.","Pay for the mug.","Choose another gift."]]],
  ptx:{rule:"will + verbo, sem to: você decide agora, oferece ajuda ou faz uma promessa.",n:["Decida agora","Ofereça e peça ajuda","Prometa"],u:["Você não tinha um plano. Você decide enquanto fala.","Diga o que você pode fazer pela outra pessoa.","Use won’t para o que você promete não fazer."],note:[null,null,"✗ don’t will"],two:[null,["ofereça","peça"],null],
   leg:leg("Rosa = os verbos da história","Amarelo = will: você decide, oferece ou promete"),
   tip:'Para oferecer ajuda, em português usamos o presente: “Eu embrulho para você”. Em inglês é preciso usar '+y("will")+': I'+y("'ll wrap")+' it for you.'}};
 GXWHY[id]=[{x:["I going to","I'm going travel"],pt:["[Vou] viajar.","O que você [vai] fazer?"],en:["[I'm going to] travel.","What [are] you [going to] do?"],tip:"São três peças: am, is ou are + going to + verbo."},
  {x:["I wrap it for you","I'll to help"],pt:["Eu [embrulho] para você.","Eu [ajudo] você."],en:["[I'll wrap] it for you.","[I'll help] you."],tip:"Para oferecer ajuda, use I'll + verbo, sem to."},null];
 EXP[id]=["c|Lucky you!|you say this when something good happens to another person|Que sorte a sua!|Your dad cooks for you? Lucky you!","c|by the way|you say this to start a new subject|falando nisso, aliás|By the way, I need a gift.","c|Who did you get?|in Secret Santa, you ask which name a person has|Quem você tirou?|Who did you get? — I can't tell you!","c|Nice try!|you say this when a person wants to trick you, but can't|Boa tentativa!|Is it a gift for me? — Nice try!"].concat(EXP[id]);
 WV[id]=["🎄|Christmas tree|árvore de Natal|a green tree with lights and balls","🎁|gift|presente|a thing that you give to a person","🎅|Santa Claus|Papai Noel|a man in red who brings presents","🤫|Secret Santa|amigo secreto|a game where you give a gift to a secret person","🧻|wrapping paper|papel de presente|you put it around a gift","🌙|Christmas Eve|véspera de Natal|24 December","🥧|mince pie|tortinha de Natal inglesa|a small sweet pie that British people eat at Christmas","🦌|reindeer|rena|an animal that pulls Santa's sleigh","⭐|star|estrela|you put it on the top of the tree","🕯️|candle|vela|it gives a small light","☕|mug|caneca|a big cup for coffee or tea","💌|Christmas card|cartão de Natal|you write good wishes in it"];
 m.match=[["🎄","Christmas tree"],["🎁","present"],["🎅","Santa Claus"],["⭐","star"],["🦌","reindeer"],["🕯️","candle"],["☕","mug"],["💌","card"]];
 m.build=["We are going to visit my grandparents.","What are you going to cook for dinner?","I'm going to learn a carol.","Who is going to wash the dishes?"];
 ["I will send you a Christmas card.","Santa Claus brings presents for the children."].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 m.quiz.push(["My cousins ___ sleep at our house. The beds are ready.",["are going to","is going to","going to"],"It's a plan for my cousins, so use are going to."],["What time ___ open the presents?",["are we going to","we are going to","do we going to"],"In a question, are comes before we."],["The tree is falling! — Don't worry, ___ hold it.",["I'll","I","I'm"],"It's an offer, so use I'll."],["Your secret is safe. I ___ tell anyone.",["won't","don't will","willn't"],"It's a promise. The negative of will is won't."]);
 m.sit.turns[0][2]="It's a plan that you already have, so use I'm going to + verb.";m.sit.turns[2][0]="Christmas on the beach! By the way, do you have your Secret Santa gift?";m.sit.turns[2][2]="You decide now, so use I'll + verb.";
 m.sit.turns[1][1]=["No, it's summer! We often go to the beach.","No, it's summer! We often goes to the beach.","No, is summer! We often go to the beach."];m.sit.turns[1][2]="Use go with we, and don't forget it: it's summer.";
 CAN[id]="talk about my Christmas plans, and offer to help with a gift or a party";PTX_CAN[id]="Eu consigo falar dos meus planos de Natal e oferecer ajuda com um presente ou uma festa.";
 PTX_LS[id]={
  l1:{sit:{t:"Amigo secreto no trabalho"},convQs:[
   ["Sobre o que você e a Hannah estão falando?",["Planos para o Natal e um presente secreto.","Uma festa de Natal no escritório.","A viagem da Hannah para Salvador."],"Vocês falam dos planos para o Natal e depois do amigo secreto."],
   ["Quem vai fazer a comida na casa da Hannah?",["O pai dela.","A mãe dela.","A Hannah."],"A Hannah não vai cozinhar, porque o chef é o pai dela."],
   ["“Who did you get?” quer dizer…",["Para quem é o seu presente?","Quem deu um presente para você?","Quem é o seu melhor amigo?"],"No amigo secreto, você tira um nome e compra um presente para essa pessoa."],
   ["O que a Hannah tenta fazer no final?",["Descobrir o seu segredo.","Comprar um presente para você.","Mudar o dia."],"Ela pergunta se o presente é para ela, mas é segredo."]],
   textQs:[
   ["Por que a Karen escreveu este e-mail?",["Para explicar como vai ser a festa.","Para pedir comida e música às pessoas.","Para dizer que o escritório está fechado."],"Ela dá a data, as regras dos presentes e o plano."],
   ["“Spend no more than £15” quer dizer…",["o seu presente pode custar 15 libras ou menos.","o seu presente tem que custar exatamente 15 libras.","o escritório dá 15 libras para você."],"No more than £15 quer dizer que 15 libras é o máximo."],
   ["As pessoas escrevem o próprio nome no presente.",["Falso","Verdadeiro","O texto não diz"],"Elas escrevem o nome da outra pessoa, porque é segredo."],
   ["Como a Karen se sente em relação à festa?",["Feliz e animada.","Preocupada com a comida.","Chateada com a data."],"Ela diz que está muito animada."]]},
  l2:{sit:{t:"Compras para o amigo secreto"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Will: ofertas e promessas",prodStep:"Sua vez: ajude com uma festa",
   warm:[[null,null,"Com going to e you, use are."],[null,null,"Um plano precisa de is + going to + verbo."],[null,null,"Depois de going, use to + verbo."],[null,null,"Na negativa, diga I'm not going to."]],
   convQs:[
   ["O que você e a Hannah estão fazendo?",["Comprando um presente para um colega.","Procurando um lugar para comer.","Devolvendo um presente numa loja."],"Vocês procuram o presente do amigo secreto, e você escolhe uma caneca."],
   ["Por que você não compra o livro de receitas?",["Não é fácil de carregar.","Custa mais de quinze libras.","A sua pessoa não consegue ler."],"Você diz que ele é muito pesado."],
   ["O que a Hannah promete?",["Guardar o seu segredo.","Comprar outra caneca.","Pagar o almoço."],"Ela não vai dizer uma palavra sobre a caneca."],
   ["Por que você diz “Don't buy one this week”?",["A caneca provavelmente é para a Hannah.","As canecas vão ficar mais baratas na semana que vem.","A loja não tem mais canecas."],"A Hannah vai ganhar uma caneca na quinta, então não precisa comprar."]],
   prac:[[null,null,"É uma oferta, então use I'll + verbo."],[null,null,"Won't é a negativa de will. Use sem to."],[null,null,"Você decide na hora, então use I'll have."],[null,null,"Para pedir ajuda, use Will you + verbo."],["Qual frase é uma oferta?",null,"I'll mostra que você quer ajudar agora."],[null,null,"Você já tem o plano, então use 'm going to."],[null,null,"Depois de want, use to + verbo."]]}};
 LESSON_GAME[id]=["hoops","penalty"];
})();

/* ---------- Sweet 16 × quinceañera × 15 anos (B1): 1 both · 2 less, fewer, not as … as. Whereas only starts at B2 ---------- */
(function(){
 var id="fifteen",m=mod(id),I=INPUT2[id],A="Both: the two together",Q="Less, fewer, not as … as: comparing two places",W="While: a difference in one sentence",y=XF.y,r=XF.r,leg=XF.leg;
 XF.out(id,/whereas|^We can choose either date|^Either Friday and/);
 m.sit.turns[1][2]="Turning 15 is the subject, so use -ing. Then say more important than.";m.sit.turns[3][0]="My sister's Sweet 16 was just a party with friends. Is a festa de 15 anos very different?";
 m.g="Both · less, fewer, not as … as";m.sit.pic="👗🎂💃";
 GRSET(id,"More, less, as … as",{t:Q,use:"Use not as + adjective + as to say that one place is smaller, cheaper or worse than another. Less is the opposite of more. Use less with adjectives and uncountable nouns, and fewer with plural nouns.",pt:"Not as + adjetivo + as = não tão … quanto. Less = menos, com adjetivo (less expensive) e com substantivo incontável (less space). Fewer = menos, com substantivo no plural (fewer guests).",
  form:[["not as + adjective + as","The pizzeria isn't as big as the party room."],["less + adjective","The party room is less expensive."],["less + uncountable noun","There's less space at the pizzeria."],["fewer + plural noun","I had fewer guests last year."],["✗","less guests, fewer formal, as big than"]],ex:["The party room is less expensive.","Last year I had fewer guests.","It isn't as easy as it looks."],bad:["I had less guests last year.","I had fewer guests last year."]});
 GRMOVE(id,Q,1);
 GRSET(id,"Whereas and while: a contrast in one sentence",{t:W,use:"While joins two ideas that are different, in one sentence. Put a comma before it. However starts a new sentence.",pt:"While = enquanto, para mostrar a diferença entre duas ideias na mesma frase. However = no entanto, e começa outra frase.",
  form:[["A, while B","Some girls choose a trip, while others prefer a party."],["A. However, B","My party was small. However, it was a lot of fun."]],ex:["My party was small, while hers was huge."],bad:["My party was small, however hers was huge.","My party was small, while hers was huge."]});
 GRSET(id,A,{use:"Use both when something is true for two people or things. Use both + plural noun, or both of + the, my, them, us. For zero of the two, use neither of. After neither of them, the verb is usually singular.",pt:"Both = os dois, ambos. Depois vem substantivo no plural e verbo no plural: Both parties had a waltz. Antes de them, us e you, use both of. Não diga the both. Neither of them = nenhum dos dois.",
  form:[["both + plural noun","Both parties had a waltz."],["both of + them, us, my…","Both of them look like princesses!"],["both alone","I want both!"],["neither of","Neither of them had a tissue."],["✗","the both parties, both of parties, both them"]],ex:["Both parties had a waltz.","Both of us can ask them.","We can't pay for both."],bad:["The both parties had a waltz.","Both parties had a waltz."]});
 GR[id].qc=[["___ my grandmothers love parties.",["Both","The both","Both of them"]],["We took photos of ___ of them.",["both","the both","two both"]],["This hall is ___ expensive than the hotel.",["less","fewer","least"]],["My party wasn't as big ___ my sister's.",["as","than","like"]]];
 I.grN=1;
 I.conv=[
  ["them","Wow, who's this girl in the long pink dress? Is it a wedding?","Nossa, quem é essa menina de vestido rosa longo? É um casamento?"],
  ["me","No, it's my cousin's fifteenth birthday party! It's a big event in Brazil.","Não, é a festa de quinze anos da minha prima! É um evento importante no Brasil."],
  ["them","Really? My friend Sofia is from Mexico. Look, this is her quinceañera. **Both of them** look like princesses!","Sério? A minha amiga Sofia é do México. Olha, esta é a quinceañera dela. As duas parecem princesas!"],
  ["me","You're right! Did **both parties** have a waltz? My cousin danced hers with her dad.","É verdade! As duas festas tiveram valsa? A minha prima dançou a dela com o pai."],
  ["them","Yes! Sofia's parents **both** cried, and **neither of them** had a tissue!","Tiveram! Os pais da Sofia choraram, os dois, e nenhum deles tinha um lenço!"],
  ["me","Ha ha! My uncle cried too. Was it a big party?","Haha! O meu tio também chorou. Foi uma festa grande?"],
  ["them","About a hundred guests. How many people went to your cousin's?","Uns cem convidados. Quantas pessoas foram à da sua prima?"],
  ["me","Two hundred! At midnight, **both of my brothers** went out to buy more pizza.","Duzentas! À meia-noite, os meus dois irmãos saíram para comprar mais pizza."],
  ["them","No way! In the US, the big birthday is sixteen. Mine is next month!","Não acredito! Nos EUA, o aniversário importante é o de dezesseis. O meu é no mês que vem!"],
  ["me","Really? Are you going to have a party?","Sério? Você vai fazer uma festa?"],
  ["them","No. My parents said, “A party or a year in Brazil. We can't pay for **both**!”","Não. Os meus pais disseram: “Uma festa ou um ano no Brasil. Não podemos pagar os dois!”"],
  ["me","And you chose Brazil! Are you sorry now?","E você escolheu o Brasil! Está arrependida agora?"],
  ["them","Not at all. But when I see these photos, I want **both**!","Nem um pouco. Mas, quando vejo estas fotos, quero os dois!"],
  ["me","Then let's talk to your host family. **Both of us** can ask them tonight!","Então vamos falar com a família que hospeda você. Nós dois(duas) podemos pedir hoje à noite!"]];
 I.brk=[0,4,8,11];I.ans=[-1,1,7,12];
 I.convQs=[
  ["What is the conversation mainly about?",["Big birthday parties in different countries.","Photos of a family wedding in Mexico.","A trip that Emily wants to cancel."],"gist","You compare parties in Brazil and Mexico, and then talk about Emily's sixteenth birthday."],
  ["Why does Emily first think of a wedding?",["The girl's clothes look very formal.","The girl is dancing with her husband.","The guests are all wearing pink."],"inference","She sees a long dress, which is common at weddings."],
  ["What went wrong at your cousin's party?",["There wasn't enough food.","The guests arrived too late.","There was no music for the waltz."],"inference","Two hundred people came, and your brothers had to buy more pizza at midnight."],
  ["What are you going to ask the host family for?",["A party for Emily.","A trip to Mexico.","A longer stay for Emily."],"inference","Emily already has her year in Brazil, so only the party is missing."]];
 I.text.body="In many countries, one birthday is more special than the others. In the United States, it's often the Sweet 16. Some families throw a big party, while others keep it simple, with a dinner or a sleepover. In Mexico and other Latin American countries, girls celebrate their quinceañera at fifteen. It often starts in a church, and the evening is all about music, food and a waltz with the father. Brazil's festa de 15 anos is very similar, and sometimes it is more expensive than a wedding! **Both** parties include a special dress, and in **both** countries the girl often changes from flat shoes to high heels. Today, many teenagers choose a trip instead of a party. A few lucky ones get **both**. However, for many families, the big night is still a dream.";
 I.text.pt="Em muitos países, um aniversário é mais especial do que os outros. Nos Estados Unidos, muitas vezes é a Sweet 16. Algumas famílias dão uma festa grande, enquanto outras fazem algo simples, com um jantar ou uma noite do pijama. No México e em outros países da América Latina, as meninas comemoram a quinceañera aos quinze anos. Muitas vezes ela começa numa igreja, e a noite é de música, comida e valsa com o pai. A festa de 15 anos do Brasil é muito parecida, e às vezes é mais cara que um casamento! As duas festas têm um vestido especial, e nos dois países a menina muitas vezes troca a sapatilha pelo salto alto. Hoje, muitos adolescentes escolhem uma viagem em vez de uma festa. Alguns sortudos ganham os dois. No entanto, para muitas famílias, a grande noite ainda é um sonho.";
 I.l2={who:"Exchange student",name:"Emily",
  sit:{t:"Planning Emily's Sweet 16",en:"Emily, the American exchange student, turns sixteen next month. Her host family wants to throw her a party, and she asks you to help her choose the place.",pt:"A Emily, a intercambista americana, faz dezesseis anos no mês que vem. A família que a hospeda quer dar uma festa, e ela pede a sua ajuda para escolher o lugar.",pic:"🍕🏢🎈"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["Both of my brothers ___ the guitar.",["play","plays","playing"],"recall","Both of my brothers means two people, so the verb is plural."],
   ["I invited Ben and Lucy, and ___ of them said yes.",["both","the both","every"],"recall","Say both of them, with no the before both."],
   ["Both ___ are too small for a band.",["rooms","room","of rooms"],"recall","After both, use a plural noun with no of."],
   ["We phoned two bands, but ___ of them was free.",["neither","both","either"],"recall","Neither of them means zero of the two."]],
  conv:[
   ["them","My host family said yes to a party! But I can't make up my mind about the place.","A família que me hospeda aceitou fazer uma festa! Mas eu não consigo me decidir sobre o lugar."],
   ["me","That's so exciting! What are the options?","Que legal! Quais são as opções?"],
   ["them","The party room in our building or the pizzeria near school. Both of them are free on the 14th.","O salão de festas do nosso prédio ou a pizzaria perto da escola. Os dois estão livres no dia 14."],
   ["me","Well, the party room is **less expensive**. You only pay for the cleaning.","Bom, o salão é mais barato. Vocês só pagam a limpeza."],
   ["them","True, but it **isn't as pretty as** the pizzeria. And there are **fewer chairs**.","É, mas ele não é tão bonito quanto a pizzaria. E tem menos cadeiras."],
   ["me","That's a good point. And at the pizzeria, nobody has to wash the dishes!","Bem lembrado. E na pizzaria ninguém precisa lavar a louça!"],
   ["them","Exactly! My host mum says a party at home **isn't as easy as** it looks. She remembers her son's!","Pois é! A minha mãe anfitriã diz que festa em casa não é tão fácil quanto parece. Ela se lembra da festa do filho!"],
   ["me","How many people do you want to invite?","Quantas pessoas você quer convidar?"],
   ["them","About thirty. Last year I had **fewer guests**: just eight friends and a pizza!","Umas trinta. No ano passado eu tive menos convidados: só oito amigos e uma pizza!"],
   ["me","Then there's a problem. The pizzeria only takes twenty-five people, so it **isn't as big as** you need.","Então temos um problema. Na pizzaria só cabem vinte e cinco pessoas, então ela não é tão grande quanto você precisa."],
   ["them","Oh, I didn't know that! OK, the party room it is. We can bring chairs from home.","Ah, eu não sabia! Tá, então vai ser o salão. A gente pode levar cadeiras de casa."],
   ["me","Great choice! It's **less formal**, so everybody will dance.","Ótima escolha! É menos formal, então todo mundo vai dançar."],
   ["them","My host dad already is! He wants a waltz with me, so he's practising with a broom!","O meu pai anfitrião já está dançando! Ele quer uma valsa comigo, então está treinando com uma vassoura!"],
   ["me","Ha ha! Tell him a waltz **isn't as difficult as** it looks. Poor broom!","Haha! Diz para ele que a valsa não é tão difícil quanto parece. Coitada da vassoura!"]],
  brk:[0,4,7,11],ans:[-1,2,6,10],
  convQs:[
   ["What is Emily trying to do?",["Decide where to celebrate her birthday.","Find a cheap restaurant for her host family.","Learn to dance before a big party."],"gist","She has two options for her party, and she asks for your opinion."],
   ["“I can't make up my mind” means…",["I'm not sure what to choose.","I don't like either of the places.","I can't remember the address."],"paraphrase","When you make up your mind, you decide. ⟦Decidir-se.⟧"],
   ["Why does the host mum talk about her son's party?",["It was a lot of work for her.","It was in the same pizzeria.","It cost more than a wedding."],"inference","She says that a party at home isn't as easy as it looks, because she remembers."],
   ["Why doesn't Emily choose the pizzeria?",["Some of her guests wouldn't have a place.","It's already booked on the 14th.","The building is far from her school."],"inference","It takes twenty-five people, and she wants to invite about thirty."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: choosing together",use:"Use these sentences when you choose something with a friend.",pt:"Use estas frases quando você escolhe alguma coisa com um amigo.",
   form:[["You can't decide","I can't make up my mind."],["The other person is right","That's a good point."],["You decide","The party room it is!"]],ex:[],bad:[["I can't decide me.","I can't make up my mind."]]}],
  prodStep:"Your turn: Compare two places",prodTitle:["Compare two places for a party","Compare dois lugares para uma festa"],
  prodIntro:["Think of two places that you know, such as two cafés, two parks or two homes. Help a friend to choose one for a party.","Pense em dois lugares que você conhece, como dois cafés, dois parques ou duas casas. Ajude um amigo a escolher um para uma festa."],
  prodDone:["Real task: you helped a friend to choose a place","Tarefa real: você ajudou um amigo a escolher um lugar"],prodUnit:["sentences","frases"],
  prod:[["A difference, with not as … as","Uma diferença, com not as … as","The café isn't as big as the restaurant."],
   ["Another difference, with less or fewer","Outra diferença, com less ou fewer","There are fewer tables at the café."],
   ["What is the same, with both","O que é igual, com both","Both places have a garden."]],
  need:[["(\\bnot|n't|\\bnever)\\b.*\\b(as|so)\\s+(\\w+\\s+){1,4}as\\b","Use not as … as: The café isn't as big as the restaurant.","Use not as … as: The café isn't as big as the restaurant."],
   ["\\b(less|fewer)\\s+\\w+","Use less or fewer: There are fewer tables at the café.","Use less ou fewer: There are fewer tables at the café."],
   ["\\bboth\\b","Use both: Both places have a garden.","Use both: Both places have a garden."]],
  checks:[["\\bboth\\s+(of\\s+them\\s+|of\\s+the\\s+\\w+s\\s+|\\w+s\\s+)(is|has|was)\\b","After both, the verb is plural: Both places have a garden.","Depois de both, o verbo vai para o plural: Both places have a garden."],
   ["\\bthe both\\b|\\bboth of (places|cafés|cafes|restaurants|parks|rooms|houses|homes)\\b","Say both places or both of the places.","Diga both places ou both of the places."],
   ["\\bless\\s+(guests|people|friends|chairs|tables|places|rooms|balloons|cars|windows|seats|trees)\\b","With plural nouns, use fewer: fewer tables.","Com substantivo no plural, use fewer: fewer tables."],
   ["\\bfewer\\s+(space|noise|money|food|time|light|work|traffic|expensive|big|formal|noisy|crowded|busy)\\b","With adjectives and uncountable nouns, use less: less noise, less expensive.","Com adjetivos e incontáveis, use less: less noise, less expensive."],
   ["\\bas\\s+(\\w+er|more \\w+)\\s+as\\b(?<!as (clever|sober|proper|tender|bitter) as)","Use the normal adjective between as and as: as big as.","Entre as e as, use o adjetivo normal: as big as."],
   ["\\bas\\s+\\w+\\s+(than|like)\\b","Use as two times: as big as.","Use as duas vezes: as big as."]],
  prac:[
   ["The garden isn't ___ the hall, but it's prettier.",["as big as","as big than","as bigger as"],"grammar","Use as two times, with the normal adjective."],
   ["There are ___ buses on Sundays, so come by car.",["fewer","less","least"],"grammar","Buses is a plural noun, so use fewer."],
   ["We need ___ food this time. Last year we threw a lot away.",["less","fewer","least"],"grammar","Food is uncountable, so use less."],
   ["The second band was ___ famous, but they played better.",["less","fewer","least"],"grammar","Use less before an adjective. Fewer is only for plural nouns."],
   ["“The café isn't as noisy as the pizzeria.” Where is it easier to talk?",["At the café.","At the pizzeria.","It's the same."],"grammar","The second place, the pizzeria, is noisier."],
   ["The new hall is ___ than the old one. It costs half the price.",["cheaper","more cheap","as cheap"],"grammar","Cheap is a short adjective, so add -er: cheaper."],
   ["We can't dance here. There are ___ tables.",["too many","too much","enough"],"grammar","Tables is plural, and there are more than you need."]],
  cans:[["I can compare two places: The pizzeria isn't as big as the party room.","Eu sei comparar dois lugares: The pizzeria isn't as big as the party room."],["I can use less and fewer: It's less expensive, but there are fewer chairs.","Eu sei usar less e fewer: It's less expensive, but there are fewer chairs."],["I can choose with a friend: That's a good point. The party room it is!","Eu sei escolher com um amigo: That's a good point. The party room it is!"]]};
 I.l2.nuEx[Q]=["The party room is less expensive.","Last year I had fewer guests.","A party at home isn't as easy as it looks."];
 XF.par(id,[
  [[["**both** + plural noun.",["**Both** parties had a waltz."]],["**both of** + them, us, my…",["**Both of** them look like princesses!"]],["**neither of**: zero of the two.",["**Neither of** them had a tissue."]]],
   {tips:["Never put the before both: both parties.","After both, the noun and the verb are plural.","Before them, us and you, use both of."],tl:[["As duas festas tiveram valsa.","Both parties had a waltz."],["Nós dois podemos pedir.","Both of us can ask."],["Eu quero os dois!","I want both!"]],note:"Portuguese says “as duas festas”, with an article. English says both parties, with no the before both."},
   "Two of two = BOTH. Zero of two = NEITHER. And never “the both”.","both,both of,neither,neither of",["As duas|Both","Nós dois|Both of us","os dois|both"]],
  [[["**not as … as**: the second one is more.",["The pizzeria **isn't as big as** the party room."]],["**less** + adjective or uncountable noun.",["It's **less expensive**."]],["**fewer** + plural noun.",["There are **fewer chairs**."]]],
   {tips:["Can you count it? Use fewer: fewer chairs.","Is it an adjective or uncountable? Use less: less formal, less space.","With short adjectives, not as … as is more natural than less: It isn't as big as…"],tl:[["Não é tão grande quanto o salão.","It isn't as big as the party room."],["menos cadeiras","fewer chairs"],["menos formal","less formal"]],note:"Portuguese has one word, “menos”. English has two: fewer for things you can count, and less for the rest."},
   "FEWER chairs, LESS space. If you can count it, it's FEWER.","less,fewer,as,not as,than",["Não é tão,quanto|isn't as,as","menos|fewer","menos|less"]]].concat(GR[id].pts.slice(2).map(function(){return [undefined,{tips:[],tl:[]},undefined,undefined,undefined]})));
 GSL[id]={};
 GSL[id][A]={
  story:'Your cousin and Sofia '+r("live")+' in different countries, but '+y("both of them")+' '+r("danced")+' a waltz at fifteen. Sofia\'s parents '+y("both")+' '+r("cried")+', and '+y("neither of them")+' '+r("had")+' a tissue. Emily '+r("looks")+' at the photos. A trip or a party? She '+r("wants")+' '+y("both")+'!',
  leg:leg("Pink = the verbs in the story","Yellow = the two, or zero of the two"),
  rule:"Both = two of two. Use a plural noun and a plural verb after it.",
  uses:[{n:"both + plural noun",v:{s:[["both","k"],["parties","n"],["are","v"]],note:"✗ the both parties"},u:"No article before both, and no of before a noun alone.",e:"**Both** parties [had] a waltz."},
   {n:"both of them, both of us",v:{s:[["both of","k"],["them · us · my brothers","n"]],note:"✗ both them"},u:"Before them, us and you, you need of.",e:"**Both of** us [can ask] them tonight."},
   {n:"Two or zero?",v:{two:[["👧👧","**both** of them",1],["0 of 2","**neither** of them",1]]},u:"Neither already has a negative meaning.",e:"**Neither of** them [had] a tissue."}],
  pt:"as duas festas = both parties · nós dois = both of us · nenhum dos dois = neither of them",
  bad:["The both parties had a waltz.",y("Both parties")+' had a waltz.'],
  tip:'Portuguese says “as duas festas”, with an article. English has no article before '+y("both")+': '+y("both")+' parties, '+y("both")+' girls.',
  qs:[["___ restaurants were closed, so we went home.",["Both","The both","Both of"]],["Both of my aunts ___ in this street.",["live","lives","living"]],["What does Emily want in the story?",["A trip and a party.","A trip, but not a party.","A party, but not a trip."]]],
  ptx:{rule:"Both = dois de dois. Depois, use substantivo e verbo no plural.",n:["both + substantivo no plural","both of them, both of us","Dois ou zero?"],u:["Sem artigo antes de both, e sem of antes de um substantivo sozinho.","Antes de them, us e you, é preciso usar of.","Neither já tem sentido negativo."],note:["✗ the both parties","✗ both them",null],two:[null,null,["👧👧","0 de 2"]],
   leg:leg("Rosa = os verbos da história","Amarelo = os dois, ou nenhum dos dois"),
   tip:'Em português dizemos “as duas festas”, com artigo. Em inglês não há artigo antes de '+y("both")+': '+y("both")+' parties, '+y("both")+' girls.'}};
 GSL[id][Q]={
  story:'Emily '+r("has")+' two options. The party room '+r("is")+' '+y("less expensive")+', but there '+r("are")+' '+y("fewer chairs")+'. The pizzeria '+r("is")+' prettier, but it '+r("isn't")+' '+y("as big as")+' she '+r("needs")+'. Thirty friends '+r("are coming")+', so she '+r("chooses")+' the party room.',
  leg:leg("Pink = the verbs in the story","Yellow = how you compare the two places"),
  rule:"Fewer + plural noun. Less + adjective or uncountable noun. Not as + adjective + as.",
  uses:[{n:"Not as … as",v:{sc:[["pizzeria",1,1],["party room",3,0]]},u:"The second place is bigger, prettier or better.",e:"The pizzeria [isn’t] **as big as** the party room."},
   {n:"Less or fewer?",v:{two:[["you can count it","**fewer** chairs",1],["you can’t count it","**less** space",1]]},u:"Both of them are the opposite of more.",e:"Last year I [had] **fewer** guests."},
   {n:"Less + adjective",v:{s:[["less","k"],["formal","n"],["than","k"]],note:"✗ fewer formal"},u:"It works best with long adjectives.",e:"A pizza night [is] **less** formal **than** a ball."}],
  pt:"não é tão grande quanto = isn't as big as · menos cadeiras = fewer chairs · menos espaço = less space",
  bad:["I had less guests last year.",'I had '+y("fewer guests")+' last year.'],
  tip:'Portuguese has one word, “menos”. English has two. Use '+y("fewer")+' for things you can count, and '+y("less")+' for the rest: '+y("fewer")+' chairs, '+y("less")+' space.',
  qs:[["There are ___ restaurants in this part of the city.",["fewer","less","least"]],["The bus isn't as quick ___ the train.",["as","than","like"]],["Why does Emily choose the party room?",["There's space for all her friends.","It's prettier than the pizzeria.","It has more chairs than she needs."]]],
  ptx:{rule:"Fewer + substantivo no plural. Less + adjetivo ou incontável. Not as + adjetivo + as.",n:["Not as … as","Less ou fewer?","Less + adjetivo"],u:["O segundo lugar é maior, mais bonito ou melhor.","Os dois são o contrário de more.","Funciona melhor com adjetivos longos."],note:[null,null,"✗ fewer formal"],two:[null,["dá para contar","não dá para contar"],null],
   leg:leg("Rosa = os verbos da história","Amarelo = como você compara os dois lugares"),
   tip:'Em português há uma palavra só: “menos”. Em inglês são duas. Use '+y("fewer")+' para o que dá para contar e '+y("less")+' para o resto: '+y("fewer")+' chairs, '+y("less")+' space.'}};
 GXWHY[id]=[{x:["the both parties","both them"],pt:["[as duas] festas","[as duas]"],en:["[both] parties","[both of them]"],tip:"Nunca use the antes de both. Antes de them, us e you, use both of."},
  {x:["less guests","as big than"],pt:["[menos] convidados","não é [tão] grande [quanto]"],en:["[fewer] guests","isn't [as] big [as]"],tip:"Fewer para o que dá para contar, less para o resto."}].concat(GR[id].pts.slice(2).map(function(){return null}));
 EXP[id]=["c|No way!|you say this when something is a big surprise|Não acredito!|Two hundred guests? No way!","c|Not at all.|a strong way to say no|Nem um pouco.|Are you sorry? — Not at all.","p|throw a party|to organise a party for someone|dar uma festa|Her host family wants to throw a party.","c|make up your mind|to decide|decidir-se|I can't make up my mind about the place."].concat(EXP[id]);
 WV[id]=["🎂|birthday cake|bolo de aniversário|a cake with candles on it","👗|ball gown|vestido de baile|a long formal dress","💃|waltz|valsa|a slow dance for two people","👑|tiara|tiara|a small crown","👠|high heels|salto alto|shoes that make you taller","🎈|balloon|balão|a thin bag with air inside","💌|invitation|convite|a card that asks you to come to a party","🧑‍🤝‍🧑|guest|convidado(a)|a person who comes to your party","🏠|host family|família anfitriã|the family that an exchange student lives with","🎒|exchange student|intercambista|a student who lives and studies in another country for some time","🤧|tissue|lenço de papel|soft paper for your nose and eyes","🧹|broom|vassoura|you clean the floor with it"];
 m.match=[["🎂","birthday cake"],["👗","dress"],["💃","dance"],["👑","tiara"],["🎈","balloons"],["💌","invitation"],["👠","high heels"],["🧹","broom"]];
 m.build=["Both parties are very important.","Both of us forgot the candles.","There are balloons in both rooms.","I invited both of my teachers."];
 ["A quinceañera is more traditional than a Sweet 16.","My cousin danced a waltz with her father.","Turning fifteen is a big event in Brazil."].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 m.quiz.push(["I bought two cakes, and ___ of them are in the fridge.",["both","the both","every"],"Say both of them, with no the before both."],["Both my sister and my cousin ___ a trip.",["want","wants","wanting"],"Two people want it, so the verb is plural."],["My party had ___ guests than my sister's.",["fewer","less","least"],"Guests is a plural noun, so use fewer."],["The second dress isn't ___ the first one.",["as pretty as","as pretty than","as prettier as"],"Use as two times, with the normal adjective."],["There was ___ noise after midnight.",["less","fewer","least"],"Noise is uncountable, so use less."]);
 m.sit.turns[2][0]="Interesting! Is it similar to a Mexican quinceañera?";m.sit.turns[2][1]=["Yes, both parties include a waltz and a special dress.","Yes, the both parties include a waltz and a special dress.","Yes, both party includes a waltz and a special dress."];m.sit.turns[2][2]="Use both + plural noun + plural verb, with no the.";
 m.sit.turns[3][1]=["Yes! A Sweet 16 is usually less formal than ours.","Yes! A Sweet 16 is usually fewer formal than ours.","Yes! A Sweet 16 is usually less formal as ours."];m.sit.turns[3][2]="Use less + adjective + than: less formal than ours.";
 CAN[id]="compare birthday parties in different countries, and choose a place for a party";
 LESSON_GAME[id]=["tennis","cross"];
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
})();
