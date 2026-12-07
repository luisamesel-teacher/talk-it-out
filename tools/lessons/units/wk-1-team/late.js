/* A1 · Getting to know the team: slide decks, Portuguese of the questions, lesson games */
GSL["wk-team"]={};
GSL["wk-team"]["Questions: What do you do? Where does he work?"]={
  story:'You <b class="gsr">have</b> lunch with Tom. “How <b class="gsy">do</b> you <b class="gsy">get</b> to work?” He <b class="gsr">walks</b>. “What time <b class="gsy">do</b> you <b class="gsy">get up</b>?” At twenty to nine! “Where <b class="gsy">does</b> Mr Byrne <b class="gsy">have</b> lunch?” He<b class="gsr">\'s</b> right behind you!',
  leg:LEG("Pink = the other verbs in the story","Yellow = do / does + the verb of the question"),
  rule:"Start with the question word. Then use do or does, the person and the verb.",
  uses:[{n:"I, you, we, they",v:{s:[["How","k"],["do","v"],["you","n"],["get here?","v"]]},u:"Put do before the person.",e:"How [do] you [get] to work?"},
    {n:"he, she, it",v:{s:[["Where","k"],["does","v"],["he","n"],["have lunch?","v"]],note:"does has the -s, have has no -s"},u:"Put does before the person. The verb has no -s.",e:"Where [does] he [have] lunch?"},
    {n:"Choose the question word",v:{two:[["Where","📍",0,"a place"],["When","🕒",0,"a time"],["Who","👤",1,"a person"]]},u:"Think of the answer that you want.",e:"[Who] do you work with? — With Tom."}],
  pt:"Onde você mora? = Where do you live? · Onde ela mora? = Where does she live?",
  bad:["Where you work?",'Where <b class="gsy">do</b> you work?'],
  tip:'In Portuguese we ask “Onde você mora?”. English needs <b class="gsy">do</b> or <b class="gsy">does</b> before the person: Where <b class="gsy">do</b> you live?',
  qs:[["What time ___ your lunch break start?",["does","do","is"]],
      ["Which question is right?",["What does he do?","What he does?","What does he does?"]],
      ["How does Tom get to work in the story?",["He walks.","He drives.","He cycles."]]],
  ptx:{rule:"Comece com a palavra de pergunta. Depois use do ou does, a pessoa e o verbo.",n:["I, you, we, they","he, she, it","Escolha a palavra de pergunta"],u:["Coloque do antes da pessoa.","Coloque does antes da pessoa. O verbo fica sem -s.","Pense na resposta que você quer."],note:[null,"does tem o -s, have fica sem -s",null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = do / does + o verbo da pergunta</span></div>',
    tip:'Em português perguntamos “Onde você mora?”. O inglês precisa de <b class="gsy">do</b> ou <b class="gsy">does</b> antes da pessoa: Where <b class="gsy">do</b> you live?'}};
GSL["wk-team"]["Dates: on 5 May, in March"]={
  story:'Rosie <b class="gsr">shows</b> you the team calendar. Your birthday <b class="gsr">is</b> <b class="gsy">on the ninth of October</b>. The team breakfast <b class="gsr">is</b> <b class="gsy">on the fifth of May</b>. Rosie <b class="gsr">has</b> her party <b class="gsy">in February</b>.',
  leg:LEG("Pink = the verbs in the story","Yellow = on + the day, in + the month"),
  rule:"Use on when you say the day. Use in when you say only the month.",
  uses:[{n:"on + the day",v:{ic:"📅",cap:"**on** 5 May"},u:"The date has a day.",e:"The team breakfast is [on] 5 May."},
    {n:"in + the month",v:{ic:"🗓️",cap:"**in** March"},u:"Only the month, with no day.",e:"We go on holiday [in] March."},
    {n:"Write it and say it",v:{two:[["We write","5 May",0],["We say","the **fifth** of May",1]]},u:"Learn first, second and third. Then add -th: fourth, sixth.",e:"My birthday is on [the fifth of] May."}],
  pt:"no dia 5 de maio = on 5 May · em março = in March",
  bad:["My birthday is in 5 May.",'My birthday is <b class="gsy">on</b> 5 May.'],
  tip:'In Portuguese we say “cinco de maio”. In English we say <b class="gsy">the fifth of</b> May. In the US, people write May 5 and say “May fifth”.',
  qs:[["The office party is ___ 18 December.",["on","in","at"]],
      ["You read 1 March. What do you say?",["the first of March","the one of March","the oneth of March"]],
      ["When does Rosie have her party?",["In February.","In October.","In May."]]],
  ptx:{rule:"Use on quando você diz o dia. Use in quando você diz só o mês.",n:["on + o dia","in + o mês","Escrever e falar"],u:["A data tem um dia.","Só o mês, sem o dia.","Aprenda first, second e third. Depois acrescente -th: fourth, sixth."],note:[null,null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = on + o dia, in + o mês</span></div>',
    tip:'Em português dizemos “cinco de maio”. Em inglês dizemos <b class="gsy">the fifth of</b> May. Nos Estados Unidos, as pessoas escrevem May 5 e falam “May fifth”.'}};
if(typeof PTX_LS!=="undefined"){PTX_LS["wk-team"]={
 l1:{sit:{t:"Almoço com os colegas"},convQs:[
  ["Sobre o que você e o Tom conversam?",["O dia a dia das pessoas do trabalho.","A melhor comida para um almoço rápido.","Os planos para um fim de semana em família."],null],
  ["O que ficamos sabendo sobre a Rosie?",["Ela liga muito para a família.","Ela almoça com a mãe.","Ela vai a Cork todo dia."],null],
  ["Por que o Tom levanta tão tarde?",["A casa dele fica perto do escritório.","Ele começa a trabalhar depois do almoço.","Ele trabalha em casa todo dia."],null],
  ["O Tom toma café da manhã antes do trabalho.",["Falso","Verdadeiro","O texto não diz"],null]]},
 l2:{sit:{t:"O calendário da equipe"},warm:[null,null,["Qual pergunta está certa?",null,null],null],convQs:[
  ["O que você e a Rosie fazem?",["Vocês olham as datas da equipe.","Vocês escolhem um bolo de aniversário para o Tom.","Vocês planejam uma festa para o gerente."],null],
  ["Qual é o problema do aniversário da Rosie?",["Os amigos dela estão cansados nesse dia.","Os amigos dela esquecem a data.","Os amigos dela trabalham nesse dia."],null],
  ["O que o Sr. Byrne faz para a equipe?",["Ele cozinha numa manhã especial.","Ele compra bolos para os aniversários.","Ele escolhe as datas das festas."],null],
  ["Você e o seu gerente fazem aniversário no mesmo dia.",["Verdadeiro","Falso","O texto não diz"],null]],
   prac:[null,null,["Você lê 3 July. Como você fala?",null,null],null,null,null,null],
  cans:{0:"Eu sei perguntar e responder: When is your birthday? It's on the ninth of October.",1:"Eu sei ler e falar uma data: 5 May é the fifth of May.",2:"Eu sei usar on e in: on 5 May, in March."}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof LESSON_GAME!=="undefined")LESSON_GAME["wk-team"]=["race","darts"];
