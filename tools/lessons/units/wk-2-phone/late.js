/* A1 · Answering the phone: slide decks */
GSL["wk-phone"]={};
GSL["wk-phone"]["On the phone: This is… · Can I speak to…?"]={
  story:'A phone <b class="gsr">rings</b> at Green Tech and you <b class="gsr">answer</b>. “<b class="gsy">Is that</b> Tom?” “No. <b class="gsy">Who\'s calling</b>, please?” “<b class="gsy">This is</b> Mary Kelly. <b class="gsy">Can I speak to</b> Tom?” “Sorry, he\'s in a meeting.”',
  leg:LEG("Pink = the verbs in the story","Yellow = who is speaking on the phone"),
  rule:"On the phone, say This is + your name. Ask for a person with Can I speak to…?",
  uses:[{n:"Say your name",v:{two:[["🤝 You meet","I’m Ana.",0],["📞 You call","This is Ana.",1]]},u:"This is + name, with no the. You can add speaking.",e:"Hello. [This is] Mary Kelly."},
    {n:"Ask for a person",v:{s:[["Can I","v"],["speak to","k"],["Tom?","n"]]},u:"You can also check: Is that Tom?",e:"[Can I speak to] Tom, please?"},
    {n:"Answer for a coworker",v:{ic:"👥",cap:"He**’s in** a meeting."},u:"Ask the name and say where he or she is.",e:"[Who’s calling], please? He isn’t here at the moment."}],
  pt:"Aqui é a Ana = This is Ana · Quem fala? = Who's calling?",
  bad:["Hello, here is the Ana.",'Hello, <b class="gsy">this is</b> Ana.'],
  tip:'In Portuguese we say “Aqui é a Ana”. In English, don\'t use here or the: <b class="gsy">This is</b> Ana. To ask “Quem fala?”, say <b class="gsy">Who\'s calling?</b>',
  qs:[["Good morning. ___ Teresa speaking.",["This is","I'm","Here is"]],
      ["“Can I speak ___, please?”",["to Mr Byrne","to the Mr Byrne","the Mr Byrne"]],
      ["Why can't Mary speak to Tom in the story?",["He's in a meeting.","He's at lunch.","He's on the phone."]]],
  ptx:{rule:"No telefone, diga This is + o seu nome. Para falar com alguém, pergunte Can I speak to…?",n:["Dizer o seu nome","Pedir para falar com alguém","Atender por um colega"],u:["This is + nome, sem the. Você pode acrescentar speaking.","Você também pode confirmar: Is that Tom?","Pergunte o nome e diga onde a pessoa está."],note:[null,null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = quem está falando no telefone</span></div>',
    tip:'Em português dizemos “Aqui é a Ana”. Em inglês, não use here nem the: <b class="gsy">This is</b> Ana. Para perguntar “Quem fala?”, diga <b class="gsy">Who\'s calling?</b>'}};
GSL["wk-phone"]["Asking politely: Can you…? Could you…?"]={
  story:'Owen <b class="gsr">calls</b> about a bike. “<b class="gsy">Could you spell</b> your name, please?” “<b class="gsy">Sure</b>.” “<b class="gsy">Could I have</b> your number?” He <b class="gsr">closes</b> at five. “<b class="gsy">Can you wait</b> for Sara?” “<b class="gsy">Sorry, I can\'t</b>.”',
  leg:LEG("Pink = the other verbs in the story","Yellow = polite questions and answers"),
  rule:"To ask politely, use Can you or Could you + verb, with no to. Add please.",
  uses:[{n:"Ask for help",v:{s:[["Could","v"],["you","n"],["repeat","k"],["that?","n"]],note:"⇄ could goes first"},u:"Can and could are both right. Could is more polite.",e:"[Could you spell] your name, please?"},
    {n:"Ask for a thing",v:{ic:"🔢",cap:"**Could I have**…?"},u:"Use Could I have + a name, a number, a pen…",e:"[Could I have] your number, please?"},
    {n:"Answer",v:{two:[["👍 Yes","Of course. / Sure.",1],["🙏 No","Sorry, I can’t.",0]]},u:"You can't do it? Say sorry and give a reason.",e:"[Sorry, I can’t]. My train is at twenty past five."}],
  pt:"Você poderia repetir? = Could you repeat that? · Claro = Of course",
  bad:["Could you to repeat that?",'<b class="gsy">Could you repeat</b> that?'],
  tip:'In Portuguese, the question can start with você: “Você pode repetir?” In English, <b class="gsy">can</b> or <b class="gsy">could</b> comes first: <b class="gsy">Can you repeat</b> that?',
  qs:[["Could you ___ the door, please?",["open","to open","opening"]],
      ["“___ that, please?” — “Sure.”",["Can you repeat","You can repeat","Can you to repeat"]],
      ["What is Owen's problem in the story?",["He can't wait for Sara.","He can't spell his name.","He can't find the bike."]]],
  ptx:{rule:"Para pedir com educação, use Can you ou Could you + verbo, sem to. Acrescente please.",n:["Pedir ajuda","Pedir uma coisa","Responder"],u:["Can e could estão certos. Could é mais educado.","Use Could I have + um nome, um número, uma caneta…","Você não pode? Peça desculpa e dê um motivo."],note:["could vem primeiro",null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = pedidos e respostas educadas</span></div>',
    tip:'Em português, a pergunta pode começar com você: “Você pode repetir?” Em inglês, <b class="gsy">can</b> ou <b class="gsy">could</b> vem primeiro: <b class="gsy">Can you repeat</b> that?'}};
/* A1 · Answering the phone: Portuguese for the lesson questions */
if(typeof PTX_LS!=="undefined"){PTX_LS["wk-phone"]={
 l1:{sit:{t:"O telefone do Tom toca"},convQs:[["Por que a Mary liga para o escritório?",["Ela está com um problema no computador.","Ela tem uma reunião com o Sr. Byrne.","Ela quer conhecer a pessoa nova do design."],null],["“He's in a meeting.” O que isso quer dizer para a Mary?",["O Tom não pode falar com ela agora.","O Tom não está no trabalho hoje.","O Tom não quer ajudar a Mary."],null],["O Sr. Byrne também está na reunião.",["Verdadeiro","Falso","O texto não diz"],null],["Por que você não ajuda a Mary com o computador?",["Não é o seu trabalho.","A sua reunião é às dez.","Você tem o mesmo problema."],null]]},
 l2:{sit:{t:"Um recado para a Sara"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: peça com educação",nuT:"Pedir com educação: Can you…? Could you…?",nuX:[{t:"Expressões úteis: recados no telefone",use:"Use estas frases prontas para anotar um recado e um número de telefone.",form:["Recado","0 = oh","55 = double five"]}],
  warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
  convQs:[["O que você faz nesta ligação?",["Você ajuda a Sara a receber a bicicleta hoje.","Você compra uma bicicleta para a Sara na loja do Owen.","Você combina um almoço com a Sara e o Owen."],null],["“Can I take a message?” quer dizer…",["Eu posso anotar alguma coisa para a Sara.","Eu posso te mandar o número dela.","Eu posso ligar para a Sara agora."],null],["Você anota o número do Owen. Qual está certo?",["020 910 5536","020 910 2536","020 901 5536"],null],["Por que o Owen aceita no final?",["Ele quer tomar um café.","Ele quer conhecer o escritório.","Ele quer pegar um trem mais tarde."],null]],
  prac:[[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],["O número da Rosie é 6077. Você diz “six, oh, ___”.",null,null],[null,null,null]],
  cans:{0:"Eu sei pedir com educação: Could you repeat that, please?",1:"Eu sei pedir um telefone: Could I have your number, please?",2:"Eu sei responder a um pedido: Of course. / Sorry, I can't."}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof PTX_WHO!=="undefined"&&!PTX_WHO.Caller)PTX_WHO.Caller="quem ligou";
if(typeof LESSON_GAME!=="undefined")LESSON_GAME["wk-phone"]=["penalty","duel"];
