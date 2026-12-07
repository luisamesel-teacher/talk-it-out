/* A1 · Getting things done: slides */
GSL["lv-errand"]={};
GSL["lv-errand"]["To + verb: I'm here to get a card"]={
  story:'You <b class="gsr">go</b> to the library: “I\'m here <b class="gsy">to get</b> a library card.” Helen <b class="gsr">smiles</b>: “You can use it <b class="gsy">to borrow</b> twelve books!” Now you <b class="gsr">need</b> a big bag <b class="gsy">to carry</b> them home.',
  leg:LEG("Pink = the other verbs in the story","Yellow = to + verb: why?"),
  rule:"Use to + verb to say why: I'm here to get a card.",
  uses:[{n:"Why you are here",v:{s:[["I'm here","k"],["to get","v"],["a card","n"]],note:"Why? → to get a card"},u:"Say why you are in a place.",e:"I go to the library [to study]."},
    {n:"Why you need something",v:{ic:"🛂 ➡️ 🏦",cap:"passport → **to open** an account"},u:"Say why you need a thing.",e:"I need my passport [to open] an account."},
    {n:"to or for?",v:{two:[["to","study (verb)",1],["for","my son (person)",0]]},u:"Who is it for? Use for + person.",e:"This book is **for** my son."}],
  pt:"Vou lá para estudar = I go there to study · Um livro para o meu filho = A book for my son",
  bad:["I'm here for get a card.",'I\'m here <b class="gsy">to get</b> a card.'],
  tip:'In Portuguese, “para” goes before verbs and people. In English, use <b class="gsy">to</b> before a verb: I go there <b class="gsy">to study</b>.',
  qs:[["I need my passport ___ an account.",["to open","for open","for to open"]],
      ["She comes here ___ her son with his homework.",["to help","for help","to helps"]],
      ["Why do you need a big bag in the story?",["To carry the books.","To find the card.","To help Helen."]]],
  ptx:{rule:"Use to + verbo para dizer por quê ou para quê: I'm here to get a card.",n:["Por que você está aqui","Por que você precisa de algo","to ou for?"],u:["Diga por que você está num lugar.","Diga por que você precisa de uma coisa.","Para quem é? Use for + pessoa."],note:["Por quê? → to get a card",null,null],cap:[null,"passaporte → **to open** an account",null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = to + verbo: para quê?</span></div>',
    tip:'Em português, “para” vem antes de verbos e de pessoas. Em inglês, use <b class="gsy">to</b> antes de um verbo: I go there <b class="gsy">to study</b>.'}};
GSL["lv-errand"]["Prices: How much is…? How much are…?"]={
  story:'At the post office, you <b class="gsr">ask</b>: “<b class="gsy">How much is</b> the small box?” Anita <b class="gsr">answers</b>: “<b class="gsy">It\'s</b> one pound fifty.” Then you <b class="gsr">see</b> the cards: “<b class="gsy">How much are</b> these?” “<b class="gsy">They\'re</b> two pounds each.”',
  leg:LEG("Pink = the other verbs in the story","Yellow = asking and saying prices"),
  rule:"Ask How much is…? for one thing and How much are…? for two or more.",
  uses:[{n:"One thing",v:{s:[["How much","k"],["is","v"],["this box?","n"]],note:"is goes before the thing"},u:"Ask with is. Answer with It’s.",e:"How much [is] this box? It[’s] £4.50."},
    {n:"Two or more",v:{s:[["How much","k"],["are","v"],["the stamps?","n"]],note:"are goes before the things"},u:"Ask with are. Answer with They’re.",e:"How much [are] the stamps? They[’re] £3."},
    {n:"Say the price",v:{ic:"💷",cap:"£4.50 = four pounds fifty"},u:"You can also say only the numbers: four fifty.",e:"It[’s] four pounds fifty."}],
  pt:"Quanto custa a caixa? = How much is the box? · Quanto custam os selos? = How much are the stamps?",
  bad:["How much it is?",'How much <b class="gsy">is</b> it?'],
  tip:'For “Quanto custa?”, say How much <b class="gsy">is</b> it? Don\'t say “How much costs?”.',
  qs:[["How much ___ the birthday cards?",["are","is","costs"]],
      ["“How much is the blue envelope?” “___ one pound.”",["It's","Is","It has"]],
      ["How much is the small box in the story?",["£1.50","£2.00","£3.50"]]],
  ptx:{rule:"Pergunte How much is…? para uma coisa e How much are…? para duas ou mais.",n:["Uma coisa","Duas ou mais","Dizer o preço"],u:["Pergunte com is. Responda com It’s.","Pergunte com are. Responda com They’re.","Você também pode dizer só os números: four fifty."],note:["is vem antes da coisa","are vem antes das coisas",null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = perguntar e dizer preços</span></div>',
    tip:'Para “Quanto custa?”, diga How much <b class="gsy">is</b> it? Não diga “How much costs?”.'}};
/* A1 · Getting things done: Portuguese for the lesson questions */
if(typeof PTX_LS!=="undefined"){PTX_LS["lv-errand"]={
 l1:{sit:{t:"Seu primeiro cartão da biblioteca"},convQs:[["Sobre o que é esta conversa?",["Um cartão novo na biblioteca.","Um emprego novo na biblioteca.","Um café novo na biblioteca."],null],["O que a carta mostra?",["Onde você mora.","Onde você trabalha.","Quantos anos você tem."],null],["Você paga pelo cartão da biblioteca.",["Falso","Verdadeiro","O texto não diz"],null],["Por que a biblioteca é boa para você?",["Não dá para comprar bolo lá.","Ela fica ao lado de um café legal.","Os livros de lá são novos."],null]]},
 l2:{sit:{t:"Um pacote para o Brasil"},warm:[null,null,null,null],convQs:[["O que você faz nos correios?",["Você manda um presente para a sua mãe.","Você compra um presente para a sua mãe.","Você recebe um presente da sua mãe."],null],["Quanto custa a caixa grande?",["£3.00","£1.50","£13.00"],null],["A sua mãe está no Brasil.",["Verdadeiro","Falso","O texto não diz"],null],["Por que você diz “Eighteen fifty!”?",["É caro mandar a caixa.","O guarda-chuva é muito caro.","A caixa é muito pequena para ele."],null]],prac:[null,null,null,null,null,["Como se diz £4.20?",null,null],null],cans:{0:"Eu sei perguntar o preço de uma coisa: How much is this box?",1:"Eu sei perguntar o preço de duas ou mais coisas: How much are the stamps?",2:"Eu sei dizer um preço: It's four pounds fifty."}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof LESSON_GAME!=="undefined")LESSON_GAME["lv-errand"]=["penalty","hoops"];
