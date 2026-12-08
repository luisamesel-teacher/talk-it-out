GSL["tr-hotel"]={};
GSL["tr-hotel"]["I have a reservation"]={
  story:'You <b class="gsr">arrive</b> at the hotel. “<b class="gsy">I have a</b> reservation.” “Great! <b class="gsy">You have a</b> room on the second floor.” “Where<b class="gsr">\'s</b> the lift? <b class="gsy">I have a</b> very heavy suitcase.” “Oh… The lift <b class="gsr">is</b> broken. <b class="gsy">We have a</b> small problem!”',
  leg:LEG("Pink = the other verbs in the story","Yellow = who + have + a"),
  rule:"Use have to say what you have. For one thing, put a or an before it.",
  uses:[{n:"I, you, we, they",v:{s:[["I","k"],["have","v"],["a room","n"]],note:"✗ I has · ✗ Have a room"},u:"Say the person first. Then use have.",e:"[We have] a small problem."},
    {n:"One thing",v:{two:[["a","🧳 **a** suitcase",1],["an","☂️ **an** umbrella",1]]},u:"Use a. Before a vowel sound, use an.",e:"I [have a] reservation."},
    {n:"Two or more",v:{s:[["We","k"],["have","v"],["two bags","n"]],note:"✗ a bags · ✗ two bag"},u:"Don’t use a. Put -s on the thing.",e:"We [have two] bags."}],
  pt:"Tenho uma reserva = I have a reservation · Temos duas malas = We have two bags · Eles têm um quarto = They have a room",
  bad:["I have reservation.",'I <b class="gsy">have a</b> reservation.'],
  tip:'In Portuguese, you can say “tenho reserva” or “estou com uma reserva”. In English, say the person, <b class="gsy">have</b> and <b class="gsy">a</b>. I <b class="gsy">have a</b> reservation.',
  qs:[["My friends ___ a room next to the lift.",["have","has","are"]],
      ["Good morning! I have ___ for you.",["a letter","letter","an letter"]],
      ["What is the small problem in the story?",["The lift isn't OK.","The room isn't ready.","The suitcase isn't here."]]],
  ptx:{rule:"Use have para dizer o que você tem. Para uma coisa só, coloque a ou an antes dela.",n:["I, you, we, they","Uma coisa","Duas ou mais"],u:["Diga primeiro a pessoa. Depois, use have.","Use a. Antes de som de vogal, use an.","Não use a. Coloque -s no nome da coisa."],note:[null,null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = pessoa + have + a</span></div>',
    tip:'Em português dá para dizer “tenho reserva” ou “estou com uma reserva”. Em inglês, diga a pessoa, <b class="gsy">have</b> e <b class="gsy">a</b>. I <b class="gsy">have a</b> reservation.'}};
GSL["tr-hotel"]["Problems: There's no hot water"]={
  story:'You <b class="gsr">call</b> reception. “<b class="gsy">There\'s no</b> hot water.” Aoife <b class="gsr">asks</b>, “<b class="gsy">Is there a</b> red button on the wall?” “Yes, <b class="gsy">there is</b>.” Now the water <b class="gsr">is</b> hot! And <b class="gsy">there\'s a</b> yellow duck on your towel.',
  leg:LEG("Pink = the other verbs in the story","Yellow = there + is"),
  rule:"Use There's a for what is there, There's no for what isn't, and Is there to ask.",
  uses:[{n:"It is there",v:{s:[["There’s","v"],["a","k"],["fan.","n"]],note:"✗ Have a fan."},u:"There’s is short for there is.",e:"[There’s a] small fan in the wardrobe."},
    {n:"It isn't there",v:{s:[["There’s","v"],["no","k"],["towel.","n"]],note:"✗ There isn’t no towel."},u:"No is negative. One negative word is enough.",e:"[There’s no] hot water in the shower."},
    {n:"Ask",v:{s:[["Is","v"],["there","k"],["a fan?","n"]],note:"✗ Have a fan?"},u:"Put is first, like in “Is it open?”",e:"[Is there] a red button? Yes, [there is]."}],
  pt:"Tem um ventilador = There's a fan · Não tem água quente = There's no hot water · Tem ventilador? = Is there a fan?",
  bad:["Don't have hot water.",'<b class="gsy">There\'s no</b> hot water.'],
  tip:'In Portuguese, “tem” is for people and for places. In English, a person has things: I have a room. For a place, say <b class="gsy">There\'s</b>: <b class="gsy">There\'s</b> a fan in the room.',
  qs:[["It's hot! ___ no fan in here.",["There's","Have","There has"]],
      ["“Is there a garden?” — “Yes, ___.”",["there is","there's","it has"]],
      ["What is on the wall in the story?",["A red button.","A yellow duck.","A clean towel."]]],
  ptx:{rule:"Use There's a para o que tem, There's no para o que não tem e Is there para perguntar.",n:["Tem","Não tem","Perguntar"],u:["There’s é a forma curta de there is.","No já é negativo. Uma palavra negativa basta.","Coloque is no começo, como em “Is it open?”"],note:[null,null,null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = there + is</span></div>',
    tip:'Em português, “tem” serve para pessoas e para lugares. Em inglês, quem tem algo é a pessoa: I have a room. Para um lugar, diga <b class="gsy">There\'s</b>: <b class="gsy">There\'s</b> a fan in the room.'}};
GXWHY["tr-hotel"]=[{"x":["I have reservation","We're with a reservation"],"pt":["[Tenho] reserva.","[Estamos com] uma reserva."],"en":["I [have a] reservation.","We [have a] reservation."],"tip":"Diga a pessoa, have e a."},{"x":["Don't have hot water","Have a fan?"],"pt":["[Não tem] água quente.","[Tem] ventilador?"],"en":["[There's no] hot water.","[Is there] a fan?"],"tip":"O que tem ou não tem num lugar usa there + is."}];
if(typeof PTX_LS!=="undefined"){PTX_LS["tr-hotel"]={
 l1:{sit:{t:"Num hotel em Dublin"},convQs:[["Por que você está na recepção?",["É o primeiro dia da sua estadia.","É o último dia da sua estadia.","É o seu primeiro dia num emprego novo."],null],["Por que o seu passaporte é importante aqui?",["O seu nome está nele.","A chave do quarto está nele.","Ele é novo para esta viagem."],null],["Por que o segundo andar é um problema hoje?",["A escada é difícil com uma mala pesada.","Os quartos daquele andar estão quebrados.","O restaurante fica no primeiro andar."],null],["Você paga a mais pelo café da manhã.",["Falso","Verdadeiro","O texto não diz"],null]],
  textQs:[["Para que serve este cartão?",["Para ajudar os hóspedes no hotel.","Para vender quartos mais baratos.","Para mostrar o cardápio do restaurante."],null],["O seu avião é às 20h. Onde estão as suas malas às 15h?",["Numa sala especial do hotel.","No cofre do seu guarda-roupa.","Na academia do primeiro andar."],null],["“Dial 0” quer dizer…",["aperte zero no telefone","desça para o andar zero","pague zero pela ligação"],null]]},
 l2:{sit:{t:"Um problema no seu quarto de hotel"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: ligue para a recepção",warm:[[null,null,null],[null,null,null],["Qual frase está certa?",null,null]],convQs:[["Sobre o que é a ligação?",["Problemas pequenos do seu quarto.","O preço do seu quarto.","Um quarto diferente para hoje à noite."],null],["Por que a água está fria?",["O botão vermelho está desligado.","O chuveiro está quebrado.","O hotel é muito antigo."],null],["O seu quarto está quente, e o ventilador está na recepção.",["Falso","Verdadeiro","O texto não diz"],null],["O que é verdade sobre o pato?",["É um presente do hotel.","É um pássaro do jardim.","É um engano, e ele não é seu."],null]],prac:[[null,null,null],[null,null,null],["Qual frase está certa?",null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null]],cans:{0:"Eu sei dizer o que não tem no meu quarto: There's no hot water.",1:"Eu sei dizer o que tem no meu quarto: There's a small fan in the wardrobe.",2:"Eu sei perguntar o que tem num hotel: Is there a lift?"}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof CANPT!=="undefined")CANPT["I can check in at a hotel and say what I have."]="Eu sei fazer o check-in num hotel e dizer o que eu tenho.";
if(typeof LESSON_GAME!=="undefined")LESSON_GAME["tr-hotel"]=["race","duel"];
