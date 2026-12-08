/* A1 · Help! Small problems: slides */
GSL["tr-help"]={};
GSL["tr-help"]["Asking for help: Can you help me?"]={
  story:'You <b class="gsr">are</b> lost in Sydney. “<b class="gsy">Can you help me</b>, please?” Grace <b class="gsr">speaks</b> very fast. “<b class="gsy">Can you speak</b> more slowly, please? <b class="gsy">Could you show me</b> the bus stop on this map?” “No worries!”',
  leg:LEG("Pink = the other verbs in the story","Yellow = asking for help"),
  rule:"To ask for help, say Can you or Could you + verb. Add please.",
  uses:[{n:"Can you + verb",v:{s:[["Can","v"],["you","n"],["help","k"],["me?","n"]],note:"can goes first"},u:"The verb has no to and no -ing.",e:"[Can you help] me, please?"},
    {n:"Could you + verb",v:{two:[["Can you…?","polite",0],["Could you…?","more polite",1]]},u:"Use it in the same way. It’s a little more polite.",e:"[Could you show] me the bus stop?"},
    {n:"You don't understand",v:{ic:"🗣️💨 ➡️ 🙋",cap:"Sorry, I don’t understand."},u:"Then ask the person to repeat or to speak slowly.",e:"[Can you repeat] that, please?"}],
  pt:"Você pode me ajudar? = Can you help me? · Você poderia repetir? = Could you repeat that?",
  bad:["Can you to help me?",'<b class="gsy">Can you help</b> me?'],
  tip:'In Portuguese, the question can start with você: “Você pode me ajudar?” In English, <b class="gsy">can</b> comes first: <b class="gsy">Can you help</b> me?',
  qs:[["Can you ___ the bus driver, please?",["ask","to ask","asking"]],
      ["“___ that again, please?” “Of course.”",["Could you say","You could say","Could you to say"]],
      ["What is difficult for you in the story?",["Grace speaks very fast.","Grace doesn't have a map.","Grace isn't from Sydney."]]],
  ptx:{rule:"Para pedir ajuda, diga Can you ou Could you + verbo. Acrescente please.",n:["Can you + verbo","Could you + verbo","Você não entendeu"],u:["O verbo fica sem to e sem -ing.","Use do mesmo jeito. É um pouco mais educado.","Depois peça para a pessoa repetir ou falar devagar."],note:["can vem primeiro",null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = pedir ajuda</span></div>',
    tip:'Em português, a pergunta pode começar com você: “Você pode me ajudar?” Em inglês, <b class="gsy">can</b> vem primeiro: <b class="gsy">Can you help</b> me?'}};
GSL["tr-help"]["Which platform? What time?"]={
  story:'At the station, you <b class="gsr">ask</b> Amir: “<b class="gsy">Which platform</b> is the train to Brighton?” “Platform 9.” “<b class="gsy">What time</b> is the next train?” “At 11:40.” “<b class="gsy">How long</b> is the journey?” “About an hour.” Then he <b class="gsr">sees</b> your ticket. It\'s for Saturday!',
  leg:LEG("Pink = the other verbs in the story","Yellow = the question words"),
  rule:"First think of the answer you want. Then choose the question word.",
  uses:[{n:"Which + thing",v:{ic:"🚉 1 · 2 · 3 ❓",cap:"**Which** platform? → Platform 3."},u:"You choose one from a group.",e:"[Which platform] is the train to Brighton?"},
    {n:"What time or how long?",v:{two:[["🕚 What time?","At 11:40.",1],["⏳ How long?","One hour.",0]]},u:"What time: the clock. How long: minutes, hours, days.",e:"[How long] is the journey?"},
    {n:"Where",v:{s:[["Where","k"],["is","v"],["the lift?","n"]],note:"is goes before the place"},u:"The answer is a place.",e:"[Where] is the lift? On the right."}],
  pt:"Que horas é o trem? = What time is the train? · Quanto tempo dura? = How long is it?",
  bad:["Which hour leaves the train?",'<b class="gsy">What time</b> does the train leave?'],
  tip:'In Portuguese, we ask “que horas”. In English, use the word time: <b class="gsy">What time</b> is the train? Don\'t say “which hour”.',
  qs:[["___ is the boat trip? — Forty minutes.",["How long","What time","Where"]],
      ["___ door is the exit? — The green one.",["Which","Where","How long"]],
      ["What is the problem with your ticket in the story?",["The day.","The platform.","The city."]]],
  ptx:{rule:"Primeiro pense na resposta que você quer. Depois escolha a palavra da pergunta.",n:["Which + coisa","What time ou how long?","Where"],u:["Você escolhe uma coisa de um grupo.","What time: o relógio. How long: minutos, horas, dias.","A resposta é um lugar."],note:[null,null,"is vem antes do lugar"],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = as palavras de pergunta</span></div>',
    tip:'Em português, perguntamos “que horas”. Em inglês, use a palavra time: <b class="gsy">What time</b> is the train? Não diga “which hour”.'}};
GXWHY["tr-help"]=[{"x":["Can you to help me?","Can you repeat me?"],"pt":["Você pode me [ajudar]?","Pode [repetir]?"],"en":["Can you [help] me?","Can you repeat [that]?"],"tip":"Depois de can you, o verbo fica sem to. Depois de repeat, diga o que a pessoa deve repetir."},{"x":["Which hour leaves the train?","Where the platform is?"],"pt":["[Que horas] sai o trem?","Onde [fica] a plataforma?"],"en":["[What time] does the train leave?","Where [is] the platform?"],"tip":"Para o horário, use What time. Na pergunta, is ou does vem antes da coisa ou da pessoa."}];
/* A1 · Help! Small problems: Portuguese for the lesson questions */
if(typeof PTX_LS!=="undefined"){PTX_LS["tr-help"]={
 l1:{sit:{t:"Numa rua de Sydney"},convQs:[["Sobre o que é esta conversa?",["Pequenos problemas numa cidade nova.","Uma longa caminhada na praia.","Um celular novo para uma viagem."],null],["Por que você pergunta sobre o ônibus para a Grace?",["O seu celular está com muito pouca bateria.","O seu celular está no hotel.","O seu celular é muito velho."],null],["Por que a Grace diz o horário de novo?",["No começo, ela fala muito rápido.","No começo, ela diz um horário errado.","Ela vê que o ônibus está atrasado."],null],["Você pode carregar o celular no ponto de ônibus.",["Falso","Verdadeiro","O texto não diz"],null]],
  textQs:[["Sobre o que é o post?",["Perguntas úteis para quem viaja.","Boas escolas de idiomas em outros países.","Os melhores mapas para a sua viagem."],null],["“Don't panic!” quer dizer…",["Fique calmo(a).","Corra rápido.","Fale devagar."],null],["Segundo o post, quando as pessoas normalmente ajudam você?",["Quando você pede de um jeito simpático.","Quando você fala muito rápido.","Quando você tem um bom mapa."],null]]},
 l2:{sit:{t:"Na estação de trem, sem achar a plataforma"},warm:[null,null,null,null],convQs:[["Do que você precisa na estação?",["Informações sobre um trem.","Uma passagem para um amigo.","Um lugar para almoçar."],null],["“It's upstairs” quer dizer…",["Você precisa subir.","Você precisa descer.","Você precisa ir para fora."],null],["Que horas o trem chega a Brighton?",["Por volta de 12h40.","Por volta de 11h40.","Por volta de 1h15."],null],["A sua passagem não é para hoje.",["Verdadeiro","Falso","O texto não diz"],null]],prac:[null,null,null,null,null,null,null],cans:{0:"Eu sei perguntar qual é a plataforma ou o ônibus: Which platform is the train to Bath?",1:"Eu sei perguntar horários e lugares: What time is the next train? Where is the lift?",2:"Eu sei perguntar quanto tempo dura uma viagem: How long is it?"}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof CANPT!=="undefined")CANPT["I can ask a person for help, say I don't understand and ask about platforms, times and places at a station."]="Eu sei pedir ajuda a uma pessoa, dizer que não entendi e perguntar sobre plataformas, horários e lugares numa estação.";
if(typeof LESSON_GAME!=="undefined")LESSON_GAME["tr-help"]=["cross","race"];
if(typeof PTX_WHO!=="undefined"&&!PTX_WHO["Station staff"])PTX_WHO["Station staff"]="funcionário da estação";
