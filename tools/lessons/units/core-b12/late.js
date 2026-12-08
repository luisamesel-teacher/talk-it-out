/* b1-2 What if…: L1 (new) zero conditional · L2 first (job offer) · L3 second (Sara) · L4 time clauses (camping) · L5 (new) I wish + past. Numbers are the FINAL ones. */
(function(){
 var ID="b1-2",I=INPUT2[ID],m=mod(ID),G=GSL[ID],Z0="Zero conditional: what always happens",C1="First conditional",C2="Second conditional",TC="Time clauses: when, as soon as, until",W="I wish + past",
  Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  vis=function(al,L){return '<div class="gsvis" role="img" aria-label="'+al+'">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><b class="gsy">'+x[1]+'</b><span>'+x[2]+'</span>'}).join("")+'</div>'};
 m.g="Conditionals · time clauses · I wish";
 m.sit.t="Tips from a neighbour";m.sit.pic="🚌🏷️☂️";m.sit.who="Neighbour";
 m.sit.en="You've just moved to a new city. On the stairs, you meet your neighbour Nora. She explains how things work here.";
 m.sit.pt="Você acabou de se mudar para uma cidade nova. Na escada, você encontra a sua vizinha Nora. Ela explica como as coisas funcionam por aqui.";
 CAN[ID]="explain how things work in a place";if(typeof PTX_CAN!=="undefined")PTX_CAN[ID]="Eu consigo explicar como as coisas funcionam num lugar.";
 PIC[ID]="🤔💭✨";

 /* ---------- the guide: 5 points, one per lesson ---------- */
 GRSET(ID,"Zero conditional and time words: when, as soon as, until, in case",{t:TC,
  use:"After when, as soon as, until, before and after, use the present to talk about the future. As soon as means immediately after. Until means up to that moment.",
  pt:"Depois de when, as soon as, until, before e after, use o presente para falar do futuro. Em português, dizemos quando eu chegar e assim que eu terminar. Em inglês, When I arrive e as soon as I finish.",
  form:[["when","I'll use the map when we get close."],["as soon as","I'll pick you up as soon as I finish work."],["until","I'll wait at home until you call."],["before","I'll print the map before we leave."],["after","I'll pack the car after I have dinner."]],
  ex:["I'll text you when I get home.","We'll wait until the rain stops.","As soon as she lands, she'll call us."],
  bad:["I'll call you as soon as I will arrive.","I'll call you as soon as I arrive."]});
 USES[ID][2]=[["After **when**, **as soon as**, **until**, **before** and **after**, use the **present** to talk about the **future**.",["✓ I'll call you **when** I **arrive**.","✗ when I will arrive"]],["**As soon as** means immediately after.",["**As soon as** I **finish** work, I'll pick you up."]],["**Until** means up to that moment.",["Wait here **until** I **come** back."]],["**In case** means because something is possible. It takes the present too.",["Take a jacket **in case** it **gets** cold."]]];
 GX[ID][2].tips=["The other part of the sentence takes will or an instruction: I'll call you when I arrive. Call me when you arrive.","Say as soon as, with two as: as soon as I finish.","In case isn't if: take an umbrella in case it rains means take it now, because rain is possible."];
 HOOK[ID][2]="WHEN, AS SOON AS, UNTIL, BEFORE, AFTER + present. Never will after them.";
 KW[ID][2]="when,as soon as,until,before,after,in case,present simple";
 Object.assign(GR[ID].pts[0],{use:"Use the first conditional for a real possibility in the future. The if part takes the present. The result takes will or won't.",
  pt:"Use o first conditional para uma possibilidade real no futuro. Depois de if vem o presente, nunca will. Se eu aceitar = If I accept. Unless quer dizer a não ser que.",
  form:[["Form","if + present simple, will + verb"],["+","If I accept it, I'll have to move next month."],["−","If people speak fast, I won't understand everything."],["?","What will you do if you don't like it?"],["unless = if not","I won't leave unless it's really bad."]]});
 USES[ID][0].push(["**Unless** means **if not**. Use a positive verb after it.",["We'll be late **unless** we **hurry**.","✗ unless we don't hurry"]]);
 Object.assign(GR[ID].pts[1],{form:[["Form","if + past simple, would + verb"],["Example","If I had a car, it would take twenty minutes."],["Question","What would I do if it rained?"],["Advice","If I were you, I'd try a bike first."]],ex:["If I won the lottery, I'd travel around the world.","If I were you, I'd wait a few months.","What would you do if you lost your phone?"]});
 GRADD(ID,0,{t:Z0,
  use:"Use the zero conditional for things that happen every time. Both parts take the present. The second part can also be an instruction.",
  pt:"Use o zero conditional para o que acontece sempre que a situação se repete. As duas partes ficam no presente: Se chove, o trânsito para = If it rains, the traffic stops. A segunda parte também pode ser uma instrução.",
  form:[["Form","if or when + present, present"],["+","If you go after four, everything is half price."],["−","If you don't put your hand out, the driver doesn't stop."],["?","What happens when you wait at the stop?"],["Instruction","If you see the bus, put your hand out."]],
  ex:["If you mix blue and yellow, you get green.","When I'm tired, I make silly mistakes.","If the baby cries, pick her up."],
  bad:["When rains, the streets get busy.","When it rains, the streets get busy."]},
  [[["Use the **zero conditional** for things that **happen every time**: **if or when + present, present**.",["**If** you **heat** ice, it **melts**.","**When** I**'m** tired, I **make** mistakes."]],["The second part can be an **instruction**.",["**If** you **see** the bus, **put** your hand out."]]],
   {tips:["In general facts, if and when mean almost the same.","When the if part comes first, add a comma.","Don't forget it for the weather: If it rains…"],tl:[["Se você aquece gelo, ele derrete.","If you heat ice, it melts."],["Quando chove, o trânsito para.","When it rains, the traffic stops."]],note:"The two languages match well: present with present. Remember the subject in English. Quando chove has no subject, but When it rains needs it."},
   "It happens every time? Present + present.","if,when,present simple,always,every time",["aquece,derrete|heat,melts","chove,para|it rains,stops"],undefined]);
 GRADD(ID,4,{t:W,
  use:"Use I wish + past when you want the present to be different. The verb is in the past, but the meaning is now. With be, use were. Can becomes could.",
  pt:"Use I wish + passado quando você queria que o presente fosse diferente. O verbo fica no passado, mas a ideia é agora. Queria ter mais tempo = I wish I had more time. Com be, use were. Can vira could.",
  form:[["Form","I wish + person + past simple"],["+","I wish we lived closer."],["−","I wish I didn't like him so much."],["be","I wish the weekend were three days long."],["can","I wish I could stay."]],
  ex:["I don't have a garden. I wish I had one.","She works at night. She wishes she didn't.","It's raining. I wish it were sunny."],
  bad:["I wish I have more time.","I wish I had more time."]},
  [[["Use **I wish + past** when you want the **present** to be **different**.",["I **wish** I **had** more time. (I don't have time now.)","I **wish** we **lived** closer. (We live far away.)"]],["With **be**, use **were**. In conversation, people also say was.",["I **wish** it **were** Friday."]],["**Can** becomes **could**.",["I **wish** I **could** swim."]]],
   {tips:["First say the real situation. Then change it: I don't have a car. I wish I had a car.","With he or she, say wishes: She wishes she had a sister.","For something possible in the future, say I hope: I hope it's sunny on Saturday."],tl:[["Queria ter mais tempo.","I wish I had more time."],["Queria que a gente morasse mais perto.","I wish we lived closer."]],note:"Portuguese says queria + infinitive or queria que + subjuntivo. English repeats the person and uses the ordinary past simple: I wish I had, I wish we lived."},
   "I wish + past. The verb is in the past, but the dream is about now.","wish,had,were,could,didn't,past simple",["ter|I had","que a gente morasse|we lived"],undefined]);
 if(typeof GXWHY!=="undefined"&&GXWHY[ID]){var X=GXWHY[ID];
  X[0]={x:["When rains, the traffic stops"],pt:["Quando [chove], o trânsito para."],en:["When [it rains], the traffic stops."],tip:"English needs a subject: it rains, it's hot, it's late."};
  X[4]={x:["I wish I have more time"],pt:["Queria [ter] mais tempo."],en:["I wish [I had] more time."],tip:"After I wish, repeat the person and use the past."}}
 GR[ID].qc=[
  ["If you ___ too much salt, the soup tastes terrible.",["add","will add","adds"],"It's true every time, so use the present in both parts. With you, there's no -s."],
  ["When it's very hot, our dog ___ all day.",["sleeps","sleep","is sleep"],"The result takes the present. Our dog is it, so sleeps takes -s."],
  ["If you ___ me, I'll help you.",["call","will call","called"],"After if, use the present, even for the future."],
  ["If I ___ more time, I'd learn Italian.",["had","have","would have"],"It's an imaginary situation, so use if + past."],
  ["I'll send you the photos as soon as I ___ home.",["get","will get","got"],"After as soon as, use the present, even for the future."],
  ["I love this song! I wish I ___ play it on the piano.",["could","can","will"],"After I wish, can becomes could."]];

 /* ---------- slides ---------- */
 G[Z0]={
  story:'You '+R("smiled")+' at three buses yesterday, but they all '+R("went")+' past. Nora '+R("laughs")+': “'+Y("If")+' you '+Y("don't put")+' your hand out, the driver '+Y("doesn't stop")+'.” She also knows the market: “'+Y("If")+' you '+Y("go")+' after four, everything '+Y("is")+' half price.”',
  leg:leg("Pink = the other verbs in the story","Yellow = what always happens: present + present"),
  vis:vis("No hand: the bus doesn't stop. After four: everything is half price. The hills look close: it rains later.",[["no hand","🚌","If you "+Y("don't put")+" your hand out, it "+Y("doesn't stop")+"."],["after 4","🏷️","If you "+Y("go")+" after four, it"+Y("'s")+" half price."],["close hills","🌧️","When they "+Y("look")+" close, it "+Y("rains")+" later."]]),
  rule:"Something happens every time? Use if or when + present, and the present in the result.",
  uses:[
   {n:"It happens every time",v:{t:{now:0,r:[[30,270,6]],tx:[[150,26,"every time","cu-ty"]]}},u:"The same thing always has the same result.",e:"If you [heat] ice, it [melts]."},
   {n:"If or when",v:{s:[["If / When","k"],["it rains","v"],["the traffic stops","v"]]},u:"In general facts, they mean almost the same.",e:"**When** I[’m] tired, I [make] mistakes."},
   {n:"If + instruction",v:{s:[["If you see the bus,","n"],["put your hand out!","k"]],ar:1},u:"Tell people what to do in that situation.",e:"If you [get] lost, [ask] a bus driver."}],
  form:[Y("If / When")+" + present","the situation","present","the result, every time"],
  ex:["What "+Y("happens if")+" I "+Y("press")+" this button?","My phone "+Y("gets")+" hot "+Y("when")+" I "+Y("play")+" games."],
  pt:"Se você aquece gelo, ele derrete = If you heat ice, it melts · Quando chove = When it rains",
  bad:["When rains, the traffic stops.","When "+Y("it rains")+", the traffic stops."],
  tip:"In Portuguese, chove has no subject. English needs it here: When "+Y("it rains")+", the traffic stops.",
  qs:[["If you ___ at the market early, the food is expensive.",["arrive","will arrive","arrives"]],["When my neighbour ___ his umbrella, I take mine too.",["takes","take","will take"]],["Why did the buses go past?",["You only smiled.","It was after four.","They were full."]]]};
 Object.assign(G[C1],{
  story:'You '+R("have")+' a job offer in Dublin, but you '+R("haven't decided")+' yet. “'+Y("If")+' I '+Y("accept")+' it, I'+Y("'ll have to")+' move next month. '+Y("If")+' I '+Y("go")+', my brother '+Y("will live")+' in my flat.”',
  rule:"A real possibility in the future: use if + present, and will + verb in the result."});
 G[C1].uses=[
  {n:"A real possibility",v:{t:{now:60,im:[[160,"if…"],[255,"result"]],a:[[170,245]]}},u:"It can really happen in the future.",e:"If it [rains] tomorrow, we[’ll stay] at home."},
  {n:"No will after if",v:{two:[["✗","If I will go…",0],["✓","If I **go**…",1]]},u:"The if part takes the present, even for the future.",e:"If you [call] me, I[’ll pick] you up."},
  {alt:1,n:"Unless = if not",v:{two:[["if not","if we **don’t** hurry",1],["unless","**unless** we hurry",1]]},u:"Use a positive verb after unless.",e:"We[’ll be] late **unless** we [hurry]."}];
 G[C1].ex=["She"+Y("'ll be")+" angry "+Y("if")+" you "+Y("don't tell")+" her.",Y("If")+" the company "+Y("pays")+", I"+Y("'ll take")+" a long course."];
 G[C1].tip="After "+Y("if")+", use the present. In the result, use "+Y("will")+": If I "+Y("go")+", my brother "+Y("will live")+" in my flat.";
 G[C1].qs=[["If the company ___ me a flat, I'll say yes.",["finds","will find","found"]],["If you speak slowly, I ___ everything.",["'ll understand","understood","'m understand"]],["“If I go, my brother will live in my flat.” Is it certain?",["No, it's only possible.","Yes, you've said yes.","Yes, he lives there now."]]];
 Object.assign(G[C2],{
  story:'Sara '+R("goes")+' to work by bus, and it '+R("takes")+' an hour. “'+Y("If")+' I '+Y("had")+' a car, it '+Y("would take")+' twenty minutes.” You '+R("have")+' a cheaper idea: “'+Y("If I were")+' you, I'+Y("'d try")+' a bike first.”',
  tl:{aria:"Timeline: Sara really took the bus this morning, and an imagined present with a car that is not true",real:[{x:140,t:"this morning",lab:"took",rest:" the bus",sub:"real"}],ghost:[{x:575,t:""}],boxes:[{x1:290,x2:636,to:575,l:['<tspan class="gsy">If</tspan> I <tspan class="gsy">had</tspan> a car, it','<tspan class="gsy">would take</tspan> 20 minutes.']}],arrow:null,now:575},
  vrows:[{t:"🚌",k:"real",tx:"Sara "+R("goes")+" to work by bus."},{t:"💭",k:"ghost",tx:"<i>imagined, not real</i>",im:Y("If")+" I "+Y("had")+" a car, it "+Y("would take")+" twenty minutes."}],
  vnow:"Real: Sara "+R("doesn't have")+" a car.",
  rule:"To imagine a different present or an unlikely future, use if + past, and would + verb.",
  uses:[
   {n:"Imaginary now",v:{t:{now:150,im:[[150,"by the sea"]],tx:[[62,40,"real: in the city","cu-tr"]]}},u:"It isn’t true now. You imagine it.",e:"If I [lived] by the sea, I[’d swim] every day."},
   {n:"Unlikely future",v:{t:{now:120,im:[[230,"win the lottery"]]}},u:"It’s possible, but you don’t expect it.",e:"If I [won] the lottery, I[’d travel] for a year."},
   {n:"Advice",v:{s:[["🧑 you","n"],["🙋 me","k"]],ar:1,note:"I put myself in your place"},u:"Give advice with If I were you, I’d…",e:"If I [were] you, I[’d wait] a few months."}],
  ex:["What "+Y("would")+" you "+Y("do if")+" you "+Y("lost")+" your phone?","I "+Y("wouldn't buy")+" a car "+Y("if")+" I "+Y("were")+" you."],
  pt:"Se eu tivesse um carro = If I had a car · levaria vinte minutos = it would take twenty minutes",
  tip:"Use "+Y("if")+" + past for the imagined situation and "+Y("would")+" in the result. Never put would after if: If I "+Y("had")+" a car, it "+Y("would take")+" twenty minutes.",
  qs:[["If the bus ___ faster, Sara would be happier.",["were","is","would be"]],["If I were you, I ___ a bike first.",["'d try","'ll try","tried"]],["“If I had a car, it would take twenty minutes.” Does Sara have a car?",["No, she doesn't.","Yes, she does.","We don't know."]]]});
 G[TC]={
  story:'You and Max '+R("are going")+' camping. “'+Y("As soon as")+' I '+Y("finish")+' work, I'+R("'ll pick")+' you up.” Max '+R("will wait")+' at home '+Y("until")+' you '+Y("call")+'. And you'+R("'ll print")+' the map '+Y("before")+' you '+Y("leave")+', because there '+R("is")+' no signal there.',
  leg:leg("Pink = the other verbs in the story","Yellow = time word + present"),
  vis:vis("First, print the map before we leave. Then, as soon as I finish work, I'll pick you up. Max will wait until you call.",[["first","🗺️","I'll print the map "+Y("before")+" we "+Y("leave")+"."],["at once","🚗","I'll pick you up "+Y("as soon as")+" I "+Y("finish")+"."],["up to then","📞","I'll wait "+Y("until")+" you "+Y("call")+"."]]),
  rule:"After when, as soon as, until, before and after, use the present to talk about the future.",
  uses:[
   {n:"When, as soon as",v:{t:{now:60,d:[[150,"arrive","i"],[245,"call","i"]],a:[[160,237]]}},u:"As soon as is stronger. It means immediately after.",e:"I’ll call you **as soon as** I [arrive]."},
   {n:"Until",v:{t:{now:60,sp:[[70,205,"wait","i"]],d:[[212,"come back","i"]]}},u:"It continues up to that moment, and then it stops.",e:"Wait here **until** I [come] back."},
   {n:"Before and after",v:{s:[["1 print the map","v"],["2 leave","n"]],ar:1},u:"They show what happens first.",e:"I’ll print the map **before** we [leave]."}],
  form:[Y("as soon as")+" + present","the moment in the future",Y("will")+" + verb","what you'll do then"],
  ex:["We'll wait "+Y("until")+" the rain "+Y("stops")+".",Y("After")+" I "+Y("have")+" dinner, I'll pack the car."],
  pt:"Quando eu chegar = When I arrive · assim que eu terminar = as soon as I finish · até você ligar = until you call",
  bad:["I'll call you as soon as I will arrive.","I'll call you as soon as I "+Y("arrive")+"."],
  tip:"Portuguese has a special form for the future here: quando eu chegar. English uses the simple present: "+Y("when")+" I "+Y("arrive")+", never when I will arrive.",
  qs:[["I'll make dinner as soon as we ___ the campsite.",["find","will find","found"]],["Max, stay in the car ___ I find the right road.",["until","as soon","by"]],["What will Max do first on Friday?",["Wait for your call.","Print the map.","Pick you up."]]]};
 G[W]={
  story:'Your neighbour '+R("plays")+' the drums every night. “I '+Y("wish")+' he '+Y("played")+' the guitar!” But he '+R("bakes")+' you cakes, and you can\'t complain. “I '+Y("wish")+' I '+Y("didn't like")+' him so much!”',
  leg:leg("Pink = the real situation","Yellow = what you want to be different: wish + past"),
  tl:{aria:"Timeline: the neighbour really played the drums last night, and an imagined present with a guitar that is not true",real:[{x:140,t:"last night",lab:"played",rest:" the drums",sub:"real"}],ghost:[{x:575,t:""}],boxes:[{x1:310,x2:636,to:575,l:['I <tspan class="gsy">wish</tspan> he <tspan class="gsy">played</tspan>','the guitar.']}],arrow:null,now:575},
  vrows:[{t:"🥁",k:"real",tx:"He "+R("plays")+" the drums every night."},{t:"💭",k:"ghost",tx:"<i>imagined, not real</i>",im:"I "+Y("wish")+" he "+Y("played")+" the guitar."}],
  vnow:"Real: he "+R("doesn't play")+" the guitar.",
  rule:"You want the present to be different? Use I wish + past.",
  uses:[
   {n:"A different present",v:{t:{now:150,im:[[150,"more time"]],tx:[[62,40,"real: no time","cu-tr"]]}},u:"The verb is in the past, but you mean now.",e:"I [wish] I [had] more time."},
   {n:"Can → could",v:{two:[["real","I can’t stay.",0],["wish","I wish I **could** stay.",1]]},u:"Use could for things you aren’t able to do.",e:"I [wish] I [could stay] longer."},
   {n:"Be → were",v:{two:[["careful English","I wish it **were** Friday.",1],["in conversation","I wish it **was** Friday.",1]]},u:"Use were with every person. Many people also say was.",e:"I [wish] the weekend [were] longer."}],
  form:["I "+Y("wish"),"your feeling now","person + "+Y("past"),"the situation you imagine"],
  ex:["She "+Y("wishes")+" she "+Y("had")+" a sister.","I "+Y("wish")+" we "+Y("didn't live")+" so far away."],
  pt:"Queria ter mais tempo = I wish I had more time · Queria que ele tocasse violão = I wish he played the guitar",
  bad:["I wish I have more time.","I wish I "+Y("had")+" more time."],
  tip:"Say the real situation first: I don't have time. Then change it: I wish I "+Y("had")+" time. Don't forget the person after wish.",
  qs:[["I wish my neighbour ___ the drums at night.",["didn't play","doesn't play","don't play"]],["I wish I ___ a quieter flat.",["had","have","will have"]],["“I wish he played the guitar.” Does he play the guitar?",["No, he doesn't.","Yes, he does.","Yes, but not well."]]]};

 /* ---------- Lesson 1 (new): tips for a new city, zero conditional ---------- */
 I.who="Neighbour";I.name="Nora";I.grN=1;
 I.conv=[
  ["them","Hi! Are you the new neighbour? I'm Nora, from number 12.","Oi! É você que acabou de se mudar? Sou a Nora, do número 12."],
  ["me","Hi! Yes, I've been here for two days, and I still can't work out the buses.","Oi! Sou eu. Estou aqui há dois dias e ainda não entendi como funcionam os ônibus."],
  ["them","Really? What **happens when** you **wait** at the stop?","Sério? O que acontece quando você espera no ponto?"],
  ["me","Nothing! I smiled at three buses yesterday, and they all went past.","Nada! Ontem eu sorri para três ônibus, e todos passaram direto."],
  ["them","Ah! **If** you **don't put** your hand out, the driver **doesn't stop**.","Ah! Se você não estende a mão, o motorista não para."],
  ["me","So that's why! Is there anything else I should know?","Ah, então é por isso! Tem mais alguma coisa que eu deva saber?"],
  ["them","Yes, the market. **If** you **go** after four, everything **is** half price.","Tem, a feira. Se você vai depois das quatro, tudo sai pela metade do preço."],
  ["me","Perfect! I'm always hungry at four. Can I pay by card?","Perfeito! Eu sempre tenho fome às quatro. Posso pagar com cartão?"],
  ["them","No, so take some cash. **If** you only **have** a card, you **go** home hungry!","Não, então leve dinheiro. Se você só tem cartão, volta para casa com fome!"],
  ["me","Good to know! And why does everyone carry an umbrella? It's sunny.","Bom saber! E por que todo mundo anda com guarda-chuva? Está sol."],
  ["them","Look at the hills. **When** they **look** close, it always **rains** later. My grandma taught me that.","Olha os morros. Quando eles parecem perto, sempre chove mais tarde. A minha avó me ensinou isso."],
  ["me","Is she ever wrong?","Ela erra alguma vez?"],
  ["them","Never! **If** she **takes** her umbrella, the whole street **takes** one too.","Nunca! Se ela pega o guarda-chuva, a rua inteira pega também."],
  ["me","Well, the hills look very close today. Can I borrow yours?","Bom, hoje os morros parecem bem perto. Você me empresta o seu?"]];
 I.brk=[0,5,9];
 I.convQs=[
  ["What is Nora doing?",["Explaining how life works in this city.","Inviting you to go shopping with her.","Complaining about the buses in this city."],"gist","She tells you about the buses, the market and the weather. ⟦A Nora explica como as coisas funcionam na cidade.⟧"],
  ["Why didn't the buses stop for you?",["You didn't give a signal.","You were at the wrong stop.","You didn't have a ticket."],"inference","You only smiled. Here, the driver stops if you put your hand out. ⟦Você só sorriu. Faltou estender a mão.⟧"],
  ["You can save money if you go to the market late in the day.",["True","False","The text doesn't say"],"tfng","After four, everything is half price. ⟦Depois das quatro, tudo sai pela metade do preço.⟧"],
  ["Why do you want to borrow an umbrella?",["You think it's going to rain.","You don't want to look different.","It's already raining outside."],"inference","The hills look very close today, and Nora says that's a sign of rain. ⟦Os morros parecem perto, e isso é sinal de chuva.⟧"]];
 I.ans=[-1,4,6,12];
 I.text={genre:"Blog post",title:"🏙️ Your first week in a new city",
  body:"I've moved house six times, so I know what a first week in a new city feels like. Here are my four rules. One: put your phone away. **If** you **look** at a map all the time, you never **see** the streets. Two: go to the same café every morning. **When** people **see** your face five times, they **start** to say hello. By Friday, they usually know your name! Three: ask for help. **If** you **ask** a local a question, they almost always **stop**, because everybody loves talking about their own city. And four: never go shopping when you're hungry. **When** I**'m** tired and hungry in a strange supermarket, I **make** terrible choices. Last time, I came home with two kilos of onions and a birthday cake. It wasn't my birthday.",
  pt:"Já me mudei seis vezes, então sei como é a primeira semana numa cidade nova. Aqui vão as minhas quatro regras. Um: guarde o celular. Se você olha o mapa o tempo todo, nunca vê as ruas. Dois: vá ao mesmo café toda manhã. Quando as pessoas veem o seu rosto cinco vezes, começam a dar oi. Na sexta, elas normalmente já sabem o seu nome! Três: peça ajuda. Se você faz uma pergunta a alguém da cidade, a pessoa quase sempre para, porque todo mundo adora falar da própria cidade. E quatro: nunca faça compras com fome. Quando estou com cansaço e fome num supermercado estranho, faço péssimas escolhas. Da última vez, voltei para casa com dois quilos de cebola e um bolo de aniversário. Não era o meu aniversário."};
 I.textQs=[
  ["What is the post mainly about?",["Feeling at home in a new place.","Finding cheap food in a new city.","Choosing the right city to live in."],"gist","The four rules help you in your first week in a new city. ⟦São regras para se sentir em casa numa cidade nova.⟧"],
  ["Why does the writer go to the same café every day?",["To get to know people.","To save some money.","To use the internet."],"inference","When people see your face often, they start to say hello. ⟦Quem vê você todo dia começa a dar oi.⟧"],
  ["The writer thinks local people don't like questions.",["False","True","The text doesn't say"],"tfng","They almost always stop, because they love talking about their city. ⟦Eles gostam de falar da própria cidade.⟧"],
  ["Why does the writer mention the onions and the cake?",["To laugh at a shopping mistake.","To recommend an easy dinner.","To describe a birthday party."],"inference","They're an example of terrible choices when you're hungry. ⟦São um exemplo engraçado de compra feita com fome.⟧"]];
 m.build.forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 m.build=["If you heat ice, it melts.","I get hungry when I smell bread.","What happens if I miss the last bus?","When my friends visit me, I cook."];
 m.match=[["✋","put your hand out"],["🏷️","half price"],["💵","pay in cash"],["⛰️","hills"],["🧺","street market"],["🧅","onions"]];
 m.sit.turns=[
  ["Hi! You look lost. What's the problem?",["The buses don't stop when I wait here.","The buses doesn't stop when I wait here.","The buses don't stop when I will wait here."],"It happens every time, so use the present in both parts."],
  ["Ah! You have to put your hand out.",["So if I put my hand out, the driver stops?","So if I will put my hand out, the driver stops?","So if I put my hand out, the driver stop?"],"Use if + present, and the present in the result: the driver stops."],
  ["Exactly! And the street market is great.",["What happens if I go late in the day?","What happen if I go late in the day?","What happens if I will go late in the day?"],"To ask about the result, say What happens if…?"],
  ["After four, everything is half price!",["Great! When I'm hungry, I buy everything.","Great! When I hungry, I buy everything.","Great! When I have hungry, I buy everything."],"Say I'm hungry, with be: When I'm hungry, I buy everything."]];
 if(typeof SITX!=="undefined")SITX[ID]={b:["don't stop when I wait","if I put my hand out, the driver stops","What happens if I go","When I'm hungry, I buy"],
  pt:[["Oi! Parece que você se perdeu. Qual é o problema?","Os ônibus não param quando eu espero aqui."],["Ah! Você tem que estender a mão.","Então, se eu estendo a mão, o motorista para?"],["Isso mesmo! E a feira é ótima.","O que acontece se eu vou no fim do dia?"],["Depois das quatro, tudo sai pela metade do preço!","Ótimo! Quando estou com fome, compro tudo."]],
  q:["When is the food cheaper at the market?",["After four.","Before work.","On Mondays."]],
  rem:["Remember Nora? \"If you don't put your hand out, the driver doesn't stop.\" It happens every time, so both parts take the present.","Lembra da Nora? \"If you don't put your hand out, the driver doesn't stop.\" Acontece sempre, então as duas partes ficam no presente."]};
 EXP[ID].unshift(
  "p|work out|to understand something after you think about it|entender, descobrir como funciona|I can't work out how to open this window.",
  "c|put your hand out|to hold out your arm, for example to stop a bus|estender a mão|Put your hand out when you see the bus.",
  "c|So that's why!|You finally understand the reason.|Ah, então é por isso!|The café closes on Mondays? So that's why!",
  "c|Anything else I should know?|You ask for more important information.|Mais alguma coisa que eu deva saber?|Great, I'll take it. Anything else I should know?",
  "c|Good to know!|You thank someone for useful information.|Bom saber!|The museum is free on Sundays? Good to know!",
  "c|Can I borrow yours?|You ask to use something for a short time.|Você me empresta o seu?|I've left my pen at home. Can I borrow yours?");
 WV[ID]=WV[ID].concat(["✅|accept an offer|aceitar uma proposta|to say yes to an offer","❌|turn down an offer|recusar uma proposta|to say no to an offer","🎲|take a risk|correr um risco|to do something that can go wrong","🏆|succeed|ter sucesso, conseguir|to do well or get the result you want"]);

 /* ---------- Lesson 3: Sara and the car, second conditional only ---------- */
 Object.assign(I.l3,{
  sit:{t:"A coworker asks for advice",en:"Your coworker Sara can't decide if she should buy a car. You talk, and then you write her a message with your advice.",pt:"Sua colega Sara não consegue decidir se compra um carro. Vocês conversam, e depois você escreve uma mensagem com o seu conselho.",pic:"🚗🚲🤔"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["If you ___ to the top floor, you'll see the sea.",["go","will go","went"],"recall","After if, use the present, even for the future."],
   ["I ___ angry if you tell me the truth.",["won't be","don't be","not be"],"recall","It's a promise about the future, so the result takes won't + verb."],
   ["You won't find a seat ___ you arrive early.",["unless","if not","without"],"recall","Unless means if not: You won't find a seat if you don't arrive early."],
   ["What ___ if they say no?",["will she do","she will do","does she will"],"recall","In a question, will comes before she."]],
  conv:[
   ["them","Can I ask your advice? I can't decide if I should buy a car.","Posso pedir um conselho? Não consigo decidir se compro um carro."],
   ["me","Hmm. How do you get to work now?","Hum. Como você vem para o trabalho hoje?"],
   ["them","By bus. It takes an hour. **If I had** a car, **it would take** twenty minutes.","De ônibus. Leva uma hora. Se eu tivesse um carro, levaria vinte minutos."],
   ["me","True, but if you buy one, you'll have to pay for parking too.","Verdade, mas se você comprar um, vai ter que pagar estacionamento também."],
   ["them","I know. **If** parking **were** free, **I'd buy** one tomorrow!","Eu sei. Se o estacionamento fosse de graça, eu compraria um amanhã!"],
   ["me","**If I were you, I'd try** a bike first. There's a cycle path near your street.","Se eu fosse você, testaria uma bicicleta primeiro. Tem uma ciclovia perto da sua rua."],
   ["them","A bike? What **would** I **do if** it **rained**?","Uma bicicleta? O que eu faria se chovesse?"],
   ["me","**I'd take** the bus on those days. It isn't a problem.","Eu pegaria o ônibus nesses dias. Não é um problema."],
   ["them","Maybe. But I don't have a bike, and I haven't ridden one since I was ten.","Talvez. Mas eu não tenho bicicleta e não ando em uma desde os dez anos."],
   ["me","I've got an old one in the garage. You can borrow it!","Eu tenho uma velha na garagem. Você pode pegar emprestada!"],
   ["them","Really? Is it in good condition?","Sério? Está em bom estado?"],
   ["me","It's great! Well, **it would be** perfect **if** it **had** a seat.","Está ótima! Bom, seria perfeita se tivesse um banco."],
   ["them","Ha ha! Then I'll see you at the bus stop tomorrow.","Haha! Então te vejo amanhã no ponto de ônibus."]],
  brk:[0,4,8],
  convQs:[
   ["What are you helping Sara to decide?",["How to get to work.","Which car to buy.","Where to park her car."],"gist","She goes by bus now. You talk about a car and a bike."],
   ["Why do you mention parking?",["To show that a car has extra costs.","To explain why you come by bus.","To offer Sara your parking space."],"inference","Sara will have to pay for the car and for parking too."],
   ["What does Sara think of the bike at first?",["She's not sure it's practical.","She thinks it's too expensive.","She's worried about the traffic."],"inference","She asks what she would do if it rained."],
   ["Why is Sara going to take the bus tomorrow?",["Your bike isn't ready to ride.","Your bike is too small for her.","It's going to rain all day."],"inference","The bike would be perfect if it had a seat. So it doesn't have one!"]],
  ans:[-1,3,6,11],
  nuT:C2,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{},
  prodStep:"Your turn: Write to Sara",prodTitle:["Write Sara a message with your advice","Escreva para a Sara uma mensagem com o seu conselho"],prodIntro:["Sara still can't decide. Write 3 sentences. Imagine you are in her place.","A Sara ainda não decidiu. Escreva 3 frases. Imagine que você está no lugar dela."],prodDone:["Real task: write a message with advice","Tarefa real: escreva uma mensagem com um conselho"],prodUnit:["sentences","frases"],
  prod:[
   ["Show you understand, with I'd… if…","Mostre que você entende, com I'd… if…","Hi Sara! I'd be tired too if I spent two hours a day on a bus.","long"],
   ["Your advice, with If I were you","O seu conselho, com If I were you","If I were you, I'd rent a bike for a month.","long"],
   ["What would be better without a car","O que seria melhor sem um carro","You'd save a lot of money if you didn't have a car.","long"]],
  need:[
   ["(\\bwould|'d|\\bwouldn't|\\bcould)\\b.*\\bif\\b|\\bif\\b.*(\\bwould|'d|\\bwouldn't|\\bcould)\\b","Use would and if + past: I'd be tired too if I spent two hours a day on a bus.","Use would e if + passado: I'd be tired too if I spent two hours a day on a bus."],
   ["\\bif i (were|was) (you|in your (place|shoes|position))\\b.*\\bi\\s?('d|would|wouldn't|could)\\b|\\bi\\s?('d|would|wouldn't|could)\\b.*\\bif i (were|was) (you|in your)\\b","Use If I were you, I'd + verb: If I were you, I'd rent a bike for a month.","Use If I were you, I'd + verbo: If I were you, I'd rent a bike for a month."],
   ["(\\bwould|'d|\\bwouldn't|\\bcould)\\b","Use would + verb: You'd save a lot of money if you didn't have a car.","Use would + verbo: You'd save a lot of money if you didn't have a car."]],
  checks:[
   ["\\bif\\s+(i|you|he|she|it|we|they)\\s+(would|wouldn't)\\b","Don't put would after if. Use the past: If I had a car, I'd…","Não coloque would depois de if. Use o passado: If I had a car, I'd…"],
   ["\\bif i(\\s+am|'m) you\\b","Say If I were you.","Diga If I were you."],
   ["\\bif i were you,?\\s+(i'll|i will)\\b","This is imaginary, so use would: If I were you, I'd…","É uma situação imaginária, então use would: If I were you, I'd…"],
   ["(\\bwould|\\b(i|you|he|she|it|we|they)'d|\\bwouldn't)\\s+to\\s+\\w+","After would, use the verb with no to: I'd try a bike.","Depois de would, use o verbo sem to: I'd try a bike."]],
  prac:[
   ["If our kitchen ___ bigger, we'd have a table in it.",["were","is","would be"],"grammar","The kitchen is small. To imagine the opposite, use if + past: were."],
   ["If I had a garden, I ___ my own tomatoes.",["'d grow","'ll grow","grew"],"grammar","It's an imaginary situation, so the result takes would + verb."],
   ["I ___ that old ladder if I were you!",["wouldn't use","won't use","didn't use"],"grammar","This is advice with if I were you, so use wouldn't + verb."],
   ["What would you say if your boss ___ you to work on Sunday?",["asked","asks","would ask"],"grammar","The question has would, so the if part takes the past."],
   ["Which sentence is right?",["If I were you, I'd rest.","If I'd be you, I'd rest.","If I were you, I'll rest."],"grammar","For advice, say If I were you, I'd + verb."],
   ["It's already five. If you ___ a taxi now, you'll catch your flight.",["take","took","will take"],"grammar","This is a real possibility with will, so the if part takes the present."],
   ["I haven't been on a horse ___ I was a child.",["since","for","from"],"grammar","Since goes with the moment when it started. For goes with a period."]],
  cans:[["I can give advice: If I were you, I'd try a bike first.","Eu sei aconselhar: If I were you, I'd try a bike first."],["I can imagine a different life: If I had a car, it would take twenty minutes.","Eu sei imaginar uma vida diferente: If I had a car, it would take twenty minutes."],["I can ask about imaginary problems: What would I do if it rained?","Eu sei perguntar sobre problemas imaginários: What would I do if it rained?"]]});
 I.l3.nuEx[C2]=["If I had a car, it would take twenty minutes.","If I were you, I'd try a bike first.","What would I do if it rained?"];

 /* ---------- Lesson 4: camping with Max, time clauses only ---------- */
 Object.assign(I.l4,{
  sit:{t:"Planning a camping weekend",en:"You and your friend Max are planning a camping trip this weekend. You've got a car, and Max has got two tents.",pt:"Você e seu amigo Max estão planejando acampar neste fim de semana. Você tem carro, e o Max tem duas barracas.",pic:"⛺🗺️🔥"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
  warm:[
   ["If I ___ near my office, I'd walk there every day.",["lived","live","would live"],"recall","It's an imaginary situation, so use if + past."],
   ["What would you do if you ___ your bag in a taxi?",["left","leave","would leave"],"recall","The question has would, so the if part takes the past."],
   ["I ___ him the truth if I were you.",["'d tell","'ll tell","told"],"recall","This is advice with if I were you, so use I'd + verb."],
   ["If my sister had a bigger flat, she ___ a dog.",["would get","will get","gets"],"recall","It's imaginary. The result takes would + verb."]],
  conv:[
   ["them","So, are we still going camping this weekend?","E aí, ainda vamos acampar neste fim de semana?"],
   ["me","Yes! I'll pick you up on Friday **as soon as I finish** work. Around five?","Vamos! Passo aí na sexta assim que eu sair do trabalho. Umas cinco?"],
   ["them","Perfect. I'll wait at home **until you call**.","Perfeito. Fico esperando em casa até você ligar."],
   ["me","And please eat something **before I get** there. Last time, you finished all our sandwiches in the car!","E, por favor, coma alguma coisa antes de eu chegar. Da última vez, você acabou com os nossos sanduíches no carro!"],
   ["them","OK, OK! Do you know the way?","Tá, tá! Você sabe o caminho?"],
   ["me","No, but I'll look at the map on my phone **when we get** close.","Não, mas vou olhar o mapa no celular quando a gente chegar perto."],
   ["them","There's no signal there! If we get lost, we'll sleep in the car.","Lá não tem sinal! Se a gente se perder, vai dormir no carro."],
   ["me","Good point. I'll print the map **before we leave**.","Bem pensado. Vou imprimir o mapa antes de a gente sair."],
   ["them","Great. And I'll bring the big tent in case it rains.","Ótimo. E eu levo a barraca grande, caso chova."],
   ["me","Good idea. What about food? If you cook outside, everything tastes better!","Boa ideia. E a comida? Se você cozinha ao ar livre, tudo fica mais gostoso!"],
   ["them","I'll make my famous beans **as soon as the fire is** ready.","Vou fazer o meu famoso feijão assim que o fogo estiver pronto."],
   ["me","Famous? Last time, they were black!","Famoso? Da última vez, ele ficou preto!"],
   ["them","Then don't leave me alone **until they're** on your plate!","Então não me deixe sozinho até ele estar no seu prato!"]],
  brk:[0,4,8],
  convQs:[
   ["What are you and Max doing?",["Planning a weekend in a tent.","Choosing a tent in a shop.","Looking for the campsite."],"gist","You talk about the time, the map, the tent and the food for the trip."],
   ["Why do you want Max to eat before the trip?",["To keep the food for later.","To arrive at the campsite early.","To save money on restaurants."],"inference","On the last trip, Max finished all the sandwiches in the car."],
   ["Why do you decide to print the map?",["Your phone won't help you there.","Your phone is too old for maps.","Your car is too old for long trips."],"inference","There's no signal near the campsite, so you can't use the map on your phone."],
   ["What do we learn about Max's cooking?",["He burned the food last time.","He only cooks at home.","He's never cooked beans before."],"inference","The beans were black, so he cooked them for too long."]],
  ans:[-1,3,7,11],
  nuT:TC,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: in case",use:"Use in case when you do something now because a problem is possible later. The verb after it is in the present.",pt:"Use in case quando você faz algo agora porque um problema pode acontecer depois. O verbo depois dele fica no presente.",form:[["Be ready","I'll bring the big tent in case it rains."],["In your bag","I always carry a charger in case my phone dies."],["If is different","I'll open my umbrella if it rains."]],ex:["I'll leave early in case the bus is full.","Take my number in case you need help.","I'll make more rice in case Tom comes."],bad:[["Take a coat in case it will be cold.","Take a coat in case it's cold."],["Take a map if case you get lost.","Take a map in case you get lost."]]}],
  prodStep:"Your turn: Plan your day",prodTitle:["Plan your day with a friend","Planeje o seu dia com um amigo"],prodIntro:["A friend wants to meet you today or tomorrow. Write 3 messages about your plans.","Um amigo quer encontrar você hoje ou amanhã. Escreva 3 mensagens sobre os seus planos."],prodDone:["Real task: plan your day","Tarefa real: planeje o seu dia"],prodUnit:["messages","mensagens"],
  prod:[
   ["What you'll do when or as soon as you finish something","O que você vai fazer quando ou assim que terminar algo","I'll call you as soon as I finish work."],
   ["Something that has to wait, with until","Algo que precisa esperar, com until","I can't go out until my son gets home."],
   ["Something you'll do before or after another thing","Algo que você vai fazer antes ou depois de outra coisa","I'll have a shower before we meet."]],
  need:[
   ["\\b(when|as soon as|once)\\s+\\w+","Use when or as soon as + present: I'll call you as soon as I finish work.","Use when ou as soon as + presente: I'll call you as soon as I finish work."],
   ["\\b(until|till)\\s+\\w+","Use until + present: I can't go out until my son gets home.","Use until + presente: I can't go out until my son gets home."],
   ["\\b(before|after)\\s+\\w+","Use before or after + present: I'll have a shower before we meet.","Use before ou after + presente: I'll have a shower before we meet."]],
  checks:[
   ["\\b(when|as soon as|until|till|before|after|once|in case)\\s+(i|you|he|she|it|we|they|(my|the)\\s+\\w+)(\\s+(will|won't)|'ll)\\b","Don't put will after when, as soon as, until, before or after: as soon as I finish.","Não coloque will depois de when, as soon as, until, before ou after: as soon as I finish."],
   ["\\bas soon\\s+(i|you|he|she|it|we|they|my|the)\\b","Say as soon as, with two as: as soon as I finish.","Diga as soon as, com dois as: as soon as I finish."],
   ["\\b(before|after)\\s+to\\s+\\w+","Say before I go or before going, with no to.","Diga before I go ou before going, sem to."],
   ["\\b(until|till)\\s+that\\b","Say until with no that: until I finish.","Diga until sem that: until I finish."]],
  prac:[
   ["Don't open the oven until the cake ___ ready.",["is","will be","was"],"grammar","After until, use the present, even for the future."],
   ["I'll show you the photos when you ___ here next week.",["are","will be","were"],"grammar","Next week is the future, but after when you need the present."],
   ["___ I get my first salary, I'll buy you lunch.",["As soon as","As soon","So soon as"],"grammar","Say as soon as, with two as. It means immediately after."],
   ["Please finish your homework ___ you turn on the TV.",["before","during","by"],"grammar","First the homework, then the TV."],
   ["Which sentence is right?",["I'll phone you after I speak to Tom.","I'll phone you after I'll speak to Tom.","I'll phone you after I spoke to Tom."],"grammar","After the word after, use the present: after I speak."],
   ["I'll write down the address ___ we forget it.",["in case","if case","in case of"],"grammar","You write it now because it's possible to forget. Say in case + present."],
   ["If the campsite had hot showers, I ___ for a week.",["'d stay","'ll stay","stayed"],"grammar","There are no hot showers. It's imaginary, so the result takes would + verb."]],
  cans:[["I can plan a trip: I'll pick you up as soon as I finish work.","Eu sei planejar uma viagem: I'll pick you up as soon as I finish work."],["I can put things in order: I'll print the map before we leave.","Eu sei pôr as coisas em ordem: I'll print the map before we leave."],["I can prepare for a problem: I'll bring the big tent in case it rains.","Eu sei me preparar para um problema: I'll bring the big tent in case it rains."]]});
 I.l4.nuEx[TC]=["I'll pick you up as soon as I finish work.","I'll wait at home until you call.","I'll print the map before we leave."];
 LESSON_GAME[ID][1]="penalty";LESSON_GAME[ID][4]="zap";

 /* ---------- game sentences that had a problem ---------- */
 /* the "wrong" sentence is possible English (a plan in the present, or a mixed conditional people really say) */
 var OUT=["If it rains, we stay at home tomorrow.","If I win the lottery, I would buy a house.","I would buy a house if I win the lottery.","If I accept the job, I would move next month.","Unless you don't hurry, you'll be late."],ok=function(x){return OUT.indexOf(x.split("|")[0])<0};
 [1,2,3].forEach(function(n){var L=LSNX[n]&&LSNX[n][ID];if(L)L.z=L.z.filter(ok)});ZAPX[ID]=ZAPX[ID].filter(ok);
 /* a second option was also right (facts with will, or the present for what always happens); the place in the list stays */
 var FIX={"If I don't hurry, I ___ the bus.|'ll miss":"|'ll lose|missed","If you heat ice, it ___.|melts":"|melt|is melt","Unless you hurry, you ___ the bus.|'ll miss":"|missed|'ll missing","When I think about the costs, I ___ a headache!|get":"|gets|getting"},fx=function(x){if(typeof x!=="string")return x;var k=x.split("|").slice(0,2).join("|");return FIX[k]?k+FIX[k]:x};
 [1,2,3].forEach(function(n){var L=LSNX[n]&&LSNX[n][ID];if(L)L.q=L.q.map(fx)});Object.keys(BK[ID]||{}).forEach(function(k){BK[ID][k]=BK[ID][k].map(fx)});
})();
if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
