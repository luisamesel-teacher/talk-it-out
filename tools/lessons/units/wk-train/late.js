/* A2 · Training day: slide decks, Portuguese layer, lesson games, Marker Hunt */
(function(){
 var id="wk-train",A="Work experience: Have you ever given a talk?",N="Checking a to-do list: just, already, yet",
  Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[id]={};
 GSL[id][A]={
  story:'Yasmin asks: “'+Y("Have")+' you ever '+Y("given")+' a talk at work?” You'+Y("'ve given")+' one. It '+R("was")+' last year, and you '+R("forgot")+' your words! Yasmin '+Y("has done")+' this course six times, because she\'s the teacher.',
  leg:leg("Pink = past simple: the story","Yellow = present perfect: your experience"),
  rule:"Use have or has + participle for your work experience. Use the past simple for the story.",
  uses:[{n:"Ask",v:{s:[["Have","v"],["you","n"],["ever","k"],["given…?","v"]]},u:"Ever asks about all your life until now.",e:"[Have] you **ever** [given] a talk?"},
   {n:"Say how many times",v:{two:[["✅ × 6","six **times**",1],["❌","**never**",1]]},u:"Give a number, or say never.",e:"I[’ve done] this course **six times**."},
   {n:"Then tell the story",v:{s:[["I’ve given one.","k"],["It was last year.","v"]],ar:1},u:"Change to the past simple for the details.",e:"I**’ve given** one talk. It [was] last year."}],
  pt:"Você já fez uma apresentação? = Have you ever given a talk? · Já fiz seis vezes = I've done it six times",
  bad:["Have you ever gave a talk?",'Have you ever '+Y("given")+' a talk?'],
  tip:'In this question, the Portuguese “já” is '+Y("ever")+': Have you '+Y("ever")+' given a talk? It means one time or more in your life.',
  qs:[["“___ you ever been a boss?” “Yes.”",["Have","Did","Are"]],["Our trainer has ___ three books.",["written","wrote","write"]],["Why does Yasmin know the course so well?",["She teaches it.","She wrote a book about it.","She did it last year."]]],
  ptx:{rule:"Use have ou has + particípio para a sua experiência de trabalho. Use o past simple para a história.",n:["Pergunte","Diga quantas vezes","Depois conte a história"],u:["Ever pergunta sobre toda a sua vida até agora.","Dê um número ou diga never.","Mude para o past simple para os detalhes."],note:[null,null,null],
   leg:leg("Rosa = past simple: a história","Amarelo = present perfect: a sua experiência"),
   tip:'Nesta pergunta, o nosso “já” é '+Y("ever")+': Você já fez uma apresentação? Have you '+Y("ever")+' given a talk? Quer dizer alguma vez na vida.'}};
 GSL[id][N]={
  story:'You check the list with Kofi. You'+Y("'ve already made")+' five slides, but you '+Y("haven't finished")+' the last one '+Y("yet")+'. Kofi '+Y("has just sent")+' ten photos. The printer '+R("broke")+' half an hour ago.',
  leg:leg("Pink = past simple: a finished time","Yellow = the list: just, already, yet"),
  rule:"Done? Use already or just. Not done? Use haven't or hasn't with yet.",
  uses:[{n:"Done",v:{two:[["✅ before now","**already**",1],["✅ a moment ago","**just**",1]]},u:"They go before the participle.",e:"I[’ve] **already** [made] five slides."},
   {n:"Not done",v:{s:[["haven’t","v"],["finished","v"],["yet","k"]]},u:"You still need to do it. Yet goes at the end.",e:"I [haven’t finished] the last one **yet**."},
   {n:"Ask about the list",v:{s:[["Have","v"],["you","n"],["made it","v"],["yet?","k"]]},u:"Start with have or has. Put yet at the end.",e:"[Have] you [made] the slides **yet**?"}],
  pt:"Você já fez? = Have you done it yet? · Já fiz = I've already done it · Ainda não = Not yet",
  bad:["Have you made yet the slides?",'Have you made the slides '+Y("yet")+'?'],
  tip:'Portuguese uses “já” two times: “Já fez? Já fiz.” In a list, English uses '+Y("yet")+' in the question and '+Y("already")+' in the answer.',
  qs:[["Has Hana found a printer ___?",["yet","just","ever"]],["I've ___ spoken to the boss. She said yes a minute ago!",["just","yet","ever"]],["How many slides are ready?",["Five.","Six.","Ten."]]],
  ptx:{rule:"Está feito? Use already ou just. Falta fazer? Use haven't ou hasn't com yet.",n:["Feito","Falta fazer","Pergunte sobre a lista"],u:["Eles vêm antes do particípio.","Você ainda precisa fazer. Yet vem no fim.","Comece com have ou has. Coloque yet no fim."],note:[null,null,null],two:[["✅ antes de agora","✅ agora há pouco"],null,null],
   leg:leg("Rosa = past simple: um tempo terminado","Amarelo = a lista: just, already, yet"),
   tip:'Em português, usamos “já” duas vezes: “Já fez? Já fiz.” Numa lista, o inglês usa '+Y("yet")+' na pergunta e '+Y("already")+' na resposta.'}};
 GXWHY[id]=[{x:["Have you ever gave a talk?","I've never went"],pt:["Você [já fez] uma apresentação?","[Nunca trabalhei] num hotel."],en:["[Have] you [ever given] a talk?","I['ve never worked] in a hotel."],tip:"Para perguntar da experiência, o nosso “já” é ever. Depois de have, use o particípio."},
  {x:["Have you made yet the slides?","I've made already five"],pt:["Você [já] fez os slides?","[Já] fiz cinco."],en:["Have you made the slides [yet]?","I've [already] made five."],tip:"Yet vem no fim da pergunta. Already vem antes do particípio."}];
 PTX_CAN[id]="Eu consigo falar da minha experiência de trabalho e conferir com o meu grupo o que está pronto e o que falta.";
 PTX_WHO["Person on the course"]="pessoa do curso";
 PTX_LS[id]={
 l1:{sit:{t:"Antes de o curso começar"},convQs:[
  ["O que acontece nesta conversa?",["Duas pessoas se conhecem antes de um curso começar.","Dois velhos amigos planejam uma apresentação juntos.","Um cliente liga para uma professora para pedir ajuda."],"Você e a Yasmin se conhecem e falam das suas experiências antes do curso."],
  ["O que aconteceu quando você esqueceu o que ia falar?",["Você achou um jeito de fazer as pessoas rirem.","Você pediu ajuda a um colega.","Você parou e voltou para a sua mesa."],"Você contou uma piada, e todo mundo riu."],
  ["Você costuma encontrar os seus clientes pessoalmente.",["Falso","Verdadeiro","O texto não diz"],"Você nunca viu o rosto deles, porque trabalha por telefone."],
  ["Por que a Yasmin já fez este curso seis vezes?",["O trabalho dela é dar esse curso.","Ele é difícil para ela.","Ele é de graça para a empresa dela."],"A Yasmin é a professora do curso."]]},
 l2:{sit:{t:"Está tudo pronto?"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Conferir a lista de tarefas: just, already, yet",prodStep:"Sua vez: confira a sua lista",
  nuX:[{t:"Expressões úteis: make e do no trabalho",use:"Aprenda o verbo junto com a tarefa. Use make quando você cria algo novo. Use do para trabalho em geral.",form:["make","make","do","do"]}],
  warm:[[null,null,"Your brother é he, então use has + particípio."],[null,null,"Depois de has, use o particípio: had."],["Qual frase está certa?",null,"Never vem antes do particípio: never worn."],[null,null,"Na pergunta, have vem antes de you."]],
  convQs:[
  ["O que você e o Kofi estão fazendo?",["Conferindo as tarefas de uma apresentação.","Escolhendo uma foto para um site.","Planejando um curso para pessoas novas."],"Vocês repassam os slides, as fotos, as cópias e quem fala primeiro."],
  ["Ainda há trabalho para fazer nos slides.",["Verdadeiro","Falso","O texto não diz"],"Cinco slides estão prontos, mas você ainda não terminou o último."],
  ["Por que o Kofi quer a foto do cachorro dele?",["Ela pode deixar as pessoas felizes.","É a única foto boa.","A apresentação é sobre animais."],"Todo mundo sorri quando vê o cachorro."],
  ["O que a Hana está fazendo agora?",["Está procurando uma impressora.","Está consertando a impressora.","Está carregando as cópias."],"A impressora quebrou, e ela foi procurar outra."]],
  prac:[[null,null,"Just quer dizer há pouco tempo: acabei de imprimir."],[null,null,"Na negativa, use yet no fim: ainda não começamos."],[null,null,"Already quer dizer antes de agora. A tarefa já está feita."],["Qual pergunta está certa?",null,"Comece com Have e coloque yet no fim."],[null,null,"Depois de have, use o particípio: chosen."],[null,null,"Two hours ago é um tempo terminado, então use o past simple."],[null,null,"Com call, use make: make a call."]]}};
 LESSON_GAME[id]=["hoops","zap"];
 /* Marker Hunt (past simple or present perfect) also opens in this module */
 if(typeof SOLO!=="undefined")SOLO.forEach(function(g){if(g.n==="Marker Hunt"){g.sets[id]="";g.dm[id]=g.dm["a2-5"]}});
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
})();
