/* A1 · The people next door: slides, Portuguese of the questions and lesson games */
GSL["lv-neigh"]={};
GSL["lv-neigh"]["Possessive 's: Mr Evans's dog"]={
  story:'You <b class="gsr">meet</b> Joan and a dog. He <b class="gsr">is</b> <b class="gsy">Mr Evans\'s</b> dog. You <b class="gsr">say</b> that the red car <b class="gsr">is</b> noisy. Oh no! It <b class="gsr">is</b> <b class="gsy">her husband\'s</b> car!',
  leg:LEG("Pink = the verbs in the story","Yellow = the person + 's"),
  rule:"First the person with 's, then the thing: Lucy's son.",
  uses:[{n:"Name + 's",v:{s:[["Lucy's","k"],["son","n"]]},u:"No the before the name.",e:"[Lucy’s] son plays the piano."},
    {n:"my, your, her… + person + 's",v:{s:[["my","n"],["husband's","k"],["car","n"]]},u:"My husband has the car, so he gets the 's.",e:"This is my [husband’s] car."},
    {n:"children + 's",v:{ic:"👧👦 🚲🚲",cap:"the children**'s** bikes"},u:"Children is plural, and it gets 's too.",e:"They're the [children’s] bikes."}],
  pt:"o cachorro do Tom = Tom's dog",
  bad:["This is the dog of the Tom.",'This is <b class="gsy">Tom\'s</b> dog.'],
  tip:'Look at the next word. In <b class="gsy">Tom\'s</b> dog, the dog is Tom\'s. In Tom\'s tired, \'s is short for is.',
  qs:[["This is ___ flat.",["Lucy's","the Lucy's","Lucy"]],
      ["My husband has a brother. He's my ___.",["husband's brother","brother's husband","husband brother"]],
      ["Who has a dog in the story?",["Mr Evans.","Joan.","Joan's husband."]]],
  ptx:{rule:"Primeiro a pessoa com 's, depois a coisa: Lucy's son.",n:["Nome + 's","my, your, her… + pessoa + 's","children + 's"],u:["Não use the antes do nome.","O carro é do meu marido, então o 's fica em husband.","Children é plural e também leva 's."],note:[null,null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = a pessoa + \'s</span></div>',
    tip:'Olhe a palavra seguinte. Em <b class="gsy">Tom\'s</b> dog, o cachorro é do Tom. Em Tom\'s tired (o Tom está cansado), o \'s é a forma curta de is.'}};
GSL["lv-neigh"]["Instructions: Put it here. Don't leave it there."]={
  story:'You <b class="gsr">have</b> a bag of rubbish. “<b class="gsy">Don\'t put</b> that bag in the blue bin!” <b class="gsr">says</b> Frank. “<b class="gsy">Use</b> the black bin.” He <b class="gsr">knows</b> all the rules, but his car <b class="gsr">is</b> very noisy!',
  leg:LEG("Pink = the other verbs in the story","Yellow = the instructions"),
  rule:"Start with the verb. To say no, start with don't + verb.",
  uses:[{n:"Do it",v:{s:[["Put","v"],["the bag","n"],["here","k"]]},u:"The verb goes first, with no -s and no to.",e:"[Use] the black bin."},
    {n:"Don't do it",v:{s:[["Don't","v"],["leave","v"],["it there","n"]]},u:"Don't goes before the verb.",e:"[Don’t leave] bags on the stairs."},
    {n:"Be polite",v:{ic:"🙏",cap:"**Please** close the door."},u:"Put please at the beginning or at the end.",e:"Please [close] the front door."}],
  pt:"Não deixe a sacola aqui = Don't leave the bag here",
  bad:["No put the bag here.",'<b class="gsy">Don\'t put</b> the bag here.'],
  tip:'In Portuguese, “não” is one word before the verb. In an English instruction, use <b class="gsy">don\'t</b>, not no: <b class="gsy">Don\'t open</b> it.',
  qs:[["___ the window, please. It's cold.",["Close","Closes","To close"]],
      ["___ leave your shoes on the stairs.",["Don't","No","Not"]],
      ["Which bin is right for your bag in the story?",["The black bin.","The blue bin.","The brown bin."]]],
  ptx:{rule:"Comece com o verbo. Para dizer o que não fazer, comece com don't + verbo.",n:["Faça","Não faça","Seja gentil"],u:["O verbo vem primeiro, sem -s e sem to.","Don't vem antes do verbo.","Use please no começo ou no fim da frase."],note:[null,null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = as instruções</span></div>',
    tip:'Em português, basta “não” antes do verbo. Numa instrução em inglês, use <b class="gsy">don\'t</b>, e não no: <b class="gsy">Don\'t open</b> it.'}};
if(typeof PTX_LS!=="undefined"){PTX_LS["lv-neigh"]={
 l1:{sit:{t:"Uma vizinha na escada"},convQs:[["Sobre o que é a conversa?",["As pessoas do seu prédio.","Os cômodos do seu apartamento novo.","As regras do seu prédio novo."],null],["O cachorro na escada é da Joan.",["Falso","Verdadeiro","O texto não diz"],null],["Quem é a Ella?",["A filha da Lucy.","A irmã da Lucy.","A filha da Joan."],null],["Por que você pede desculpas à Joan?",["O carro é do marido dela.","O carro é do Sr. Evans.","A cor é muito feia."],null]]},
 l2:{sit:{t:"A lixeira errada"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: escreva para um vizinho novo",warm:[[null,null,null],[null,null,null],[null,null,null]],convQs:[["Por que o Frank fala com você?",["Ele quer explicar as regras.","Ele quer vender o carro velho dele para você.","Ele precisa de ajuda com as sacolas pesadas."],null],["Você tem um jornal velho. Qual é a lixeira certa?",["A lixeira azul.","A lixeira preta.","A lixeira marrom."],null],["Quando as pessoas levam o lixo para fora?",["Na segunda à noite.","Na terça de manhã.","Na terça à noite."],null],["O Frank gosta do som do carro dele.",["Verdadeiro","Falso","O texto não diz"],null]],
  prac:[[null,null,null],[null,null,null],[null,null,null],["Qual frase diz às pessoas para não usar o elevador?",null,null],[null,null,null],[null,null,null]],
  cans:{0:"Eu sei dizer a alguém o que fazer: Put the bottles in the brown bin.",1:"Eu sei dizer a alguém o que não fazer: Don't leave bags on the stairs.",2:"Eu sei dar uma instrução com gentileza: Please close the front door."}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof PTX_CAN!=="undefined")PTX_CAN["lv-neigh"]="Eu consigo falar dos meus vizinhos e entender as regras de um prédio.";
if(typeof LESSON_GAME!=="undefined"){LESSON_GAME["lv-neigh"]=["hoops","cross"]}
