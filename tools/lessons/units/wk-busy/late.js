/* A2 · A busy week: slide decks, Portuguese of the questions, lesson games */
GSL["wk-busy"]={};
GSL["wk-busy"]["Arrangements at work: I'm meeting a client at ten"]={
  story:'Nell <b class="gsr">wants</b> a meeting on Tuesday at ten, but you<b class="gsy">\'re seeing</b> a client. On Thursday at four you<b class="gsy">\'re taking</b> your dog to the vet! You <b class="gsr">choose</b> Thursday at nine, and you <b class="gsr">say</b>, “I<b class="gsy">\'ll change</b> it now.”',
  leg:LEG("Pink = the other verbs in the story","Yellow = in the calendar (-ing) or changed now (will)"),
  rule:"Is it in the calendar? Use am, is or are + -ing. Are you changing it now? Use will.",
  uses:[{n:"In the calendar",v:{t:{now:110,d:[[210,"📅 Tue 10:00","o"]]}},u:"Fixed with a person, a day or a time.",e:"I[’m seeing] a client on Tuesday at ten."},
    {n:"Ask about a day",v:{s:[["What","k"],["are","v"],["you","n"],["doing","v"],["at four?","n"]]},u:"Put am, is or are before the person.",e:"What time [are] we [meeting]?"},
    {n:"Change it now",v:{t:{now:110,d:[[110,"","o"],[200,"","i"]],a:[[110,200]],tx:[[78,36,"decide!","cu-tr"]]}},u:"You decide while you speak.",e:"You’re busy at four? I[’ll move] the meeting."}],
  pt:"Amanhã eu encontro um cliente = I'm meeting a client tomorrow",
  bad:["I meeting a client tomorrow.",'I<b class="gsy">\'m meeting</b> a client tomorrow.'],
  tip:'In Portuguese we say “Amanhã eu encontro um cliente”. For your calendar in English, use <b class="gsy">-ing</b> with am, is or are: I<b class="gsy">\'m meeting</b> a client tomorrow.',
  qs:[["I can't come at two. I ___ the new designer then.",["'m training","training","'m train"]],
      ["“I'm busy on Monday.” — “OK, I ___ it to Tuesday.”",["'ll move","'m move","'ll to move"]],
      ["Why is Thursday at four a bad time?",["The dog has an appointment.","A client is coming.","Nell is on holiday."]]],
  ptx:{rule:"Está na agenda? Use am, is ou are + -ing. Está mudando agora? Use will.",n:["Na agenda","Perguntar sobre um dia","Mudar agora"],u:["Marcado com uma pessoa, um dia ou uma hora.","Coloque am, is ou are antes da pessoa.","Você decide enquanto fala."],note:[null,null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = na agenda (-ing) ou mudado agora (will)</span></div>',
    tip:'Em português dizemos “Amanhã eu encontro um cliente”. Para a sua agenda em inglês, use <b class="gsy">-ing</b> com am, is ou are: I<b class="gsy">\'m meeting</b> a client tomorrow.'}};
GSL["wk-busy"]["Make and do at work: make a phone call, do the paperwork"]={
  story:'You and Megan <b class="gsy">make</b> a list. She <b class="gsr">offers</b> to <b class="gsy">do</b> the paperwork, and you <b class="gsy">make</b> a phone call to the school. Then you <b class="gsr">hear</b> that the talk is yours! “<b class="gsy">Do</b> your best,” Megan <b class="gsr">says</b>.',
  leg:LEG("Pink = the other verbs in the story","Yellow = make or do"),
  rule:"Use make for a result: a list, a decision. Use do for the work: a job, the paperwork.",
  uses:[{n:"make + a result",v:{ic:"📝 📞 ✅",cap:"**make** a list, a phone call, a decision"},u:"At the end, there is something new.",e:"Linda [made] a decision yesterday."},
    {n:"do + the work",v:{ic:"🗂️ 🔎 🧹",cap:"**do** the paperwork, research, the cleaning"},u:"You think of the work, not the result.",e:"Who’s going to [do] the paperwork?"},
    {n:"Learn the pair",v:{two:[["make","a mistake, progress",1],["do","your best, a good job",1]]},u:"Some pairs have no rule. Learn them as one piece.",e:"You [did] a great job yesterday!"}],
  pt:"tomar uma decisão = make a decision · fazer pesquisa = do research",
  bad:["We need to do a decision.",'We need to <b class="gsy">make</b> a decision.'],
  tip:'In Portuguese we “take” a decision and “commit” a mistake. In English, both use <b class="gsy">make</b>: <b class="gsy">make</b> a decision, <b class="gsy">make</b> a mistake.',
  qs:[["Can you ___ a list of the visitors?",["make","do","say"]],
      ["I ___ the paperwork this morning.",["did","made","had"]],
      ["What is your surprise in the story?",["You are giving the talk.","The school isn't coming.","Megan lost the list."]]],
  ptx:{rule:"Use make para um resultado: uma lista, uma decisão. Use do para o trabalho: uma tarefa, a papelada.",n:["make + um resultado","do + o trabalho","Aprenda o par"],u:["No final, existe algo novo.","Você pensa no trabalho, não no resultado.","Alguns pares não têm regra. Aprenda como um bloco."],note:[null,null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = make ou do</span></div>',
    tip:'Em português a gente “toma” uma decisão e “comete” um erro. Em inglês, os dois usam <b class="gsy">make</b>: <b class="gsy">make</b> a decision, <b class="gsy">make</b> a mistake.'}};
if(typeof PTX_LS!=="undefined"){PTX_LS["wk-busy"]={
 l1:{sit:{t:"Uma reunião esta semana"},convQs:[
  ["O que você e a Nell estão tentando fazer?",["Achar um horário em que todos estão livres.","Escolher uma sala nova para a equipe.","Cancelar todas as reuniões desta semana."],"Vocês olham a agenda juntos e escolhem um dia e uma hora."],
  ["Por que terça à tarde é um horário ruim?",["A Nell vai ensinar uma pessoa nessa hora.","Você vai atender um cliente nessa hora.","A Megan precisa da sua ajuda nessa hora."],"Na terça à tarde, a Nell vai treinar uma pessoa nova do design."],
  ["Por que a Nell diz “What a week!”?",["Vocês têm muito trabalho.","Vocês esqueceram uma reunião.","A Linda está doente esta semana."],"Você e a Nell têm compromissos na terça e na quarta."],
  ["A Linda vai estar no escritório na sexta.",["Falso","Verdadeiro","O texto não diz"],"Falso. A Nell diz que a Linda não vai trabalhar na sexta."]]},
 l2:{sit:{t:"Trinta visitantes na segunda"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Make e do no trabalho: make a phone call, do the paperwork",prodStep:"Sua vez: divida as tarefas",
  nuX:[{t:"Expressões úteis: dividir as tarefas",use:"Use estas frases para pedir ajuda, oferecer ajuda e dizer não com educação.",form:["Pedir ajuda","Dizer sim","Fazer juntos","Dizer não com educação","Agradecer"]}],
  warm:[[null,null,"Está na sua agenda. Use am + -ing: I'm meeting."],[null,null,"Na pergunta, are vem antes de you."],[null,null,"Na negativa, use isn't + -ing."],[null,null,"Você decide agora, então use I'll + verbo, sem to."]],
  convQs:[
   ["Por que você e a Megan estão conversando?",["Para se preparar para receber visitas.","Para escolher uma escola para visitar.","Para planejar uma festa para a equipe."],"Um grupo de estudantes vem na segunda, e vocês dividem as tarefas."],
   ["O que a Megan vai fazer?",["Preparar alguns crachás e formulários.","Ligar para a escola para falar da visita.","Fazer comida para os estudantes."],"Ela diz “I'll do the paperwork for the visitor passes”."],
   ["Como você se sente sobre a decisão da Linda?",["Ela deixa você com preocupação.","Ela deixa você muito feliz.","Ela deixa você com raiva."],"Você diz “Me? Oh no!” e fala dos seus erros."],
   ["Por que segunda de manhã não é uma boa hora para imprimir?",["A máquina costuma dar problema nessa hora.","Os estudantes vão chegar muito cedo.","O escritório fica fechado na segunda de manhã."],"Você diz que a impressora nunca funciona às segundas."]],
  prac:[[null,null,"Aprenda como um bloco. Fazer uma ligação é make a phone call."],[null,null,"Pesquisa é trabalho. Use do, e did no passado."],[null,null,"Uma decisão é um resultado. Tomar uma decisão é make a decision."],[null,null,"Papelada é trabalho. Use do."],["Qual frase está certa?",null,"Aprenda como um bloco. Fazer um bom trabalho é do a good job."],[null,null,"Para pedir com educação, use Could you + verbo, sem to."],[null,null,"Use on com dias e at com horas: on Monday at ten."]],
  cans:{0:"Eu sei dividir as tarefas no trabalho: I'll do the paperwork.",1:"Eu sei usar make com as palavras certas: make a phone call, make a decision.",2:"Eu sei pedir ajuda a um colega: Could you give me a hand?"}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof PTX_CAN!=="undefined")PTX_CAN["wk-busy"]="Eu consigo achar um horário para uma reunião, remarcar e dividir as tarefas no trabalho.";
if(typeof LESSON_GAME!=="undefined")LESSON_GAME["wk-busy"]=["duel","hoops"];
/* Marker Hunt opens in this module, with the same set as a2-2 */
if(typeof SOLO!=="undefined")SOLO.forEach(function(x){if(x.n==="Marker Hunt"&&x.sets){x.sets["wk-busy"]="will-going";x.dm["wk-busy"]="Will or going to? Find the clue."}});
