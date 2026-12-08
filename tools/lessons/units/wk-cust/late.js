/* A2 · Helping customers: slide decks, Portuguese of the questions, lesson games */
GSL["wk-cust"]={};
GSL["wk-cust"]["Explaining rules: he mustn't use it, he doesn't have to pay"]={
  story:'Mrs Doyle <b class="gsr">wants</b> to change a helmet. Her husband <b class="gsy">doesn\'t have to come</b> to the shop. But he <b class="gsy">mustn\'t wear</b> the new helmet on the road. And her cat <b class="gsy">mustn\'t sleep</b> in it!',
  leg:LEG("Pink = the other verb in the story","Yellow = not allowed (mustn't) or not necessary (doesn't have to)"),
  rule:"With he and she, mustn't stays the same, but don't have to becomes doesn't have to.",
  uses:[{n:"Not allowed",v:{ic:"🚫",cap:"I, you, he, she, they **mustn’t**"},u:"It’s against the rules. The verb has no -s.",e:"He [mustn’t wear] it on the road."},
    {n:"Not necessary",v:{two:[["I, you, we, they","**don’t** have to",1],["he, she, it","**doesn’t** have to",1]]},u:"The person can choose.",e:"She [doesn’t have to come] to the shop."},
    {n:"Give the reason",v:{ic:"💬",cap:"the rule + **because**…"},u:"A reason helps the customer to understand.",e:"He [mustn’t use] it, because we can’t change used helmets."}],
  pt:"Ele não pode usar = He mustn't use it · Ele não precisa vir = He doesn't have to come",
  bad:["My son don't have to pay.",'My son <b class="gsy">doesn\'t have to</b> pay.'],
  tip:'“Não pode” and “não precisa” are different rules. Say he <b class="gsy">mustn\'t</b> for “ele não pode”, and he <b class="gsy">doesn\'t have to</b> for “ele não precisa”.',
  qs:[["Your brother ___ come. You can change it for him.",["doesn't have to","don't have to","mustn't to"]],
      ["She mustn't ___ the label.",["cut","cuts","to cut"]],
      ["What is OK for Mrs Doyle's husband?",["To stay at home.","To ride with the new helmet.","To give the helmet to the cat."]]],
  ptx:{rule:"Com he e she, mustn't fica igual, mas don't have to vira doesn't have to.",n:["Não é permitido","Não é necessário","Dê o motivo"],u:["É contra as regras. O verbo fica sem -s.","A pessoa pode escolher.","Um motivo ajuda o cliente a entender."],note:[null,null,null],cap:["I, you, he, she, they **mustn’t**",null,"a regra + **because**…"],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = o outro verbo da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = não pode (mustn\'t) ou não precisa (doesn\'t have to)</span></div>',
    tip:'“Não pode” e “não precisa” são regras diferentes. Diga he <b class="gsy">mustn\'t</b> para “ele não pode” e he <b class="gsy">doesn\'t have to</b> para “ele não precisa”.'}};
GSL["wk-cust"]["Solving a problem: I'll check, it won't happen again"]={
  story:'Mr Reid <b class="gsr">ordered</b> a big tent and <b class="gsr">got</b> a small one. “I<b class="gsy">\'ll check</b> your order,” you <b class="gsr">say</b>. “We<b class="gsy">\'ll send</b> the right tent today.” The last driver <b class="gsr">was</b> late, but that <b class="gsy">won\'t happen</b> again.',
  leg:LEG("Pink = the other verbs in the story","Yellow = will and won't: help and promises"),
  rule:"Say sorry. Offer help with I'll or we'll + verb. Then make a promise with won't + verb.",
  uses:[{n:"Offer help now",v:{t:{now:110,d:[[110,"","o"],[200,"","i"]],a:[[110,200]],tx:[[78,36,"decide!","cu-tr"]]}},u:"Use I’ll for you and we’ll for the shop.",e:"I’m sorry. I[’ll call] the driver now."},
    {n:"Make a promise",v:{ic:"🤝",cap:"It **won’t** happen again."},u:"The problem isn’t going to come back.",e:"I promise we [won’t be] late."},
    {n:"Ask the customer",v:{s:[["Will","v"],["you","n"],["be","v"],["at home at six?","k"]]},u:"Put will before the person, with no do.",e:"[Will] you [be] at home this afternoon?"}],
  pt:"Eu verifico agora = I'll check now · Não vai acontecer de novo = It won't happen again",
  bad:["I check your order now, sir.",'I<b class="gsy">\'ll check</b> your order now, sir.'],
  tip:'In Portuguese we can offer help in the present: “Eu verifico para o senhor”. In English, you need <b class="gsy">will</b>: I<b class="gsy">\'ll check</b> for you.',
  qs:[["“This cup is broken.” — “I'm sorry. I ___ you a new one.”",["'ll get","'ll to get","'m get"]],
      ["We were late today, but it ___ again.",["won't happen","won't happens","won't to happen"]],
      ["Why is Mr Reid unhappy?",["His tent is the wrong size.","His tent is the wrong colour.","His tent is very old."]]],
  ptx:{rule:"Peça desculpas. Ofereça ajuda com I'll ou we'll + verbo. Depois, prometa com won't + verbo.",n:["Oferecer ajuda agora","Fazer uma promessa","Perguntar ao cliente"],u:["Use I’ll para você e we’ll para a loja.","O problema não vai voltar.","Coloque will antes da pessoa, sem do."],note:[null,null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = will e won\'t: ajuda e promessas</span></div>',
    tip:'Em português podemos oferecer ajuda no presente: “Eu verifico para o senhor”. Em inglês, você precisa de <b class="gsy">will</b>: I<b class="gsy">\'ll check</b> for you.'}};
if(typeof PTX_LS!=="undefined"){PTX_LS["wk-cust"]={
 l1:{sit:{t:"O capacete amarelo"},convQs:[
  ["O que a Sra. Doyle quer?",["A mesma coisa numa cor nova.","O dinheiro de volta por um capacete quebrado.","Um segundo capacete para a bicicleta dela."],"O marido dela odeia amarelo, então ela quer trocar o capacete."],
  ["Por que o recibo perdido não é um problema?",["O cartão do banco dela também serve.","O capacete foi muito barato.","Ela vai pagar de novo hoje."],"Você não precisa do recibo. Você só precisa do cartão do banco dela."],
  ["O que o marido pode fazer antes de decidir?",["Pensar no assunto por duas semanas.","Usar o capacete na bicicleta.","Ficar com o capacete por dois meses."],"Ele tem trinta dias, então duas semanas está bom. Ele não pode usar na rua."],
  ["Quem usou o capacete amarelo?",["O bicho de estimação da família.","O marido da Sra. Doyle.","Outro cliente."],"O pelo branco é da gata. Ela dorme no capacete."]]},
 l2:{sit:{t:"A barraca errada"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Resolver um problema: I'll check, it won't happen again",prodStep:"Sua vez: responda a uma cliente",
  nuX:[{t:"Expressões úteis: um cliente insatisfeito",use:"Use estas frases quando um cliente tem um problema.",form:["Pedir desculpas","Perguntar","Pedir detalhes","Pedir um momento","Terminar bem"]}],
  warm:[[null,null,"Não é necessário. Com your father, diga doesn't have to."],[null,null,"É perigoso, então não é permitido. Use mustn't."],[null,null,"Depois de mustn't, use o verbo simples, sem -s e sem to."],["“He doesn't have to wear a tie.” Isso quer dizer…",["Ele pode escolher.","Ele não pode usar gravata.","Ele precisa de uma gravata nova."],"Don't have to e doesn't have to querem dizer que não é necessário."]],
  convQs:[
   ["O que você faz nesta ligação?",["Você acha uma solução para um erro da loja.","Você vende uma barraca grande para um cliente novo.","Você planeja um acampamento com o Sr. Reid."],"A loja mandou a barraca errada, e você resolve o problema."],
   ["Qual é o problema da barraca que veio na caixa?",["Só uma pessoa pode dormir nela.","Ela tem um furo de um lado.","Ela chegou depois do acampamento."],"Ele pediu uma barraca para cinco pessoas e recebeu uma para uma pessoa."],
   ["Por que o Sr. Reid não gosta da sua primeira ideia?",["Ele se lembra de um problema antigo.","Ele quer ir até a loja.","Ele precisa do dinheiro de volta hoje."],"O último motorista chegou com dois dias de atraso, então ele fica preocupado."],
   ["O outro Sr. Reid está acampando com a família.",["Falso","Verdadeiro","O texto não diz"],"Falso. Ele foi acampar sozinho."]],
  prac:[[null,null,"Você oferece ajuda na hora. Use I'll + verbo, sem to."],[null,null,"É uma promessa. Use won't + o verbo simples."],[null,null,"Na pergunta, will vem antes de you, sem do."],[null,null,"Depois de will, o verbo não muda."],["Qual frase oferece ajuda?",null,"Use I'll para dizer que você vai ajudar agora."],[null,null,"Yesterday está no passado. O passado de send é sent."],[null,null,"Isto é da Lesson 1. Não é necessário, então use doesn't have to."]],
  cans:{0:"Eu sei oferecer ajuda a um cliente: I'll check your order now.",1:"Eu sei fazer uma promessa: It won't happen again.",2:"Eu sei explicar o que deu errado: We sent the wrong tent."}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof PTX_WHO!=="undefined"&&!PTX_WHO.Customer)PTX_WHO.Customer="cliente";
if(typeof PTX_CAN!=="undefined")PTX_CAN["wk-cust"]="Eu consigo explicar as regras de uma loja e ajudar um cliente insatisfeito.";
if(typeof LESSON_GAME!=="undefined")LESSON_GAME["wk-cust"]=["tennis","darts"];
/* Grammar genius (modals) opens in this module */
if(typeof GNM!=="undefined")GNM["wk-cust"]=["modals"];
