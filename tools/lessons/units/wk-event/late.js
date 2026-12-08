/* A2 · The team event: slide decks, Portuguese layer, lesson games */
(function(){
 var id="wk-event",A="Choosing together: It isn't as big as the café",Q="Checking numbers: too many or not enough?",
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[id]={};
 GSL[id][A]={
  story:'You and Farah <b class="gsr">choose</b> a place for thirty people. The boat <b class="gsr">isn\'t</b> <b class="gsy">as big as</b> the café. Bowling <b class="gsr">isn\'t</b> <b class="gsy">as quiet as</b> the café. And the café <b class="gsr">is</b> <b class="gsy">as pretty as</b> the boat!',
  leg:leg("Pink = the verbs in the story","Yellow = as + adjective + as"),
  rule:"Different: not as + adjective + as. The same: as + adjective + as.",
  uses:[{n:"Say no kindly",v:{sc:[["bowling",1,1],["café",3,0]]},u:"The second place is better for you.",e:"Bowling [isn’t] **as quiet as** the café."},
   {n:"The same",v:{sc:[["café",2,1],["boat",2,0]]},u:"The two places are equal.",e:"The café [is] **as pretty as** the boat."},
   {n:"Ask the group",v:{s:[["Is it","v"],["as expensive as","k"],["it looks?","n"]]},u:"Check an idea before you choose.",e:"[Is] the boat **as expensive as** it looks?"}],
  pt:"não é tão grande quanto = isn't as big as · é tão bonito quanto = is as pretty as",
  bad:["The boat isn't as big than the café.",'The boat isn\'t <b class="gsy">as big as</b> the café.'],
  tip:'In a group, be kind about other people\'s ideas. It <b class="gsy">isn\'t as good as</b> the café sounds nicer than “It\'s worse than the café”.',
  qs:[["The pizza place isn't ___ cheap as the café.",["as","more","than"]],["The new plan is as ___ as the old one.",["good","better","best"]],["Why don't you choose the boat in the story?",["It's too small for the team.","It's too noisy for a party.","It's too far from the café."]]],
  ptx:{rule:"Diferente: not as + adjetivo + as. Igual: as + adjetivo + as.",n:["Diga não com gentileza","Igual","Pergunte ao grupo"],u:["O segundo lugar é melhor para você.","Os dois lugares são iguais.","Confira uma ideia antes de escolher."],note:[null,null,null],
   leg:leg("Rosa = os verbos da história","Amarelo = as + adjetivo + as"),
   tip:'Em português são duas palavras: “tão … quanto”. Em inglês, as aparece duas vezes: <b class="gsy">as</b> good <b class="gsy">as</b>. No grupo, It <b class="gsy">isn\'t as good as</b> the café é mais gentil do que “It\'s worse than the café”.'}};
 GSL[id][Q]={
  story:'It<b class="gsr">\'s</b> the day of the party. There <b class="gsr">are</b> twenty-five chairs, so there <b class="gsy">aren\'t enough</b>. There<b class="gsr">\'s</b> <b class="gsy">too much</b> salad. And Luke <b class="gsr">has</b> three hundred cups. That<b class="gsr">\'s</b> <b class="gsy">too many</b>!',
  leg:leg("Pink = the verbs in the story","Yellow = more than you need, or not enough"),
  rule:"More than you need? Say too many or too much. You need more? Say not enough.",
  uses:[{n:"More than you need",v:{two:[["you can count it","**too many** cups",1],["you can't count it","**too much** salad",1]]},u:"Too many and too much come before the thing.",e:"We [have] **too many** cups."},
   {n:"You need more",v:{sc:[["we have 25",2,1],["we need 30",3,0]]},u:"Use not and enough before the thing.",e:"There [aren’t] **enough** chairs."},
   {n:"Adjective + enough",v:{s:[["aren’t","v"],["cold","n"],["enough","k"]],note:"✗ enough cold"},u:"After an adjective, not before it.",e:"The drinks [aren’t] cold **enough**."}],
  pt:"copos demais = too many cups · salada demais = too much salad · não tem cadeiras suficientes = there aren't enough chairs",
  bad:["There are too much cups.",'There are <b class="gsy">too many</b> cups.'],
  tip:'In Portuguese, “demais” comes after the thing: “copos demais”. In English, <b class="gsy">too many</b> comes before it: <b class="gsy">too many</b> cups.',
  qs:[["This bag has ___ bottles. It's heavy!",["too many","too much","a little"]],["There isn't ___ cake for everybody. Let's cut small pieces.",["enough","many","a few"]],["What is the problem with the chairs in the story?",["You need more of them.","You have more than you need.","They aren't very strong."]]],
  ptx:{rule:"Tem mais do que você precisa? Diga too many ou too much. Está faltando? Diga not enough.",n:["Mais do que você precisa","Está faltando","Adjetivo + enough"],u:["Too many e too much vêm antes da coisa.","Use not e enough antes da coisa.","Depois do adjetivo, e não antes."],note:[null,null,"✗ enough cold"],two:[["dá para contar","não dá para contar"],null,null],
   leg:leg("Rosa = os verbos da história","Amarelo = demais ou não o suficiente"),
   tip:'Em português, “demais” vem depois da coisa: “copos demais”. Em inglês, <b class="gsy">too many</b> vem antes: <b class="gsy">too many</b> cups.'}};
 GXWHY[id]=[{x:["as big than","as bigger as"],pt:["O barco [não é tão] grande [quanto] o café.","O café é [tão] bonito [quanto] o barco."],en:["The boat [isn't as] big [as] the café.","The café is [as] pretty [as] the boat."],tip:"Use as duas vezes, com o adjetivo normal no meio."},
  {x:["too much cups","enough of chairs"],pt:["copos [demais]","cadeiras [suficientes]"],en:["[too many] cups","[enough] chairs"],tip:"Too many, too much e enough vêm antes da coisa."}];
 PTX_CAN[id]="Eu consigo escolher um lugar com a minha equipe e conferir a comida, as cadeiras e os copos de um evento.";
 PTX_LS[id]={
 l1:{sit:{t:"Onde vai ser a festa?"},convQs:[
  ["O que você e a Farah estão fazendo?",["Escolhendo um lugar para uma festa do trabalho.","Planejando um passeio de barco para visitantes.","Procurando um café perto do escritório."],"Vocês comparam três lugares para a festa da equipe e escolhem um."],
  ["Qual é o problema do barco?",["Não tem espaço para a equipe toda.","Ele custa muito mais que o café.","O passeio de barco é muito longo."],"O barco não é tão grande quanto o café, e são trinta pessoas."],
  ["A Farah conhece a comida do clube de boliche.",["Verdadeiro","Falso","O texto não diz"],"Ela ainda se lembra das batatas fritas frias, então já comeu lá."],
  ["Por que o voto do Luke é uma surpresa?",["Ele passa mal em barcos.","Ele quer ficar em casa.","Ele votou em dois lugares."],"Ele passou mal no último passeio de barco, mas quer o barco de novo."]]},
 l2:{sit:{t:"Uma hora antes da festa"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Conferir quantidades: too many ou not enough?",prodStep:"Sua vez: confira o seu evento",
  nuX:[{t:"Expressões úteis: antes de um evento",use:"Use estas frases para conferir as coisas com a sua equipe.",form:["Pergunte a quantidade","Peça ajuda","Ofereça ajuda","Agora está bom"]}],
  warm:[[null,null,"Use as duas vezes: as warm as."],[null,null,"Entre as e as, use o adjetivo normal."],["“The taxi isn't as fast as the train.” Qual é mais rápido?",["O trem.","O táxi.","São iguais."],"Not as fast as quer dizer que o segundo, o trem, é mais rápido."],[null,null,"Use as + good + as."]],
  convQs:[
  ["O que você e o Luke estão fazendo?",["Preparando as coisas para uma festa.","Limpando um café depois de uma festa.","Escolhendo a comida de uma festa."],"Vocês conferem as cadeiras, a comida e os copos antes de a equipe chegar."],
  ["De quantas cadeiras a mais vocês precisam?",["Cinco.","Vinte e cinco.","Trinta."],"Tem vinte e cinco cadeiras, e vocês precisam de trinta."],
  ["Por que tem tanta salada?",["A Farah escolheu a comida favorita dela.","A equipe pediu comida saudável à Farah.","O café fez a salada para outro grupo."],"Foi a Farah que pediu a comida, e ela adora salada."],
  ["O Luke queria comprar trezentos copos.",["Falso","Verdadeiro","O texto não diz"],"Ele achava que cada caixa tinha dez copos, então queria trinta."]],
  prac:[[null,null,"Seis é menos do que você precisa, então é not enough."],[null,null,"Dá para contar sandwiches, e tem mais do que vocês precisam."],[null,null,"Em inglês, furniture é incontável, então use too much."],[null,null,"Enough vem depois do adjetivo: loud enough."],["Qual frase quer dizer “Precisamos de mais tempo”?",null,"Not enough quer dizer que você precisa de mais."],[null,null,"É um plano, então use are going to + verbo."],[null,null,"Com than, use o comparativo: nicer."]]}};
 LESSON_GAME[id]=["tennis","race"];
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
})();
