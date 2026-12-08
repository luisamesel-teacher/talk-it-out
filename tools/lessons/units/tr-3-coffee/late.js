/* A1 · Coffee to go: slides */
GSL["tr-coffee"]={};
GSL["tr-coffee"]["Ordering: Can I get a large latte?"]={
  story:'In Toronto, you <b class="gsr">say</b>: “<b class="gsy">Can I get a large latte</b>, please?” Ryan <b class="gsr">shows</b> you the cup. It\'s very big! “<b class="gsy">I\'d like a medium latte</b> and <b class="gsy">a cheese sandwich</b>, please.”',
  leg:LEG("Pink = the other verbs in the story","Yellow = how you order"),
  rule:"To order, say Can I get or I'd like + the thing you want. Add please.",
  uses:[{n:"Can I get + thing",v:{s:[["Can I","k"],["get","v"],["a latte?","n"]],note:"get has no to"},u:"A polite question to order food and drinks.",e:"[Can I get] a big bag, please?"},
    {n:"I'd like + thing",v:{two:[["❤️ I like coffee.","I enjoy it.",0],["🙋 I’d like a coffee.","I want one now.",1]]},u:"I’d like is a polite way to say I want.",e:"[I’d like] a cheese sandwich, please."},
    {n:"Size first",v:{s:[["a","n"],["large","k"],["latte","n"]]},u:"Say small, medium or large before the drink.",e:"Can I get [a medium latte], please?"}],
  pt:"Pode me ver um latte grande? = Can I get a large latte? · Eu queria um chá = I'd like a tea",
  bad:["Can I get a latte large?",'Can I get <b class="gsy">a large latte</b>?'],
  tip:'In Portuguese, the size comes after the drink: “um café grande”. In English, it comes before: <b class="gsy">a large coffee</b>.',
  qs:[["Can I ___ a tomato sandwich, please?",["get","to get","getting"]],
      ["Good morning! I'd like ___, please.",["a small latte","a latte small","small a latte"]],
      ["Which latte do you order at the end of the story?",["The medium one.","The large one.","The small one."]]],
  ptx:{rule:"Para pedir, diga Can I get ou I'd like + a coisa que você quer. Acrescente please.",n:["Can I get + coisa","I'd like + coisa","Primeiro o tamanho"],u:["Uma pergunta educada para pedir comida e bebida.","I’d like é um jeito educado de dizer I want.","Diga small, medium ou large antes da bebida."],note:["get vem sem to",null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = como você pede</span></div>',
    tip:'Em português, o tamanho vem depois da bebida: “um café grande”. Em inglês, ele vem antes: <b class="gsy">a large coffee</b>.'}};
GSL["tr-coffee"]["Do you have any muffins?"]={
  story:'At the bakery, you <b class="gsr">ask</b> Lily: “<b class="gsy">Do you have any</b> orange juice?” “Sorry, <b class="gsy">we don\'t</b>.” Then you <b class="gsr">ask</b>: “<b class="gsy">Do you have any</b> sandwiches?” Lily <b class="gsr">smiles</b>: “Yes, <b class="gsy">we do</b>.”',
  leg:LEG("Pink = the other verbs in the story","Yellow = asking what a shop has"),
  rule:"Ask Do you have any + plural. Use any with milk or juice, too.",
  uses:[{n:"Things you can count",v:{s:[["Do","v"],["you have","n"],["any muffins?","k"]],note:"muffins, with -s"},u:"After any, use the plural.",e:"[Do you have any] sandwiches?"},
    {n:"Things you don't count",v:{ic:"🥛 🧃 🧀",cap:"**any** milk · **any** juice · **any** cheese"},u:"Milk, juice and cheese have no -s here.",e:"[Do you have any] orange juice?"},
    {n:"Answer",v:{two:[["👍 Yes","Yes, we do.",1],["🙏 No","Sorry, we don’t.",0]]},u:"Use do or don’t. Long answer: We don’t have any…",e:"Sorry, we [don’t have any] orange juice today."}],
  pt:"Vocês têm muffins? = Do you have any muffins? · Não temos leite = We don't have any milk",
  bad:["Have muffins?",'<b class="gsy">Do you have any</b> muffins?'],
  tip:'In Portuguese, we can ask “Tem muffins?”. In English, the question needs do and you: <b class="gsy">Do you have any</b> muffins?',
  qs:[["Do you have any ___ with cheese?",["croissants","croissant","a croissant"]],
      ["“Do you have any cold tea?” “Sorry, we ___.”",["don't","aren't","not"]],
      ["What does Lily have in the story?",["Sandwiches.","Orange juice.","Muffins."]]],
  ptx:{rule:"Pergunte Do you have any + plural. Use any também com milk ou juice.",n:["Coisas que se contam","Coisas que não se contam","Responder"],u:["Depois de any, use o plural.","Milk, juice e cheese ficam sem -s aqui.","Use do ou don’t. Resposta longa: We don’t have any…"],note:["muffins, com -s",null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = perguntar o que a loja tem</span></div>',
    tip:'Em português, podemos perguntar “Tem muffins?”. Em inglês, a pergunta precisa de do e you: <b class="gsy">Do you have any</b> muffins?'}};
GXWHY["tr-coffee"]=[{"x":["a latte large","I like a tea, please"],"pt":["um latte [grande]","[Eu queria] um chá, por favor."],"en":["a [large] latte","[I'd like] a tea, please."],"tip":"O tamanho vem antes da bebida. Para pedir, use I'd like, e não I like."},{"x":["Have muffins?","Do you have any muffin?"],"pt":["[Tem] muffins?","Vocês têm [muffins]?"],"en":["[Do you have] any muffins?","Do you have any [muffins]?"],"tip":"A pergunta começa com do. Depois de any, as coisas que se contam ficam no plural."}];
/* A1 · Coffee to go: Portuguese for the lesson questions */
if(typeof PTX_LS!=="undefined"){PTX_LS["tr-coffee"]={
 l1:{sit:{t:"Numa cafeteria em Toronto"},convQs:[["O que você faz nesta conversa?",["Você compra comida e uma bebida.","Você encontra um amigo para almoçar.","Você pergunta sobre um passeio pela cidade."],null],["Por que você muda o pedido?",["O copo grande é enorme.","O latte grande é caro.","O latte grande está muito quente."],null],["Por que você não bebe o latte na cafeteria?",["Você precisa ir embora logo.","Você não gosta da cafeteria.","Você não consegue achar uma mesa."],null],["Você paga por dois cookies.",["Falso","Verdadeiro","O texto não diz"],null]],
  textQs:[["Qual é a opinião da Mia sobre a cafeteria?",["Ela gosta muito de lá.","Ela acha o lugar péssimo.","Ela não conhece bem o lugar."],null],["Por que a Mia e o filho normalmente pedem para viagem?",["É difícil achar lugar para sentar.","A cafeteria é muito fria.","Eles não gostam dos funcionários."],null],["O que a Mia diz sobre o latte grande?",["É caro, mas ela gosta.","É barato, e ela gosta.","É caro, e ela odeia."],null]]},
 l2:{sit:{t:"Café da manhã na padaria"},warm:[null,null,null,null],convQs:[["O que você faz na padaria?",["Você pede o café da manhã e conversa sobre comida.","Você prepara o café da manhã com a Lily na cozinha.","Você compra um bolo para uma festa no Brasil."],null],["Por que a Lily fala do suco de maçã?",["Você não consegue comprar suco de laranja lá hoje.","Você pede um copo grande de suco de maçã.","Você diz que não gosta de laranja."],null],["A Lily sabe muito sobre pão de queijo.",["Falso","Verdadeiro","O texto não diz"],null],["“I'm not in a hurry today” quer dizer…",["Tenho tempo de sentar e comer.","Estou atrasado(a) para o trem.","Quero a minha comida bem rápido."],null]],prac:[null,null,null,null,null,null,null],cans:{0:"Eu sei perguntar se a loja tem alguma coisa: Do you have any sandwiches?",1:"Eu sei entender e dar respostas curtas: Yes, we do. / Sorry, we don't.",2:"Eu sei dizer o que não tenho: We don't have any orange juice."}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof CANPT!=="undefined")CANPT["I can order a drink and a snack in the size I want, and ask if a shop has something."]="Eu sei pedir uma bebida e um lanche no tamanho que eu quero e perguntar se a loja tem alguma coisa.";
if(typeof LESSON_GAME!=="undefined")LESSON_GAME["tr-coffee"]=["darts","tennis"];
