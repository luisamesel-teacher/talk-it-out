/* c1-1 Times change · c1-2 If things were different · c1-3 Word building: the standard of 08/12 (one point in bold, hand-made pieces, gist first, warm-up = the lesson before, spiral retakes, double answers fixed). The situations and people are the same */
(function(){
 var Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  grid=function(aria,rows){return '<div class="gsvis" role="img" aria-label="'+aria+'">'+rows.map(function(r){return '<span style="color:var(--muted)">'+r[0]+'</span><span style="color:var(--muted)">→</span><span>'+r[1]+'</span>'}).join("")+'</div>'},
  N={nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],warmLabel:"Do you remember?"},
  W=function(n){return ["Warm-up: you remembered Lesson "+n,"Aquecimento: você relembrou a Lesson "+n]},
  /* guide data of one point: every list gets the same position */
  par=function(id,i,o){[[USES,"uses"],[GX,"gx"],[HOOK,"hook"],[KW,"kw"],[HLT,"hlt"],[C1SAY,"say"]].forEach(function(p){if(o[p[1]]===undefined)return;var a=p[0][id]||(p[0][id]=[]);while(a.length<i)a.push(undefined);a[i]=o[p[1]]})},
  expr=function(id,heard,keep){var k=function(x){return x.split("|")[1]},h=heard.map(k);var E=EXP[id].filter(function(x){return h.indexOf(k(x))<0});EXP[id]=heard.concat(E.filter(function(x){return keep.indexOf(k(x))>=0}),E.filter(function(x){return keep.indexOf(k(x))<0}))};

 /* =====================================================================  c1-1  ===================================================================== */
 (function(){
  var id="c1-1",I=INPUT2[id],m=mod(id),G=GSL[id],HB="Past habits and changes",WS="Regrets and preferences: I wish, if only, I'd rather",PP="More past patterns: It's years since… · That's the third time…";
  m.g="Used to, would, be / get used to · I wish, if only, I'd rather · It's years since…, the third time…";
  CAN[id]="talk about old habits and say what has become normal for me";

  /* Lesson 1 · the reunion: past habits */
  I.grN=1;
  I.conv=[
   ["them","Is it really you? I don't believe it! You haven't changed a bit!",""],
   ["me","Sophie! You're too kind. I **used to** have much longer hair, though.",""],
   ["them","True! And you **would** spend every break practising those dance routines in the corridor.",""],
   ["me","Guilty as charged. Do you still live in that tiny flat above the bakery?",""],
   ["them","No, I moved to London four years ago. At first I hated the noise, but I**'ve got used to** it now.",""],
   ["me","I could never **get used to** the Underground. All those people at eight in the morning!",""],
   ["them","Oh, you'd be fine. Anyway, what about you? You were going to study architecture, weren't you?",""],
   ["me","I was, but I changed my mind in the end. Now I teach maths, believe it or not.",""],
   ["them","No way! You **used to** say numbers gave you a headache.",""],
   ["me","They still do on Monday mornings! But my students make up for it. Are you still at that law firm?",""],
   ["them","I am, but it's calmer these days. My old boss **would** send me emails at midnight, and I**'d** answer them in bed.",""],
   ["me","That sounds familiar. I worked in an office for two years, and I never **got used to** sitting still all day.",""],
   ["them","Of course you didn't! Some things never change. Shall we grab a coffee somewhere quieter?",""],
   ["me","Good idea. I**'m** not **used to** shouting over music any more.",""]];
  I.brk=[0,5,9];
  I.convQs=[
   ["What is the conversation mainly about?",["How life has changed for two old friends.","Whether London would be a good place for you.","Why two old friends lost touch years ago."],"gist","They compare the past with the present: hair, homes and jobs."],
   ["When you say “Guilty as charged”, you mean…",["“Yes, I admit it.”","“That's not fair.”","“I don't remember.”"],"vocab","It's a humorous way to accept that something said about you is true."],
   ["Why is Sophie surprised by your job?",["You once claimed to dislike the subject.","You failed the subject more than once.","You always wanted to be a dancer."],"inference","You used to say numbers gave you a headache, and now you teach maths."],
   ["What was the problem with your own office job?",["You found it hard to stay at a desk.","You had to work until late at night.","You were given too little to do."],"paraphrase","You never got used to sitting still all day. It was Sophie who answered emails at midnight."]];
  I.ans=[-1,3,8,11];
  I.text.body="Ask people over forty about their childhood and many will describe a slower, simpler world. Children **would** play outside until dark, and families **used to** eat together every evening. Psychologists call this “rosy retrospection”: we remember the past as better than it really was. Part of the reason is that the brain tends to keep pleasant memories and quietly drop the boring or painful ones. We **used to** wait a week to see our holiday photos. Now that we **are used to** seeing them at once, many people miss that feeling of anticipation. Researchers, however, point out that nostalgia is not only about regret. After looking back, people often feel more connected to others and more confident about the future. In other words, missing the past may actually help us **get used to** a fast-changing present.";
  I.textQs=[
   ["What is the main purpose of the article?",["To explain why looking back often feels good.","To show that children were happier in the past.","To argue that we should take fewer photos."],"gist","It describes nostalgia and its effects on how we feel."],
   ["According to the article, why do memories seem better than reality?",["We tend to forget the dull and painful parts.","We have more time to think about our childhood.","We store painful memories in a different way."],"paraphrase","The brain keeps pleasant memories and quietly drops the boring or painful ones."],
   ["What can we infer about the photo example?",["Waiting can add something to an experience.","Old cameras took more beautiful pictures.","People used to share more of their photos."],"inference","People miss the feeling of anticipation, not the photos themselves."],
   ["What is the writer's attitude to nostalgia?",["Mostly positive, as it can strengthen us.","Critical, because it stops us from changing.","Neutral, as there is no research on it."],"feeling","The last two sentences present its benefits."],
   ["Families today never eat together.",["The text doesn't say","True","False"],"tfng","The article only describes the past. It makes no claim about families today."],
   ["In the text, “rosy” suggests that the past is seen…",["as nicer than it truly was.","as slower than it really was.","as full of things to regret."],"vocab","It's like looking through pink glasses: everything seems nicer."]];
  m.sit.pic="🎉🕰️💃";
  m.sit.turns=[
   ["Wow, it's been ages! Do you still dance every weekend?",["Not any more. I used to dance every Saturday, but I no longer have the time.","Not any more. I was used to dance every Saturday, but I no longer have the time.","Not any more. I used to dancing every Saturday, but I no longer have the time."],"Use used to + verb for a past habit. No longer means not any more."],
   ["I live in London now. Could you live in a big city?",["I'm not sure. I'm used to hearing birds in the morning, not traffic!","I'm not sure. I'm used to hear birds in the morning, not traffic!","I'm not sure. I used to hearing birds in the morning, not traffic!"],"Be used to + -ing says that something is normal for you."],
   ["You, a maths teacher? You hated numbers!",["I didn't use to like them, but a great teacher changed my mind.","I wasn't used to like them, but a great teacher changed my mind.","I didn't use like them, but a great teacher changed my mind."],"The negative of used to is didn't use to + verb."],
   ["Do you remember the old music room?",["Of course! We would practise there every lunchtime.","Of course! We were used to practise there every lunchtime.","Of course! We would to practise there every lunchtime."],"Use would + verb for a repeated action in the past."]];
  Object.assign(SITX[id],{b:["I used to dance","I no longer have","I'm used to hearing","I didn't use to like","We would practise"],
   pt:[["Nossa, quanto tempo! Você ainda dança todo fim de semana?","Não mais. Eu dançava todo sábado, mas já não tenho tempo."],["Eu moro em Londres agora. Você conseguiria morar numa cidade grande?","Não sei. Estou acostumado(a) a ouvir pássaros de manhã, não trânsito!"],["Você, dando aula de matemática? Você odiava números!","Eu não gostava deles, mas uma professora incrível me fez mudar de ideia."],["Você se lembra da antiga sala de música?","Claro! A gente ensaiava lá todo dia na hora do almoço."]],
   q:["What is a normal morning like for you now?",["I hear birds.","I hear traffic.","I hear music."]],
   rem:["Remember the old friend? \"I used to dance\" is a past habit. \"I'm used to hearing birds\" says what is normal for me now.","Lembra da amiga da escola? \"I used to dance\" é um hábito do passado. \"I'm used to hearing birds\" diz o que é normal para mim agora."]});
  m.build=["I used to dance every weekend.","She has finally got used to the noise.","Did you use to share a bedroom?","On Sundays, Mum would bake fresh bread.","Nurses are used to working at night."];
  Object.assign(G[HB],{
   story:'At school, you '+Y("used to")+' have long hair, and you '+Y("would")+' practise dance routines in every break. Sophie '+R("moved")+' to London four years ago. At first she '+R("hated")+' the noise, but now she'+Y("'s got used to")+' it.',
   tl:{aria:"Timeline: a past habit that is over, a move to London four years ago, and being used to the noise now",real:[{x:145,t:"school",lab:"danced",rest:"",sub:"every break"},{x:400,t:"4 years ago",lab:"moved",rest:" to London",sub:"hated the noise"}],spans:[{x1:50,x2:240}],ghost:[],boxes:[{x1:8,x2:290,to:145,l:['You <tspan class="gsy">would</tspan> dance','in every break.']},{x1:330,x2:632,to:575,l:['Now Sophie<tspan class="gsy">\'s used to</tspan>','the noise.']}],arrow:null,now:575},
   vrows:[{t:"school",k:"real",tx:"You "+Y("used to")+" have long hair.",im:"You "+Y("would")+" dance in every break."},{t:"4 years",k:"real",tx:"Sophie "+R("moved")+" to London and "+R("hated")+" the noise."}],
   vnow:"She"+Y("'s got used to")+" the noise.",
   rule:"Used to and would describe old habits. Be used to and get used to say that something is normal.",
   uses:[
    {n:"Old habits: used to, would",v:{t:{now:250,sp:[[24,180,"used to · would","y"]],tx:[[102,76,"over now","cu-tm"]]}},u:"Used to is for habits and states. Would is only for repeated actions.",e:"You [would spend] every break practising."},
    {n:"Normal now: be used to, get used to",v:{two:[["be used to","it's **normal** for me"],["get used to","it's **becoming** normal",1]]},u:"After be used to or get used to, use a noun or -ing.",e:"I never [got used to sitting] still all day."}],
   tip:"Look at the word before used. After "+Y("be")+" or "+Y("get")+", use -ing: I'm "+Y("used to living")+" here. With no be or get, use the verb: I "+Y("used to live")+" here.",
   qs:[["At first Sophie hated the noise, but she has ___ it now.",["got used to","used to","get used to"]],["Her old boss ___ send her emails at midnight.",["would","was used to","got used to"]],["“I'm not used to shouting over music any more.” This means that…",["it feels strange to me now.","I shouted every day at school.","I have never had to shout."]]]});
  par(id,0,{uses:[["**Used to + verb** is for a past habit or state that is **not true now**.",["I **used to** have long hair.","We **used to** live in Recife."]],["**Would + verb** is for a **repeated** past action, never for states.",["Every summer, we **would** go to the beach.","✗ I would have long hair."]],["**Be used to** means be familiar with. **Get used to** means become familiar with. Use a **noun** or **-ing** after them.",["I'm **used to waking** up early.","I'm still **getting used to** the cold."]],["**No longer** means not any more. It goes before the main verb.",["She **no longer** works here."]]]});
  GX[id][0].tl=GX[id][0].tl.filter(function(r){return !/ages since/.test(r[1])});HLT[id][0]=["costumava|used to","acostumada|used to","Não moro mais|no longer"];KW[id][0]="used to,would,be used to,get used to,no longer";
  GRSET(id,HB,{bad:["I'm used to wake up at six.","I'm used to waking up at six."]});
  expr(id,["c|guilty as charged|yes, I did it, and I admit it (humorous)|culpado(a), confesso|Did you eat the last biscuit? Guilty as charged!","c|believe it or not|it's surprising, but it's true|acredite se quiser|Believe it or not, I've never seen the sea.","c|change your mind|to make a different decision|mudar de ideia|I've changed my mind. I'll stay.","p|make up for|to be so good that a bad thing matters less|compensar|The view makes up for the long climb."],["stuck in a rut","for a change","a role model","get around to"]);

  /* Lesson 2 · the attic: wishes and preferences */
  Object.assign(I.l2,N,{
   sit:{t:"Clearing out the attic",en:"You are helping your uncle clear out his attic before he moves house. Every box brings back a memory, and a few regrets.",pt:"Você ajuda seu tio a esvaziar o sótão antes da mudança. Cada caixa traz uma lembrança, e alguns arrependimentos.",pic:"📦🎸📷"},
   warmDone:W(1),
   warm:[
    ["When I was a student, I ___ walk home to save the bus fare.",["would","was used to","got used to"],"recall","It's a repeated action in the past, so use would + verb."],
    ["Our cat still isn't used to ___ in such a small flat.",["living","live","have lived"],"recall","After be used to, use -ing. It doesn't feel normal to the cat yet."],
    ["I ___ have a scooter, but I sold it two years ago.",["used to","would","got used to"],"recall","Have is a state here, so use used to. Would is only for actions."],
    ["It took me ages to ___ the new keyboard.",["get used to","used to","be use to"],"recall","It became normal little by little, so use get used to."]],
   conv:[
    ["them","Careful with that box! It's full of my old vinyl records.",""],
    ["me","Wow, there must be hundreds! Do you still listen to them?",""],
    ["them","Not really. **I wish I had** a record player that actually worked.",""],
    ["me","You could get one repaired. And what's this? A guitar with three strings?",""],
    ["them","Ah. **If only I'd kept** practising. I gave up the year I started university.",""],
    ["me","It's never too late, you know. Mum says you used to play beautifully.",""],
    ["them","Your mum is very kind. To be honest, though, **I'd rather spend** my mornings in the garden.",""],
    ["me","Fair enough. Oh, look at these photos! Is this Grandma?",""],
    ["them","It is. **I wish she could** see you now. She'd be so proud.",""],
    ["me","That's really sweet. Shall I put the photos in the keep pile?",""],
    ["them","Please. And **I'd rather you didn't** throw anything away without asking me first!",""],
    ["me","Don't worry, I won't. **I wish you wouldn't** worry so much, though!",""],
    ["them","Ha! You sound just like your mother.",""]],
   brk:[0,5,9],
   convQs:[
    ["What are you and Ted mainly doing?",["Sorting his things and remembering the past.","Choosing which of his old things he can sell.","Arguing about what should be thrown away."],"gist","You go through the boxes together, and each one brings back a memory."],
    ["How does Ted feel about the guitar?",["Sorry that he gave it up.","Keen to have it repaired.","Glad to get rid of it."],"feeling","“If only I'd kept practising” is a regret. He stopped, and he is sorry about it."],
    ["Why isn't Ted going to start playing again?",["There is something he'd enjoy more.","He feels that he is too old to learn.","He has very little free time these days."],"inference","He'd rather spend his mornings in the garden."],
    ["When you say “I wish you wouldn't worry so much”, you are…",["teasing Ted about a habit of his.","telling Ted about a regret of yours.","agreeing that he has good reasons."],"vocab","Wish + would is for other people's habits. Here it's friendly, and Ted laughs."]],
   ans:[-1,4,6,11],
   nuT:WS,nuEx:{},
   prodStep:"Your turn: wishes and preferences",prodTitle:["Say what you wish and what you'd prefer","Diga o que você queria e o que preferia"],prodIntro:["Think of your real life: your home, your past, the people around you. Write three sentences.","Pense na sua vida real: a casa, o passado, as pessoas à sua volta. Escreva três frases."],prodDone:["Real task: three honest sentences about you","Tarefa real: três frases sinceras sobre você"],prodUnit:["sentences","frases"],
   prod:[["Something you'd like to be different now (I wish…)","Algo que você queria que fosse diferente agora (I wish…)","I wish I had more time to read."],["A regret about the past (If only…)","Um arrependimento sobre o passado (If only…)","If only I'd learnt to play an instrument as a child."],["What you'd prefer another person to do (I'd rather…)","O que você preferia que outra pessoa fizesse (I'd rather…)","I'd rather my neighbours didn't play music at midnight."]],
   need:[["\\bwish(es|ed)?\\b","Use I wish + past: I wish I had more time.","Use I wish + passado: I wish I had more time."],["\\b(if only|wish)\\b[^.]*\\b(had|hadn't)\\b|\\b(if only|wish)\\b[^.]*'d\\b","Use If only + had + participle: If only I'd learnt to play.","Use If only + had + particípio: If only I'd learnt to play."],["('d|\\bwould)\\s+(\\w+\\s+)?rather\\s+(?!(stay|go|have|be|do|not|eat|work|live)\\b)\\w+","Use I'd rather + person + past: I'd rather my neighbours didn't…","Use I'd rather + pessoa + passado: I'd rather my neighbours didn't…"]],
   checks:[
    ["\\b(i|we) wish (i|we) would\\b|\\bif only (i|we) would\\b","For your own life, use the past after I wish: I wish I had more time.","Para a sua própria vida, use o passado depois de I wish: I wish I had more time."],
    ["\\b(wish|if only) (i|you|he|she|we|they|it) (am|is|are|have|has|can|don't|doesn't|will)\\b","After wish or if only, the verb goes back in time: I wish I had, I wish I could.","Depois de wish ou if only, o verbo volta no tempo: I wish I had, I wish I could."],
    ["('d|would) rather (you|he|she|they|we|it|my \\w+) (do|does|don't|doesn't|is|are|goes|calls|texts|comes|stays|will|won't)\\b","After I'd rather + person, use the past: I'd rather you didn't call so late.","Depois de I'd rather + pessoa, use o passado: I'd rather you didn't call so late."]],
   prac:[
    ["I wish I ___ that message. Now everybody's upset.",["hadn't sent","haven't sent","wouldn't send"],"grammar","You sent it, and you regret it. For the past, use wish + had + participle."],
    ["It's freezing! If only it ___ a little warmer today.",["were","is","will be"],"grammar","It's a wish about now, so the verb goes back to the past: were or was."],
    ["I'd rather you ___ your shoes in the house.",["didn't wear","don't wear","won't wear"],"grammar","After I'd rather + another person, use the past. It isn't about the past, though."],
    ["I wish my brother ___ leaving his socks on the floor!",["would stop","will stop","has stopped"],"grammar","Use wish + would when another person's habit annoys you."],
    ["I'd rather ___ at home tonight, if you don't mind.",["stay","to stay","staying"],"grammar","Nobody else is involved, so use I'd rather + verb, without to."],
    ["“I'd rather you asked me first.” What is the speaker talking about?",["what you should do from now on","what you did the last time","what they are going to do"],"grammar","The verb is in the past, but the preference is about now and the future."],
    ["My grandfather never ___ having a phone in his pocket.",["got used to","used to","would get used"],"grammar","It never became normal for him. Use get used to + -ing."]],
   cans:[["I can express a wish or a regret: If only I'd kept practising!","Eu sei expressar um desejo ou um arrependimento: If only I'd kept practising!"],["I can say what annoys me: I wish you wouldn't worry so much.","Eu sei dizer o que me incomoda: I wish you wouldn't worry so much."],["I can ask politely for something different: I'd rather you didn't throw it away.","Eu sei pedir algo diferente com educação: I'd rather you didn't throw it away."]]});
  I.l2.nuEx[WS]=["I wish I had a record player that actually worked.","If only I'd kept practising.","I'd rather you didn't throw anything away without asking me first!"];
  Object.assign(G[WS],{
   rule:"When you want something to be different, move the verb one step back in time.",
   uses:[
    {n:"A different now or past",v:{two:[["about now","I wish I **had** one."],["about the past","If only I**'d kept** it!",1]]},u:"For now, use the past. For the past, use had + participle.",e:"If only I[’d kept] practising!"},
    {n:"A habit that annoys you",v:{s:[["I wish","n"],["you","n"],["wouldn't","k"],["worry","v"]]},u:"Use wish + would for other people, never for yourself.",e:"I wish you [wouldn't worry] so much."},
    {n:"What you'd prefer",v:{two:[["me","I'd rather **spend** …"],["another person","I'd rather you **didn't** …",1]]},u:"For yourself, use the verb. For another person, use the past.",e:"I'd rather you [didn't] throw anything away."}],
   tip:"The past after "+Y("I'd rather you")+" is not about the past. It makes the request softer: "+Y("I'd rather you didn't")+" do that.",
   qs:[["Your uncle stopped playing years ago. “If only I ___ practising!”",["had kept","have kept","would keep"]],["His record player doesn't work. “I wish I ___ one that worked.”",["had","have","would have"]],["“I'd rather you didn't throw anything away.” What does he want?",["To decide what goes.","To throw it all away.","To do all the work."]]]});
  GRSET(id,WS,{form:[["regret (past)","I wish I had listened. If only I had listened!"],["wish (now)","I wish I lived nearer."],["annoyance","I wish you would stop talking!"],["I'd rather + verb","I'd rather stay at home."],["I'd rather + person + past","I'd rather you didn't tell her."],["the same, about the past","I'd rather you had told me earlier."],["it's high time + past","It's high time we left."]]});

  /* Lesson 3 · the magazine: It's years since…, the third time… */
  Object.assign(I.l3,N,{
   sit:{t:"A magazine competition: “My town, then and now”",en:"The local magazine is running a writing competition. You talk to the editor, Harriet, and then write sentences for your article about how your town has changed.",pt:"A revista do bairro está com um concurso de textos. Você conversa com a editora, Harriet, e depois escreve frases para o seu artigo sobre como a sua cidade mudou.",pic:"📰🏘️🚲"},
   warmDone:W(2),
   warm:[
    ["I'd rather you ___ my laptop while I'm out.",["didn't use","don't use","not to use"],"recall","After I'd rather + another person, use the past."],
    ["I can't swim. I wish I ___ lessons as a child.",["had taken","have taken","would take"],"recall","It's a regret about the past, so use wish + had + participle."],
    ["I wish the neighbours ___ singing at midnight!",["would stop","will stop","are stopping"],"recall","Use wish + would when another person's habit annoys you."],
    ["We'd rather ___ the bus than pay for parking.",["take","to take","taking"],"recall","For yourself, use I'd rather + verb, without to."]],
   conv:[
    ["them","Thanks for coming in. So, you'd like to enter our “Then and now” competition?",""],
    ["me","I'd love to. **It's years since I wrote** anything creative, but the topic is perfect for me.",""],
    ["them","Why is that?",""],
    ["me","Having grown up here, I've watched the high street change. My grandfather would stop at every shop on Saturdays, and we never got home before lunch.",""],
    ["them","Lovely image! Start with that. **It's the first time anyone has mentioned** a grandfather. Everybody else just sends me dates.",""],
    ["me","So you don't want any facts?",""],
    ["them","A few, but the judges want to smell the bread. What's on the high street now?",""],
    ["me","Coffee, mostly. **That's the third café that's opened** this year, and **it's months since I saw** anyone carrying a loaf of bread!",""],
    ["them","Ha! Readers will relate to that. Just don't sound bitter. Is anything better than it was?",""],
    ["me","The cycle lanes, definitely. My mother tried them in May. **It was the first time she'd been** on a bike in thirty years!",""],
    ["them","Now that's an ending! Keep it under four hundred words, though.",""],
    ["me","No problem. When's the deadline?",""],
    ["them","The end of the month, and this time it's final. **It's only a week since we moved** it!",""],
    ["me","Then I'd better get started. You'll have my first paragraph by Friday.",""]],
   brk:[0,5,10],
   convQs:[
    ["What is Harriet mainly doing?",["Helping you to write something people will enjoy.","Checking that your facts about the town are right.","Explaining why the high street has changed so much."],"gist","She tells you how to start, what to avoid and how to finish."],
    ["What makes your idea different from the others?",["It starts from a personal memory.","It covers a longer period of time.","It gives more precise information."],"inference","Everybody else sends dates. Nobody else has mentioned a grandfather."],
    ["How do you feel about the changes in your town?",["You miss some things and welcome others.","You see them as a loss from start to finish.","You much prefer the town as it is today."],"feeling","You miss the bakeries, but you think the cycle lanes are an improvement."],
    ["What does Harriet suggest about the deadline?",["It won't be changed again.","It might be changed again.","It has never been changed."],"inference","They moved it a week ago, and this time it's final."]],
   ans:[-1,4,9,12],
   nuT:PP,nuEx:{},
   model:"My town, then and now\n\nHaving grown up in this town, I know its high street by heart. When I was a child, it used to be a maze of tiny shops, each with its own smell and sound. On Saturday mornings my grandfather would take me from the baker's to the hardware store, and he would stop to chat with every shopkeeper on the way. We never got home before lunch.\n\nIt's years since I last saw most of those shops. Today the same street is lined with coffee chains. In fact, that's the third café that has opened there this year, and it's months since I saw anyone carrying a loaf of bread. Walking past, I sometimes find it hard to recognise the place.\n\nAnd yet it would be unfair to say that everything has changed for the worse. The new cycle lanes have made the centre quieter and safer. In May, my mother tried them, and it was the first time she had been on a bike in thirty years. She hasn't stopped since.\n\nSo is my town better or worse than it was? Perhaps the honest answer is that it is simply different, and that the real challenge is to hold on to what made it special.",
   prodStep:"Your turn: my town, then and now",prodTitle:["Write three sentences for “My town, then and now”","Escreva três frases para “My town, then and now”"],prodIntro:["Think of a street, a shop or a habit in your town. Make the reader see it.","Pense numa rua, numa loja ou num costume da sua cidade. Faça o leitor enxergar a cena."],prodDone:["Real task: sentences for a magazine article","Tarefa real: frases para um artigo de revista"],prodUnit:["sentences","frases"],
   prod:[["Something that hasn't happened for a long time (It's years since…)","Algo que não acontece há muito tempo (It's years since…)","It's years since I last saw children playing in the square.","long"],["Something that has happened again (That's the second / third…)","Algo que aconteceu de novo (That's the second / third…)","That's the third supermarket that has opened near my house this year.","long"],["A first time in the past (It was the first time…)","Uma primeira vez no passado (It was the first time…)","In March they closed the main road to cars, and it was the first time I had heard birds there.","long"]],
   need:[["\\bsince\\b","Use It's years since + past: It's years since I last saw a market there.","Use It's years since + passado: It's years since I last saw a market there."],["\\b(first|second|third|fourth|fifth|sixth|\\w+th|2nd|3rd|1st)\\b","Use That's the third… + present perfect: That's the third café that has opened.","Use That's the third… + present perfect: That's the third café that has opened."],["\\b(first|second|third|only|last)\\s+(time|\\w+)\\b","Use It was the first time + had + participle: It was the first time I had heard birds there.","Use It was the first time + had + particípio: It was the first time I had heard birds there."]],
   checks:[
    ["\\b(it has|it's|has|have) (\\w+ )?(years|ages|months|weeks|days) that\\b","Use since, not that: It's years since I last saw her.","Use since, e não that: It's years since I last saw her."],
    ["\\b(that's|this is|it's|that is|it is) the (first|second|third|fourth|fifth|\\w+th) time (that )?(i|you|we|they|he|she) (see|do|go|make|hear|come|visit|watch|eat|call|try|read|lose|forget)(e?s)?\\b","After the third time, use the present perfect: That's the third time I've visited.","Depois de the third time, use o present perfect: That's the third time I've visited."],
    ["\\bit was the (first|second|third|\\w+th) time (that )?(i|you|we|they|he|she) (have|has|'ve)\\b","In a past story, use had + participle: It was the first time I had been there.","Numa história no passado, use had + particípio: It was the first time I had been there."]],
   prac:[
    ["It's ages since we ___ to the cinema.",["last went","last go","are last going"],"grammar","After It's ages since, use the past simple for the last time it happened."],
    ["That's the second time you ___ your keys this week!",["'ve lost","lose","had lost"],"grammar","You are counting up to now, so use the present perfect."],
    ["It was the first time I ___ on television, and my hands were shaking.",["had been","have been","will be"],"grammar","The story is in the past, so the present perfect becomes had + participle."],
    ["How long is it ___ you last spoke to your cousin?",["since","that","for"],"grammar","In this pattern, English uses since, even in a question."],
    ["“It's six months since I had a day off.” What does it mean?",["My last day off was six months ago.","I had a day off every six months.","My next day off is in six months."],"grammar","Since points back to the last time it happened."],
    ["___ in three different countries, Nadia finds it easy to make friends.",["Having lived","Have lived","Being lived"],"grammar","Having + participle gives the earlier action that explains the present."],
    ["I wish somebody ___ a photo of the old market before it closed.",["had taken","has taken","would take"],"grammar","The market has gone. For a regret about the past, use wish + had + participle."]],
   cans:[["I can say how long ago something last happened: It's years since I wrote anything.","Eu sei dizer há quanto tempo algo não acontece: It's years since I wrote anything."],["I can count what has happened so far: That's the third café that's opened.","Eu sei contar o que já aconteceu até agora: That's the third café that's opened."],["I can write about a place with vivid detail and a balanced view.","Eu sei escrever sobre um lugar com detalhes vivos e uma visão equilibrada."]]});
  delete I.l3.nuX;
  I.l3.nuEx[PP]=["It's years since I wrote anything creative.","That's the third café that's opened this year.","It was the first time she'd been on a bike in thirty years!"];
  Object.assign(G[PP],{
   story:'You '+R("want")+' to enter a competition, but '+Y("it's years since")+' you '+Y("wrote")+' anything. You '+R("tell")+' Harriet about your grandfather, and she '+R("smiles")+': “'+Y("It's the first time")+' anyone '+Y("has mentioned")+' a grandfather!” Then you '+R("describe")+' the new cafés: “'+Y("That's the third")+' one that'+Y("'s opened")+' this year!”',
   leg:leg("Pink = the other verbs in the story","Yellow = since…, the first…, the third…"),
   vis:grid("It is years since plus past simple. That is the third time plus present perfect. It was the first time plus had and participle.",[["how long ago",Y("It's years since")+" I "+Y("wrote")+" anything."],["so far",Y("That's the third")+" that"+Y("'s opened")+"."],["in a story",Y("It was the first time")+" she"+Y("'d been")+" on a bike."]]),
   rule:"These patterns choose the tense: since + past simple, the third time + present perfect.",
   uses:[
    {n:"How long ago",v:{t:{now:250,d:[[60,"last wrote","o",76]],b:[[60,250,"years"]]}},u:"Use It's years since + past simple for the last time.",e:"It's years [since I wrote] anything creative."},
    {n:"Counting up to now",v:{t:{now:250,d:[[130,"1","o"],[175,"2","o"],[220,"3","o"]]}},u:"After That's the first, second or third…, use the present perfect.",e:"That's the third café that[’s opened] this year."},
    {n:"Counting in a story",v:{two:[["now","It's the first time she**'s been** …",0],["then","It was the first time she**'d been** …",1]]},u:"When is becomes was, has becomes had.",e:"It was the first time she[’d been] on a bike."}],
   form:[Y("It's years since")+" I "+Y("saw")+" her.","since + past simple",Y("That's the third time")+" I"+Y("'ve asked")+".","the third time + present perfect"],
   ex:["It's ages "+Y("since")+" I last "+Y("went")+" to the cinema.","It was "+Y("the first time")+" I "+Y("had flown")+" alone."],
   tip:"Portuguese says “faz anos que não escrevo”, with não. English has no negative here: "+Y("It's years since I wrote")+" anything.",
   qs:[["It's months since you ___ anyone carrying a loaf of bread.",["saw","see","are seeing"]],["Another café! That's the third one that ___ this year.",["has opened","opens","had opened"]],["“It's only a week since we moved it.” When was the deadline moved?",["Seven days ago.","Seven weeks ago.","It moves every week."]]]});
  par(id,2,{uses:[["**It's years since** + **past simple** says how long ago something last happened.",["**It's ages since** I last **saw** her.","**It's a week since** we **moved** the deadline."]],["**That's the third time** + **present perfect** counts up to now.",["**That's the third time** I**'ve asked** you."]],["**It was the first time** + **had + participle** counts in a past story.",["**It was the first time** I **had been** on a plane."]],["**Having + participle** is the earlier action. **Was going to** is a plan that didn't happen.",["**Having finished** the exam, she went home.","I **was going to** call you, but my phone died."]]],
   gx:{tips:["Say It's years since I saw her, without a negative verb.","After the first, second or third time, use the present perfect: That's the third time I've asked you.","In a past story, use had + participle: It was the first time I had flown."],tl:[["Faz séculos que não a vejo.","It's ages since I last saw her."]],note:"Portuguese says faz anos que não. English says It's years since + the last time it happened."},
   hook:"It's years since I SAW · the third time I'VE ASKED.",kw:"since,the third time,the first time,Having,was going to",hlt:["Faz séculos|It's ages since"],say:{note:"Portuguese needs a negative: faz anos que não a vejo. English doesn't: It's years since I saw her."}});
  GR[id].qc=[["When I was a child, we ___ visit my aunt every Sunday.",["would","were used to","use to"]],["I can't get used to ___ in the dark.",["working","work","worked"]],["I wish I ___ that email. It was a mistake.",["hadn't sent","haven't sent","wouldn't send"]],["I'd rather you ___ him the truth.",["told","tell","will tell"]],["That's the second time she ___ the bus this week.",["has missed","misses","had missed"]]];
  /* Key Word Squeeze mixes the three points, so it closes the module */
  LESSON_GAME[id]=["penalty","darts","kwt"];
 })();

 /* =====================================================================  c1-2  ===================================================================== */
 (function(){
  var id="c1-2",I=INPUT2[id],m=mod(id),G=GSL[id],MX="Mixed conditionals: If I had…, I'd be…",IV="Inversion: Had I known… · Never have I…",CL="Conditional linkers: provided · as long as · unless · but for";
  CAN[id]="imagine how a different past would change my life now";

  /* Lesson 1 · two offers: mixed conditionals */
  I.grN=1;
  I.conv=[
   ["them","So, two offers on the table. Which one excites you more?",""],
   ["me","Honestly? The one in Lisbon. But the salary in Manchester keeps me awake at night.",""],
   ["them","Fair enough. Mind you, **if you had accepted** that bank job last year, you**'d be earning** even more now.",""],
   ["me","True, but **if I were** the kind of person who only thinks about money, I**'d have said** yes.",""],
   ["them","Good point. Look at me. **If I hadn't left** finance, I**'d** still **be working** sixty-hour weeks.",""],
   ["me","Really? I always thought you loved working in the City.",""],
   ["them","Not at all. I barely saw my family. My daughter used to call me “the man who lives upstairs”!",""],
   ["me","Ouch! That's exactly my worry. The Lisbon team seems much more relaxed.",""],
   ["them","And it would feel like home. **If you didn't speak** Portuguese, you**'d** never **have applied**.",""],
   ["me","And **if you hadn't encouraged** me, I **wouldn't be sitting** here with two offers! I'm just terrified of making the wrong choice.",""],
   ["them","There's no perfect choice. But **if I were** you, I**'d have called** Lisbon already!",""],
   ["me","All right, Lisbon it is! I'll call them tomorrow.",""],
   ["them","Tomorrow? **If you'd called** this morning, we**'d be celebrating** by now. Here, use my phone!",""]];
  I.brk=[0,4,8];
  I.convQs=[
   ["What is David helping you to do?",["Choose between two good offers.","Ask for a much better salary.","Find work in a different field."],"gist","He compares the two offers with you and tells you what he would have done."],
   ["What do we learn about the bank job?",["You turned it down.","You left it last year.","You may still get it."],"inference","“If you had accepted that bank job” means that you didn't accept it."],
   ["Why does David mention his daughter?",["To show what his old job cost him.","To explain why he moved house.","To prove that children grow up fast."],"inference","He worked so much that she hardly knew him. That was the price of the money."],
   ["How does David feel about your plan to call tomorrow?",["He'd like you to act sooner.","He thinks you need more time.","He's afraid you'll say no."],"feeling","If you had called this morning, you would be celebrating by now, so he gives you his phone."]];
  I.ans=[-1,3,6,11];
  I.text.body=I.text.body.replace("**had had** as many options as we do, they **would** probably **feel** just as lost.","**had grown up** with as many options as we have, they **would** probably **feel** just as lost today.");
  I.textQs.forEach(function(q){if(/fears? regret|parallel life/.test(q[0]))q[3]="If we could see that other life clearly, we would have noticed its problems too."});
  m.sit.pt="Você tem duas propostas de emprego e conversa com um mentor sobre a decisão.";m.sit.pic="🔀💼🌊";
  m.sit.turns=[
   ["So, which offer are you going to accept?",["The one in Lisbon. If I didn't love the sea, I'd never have applied.","The one in Lisbon. If I don't love the sea, I'd never have applied.","The one in Lisbon. If I didn't love the sea, I'd never had applied."],"A fact about now explains the past: if + past, would have + participle."],
   ["You said no to the bank last year. Any regrets?",["None. If I'd accepted, I'd be miserable now.","None. If I'd accepted, I'll be miserable now.","None. If I would have accepted, I'd be miserable now."],"A different past changes the present: if + had + participle, would + verb."],
   ["And if you'd stayed in your first job, where would you be now?",["If I'd stayed there, I'd probably be a manager now.","If I'd stayed there, I'd probably been a manager now.","If I'd stayed there, I'll probably be a manager now."],"The result is about now, so use would + verb: I'd be a manager."],
   ["Why didn't you ask me for help sooner?",["If I weren't so stubborn, I'd have called you weeks ago.","If I weren't so stubborn, I'd call you weeks ago.","If I wouldn't be so stubborn, I'd have called you weeks ago."],"You are still stubborn, but the call was in the past: would have + participle."]];
  Object.assign(SITX[id],{b:["If I didn't love the sea, I'd never have applied","If I'd accepted, I'd be","If I'd stayed there, I'd probably be","If I weren't so stubborn, I'd have called"],
   pt:[["Então, qual proposta você vai aceitar?","A de Lisboa. Se eu não amasse o mar, nunca teria me candidatado."],["Você disse não ao banco no ano passado. Algum arrependimento?","Nenhum. Se eu tivesse aceitado, hoje estaria infeliz."],["E se você tivesse ficado no primeiro emprego, onde estaria agora?","Se eu tivesse ficado lá, provavelmente estaria na gerência agora."],["Por que você não me pediu ajuda antes?","Se eu não fosse tão teimoso(a), teria ligado para você semanas atrás."]],
   q:["How do you feel about saying no to the bank?",["I'm glad I did it.","I regret it a little.","I'd like another chance."]],
   rem:["Remember the mentor? In \"If I'd accepted, I'd be miserable now\", a different past changes the present. In \"If I weren't so stubborn, I'd have called you\", a fact about now explains the past.","Lembra do mentor? Em \"If I'd accepted, I'd be miserable now\", um passado diferente muda o presente. Em \"If I weren't so stubborn, I'd have called you\", um fato de agora explica o passado."]});
  m.build=["If I'd stayed, I'd be earning more now.","We'd be dry if we had brought umbrellas.","If she weren't shy, she'd have applied.","My knee wouldn't hurt if I hadn't fallen."];
  Object.assign(G[MX],{
   story:'Last year you '+R("turned down")+' a job at a bank. Today you '+R("have")+' two new offers, but you '+R("earn")+' less than you could. Your mentor '+R("smiles")+': “'+Y("If you had accepted")+' that job, you'+Y("'d be earning")+' more now.”',
   rule:"Mix the times when the past changes the present, or when a fact about now explains the past.",
   uses:[
    {n:"The past changes now",v:{t:{now:230,im:[[70,"had accepted"],[230,"'d be richer"]],a:[[82,222]],tx:[[70,76,"past","cu-tm"]]}},u:"Use if + had + participle, and would + verb for now.",e:"If you [had accepted] that job, you[’d be earning] more now."},
    {n:"Now explains the past",v:{two:[["a fact about me now","If I **were** braver, …",0],["a result in the past","I**'d have said** yes.",1]]},u:"Use if + past simple, and would have + participle for the past.",e:"If you [didn't speak] Portuguese, you[’d never have applied]."}],
   form:["If I "+Y("had taken")+" it,","had + participle: the past","I "+Y("would be")+" there now.","would + verb: the present"],
   tip:"Portuguese mixes the times too: “Se eu tivesse aceitado, estaria em Londres hoje.” Never put would after if: If I "+Y("had accepted")+", I "+Y("would be")+" in London now.",
   qs:[["If you had accepted the bank job, you ___ more now.",["'d be earning","'ll be earning","had earned"]],["I'm so shy! If I ___, I would have spoken to her yesterday.",["weren't","am not","wouldn't be"]],["“If you hadn't encouraged me, I wouldn't be here.” This means…",["You encouraged me, so I'm here.","You didn't help me, but I'm here.","You'll encourage me, so I'll come."]]]});
  var U=USES[id][0],T=GX[id][0].tl;
  par(id,2,{uses:[U[1],U[2],U[3],["**Supposing** means what if.",["**Supposing** you lost your job, what would you do?"]]],
   gx:{tips:["After provided, as long as and unless, use the present for the future: I'll start in May, provided I find a flat.","Unless already means if not, so don't add another not.","After but for, use a noun: But for your help, I would have failed."],tl:T.filter(function(r){return !/accepted/.test(r[1])}),note:"Portuguese uses the subjunctive (desde que volte, a menos que chova). English uses the present simple: provided you come, unless it rains."},
   hook:"UNLESS = IF NOT. One negative is enough.",kw:"provided,as long as,unless,but for,supposing",hlt:["Desde que|Provided","A menos que|Unless","Se não fosse você|But for you"],say:C1SAY[id][0]});
  par(id,0,{uses:[["**A past cause, a present result**: if + **had + participle**, **would + verb**.",["If I **had taken** the job, I **would be** in London now.","If she **hadn't missed** the flight, she **would be** here."]],["**A present fact, a past result**: if + **past simple**, **would have + participle**.",["If I **were** braver, I **would have accepted**.","If he **didn't love** music, he **wouldn't have become** a DJ."]]],
   gx:{tips:["Look at the time words. Now or today needs would + verb, and last year needs would have + participle.","Never put would after if: If I had known, not “If I would have known”.","A past cause can have a present result: If I had taken the job, I would be in London now."],tl:T.filter(function(r){return /accepted/.test(r[1])}),note:"Portuguese mixes the times in the same way: se eu tivesse aceitado, estaria em Londres."},
   hook:"Two times in one sentence: If I HAD GONE then, I'D BE there now.",kw:"had,would be,were,would have",hlt:["estaria|would be"],say:{note:"Portuguese mixes the times too: se eu tivesse aceitado, estaria em Londres. The trap is would after if."}});
  GR[id].qc=[["If I had studied medicine, I ___ a doctor now.",["would be","would have been","will be"]],["If he weren't so shy, he ___ to her at the party last night.",["would have spoken","would speak","had spoken"]],["Never ___ such a beautiful place.",["have I seen","I have seen","I saw"]],["___ you need help, call me.",["Should","If should","Would"]],["Unless you ___, you'll be late.",["hurry","don't hurry","won't hurry"]]];
  expr(id,["c|on the table|offered to you, and you can accept it|na mesa, disponível|There are two offers on the table.","c|keep someone awake at night|to worry someone a lot|tirar o sono de alguém|Money problems keep him awake at night.","c|mind you|used to add something that changes the picture|se bem que, mas olha|It was expensive. Mind you, it was delicious.","c|Lisbon it is!|that's our final choice|então vai ser Lisboa!|No fish today? Pizza it is, then!"],["weigh up","take the plunge","a turning point","turn down"]);
  WV[id]=WV[id].map(function(x){return /\|rusty\|/.test(x)?"😱|terrified||extremely frightened of something that may happen":/\|pick it up\|/.test(x)?"🏦|the City||the business district of London, where many banks have their offices":x});

  /* Lesson 2 · the podcast: inversion */
  Object.assign(I.l2,N,{
   sit:{t:"A podcast interview with a mountaineer",en:"You host a podcast about big decisions. Today you interview Jess, a mountaineer who turned back just before the summit of a famous peak.",pt:"Você apresenta um podcast sobre grandes decisões. Hoje entrevista a Jess, uma alpinista que desistiu pouco antes do cume de uma montanha famosa.",pic:"🎙️🏔️⛈️"},
   warmDone:W(1),
   warm:[
    ["If we had bought tickets in March, we ___ in the front row now.",["would be sitting","would have sat","will be sitting"],"recall","The cause is in the past, but the result is now: would + verb."],
    ["If Olivia ___ heights, she would have come up the tower with us yesterday.",["liked","likes","would like"],"recall","She doesn't like heights. A fact about now goes into the past after if."],
    ["You wouldn't be so tired today if you ___ to bed earlier.",["had gone","have gone","would have gone"],"recall","You went to bed late. To change the past, use if + had + participle."],
    ["If my brother weren't so proud, he ___ last week.",["would have apologised","would apologise","had apologised"],"recall","He is still proud, but the result was last week: would have + participle."]],
   conv:[
    ["me","Jess, welcome to the show. You were only two hundred metres from the summit. What happened?",""],
    ["them","We'd been climbing for nine hours, and **hardly had we stopped** for water when the sky turned black. **Had we carried on**, we'd have been caught in the storm.",""],
    ["me","That must have been an agonising decision.",""],
    ["them","It was. **Never have I felt** so torn. Months of training, and the top was right there!",""],
    ["me","Do you ever think about what might have been?",""],
    ["them","Sometimes. If I'd reached the top, I'd probably be a little more famous now. I'd also be missing three toes, like the climber behind us.",""],
    ["me","Ouch! The right decision, then.",""],
    ["them","Absolutely. **Not only did we come back** safely, but we helped another team down, too.",""],
    ["me","How did your sponsors react?",""],
    ["them","**Rarely have I seen** people so supportive. **Should I try** again next year, they'll pay for the whole trip.",""],
    ["me","And will you?",""],
    ["them","**Were it** up to me, I'd leave tomorrow, but my mother has hidden my boots!",""],
    ["me","Well, the mountain isn't going anywhere, and neither are your toes!",""]],
   brk:[0,4,8],
   convQs:[
    ["What is the main point of Jess's story?",["Turning back can be the right choice.","Training matters more than the weather.","Good sponsors make every climb possible."],"gist","She lost the summit, but everyone came back safely, and she doesn't regret it."],
    ["How did Jess feel when the weather changed?",["Pulled in two directions.","Relieved that it was over.","Annoyed with her own team."],"feeling","She had never felt so torn. The top was near, but the storm was dangerous."],
    ["What can we infer about the climber behind them?",["They went on and got hurt.","They turned back in time.","They became rather famous."],"inference","That climber lost three toes. Jess's team stopped and didn't."],
    ["What is stopping Jess from going back now?",["Someone in her family is against it.","Her sponsors haven't agreed to pay.","She has lost interest in climbing."],"inference","She'd leave tomorrow, but her mother has hidden her boots."]],
   ans:[-1,3,5,11],
   nuT:IV,nuEx:{},
   prodStep:"Your turn: three sentences for a podcast",prodTitle:["Tell your own story with impact","Conte a sua história com impacto"],prodIntro:["A podcast has invited you to talk about your life. Write three sentences that people will remember.","Um podcast convidou você para falar da sua vida. Escreva três frases que as pessoas vão lembrar."],prodDone:["Real task: three sentences for a podcast","Tarefa real: três frases para um podcast"],prodUnit:["sentences","frases"],
   prod:[["A different past, without if (Had I…)","Um passado diferente, sem if (Had I…)","Had I studied harder at school, I'd have become an engineer."],["Something exceptional (Never have I… / Rarely have I…)","Algo excepcional (Never have I… / Rarely have I…)","Never have I seen a sunset as beautiful as the one in Jericoacoara."],["An offer to the listeners (Should you…)","Uma oferta para os ouvintes (Should you…)","Should you ever visit my city, I'll show you the best bakery."]],
   need:[["\\bhad (i|we|they|he|she|you|it)\\b|(^|[.!?,;]\\s*)had (?!to\\b)","Use Had I + participle, without if: Had I studied harder, I'd have…","Use Had I + particípio, sem if: Had I studied harder, I'd have…"],["\\b(never|rarely|seldom|not once|only once|hardly ever|hardly|little|not only|no sooner|only then|nowhere)\\b[^.]{0,25}\\b(have|had|did|do|does|has|was|were|is|are|am|will|would|could|can) (i|we|you|he|she|it|they|my|our|the|people|anyone|there)\\b","Use Never or Rarely + auxiliary + person: Never have I seen…","Use Never ou Rarely + auxiliar + pessoa: Never have I seen…"],["\\bshould (you|anyone|anybody|any|your|the)\\b","Use Should you + verb: Should you ever visit my city, …","Use Should you + verbo: Should you ever visit my city, …"]],
   checks:[
    ["\\bhad (i|you|he|she|we|they) (knew|went|saw|did|was|were|took|ate|wrote|gave|came|chose)\\b","After Had I, use the participle: Had I known, Had I gone.","Depois de Had I, use o particípio: Had I known, Had I gone."],
    ["(^|[.!?]\\s*)(never|rarely|seldom|not only|hardly ever|little) (i|you|he|she|we|they) (have|had|did|do|was|am|will|can)\\b","After a negative word at the start, the auxiliary comes first: Never have I…","Depois de palavra negativa no começo, o auxiliar vem antes: Never have I…"],
    ["\\bif (had|should|were) (i|you|he|she|we|they)\\b","Drop if when you invert: Had I known, not “If had I known”.","Tire o if quando inverter: Had I known, e não “If had I known”."],
    ["\\bshould you (to|will|would)\\b","After Should you, use the verb without to: Should you need help, …","Depois de Should you, use o verbo sem to: Should you need help, …"]],
   prac:[
    ["___ I known about the traffic, I'd have left earlier.",["Had","If","Did"],"grammar","Had I known means If I had known. When had comes first, if disappears."],
    ["Never ___ such a kind letter from a stranger.",["have I received","I have received","I received"],"grammar","Never is at the start, so the auxiliary comes before the subject."],
    ["___ you need any help with your luggage, just ring the bell.",["Should","Would","Had"],"grammar","Should you need means If you need. It's polite and formal."],
    ["Not only ___ late, but he also forgot the tickets.",["was he","he was","he did"],"grammar","After Not only at the start, the verb be comes before the subject."],
    ["Hardly had we put up the tent ___ it started to snow.",["when","that","then"],"grammar","Use Hardly had + subject + participle, and then when. The two things were very close."],
    ["By the time the rescue team arrived, we ___ for six hours.",["had been waiting","have been waiting","are waiting"],"grammar","The waiting started before another past moment: had been + -ing."],
    ["If she had taken the job in Paris, she ___ French every day now.",["would be speaking","would have spoken","will be speaking"],"grammar","The past is different and the result is now: would + verb."]],
   cans:[["I can make a sentence stronger: Never have I felt so torn.","Eu sei deixar uma frase mais forte: Never have I felt so torn."],["I can replace if with had, should or were: Had we carried on, …","Eu sei trocar if por had, should ou were: Had we carried on, …"],["I can tell a dramatic story: Hardly had we stopped when the sky turned black.","Eu sei contar uma história dramática: Hardly had we stopped when the sky turned black."]]});
  I.l2.nuEx[IV]=["Had we carried on, we'd have been caught in the storm.","Never have I felt so torn.","Should I try again next year, they'll pay for the whole trip."];
  Object.assign(G[IV],{
   story:'Jess '+R("turned back")+' near the summit. “'+Y("Hardly had we stopped")+' when the sky '+R("turned")+' black. '+Y("Had we carried on")+', we\'d have been caught in the storm. '+Y("Never have I felt")+' so torn.” Her sponsors '+R("were")+' kind. “'+Y("Should I try")+' again, they\'ll pay for it.”',
   rule:"Put the auxiliary before the subject instead of if, or after a negative word at the start.",
   uses:[
    {n:"Instead of if",v:{s:[["If you need","n"],["Should you need","k"]],ar:true,note:"Had I… · Were I… · Should you…"},u:"Drop if and put had, should or were first.",e:"[Had we carried on], we'd have been caught."},
    {n:"After a negative word",v:{s:[["Never","k"],["have","v"],["I","n"],["felt…","n"]],note:"Rarely · Not only · Hardly · Little"},u:"First the negative word, then the same order as a question.",e:"[Rarely have I seen] people so supportive."},
    {n:"No auxiliary? Add do",v:{two:[["We came back.","Not only **did** we **come** back, …",1],["People say it.","Rarely **do** people **say** it.",0]]},u:"With the present or past simple, add do, does or did.",e:"[Not only did we come] back, but we helped others."}],
   tip:"When a negative word starts the sentence, use the order of a question: "+Y("Never have I")+" felt so torn. It isn't a question, so there is no question mark.",
   qs:[["“___ we carried on, we'd have been caught in the storm.”",["Had","Should","Have"]],["“Rarely ___ people so supportive,” says Jess.",["have I seen","I have seen","I saw"]],["“Should I try again, they'll pay for the trip.” This means…",["If I try again, they'll pay.","I ought to try it again.","They should pay for the trip."]]]});
  GRSET(id,IV,{form:[["Had + subject","Had I known, I would have come. (If I had known)"],["Should + subject","Should you need help, call me. (If you need)"],["Were + subject","Were I you, I'd apologise. (If I were you)"],["Never / Rarely","Never have I seen such chaos. · Rarely do people complain."],["Not only","Not only does she sing, but she also dances."],["No sooner… than","No sooner had I arrived than it started to rain."],["Hardly… when","Hardly had we stopped when the sky turned black."],["Little / Under no circumstances","Little did they know… · Under no circumstances should you open it."]]});

  /* Lesson 3 · the call from Lisbon: conditional linkers */
  Object.assign(I.l3,N,{
   sit:{t:"Accepting the Lisbon offer",en:"Mr Costa from the Lisbon office calls because your start date has to change. After the call, you write to accept the offer, with your conditions.",pt:"O Sr. Costa, do escritório de Lisboa, liga porque a sua data de início precisa mudar. Depois da ligação, você escreve para aceitar a proposta, com as suas condições.",pic:"📞📅🏠"},
   warmDone:W(2),
   warm:[
    ["___ I you, I'd read the contract again.",["Were","If","Am"],"recall","Were I you means If I were you. When were comes first, if disappears."],
    ["Rarely ___ a whole weekend without emails.",["do I have","I have","I do have"],"recall","With the present simple, add do after rarely: Rarely do I have…"],
    ["___ you change your mind, the offer is still open.",["Should","Would","Did"],"recall","Should you change means If you change. It's formal and polite."],
    ["Little ___ that her first email would change her life.",["did she know","she knew","she did know"],"recall","Little is at the start, so use did + subject + verb."]],
   conv:[
    ["them","Good morning! I'm calling about your start date. I hear there's a small problem.",""],
    ["me","I'm afraid so. I was due to start in March, but my current project is running late. I'll have finished it by May.",""],
    ["them","May is fine with us, **as long as** you can join our planning meeting online in April.",""],
    ["me","That's no trouble at all, **provided that** it isn't before breakfast!",""],
    ["them","It's at ten. Now, have you found somewhere to live?",""],
    ["me","Not yet. **Unless** I find a flat soon, I'll be sleeping in the office!",""],
    ["them","Please don't. The last person who tried it set off the alarm! Our relocation team will find you a flat, **provided** you send them your dates.",""],
    ["me","That's a huge relief. **But for** your team, I'd be spending every evening on property websites.",""],
    ["them","They're very good. Is there anything else on your mind?",""],
    ["me","Just one thing. What language are the meetings in?",""],
    ["them","English, **unless** the client prefers Portuguese. Would that be a problem?",""],
    ["me","Not at all. My jokes are terrible in both!",""],
    ["them","Then you'll fit in perfectly. Could you confirm everything in writing by five?",""]],
   brk:[0,4,8],
   convQs:[
    ["What is the main purpose of the call?",["To settle the details of a new job.","To offer you a post in another team.","To complain about a delayed project."],"gist","You talk about the start date, a flat and the language of the meetings."],
    ["On what condition does Mr Costa accept the new date?",["You take part in a meeting first.","You finish your project in March.","You come to the office in April."],"paraphrase","May is fine as long as you can join the planning meeting online in April."],
    ["What does Mr Costa imply about sleeping in the office?",["Somebody has already done it.","It's allowed for a few nights.","New staff often ask about it."],"inference","The last person who tried it set off the alarm."],
    ["What can we infer about your Portuguese?",["You could use it at work.","You hope to learn it soon.","You find it hard to follow."],"inference","A meeting in Portuguese isn't a problem, and you can even tell jokes in it."]],
   ans:[-1,2,6,11],
   nuT:CL,nuEx:{},
   model:"Dear Mr Costa,\n\nThank you for your call this morning and for being so flexible about my start date. I am delighted to accept your offer of a position in the Lisbon office.\n\nAs we discussed, I will have finished my current project by the end of April, so I would be happy to start on 4 May, provided that the relocation team is able to help me find a flat before then. I can also join the planning meeting online in April, as long as I receive the agenda a few days in advance.\n\nUnless I hear otherwise, I will send the team my dates and documents on Friday. Should you need anything else from me, please do not hesitate to let me know.\n\nBut for your team's support, I would have found this decision much harder. I look forward to meeting everyone in May.\n\nKind regards,\n[Your name]",
   prodStep:"Your turn: a formal email",prodTitle:["Write a formal email accepting the offer","Escreva um e-mail formal aceitando a proposta"],prodIntro:["Write three sentences to Mr Costa. Accept the offer, give your conditions and say thank you. Keep a formal tone.","Escreva três frases para o Sr. Costa. Aceite a proposta, diga as suas condições e agradeça. Mantenha o tom formal."],prodDone:["Real task: a formal email accepting an offer","Tarefa real: um e-mail formal aceitando uma proposta"],prodUnit:["parts","partes"],
   prod:[["Accept with a condition (provided that / as long as)","Aceite com uma condição (provided that / as long as)","I am delighted to accept your offer, provided that I can start in May.","long"],["Say what you will do if nothing changes (unless)","Diga o que você vai fazer se nada mudar (unless)","Unless I hear otherwise, I will send you the signed contract on Friday.","long"],["Thank them for something that made a difference (but for)","Agradeça por algo que fez diferença (but for)","But for your team's support, I would have found this decision much harder.","long"]],
   need:[["\\b(provided|providing|as long as|so long as|on (the )?condition)\\b","Use provided that or as long as: …, provided that I can start in May.","Use provided that ou as long as: …, provided that I can start in May."],["\\bunless\\b","Use unless + positive verb: Unless I hear otherwise, …","Use unless + verbo afirmativo: Unless I hear otherwise, …"],["\\bbut for\\b","Use But for + noun: But for your support, I would have…","Use But for + substantivo: But for your support, I would have…"]],
   checks:[
    ["\\b(provided|providing|as long as|unless) (that )?(i|you|he|she|we|they|it) (will|won't|would)\\b","After provided, as long as and unless, use the present: provided that you send it today.","Depois de provided, as long as e unless, use o presente: provided that you send it today."],
    ["\\bunless (i|you|he|she|we|they|it) (don't|doesn't|do not|does not|am not|isn't|aren't)\\b","Unless is already negative: Unless I hear otherwise, …","Unless já é negativo: Unless I hear otherwise, …"],
    ["\\bbut for (i|you|he|she|we|they) (\\w+ed|was|were|had|gave|found)\\b","After but for, use a noun: But for your help, …","Depois de but for, use um substantivo: But for your help, …"]],
   prac:[
    ["___ your directions, we would still be driving around the airport.",["But for","Unless","Provided"],"grammar","After but for, use a noun. It means if it hadn't been for your directions."],
    ["The club will lend you a racket, ___ that you return it clean.",["provided","unless","despite"],"grammar","Provided that means only if. Returning it clean is the condition."],
    ["You can borrow my car as long as you ___ it back by six.",["bring","will bring","would bring"],"grammar","After as long as, use the present, even when you talk about the future."],
    ["We'll have to cancel the course unless more people ___ up.",["sign","don't sign","won't sign"],"grammar","Unless already means if not, so the verb is positive."],
    ["“I'll come unless I'm working.” When will the speaker come?",["Only if they're free.","Only if they're working.","Whether they work or not."],"grammar","Unless I'm working means if I'm not working."],
    ["Don't worry about the painting. I ___ it by the time you move in.",["will have finished","will have finish","will finishing"],"grammar","It'll be complete before a moment in the future: will have + participle."],
    ["___ the flat be too small, we can help you find another one.",["Should","Would","If"],"grammar","Should the flat be too small means If the flat is too small."]],
   cans:[["I can set a condition: I'll start in May, provided I find a flat.","Eu sei impor uma condição: I'll start in May, provided I find a flat."],["I can give an exception: Meetings are in English unless the client prefers Portuguese.","Eu sei dar uma exceção: Meetings are in English unless the client prefers Portuguese."],["I can thank someone in a formal email: But for your help, …","Eu sei agradecer num e-mail formal: But for your help, …"]]});
  I.l3.nuEx[CL]=["May is fine with us, as long as you can join our planning meeting online in April.","Unless I find a flat soon, I'll be sleeping in the office!","But for your team, I'd be spending every evening on property websites."];
  Object.assign(G[CL],{
   story:'Mr Costa '+R("calls")+' about your start date. May is fine, '+Y("as long as")+' you join a meeting in April. '+Y("Unless")+' you find a flat soon, you\'ll be sleeping in the office! But his team can help. '+Y("But for")+' them, you\'d be spending every evening on property websites.',
   leg:leg("Pink = the other verb in the story","Yellow = the words that give the condition"),
   vis:grid("Provided and as long as mean only if. Unless means if not. But for means if it had not been for.",[["only if","…, "+Y("provided")+" you send your dates."],["if … not",Y("Unless")+" I find a flat, …"],["without",Y("But for")+" your team, …"]]),
   rule:"Choose the linker that says exactly what kind of condition it is.",
   uses:[
    {n:"Only if",v:{two:[["provided (that)","formal",0],["as long as","everyday",1]]},u:"Use the present after them, even for the future.",e:"May is fine, [as long as] you [join] our meeting."},
    {n:"If not",v:{two:[["✓","unless I **find** one",1],["✗","unless I don't find one",0]]},u:"Unless is already negative, so the verb is positive.",e:"[Unless] I [find] a flat soon, I'll sleep here!"},
    {n:"Without this",v:{s:[["But for","k"],["your team","n"],["I'd be…","v"]]},u:"After but for, use a noun, not a sentence.",e:"[But for] your team, I[’d be spending] hours online."}],
   form:[Y("provided")+" / "+Y("as long as")+" + present","only if",Y("unless")+" + positive verb","if … not"],
   tip:Y("Unless")+" works like “a menos que”, and not like “se não”. It's already negative: Meetings are in English "+Y("unless")+" the client prefers Portuguese.",
   qs:[["May is fine, as long as you ___ the meeting in April.",["join","will join","would join"]],["Meetings are in English ___ the client prefers Portuguese.",["unless","otherwise","without"]],["“But for your help, I would have failed.” This means…",["You helped me, so I didn't fail.","You didn't help me, so I failed.","I failed although you helped me."]]]});
  /* clefts are taught in c1-5: that Cambridge tip goes with them */
  if(window.CAMTIP&&CAMTIP[id]){var cf=CAMTIP[id].filter(function(c){return /^Cleft/.test(c.h)});CAMTIP[id]=CAMTIP[id].filter(function(c){return cf.indexOf(c)<0});var C5=CAMTIP["c1-5"]||(CAMTIP["c1-5"]=[]);if(!C5.some(function(c){return /cleft/i.test(c.h)}))cf.forEach(function(c){C5.push(c)})}
 })();

 /* =====================================================================  c1-3  ===================================================================== */
 (function(){
  var id="c1-3",I=INPUT2[id],m=mod(id),G=GSL[id],WF="Word formation: class first, word second",NF="Nouns in formal English",CO="Collocations: face a challenge, raise awareness, heavy traffic";
  m.g="Word formation · nouns in formal English · collocations";
  CAN[id]="build the right form of a word to make my writing more formal";

  /* Lesson 1 · the application: word formation */
  I.grN=1;
  I.conv=[
   ["them","Right, your first line says “I want to go because I love to learn.” Let's make it more **persuasive**.",""],
   ["me","OK. How about “I am applying because of my **enthusiasm** for learning”?",""],
   ["them","Better. Or, even stronger, “My main **motivation** is a genuine **curiosity** about other cultures.”",""],
   ["me","That sounds great! Should I mention that I worked as a nurse first?",""],
   ["them","Definitely, and say what you did well. Admissions teams love concrete **achievements**.",""],
   ["me","Well, I helped with a campaign about healthy eating at my hospital.",""],
   ["them","Excellent! Then write about “my **contribution** to a healthy-eating campaign”.",""],
   ["me","Got it. And my weaknesses? I'm a bit **disorganised** sometimes.",""],
   ["them","Be honest but constructive. “I am working on my **organisational** skills.”",""],
   ["me","Nice! So, last question. Why should they choose me?",""],
   ["them","You tell me!",""],
   ["me","Because of my **reliability**, and my **ability** to stay calm under pressure.",""],
   ["them","Lovely. It sounds much more **professional** now. When do you have to send it?",""],
   ["me","In ten minutes. I did say I was **disorganised**!",""]];
  I.brk=[0,4,9];
  I.convQs=[
   ["What is Ms Grant mainly helping you with?",["The style of your application.","The choice of a course abroad.","Your answers for an interview."],"gist","You go through the text together and make the words more formal."],
   ["Why is the new first line better?",["It is more likely to convince the reader.","It says more about your previous jobs.","It is easier for anyone to understand."],"inference","Ms Grant wants it to be persuasive, so it has to convince people."],
   ["What is her advice about weaknesses?",["Admit one and show that you're improving.","Leave them out and focus on your successes.","Describe them as if they were strengths."],"paraphrase","She tells you to be honest but constructive: “I am working on my organisational skills.”"],
   ["What is funny about your last answer?",["It proves that your weakness is real.","It shows that you don't want to go.","It means that the text is no good."],"inference","You have only ten minutes left, so you really are disorganised."]];
  I.ans=[-1,2,8,12];
  I.text.body="For decades, employers judged candidates mainly by their **qualifications**. Today, however, there is a growing **awareness** that technical knowledge alone is not enough. Recruiters increasingly look for **adaptability**, **reliability** and the **ability** to work in teams. The reason is simple: as technology changes **rapidly**, specific skills become outdated, whereas the **capacity** to learn does not. In a recent survey, far more job adverts mentioned **communication** than ten years ago. This shift has clear **implications** for students. Instead of collecting certificates, they should look for experiences that develop **independence** and **resilience**, such as volunteering or studying abroad. **Admittedly**, soft skills are harder to measure, but their **significance** is difficult to deny.";
  I.textQs=[
   ["What is the extract mainly about?",["How employers' priorities are shifting.","Why qualifications are harder to obtain.","How volunteering leads to a good job."],"gist","Employers now care more about soft skills than they did before."],
   ["Why, according to the writer, do soft skills last longer?",["Learning ability doesn't go out of date.","Communication is mentioned in more adverts.","Teamwork is easier to measure than knowledge."],"paraphrase","Specific skills become outdated, whereas the capacity to learn does not."],
   ["What does the writer imply about certificates?",["On their own, they are no longer enough.","Students should try to collect more of them.","They are the best proof of reliability."],"inference","Students should look for experiences instead of just collecting them."],
   ["What is the writer's position on soft skills?",["Supportive, despite one reservation.","Cautious, as they are so hard to measure.","Neutral, as the survey proves nothing."],"feeling","The writer admits that they are harder to measure, but insists that they matter."],
   ["The survey was carried out in Brazil.",["The text doesn't say","True","False"],"tfng","No country is mentioned."],
   ["In the text, “outdated” means…",["no longer current.","hard to understand.","learned too late."],"vocab","An outdated skill belongs to the past. It isn't useful any more."]];
  m.sit.pic="📝🎓⏳";
  Object.assign(SITX[id],{b:["motivation","passion","achievement","contribution","disorganised","organisational","reliability","ability"],
   pt:[["A sua primeira frase diz: “Quero ir porque adoro aprender.” Dá para deixar mais forte?","Que tal: “Minha principal motivação é uma paixão verdadeira por aprender”?"],["Bom. Você trabalhou na enfermagem, não foi? O que você conquistou no hospital?","Minha maior conquista foi a minha contribuição para uma campanha de alimentação saudável."],["E os seus pontos fracos?","Às vezes sou desorganizado(a), mas estou trabalhando nas minhas habilidades de organização."],["Última coisa: por que deveriam escolher você?","Pela minha confiabilidade e pela minha capacidade de enfrentar desafios com calma."]],
   q:["Which achievement do you decide to mention?",["A campaign at a hospital","A prize at university","A charity event at school"]],
   rem:["Remember the careers adviser? \"Achieve\" is a verb, and \"my achievement\" is a noun. \"Organise\" is a verb, and \"organisational skills\" needs an adjective. Word class first, then the word.","Lembra da orientadora? \"Achieve\" é verbo, e \"my achievement\" é substantivo. \"Organise\" é verbo, e \"organisational skills\" pede um adjetivo. Primeiro a classe da palavra, depois a palavra."]});
  m.build=["His handwriting is almost illegible.","Too much sugar is detrimental to your health.","Her generosity surprised us all.","The staff were incredibly helpful."];
  Object.assign(G[WF],{
   rule:"First decide what the gap needs: a noun, an adjective, an adverb or a verb. Then choose the ending.",
   uses:[
    {n:"Nouns",v:{s:[["-tion","k"],["-ment","k"],["-ness","k"],["-ity","k"],["-ance","k"]]},u:"After a, the, my or an adjective, you often need a noun.",e:"Admissions teams love concrete [achievements]."},
    {n:"Adjectives",v:{s:[["-al","k"],["-ive","k"],["-ous","k"],["-ful","k"],["-able","k"]]},u:"Before a noun or after be, you often need an adjective.",e:"I am working on my [organisational] skills."},
    {n:"The opposite",v:{s:[["un-","k"],["in-","k"],["im-","k"],["ir-","k"],["dis-","k"]]},u:"Is the meaning negative? Add a prefix.",e:"I'm a bit [disorganised] sometimes."}],
   ex:["Her "+Y("contribution")+" was invaluable.","That is highly "+Y("unlikely")+"."],
   qs:[["My main ___ is a genuine curiosity about other cultures. (MOTIVATE)",["motivation","motivating","motivated"]],["I'm working on my ___ skills. (ORGANISE)",["organisational","organisationally","organisation's"]],["There were several ___ to the plan. (OBJECT)",["objections","objected","objection"]]]});
  expr(id,["p|work on|to try to improve something|trabalhar em, melhorar|I'm working on my pronunciation.","c|stay calm under pressure|not to get nervous in difficult moments|manter a calma sob pressão|Good nurses stay calm under pressure.","c|you tell me!|I don't know, and you should know the answer|você é que me diz!|Why is the kitchen wet? You tell me!","c|far from perfect|with several problems|longe de ser perfeito|My first draft was far from perfect."],["a sense of achievement","meet the requirements","draw up","roll up your sleeves"]);

  /* Lesson 2 · the summary for the council: nouns */
  Object.assign(I.l2,N,{
   sit:{t:"Writing up a community project",en:"You volunteered in a community recycling project. Now you and the project leader, Dr Owen, are turning your notes into a formal summary for the town council.",pt:"Você fez trabalho voluntário num projeto de reciclagem do bairro. Agora você e a coordenadora, Dra. Owen, transformam as anotações num resumo formal para a prefeitura.",pic:"♻️🗑️📄"},
   warmDone:W(1),
   warm:[
    ["The hotel offered us an apology and a ___ night. (COMPLIMENT)",["complimentary","complimenting","compliments"],"recall","Before a noun, you need an adjective. A complimentary night is free."],
    ["Nobody doubts her ___ to the team. (LOYAL)",["loyalty","loyally","loyalness"],"recall","After her, you need a noun. The noun of loyal is loyalty."],
    ["The instructions were so ___ that I gave up. (CLEAR)",["unclear","disclear","unclearly"],"recall","After were, you need an adjective, and the meaning is negative."],
    ["The new owners want to ___ the kitchen. (MODERN)",["modernise","modernity","modernly"],"recall","After want to, you need a verb. Many verbs end in -ise."]],
   conv:[
    ["them","Right, your notes say “We recycled much more because people understood the rules better.”",""],
    ["me","Is that too informal?",""],
    ["them","A little. For the council, use nouns. “**The increase in** recycling was due to **a better understanding of** the rules.”",""],
    ["me","I see. And this one? “We put in new bins, so it was easier to separate rubbish.”",""],
    ["them","“**The introduction of** new bins led to easier **separation of** waste.”",""],
    ["me","That sounds so professional! Should I get rid of all the verbs?",""],
    ["them","Please don't. Too many nouns, and nobody will get past the first page.",""],
    ["me","Good point. And can I write “The education is the key to recycling”?",""],
    ["them","Almost. You mean education in general, so leave out “the”. “Education is the key to recycling.”",""],
    ["me","Thanks. What about our problems? There was no space in the older buildings.",""],
    ["them","Be honest. “The main obstacle was **the lack of** space in older buildings.” Then finish with a success.",""],
    ["me","Easy! “**The involvement of** three schools led to **a significant reduction in** waste.”",""],
    ["them","Excellent! You don't need me any more.",""],
    ["me","In that case, I'd like to announce **my decision to** take tomorrow off!",""]],
   brk:[0,5,9],
   convQs:[
    ["What are you and Dr Owen mainly doing?",["Making your notes suitable for the council.","Deciding which results to leave out.","Planning a new recycling campaign."],"gist","You turn everyday sentences into formal ones for the council."],
    ["What do the notes say about the project?",["New equipment made recycling simpler.","New rules made people recycle more.","New volunteers separated the rubbish."],"paraphrase","With the new bins, it was easier to separate rubbish. The rules were not new."],
    ["Why shouldn't you remove all the verbs?",["The text would be tiring to read.","The council would ask for proof.","The text would become too short."],"inference","With too many nouns, nobody would get past the first page."],
    ["What does Dr Owen think about the problems?",["They belong in the summary.","They should go in a letter.","They weren't very serious."],"inference","She tells you to be honest, and she writes the sentence about the lack of space."]],
   ans:[-1,4,6,10],
   nuT:NF,nuEx:{},
   prodStep:"Your turn: say it in formal English",prodTitle:["Say it in formal English","Diga em inglês formal"],prodIntro:["Use nouns instead of verbs, as Dr Owen does. The last sentence is about your own life.","Use substantivos em vez de verbos, como a Dra. Owen. A última frase é sobre a sua própria vida."],prodDone:["Real task: formal sentences for a report","Tarefa real: frases formais para um relatório"],prodUnit:["sentences","frases"],
   prod:[["Make it formal: “Prices went up a lot.”","Deixe formal: “Prices went up a lot.”","There was a sharp increase in prices."],["Make it formal: “People don't know enough about the risks.”","Deixe formal: “People don't know enough about the risks.”","There is a lack of awareness of the risks."],["A formal sentence about a change at your work, school or neighbourhood","Uma frase formal sobre uma mudança no seu trabalho, escola ou bairro","The introduction of flexible hours has led to an improvement in staff motivation."]],
   need:[["\\b(increase|rise|growth|jump|surge|leap|hike|escalation)s?\\b","Use a noun: There was a sharp increase in prices.","Use um substantivo: There was a sharp increase in prices."],["\\b(lack|absence|shortage)\\s+of\\b|\\b(awareness|knowledge|understanding|information|ignorance)\\b","Use a noun: There is a lack of awareness of the risks.","Use um substantivo: There is a lack of awareness of the risks."],["\\b(\\w+(tion|sion|ment|ence|ance|ity|ness|sal|val|ure|th|ing)|increase|decrease|rise|fall|drop|lack|use|change|decline|loss|choice|success|arrival|shortage|response)s?\\s+(of|in|to|for|on)\\b","Use a noun + of, in or to: the introduction of…, an improvement in…","Use substantivo + of, in ou to: the introduction of…, an improvement in…"]],
   checks:[
    ["\\b(informations|advices|knowledges|researches|evidences|equipments|feedbacks)\\b","These nouns have no plural: information, advice, research, evidence, equipment, feedback.","Esses substantivos não têm plural: information, advice, research, evidence, equipment, feedback."],
    ["\\b(increase|rise|decline|reduction|drop|fall) (of|on) (the )?(prices|sales|costs|rents|crime|temperature|temperatures)\\b","Use in after these nouns: an increase in prices, a fall in sales.","Use in depois desses substantivos: an increase in prices, a fall in sales."],
    ["\\black (in|on) \\w+","Use of after lack: a lack of space.","Use of depois de lack: a lack of space."]],
   prac:[
    ["There has been a significant ___ in the number of cyclists.",["increase","increasing","increased"],"grammar","After a + adjective, you need a noun: an increase in."],
    ["The ___ of two bus routes left many people without transport.",["cancellation","cancel","cancelled"],"grammar","After the and before of, you need a noun. It comes from cancel."],
    ["The festival was postponed because of a lack ___ volunteers.",["of","in","on"],"grammar","Learn the noun with its preposition: a lack of."],
    ["Her ___ to answer the question made the board suspicious.",["refusal","refuse","refused"],"grammar","After her, you need a noun. They refused becomes their refusal to."],
    ["Which sentence fits a report to the council?",["The closure of the pool led to complaints.","They shut the pool and everybody moaned.","The pool got closed, so people were cross."],"grammar","Formal English puts the action in a noun: the closure of the pool."],
    ["___ plays a vital role in learning.",["Curiosity","The curiosity","A curiosity"],"grammar","This is curiosity in general, an abstract idea, so there is no article."],
    ["The council was impressed by the ___ of the volunteers. (DEDICATE)",["dedication","dedicated","dedicating"],"grammar","After the and before of, you need a noun. Dedicate becomes dedication."]],
   cans:[["I can turn a verb into a formal noun: The introduction of new bins…","Eu sei transformar um verbo num substantivo formal: The introduction of new bins…"],["I can use the right preposition: an increase in, a lack of.","Eu sei usar a preposição certa: an increase in, a lack of."],["I can write a short summary that isn't too heavy to read.","Eu sei escrever um resumo curto que não fica pesado de ler."]]});
  I.l2.nuEx[NF]=["The increase in recycling was due to a better understanding of the rules.","The introduction of new bins led to easier separation of waste.","The main obstacle was the lack of space in older buildings."];
  Object.assign(G[NF],{
   vis:grid("From notes to a formal report: verbs become nouns",[["recycled","the "+Y("increase in")+" recycling"],["understood","a better "+Y("understanding of")+" the rules"],["put in","the "+Y("introduction of")+" new bins"],["took part","the "+Y("involvement of")+" three schools"]]),
   rule:"Formal writing turns verbs and adjectives into nouns, so the main idea comes first.",
   uses:[
    {n:"From verb to noun",v:{s:[["we put in","n"],["the introduction of","k"]],ar:true},u:"Make the action the subject of the sentence.",e:"[The introduction of] new bins led to less waste."},
    {n:"Noun + preposition",v:{two:[["increase, reduction","**in**"],["lack, understanding","**of**",1]]},u:"Learn each noun with its preposition.",e:"The main obstacle was [the lack of] space."},
    {n:"Not too many",v:{sc:[["chat",1,0],["report",3,1],["too heavy",5,0]]},u:"Keep some verbs, or the text is tiring to read.",e:"[The involvement of] schools [led to] less waste."}],
   tip:"The trap is the preposition. “Aumento de preços” is "+Y("an increase in")+" prices, and “falta de espaço” is "+Y("a lack of")+" space.",
   qs:[["“The ___ of new bins led to easier separation of waste.”",["introduction","introducement","introduce"]],["“The main obstacle was the lack ___ space in older buildings.”",["of","in","to"]],["Which sentence sounds best in the council report?",["There was a sharp fall in waste.","We threw away a lot less rubbish.","Waste went down loads this year."]]]});

  /* Lesson 3 · the newsletter: collocations */
  Object.assign(I.l3,N,{
   sit:{t:"A review for the company newsletter",en:"Your company organised a volunteering week. Your colleague Tom asks you to write a short review of it for the staff newsletter.",pt:"Sua empresa organizou uma semana de voluntariado. Seu colega Tom pede que você escreva uma resenha curta para o informativo dos funcionários.",pic:"🏖️💨📰"},
   warmDone:W(2),
   warm:[
    ["The ___ of the old theatre will take three years.",["restoration","restore","restored"],"recall","After the and before of, you need a noun. It comes from restore."],
    ["There has been a steady decline ___ the number of bees.",["in","on","at"],"recall","Learn the noun with its preposition: a decline in."],
    ["His ___ to cook for fifty people surprised us all.",["decision","decide","decided"],"recall","After his, you need a noun: his decision to cook."],
    ["The team has a good understanding ___ the local area.",["of","with","on"],"recall","Learn the noun with its preposition: an understanding of."]],
   conv:[
    ["them","So, would you write a review of the volunteering week? About two hundred words.",""],
    ["me","Happy to. Who's going to read it?",""],
    ["them","The staff and the board, so keep it lively, but not too chatty. And can you **meet the deadline**? It's Thursday.",""],
    ["me","No problem. I'll start with the beach, where we **faced a** real **challenge**. Do you remember the wind?",""],
    ["them","How could I forget? My hat is probably in France by now!",""],
    ["me","Then there was the school visit. I think we really **raised awareness** of plastic waste.",""],
    ["them","That was the highlight for me. The children **paid attention** from start to finish.",""],
    ["me","And then they checked my lunch box for plastic! But what about the first day? The organisation was rather chaotic.",""],
    ["them","I know. Can you put that politely?",""],
    ["me","I'll be diplomatic. “There is **room for improvement** in the planning.”",""],
    ["them","Perfect. The planning was my job, so thank you!",""],
    ["me","Oh! I had no idea. Would you do it all again?",""],
    ["them","Of course. We **made** real **progress** this year, and I've learnt to write lists.",""],
    ["me","Then I'll finish with “We **strongly recommend** taking part, but please leave your hats at home.”",""]],
   brk:[0,5,10],
   convQs:[
    ["What are you and Tom mainly discussing?",["What the review should say, and how.","Whether to repeat the event next year.","Why the first day was badly planned."],"gist","You choose the moments to include and the right tone for the readers."],
    ["What kind of review does Tom want?",["Enjoyable, but suitable for the board.","Funny, because only staff will read it.","Detailed, with all the facts and figures."],"paraphrase","It should be lively, but not too chatty, because the board will read it too."],
    ["“There is room for improvement in the planning” is a way of…",["criticising something politely.","asking for a larger budget.","praising the people in charge."],"vocab","The planning was chaotic. Room for improvement says so without offending anyone."],
    ["Why does Tom thank you?",["You were kind about his work.","You found his hat for him.","You offered to do the planning."],"inference","The planning was his job, and your sentence criticises it very gently."]],
   ans:[-1,2,9,10],
   nuT:CO,nuEx:{},
   model:"Volunteering Week: a week to remember\n\nLast month, forty members of staff swapped their desks for gloves and rubbish bags, and the result was a week that few of us will forget.\n\nThe week began on the beach. Strong winds meant that we faced a real challenge from the very first hour, but by Friday we had achieved our goal and collected more than three hundred kilos of rubbish.\n\nThe highlight, however, was our visit to a local primary school. The session raised awareness of plastic waste, and the children paid attention from start to finish. Several teachers have since asked whether we could come back.\n\nNot everything went smoothly. The organisation of the first day was rather chaotic, so there is clearly room for improvement in the planning. A simple timetable sent out in advance would make a real difference.\n\nOverall, though, it was a rewarding experience that brought colleagues together for a good cause. I would strongly recommend taking part next year, but please leave your hats at home.",
   prodStep:"Your turn: a review for a newsletter",prodTitle:["Write a short review of an event","Escreva uma resenha curta de um evento"],prodIntro:["Think of a real event: a course, a party, a race or a day at work. Write three parts for a newsletter.","Pense num evento real: um curso, uma festa, uma corrida ou um dia de trabalho. Escreva três partes para um informativo."],prodDone:["Real task: a review for a newsletter","Tarefa real: uma resenha para um informativo"],prodUnit:["parts","partes"],
   prod:[["A difficulty, and what you did (face a challenge, make an effort…)","Uma dificuldade e o que você fez (face a challenge, make an effort…)","We faced a real challenge on the windy beach, but everybody made an effort and we met our target.","long"],["The highlight, and what it achieved (raise awareness, make a difference…)","O ponto alto e o que ele conseguiu (raise awareness, make a difference…)","The highlight was a visit to a school, which raised awareness of plastic waste.","long"],["A weak point, and your recommendation (room for improvement, strongly recommend…)","Um ponto fraco e a sua recomendação (room for improvement, strongly recommend…)","There is room for improvement in the planning, but I strongly recommend taking part next year.","long"]],
   need:[
    ["\\b(fac(e|ed|es|ing)|achiev\\w*|reach\\w*|ma(de|ke|kes|king)|t(ake|ook|aken|aking)|me(e)?t|overc[oa]me|ris(e|en) to|rose to|d(o|id|one)|g[ao]ve|solv\\w*|work\\w*|r[ua]n)\\b[^.]{0,30}\\b(challenge|goal|decision|effort|progress|difference|deadline|target|step|action|risk|problem|difficult\\w*|attempt|mistake|best|hard|out of)s?\\b","Use words that go together: face a challenge, make an effort, meet a deadline.","Use palavras que andam juntas: face a challenge, make an effort, meet a deadline."],
    ["\\b(rais\\w*|ma(de|ke|kes|king)|pa(y|id|ys)|attract\\w*|play\\w*|g[ao]ve|give|ha(d|s|ve)|t(ake|ook)|br(ing|ought)|leave|left)\\b[^.]{0,30}\\b(awareness|money|difference|impression|progress|attention|role|impact|effect|part|contribution|fun|time|friends|memor\\w*|together|success|opportunity)s?\\b","Use words that go together: raise awareness, make a difference, make an impression.","Use palavras que andam juntas: raise awareness, make a difference, make an impression."],
    ["\\broom for improvement\\b|\\brecommend\\w*\\b|\\bworth\\b","Use words that go together: room for improvement, strongly recommend.","Use palavras que andam juntas: room for improvement, strongly recommend."]],
   checks:[
    ["\\braise(d|s)? the awareness\\b","Say raise awareness, without the.","Diga raise awareness, sem the."],
    ["\\b(strong|big) (traffic|rain)\\b","Say heavy traffic and heavy rain.","Diga heavy traffic e heavy rain."],
    ["\\b(do|did|does|doing) (a|the|this|that|my|your|our|their|an|any)? ?(decision|mistake|effort|progress|difference)\\b","Use make: make a decision, a mistake, an effort, progress, a difference.","Use make: make a decision, a mistake, an effort, progress, a difference."],
    ["\\brecommend\\w* (you |us |people |everyone |them )?to (go|take|do|repeat|join|visit|try|attend)\\b","After recommend, use -ing: I recommend taking part.","Depois de recommend, use -ing: I recommend taking part."]],
   prac:[
    ["The campaign aims to ___ awareness of hearing problems.",["raise","rise","lift"],"grammar","The verb that goes with awareness is raise. Rise never has an object."],
    ["We were an hour late because of the ___ traffic.",["heavy","strong","hard"],"grammar","Traffic and rain are heavy in English. Coffee and wind are strong."],
    ["Every new teacher has to ___ the same challenges.",["face","catch","put"],"grammar","The verb that goes with challenge is face."],
    ["If you can't ___ the deadline, let me know by Monday.",["meet","attend","arrive"],"grammar","Cumprir o prazo is meet the deadline."],
    ["It's ___ unlikely that the shop will still be open.",["highly","strongly","heavily"],"grammar","The adverb that goes with unlikely is highly. You strongly recommend something."],
    ["The ___ of local businesses made the event possible.",["support","supported","supportive"],"grammar","After the and before of, you need a noun: the support of."],
    ["It was ___ long day, but nobody complained.",["quite a","quite","rather"],"grammar","Quite goes before a: quite a long day."]],
   cans:[["I can use words that go together: We faced a real challenge.","Eu sei usar palavras que andam juntas: We faced a real challenge."],["I can criticise politely: There is room for improvement.","Eu sei criticar com educação: There is room for improvement."],["I can write a short review that is lively but not too chatty.","Eu sei escrever uma resenha curta, animada, mas sem conversa demais."]]});
  delete I.l3.nuX;
  I.l3.nuEx[CO]=["We faced a real challenge on the beach.","I think we really raised awareness of plastic waste.","There is room for improvement in the planning."];
  Object.assign(G[CO],{
   story:'For the newsletter, you '+R("describe")+' the volunteering week. On the beach, the team '+Y("faced a")+' real '+Y("challenge")+' with the wind. At the school, you '+Y("raised awareness")+' of plastic waste. In the planning, there '+R("is")+' '+Y("room for improvement")+', but you '+Y("strongly recommend")+' it.',
   rule:"Some words just go together. Learn them in pairs, not one by one.",
   uses:[
    {n:"Verb + noun",v:{s:[["meet","k"],["a deadline","n"]],note:"face a challenge · pay attention · make progress"},u:"The noun chooses its verb, and it may surprise you.",e:"Can you [meet] the [deadline]?"},
    {n:"Adjective + noun",v:{two:[["heavy","traffic, rain"],["strong","coffee, wind",1]]},u:"The noun also chooses its adjective.",e:"We were stuck in [heavy traffic] for an hour."},
    {n:"Adverb + verb or adjective",v:{two:[["strongly","recommend"],["highly","unlikely",1]]},u:"Very isn't always possible, so learn the adverb too.",e:"We [strongly recommend] taking part."}],
   tip:"Translate the whole pair, not each word. “Cumprir o prazo” is "+Y("meet the deadline")+", and “prestar atenção” is "+Y("pay attention")+".",
   bad:["We got stuck in strong traffic.","We got stuck in "+Y("heavy traffic")+"."],
   qs:[["The session helped to ___ awareness of plastic waste.",["raise","rise","lift"]],["We ___ a real challenge with the wind on the beach.",["faced","did","made"]],["Which sentence is natural?",["The children paid attention.","The children gave attention.","The children made attention."]]]});
 })();

 /* ---------- games: wrong options that could also be right (text before | new wrong options), bug zapper sentences that are possible English, colours of old pieces ---------- */
 var FX={
  "___ we carried on, we'd have been caught in the storm.":"Should|Have","I'd rather you ___ throw anything away.":"don't|won't","We can't ___ out the possibility of a strike.":"leave|cross","In ___, I should have stayed in finance.":"backsight|hindside",
  "There were several ___ to the plan.":"objection|objected","There were several ___ to the new rule. (OBJECT)":"objection|objected","The ___ of new bins led to easier separation.":"introduce|introduced","I helped to ___ awareness of healthy eating.":"rise|lift","We need to ___ awareness of plastic waste.":"rise|lift","She works hard to ___ every deadline.":"fulfil|arrive",
  "I ___ like coffee, but now I love it.":"wasn't used to|didn't used","Did you ___ to like maths at school?":"using|be used","Which bus ___ to take to school when you lived here?":"you used|were you used",
  "If only I ___ practising the guitar at university.":"have kept|would keep","It's high time I ___ a new job.":"will find|finding","I wish my brother ___ leaving his socks on the floor!":"will stop|has stopped",
  "That's the third time this month I ___ late.":"am|had been","That's the fifth email she ___ today!":"sends|had sent","It's the first time I ___ a competition.":"enter|had entered","It's two years since I last ___ my cousin.":"have seen|see",
  "It was the first time I ___ on a plane.":"have been|would be","I'd rather she ___ me the truth from the start.":"has told|would tell","That's the third time I ___ you.":"ask|had asked","___ the report twice, she felt confident.":"Have read|Being read",
  "If she ___ law, she'd be working in a court today.":"has studied|would study","If I ___ my degree, I wouldn't have this job today.":"haven't finished|wouldn't finish",
  "That's fine, provided that I ___ a flat in time.":"will find|finding","I won't sign ___ the salary is confirmed.":"without|except","I'll go, ___ I can work in Portuguese.":"otherwise|despite","I won't take it ___ they offer more money.":"without|otherwise","I won't relocate ___ the company covers the moving costs.":"without|otherwise","You can work from home ___ you're available for calls at ten.":"otherwise|in spite of",
  "___ the long hours, the Manchester job was very attractive.":"Unless|Although",
  "That rule isn't ___ to beginners.":"appliable|application","That rule is not ___ to younger players. (APPLY)":"appliable|application","He has a ___ role in the company.":"manageable|managerially","She has a ___ position in a big company. (MANAGE)":"manageable|managed","I'm working on my ___ skills. (ORGANISE)":"organisationally|organisation's",
  "There was a significant reduction ___ waste.":"at|on",
  "It was a ___ success.":"heavy|tall","The event ___ a lot of attention.":"called|paid","I ___ recommend the week to everyone.":"heavily|deeply","We need to ___ up a plan for the interview.":"do|get","The council ___ a survey of residents.":"did out|turned out"},
  W2={"Which sentence is right?|That's the third time I've seen this film.":"That's the third time I see this film.|That's the third time I had seen this film."},
  fx=function(x){if(typeof x!=="string")return x;x=x.replace(/^Ruth asks:/,"Harriet asks:");var p=x.split("|");if(W2[p[0]+"|"+p[1]])return p[0]+"|"+p[1]+"|"+W2[p[0]+"|"+p[1]];return FX[p[0]]?p[0]+"|"+p[1]+"|"+FX[p[0]]:x},
  all=function(L){if(L)for(var i=0;i<L.length;i++)L[i]=fx(L[i])},
  OUT=["I didn't used to drink coffee.","It's high time we start the project.","There would be a cinema here.","My grandfather would live in this street.","If I took that job, I would be rich now.","The increase of recycling was surprising.","The project failed due to a lack in funding.","There was an increase of prices.","The trip was very educative.","It was very uncourteous.","Studying abroad improves your curriculum.","She is doing higher education in Lisbon.","I had a cultural shock in my first month.","There is space for improvement.","Researchers made a study on sleep.","We passed a real challenge with the wind.","The traffic was very strong."],
  OUTB=["Had we carried on, we'd have died."],
  cut=function(L,O){if(L)for(var i=L.length-1;i>=0;i--)if(O.indexOf(String(L[i]).split("|")[0])>=0)L.splice(i,1)},
  TAG={"It's years since I last wrote.":"solsdv","That's the third café this year.":"soaodd","The high street used to be different.":"sssvvva","He would stop at every shop.":"svvddd","I've got used to cycling everywhere.":"svvvvd","The main obstacle was the lack of space.":"sasvoooo","The increase in recycling was significant.":"ssssva","The introduction of new bins helped.":"sssasv","Local schools' participation was a success.":"assvoo","There was a reduction in waste.":"svoooo","There is room for improvement.":"svooo","Too much sugar is detrimental to your health.":"aasvaooo","Provided that I find a flat, I'll start.":"llsvoosv","Her contribution to the team was enormous.":"sssssva"};
 ["c1-1","c1-2","c1-3"].forEach(function(id){var m=mod(id);
  [LSN1,LSN2,LSN3].concat(Object.keys(LSNX).map(function(n){return LSNX[n]})).forEach(function(S){var L=S&&S[id];if(L){all(L.q);cut(L.z,OUT);cut(L.b,OUTB)}});
  Object.keys(BK[id]).forEach(function(k){all(BK[id][k])});if(typeof CUQ!=="undefined")all(CUQ[id]);if(typeof XQ!=="undefined")all(XQ[id]);cut(ZAPX[id],OUT);cut(m.raceX,OUTB);
  m.quiz.forEach(function(q){if(FX[q[0]])q[1]=[q[1][0]].concat(FX[q[0]].split("|"))});
  m.speed=m.speed.filter(function(x){return OUT.indexOf(x[0])<0})});
 mod("c1-3").speed.push(["He gave a convince answer.",0,"He gave a convincing answer."]);
 Object.keys(TAG).forEach(function(s){if(BD[s])BD[s]=TAG[s]+BD[s].slice(BD[s].indexOf("|"))});
 INPUT2["c1-1"].l2.name="Uncle Ted";INPUT2["c1-1"].l3.name="Harriet";
 INPUT2["c1-1"].l2.need[1][0]+="|\\b(if only|wish)\\b[^.]*\\bcould(n't)?( have|'ve)\\b";
 /* recommend you to book is in the dictionaries: only recommend to + verb is wrong */
 INPUT2["c1-3"].l3.checks.forEach(function(c){if(/^.brecommend/.test(c[0]))c[0]="\\brecommend\\w* to (go|take|do|repeat|join|visit|try|attend)\\b"});
 GX["c1-3"][2].tips[2]="In essays, examiners look for precise vocabulary, so a natural collocation is better than a rare word in the wrong place.";
 /* "Your turn": the general checker refused "There has been a rise in prices", which is right */
 var pc0=lsProdCheck;lsProdCheck=function(x,hi){return pc0.call(this,String(x||"").replace(/\b(there) (have|has)((?:n't| not| never| always| already| recently)? been)\b/gi,"$1 was"),hi)};
})();
