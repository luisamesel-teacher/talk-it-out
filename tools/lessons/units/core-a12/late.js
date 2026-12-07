/* a1-2 · Lessons 4 and 5: the slides tell THIS lesson's conversation */
(function(){
 var F="Adverbs of frequency and word order",W="Like + -ing · want + to",G=GSL["a1-2"],P=GSPTX["a1-2"],
  up=function(t,o){Object.assign(G[t],o)},pt=function(t,o){Object.assign(P[t],o);if(G[t].ptx&&G[t].ptx!==P[t])Object.assign(G[t].ptx,o)},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 up(F,{story:'Owen <b class="gsr">asks</b> about Ana\'s habits. She <b class="gsy">always</b> <b class="gsr">walks</b> from the bus stop to work. She <b class="gsy">sometimes</b> <b class="gsr">runs</b> for the bus. In the morning, she<b class="gsr">\'s</b> <b class="gsy">often</b> tired.',
  leg:leg("Pink = the verb","Yellow = how often: always, sometimes, often"),
  vis:'<div role="img" aria-label="How often: Ana always walks to work, Ana sometimes runs, Ana is often tired" class="gsvis"><span style="color:var(--muted)">Ana</span><b class="gsy">always</b><span>🚶‍♀️ walks to work</span><span style="color:var(--muted)">Ana</span><b class="gsy">sometimes</b><span>🏃‍♀️ runs for the bus</span><span style="color:var(--muted)">Ana is</span><b class="gsy">often</b><span>😴 tired</span></div>',
  bad:["I go always to the gym.",'I <b class="gsy">always go</b> to the gym.'],
  tip:'The word goes before most verbs but after <b class="gsy">be</b>: I <b class="gsy">always</b> walk to work, and I\'m <b class="gsy">often</b> tired.',
  qs:[["I ___ tea in the evening.",["always drink","drink always","always drinks"]],["They ___ tired on Mondays.",["are often","often","often have"]],["What does Ana do every day in the story?",["She walks.","She runs.","She sleeps at work."]]]});
 G[F].uses[0].u="Ask with How often…? Always = 100%. Never = 0%.";
 G[F].uses[0].e="How often do you run? I **sometimes** [run].";
 G[F].uses[1].e="My mum **never** [goes] to bed late.";
 G[F].uses[2].e="My neighbour [is] **always** at home.";
 pt(F,{u:["Pergunte com How often…? Always = 100%. Never = 0%.",P[F].u[1],P[F].u[2]],
  leg:leg("Rosa = o verbo","Amarelo = com que frequência: always, sometimes, often"),
  tip:'A palavra vem antes da maioria dos verbos, mas depois de <b class="gsy">be</b>: I <b class="gsy">always</b> walk to work, and I\'m <b class="gsy">often</b> tired.'});
 up(W,{story:'Hannah <b class="gsy">loves going</b> to the beach, but she <b class="gsy">hates cooking</b>. Ana <b class="gsr">makes</b> cheese bread, and Hannah <b class="gsy">wants to try</b> it. Ana <b class="gsr">asks</b>: “Do you <b class="gsy">want to meet</b> on Saturday?”',
  vis:'<div role="img" aria-label="like, love, enjoy and hate take -ing; want and need take to" class="gsvis"><span style="color:var(--muted)">like, love, enjoy, hate</span><b class="gsy">+ -ing</b><span>❤️ cooking</span><span style="color:var(--muted)">want, need</span><b class="gsy">+ to</b><span>🌳 to meet</span></div>',
  rule:"After like, love, enjoy and hate, use -ing. After want and need, use to + verb.",
  bad:["I want learn Portuguese.",'I want <b class="gsy">to learn</b> Portuguese.'],
  tip:'In English, say <b class="gsy">to</b> after want and need: I want <b class="gsy">to</b> learn. After like, use no “of”: I like cook<b class="gsy">ing</b>.',
  qs:[["My kids love ___ games.",["playing","play","to playing"]],["I need ___ my English.",["to practise","practise","practising"]],["What does Hannah hate doing?",["Cooking.","Eating.","Walking."]]]});
 G[W].uses[0].e="My son [loves] **playing** football.";
 G[W].uses[1].n="want · need + to";G[W].uses[1].e="We [need] **to go** home.";
 pt(W,{rule:"Depois de like, love, enjoy e hate, use -ing. Depois de want e need, use to + verbo.",n:[P[W].n[0],"want · need + to",P[W].n[2]],
  tip:'Em português dizemos “quero aprender”. Em inglês, want e need pedem <b class="gsy">to</b>: I want <b class="gsy">to</b> learn. E like não tem “de”: I like cook<b class="gsy">ing</b>.'});
 var V=GOALV_GS.travel["a1-2"];
 V[F]={story:'Oscar <b class="gsr">asks</b> about Ana\'s travel habits. She <b class="gsy">usually</b> <b class="gsr">goes</b> to the beach. She <b class="gsy">never</b> <b class="gsr">says</b> no to food. She <b class="gsr">walks</b> every day, so her feet <b class="gsr">are</b> <b class="gsy">always</b> tired!',
  leg:leg("Pink = the verb","Yellow = how often: usually, never, always"),ptx:{leg:leg("Rosa = o verbo","Amarelo = com que frequência: usually, never, always")},
  rep:[["Ana always walks to work, Ana sometimes runs, Ana is often tired","Ana usually goes to the beach, Ana never says no to food, her feet are always tired"],['<b class="gsy">always</b><span>🚶‍♀️ walks to work</span>','<b class="gsy">usually</b><span>🏖️ goes to the beach</span>'],['<b class="gsy">sometimes</b><span>🏃‍♀️ runs for the bus</span>','<b class="gsy">never</b><span>🍽️ says no to food</span>'],['<span style="color:var(--muted)">Ana is</span><b class="gsy">often</b><span>😴 tired</span>','<span style="color:var(--muted)">her feet are</span><b class="gsy">always</b><span>🦶 tired</span>']],
  bad:["I travel always by bus.",'I <b class="gsy">always travel</b> by bus.'],
  qs:[["We ___ tours on holiday.",["always take","take always","always takes"]],["The buses ___ full in summer.",["are often","often","often have"]],["Where does Ana go on most holidays?",["To the beach.","To a museum.","To a food shop."]]]};
 V[W]={story:'Ana <b class="gsy">enjoys walking</b> in the park in the morning, but Nina <b class="gsy">hates getting up</b> early. Ana <b class="gsy">wants to see</b> a musical. The cheap tickets <b class="gsr">are</b> at nine, so Nina <b class="gsy">needs to get up</b> at eight!',
  rep:[["❤️ cooking","❤️ walking"],["🌳 to meet","🎭 to see a musical"]],
  bad:["I want see a musical.",'I want <b class="gsy">to see</b> a musical.'],
  qs:[["I love ___ new places.",["visiting","visit","to visiting"]],["We need ___ a map.",["to buy","buy","buying"]],["What does Nina hate doing?",["Getting up early.","Going to the park.","Seeing musicals."]]]};
})();
Object.assign(PTX_LS["a1-2"],{
 l4:{sit:{t:"Uma academia nova"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: preencha a ficha da academia",
  warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
  convQs:[["O que o Owen faz nesta conversa?",["Ele pergunta sobre os seus hábitos.","Ele testa o seu inglês.","Ele mostra a academia para você."],null],["“I sometimes run for the bus” quer dizer…",["Eu corro quando estou atrasada.","Eu corro toda manhã.","Eu corro até o trabalho, sem ônibus."],null],["Você vai para a cama cedo.",["Falso","Verdadeiro","O texto não diz"],null],["Por que a sua garrafa de água está sempre cheia?",["Eu não bebo a minha água.","Eu bebo muita água.","Eu só gosto de água gelada."],null]],
  prac:[[null,null,null],[null,null,null],[null,null,null],[null,null,null],["Qual frase está certa?",null,null],[null,null,null],[null,null,null]]},
 l5:{sit:{t:"Uma parceira de idiomas"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: escreva para o seu parceiro de idiomas",
  warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
  convQs:[["Sobre o que você e a Hannah conversam?",["O tempo livre de vocês e um plano.","O trabalho e a casa de vocês.","Uma receita e um restaurante."],null],["Por que a Hannah é uma boa parceira para você?",["Ela fala inglês.","Ela gosta de cozinhar.","Ela trabalha numa escola."],null],["“My toast is always black!” O que a Hannah quer dizer?",["Eu cozinho mal.","Eu gosto de pão escuro.","Eu como torrada todo dia."],null],["No sábado, você e a Hannah comem no seu apartamento.",["Falso","Verdadeiro","O texto não diz"],null]],
  prac:[[null,null,null],[null,null,null],[null,null,null],[null,null,null],["Qual frase está certa?",null,null],[null,null,null],[null,null,null]]}});
Object.assign(GOALV_PT.travel["a1-2"],{
 l4:{sit:{t:"O passeio certo para você"},who:"guia de turismo",lab:{prodStep:"Sua vez: preencha a ficha do passeio"},
  warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
  convQs:[["O que o Oscar faz nesta conversa?",["Ele encontra um passeio para você.","Ele mostra um museu para você.","Ele faz o almoço para você."],null],["“My feet are always tired!” Por quê?",["Eu caminho muito.","Os meus sapatos são velhos.","Eu trabalho todo dia."],null],["“I never say no to food” quer dizer…",["Eu sempre experimento pratos novos.","Eu não gosto de pratos novos.","Eu nunca como num passeio."],null],["O Oscar trabalha no passeio dos mercados.",["Verdadeiro","Falso","O texto não diz"],null]],
  prac:[[null,null,null],[null,null,null],[null,null,null],[null,null,null],["Qual frase está certa?",null,null],[null,null,null],[null,null,null]]},
 l5:{sit:{t:"Um dia livre em Londres"},who:"colega de quarto",lab:{prodStep:"Sua vez: planeje um dia livre"},
  warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
  convQs:[["O que você e a Nina fazem nesta conversa?",["Vocês fazem um plano para amanhã.","Vocês falam das famílias de vocês.","Vocês compram ingressos para um musical."],null],["Você tem uma filha ou um filho.",["Verdadeiro","Falso","O texto não diz"],null],["“You're always in bed at ten” quer dizer que a Nina…",["acorda tarde","trabalha à noite","fica doente muitas vezes"],null],["Por que a Nina diz “Oh no!”?",["Ela odeia acordar cedo.","Ela não gosta de musicais.","Ela não tem ingresso."],null]],
  prac:[[null,null,null],[null,null,null],[null,null,null],[null,null,null],["Qual frase está certa?",null,null],[null,null,null],[null,null,null]]}});
if(typeof PTX_WHO!=="undefined")Object.assign(PTX_WHO,{"Coach":"treinador","Tour guide":"guia de turismo","Roommate":"colega de quarto"});
if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
LESSON_GAME["a1-2"][3]="race";LESSON_GAME["a1-2"][4]="hoops";
