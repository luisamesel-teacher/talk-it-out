/* b2-3 Getting things done: L1 causative · L2 bad experiences · L3 polite indirect requests · L4 (new) remember, stop, try + to or -ing.
   Passive reporting is taught in b2-5 Lesson 2: when that module exists, its point leaves this guide and the sentences follow their label. */
(function(){
 var ID="b2-3",I=INPUT2[ID],m=mod(ID),G=GSL[ID],CA="Causative: have / get something done",CB="Have / get something done for bad experiences",PQ="Polite indirect requests: Could you let me know whether…?",IM="Remember, stop, try + to or -ing",PR="Passive reporting: It is said that… / He is believed to…",NEW=mod("b2-5")?"b2-5":null,
  Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(b){return '<div class="gsleg"><span><i class="gsdot"></i>Pink = the verbs in the story</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  W=function(n){return {warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson "+n,"Aquecimento: você relembrou a Lesson "+n],nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"]}};
 m.g="Causative: have / get something done · Polite indirect requests · Remember, stop, try + to or -ing";
 CAN[ID]="arrange services, explain what went wrong and make polite requests";if(typeof PTX_CAN!=="undefined")PTX_CAN[ID]="Eu consigo contratar serviços, explicar o que deu errado e fazer pedidos educados.";
 STAGS[ID]="getting things done causative have something done get something done had my phone stolen mandar fazer roubaram pedidos educados polite indirect requests remember stop try to ing lembrar parar tentar trabalho serviços email business work";

 /* ---------- the guide: one point per lesson, in the order of the lessons ---------- */
 GRMOVE(ID,PR,2);
 GRADD(ID,1,{t:CB,
  use:"Have or get + object + past participle also describes something bad that happened to you. You didn't arrange it, and often you don't know who did it. Get is informal.",
  pt:"A mesma estrutura serve para coisas ruins que acontecem com você: roubaram meu celular é I had my phone stolen. Você não pediu nada, e muitas vezes nem sabe quem foi. Em inglês, a frase começa com a pessoa que teve o problema.",
  form:[["have + object + participle","I had my wallet stolen."],["get, informal","He got his fingers trapped in the door."],["have had","She's had her account hacked."],["question","Have you ever had your luggage lost?"]],
  ex:["We had our flight cancelled because of the storm.","He got his bike damaged in the car park."],
  bad:["I was stolen my phone.","I had my phone stolen."],
  warn:["The order matters. **I had my phone stolen** means that a thief took it. **I had stolen my phone** means that you were the thief!","The passive is also possible, but the thing is the subject: **My phone was stolen**."]},
  [undefined,
   {tips:["Start with the person who had the problem: She had her bag stolen.","Keep the thing between have and the participle: had my phone stolen.","The meaning tells you if it is a service or a problem: I had it repaired. I had it stolen."],tl:[["Roubaram meu celular.","I had my phone stolen."],["Cancelaram o nosso voo.","We had our flight cancelled."],["Bloquearam a minha conta.","I've had my account locked."]],note:"Portuguese says roubaram or cancelaram and doesn't need a subject. English can start with the person who had the problem: I had my phone stolen."},
   "It happened TO you: I HAD my phone STOLEN.","had,have had,got,get,stolen,cancelled,cracked,locked,trapped,hacked",["Roubaram|had,stolen","Cancelaram|had,cancelled","Bloquearam|had,locked"],undefined]);
 GRADD(ID,3,{t:IM,
  use:"After remember, stop and try, you can use to + verb or verb + -ing, but the meaning changes. Remember to is for a task, and remember + -ing is for a memory. Stop to gives the reason for the stop, and stop + -ing means finish. Try to is an effort, and try + -ing is an experiment.",
  pt:"Depois de remember, stop e try, as duas formas existem, mas o sentido muda. Remember to é não esquecer uma tarefa, e remember + -ing é ter uma lembrança. Stop to é parar para fazer algo, e stop + -ing é parar de fazer. Try to é se esforçar, e try + -ing é experimentar uma ideia.",
  form:[["remember to","Remember to lock the door."],["remember + -ing","I remember locking the door."],["stop to","We stopped to have a coffee."],["stop + -ing","We stopped drinking coffee."],["try to","I tried to open it, but I couldn't."],["try + -ing","Try pushing it. It may open."]],
  ex:["Did you remember to feed the cat?","She stopped to answer her phone.","Have you tried restarting it?"],
  bad:["I remember to meet her last year.","I remember meeting her last year."],
  warn:["**Forget** works like remember: Don't **forget to call**. I'll never **forget seeing** the sea.","For the negative, put **not** before to: Try **not to** be late."]},
  [undefined,
   {tips:["Is the task still to do? Use remember to: Remember to call the bank.","Parar para is stop to, and parar de is stop + -ing.","Tentar is usually try to. Experimentar is try + -ing."],tl:[["Lembre de trancar a porta.","Remember to lock the door."],["Eu lembro que tranquei a porta.","I remember locking the door."],["Paramos para comer.","We stopped to eat."],["Paramos de comer.","We stopped eating."]],note:"In Portuguese, the small word shows the difference: parar para comer, parar de comer. In English, the verb form does that job: stop to eat, stop eating."},
   "STOP TO eat: you eat now. STOP eatING: no more food.","remember to,remember,stopped to,stopped,stop,tried to,try,locking,meeting,drinking,pushing,restarting",["Lembre de trancar|Remember to lock","tranquei|locking","para comer|to eat","de comer|eating"],undefined]);
 GRSET(ID,CA,{
  use:"Use have or get + object + past participle when you arrange for someone else to do a job for you. Get is a little more informal.",
  pt:"Quando outra pessoa faz o serviço para você, use have ou get + objeto + particípio. Em português, dizemos “cortei o cabelo” mesmo quando foi no salão. Em inglês, isso é I had my hair cut. I cut my hair quer dizer que você mesmo cortou.",
  form:[["have + object + participle","I had my car repaired."],["get + object + participle","I'll get it fixed tomorrow."],["right now or plans","We're having the office painted."],["question","Where do you have your hair cut?"],["by + person","We had the walls painted by a local company."]],
  warn:["The order matters. **I had the car repaired** means that a mechanic did it. **I had repaired the car** means that you did it yourself."]});
 GRSET(ID,PQ,{
  use:"To sound polite, start with a soft opening, such as Could you let me know, I was wondering if or I'd be grateful if. After if, whether or a question word, use normal word order. After Would you mind, use -ing.",
  pt:"Para soar educado, comece com uma abertura suave: Could you let me know (você poderia me informar), I was wondering if (eu queria saber se), I'd be grateful if (eu agradeceria se). Depois de if, whether, when ou where, a ordem é normal: sujeito + verbo. Depois de Would you mind, use -ing.",
  form:[["Could you let me know","Could you let me know whether the invoice has been paid?"],["I was wondering if","I was wondering if you could send me the report."],["I'd be grateful if","I'd be grateful if you could reply by Friday."],["Would you mind + -ing","Would you mind checking the figures?"]],
  warn:["After the question word, don't use do, does or did: Could you tell me when the delivery **arrives**?"]});
 USES[ID]=GR[ID].pts.map(function(p){return {
  [CA]:[["Use **have + object + participle** when someone else does the job.",["I **had** my car **repaired**.","We're **having** the office **painted**."]],["**Get** means the same, but it is more informal.",["I'll **get** it **fixed** tomorrow.","Where did you **get** that **framed**?"]]],
  [CB]:[["Use it for something bad that **happened to you**.",["I **had** my phone **stolen**.","We **had** our flight **cancelled**."]],["**Get** is common in conversation, often for accidents.",["He **got** his fingers **trapped** in the door."]]],
  [PQ]:[["**Could you let me know…?** asks for information.",["Could you let me know **whether** the invoice **has been** paid?"]],["**I was wondering if** and **I'd be grateful if** ask for a favour.",["**I was wondering if** you could help me.","**I'd be grateful if** you could reply soon."]],["After **Would you mind**, use **-ing**.",["Would you mind **checking** the figures?"]]],
  [IM]:[["**Remember to** is for a task. **Remember + -ing** is for a memory.",["**Remember to lock** the door.","I **remember locking** the door."]],["**Stop to** gives the reason. **Stop + -ing** means finish.",["We **stopped to eat**.","We **stopped eating**."]],["**Try to** is an effort. **Try + -ing** is an experiment.",["I **tried to sleep**, but I couldn't.","**Try reading** before bed."]]],
  [PR]:[["**It is said that…**",["**It is said that** prices will rise."]],["**Person + is said** or **believed + to…**",["She **is said to be** very strict.","He **is believed to have left**."]]]}[p.t]});
 (function(){var q=GRIX(ID,PQ),b=GRIX(ID,CB),i=GRIX(ID,IM);
  GX[ID][q].tips=["Start softly: I was wondering if you could help me.","After if, whether or where, put the subject before the verb: Could you ask them whether they can come?","After Would you mind, use -ing: Would you mind closing the door?"];
  GXWHY[ID][b]={x:["I was stolen my phone"],pt:["[Roubaram] meu celular.","[Cancelaram] o nosso voo."],en:["I [had] my phone [stolen].","We [had] our flight [cancelled]."],tip:"Start with the person who had the problem."};
  GXWHY[ID][i]={x:["I remember to meet her last year","It stopped to rain"],pt:["Eu [lembro de ter conhecido] ela.","[Parou de chover]."],en:["I [remember meeting] her.","It [stopped raining]."],tip:"To looks at what comes next. -ing looks at what came before."}})();
 HOOK[ID][GRIX(ID,PQ)]="Soft opening + normal order: Could you tell me where the office IS?";
 GR[ID].qc=[
  ["I'm going to have my car ___ tomorrow.",["washed","wash","washing"],"Someone else will do the job. Use have + object + participle."],
  ["My shoes are falling apart. I must get ___.",["them repaired","repaired them","them repair"],"The object goes between get and the participle."],
  ["We ___ our luggage lost on the way to Chile.",["had","were","did"],"It happened to you. Use had + object + participle."],
  ["Would you mind ___ me later?",["calling","to call","call"],"After Would you mind, use -ing."],
  ["Remember ___ the report before you go home tonight.",["to send","sending","send"],"It's a task, so use remember to + verb."]];
 if(CUV[ID]&&CUV[ID][2])CUV[ID][2].u="Only have changes. The participle stays the same.";

 /* ---------- slides ---------- */
 Object.assign(G[CA],{
  story:'The walls in the new office '+R("look")+' awful, so Helen '+Y("is having")+' them '+Y("painted")+'. There '+R("are")+' only two keys, so she\'ll '+Y("get")+' seven more '+Y("cut")+'. And the sign? They\'re '+Y("having")+' a new one '+Y("made")+'.',
  leg:leg("Yellow = someone else does the job"),
  rule:"Have or get + object + participle: someone else does the job for you.",
  uses:[
   {n:"A service",v:{s:[["🙋 I","n"],["🧑‍🔧 someone does it","k"]],ar:1},u:"You ask or pay someone to do it.",e:"We [had] the carpets [cleaned] last week."},
   {n:"Have or get?",v:{two:[["have","email, formal",0],["get","chat, informal",1]]},u:"The meaning is the same. Get sounds more relaxed.",e:"I could [get] the printer [repaired] again."},
   {alt:1,n:"Any tense",v:{t:{now:150,d:[[80,"had it cut","o"],[230,"going to have it cut","i"]]}},u:"Only have or get changes. The participle stays the same.",e:"We[’re having] a new sign [made]."}],
  tip:'The object goes in the middle: '+Y("have")+' the walls '+Y("painted")+'. If you say “I painted the walls”, you did the job yourself.',
  qs:[["The walls look awful. We're ___ on Saturday.",["having them painted","having painted them","having them paint"]],["There aren't enough keys. I'll get ___.",["some more cut","cut some more","some more cutting"]],["“They're having a new sign made.” Who is making it?",["Someone they're paying.","Helen and her team.","The new director."]]]});
 G[CB]={
  story:'What a week! You '+Y("had")+' your phone '+Y("stolen")+' on the train. Then somebody '+R("dropped")+' a suitcase on your bag, and you '+Y("got")+' your laptop screen '+Y("cracked")+'. And today, you '+Y("had")+' your lunch '+Y("stolen")+'!',
  leg:leg("Yellow = bad things that happened to you"),
  vis:'<div class="gsvis" role="img" aria-label="A service: I had my phone repaired. A problem: I had my phone stolen." style="grid-template-columns:auto minmax(0,1fr)"><span style="color:var(--muted)">🧑‍🔧 a service</span><span>I had my phone '+Y("repaired")+'.</span><span style="color:var(--muted)">😱 a problem</span><span>I had my phone '+Y("stolen")+'.</span></div>',
  rule:"Have + object + participle can also describe something bad that happened to you.",
  uses:[
   {n:"Service or problem?",v:{two:[["you arranged it","had it **repaired**",0],["it happened to you","had it **stolen**",1]]},u:"The form is the same. The situation shows the meaning.",e:"On Monday, I [had] my phone [stolen]."},
   {n:"Get is informal",v:{ic:"💻💥",cap:"an accident, told to a friend"},u:"Get is common in conversation, often for accidents.",e:"I [got] my laptop screen [cracked]."},
   {alt:1,n:"The thing in the middle",v:{s:[["I","n"],["had","v"],["my phone","k"],["stolen","v"]],note:"✗ I was stolen my phone"},u:"Start with the person, and put the thing before the participle.",e:"People [have] **their accounts** [locked]."}],
  form:["We "+Y("had")+" our flight "+Y("cancelled")+".","have + thing + participle","He "+Y("got")+" his fingers "+Y("trapped")+".","get, informal"],
  ex:["She's "+Y("had")+" her account "+Y("hacked")+".","I've never "+Y("had")+" my luggage "+Y("lost")+"."],
  pt:"Roubaram meu celular = I had my phone stolen · Cancelaram o nosso voo = We had our flight cancelled",
  bad:["I was stolen my phone.","I "+Y("had")+" my phone "+Y("stolen")+"."],
  tip:'“I was stolen” means that somebody took you! The thief took the phone, so say: I '+Y("had")+' my phone '+Y("stolen")+'.',
  qs:[["I ___ my lunch stolen from the office fridge!",["had","was","did"]],["After five wrong passwords, you'll have your account ___.",["locked","lock","locking"]],["“I got my laptop screen cracked.” What does it mean?",["The damage was an accident.","You asked for a new screen.","You broke it on purpose."]]]};
 Object.assign(G[PQ],{
  story:'Your email '+R("started")+' with “I '+R("want")+' to know when you are free.” Helen '+R("made")+' it softer: “'+Y("Could you let me know when you are free?")+'” It '+R("says")+' the same thing, but now it '+R("sounds")+' polite.',
  rule:"To be polite, use a soft opening and then normal word order: subject + verb.",
  uses:[
   {n:"Ask for information",v:{s:[["whether","k"],["+ subject + verb","n"]]},u:"Use Could you let me know, or Could you find out.",e:"Could you find out **whether** someone [can sign] for them?"},
   {n:"Ask for a favour",v:{ic:"🙂",cap:"softer than **I want**"},u:"Use I was wondering if or I’d be grateful if, usually with could.",e:"**I was wondering if** you [could write] to our new client."},
   {alt:1,n:"Would you mind…?",v:{s:[["mind","k"],["+ -ing","v"]],note:"“Not at all” means yes, I’ll do it."},u:"After mind, use -ing.",e:"Would you mind [checking] it before I send it?"}],
  qs:[["Could you ask him which day ___ best?",["suits him","does suit him","him suits"]],["Would you mind ___ it before I send it?",["checking","to check","check"]],["“Would you mind checking it?” “Not at all.” What will Helen do?",["She'll check the email.","She'll refuse to check it.","She'll check it if she has time."]]]});
 G[IM]={
  story:'You '+Y("remembered to lock")+' the door, but you don\'t '+Y("remember turning")+' the iron off! You '+Y("try calling")+' your neighbour, and nobody '+R("answers")+'. Ruby '+R("sees")+' a café. “Let\'s '+Y("stop to have")+' a coffee.” You can\'t '+Y("stop thinking")+' about the iron!',
  leg:leg("Yellow = remember, stop or try + the next verb"),
  vis:'<div class="gsvis" role="img" aria-label="Remember to lock: a task. Remember locking: a memory. Stop to eat: the reason. Stop eating: the end." ><span>📝</span>'+Y("remember to lock")+'<span>a task</span><span>💭</span>'+Y("remember locking")+'<span>a memory</span><span>🥪</span>'+Y("stop to eat")+'<span>the reason</span><span>🛑</span>'+Y("stop eating")+'<span>the end</span></div>',
  rule:"After remember, stop and try, the form of the next verb changes the meaning.",
  uses:[
   {n:"Remember",v:{two:[["a task","remember **to lock** it",0],["a memory","remember **locking** it",1]]},u:"To is for something to do. -ing is for something you did.",e:"I [remember] **putting** the key in my pocket."},
   {n:"Stop",v:{two:[["the reason","stop **to have** a coffee",0],["the end","stop **having** coffee",1]]},u:"To says why you stop. -ing says what you don’t do any more.",e:"Let’s [stop] **to have** a coffee and think."},
   {n:"Try",v:{two:[["an effort","try **to stay** calm",0],["an experiment","try **calling** her",1]]},u:"To is for something difficult. -ing is for an idea to test.",e:"[Try] **calling** your neighbour."}],
  form:["We "+Y("stopped to eat")+".","the reason","We "+Y("stopped eating")+".","the end"],
  ex:["Don't "+Y("forget to call")+" me.","I'll never "+Y("forget seeing")+" the sea for the first time."],
  pt:"Paramos para comer = We stopped to eat · Paramos de comer = We stopped eating",
  bad:["It stopped to rain.","It "+Y("stopped raining")+"."],
  tip:'The rain finished, so it '+Y("stopped raining")+'. Use stop to only for the reason: We '+Y("stopped to eat")+'.',
  qs:[["It's a long drive. Let's stop ___ something to eat.",["to buy","buying","buy"]],["I clearly remember ___ the iron this morning.",["unplugging","to unplug","unplug"]],["“I don't remember turning it off.” What does it mean?",["I have no memory of it.","I know that I left it on.","I must turn it off later."]]]};

 /* ---------- Lesson 1 · the new office: only the causative ---------- */
 I.grN=1;
 I.conv=[
  ["them","Morning! Have you seen the new office yet? We move in on Monday.","Bom dia! Você já viu o escritório novo? A gente se muda na segunda."],
  ["me","I went there yesterday. Honestly, the walls look awful. Can we **have them painted** before Monday?","Fui lá ontem. Sinceramente, as paredes estão horríveis. Dá para mandar pintar antes de segunda?"],
  ["them","Don't worry. We**'re having the whole place painted** on Saturday, and we **had the carpets cleaned** last week.","Não se preocupe. Vamos mandar pintar o lugar todo no sábado, e mandamos limpar os carpetes na semana passada."],
  ["me","Great. And the old printer? It jams every time I use it.","Ótimo. E a impressora velha? Ela trava toda vez que eu uso."],
  ["them","I know. I could **get it repaired** again, but honestly, I'd rather buy a new one.","Eu sei. Eu poderia mandar consertar de novo, mas, sinceramente, prefiro comprar uma nova."],
  ["me","Fair enough. What about keys? There are nine of us, and we've only got two.","Justo. E as chaves? Somos nove, e só temos duas."],
  ["them","Good point. I'll **get seven more cut** this afternoon.","Bem lembrado. Vou mandar fazer mais sete hoje à tarde."],
  ["me","And the sign on the door? It still says “Happy Poodle Dog Salon”!","E a placa da porta? Ainda está escrito “Happy Poodle Dog Salon”!"],
  ["them","We**'re having a new one made**, but it won't be ready until Wednesday.","Mandamos fazer uma nova, mas ela só fica pronta na quarta."],
  ["me","But the new director starts on Monday! She'll think she can **have her dog washed** here.","Mas a nova diretora começa na segunda! Ela vai achar que aqui dão banho em cachorro."],
  ["them","Ha ha! That isn't the first impression I wanted to make.","Haha! Não era essa a primeira impressão que eu queria causar."],
  ["me","Don't worry. I'll print a sign myself, just for two days.","Não se preocupe. Eu mesmo(a) imprimo uma placa, só para dois dias."],
  ["them","On that printer?","Naquela impressora?"],
  ["me","Good point. I'll **have it printed** at the shop on the corner.","Tem razão. Vou mandar imprimir na loja da esquina."]];
 I.brk=[0,5,9];
 I.convQs=[
  ["What are you and Helen doing?",["Checking what's left to do before a move.","Choosing a company to paint the old office.","Planning a welcome party for the new director."],"gist","You go through the walls, the printer, the keys and the sign. ⟦Vocês conferem as paredes, a impressora, as chaves e a placa.⟧"],
  ["What does Helen think about the printer?",["It isn't worth repairing.","It only needs a small repair.","It should stay in the old office."],"inference","She'd rather buy a new one than have it repaired again. ⟦Ela prefere comprar uma nova a mandar consertar de novo.⟧"],
  ["The new sign will be on the door when the team moves in.",["False","True","The text doesn't say"],"tfng","The team moves in on Monday, and the sign will be ready on Wednesday. ⟦A mudança é na segunda, e a placa só fica pronta na quarta.⟧"],
  ["Why does Helen ask “On that printer?”",["She doubts that it will work.","She's forgotten which one it is.","She needs to use it herself."],"inference","The old printer jams every time, so it isn't a good idea. ⟦A impressora velha trava toda vez, então não é boa ideia.⟧"]];
 I.ans=[-1,4,8,12];
 I.text.title="✉️ Moving day: what's done and what isn't";
 I.text.body="Hi everyone,\n\nHere's a quick update before Monday's move. We**'ve had the internet installed**, and it works perfectly. We**'re having the walls painted** on Saturday, so please don't go in that day. I've also **had a key cut** for each of you.\n\nWe**'re having a new sign made**, but it won't arrive until Wednesday. Until then, some people may still come in to **have their dogs washed**. Please be nice to them!\n\nOur new director, Ms Okafor, starts on Monday too. She can't stand lateness, so please be there by 8:45. She'd like to say a few words at nine.\n\nOne last thing. There are only six lockers for the nine of us, so it's first come, first served. If you want one, reply by Thursday.\n\nThanks for your patience. The coffee machine is new, too!\n\nHelen";
 I.text.pt="Oi, pessoal,\n\nAqui vai uma atualização rápida antes da mudança de segunda. Já mandamos instalar a internet, e ela está funcionando perfeitamente. Vamos mandar pintar as paredes no sábado, então, por favor, não apareçam por lá nesse dia. Também mandei fazer uma chave para cada um de vocês.\n\nMandamos fazer uma placa nova, mas ela só chega na quarta. Até lá, talvez algumas pessoas ainda entrem para dar banho no cachorro. Por favor, sejam gentis com elas!\n\nA nossa nova diretora, a Sra. Okafor, também começa na segunda. Ela não suporta atrasos, então, por favor, cheguem até as 8h45. Ela gostaria de dizer algumas palavras às nove.\n\nUma última coisa. São só seis armários para nós nove, então quem pedir primeiro leva. Se você quiser um, responda até quinta.\n\nObrigada pela paciência. A máquina de café também é nova!\n\nHelen";
 I.textQs=[
  ["What is Helen's main purpose in the email?",["To give staff news and instructions for the move.","To ask staff to help her get the office ready.","To introduce Ms Okafor and describe her plans."],"gist","She says what is done and what people should do. ⟦Ela conta o que está pronto e o que cada um deve fazer.⟧"],
  ["Staff will have to wait a few days to use the internet.",["False","True","The text doesn't say"],"tfng","Helen has had it installed, and it already works. ⟦A internet já foi instalada e está funcionando.⟧"],
  ["Why might people come in with their dogs?",["They don't know that the salon has moved out.","They want to meet the team that works there.","They've heard that the office welcomes pets."],"inference","The old sign is still on the door, so they think the salon is open. ⟦A placa antiga ainda está na porta, então acham que o salão está aberto.⟧"],
  ["What do we learn about Ms Okafor?",["Being on time matters a lot to her.","She usually arrives at work at nine.","She has asked to meet everyone alone."],"inference","She can't stand lateness, so everybody should be there by 8:45. ⟦Ela não suporta atrasos.⟧"],
  ["What may happen if you ask for a locker on Friday?",["There may be none left.","You may have to share yours.","You may get one on Wednesday."],"inference","There are only six, and the first people to ask will get them. ⟦São só seis, e quem pede primeiro leva.⟧"]];
 m.build=["I had my car repaired yesterday.","We're having the piano moved upstairs.","Did you get your visa extended?","She has her shirts made in London."];
 [["We're having the piano moved upstairs.","svoovd|Explain why the men are in your house.|Estamos mandando levar o piano lá para cima."],["Did you get your visa extended?","vsvoov|Ask a friend who lives abroad.|Você conseguiu prorrogar o seu visto?"],["She has her shirts made in London.","svoovdd|Talk about an elegant boss.|Ela manda fazer as camisas em Londres."]].forEach(function(x){BD[x[0]]=x[1]});
 m.sit.pic="🏢🎨🔑";
 m.sit.turns=[m.sit.turns[0],m.sit.turns[1],
  ["We only have two keys for nine people.",["I'll get some more cut at lunchtime.","I'll get cut some more at lunchtime.","I'll get some more cutting at lunchtime."],"The object goes before the participle: get some more cut."],
  ["And is the internet ready?",["Yes, we had it installed yesterday.","Yes, we had it install yesterday.","Yes, we had installed it by them yesterday."],"Use had + object + participle: had it installed."],
  ["Great. What about the windows? They're so dirty!",["We're having them cleaned on Friday.","We're having cleaned them on Friday.","We're making them cleaned on Friday."],"Use have, not make, and put them before the participle."]];
 m.sit.turns[0][2]="Painters will do it for us. Use have + object + participle.";m.sit.turns[1][2]="A technician will do it. Use get + object + participle.";
 m.sit.turns.slice(2).forEach(function(t){QWCHAT[t[1][1]]=QWCHAT[t[1][2]]="g:"+ID});

 /* ---------- Lesson 2 · the IT desk: only bad experiences in bold ---------- */
 var PP="(been|done|made|taken|stolen|broken|lost|cut|hurt|burnt|torn|sent|read|put|shut|hit|thrown|blown|eaten|spelt|spoilt|left|kept|sold|caught|paid|\\w+ed|\\w+en)\\b",HV="(have|has|had|having|'ve|get|gets|got|getting)\\s+",OB="(it|them|(the|our|your|my|their|his|her|a|an|this|that|these|those|some|all|one|two|three|\\w+'s)\\s+(\\w+\\s+){0,4}?[\\w'-]+)\\s+";
 delete I.l2.nu;
 Object.assign(I.l2,W(1),{
  sit:{t:"A bad week before a big presentation",en:"You have an important presentation tomorrow, but this week everything has gone wrong. You go to the IT support desk.",pt:"Você tem uma apresentação importante amanhã, mas esta semana deu tudo errado. Você vai até o suporte de TI.",pic:"📱💻🥪"},
  warm:[
   ["This carpet is filthy. Let's have ___.",["it cleaned","cleaned it","it cleaning"],"recall","The object goes between have and the participle. ⟦O objeto fica entre have e o particípio.⟧"],
   ["I never wash my car myself. I ___ it washed at the garage.",["have","make","do"],"recall","Someone else does the job, so use have, not make. ⟦Mandar lavar = have it washed, nunca make.⟧"],
   ["Which sentence means that someone else did the job?",["We had the fence painted.","We painted the fence.","We had painted the fence."],"recall","Use had + object + participle for a service. ⟦Serviço feito por outra pessoa: had + objeto + particípio.⟧"],
   ["When did you last get your computer ___?",["checked","check","checking"],"recall","Use get + object + past participle. ⟦Use get + objeto + particípio.⟧"]],
  conv:[
   ["them","Hi! You look stressed. What's happened?","Oi! Que cara de estresse. O que aconteceu?"],
   ["me","It's been a terrible week! On Monday, I **had my phone stolen** on the train.","Foi uma semana horrível! Na segunda, roubaram meu celular no trem."],
   ["them","Oh no! Did you see who took it?","Ah, não! Você viu quem pegou?"],
   ["me","No, I was asleep. Then, on Wednesday, I **got my laptop screen cracked**. Somebody dropped a suitcase on my bag!","Não, eu estava dormindo. Aí, na quarta, racharam a tela do meu notebook. Alguém derrubou uma mala em cima da minha bolsa!"],
   ["them","What a week! I can get the screen replaced, but not before Friday.","Que semana! Posso mandar trocar a tela, mas não antes de sexta."],
   ["me","Friday? My presentation is tomorrow! Could I borrow a laptop?","Sexta? A minha apresentação é amanhã! Você me empresta um notebook?"],
   ["them","Sure. I'll have one ready by four. Just log in, and all your files will be there.","Claro. Deixo um pronto até as quatro. É só entrar com a sua conta, e os seus arquivos vão estar lá."],
   ["me","That's the other problem. I think I**'ve had my account hacked**. It won't let me in.","Esse é o outro problema. Acho que hackearam a minha conta. Não consigo entrar."],
   ["them","Let me see. No, you haven't. People **have their accounts locked** after five wrong passwords, and you've tried eleven!","Deixa eu ver. Não, não hackearam. A conta é bloqueada depois de cinco senhas erradas, e você já tentou onze!"],
   ["me","Oh. That must have been before my coffee. And today I **had my lunch stolen** from the office fridge!","Ah. Deve ter sido antes do meu café. E hoje roubaram meu almoço da geladeira do escritório!"],
   ["them","Your lunch? Was it a cheese sandwich, in a blue box?","O seu almoço? Era um sanduíche de queijo, numa caixa azul?"],
   ["me","Yes! How did you know?","Era! Como você sabe?"],
   ["them","Er… I've got a blue box, too. I'm so sorry! I'll buy you lunch.","É… eu também tenho uma caixa azul. Mil desculpas! Eu pago o seu almoço."],
   ["me","It's a deal. At least this time I know who the thief was!","Combinado. Pelo menos desta vez eu sei quem foi o ladrão!"]],
  brk:[0,4,9],
  convQs:[
   ["What is the conversation mainly about?",["A series of problems just before a big day.","A thief who has been stealing office laptops.","A presentation that didn't go very well."],"gist","The phone, the laptop, the account and the lunch: everything goes wrong. ⟦Celular, notebook, conta e almoço: dá tudo errado.⟧"],
   ["What do the phone and the laptop have in common?",["Other people caused both problems.","Both problems happened on the same day.","You saw who was responsible both times."],"inference","Someone took the phone, and someone else dropped a suitcase on your bag. ⟦Uma pessoa levou o celular, e outra derrubou a mala.⟧"],
   ["A stranger has been using your account.",["False","True","The text doesn't say"],"tfng","Nobody hacked it. The system locked it after your wrong passwords. ⟦Ninguém invadiu. O sistema bloqueou depois das suas senhas erradas.⟧"],
   ["What does Marcus realise at the end?",["He's eaten someone else's food.","He's lost his own blue box.","He's left his lunch in the fridge."],"inference","Both boxes are blue, and he took the wrong one. ⟦As duas caixas são azuis, e ele pegou a errada.⟧"]],
  ans:[-1,3,8,12],
  nuT:CB,nuEx:{},
  prodStep:"Your turn: A bad week",prodTitle:["Tell a friend about a bad week","Conte a um amigo sobre uma semana ruim"],prodIntro:["Think of real problems, or invent them. Write 3 sentences with have or get + object + participle.","Pense em problemas reais, ou invente. Escreva 3 frases com have ou get + objeto + particípio."],prodDone:["Real task: tell a friend about a bad week","Tarefa real: conte a um amigo sobre uma semana ruim"],prodUnit:["sentences","frases"],
  prod:[
   ["Something that somebody stole or damaged","Algo que roubaram ou estragaram","On Monday, I had my umbrella stolen in a café."],
   ["Something that was cancelled, lost or refused","Algo que cancelaram, perderam ou recusaram","Then we had our flight cancelled."],
   ["A service that solved one of the problems","Um serviço que resolveu um dos problemas","I'm having my phone repaired today."]],
  need:[
   ["\\b"+HV+OB+PP,"Use had + object + participle: I had my umbrella stolen in a café.","Use had + objeto + particípio: I had my umbrella stolen in a café."],
   ["\\b"+HV+OB+PP,"Use had + object + participle: We had our flight cancelled.","Use had + objeto + particípio: We had our flight cancelled."],
   ["\\b"+HV+OB+PP,"Use have or get + object + participle: I'm having my phone repaired today.","Use have ou get + objeto + particípio: I'm having my phone repaired today."]],
  checks:[
   ["\\b(was|were) (stolen|cancelled|robbed|lost|broken|damaged|hacked|refused) (my|our|his|her|their)\\b","Start with the person and use had: I had my phone stolen.","Comece com a pessoa e use had: I had my phone stolen."],
   ["\\b(had|got) (stolen|cancelled|broken|damaged|hacked|repaired|fixed) (my|our|his|her|their|the)\\b","Put the object before the participle: I had my phone stolen.","Coloque o objeto antes do particípio: I had my phone stolen."],
   ["\\b(had|got|having) (my|our|his|her|their|the) \\w+ (steal|stole|cancel|broke|damage|lose|repair|fix|take|took)\\b","Use the past participle: stolen, broken, taken, repaired.","Use o particípio: stolen, broken, taken, repaired."]],
  prac:[
   ["“Where's your bike?” “I ___ last night.”",["had it stolen","had stolen it","was stolen it"],"grammar","A thief took it. Use had + object + participle. ⟦Roubaram a bicicleta: I had it stolen.⟧"],
   ["My parents ___ their train delayed by three hours.",["had","were","did"],"grammar","It happened to them. Use had + object + participle. ⟦Aconteceu com eles: had + objeto + particípio.⟧"],
   ["The shop had its front window ___ in the storm.",["broken","broke","was broken"],"grammar","After the object, use the past participle: break, broke, broken. ⟦Depois do objeto, use o particípio: broken.⟧"],
   ["Don't leave your laptop in the car. You might ___.",["get it stolen","get stolen it","be stolen it"],"grammar","It goes between get and the participle. ⟦O it fica entre get e o particípio.⟧"],
   ["Which sentence is about a problem, not a service?",["I had my tent ruined by the rain.","I had my tent delivered to my flat.","I had my tent repaired in a small shop."],"grammar","Nobody asks the rain to ruin a tent. It happened to you. ⟦Ninguém pede para estragar a barraca: foi um problema.⟧"],
   ["The zip on my coat is broken. I'm going to ___.",["have it replaced","have replaced it","have it replace"],"grammar","It's a service. Use have + it + participle. ⟦Mandar trocar: have it replaced.⟧"],
   ["Last spring, we ___ our kitchen designed by a young architect.",["had","made","did"],"grammar","The architect did the job, so use had, not made. ⟦A arquiteta fez o trabalho: had, nunca made.⟧"]],
  cans:[["I can say that something bad happened to me: I had my phone stolen.","Eu sei contar que algo ruim aconteceu comigo: I had my phone stolen."],["I can tell a problem from a service: had it stolen, had it repaired.","Eu sei distinguir um problema de um serviço: had it stolen, had it repaired."],["I can tell a friend about an accident: I got my screen cracked.","Eu sei contar um acidente a um amigo: I got my screen cracked."]]});
 I.l2.nuEx[CB]=["On Monday, I had my phone stolen on the train.","Then, on Wednesday, I got my laptop screen cracked.","I think I've had my account hacked."];

 /* ---------- Lesson 3 · the email: only polite indirect requests in bold; purpose comes back ---------- */
 Object.assign(I.l3,W(2),{
  sit:{t:"An email to a new client",en:"The move went well. Now Helen asks you to write to a new client about a first meeting and some samples.",pt:"A mudança deu certo. Agora a Helen pede que você escreva para um cliente novo sobre a primeira reunião e umas amostras.",pic:"✉️🤝📦"},
  warm:[
   ["Paula is upset. She's just ___ her purse stolen.",["had","been","done"],"recall","It happened to her. Use had + object + participle. ⟦Roubaram a carteira dela: had her purse stolen.⟧"],
   ["We had our picnic ___ by a sudden storm.",["ruined","ruin","ruining"],"recall","After the object, use the past participle. ⟦Depois do objeto, use o particípio.⟧"],
   ["“I had my car damaged.” What does this mean?",["Somebody else damaged it.","I damaged it myself.","I paid for the repair."],"recall","Had + object + participle: somebody did it to my car. ⟦Danificaram o meu carro.⟧"],
   ["My watch has stopped. I must get ___.",["it fixed","fixed it","it fix"],"recall","It goes between get and the participle. ⟦O it fica entre get e o particípio.⟧"]],
  conv:[
   ["them","Great job with the move! **I was wondering if you could write** to Mr Tanaka, our new client.","Ótimo trabalho com a mudança! Eu queria saber se você poderia escrever para o Sr. Tanaka, o nosso cliente novo."],
   ["me","Of course. What's the email about?","Claro. O e-mail é sobre o quê?"],
   ["them","Two things. We'd like to meet him next week, so **could you ask him which day suits him** best?","Duas coisas. Queremos encontrá-lo na semana que vem, então você poderia perguntar qual dia fica melhor para ele?"],
   ["me","Sure. And the second thing?","Claro. E a segunda?"],
   ["them","The samples. We're having them delivered on Tuesday. **Could you find out whether someone can sign** for them?","As amostras. Vamos mandar entregar na terça. Você poderia descobrir se alguém pode assinar o recebimento?"],
   ["me","No problem. Here's my first line: “Hi! I want to know when you are free.”","Sem problema. Aqui está a minha primeira linha: “Oi! Quero saber quando você está livre.”"],
   ["them","Hmm. It's our first email to him. How about “**Could you let me know when you are free**?”","Hum. É o nosso primeiro e-mail para ele. Que tal “O senhor poderia me informar quando está livre?”"],
   ["me","Much better! And for the samples? “Somebody must sign”?","Muito melhor! E para as amostras? “Alguém tem que assinar”?"],
   ["them","“**I'd be grateful if you could tell us who will sign**.” And say why, so that it doesn't sound like an order.","“Eu agradeceria se o senhor pudesse nos dizer quem vai assinar.” E diga o motivo, para não parecer uma ordem."],
   ["me","OK. “We need a name in order to arrange the delivery.”","Certo. “Precisamos de um nome para organizar a entrega.”"],
   ["them","Perfect! Now you sound like a diplomat.","Perfeito! Agora você está parecendo diplomata."],
   ["me","Thanks! **Would you mind checking** it before I send it?","Obrigado(a)! Você se importaria de revisar antes de eu enviar?"],
   ["them","Not at all. By the way, **do you happen to know where my coffee is**? I had it a minute ago.","De jeito nenhum. Aliás, você por acaso sabe onde está o meu café? Ele estava comigo agora há pouco."],
   ["me","It's in your other hand, Helen.","Está na sua outra mão, Helen."]],
  brk:[0,5,10],
  convQs:[
   ["What does Helen want you to do?",["Organise a meeting and a delivery by email.","Invite Mr Tanaka to see the new office.","Find out why some samples are late."],"gist","The email asks about a day for the meeting and a person to sign. ⟦O e-mail trata do dia da reunião e de quem vai assinar.⟧"],
   ["Helen is going to take the samples to Mr Tanaka herself.",["False","True","The text doesn't say"],"tfng","“We're having them delivered” means that someone else will take them. ⟦Outra pessoa vai entregar as amostras.⟧"],
   ["Why does Helen change your first line?",["It's too direct for someone new.","It has a mistake in the word order.","It doesn't mention the samples."],"inference","It's the first email to a client, so it should sound softer. ⟦É o primeiro e-mail para o cliente, então precisa soar mais suave.⟧"],
   ["What does your last answer tell us about Helen?",["She isn't paying much attention.","She has already finished her coffee.","She has picked up the wrong cup."],"inference","She's looking for a coffee that is in her own hand! ⟦Ela procura um café que está na própria mão!⟧"]],
  ans:[-1,4,9,12],
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: a formal email",use:"A formal email starts and finishes with ready phrases. Use Mr or Ms with the surname.",pt:"Um e-mail formal começa e termina com frases prontas. Use Mr ou Ms com o sobrenome, nunca com o primeiro nome.",form:[["Open","Dear Mr Tanaka,"],["Say why","I'm writing to arrange our first meeting."],["Ask for an answer","I look forward to hearing from you."],["Close","Kind regards, Ana Costa"]],ex:["Dear Ms Okafor, I'm writing about the delivery.","Please let me know if you have any questions.","I look forward to meeting you on Monday."],bad:[["I look forward to hear from you.","I look forward to hearing from you."],["Dear Mr Kenji,","Dear Mr Tanaka,"]]}],
  nuT:PQ,nuEx:{},
  prodStep:"Your turn: A polite work email",prodTitle:["Write a short email to a client","Escreva um e-mail curto para um cliente"],prodIntro:["You've never met this client. Write the 3 parts of your email.","Você ainda não conhece esse cliente. Escreva as 3 partes do seu e-mail."],prodDone:["Real task: write a polite work email","Tarefa real: escreva um e-mail de trabalho educado"],prodUnit:["parts","partes"],
  prod:[
   ["Open the email and say why you're writing, with to or in order to","Comece o e-mail e diga por que está escrevendo, com to ou in order to","Dear Mr Tanaka, I'm writing in order to arrange our first meeting.","long"],
   ["Ask for information politely","Peça uma informação com educação","Could you let me know which day suits you best?","long"],
   ["Ask for a favour politely, and finish the email","Peça um favor com educação e termine o e-mail","I'd be grateful if you could reply by Friday. Kind regards, Ana Costa","long"]],
  need:[
   ["\\b(writing|write|emailing|contacting|getting in touch)\\b.*\\b(in order to|to|so that|so)\\b\\s+\\w+","Say why, with to or in order to: I'm writing in order to arrange our first meeting.","Diga o motivo, com to ou in order to: I'm writing in order to arrange our first meeting."],
   ["\\b(could|can|would) you (please |possibly |kindly )?(let (me|us) know|tell (me|us)|find out|check|confirm|ask)\\b[^.?]*\\b(if|whether|which|when|where|what|who|how|why)\\b|\\b(i was wondering|i wonder|i'd like to know|i would like to know|do you (happen to )?know|may i ask)\\b[^.?]*\\b(if|whether|which|when|where|what|who|how|why)\\b|\\bgrateful if you (could|would)\\b[^.?]*\\b(if|whether|which|when|where|what|who|how|why)\\b","Use a soft opening and normal word order: Could you let me know which day suits you best?","Use uma abertura suave e a ordem normal: Could you let me know which day suits you best?"],
   ["\\b(grateful if|appreciate it if|i was wondering (if|whether)|would you mind|would it be possible|could you (please |possibly |kindly )?\\w+)\\b","Ask politely: I'd be grateful if you could reply by Friday.","Peça com educação: I'd be grateful if you could reply by Friday."]],
  checks:[
   ["\\b(tell|know|ask) (me |him |her |us )?(when|where|what|how|why|which|who)( \\w+)? (is|are|does|do|did|can|will) (it|he|she|they|you|the|your)\\b","Use normal word order: Could you tell me when the delivery arrives?","Use a ordem normal: Could you tell me when the delivery arrives?"],
   ["\\b(whether|if) (can|could|will|is|are|does|do) (you|he|she|they|we|someone|somebody|it|i)\\b","After whether or if, put the subject first: whether you can come.","Depois de whether ou if, o sujeito vem primeiro: whether you can come."],
   ["\\bwould you mind (to \\w+|(send|check|call|reply|tell|confirm|give|help)\\b)","After Would you mind, use -ing: Would you mind checking it?","Depois de Would you mind, use -ing: Would you mind checking it?"],
   ["\\blook forward to (hear|meet|see|receive|work)\\b","Say I look forward to hearing from you.","Diga I look forward to hearing from you."],
   ["\\bfor (arrange|ask|know|confirm|talk|discuss|book|check|inform|request)\\b","For a purpose, use to + verb: I'm writing to ask about the price.","Para finalidade, use to + verbo: I'm writing to ask about the price."],
   ["\\bi want that you\\b","Say I'd be grateful if you could reply.","Diga I'd be grateful if you could reply."]],
  prac:[
   ["Hello. Could you let me know ___ by card?",["whether I can pay","whether can I pay","if whether I can pay"],"grammar","After whether, the subject comes before the verb. ⟦Depois de whether, o sujeito vem antes do verbo.⟧"],
   ["Do you happen to know who ___?",["that woman is","is that woman","that woman she is"],"grammar","After who, use normal word order: subject + verb. ⟦Depois de who, use a ordem normal: sujeito + verbo.⟧"],
   ["Would you mind ___ this form for me?",["signing","to sign","sign"],"grammar","After Would you mind, use -ing. ⟦Depois de Would you mind, use -ing.⟧"],
   ["I was wondering ___ I could bring a friend to the event.",["whether","that","what"],"grammar","I was wondering goes with if or whether. ⟦Eu queria saber se = I was wondering if ou whether.⟧"],
   ["I'd be grateful if you ___ back to me today.",["could get","could to get","getting"],"grammar","Use I'd be grateful if + subject + could + verb. ⟦Use I'd be grateful if + sujeito + could + verbo.⟧"],
   ["I am writing in order ___ a problem with my bill.",["to report","for report","reporting"],"grammar","In order to + verb is a formal way to say why. ⟦In order to + verbo é uma forma formal de dizer para quê.⟧"],
   ["Please send us your new address ___ we can deliver your order.",["so that","in order to","for that"],"grammar","Use so that before a subject and can. ⟦Use so that (para que) antes de sujeito + can.⟧"]],
  cans:[["I can ask for information politely: Could you let me know which day suits you?","Eu sei pedir uma informação com educação: Could you let me know which day suits you?"],["I can ask for a favour politely: I was wondering if you could help me.","Eu sei pedir um favor com educação: I was wondering if you could help me."],["I can write a short, formal email to someone I don't know.","Eu sei escrever um e-mail curto e formal para alguém que não conheço."]]});
 I.l3.nuEx[PQ]=["Could you ask him which day suits him best?","Could you find out whether someone can sign for them?","Would you mind checking it before I send it?"];
 LESSON_GAME[ID][3]="hoops";

 /* ---------- game sentences with a problem ---------- */
 /* a second option was also possible English (have the email to translate, get it to unlock, check that it's there) */
 var FIX={"Can we have the walls ___ before Monday?":"painted|paint|painting","I'll get the printer ___.":"repaired|repair|repairing","We're having the whole office ___ on Saturday.":"cleaned|cleaning|be cleaned","I had my hair ___ yesterday.":"cut|cutted|cutting","I'll get it ___ right now.":"unlocked|unlock|unlocking","We'll have one ___ up for you by four.":"set|setting|sets","We had the welcome email ___ into Japanese for Mr Tanaka.":"translated|translate|translating","I ___ my laptop screen cracked.":"got|did|was","We got the roof ___ after the storm.":"fixed|fix|fixing","I've ___ my account locked.":"had|have|been","Someone took my wallet on the bus. I ___ my wallet stolen.":"had|did|was",
   "Could you let me know ___ the room is free?":"whether|what|if whether","Could you let me know ___ you need a locker?":"whether|which|if whether","Could you find out ___ someone can sign for them?":"whether|what|if whether","Could you check ___ it's there?":"whether|what|if whether","Could you let me know ___ Mr Tanaka is free on Monday?":"whether|what|if whether"},
  /* the "wrong" sentence is possible English on its own */
  OUT=["I need to cut my hair at the salon.","I cut my hair at the salon yesterday.","I repaired my car at the mechanic yesterday.","I had stolen my phone on the train."],
  fx=function(x){if(typeof x!=="string")return x;var q=x.split("|")[0];return FIX[q]?q+"|"+FIX[q]:x},
  all=function(L){for(var i=0;i<(L||[]).length;i++)L[i]=fx(L[i])},
  cut=function(L){for(var i=(L||[]).length-1;i>=0;i--)if(OUT.indexOf(String(Array.isArray(L[i])?L[i][0]:L[i]).split("|")[0])>=0)L.splice(i,1)};
 [LSN1].concat(Object.keys(LSNX).map(function(n){return LSNX[n]})).forEach(function(S){if(S[ID]){all(S[ID].q);cut(S[ID].z)}});
 Object.keys(BK[ID]).forEach(function(k){all(BK[ID][k])});if(typeof CUQ!=="undefined")all(CUQ[ID]);if(typeof XQ!=="undefined")all(XQ[ID]);cut(ZAPX[ID]);cut(m.speed);

 /* ---------- passive reporting moves to b2-5 (only when that module is on the page) ---------- */
 if(NEW){
  var ip=GRIX(ID,PR),n=GR[ID].pts.length;GR[ID].pts.splice(ip,1);GRPAR(ID,n,function(a){a.splice(ip,1)});
  QWRULES.forEach(function(r){if(/^(reportthat|reportnoto|perfinf)$/.test(r[0])&&r[1]==="g:"+ID)r[1]="g:"+NEW});
  if(typeof XQ!=="undefined"&&XQ[ID]){var P=/is expected ___|is rumoured/,mv=XQ[ID].filter(function(x){return P.test(x)});XQ[ID]=XQ[ID].filter(function(x){return !P.test(x)});XQ[NEW]=(XQ[NEW]||[]).concat(mv)}
  if(window.REVX)Object.keys(REVX).forEach(function(k){REVX[k].forEach(function(r){if(r[0]===ID&&/are believed/.test(r[1]))r[0]=NEW})});
 }
})();
