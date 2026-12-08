/* a2-2 Plans (08/12): L1 going to · L2 will (nova) · L3 plan, decision or arrangement · L4 make / do */
(function(){
 var id="a2-2",I=INPUT2[id],P=PTX_LS[id],G=GSL[id],X=GSPTX[id],m=mod(id),
  GO="Going to: plans and evidence",WI="Will: decisions now, offers and promises",PL="Plan, decision or arrangement?",MD="Make or do?",
  r=function(s){return '<b class="gsr">'+s+'</b>'},y=function(s){return '<b class="gsy">'+s+'</b>'},ty=function(s){return '<tspan class="gsy">'+s+'</tspan>'},
  pt=function(t,o){Object.assign(X[t],o);if(G[t].ptx&&G[t].ptx!==X[t])Object.assign(G[t].ptx,o)};

 /* ---------- Lesson 1: going to ---------- */
 I.grN=1;
 I.conv=[
  ["them","OK, Ana, our trip to Paraty is in two weeks! What **are we going to do** first?","Então, Ana, nossa viagem para Paraty é daqui a duas semanas! O que a gente vai fazer primeiro?"],
  ["me","**I'm going to book** the hotel tonight. I found a nice one near the beach.","Vou reservar o hotel hoje à noite. Achei um bom perto da praia."],
  ["them","Great. Oh no, look at the sky… **It's going to rain**!","Ótimo. Ah, não, olha o céu… Vai chover!"],
  ["me","Jake, the trip is in two weeks! It's usually sunny there in May.","Jake, a viagem é daqui a duas semanas! Lá geralmente faz sol em maio."],
  ["them","Ha, you're right. So, what **are you going to take**?","Ha, você tem razão. E aí, o que você vai levar?"],
  ["me","My camera, a hat and a good book. I want to try diving, but it's expensive.","Minha câmera, um chapéu e um bom livro. Quero experimentar mergulho, mas é caro."],
  ["them","So, **are you going to dive** or not?","Então você vai mergulhar ou não?"],
  ["me","No, **I'm not going to do** it this time. **I'm going to read** on the beach.","Não, desta vez eu não vou. Vou ler na praia."],
  ["them","Well, **I'm going to remember** my phone charger this time!","Bom, desta vez eu vou lembrar do carregador do celular!"],
  ["me","You said that last time, and you used mine all weekend!","Você disse isso da última vez e usou o meu o fim de semana inteiro!"],
  ["them","Not this time. Look! It's in my bag now.","Desta vez, não. Olha! Está na minha mochila agora."],
  ["me","Jake… that's my charger!","Jake… esse é o meu carregador!"]];
 I.brk=[0,4,8];I.ans=[-1,3,7,10];
 I.convQs=[
  ["What is the conversation about?",["Getting ready for a short break.","Choosing a hotel for a long holiday.","Inviting more friends to the beach."],"gist","You and Jake plan your weekend in Paraty."],
  ["Why isn't the rain a problem for the trip?",["We aren't travelling today.","We have a big umbrella.","Our hotel is near the beach."],"inference","The rain is coming now, but the trip is in two weeks."],
  ["What is true about you and diving?",["It's a wish, not a plan.","It's my plan for the trip.","It's a sport I do every year."],"paraphrase","You want to try it, but you aren't going to do it this time. Want to is a wish. Going to is a plan."],
  ["What is Jake's mistake?",["He took the wrong charger.","He lost his new charger.","He left his bag at home."],"inference","The charger in his bag is yours."]];
 I.text={genre:"Message",title:"💬 Jake → Paraty trip group",
  body:"Hi everyone! Here is the plan for Paraty. **We're going to take** the bus on Friday at 7 a.m. Ana **is going to book** the hotel tonight. The forecast is good and **it's going to be** sunny, so bring sunscreen! On Saturday **we're going to visit** the islands by boat. There are places for four people. Do you want to come? Answer before Wednesday, please. PS: **I'm not going to make** breakfast for everyone. Sorry! 😄",
  pt:"Oi, pessoal! Aqui está o plano para Paraty. A gente vai pegar o ônibus na sexta às 7h. A Ana vai reservar o hotel hoje à noite. A previsão é boa e vai fazer sol, então levem protetor! No sábado a gente vai visitar as ilhas de barco. Tem lugar para quatro pessoas. Querem ir? Respondam antes de quarta, por favor. PS: Não vou fazer café da manhã para todo mundo. Desculpa! 😄"};
 I.textQs=[
  ["Why did Jake write this message?",["To share the trip details with friends.","To ask friends for money for the hotel.","To tell friends about his last holiday."],"gist","He tells the group the plan for the trip."],
  ["What does Jake want from his friends before Wednesday?",["An answer about the boat trip.","The address of the hotel in Paraty.","Some money for the bus tickets."],"paraphrase","He asks “Do you want to come?” and wants an answer before Wednesday."],
  ["Ana has a hotel reservation now.",["False","True","The text doesn't say"],"tfng","False. She is going to book the hotel tonight. It is only a plan."],
  ["What can we guess about breakfast?",["Everyone needs to make their own.","Jake is going to cook for Ana only.","Breakfast at the hotel is free."],"inference","Jake isn't going to make breakfast for everyone, so they need to make their own."]];
 P.l1={sit:{t:"Planejando uma viagem de fim de semana"},
  convQs:[
   ["Sobre o que é a conversa?",["Os preparativos para uma viagem curta.","A escolha de um hotel para férias longas.","Um convite para mais amigos irem à praia."],"Você e o Jake planejam o fim de semana em Paraty."],
   ["Por que a chuva não é um problema para a viagem?",["A gente não viaja hoje.","A gente tem um guarda-chuva grande.","O nosso hotel fica perto da praia."],"A chuva está chegando agora, mas a viagem é daqui a duas semanas."],
   ["O que é verdade sobre você e o mergulho?",["É um desejo, não um plano.","É o meu plano para a viagem.","É um esporte que eu faço todo ano."],"Você quer experimentar, mas não vai fazer isso desta vez. Want to é um desejo. Going to é um plano."],
   ["Qual é o erro do Jake?",["Ele pegou o carregador errado.","Ele perdeu o carregador novo dele.","Ele deixou a mochila em casa."],"O carregador que está na mochila dele é o seu."]],
  textQs:[
   ["Por que o Jake escreveu esta mensagem?",["Para passar os detalhes da viagem para os amigos.","Para pedir aos amigos dinheiro para o hotel.","Para contar aos amigos sobre as últimas férias dele."],"Ele conta para o grupo o plano da viagem."],
   ["O que o Jake quer dos amigos antes de quarta?",["Uma resposta sobre o passeio de barco.","O endereço do hotel em Paraty.","Dinheiro para as passagens de ônibus."],"Ele pergunta “Do you want to come?” e quer uma resposta antes de quarta."],
   ["A Ana já tem uma reserva no hotel.",["Falso","Verdadeiro","O texto não diz"],"Falso. Ela vai reservar o hotel hoje à noite. Por enquanto é só um plano."],
   ["O que dá para deduzir sobre o café da manhã?",["Cada um precisa fazer o seu.","O Jake vai cozinhar só para a Ana.","O café da manhã do hotel é grátis."],"O Jake não vai fazer café da manhã para todo mundo, então cada um precisa fazer o seu."]]};
 if(typeof PTX_TEXT!=="undefined"&&PTX_TEXT[id]&&PTX_TEXT[id].l1)PTX_TEXT[id].l1={genre:"Mensagem",title:"💬 Jake → grupo da viagem a Paraty",p:[I.text.pt],qs:P.l1.textQs.map(function(q){return {q:q[0],o:q[1],x:q[2]}})};
 if(EXP[id])EXP[id]=EXP[id].map(function(s){return s.replace("We're leaving on Saturday. I can't wait!","We're going to travel on Saturday. I can't wait!").replace("Are we going to the beach? — It depends","Beach on Sunday? — It depends").replace("to decide what to do at the moment, without a fixed plan","to decide at the moment, with no plan")});
 CAN[id]="talk about plans for a trip";if(typeof CANPT!=="undefined")CANPT["I can talk about plans for a trip."]="Eu consigo falar dos planos para uma viagem.";if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo falar dos planos para uma viagem.";
 m.build=["I am going to visit my parents.","Are you going to book the hotel?","We are going to take the bus.","She isn't going to tell him."];
 GR[id].qc=[["My brother ___ study in Canada next year.",["is going to","going to","goes to"],"Don't forget be: is going to + verb."],["Look at that little boy! He ___ fall!",["'s going to","going to","'s going"],"You can see it coming. Use is going to."]].concat(GR[id].qc.slice(2));
 GRSET(id,GO,{use:"Use be going to for a plan you made before you speak, or for a prediction when you can see the evidence. Want to is different: it is only a wish.",
  pt:"Going to = vou + verbo: um plano que você já tinha, ou uma previsão com evidência (olha as nuvens!). Não esqueça o verbo be: I'm going to. Want to é só um desejo: quero comprar um carro, mas ainda não é um plano."});
 GR[id].pts[0].form=GR[id].pts[0].form.filter(function(f){return f[0]!=="want to"}).concat([["want to","I want to buy a car. (a wish) · I'm going to buy a car. (a plan)"]]);
 Object.assign(G[GO],{
  story:'“I'+y("'m going to book")+' the hotel tonight,” Ana '+r("says")+'. Jake '+r("looks")+' at the sky: “It'+y("'s going to rain")+'!” Ana '+r("wants")+' to try diving, but she '+y("isn't going to do")+' it on this trip.',
  qs:[["I ___ book the hotel tonight. I found a nice one.",["'m going to","going to","'m going"]],["Look at those clouds! It ___.",["'s going to rain","going to rain","'s going to rains"]],["What is Ana's plan in the story?",["To book the hotel.","To try diving.","To look at the sky."]]]});

 /* ---------- Lesson 2: will (slides with this lesson's story) ---------- */
 Object.assign(G[WI],{
  story:'Ana '+r("has")+' only four chairs for twelve people. Davi '+r("decides")+' right away: “Don\'t worry. I'+y("'ll bring")+' some from Mum\'s house.” Then he '+r("promises")+' to be careful with the plates: “I '+y("won't break")+' them!”',
  tl:{aria:"Timeline: during the conversation Davi decides to bring some chairs; he promises to be careful on Sunday",real:[],ghost:[{x:520,t:"Sun"}],
   boxes:[{x1:20,x2:315,to:300,l:["Don't worry.","I"+ty("'ll bring")+" some."]},{x1:340,x2:632,to:520,l:["I "+ty("won't break"),"the plates!"]}],arrow:[300,505],now:300},
  vrows:[{t:"Ana",k:"real",tx:'“I only '+r("have")+' four chairs.”'}],vnow:'Davi '+r("decides")+': “I'+y("'ll bring")+' some.”',
  pt:"I'll bring = Eu levo · I won't forget = Não vou esquecer",
  tip:'Use '+y("will")+' + verb with no to, and say '+y("won't")+' for the negative: I'+y("'ll bring")+' the chairs, and I '+y("won't")+' forget.',
  qs:[["“It's dark in here.” — “OK, I ___ the light.”",["'ll turn on","turn on","'ll to turn on"]],["I promise I ___ forget the drinks.",["won't","don't","won't to"]],["Davi: “I'll bring some chairs.” When did he decide?",["While he was talking.","The week before.","On the day of the lunch."]]]});
 G[WI].uses[2].e="I think Grandma[’ll love] the food.";
 pt(WI,{tip:'Use '+y("will")+' + verbo sem to, e '+y("won't")+' na negativa: I'+y("'ll bring")+' the chairs, and I '+y("won't")+' forget.'});
 P.l2={sit:{t:"Um almoço de família no seu apartamento"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: o grupo da família",
  warm:[[null,null,"Não esqueça o be: is going to + verbo."],[null,null,"Dá para ver que vai acontecer. Use is going to."],[null,null,"Na negativa, o not vem depois do be: we aren't going to fly."],[null,null,"Na pergunta, o be vem antes da pessoa: are you going to…?"]],
  convQs:[
   ["O que você e o Davi estão fazendo?",["Dividindo as tarefas de uma refeição.","Escolhendo um restaurante para domingo.","Aprendendo a fazer um prato novo."],"Vocês decidem quem leva as cadeiras, quem cozinha e quem lava os pratos."],
   ["Qual é o problema do seu apartamento?",["Ele não tem muitos lugares para sentar.","Ele fica longe da casa da mãe.","Ele não tem uma cozinha grande."],"São doze pessoas para o almoço, mas só quatro cadeiras."],
   ["Por que você não aceita quando o Davi se oferece para cozinhar?",["O último peixe dele ficou preto.","O último peixe dele estava frio.","O último peixe dele estava velho."],"Ele queimou o peixe da última vez, então o peixe ficou preto."],
   ["Por que o Davi fica preocupado no final?",["Ninguém convidou a vovó.","A vovó não pode ir no domingo.","A vovó não gosta da ideia dele."],"O Davi não convidou a vovó, e você também não. E o almoço foi ideia dela!"]],
  prac:[
   [null,null,"Você decide ajudar agora. Use I'll + verbo, sem to."],
   [null,null,"É uma promessa sobre o futuro. Use won't + verbo."],
   [null,null,"Você decide na hora, então diga I'll have. Em português dizemos “eu quero um chá”."],
   [null,null,"“Vai ter muita gente” é there will be. Não use have aqui."],
   ["Qual frase é uma promessa?",null,"Use I won't para prometer que você não vai fazer alguma coisa."],
   [null,null,"Depois de will, o verbo fica sem -s e sem to."],
   [null,null,"Dá para ver que vai acontecer. Use is going to."]]};

 /* o exemplo de there will be fica no assunto do módulo */
 GR[id].pts[GRIX(id,WI)].form=GR[id].pts[GRIX(id,WI)].form.map(function(f){return f[0]==="there will be"?[f[0],"There will be twelve people at lunch. · Will there be music? — No, there won't. (✗ Will have twelve people.)"]:f});

 /* ---------- Lesson 3: plan, decision or arrangement ---------- */
 /* Bia é a filha da Ana (A1): a irmã é Gabi */
 [LSN1,LSN2,LSN3].forEach(function(L){if(L[id])L[id].q=L[id].q.map(function(x){return x.replace(/^Bia says: “We need/,"Gabi says: “We need").replace(/^Bia's car/,"Gabi's car")})});
 Object.assign(I.l3,{
  name:"Gabi",sit:{t:"A phone call: Mum's birthday",en:"Your sister Gabi calls you. Mum's birthday is on Sunday, and you need to organise it.",pt:"Sua irmã Gabi liga para você. O aniversário da mãe de vocês é no domingo, e vocês precisam organizar tudo."},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["“These bags are very heavy!” “Wait, I ___ you.”",["'ll help","help","'ll to help"],"recall","It is an offer made now. Use I'll + verb."],
   ["I promise I ___ late tomorrow.",["won't be","won't to be","don't be"],"recall","For a promise with not, use won't + verb."],
   ["I think it ___ cold on Saturday night.",["will be","will","will is"],"recall","After will, use be: it will be cold."],
   ["My cousins ___ to move house in June.",["are going","going","is going"],"recall","It is a plan. Use are going to + verb."]],
  conv:[
   ["them","Mum's birthday is on Sunday! What **are we going to do**?","O aniversário da mãe é no domingo! O que a gente vai fazer?"],
   ["me","**I'm working** on Saturday. How about lunch on Sunday?","Eu trabalho no sábado. Que tal um almoço no domingo?"],
   ["them","Good idea! **I'm going to make** her favourite chocolate cake.","Boa ideia! Eu vou fazer o bolo de chocolate preferido dela."],
   ["me","Perfect! **I'll call** that Italian place now and book a table.","Perfeito! Vou ligar agora para aquele italiano e reservar uma mesa."],
   ["them","Oh, and Dad **is arriving** from Recife on Saturday night. It's a surprise for Mum!","Ah, e o pai chega de Recife no sábado à noite. É surpresa para a mãe!"],
   ["me","Really? I didn't know! **I'll pick** him **up** at the airport.","Sério? Eu não sabia! Eu busco ele no aeroporto."],
   ["them","Are you sure? His flight lands at eleven p.m.","Tem certeza? O voo dele pousa às onze da noite."],
   ["me","No problem. **I'm meeting** Lia in town at eight, so **I'll go** after that.","Sem problema. Vou encontrar a Lia no centro às oito, então eu vou depois."],
   ["them","Thanks! **I'll send** you his flight number. And please don't tell Mum!","Valeu! Eu te mando o número do voo. E, por favor, não conta para a mãe!"],
   ["me","**I won't say** a word. Oh no… She's calling me right now!","Não vou dizer uma palavra. Ah, não… Ela está me ligando agora!"],
   ["them","Don't answer! You're terrible at keeping secrets!","Não atende! Você é péssima para guardar segredo!"]],
  brk:[0,4,8],ans:[-1,3,7,9],
  convQs:[
   ["What are you and Gabi organising?",["A special day for Mum.","A surprise party for Dad.","A family trip to Recife."],"gist","You plan Mum's birthday, with a lunch, a cake and a surprise."],
   ["What did Gabi decide before the call?",["To bake something for Mum.","To book the Italian restaurant.","To work on Saturday."],"inference","She says “I'm going to make her favourite chocolate cake”. It was her plan before the call."],
   ["When are you going to see Lia on Saturday?",["Before Dad lands.","After Dad lands.","When I'm at work."],"inference","You are meeting Lia at eight, and the flight lands at eleven."],
   ["Gabi thinks you can keep a secret.",["False","True","The text doesn't say"],"tfng","False. She says you are terrible at keeping secrets."]],
  nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{"Plan, decision or arrangement?":["I'm going to make her favourite chocolate cake. (a plan)","I'll call that Italian place now. (a decision now)","I'm meeting Lia in town at eight. (an arrangement)"]},
  prodStep:"Your turn: Answer a friend's message",prodTitle:["Answer a friend's message","Responda à mensagem de um amigo"],prodIntro:["Your friend asks, “Are you free this weekend?” Write 3 sentences.","O seu amigo pergunta: “Você está livre neste fim de semana?” Escreva 3 frases."],prodDone:["Real task: tell a friend about your weekend","Tarefa real: contar a um amigo como vai ser o seu fim de semana"],prodUnit:["sentences","frases"],
  prod:[
   ["A plan you have, with going to","Um plano que você tem, com going to","I'm going to visit my grandma on Sunday."],
   ["Something in your diary, with a day and a time","Um compromisso marcado, com dia e hora","I'm meeting my sister on Friday at six."],
   ["An offer or a promise, with will","Uma oferta ou promessa, com will","I'll call you on Saturday, I promise!"]],
  need:[
   ["(\\b(am|is|are)|'m|'s|'re|n't)\\s+(not\\s+)?going to\\b","Use be going to: I'm going to visit my grandma on Sunday.","Use be going to: I'm going to visit my grandma on Sunday."],
   ["(\\b(am|is|are)|'m|'s|'re|n't)\\s+(not\\s+)?(?!going to (visit|see|meet|have|be|study|work|play|watch|go|travel|buy|make|do|cook|clean|stay|take|help|call)\\b)\\w+ing\\b","Use the present continuous: I'm meeting my sister on Friday at six.","Use o present continuous: I'm meeting my sister on Friday at six."],
   ["\\b(will|won't)\\b|'ll\\b","Use will: I'll call you on Saturday, I promise!","Use will: I'll call you on Saturday, I promise!"]],
  checks:[
   ["(\\b(will|won't)|'ll) to\\b","Use no to after will: I'll call you.","Depois de will não vai to: I'll call you."],
   ["(\\b(will|won't)|'ll) \\w+ing\\b","Use the simple form after will: I'll call you.","Depois de will, o verbo fica na forma simples: I'll call you."],
   ["\\b(i|we|they|you|he|she) going to\\b","Add be: I'm going to, we're going to.","Falta o be: I'm going to, we're going to."],
   ["\\b(i|we|they|he|she) (meeting|working|having|seeing|playing|travelling|leaving|visiting)\\b","Add be: I'm meeting my sister.","Falta o be: I'm meeting my sister."],
   ["\\bin (the )?\\d{1,2}(:\\d+)?( ?(am|pm|a\\.m|p\\.m|o'clock))?\\b(?! (days|weeks|hours|minutes|months))","Use at for the time: at six.","Para o horário, use at: at six."]],
  prac:[
   ["We ___ dinner with Tom tonight. We booked a table.",["'re having","having","'re have"],"grammar","It is arranged with another person. Use are + -ing."],
   ["“Someone's at the door.” “OK, I ___ it.”",["'ll open","'m going to open","open"],"grammar","You decide now, so use will."],
   ["“Why do you have all that paint?” “I ___ my bedroom.”",["'m going to paint","'ll paint","paint"],"grammar","You bought the paint, so the plan existed before. Use going to."],
   ["I can't go out on Friday at six. I ___ the dentist then.",["'m seeing","'ll seeing","seeing"],"grammar","It has a day and a time. Use am + -ing."],
   ["Which sentence is a decision made now?",["OK, I'll take the blue one.","I'm buying a new bed on Friday.","I'm going to sell my old bed."],"grammar","I'll shows that you are deciding while you speak."],
   ["I'm having lunch with my new boss ___ Monday.",["on","in","at"],"grammar","Use on with days: on Monday, on Friday."],
   ["The train ___ at 9:15 tomorrow.",["leaves","going to leave","will leaving"],"grammar","For the timetable of a train, use the present simple."]],
  cans:[["I can talk about my plans: I'm going to make a cake.","Eu sei falar dos meus planos: I'm going to make a cake."],["I can talk about arrangements: I'm meeting Lia on Friday at six.","Eu sei falar de compromissos marcados: I'm meeting Lia on Friday at six."],["I can decide something while I speak: I'll call them now.","Eu sei decidir alguma coisa enquanto falo: I'll call them now."]]});
 P.l3={sit:{t:"Uma ligação: o aniversário da mãe"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Plano, decisão ou compromisso marcado?",prodStep:"Sua vez: responda à mensagem de um amigo",
  warm:[[null,null,"É uma oferta feita na hora. Use I'll + verbo."],[null,null,"Para prometer com “não”, use won't + verbo."],[null,null,"Depois de will, use be: it will be cold."],[null,null,"É um plano. Use are going to + verbo."]],
  convQs:[
   ["O que você e a Gabi estão organizando?",["Um dia especial para a mãe.","Uma festa surpresa para o pai.","Uma viagem da família para Recife."],"Vocês planejam o aniversário da mãe, com almoço, bolo e uma surpresa."],
   ["O que a Gabi decidiu antes da ligação?",["Fazer um doce para a mãe.","Reservar o restaurante italiano.","Trabalhar no sábado."],"Ela diz “I'm going to make her favourite chocolate cake”. Esse plano já existia antes da ligação."],
   ["Quando você vai ver a Lia no sábado?",["Antes de o pai pousar.","Depois que o pai pousar.","Quando eu estiver no trabalho."],"O encontro com a Lia é às oito, e o voo pousa às onze."],
   ["A Gabi acha que você sabe guardar segredo.",["Falso","Verdadeiro","O texto não diz"],"Falso. Ela diz que você é péssima para guardar segredo."]],
  prac:[
   [null,null,"É um compromisso marcado com outra pessoa. Use are + -ing."],
   [null,null,"Você decide na hora, então use will."],
   [null,null,"Você já comprou a tinta, então o plano existia antes. Use going to."],
   [null,null,"Tem dia e hora marcados. Use am + -ing."],
   ["Qual frase é uma decisão tomada agora?",null,"I'll mostra que você está decidindo enquanto fala."],
   [null,null,"Com dias, use on: on Monday, on Friday."],
   [null,null,"Para o horário fixo de um trem, use o present simple."]]};
 GR[id].pts[GRIX(id,PL)].form=GR[id].pts[GRIX(id,PL)].form.concat([["timetable","Buses, trains and flights use the present simple: The train leaves at 7. · Her flight lands at eleven."]]);
 Object.assign(G[PL],{
  story:'Gabi '+r("has")+' a plan for Mum\'s birthday: “I'+y("'m going to make")+' a cake.” Her father '+y("is arriving")+' on Saturday night. Ana '+r("decides")+' during the call: “I'+y("'ll pick")+' him up!”',
  vis:'<div role="img" aria-label="Three futures: plan with going to, arrangement with present continuous, decision now with will" class="gsvis" style="grid-template-columns:auto auto"><span style="color:var(--muted)">🗒️ plan</span><b class="gsy">I\'m going to make a cake</b><span style="color:var(--muted)">📅 fixed date</span><b class="gsy">Dad is arriving</b><span style="color:var(--muted)">⚡ decided now</span><b class="gsy">I\'ll pick him up</b></div>',
  tip:'Use '+y("going to")+' for a plan, '+y("-ing")+' for a fixed time and '+y("will")+' for a decision now: Dad '+y("is arriving")+' at eleven, and I'+y("'ll pick")+' him up.',
  qs:[["We ___ for Paraty on Friday at 7 a.m. It's all booked.",["'re leaving","'ll leaving","leaving"]],["“There's no milk.” — “Really? I ___ some now.”",["'ll buy","buy","'m going to buy"]],["Who decides during the call in the story?",["Ana.","Gabi.","Dad."]]]});
 G[PL].uses[0].e="I[’m going to take] my camera on the trip.";G[PL].uses[1].e="We[’re meeting] on Friday at half past six.";
 pt(PL,{tip:'Use '+y("going to")+' para um plano, '+y("-ing")+' para algo marcado e '+y("will")+' para decidir agora: Dad '+y("is arriving")+' at eleven, and I'+y("'ll pick")+' him up.'});

 /* ---------- Lesson 4: make or do ---------- */
 Object.assign(I.l4,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
  warm:[
   ["I ___ my aunt at the station at ten tomorrow. She has her ticket.",["'m meeting","'ll meeting","meeting"],"recall","It is arranged with a time. Use the present continuous."],
   ["“There's no bread.” “OK, I ___ some now.”",["'ll buy","'m going to buy","buy"],"recall","You decide now, so use will."],
   ["“Why are you learning Italian?” “I ___ in Rome next year.”",["'m going to live","'ll live","live"],"recall","It is a plan you made before. Use going to."]],
  conv:[
   ["them","So, the cabin is booked! Now we need to **make a plan**.","Então, o chalé está reservado! Agora precisamos fazer um plano."],
   ["me","Great. Who's going to **do the shopping**?","Ótimo. Quem vai fazer as compras?"],
   ["them","I'll **do** it on Friday after work. Can you **make a list**?","Eu faço na sexta depois do trabalho. Você pode fazer uma lista?"],
   ["me","Sure. And I'll **make pizza** on Saturday night.","Claro. E eu faço pizza no sábado à noite."],
   ["them","Yum! What about Sunday? There's a waterfall near the cabin.","Hum! E o domingo? Tem uma cachoeira perto do chalé."],
   ["me","Let's walk there in the morning. It won't be very hot.","Vamos andando até lá de manhã. Não vai estar muito quente."],
   ["them","Good idea. Oh, and Lia is bringing her dog. Is that OK?","Boa ideia. Ah, e a Lia vai levar o cachorro dela. Tudo bem?"],
   ["me","Of course! I hope it doesn't **make** a lot of **noise** at night!","Claro! Espero que ele não faça muito barulho à noite!"],
   ["them","Now, can you write to the group? I always **make mistakes**.","Agora, você pode escrever para o grupo? Eu sempre cometo erros."],
   ["me","OK. I'll write the message, and you'll **do the dishes** all weekend.","Tá bom. Eu escrevo a mensagem, e você lava a louça o fim de semana inteiro."],
   ["them","All weekend? Hmm… Give me the phone. I'll **do my best**!","O fim de semana inteiro? Hmm… Me dá o celular. Eu vou fazer o meu melhor!"]],
  brk:[0,4,8],ans:[-1,3,5,9],
  convQs:[
   ["What are you and Jake doing in this conversation?",["Deciding who does what.","Choosing a cabin for the weekend.","Planning a walk with Lia's dog."],"gist","You share the jobs for the weekend."],
   ["What is Jake's job on Friday?",["To buy the food.","To write a list.","To cook pizza."],"paraphrase","Jake says he'll do the shopping on Friday after work."],
   ["Why do you choose the morning for the walk?",["The weather is cool then.","The dog is quiet then.","The place is empty then."],"inference","You say it won't be very hot in the morning."],
   ["Why does Jake decide to write the message?",["The dishes are a lot of work.","He loves writing messages.","Your phone isn't working."],"inference","He prefers one message to a whole weekend of dishes."]],
  nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{"Make or do?":["Who's going to do the shopping?","Can you make a list?","I always make mistakes.","You'll do the dishes all weekend."]},
  checks:I.l4.checks.map(function(c){return /mak\(e/.test(c[0])?["\\bmak(e|es|ing) (the |my |some )?(homework|shopping(?! list)|exercise|housework|dishes)\\b",c[1],c[2]]:c}),
  prac:[
   ["Can you ___ the dishes, please?",["do","make","have"],"grammar","It is a job at home: do the dishes."],
   ["I always ___ a mistake with this word.",["make","do","have"],"grammar","Learn it as one piece: make a mistake."],
   ["My kids ___ some new friends at the beach last summer.",["made","did","took"],"grammar","Learn it as one piece: make friends."],
   ["She ___ yoga every morning.",["does","makes","plays"],"grammar","For exercise such as yoga, use do."],
   ["I need to ___ a phone call before lunch.",["make","do","say"],"grammar","Learn it as one piece: make a phone call."],
   ["Which sentence is right?",["I did my homework at school.","I made my homework at school.","I worked my homework at school."],"grammar","Homework is a task: do my homework."],
   ["I ___ lunch with my boss on Friday at one. It's in my diary.",["'m having","having","'ll having"],"grammar","It is arranged with a day and a time. Use am + -ing."]],
  cans:[["I can share the jobs with friends: Who's going to do the shopping?","Eu sei dividir as tarefas com amigos: Who's going to do the shopping?"],["I can use make with the right words: make a list, make a mistake.","Eu sei usar make com as palavras certas: make a list, make a mistake."],["I can use do with the right words: do the dishes, do my best.","Eu sei usar do com as palavras certas: do the dishes, do my best."]]});
 P.l4={sit:{t:"Planejando um fim de semana fora com amigos"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Make ou do?",prodStep:"Sua vez: uma mensagem para o grupo",
  warm:[[null,null,"Está combinado, com hora marcada. Use o present continuous."],[null,null,"Você decide na hora, então use will."],[null,null,"É um plano que você já tinha. Use going to."]],
  convQs:[
   ["O que você e o Jake estão fazendo nesta conversa?",["Decidindo quem faz o quê.","Escolhendo um chalé para o fim de semana.","Planejando um passeio com o cachorro da Lia."],"Vocês dividem as tarefas do fim de semana."],
   ["Qual é a tarefa do Jake na sexta?",["Comprar a comida.","Escrever uma lista.","Fazer pizza."],"O Jake diz que vai fazer as compras na sexta, depois do trabalho."],
   ["Por que vocês escolhem a manhã para a caminhada?",["O tempo está fresco nessa hora.","O cachorro está quieto nessa hora.","O lugar está vazio nessa hora."],"Você diz que de manhã não vai estar muito quente."],
   ["Por que o Jake decide escrever a mensagem?",["Lavar a louça dá muito trabalho.","Ele adora escrever mensagens.","O seu celular não está funcionando."],"Ele prefere escrever uma mensagem a lavar louça o fim de semana inteiro."]],
  prac:[
   [null,null,"É uma tarefa de casa. Lavar a louça é do the dishes."],
   [null,null,"Aprenda como um bloco. Cometer um erro é make a mistake."],
   [null,null,"Aprenda como um bloco. Fazer amigos é make friends."],
   [null,null,"Para exercícios como yoga, use do."],
   [null,null,"Aprenda como um bloco. Fazer uma ligação é make a phone call."],
   ["Qual frase está certa?",null,"Dever de casa é uma tarefa. Por isso, do my homework."],
   [null,null,"Está combinado, com dia e hora. Use am + -ing."]]};
 Object.assign(G[MD],{
  story:'“Who\'s going to '+y("do")+' the shopping?” Ana '+r("asks")+'. “I'+"'ll "+y("do")+' it,” Jake '+r("says")+'. “Can you '+y("make")+' a list?” Ana '+r("agrees")+', and she '+r("offers")+' to '+y("make")+' pizza on Saturday.',
  vis:G[MD].vis.replace("a list · dinner · a cake","a list · pizza · a plan").replace("homework · the shopping · the dishes","the shopping · the dishes · homework"),
  qs:[["Sorry, I ___ a mistake with your name.",["made","did","had"]],["Can you ___ the dishes after lunch?",["do","make","have"]],["What are Ana's jobs in the story?",["The list and the pizza.","The list and the shopping.","The pizza and the dishes."]]]});

 /* two old zapper sentences whose "wrong" version is possible English */
 ["Look! It will rain.|","Tomorrow I travel to Paraty.|"].forEach(function(k){var f=function(a){if(!a)return;for(var i=a.length-1;i>=0;i--)if(typeof a[i]==="string"&&a[i].indexOf(k)===0)a.splice(i,1)};f(ZAPX[id]);if(LSN1[id])f(LSN1[id].z);Object.keys(LSNX).forEach(function(n){if(LSNX[n][id])f(LSNX[n][id].z)})});
 if(typeof PTX_WHO!=="undefined"&&!PTX_WHO.Brother)PTX_WHO.Brother="irmão";
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
 LESSON_GAME[id][1]="race";
})();
