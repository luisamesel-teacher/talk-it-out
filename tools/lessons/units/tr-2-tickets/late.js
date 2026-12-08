GSL["tr-tickets"]={};
GSL["tr-tickets"]["Prices: How much is a ticket?"]={
  story:'You <b class="gsr">need</b> a ticket to Oxford. “<b class="gsy">How much is</b> a single?” “<b class="gsy">It\'s</b> £28.” And a return? “<b class="gsy">It\'s</b> £29.” You <b class="gsr">look</b> at the SIM cards. “<b class="gsy">How much are</b> they?” “<b class="gsy">They\'re</b> £15 each.” Your wallet <b class="gsr">wants</b> a holiday!',
  leg:LEG("Pink = the other verbs in the story","Yellow = asking and saying a price"),
  rule:"Ask How much is…? for one thing and How much are…? for two or more. Answer with It's or They're.",
  uses:[{n:"One thing",v:{s:[["How much","k"],["is","v"],["a return?","n"]],note:"✗ How much costs a return?"},u:"Put is after how much.",e:"[How much is] a day pass? [It’s] £8."},
    {n:"Two or more",v:{s:[["How much","k"],["are","v"],["the cards?","n"]],note:"✗ How much is the cards?"},u:"Put are after how much.",e:"[How much are] the SIM cards? [They’re] £15 each."},
    {n:"Which ticket?",v:{two:[["single","➡️ you go",1],["return","🔁 you go and come back",1]]},u:"A day pass is for all your trips in one day.",e:"How much is [a single] to Oxford?"}],
  pt:"Quanto custa a passagem? = How much is the ticket? · Quanto custam os chips? = How much are the SIM cards? · Custa £8 = It's £8",
  bad:["How much costs the ticket?",'<b class="gsy">How much is</b> the ticket?'],
  tip:'In Portuguese, you say “Quanto custa?”. In English, use <b class="gsy">is</b> or <b class="gsy">are</b> and put it before the thing. <b class="gsy">How much is</b> it? <b class="gsy">How much are</b> they?',
  qs:[["How much ___ the tickets for the museum?",["are","is","costs"]],
      ["“How much is the map?” — “___ two pounds.”",["It's","Is","They're"]],
      ["Which is true in the story?",["The return is one pound more.","The single is fifteen pounds.","The SIM cards are free."]]],
  ptx:{rule:"Pergunte How much is…? para uma coisa e How much are…? para duas ou mais. Responda com It's ou They're.",n:["Uma coisa","Duas ou mais","Qual passagem?"],u:["Coloque is logo depois de how much.","Coloque are logo depois de how much.","O day pass vale para todas as viagens de um dia."],note:[null,null,null],two:[null,null,["single","return"]],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = perguntar e dizer um preço</span></div>',
    tip:'Em português dizemos “Quanto custa?”. Em inglês, use <b class="gsy">is</b> ou <b class="gsy">are</b> antes do nome da coisa. <b class="gsy">How much is</b> it? <b class="gsy">How much are</b> they?'}};
GSL["tr-tickets"]["Can I pay by card?"]={
  story:'You <b class="gsr">are</b> at the bus station with a big guitar. “<b class="gsy">Can I pay</b> in cash?” “Sorry, you <b class="gsy">can\'t</b>.” “<b class="gsy">Can I take</b> my guitar?” “Yes, you <b class="gsy">can</b>, but it <b class="gsr">needs</b> a seat.” You <b class="gsr">smile</b>. “<b class="gsy">Can I buy</b> a ticket for my guitar?”',
  leg:LEG("Pink = the other verbs in the story","Yellow = can + verb"),
  rule:"Use Can I + verb to ask if something is possible or OK.",
  uses:[{n:"Ask",v:{s:[["Can","v"],["I","k"],["pay","v"],["here?","n"]],note:"✗ Can I to pay · ✗ Can I paying"},u:"Can comes first. The verb has no to and no -ing.",e:"[Can I take] two suitcases?"},
    {n:"Answer",v:{two:[["👍","Yes, you **can**.",1],["👎","Sorry, you **can’t**.",1]]},u:"Use can or can’t in the answer, too.",e:"Can I pay in cash? Sorry, you [can’t]."},
    {n:"How to pay",v:{two:[["💳","**by** card",1],["💷","**in** cash",1]]},u:"Say by card, but in cash.",e:"Can I pay [by card]?"}],
  pt:"Posso pagar no cartão? = Can I pay by card? · Posso pagar em dinheiro? = Can I pay in cash? · Pode, sim = Yes, you can",
  bad:["Can I to pay by card?",'<b class="gsy">Can I pay</b> by card?'],
  tip:'In Portuguese, the question and the sentence have the same order. In English, the order changes. The sentence is “I can pay”. The question is “<b class="gsy">Can I pay</b>?”.',
  qs:[["Can I ___ a photo here?",["take","to take","taking"]],
      ["“Can we wait inside?” — “Yes, you ___.”",["can","do","wait"]],
      ["What is the problem with the guitar in the story?",["It needs a seat.","It is very old.","It isn't yours."]]],
  ptx:{rule:"Use Can I + verbo para perguntar se algo é possível ou permitido.",n:["Perguntar","Responder","Como pagar"],u:["Can vem primeiro. O verbo fica sem to e sem ‑ing.","Use can ou can’t também na resposta.","Diga by card, mas in cash."],note:[null,null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = can + verbo</span></div>',
    tip:'Em português, a pergunta e a frase têm a mesma ordem. Em inglês, a ordem muda. A frase é “I can pay”. A pergunta é “<b class="gsy">Can I pay</b>?”.'}};
GXWHY["tr-tickets"]=[{"x":["How much costs?","How much cost the SIM cards?"],"pt":["[Quanto custa]?","[Quanto custam] os chips?"],"en":["[How much is] it?","[How much are] the SIM cards?"],"tip":"Depois de How much, use is ou are."},{"x":["Can I to pay by card?","I can sit here?"],"pt":["[Posso pagar] no cartão?","[Posso sentar] aqui?"],"en":["[Can I pay] by card?","[Can I sit] here?"],"tip":"Na pergunta, can vem antes do I, e o verbo fica puro."}];
if(typeof PTX_LS!=="undefined"){PTX_LS["tr-tickets"]={
 l1:{sit:{t:"Numa loja de estação em Londres"},convQs:[["Sobre o que é a conversa?",["Os preços das coisas para a sua viagem.","Os horários dos trens para Oxford.","Um problema com o seu cartão de transporte."],null],["Por que o passe de um dia é uma boa ideia para você?",["Você não fica uma semana em Londres.","Você não gosta de ônibus e trens.","Você mora muito perto da estação."],null],["Dois chips custam £15.",["Falso","Verdadeiro","O texto não diz"],null],["Por que você quer uma passagem de ida e volta?",["É um bom preço para duas viagens.","Você tem um amigo em Oxford.","A só de ida é para outro dia."],null]],
  textQs:[["Por que a Kate escreve para você?",["Para ajudar você a gastar menos.","Para pedir dinheiro a você.","Para vender um chip a você."],null],["Por que a Kate não compra o almoço na estação?",["Ela acha caro.","Ela não gosta de sanduíche.","Ela almoça no museu."],null],["Você paga para ver os dinossauros.",["Falso","Verdadeiro","O texto não diz"],null]]},
 l2:{sit:{t:"Na rodoviária"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: pergunte na bilheteria",warm:[[null,null,null],[null,null,null],["Qual pergunta está certa?",null,null]],convQs:[["O que o Nick faz nesta conversa?",["Ele responde perguntas sobre uma viagem.","Ele vende um presente para o seu irmão.","Ele ajuda você a achar as suas malas."],null],["“We only take cards” quer dizer…",["você não pode pagar com notas e moedas","você precisa de uma passagem para o seu cartão","você pode pegar um cartão grátis aqui"],null],["Você precisa de uma passagem nova para sexta.",["Falso","Verdadeiro","O texto não diz"],null],["Quanto custa a passagem do violão?",["É de graça.","Custa o mesmo que a sua.","Custa a metade da sua."],null]],prac:[[null,null,null],[null,null,null],["Qual pergunta está certa?",null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null]],cans:{0:"Eu sei perguntar se posso fazer algo: Can I take two suitcases on the bus?",1:"Eu sei perguntar como pagar: Can I pay by card? Can I pay in cash?",2:"Eu sei entender a resposta: Yes, you can. Sorry, you can't."}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof CANPT!=="undefined")CANPT["I can ask how much travel cards, tickets and SIM cards are."]="Eu sei perguntar quanto custam cartões de transporte, passagens e chips.";
if(typeof PTX_WHO!=="undefined")PTX_WHO["Ticket seller"]="atendente da bilheteria";
if(typeof LESSON_GAME!=="undefined")LESSON_GAME["tr-tickets"]=["penalty","hoops"];
