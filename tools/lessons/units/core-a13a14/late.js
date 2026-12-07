/* A1 · Around town, Lesson 4 (can) and Food & shopping, Lesson 4 (articles): slides, Portuguese and games */
(function(){
 var leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  set=function(id,t,D,X){var G=GSL[id][t];Object.assign(G,D);G.ptx=Object.assign({},G.ptx,X);if(typeof GSPTX!=="undefined"&&GSPTX[id])GSPTX[id][t]=G.ptx},
  pt=function(id,t){return GR[id].pts.filter(function(p){return p.t===t})[0]};
 /* ---- can ---- */
 set("a1-3","Can",{
  story:'Ana <b class="gsr">wants</b> ideas for the weekend. “You <b class="gsy">can use</b> a free bike,” Grace <b class="gsr">says</b>. “But I <b class="gsy">can\'t ride</b> a bike!” “There<b class="gsr">\'s</b> a class. My grandad <b class="gsr">is</b> the teacher, and he <b class="gsy">can ride</b> with no hands!”',
  leg:leg("Pink = the other verbs in the story","Yellow = can + verb"),
  vis:'<div role="img" aria-label="can and can\'t plus a verb with no to: possibility, ability and permission" class="gsvis"><span style="color:var(--muted)">✅ possible</span><b class="gsy">can</b><span>use a free bike</span><span style="color:var(--muted)">❌ not able</span><b class="gsy">can\'t</b><span>ride a bike</span><span style="color:var(--muted)">🙋 is it OK?</span><b class="gsy">Can I</b><span>take photos?</span></div>',
  rule:"Use can + verb for ability, possibility and permission. Can is the same for everyone.",
  uses:[{n:"Ability",v:{s:[["He","n"],["can","k"],["ride","v"],["a bike","n"]],note:"no to, no -s"},u:"Say what a person knows how to do.",e:"My grandad [can ride] a bike."},
   {n:"Possibility",v:{s:[["You","n"],["can't","k"],["swim","v"],["here","n"]],note:"negative: can't"},u:"Say what is possible or not in a place.",e:"You [can visit] the museum on Saturday."},
   {n:"Permission",v:{s:[["Can","k"],["I","n"],["take","v"],["photos?","n"]],note:"can goes first"},u:"Ask if something is OK.",e:"[Can] I [take] photos? — Yes, you [can]."}],
  pt:"Eu sei nadar = I can swim · Posso tirar fotos? = Can I take photos?",
  bad:["He can to ride a bike.",'He <b class="gsy">can ride</b> a bike.'],
  tip:'After <b class="gsy">can</b>, use the verb with no to and no -s: He <b class="gsy">can ride</b> a bike.',
  form:['He <b class="gsy">can ride</b> a bike.','+ can + verb (no to)','<b class="gsy">Can</b> I take photos?','? can goes first'],
  ex:['You <b class="gsy">can</b> visit the museum.','I <b class="gsy">can\'t</b> ride a bike.'],
  qs:[["You can ___ the museum on Saturday.",["visit","to visit","visiting"]],
      ["“Can I take photos?” — “Yes, ___.”",["you can","you do","you take"]],
      ["What is Ana's problem in the story?",["She can't ride a bike.","She can't find a bike.","She can't go to the class."]]]},
 {rule:"Use can + verbo para habilidade, possibilidade e permissão. Can é igual para todas as pessoas.",
  n:["Habilidade","Possibilidade","Permissão"],
  u:["Diga o que uma pessoa sabe fazer.","Diga o que é possível ou não num lugar.","Pergunte se pode fazer alguma coisa."],
  note:["sem to e sem -s","negativa: can't","can vem primeiro"],cap:[null,null,null],
  leg:leg("Rosa = os outros verbos da história","Amarelo = can + verbo"),
  tip:'Depois de <b class="gsy">can</b>, use o verbo sem to e sem -s: He <b class="gsy">can ride</b> a bike.'});
 var c=pt("a1-3","Can");if(c){c.use="Use can for ability, possibility and permission.";c.pt="Use can para habilidade (eu sei), possibilidade (dá para) e permissão (posso). Can é igual para todas as pessoas, e o verbo seguinte vem sem to.";c.form=[["+","She can swim."],["−","I can't drive."],["?","Can I take photos here?"],["Short answers","Yes, you can. No, you can't."]];c.ex=["You can visit the museum on Saturday.","I can't ride a bike."]}
 GOALV_GS.travel["a1-3"]["Can"]={
  story:'Ana, Jake and Lia <b class="gsr">want</b> a boat. “<b class="gsy">Can</b> you all <b class="gsy">swim</b>?” Harry <b class="gsr">asks</b>. “Jake <b class="gsy">can\'t swim</b>,” Ana <b class="gsr">says</b>. “No problem. He <b class="gsy">can wear</b> this life jacket.” Lia <b class="gsy">can row</b> very well.',
  rep:[["use a free bike","wear a life jacket"],["<span>ride a bike</span>","<span>swim</span>"],["take photos?","eat here?"]],
  bad:["Lia can to row.",'Lia <b class="gsy">can row</b>.'],
  pt:"A Lia sabe nadar = Lia can swim · Podemos comer aqui? = Can we eat here?",
  uses:[{n:"Ability",v:{s:[["She","n"],["can","k"],["row","v"],["very well","n"]],note:"no to, no -s"},u:"Say what a person knows how to do.",e:"Lia [can row] very well."},
   {n:"Possibility",v:{s:[["You","n"],["can't","k"],["swim","v"],["here","n"]],note:"negative: can't"},u:"Say what is possible or not in a place.",e:"You [can have] a picnic in the park."},
   {n:"Permission",v:{s:[["Can","k"],["we","n"],["eat","v"],["here?","n"]],note:"can goes first"},u:"Ask if something is OK.",e:"[Can] we [eat] here? — Yes, you [can]."}],
  tip:'After <b class="gsy">can</b>, use the verb with no to and no -s: Lia <b class="gsy">can row</b> a boat.',
  ptx:{tip:'Depois de <b class="gsy">can</b>, use o verbo sem to e sem -s: Lia <b class="gsy">can row</b> a boat.'},
  qs:[["We can ___ a picnic in the park.",["have","to have","having"]],
      ["“Can we eat here?” — “Yes, ___.”",["you can","you do","you eat"]],
      ["Why is the life jacket for Jake?",["He can't swim.","He can't row.","He can't stand up."]]]};
 /* ---- articles ---- */
 var A="Articles: a / an, the or nothing";
 set("a1-4",A,{
  story:'Kate <b class="gsr">loves</b> chocolate. She <b class="gsr">has</b> <b class="gsy">a</b> pan and <b class="gsy">a</b> tin of condensed milk. She <b class="gsr">puts</b> <b class="gsy">the</b> milk in <b class="gsy">the</b> pan. Ana <b class="gsr">says</b>: “Now wait <b class="gsy">an</b> hour.” But Kate <b class="gsr">has</b> <b class="gsy">a</b> spoon…',
  leg:leg("Pink = the verbs in the story","Yellow = a / an (the first time) and the (we know which one)"),
  vis:'<div role="img" aria-label="a or an the first time, the when we know which one, no article for things in general" class="gsvis"><span style="color:var(--muted)">first time</span><b class="gsy">a / an</b><span>She has a pan.</span><span style="color:var(--muted)">we know which one</span><b class="gsy">the</b><span>The pan is hot.</span><span style="color:var(--muted)">in general</span><b class="gsy">—</b><span>She loves chocolate.</span></div>',
  rule:"Use a or an the first time. Use the when we know which one. Use nothing for things in general.",
  uses:[{n:"a / an → one, the first time",v:{two:[["a","a pan, a **u**niversity",0],["an","an **e**gg, an **h**our",1]]},u:"Use an before a vowel sound. Listen to the word.",e:"You [need] **a** pan and **an** egg."},
   {n:"the → we know which one",v:{s:[["the","k"],["pan on my table","n"]]},u:"You and I know which one it is.",e:"Put **the** egg in **the** pan."},
   {n:"Nothing → in general",v:{s:[["—","k"],["chocolate","n"]],note:"no article"},u:"You mean all chocolate, not one special chocolate.",e:"I [love] chocolate."}],
  form:['<b class="gsy">a</b> pan → <b class="gsy">the</b> pan','first time → we know it','I love chocolate.','in general: no article'],
  ex:['I have <b class="gsy">a</b> pan. <b class="gsy">The</b> pan is hot.','I love chocolate.'],
  pt:"A vida é boa = Life is good · Eu amo chocolate = I love chocolate",
  bad:["The life is good.",'<b class="gsy">Life</b> is good.'],
  tip:'In Portuguese we say “a vida”. In English, things in general have no article: <b class="gsy">Life</b> is good.',
  qs:[["Wait ___ hour, and then open the fridge.",["an","a","any"]],
      ["Which sentence is right?",["Life is good in my city.","The life is good in my city.","A life is good in my city."]],
      ["Where is the milk in the story?",["In the pan.","In the fridge.","On a plate."]]]},
 {rule:"Use a ou an na primeira vez. Use the quando sabemos qual é. Não use nada para coisas em geral.",
  n:["a / an → uma coisa, a primeira vez","the → sabemos qual é","Nada → em geral"],
  u:["Use an antes de som de vogal. Escute a palavra.","Você e eu sabemos qual é.","Você fala de todo chocolate, não de um chocolate específico."],
  note:[null,null,"sem artigo"],
  leg:leg("Rosa = os verbos da história","Amarelo = a / an (a primeira vez) e the (sabemos qual é)"),
  tip:'Em português dizemos “a vida”. Em inglês, as coisas em geral não têm artigo: <b class="gsy">Life</b> is good.'});
 var a=pt("a1-4",A);if(a){a.form=[["a / an","I have a sandwich and an apple."],["the","The apple is for you."],["no article","I love music. Life is beautiful."],["countries, cities, meals","She has lunch in Rio."],["ready phrases","I go to bed at ten."]];a.ex=["I have a sandwich and an apple. The apple is for you.","I love music, but I don't like the music in this café."]}
 GOALV_GS.travel["a1-4"][A]={
  story:'Nina <b class="gsr">loves</b> cheese. Ana <b class="gsr">needs</b> <b class="gsy">a</b> bowl and <b class="gsy">an</b> egg for <b class="gsy">a</b> Brazilian snack. Nina <b class="gsr">puts</b> <b class="gsy">the</b> egg in <b class="gsy">the</b> bowl. Then Lia <b class="gsr">comes</b> to <b class="gsy">the</b> kitchen with <b class="gsy">a</b> big plate!',
  rep:[["She has a pan.","I need a bowl."],["The pan is hot.","The bowl is big."],["She loves chocolate.","I love cheese."]],
  uses:[{n:"a / an → one, the first time",v:{two:[["a","a bowl, a **u**niversity",0],["an","an **e**gg, an **h**our",1]]},u:"Use an before a vowel sound. Listen to the word.",e:"I [need] **a** bowl and **an** egg."},
   {n:"the → we know which one",v:{s:[["the","k"],["bowl on the table","n"]]},u:"You and I know which one it is.",e:"Put **the** egg in **the** bowl."},
   {n:"Nothing → in general",v:{s:[["—","k"],["cheese","n"]],note:"no article"},u:"You mean all cheese, not one special cheese.",e:"I [love] cheese."}],
  pt:"A vida é boa = Life is good · Eu amo queijo = I love cheese",
  ptx:{u:["Use an antes de som de vogal. Escute a palavra.","Você e eu sabemos qual é.","Você fala de todo queijo, não de um queijo específico."]},
  qs:[["The tour starts in ___ hour.",["an","a","any"]],
      ["Which sentence is right?",["Life is good on holiday.","The life is good on holiday.","A life is good on holiday."]],
      ["Where is the egg in the story?",["In the bowl.","In the fridge.","On a plate."]]]};
})();
PTX_LS["a1-3"].l4={sit:{t:"Um fim de semana livre"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: ajude um visitante",
 nuX:[{t:"Expressões úteis: no balcão de informações",use:"Use estas frases prontas para pedir ideias e conferir as regras num lugar novo.",form:["Ideias","Regras","Preço"]}],
 warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
 convQs:[["Por que você fala com a Grace?",["Você quer ideias para os seus dias livres.","Você quer comprar um ingresso para o museu.","Você quer comprar uma bicicleta nova."],null],
  ["Qual mensagem sobre o museu está certa?",["É grátis no sábado. Nada de comida!","É grátis no sábado. Nada de fotos!","É grátis todo dia. Nada de comida!"],null],
  ["Por que os cachorros não podem entrar no lago?",["Não é bom para os patos.","É muito frio para os cachorros.","É só para crianças pequenas."],null],
  ["O avô da Grace anda muito bem de bicicleta.",["Verdadeiro","Falso","O texto não diz"],null]],
 prac:[[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null]]};
PTX_LS["a1-4"].l4={sit:{t:"Uma receita brasileira por vídeo"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: passe uma receita",
 nuX:[{t:"Expressões úteis: explicar uma receita",use:"Use estas frases prontas para explicar uma receita a um amigo.",form:["Antes","Passos","Tempo"]}],
 warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
 convQs:[["O que acontece nesta chamada?",["A Kate aprende a fazer um doce.","A Kate pergunta sobre uma festa.","A Kate ensina a melhor receita dela."],null],
  ["A Kate conhece muito bem este doce.",["Falso","Verdadeiro","O texto não diz"],null],
  ["Por que a Kate diz “My poor arm!”?",["Dez minutos é muito tempo.","A panela está muito quente.","A colher é muito grande."],null],
  ["O que a Kate quer fazer no final?",["Comer direto da panela agora.","Fazer muitas bolinhas.","Colocar a panela na geladeira."],null]],
 prac:[[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null]]};
GOALV_PT.travel["a1-3"].l4={sit:{t:"Um barco no lago"},who:"atendente",lab:{prodStep:"Sua vez: combine um passeio"},
 warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
 convQs:[["O que você e os seus amigos querem fazer?",["Passear na água.","Fazer uma aula de natação.","Comprar um barco pequeno."],null],
  ["Qual é a regra no barco?",["Fiquem sentados o tempo todo.","Comam antes de entrar.","Vão em duas pessoas só."],null],
  ["Todo mundo do seu grupo sabe nadar.",["Falso","Verdadeiro","O texto não diz"],null],
  ["O que você quer fazer no barco?",["Relaxar e comer alguma coisa.","Remar com a Lia.","Nadar ao lado do barco."],null]],
 prac:[[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null]]};
GOALV_PT.travel["a1-4"].l4={sit:{t:"Cozinhando com a Nina"},who:"colega de quarto",lab:{prodStep:"Sua vez: cozinhe para o hostel"},
 warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
 convQs:[["O que você e a Nina fazem?",["Vocês fazem um lanche juntas.","Vocês compram comida para o jantar.","Vocês limpam a cozinha."],null],
  ["Você não tem queijo para o lanche.",["Falso","Verdadeiro","O texto não diz"],null],
  ["Por que a Nina diz “Look at my hands!”?",["Agora elas não estão limpas.","Elas estão muito frias.","Elas são muito pequenas."],null],
  ["Por que a Lia está na porta?",["Ela quer comer com vocês.","Ela quer lavar o prato dela.","Ela quer fazer chá."],null]],
 prac:[[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null]]};
if(typeof PTX_WHO!=="undefined"){PTX_WHO.Assistant=PTX_WHO.Assistant||"atendente";PTX_WHO.Roommate=PTX_WHO.Roommate||"colega de quarto"}
if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
LESSON_GAME["a1-3"][3]="tennis";LESSON_GAME["a1-4"][3]="race";
