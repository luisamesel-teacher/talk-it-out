// EXAMPLE OF late.js: slide decks (GSL) with Portuguese (ptx) + Portuguese of the questions (PTX_LS) + lesson games
GSL["firstjob"]={};
GSL["firstjob"]["Jobs: I'm a / an…"]={
  story:'You <b class="gsr">arrive</b> at your new job: “Hi! I<b class="gsy">\'m a</b> graphic designer.” Rosie <b class="gsr">smiles</b>. She<b class="gsy">\'s a</b> receptionist. Sara <b class="gsy">is an</b> engineer.',
  leg:LEG("Pink = the other verbs in the story","Yellow = be + a / an + job"),
  rule:"Say your job with be + a / an. Use an before a vowel sound: an engineer.",
  uses:[{n:"a + job",v:{s:[["I'm","k"],["a","v"],["designer","n"]]},u:"Before a consonant sound: a.",e:"I[’m a] graphic designer."},
    {n:"an + vowel sound",v:{two:[["a","designer",0],["an","engineer",1]]},u:"Sound of a, e, i, o, u → an.",e:"Sara [is an] engineer."},
    {n:"Ask about a job",v:{ic:"❓",cap:"What do you do?"},u:"Answer with I'm a / an…",e:"What do you do? — I[’m a] receptionist."}],
  pt:"Sou designer = I'm a designer · Ela é engenheira = She's an engineer",
  bad:["I'm designer.",'I<b class="gsy">\'m a</b> designer.'],
  tip:'In Portuguese we say “sou designer”, with no article. In English, use <b class="gsy">a</b> or <b class="gsy">an</b>: I<b class="gsy">\'m a</b> designer.',
  qs:[["Sara is ___ engineer.",["an","a","—"]],
      ["“What do you do?” — “___”",["I'm a designer.","I'm designer.","I do designer."]],
      ["What is your job in the story?",["You're a graphic designer.","You're a receptionist.","You're an engineer."]]],
  ptx:{rule:"Diga a profissão com be + a / an. Use an antes de som de vogal: an engineer.",n:["a + profissão","an + som de vogal","Perguntar a profissão"],u:["Antes de som de consoante: a.","Som de a, e, i, o, u → an.","Responda com I'm a / an…"],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = be + a / an + profissão</span></div>',
    tip:'Em português dizemos “sou designer”, sem artigo. Em inglês, use <b class="gsy">a</b> ou <b class="gsy">an</b>: I<b class="gsy">\'m a</b> designer.'}};
GSL["firstjob"]["There is / there are at the office"]={
  story:'Mr Byrne <b class="gsr">shows</b> you the office. “<b class="gsy">There are</b> twelve desks here. <b class="gsy">There\'s</b> a printer next to the window.” You <b class="gsr">ask</b>: “<b class="gsy">Is there</b> a lift?” “No, <b class="gsy">there isn\'t</b>.”',
  leg:LEG("Pink = the verbs in the story","Yellow = there is / there are: it exists"),
  rule:"There's (one) and There are (two or more) say what is in a place.",
  uses:[{n:"One thing",v:{ic:"🖨️",cap:"There**'s** a printer."},u:"One thing in a place.",e:"There[’s] a kitchen on this floor."},
    {n:"Two or more",v:{ic:"🪑 🪑 🪑",cap:"There **are** + plural"},u:"Two or more things.",e:"There [are] two meeting rooms."},
    {n:"Questions and no",v:{s:[["Is","v"],["there","k"],["a lift?","n"]],note:"⇄ is goes first"},u:"Is there…? Are there any…? No: isn’t / aren’t.",e:"[Is there] a lift? — No, there [isn’t]."}],
  pt:"Tem uma impressora = There's a printer · Tem elevador? = Is there a lift?",
  bad:["Have a lift here?",'<b class="gsy">Is there</b> a lift here?'],
  tip:'To say that something exists, use <b class="gsy">there is / there are</b>, not have: <b class="gsy">There\'s</b> a kitchen on this floor.',
  qs:[["___ two meeting rooms on the second floor.",["There are","There is","Have"]],
      ["“___ a printer?” — “Yes, there is.”",["Is there","Have","There is"]],
      ["Where is the printer?",["Next to the window.","In the kitchen.","On the second floor."]]],
  ptx:{rule:"There's (uma coisa) e There are (duas ou mais) dizem o que existe num lugar.",n:["Uma coisa","Duas ou mais","Perguntas e negativas"],u:["Uma coisa num lugar.","Duas ou mais coisas.","Is there…? Are there any…? Não: isn't / aren't."],note:[null,null,"is vem primeiro"],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = there is / there are: existe</span></div>',
    tip:'Para dizer que algo existe, use <b class="gsy">there is / there are</b>, e não have: <b class="gsy">There\'s</b> a kitchen on this floor.'}};
GSL["firstjob"]["Work times: I start at nine"]={
  story:'Sara <b class="gsr">asks</b> you: “What time <b class="gsy">do</b> you <b class="gsy">start</b>?” “I <b class="gsy">start at</b> half past eight.” You <b class="gsy">have</b> lunch <b class="gsy">at</b> one, and you <b class="gsy">finish at</b> half past five.',
  leg:LEG("Pink = the other verbs in the story","Yellow = your work times: verb + at"),
  rule:"With I, you, we and they, the verb doesn't change: I start. Use at for clock times.",
  uses:[{n:"I / you / we / they + verb",v:{s:[["We","n"],["finish","v"],["at five","k"]]},u:"The same verb for I, you, we and they.",e:"We [finish] at half past five."},
    {n:"at + time",v:{ic:"🕘",cap:"**at** nine · **at** half past eight"},u:"Clock times use at.",e:"We have lunch [at] one."},
    {n:"Questions with do",v:{s:[["What time","k"],["do","v"],["you start?","n"]]},u:"Put do before you.",e:"What time [do] you [finish]?"}],
  pt:"Eu começo às nove = I start at nine · Que horas você termina? = What time do you finish?",
  bad:["I start in nine o'clock.",'I start <b class="gsy">at</b> nine o\'clock.'],
  tip:'For clock times, use <b class="gsy">at</b>: I start <b class="gsy">at</b> nine. To ask, use do: What time <b class="gsy">do</b> you start?',
  qs:[["We have lunch ___ one o'clock.",["at","in","on"]],
      ["What time ___ you finish?",["do","are","is"]],
      ["What time do you start in the story?",["At half past eight.","At nine.","At one."]]],
  ptx:{rule:"Com I, you, we e they, o verbo não muda: I start. Use at para horários.",n:["I / you / we / they + verbo","at + horário","Perguntas com do"],u:["O mesmo verbo para I, you, we e they.","Horário usa at.","Coloque do antes de you."],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = seus horários: verbo + at</span></div>',
    tip:'Para horários, use <b class="gsy">at</b>: I start <b class="gsy">at</b> nine. Para perguntar, use do: What time <b class="gsy">do</b> you start?'}};
/* A1: the explanation also in Portuguese (same shape as GSPTX) */
["Jobs: I'm a / an…","There is / there are at the office","Work times: I start at nine"].forEach(function(t){var D=GSL.firstjob[t];if(D&&D.ptx&&D.ptx.note==null)D.ptx.note=[null,null,null]});
/* A1 · First day at work: Portuguese for the lesson questions (PTX_LS) */
if(typeof PTX_LS!=="undefined"){PTX_LS["firstjob"]={
 l1:{sit:{t:"Seu primeiro dia num emprego novo"},convQs:[["O que a Rosie faz nesta conversa?",["Ela fala das pessoas do trabalho.","Ela mostra a sua mesa nova.","Ela pergunta sobre o seu emprego antigo."],null],["O que a Sara faz?",["Ela é engenheira.","Ela é recepcionista.","Ela é gerente."],null],["O Tom pode ajudar você com o notebook.",["Verdadeiro","Falso","O texto não diz"],null],["Quem é o seu gerente?",["O Sr. Byrne.","O Tom.","A Rosie."],null]]},
 l2:{sit:{t:"O Sr. Byrne mostra o escritório"},warm:[null,null,["“O que você faz?” — “___”",null,null]],convQs:[["Sobre o que é a conversa?",["As coisas e as salas do seu emprego novo.","As pessoas da sua equipe nova.","Os horários do seu dia de trabalho."],null],["Onde fica a impressora?",["Ao lado da janela.","Na cozinha.","No segundo andar."],null],["Tem elevador no prédio.",["Falso","Verdadeiro","O texto não diz"],null],["Quantas salas de reunião tem?",["Duas.","Uma.","Doze."],null]],cans:{0:"Eu sei dizer o que tem no meu escritório: There's a kitchen.",1:"Eu sei perguntar sobre um escritório novo: Is there a printer?",2:"Eu sei responder: Yes, there is. / No, there isn't."}},
 l3:{sit:{t:"Intervalo do café: o seu dia de trabalho"},convQs:[["Sobre o que você e a Sara conversam?",["Os horários do trabalho.","As famílias de vocês.","Um projeto novo."],null],["Que horas você começa amanhã?",["Às oito e meia.","Às nove.","Às dez para as nove."],null],["A Sara vem para o trabalho de ônibus.",["Falso","Verdadeiro","O texto não diz"],null],["Por que você adora sexta-feira?",["Vocês terminam o trabalho mais cedo.","Tem uma festa.","O almoço é de graça."],null]],cans:{0:"Eu sei dizer meus horários: I start at nine.",1:"Eu sei perguntar: What time do you finish?",2:"Eu sei usar at com horários: at half past five."}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof LESSON_GAME!=="undefined"){LESSON_GAME.firstjob=["race","tennis"];LESSON_GAME.results=["duel","race"]}