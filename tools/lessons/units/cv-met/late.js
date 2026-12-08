/* A2 · How we met: slide decks, Portuguese layer, lesson games */
(function(){
 var id="cv-met",A="Friends and family: What's he like?",Q="The scene of a story: It was raining, and I was waiting",
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[id]={};
 GSL[id][A]={
  story:'Iris <b class="gsr">sees</b> the photos on your fridge. Aunt Vera <b class="gsr">is</b> the woman <b class="gsy">with short grey hair</b>. “<b class="gsy">What\'s she like?</b>” “<b class="gsy">She\'s funny</b>.” Then Iris <b class="gsr">sees</b> Owen. “<b class="gsy">What\'s he like?</b>” “<b class="gsy">He\'s kind</b>.” Iris <b class="gsr">smiles</b>!',
  leg:leg("Pink = the other verbs in the story","Yellow = how you describe a person"),
  rule:"What's he like? is about personality. What does he look like? is about appearance.",
  uses:[{n:"Personality",v:{two:[["What’s he like?","He**’s** kind.",1],["What does he like?","He **likes** cooking.",0]],note:""},u:"Answer with be. The second question is about things he enjoys.",e:"**What’s** your aunt **like**? She[’s] really funny."},
   {n:"Appearance",v:{s:[["What does","k"],["he","n"],["look like?","k"]]},u:"Ask about the body, the hair and the face.",e:"**What does** your dad **look like**? He[’s] short."},
   {n:"Who’s who in a photo",v:{two:[["hair, beard, glasses","**with** a beard",1],["clothes","**in** a green hat",1]]},u:"Use with for hair. Use in for clothes.",e:"Lola [is] the girl **in** the green hat."}],
  pt:"Como ele é? = What's he like? · Como ele é fisicamente? = What does he look like? · Do que ele gosta? = What does he like?",
  bad:["How is your cousin like?",'<b class="gsy">What\'s</b> your cousin <b class="gsy">like</b>?'],
  tip:'Portuguese has one question: “Como ele é?”. English has two. <b class="gsy">What\'s he like?</b> He\'s kind. <b class="gsy">What does he look like?</b> He\'s short.',
  qs:[["What ___ your grandma like? — She's calm and kind.",["is","does","has"]],["Nico is the boy ___ the red cap.",["in","on","of"]],["What does Iris ask about Owen in the story?",["His personality.","His hair and face.","His favourite food."]]],
  ptx:{rule:"What's he like? é sobre o jeito da pessoa. What does he look like? é sobre a aparência.",n:["O jeito da pessoa","A aparência","Quem é quem numa foto"],u:["Responda com be. A segunda pergunta é sobre as coisas de que ele gosta.","Pergunte sobre o corpo, o cabelo e o rosto.","Para cabelo, use with. Para roupa, use in."],note:[null,null,null],two:[null,null,["cabelo, barba, óculos","roupa"]],
   leg:leg("Rosa = os outros verbos da história","Amarelo = como você descreve uma pessoa"),
   tip:'Em português, uma pergunta serve para tudo: “Como ele é?”. Em inglês são duas. <b class="gsy">What\'s he like?</b> He\'s kind. <b class="gsy">What does he look like?</b> He\'s short.'}};
 GSL[id][Q]={
  story:'It <b class="gsy">was raining</b>, and you <b class="gsy">were waiting</b> for the bus. A woman <b class="gsy">was holding</b> a yellow umbrella. You <b class="gsr">knew</b> that umbrella! Then a lorry <b class="gsr">went</b> past, and you both <b class="gsr">got</b> wet. That <b class="gsr">was</b> the day you <b class="gsr">met</b> Iris.',
  tl:{aria:"Timeline: you were waiting for the bus in the rain when a lorry went past",real:[{x:360,t:"18:10",lab:"went",rest:" past",sub:"it happened"}],spans:[{x1:150,x2:520,y:130,w:9}],ghost:[],boxes:[{x1:8,x2:300,to:200,l:['It <tspan class="gsy">was raining</tspan>.','You <tspan class="gsy">were waiting</tspan>…']},{x1:330,x2:632,to:470,l:['…when a lorry','<tspan class="gsr">went</tspan> past!']}],arrow:null,now:575},
  vrows:[{t:"18:00",k:"real",tx:'It <b class="gsy">was raining</b>. You <b class="gsy">were waiting</b>…'},{t:"18:10",k:"real",tx:'…when a lorry <b class="gsr">went</b> past!'}],
  leg:leg("Pink = what happened: past simple","Yellow = the scene: was / were + -ing"),
  rule:"The scene: was / were + -ing. What happened: past simple.",
  uses:[{n:"The scene",v:{ic:"🌧️🚏",cap:"**was raining**, **was waiting**"},u:"The weather, the place and what people were doing.",e:"It [was raining], and I [was waiting] for the bus."},
   {n:"What happened",v:{t:{d:[[50,"saw","o"],[115,"laughed","o"],[180,"talked","o"]]}},u:"The story moves with the past simple.",e:"We [missed] the bus, and we [had] coffee."},
   {n:"In the middle",v:{t:{sp:[[50,180,"was looking","y",72]],d:[[130,"went past","o"]]}},u:"Something happened in the middle of the scene: when.",e:"I [was looking] at it **when** a lorry [went] past."}],
  pt:"estava chovendo = it was raining · eu estava esperando = I was waiting · um caminhão passou = a lorry went past",
  bad:["Was raining, and I was wait for the bus.",'It <b class="gsy">was raining</b>, and I <b class="gsy">was waiting</b> for the bus.'],
  tip:'Paint the picture first: <b class="gsy">It was raining</b>. In Portuguese, “Estava chovendo” has no subject. In English, the weather always needs <b class="gsy">it</b>.',
  qs:[["The sun ___, and children were playing on the beach.",["was shining","were shining","shining"]],["I was looking at the map when a woman ___ me.",["helped","was help","helping"]],["What was the woman doing in the story?",["Holding an umbrella.","Driving a lorry.","Getting on a bus."]]],
  ptx:{rule:"A cena: was / were + -ing. O que aconteceu: past simple.",n:["A cena","O que aconteceu","No meio da cena"],u:["O tempo, o lugar e o que as pessoas estavam fazendo.","A história anda com o past simple.","Uma coisa aconteceu no meio da cena: when."],note:[null,null,null],cap:["**was raining**, **was waiting**",null,null],
   leg:leg("Rosa = o que aconteceu: past simple","Amarelo = a cena: was / were + -ing"),
   tip:'Primeiro pinte o quadro: <b class="gsy">It was raining</b>. Em português, “Estava chovendo” não tem sujeito. Em inglês, o tempo sempre precisa de <b class="gsy">it</b>.'}};
 GXWHY[id]=[{x:["How is he like?","What he is like?"],pt:["[Como] ele [é]?","[Do que] ele [gosta]?"],en:["[What's] he [like]?","[What does] he [like]?"],tip:"Para o jeito da pessoa, pergunte What's he like?"},
  {x:["was raining (sem it)","I was wait"],pt:["[Estava chovendo].","Eu [estava esperando]."],en:["[It was raining].","I [was waiting]."],tip:"A cena usa was ou were + -ing, e o tempo sempre precisa de it."}];
 PTX_CAN[id]="Eu consigo descrever os meus amigos e a minha família e contar como conheci alguém.";
 PTX_LS[id]={
 l1:{sit:{t:"As fotos na sua geladeira"},convQs:[
  ["O que você e a Iris estão fazendo?",["Falando das pessoas que ela vai conhecer.","Escolhendo fotos para um presente de família.","Planejando a comida de um almoço de família."],"A Iris vai ao almoço da família e pergunta sobre as pessoas das fotos."],
  ["O que a Iris descobre sobre a tia Vera?",["O rosto dela dá a ideia errada.","Ela não gosta de fotos.","Ela é mais velha do que parece."],"A Vera parece séria na foto, mas conta piada o dia inteiro."],
  ["Por que a Iris não vê o seu pai nas fotos?",["Ele é o fotógrafo.","Ele tem vergonha de câmera.","Ele está ocupado no sábado."],"É sempre ele que tira as fotos, então não aparece nelas."],
  ["O Owen quer saber mais sobre a Iris.",["Verdadeiro","Falso","O texto não diz"],"Ele viu a foto dela e fez as mesmas perguntas: What's she like?"]]},
 l2:{sit:{t:"O guarda-chuva amarelo"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"A cena de uma história: It was raining, and I was waiting",prodStep:"Sua vez: como nos conhecemos",
  nuX:[{t:"Expressões úteis: como nos conhecemos",use:"Use estas frases para falar da primeira vez que você viu um amigo.",form:["Pergunte a um amigo","Diga onde","Diga quando","O que aconteceu depois"]}],
  warm:[[null,null,"Para o jeito da pessoa, pergunte What's she like?"],[null,null,"Para roupa, use in: the man in the black shirt."],["“What does your sister look like?” Qual é a melhor resposta?",null,"What does she look like? pergunta sobre a aparência."],[null,null,"Para o jeito da pessoa, use be: He is generous."]],
  convQs:[
  ["Sobre o que é a conversa?",["O dia em que duas pessoas ficaram amigas.","Uma viagem de ônibus com tempo ruim.","Um presente de um primo."],"Você conta ao Owen como conheceu a Iris no ponto de ônibus."],
  ["Por que o guarda-chuva foi uma surpresa para você?",["Ele era seu de verdade.","Você não gostou da cor dele.","Você comprou um naquele dia."],"Você esqueceu o guarda-chuva num trem na semana anterior, e depois ele estava com a Iris."],
  ["O que você fez depois de perder o ônibus?",["Foi a um café com a Iris.","Foi a pé para casa com a Iris.","Esperou o próximo."],"Vocês tomaram um café juntos."],
  ["Por que o Owen já conhecia a história?",["Ele ouviu da Iris.","Ele estava no ponto de ônibus.","Ele viu você no trem."],"A Iris contou a história para ele cinco minutos antes."]],
  prac:[[null,null,"É a cena, então use was + -ing."],[null,null,"A batida na porta aconteceu no meio, então use o past simple."],[null,null,"Com my parents, use were + -ing."],[null,null,"Na pergunta, were vem antes de you."],["Qual frase começa uma história com a cena?",null,"A cena precisa de was ou were, e do verbo com -ing."],[null,null,"Depois de did, use o verbo na forma base: How did you meet?"],[null,null,"Para pessoas, use who: the woman who lives next door."]]}};
 LESSON_GAME[id]=["hoops","race"];
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
})();
