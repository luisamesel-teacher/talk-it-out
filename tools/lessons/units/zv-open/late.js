/* Lições de abertura refeitas (08/12, Luisa: situações que acontecem de verdade). a1-1 L1 geral, a1-1 L1 viagem, a2-1 L1 trabalho. As outras aberturas estão em zv-travel-a2a, zv-travel-b1, zv-travel-b2 e zv-work-first. */
(function(){var Y=function(s){return s.replace(/\[([^\]]+)\]/g,'<b class="gsy">$1</b>')},R=function(s){return Y(s).replace(/\{([^}]+)\}/g,'<b class="gsr">$1</b>')},TS=function(s){return s.replace(/\[([^\]]+)\]/g,'<tspan class="gsy">$1</tspan>').replace(/\{([^}]+)\}/g,'<tspan class="gsr">$1</tspan>')},
 LEGB='<div class="gsleg"><span><i class="gsdot" style="background:var(--gsy)"></i>Yellow = the verb be: am, is, are</span></div>',LEGP='<div class="gsleg"><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = o verbo be: am, is, are</span></div>';

/* ---------- a1-1 L1 · geral: o primeiro dia na escola, uma hora antes ---------- */
var O=(window.goalvOrig?goalvOrig():{})["a1-1"],I=O?O.in2:INPUT2["a1-1"],SI=O?O.sit:mod("a1-1").sit;/* com um objetivo ligado, INPUT2 é a cópia do objetivo: o texto geral fica em goalvOrig */
Object.assign(SI,{t:"First day at a language school",who:"Receptionist",en:"It is your first day at Sunny English School, and you are a bit nervous. Kate is the receptionist.",pt:"É o seu primeiro dia na Sunny English School, e você está um pouco nervoso(a). A Kate é a recepcionista.",pic:"🏫☕👋"});
Object.assign(I,{who:"Receptionist",name:"Kate",
 conv:[
 ["them","Hi there! Welcome to Sunny English School. **I'm** Kate. **What's** your name?","Oi! Boas-vindas à Sunny English School. Eu sou a Kate. Qual é o seu nome?"],
 ["me","Hi, Kate. **I'm** Ana Souza. **It's** my first day, and **I'm** nervous!","Oi, Kate. Eu sou a Ana Souza. É o meu primeiro dia, e estou nervosa!"],
 ["them","Nice to meet you, Ana! What time **is** your class?","Prazer, Ana! Que horas é a sua aula?"],
 ["me","Nice to meet you too. **It's** at eight o'clock.","O prazer é meu. É às oito horas."],
 ["them","Oh, your class **isn't** at eight. **It's** at nine!","Ah, a sua aula não é às oito. É às nove!"],
 ["me","At nine? Oh no! **I'm** an hour early!","Às nove? Ah, não! Estou uma hora adiantada!"],
 ["them","That's OK! The coffee **is** hot, and **it's** free.","Tudo bem! O café está quente, e é de graça."],
 ["me","Thank you! Sorry, my English **isn't** very good.","Obrigada! Desculpa, meu inglês não é muito bom."],
 ["them","Don't worry, your English **is** fine! Where **are you** from?","Não se preocupe, seu inglês está ótimo! De onde você é?"],
 ["me","**I'm** from Brazil, from Recife.","Sou do Brasil, de Recife."],
 ["them","Welcome, Ana! Look, this **is** your classroom. **It's** room 12.","Seja bem-vinda, Ana! Olha, esta é a sua sala. É a sala 12."],
 ["me","**It's** very nice! And who **is** my teacher?","É muito bonita! E quem é o meu professor?"],
 ["them","Your teacher **is** Mr Lee. **He's** from Canada, and **he's** very kind.","Seu professor é o Mr Lee. Ele é do Canadá e é muito gentil."],
 ["me","Great! **I'm not** nervous now. Thank you, Kate!","Que bom! Agora não estou nervosa. Obrigada, Kate!"]],
 brk:[0,4,8,10],ans:[-1,3,5,12],
 convQs:[
 ["What is the conversation about?",["A student's first day.","A teacher's first day.","A phone call to a school."],"gist","A Ana chega à escola pela primeira vez e conhece a Kate, a recepcionista."],
 ["Who is Ana?",["A new student.","A new teacher.","The receptionist."],"inference","É o primeiro dia dela, e ela tem aula hoje: a Ana é aluna nova. A recepcionista é a Kate."],
 ["What is Ana's problem?",["The time is wrong.","The coffee is cold.","The school is closed."],"inference","Para a Ana, a aula é às oito. Mas a aula é às nove: ela está uma hora adiantada."],
 ["Kate is Ana's teacher.",["False","True","The text doesn't say"],"tfng","Falso: a Kate é a recepcionista. O professor é o Mr Lee."]],
 text:Object.assign({},I.text,{body:"Hi! **I'm** Ana. **I'm** 34 and **I'm** from Recife, in Brazil. **I'm** a nurse. My husband's name **is** Leo. **He's** a cook. Our daughter **is** 6 and her name **is** Bia. My English **isn't** great, but **I'm** here to learn! My favourite word in English **is** “hello”. 😊"})});
Object.assign(PTX_LS["a1-1"].l1,{sit:{t:"Primeiro dia numa escola de idiomas"},convQs:[
 ["Sobre o que é a conversa?",["O primeiro dia de uma aluna.","O primeiro dia de um professor.","Uma ligação para uma escola."],"A Ana chega à escola pela primeira vez e conhece a Kate, a recepcionista."],
 ["Quem é a Ana?",["Uma aluna nova.","Uma professora nova.","A recepcionista."],"É o primeiro dia dela, e ela tem aula hoje: a Ana é aluna nova. A recepcionista é a Kate."],
 ["Qual é o problema da Ana?",["O horário está errado.","O café está frio.","A escola está fechada."],"Para a Ana, a aula é às oito. Mas a aula é às nove: ela está uma hora adiantada."],
 ["A Kate é a professora da Ana.",["Falso","Verdadeiro","O texto não diz"],"Falso: a Kate é a recepcionista. O professor é o Mr Lee."]]});
Object.assign(GSL["a1-1"]["Verb to be"],{story:R("It['s] Ana's first day at Sunny English School. She {arrives} at eight, but her class [is] at nine! Kate, the receptionist, [is] very kind. Ana [isn't] nervous now."),
 ex:[Y("My class [isn't] at eight. It['s] at nine."),Y("Your teacher [is] Mr Lee. He['s] from Canada.")]});

/* as duas expressões da Lição 1 saem da conversa; How do you spell that? é da Lição 3 */
(O?O.exp:EXP["a1-1"]).splice(1,0,"c|It's my first day.|You say this when you are new at a school or a job.|É o meu primeiro dia.|Hi, I'm Ana. It's my first day.");

/* ---------- a1-1 L1 · viagem: Souza com Z ---------- */
var E0=GOALV.travel["a1-1"].exp||[],EK=function(s){return E0.filter(function(x){return x.split("|")[1]===s})};
V("travel","a1-1",1,{who:"Receptionist",name:"Emma",
 sit:{t:"Checking in at a hostel",who:"Receptionist",en:"You are at River House Hostel, in London. It is your first day in the city. Emma is the receptionist.",pt:"Você está no River House Hostel, em Londres. É o seu primeiro dia na cidade. A Emma é a recepcionista.",pic:"🎒🛏️📋"},
 conv:[
 ["them","Hi there! Welcome to River House Hostel. **I'm** Emma. **What's** your name?","Oi! Boas-vindas ao River House Hostel. Eu sou a Emma. Qual é o seu nome?"],
 ["me","Hi, Emma. **I'm** Ana Souza. **I'm** here for three nights.","Oi, Emma. Eu sou a Ana Souza. Vou ficar três noites."],
 ["them","Nice to meet you, Ana. Oh, sorry! Your name **isn't** on my list.","Prazer, Ana. Ah, desculpa! O seu nome não está na minha lista."],
 ["me","Oh no! But my booking **is** for today. Look, **it's** on my phone.","Ah, não! Mas a minha reserva é para hoje. Olha, está no meu celular."],
 ["them","Don't worry, Ana. How do you spell Souza?","Não se preocupe, Ana. Como se soletra Souza?"],
 ["me","S-O-U-Z-A. **It's** with Z, not with S.","S-O-U-Z-A. É com Z, não com S."],
 ["them","Ah, here **you are**! On my list, **it's** Sousa with S. Sorry!","Ah, aqui está você! Na minha lista, está Sousa com S. Desculpa!"],
 ["me","That's OK! In Brazil, the two names **are** very common.","Tudo bem! No Brasil, os dois nomes são muito comuns."],
 ["them","Oh, my flatmate **is** Brazilian! **She's** from São Paulo. Where **are you** from?","Ah, a minha colega de apartamento é brasileira! Ela é de São Paulo. De onde você é?"],
 ["me","**I'm** from Recife. Sorry, my English **isn't** very good.","Sou de Recife. Desculpa, meu inglês não é muito bom."],
 ["them","Your English **is** fine! Your room **is** number 12, and your bed **is** number 4.","Seu inglês está ótimo! Seu quarto é o número 12, e a sua cama é a número 4."],
 ["me","Room 12, bed 4. And where **is** the kitchen?","Quarto 12, cama 4. E onde fica a cozinha?"],
 ["them","**It's** here, on the left. The tea and coffee **are** free!","É aqui, à esquerda. O chá e o café são de graça!"],
 ["me","Great! Thank you, Emma!","Que ótimo! Obrigada, Emma!"]],
 brk:[0,4,8,10],ans:[-1,3,6,12],
 convQs:[
 ["What is the conversation about?",["A problem with a name.","A problem with a bed.","A problem with a phone."],"gist","A Ana faz o check-in, mas o nome dela está errado na lista do hostel."],
 ["Ana's booking is for tomorrow.",["False","True","The text doesn't say"],"tfng","Falso: a reserva é para hoje (today)."],
 ["Why is Ana's name a problem?",["One letter is wrong.","Her first name is wrong.","The list is very old."],"inference","Na lista está Sousa, com S. O nome dela é Souza, com Z. É só uma letra."],
 ["How much is the coffee at the hostel?",["£0","£4","£12"],"paraphrase","Free quer dizer de graça: você não paga nada."]],
 nuEx:["I'm here for three nights.","Your name isn't on my list.","Where are you from?"],
 gs:{story:"It['s] Ana's first day in London. Her name [isn't] on the list at River House Hostel! On the list, it['s] Sousa with S. But Ana [is] Souza with Z. Now everything [is] OK.",
  rep:[["Kate. She","Emma. She"],["in the same class.","at the hostel."]],leg:LEGB,ptx:{leg:LEGP},
  ex:["My booking [is] for today.","Your name [isn't] on my list."],bad:["I have 34 years.","I [am] 34 (years old)."],
  qs:[["Ana ___ in London for three nights.",["is","are","am"]],["Ana and Emma ___ at the hostel.",["are","is","am"]],["Ana's name is…",["Souza, with Z.","Sousa, with S.","Suza, with U."]]]},
 text:{genre:"Message to her husband",title:"📱 I'm in London!",body:"Hi, Leo! **I'm** in London! The hostel **is** small, but **it's** very nice. Emma, the receptionist, **is** very kind. My room **is** number 12, and my bed **is** next to the window. The other people in the room **are** from Canada, Italy and Japan. **I'm** tired and hungry, but **I'm** very happy! My English **isn't** perfect, but **it's** OK. How **are you**? And how **is** Bia? The photos of the river **are** for her. Good night! 💛",pt:"Oi, Leo! Estou em Londres! O hostel é pequeno, mas é muito bom. A Emma, a recepcionista, é muito gentil. Meu quarto é o número 12, e a minha cama fica ao lado da janela. As outras pessoas do quarto são do Canadá, da Itália e do Japão. Estou cansada e com fome, mas estou muito feliz! Meu inglês não é perfeito, mas dá certo. Como você está? E como está a Bia? As fotos do rio são para ela. Boa noite! 💛"},
 textQs:[
 ["What is the message about?",["Ana's first day in London.","Ana's new job in London.","Ana's last day in London."],"gist","A Ana conta para o marido, o Leo, como é o hostel e como ela está."],
 ["Where is Leo?",["He isn't in London.","He's at the hostel.","He's at the river."],"inference","A Ana escreve para ele e pergunta “How are you?”. O Leo não está em Londres com ela."],
 ["The hostel is expensive.",["The text doesn't say","True","False"],"tfng","A Ana diz que o hostel é pequeno e bom, mas não fala do preço."]],
 exp:EK("Nice to meet you.").concat(["c|I'm here for three nights.|At a hotel or hostel, you say how long your visit is.|Vou ficar três noites.|Hi! My name is Ana Souza. I'm here for three nights."],E0.filter(function(x){return !/^(Nice to meet you\.|Your passport, please\.)$/.test(x.split("|")[1])}),EK("Your passport, please.")),
 pt:{sit:{t:"Check-in num hostel"},who:"recepcionista",
  convQs:[["Sobre o que é a conversa?",["Um problema com um nome.","Um problema com uma cama.","Um problema com um celular."]],["A reserva da Ana é para amanhã.",["Falso","Verdadeiro","O texto não diz"]],["Por que o nome da Ana é um problema?",["Uma letra está errada.","O primeiro nome está errado.","A lista é muito antiga."]],["Quanto custa o café no hostel?",["£0","£4","£12"]]],
  textQs:[["Sobre o que é a mensagem?",["O primeiro dia da Ana em Londres.","O emprego novo da Ana em Londres.","O último dia da Ana em Londres."]],["Onde está o Leo?",["Ele não está em Londres.","Ele está no hostel.","Ele está no rio."]],["O hostel é caro.",["O texto não diz","Verdadeiro","Falso"]]]}});

/* ---------- a2-1 L1 · trabalho: o e-mail para a pessoa errada ---------- */
var W=GOALV_GS.work||(GOALV_GS.work={}),W1=W["a2-1"]||(W["a2-1"]={});W1[QL.titles("a2-1",1)[1]]={
 story:R("You [called] the customer. He was very kind, and he [wished] you good luck. Your first week [ended] well!"),
 rep:[["watched","wished"],["watcht","wisht"],["stayed","called"],["stayd","calld"],["wanted","ended"],["want-id","end-id"]],
 tip:R("Say -ed as a new syllable, /ɪd/, only after t or d: [ended] has two syllables, but [called] has one."),
 ptx:{tip:R("O -ed só vira uma sílaba nova, /ɪd/, depois de t ou d: [ended] tem duas sílabas, mas [called] tem uma.")},
 qs:[["Which verb has an extra syllable (/ɪd/)?",["started","finished","opened"]],["How many syllables are there in “wished”?",["One","Two","Three"]],["“We stopped for lunch.” stopped sounds like…",["stopt","stop-ed","stop-id"]]]};
V("work","a2-1",1,{who:"Colleague",name:"Nina",
 sit:{t:"Your first week at work",who:"Colleague",en:"It is Friday, and you are in the kitchen at your new job. Nina, a colleague, sits down next to you with her lunch.",pt:"É sexta-feira, e você está na cozinha do seu novo emprego. A Nina, uma colega, senta ao seu lado com o almoço dela.",pic:"📧🥗🙂"},
 conv:[
 ["them","Hi! Can I sit here? How **was** your first week?","Oi! Posso sentar aqui? Como foi a sua primeira semana?"],
 ["me","It **was** good, but I **made** a mistake on Tuesday.","Foi boa, mas eu cometi um erro na terça."],
 ["them","Oh dear! What **happened**?","Puxa! O que aconteceu?"],
 ["me","I **wrote** an email to David, our manager, but he **didn't get** it.","Escrevi um e-mail para o David, o nosso gerente, mas ele não recebeu."],
 ["them","Why not? Who **did** you **send** it to?","Por que não? Para quem você mandou?"],
 ["me","To David Hill, a customer! I **didn't check** the surname.","Para o David Hill, um cliente! Eu não conferi o sobrenome."],
 ["them","That happens to everybody! What **did** you **do**?","Isso acontece com todo mundo! O que você fez?"],
 ["me","I **called** Mr Hill and **apologised**. Then I **told** our manager.","Liguei para o Sr. Hill e pedi desculpas. Depois contei para o nosso gerente."],
 ["them","**Was** he angry?","Ele ficou bravo?"],
 ["me","No, he **was** very nice. He **made** the same mistake last year!","Não, ele foi muito legal. Ele cometeu o mesmo erro no ano passado!"],
 ["them","And what **did** the customer **say**?","E o que o cliente disse?"],
 ["me","He **said**, “No problem,” and **wished** me good luck in my new job.","Ele disse “Sem problema” e me desejou boa sorte no novo emprego."],
 ["them","How kind! So your week **ended** well.","Que gentil! Então a sua semana terminou bem."],
 ["me","Yes! And now I always check the name before I click “Send”.","Sim! E agora eu sempre confiro o nome antes de clicar em “Enviar”."]],
 brk:[0,4,8,12],ans:[-1,1,5,9],
 convQs:[
 ["What are you and Nina mainly talking about?",["Your first days at work.","Your plans for lunch.","A new manager."],"gist","Nina asks about your first week, and you tell her about Tuesday."],
 ["How was your first week, in general?",["Good, with one problem.","Bad from the first day.","Very quiet and easy."],"paraphrase","It was good, but you made a mistake on Tuesday."],
 ["Why did the email go to the wrong person?",["Two people have the same first name.","The manager gave you the wrong address.","The customer asked for information."],"inference","Your manager is David, and the customer is David Hill. You didn't check the surname."],
 ["Why did the manager understand your problem?",["It once happened to him.","He knows Mr Hill well.","He was new at work too."],"paraphrase","He made the same mistake last year."]],
 nuEx:["I made a mistake on Tuesday.","I didn't check the surname.","What did you do?"],
 gs:{story:"On Tuesday you {wrote} an email to your manager, but you [didn't check] the name. You {sent} it to a customer! You {called} him and {apologised}, and he {was} very kind.",
  tl:{aria:"Timeline of your Tuesday: what happened and what did not happen",real:[{x:110,t:"9:00",lab:"wrote",rest:"",sub:"an email"},{x:375,t:"9:10",lab:"sent",rest:"",sub:"to a customer"},{x:505,t:"9:30",lab:"called",rest:"",sub:"and apologised"}],ghost:[{x:240,t:"9:05"}],boxes:[{x1:112,x2:372,to:240,l:[TS("You [didn't check]"),"the name."]}],arrow:null,now:575},
  vrows:[{t:"9:00",k:"real",tx:R("You {wrote} an email.")},{t:"9:05",k:"ghost",tx:"<i>did not happen</i>",im:R("You [didn't check] the name.")},{t:"9:10",k:"real",tx:R("You {sent} it to a customer!")},{t:"9:30",k:"real",tx:R("You {called} him and {apologised}.")}],
  tip:"After [did] or [didn't], the verb goes back to the base form: You [didn't check] the name.",
  ptx:{tip:Y("Depois de [did] ou [didn't], o verbo volta para a forma base: You [didn't check] the name.")},
  ex:["I [made] a mistake on Tuesday.","I [didn't send] it to my manager."],bad:["I didn't sent the email.","I didn't [send] the email."],
  qs:[["On Tuesday you ___ an email to a customer.",["sent","sended","sending"]],["You ___ the name.",["didn't check","didn't checked","not checked"]],["What did you do about the mistake?",["You called the customer.","You wrote a second email.","You asked Nina for help."]]]},
 text:{genre:"Work blog",title:"A map with names",body:"On my first day, I **met** fifteen people, and I **forgot** all their names! So at home, I **drew** a small map of the office and **wrote** a name on every desk. On Wednesday, I **said**, “Good morning, Paul!” The man **smiled** and **said**, “It's Peter. Don't worry, it takes time!” I **was** a bit embarrassed, but after that we **had** coffee together, and he **told** me about the team. On Friday, I **knew** all the names, so I **didn't need** the map. My tip for your first week? Ask again. People are happy to help.",pt:"No meu primeiro dia, conheci quinze pessoas e esqueci o nome de todas! Então, em casa, desenhei um pequeno mapa do escritório e escrevi um nome em cada mesa. Na quarta-feira, eu disse: “Bom dia, Paul!” O homem sorriu e disse: “É Peter. Não se preocupe, leva tempo!” Fiquei com um pouco de vergonha, mas depois tomamos um café juntos, e ele me contou sobre a equipe. Na sexta-feira, eu sabia todos os nomes, então não precisei do mapa. Minha dica para a sua primeira semana? Pergunte de novo. As pessoas gostam de ajudar."},
 textQs:[
 ["What is this text about?",["How to learn people's names.","How to find your office.","How to make good coffee."],"gist","The writer made a map of the office because there were many new names."],
 ["What did Peter think about the mistake?",["It was normal.","It was rude.","It was strange."],"inference","He smiled and said, “Don't worry, it takes time!”"],
 ["Peter was also new at the company.",["The text doesn't say","True","False"],"tfng","He told the writer about the team, but we don't know when he started."]],
 exp:["c|make a mistake|to do something wrong|cometer um erro, errar|I made a mistake in the email.","c|That happens to everybody.|You say this to be kind when someone makes a mistake.|Isso acontece com todo mundo.|Don't worry! That happens to everybody.","c|I'm so sorry about that.|You say this after a mistake.|Sinto muito por isso.|The email wasn't for you. I'm so sorry about that."],
 can:["talk about my week at work and say what happened","Eu sei falar da minha semana no trabalho e contar o que aconteceu."],
 pt:{sit:{t:"Sua primeira semana no trabalho"},who:"colega",
  convQs:[["Sobre o que você e a Nina estão falando, principalmente?",["Os seus primeiros dias no trabalho.","Os seus planos para o almoço.","Um gerente novo."],"A Nina pergunta sobre a sua primeira semana, e você conta o que aconteceu na terça."],
  ["Como foi a sua primeira semana, no geral?",["Boa, com um problema.","Ruim desde o primeiro dia.","Muito tranquila e fácil."],"Foi boa, mas você cometeu um erro na terça."],
  ["Por que o e-mail foi para a pessoa errada?",["Duas pessoas têm o mesmo primeiro nome.","O gerente deu o endereço errado.","O cliente pediu informações."],"O seu gerente é o David, e o cliente é o David Hill. Você não conferiu o sobrenome."],
  ["Por que o gerente entendeu o seu problema?",["Isso já aconteceu com ele.","Ele conhece bem o Sr. Hill.","Ele também era novo no trabalho."],"Ele cometeu o mesmo erro no ano passado."]],
  textQs:[["Sobre o que é este texto?",["Como aprender o nome das pessoas.","Como achar o seu escritório.","Como fazer um bom café."],"A pessoa fez um mapa do escritório porque havia muitos nomes novos."],
  ["O que o Peter achou do engano?",["Que era normal.","Que era falta de educação.","Que era estranho."],"Ele sorriu e disse: “Não se preocupe, leva tempo!”"],
  ["O Peter também era novo na empresa.",["O texto não diz","Verdadeiro","Falso"],"Ele contou sobre a equipe, mas não sabemos quando ele começou."]]}});
})();
