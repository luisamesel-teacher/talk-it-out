/* Sports modules (08/12): football, volleyball, swimming (A2) and basketball (B1), one point per lesson */
var XP1={y:function(s){return '<b class="gsy">'+s+'</b>'},r:function(s){return '<b class="gsr">'+s+'</b>'},
 leg:function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
 /* par = [uses,gx,hook,kw,hlt] of each point, in the order of GR */
 par:function(id,P){[USES,GX,HOOK,KW,HLT].forEach(function(o,k){o[id]=P.map(function(p){return p[k]})})},
 /* fix("id",{"question|right":"new wrong|new wrong" or null}): other wrong options, or the item leaves every list of the module */
 fix:function(id,F){var A=[],m=mod(id);Object.keys(LSNX).forEach(function(n){var S=LSNX[n][id];if(S)["q","z","b"].forEach(function(k){A.push(S[k])})});Object.keys(BK[id]||{}).forEach(function(k){A.push(BK[id][k])});A.push(m.raceX,ZAPX[id],typeof XQ!=="undefined"&&XQ[id],typeof LSN1!=="undefined"&&LSN1[id]&&LSN1[id].q);
  A=A.filter(Array.isArray);Object.keys(F).forEach(function(k){var n=0;A.forEach(function(a){for(var i=a.length-1;i>=0;i--)if(typeof a[i]==="string"&&(a[i]===k||a[i].indexOf(k+"|")===0)){n++;if(F[k])a[i]=k+"|"+F[k];else a.splice(i,1)}});if(!n)console.error("XP1.fix "+id+": "+k)})},
 /* warm, convQs, prac in Portuguese */
 pt:function(a){return a.map(function(x){return typeof x==="string"?[null,null,x]:x})}};

/* ---------- Football (A2): 1 the story of a match, past simple · 2 Who scored? ---------- */
(function(){
 var id="sp-football",m=mod(id),I=INPUT2[id],A="Telling the story of a match",Q="Who scored? Asking about the match",y=XP1.y,r=XP1.r,leg=XP1.leg;
 m.g="Past simple: the story of a match · Who scored?";m.sit.pic="⚽🥅🟨";
 m.sit.en="Your team played last night, but your friend Theo was at work. He asks you about the match.";
 m.sit.pt="O seu time jogou ontem à noite, mas o seu amigo Theo estava no trabalho. Ele pergunta sobre o jogo.";
 m.sit.turns=[
  ["Hey! Did you watch the match last night?",["Yes! It was amazing. We won two-one.","Yes! Was amazing. We gained two-one.","Yes! It is amazing. We win two-one."],"The match is finished, so use was and won. You win a match."],
  ["No way! And the goals?",["Rafa scored in the first half, and Nico scored a penalty.","Rafa made a goal in the first time, and Nico did a penalty.","Rafa scores in the first half, and Nico score a penalty."],"You score a goal. A match has two halves."],
  ["And their goal?",["They scored after a mistake by our goalkeeper.","They scored after a mistake of the our goalkeeper.","They scoreds after a mistake by our goalkeeper."],"The past of score is scored, for every person."],
  ["Was the referee OK?",["No! He didn't see a foul on Rafa.","No! He didn't saw a foul on Rafa.","No! He not see a foul on Rafa."],"After didn't, use the base verb: didn't see."]];
 I.grN=1;
 I.conv=[
  ["them","Hey! **Did** you **watch** the match last night? I **was** at work.","Oi! Você viu o jogo ontem à noite? Eu estava no trabalho."],
  ["me","Yes! It **was** amazing. We **won** two-one!","Vi! Foi incrível. Ganhamos de dois a um!"],
  ["them","No way! We **beat** City? Tell me everything!","Não acredito! Ganhamos do City? Conte tudo!"],
  ["me","Well, we **started** badly. Our goalkeeper **dropped** the ball, and City **scored**.","Bom, começamos mal. O nosso goleiro soltou a bola, e o City marcou."],
  ["them","Oh no! Poor guy. **Did** the fans **get** angry?","Ah, não! Coitado. A torcida ficou brava?"],
  ["me","A little, but he **made** two great saves later, so everyone **forgot** about it.","Um pouco, mas depois ele fez duas grandes defesas, e aí todo mundo esqueceu."],
  ["them","And our goals?","E os nossos gols?"],
  ["me","Rafa **scored** just before half-time. It **was** a fantastic goal!","O Rafa marcou pouco antes do intervalo. Foi um golaço!"],
  ["them","And the second one?","E o segundo?"],
  ["me","Nico **scored** a penalty ten minutes before the end. The keeper **didn't** even **move**!","O Nico marcou de pênalti dez minutos antes do fim. O goleiro nem se mexeu!"],
  ["them","Brilliant! **Was** the referee OK?","Demais! O juiz foi bem?"],
  ["me","Not really. Nico **danced** after his goal, and the referee **gave** him a yellow card!","Não muito. O Nico dançou depois do gol, e o juiz deu um cartão amarelo para ele!"],
  ["them","For dancing? Typical! So, are we top of the league now?","Por dançar? Típico! E aí, agora somos líderes do campeonato?"],
  ["me","Yes, we are! Come to the stadium with me next Sunday. And you can dance!","Somos! Venha ao estádio comigo no domingo que vem. E você pode dançar!"]];
 I.brk=[0,4,8,10];I.ans=[-1,2,5,12];
 I.convQs=[
  ["What is the conversation mainly about?",["The story of a match.","Plans for a party.","A problem at work."],"gist","Theo was at work, so you tell him about the match."],
  ["Why does Theo say “No way!”?",["The result is a big surprise.","He doesn't want the story.","He thinks City won again."],"inference","Theo can't believe that his team beat City."],
  ["The fans were angry with the goalkeeper until the end.",["False","True","The text doesn't say"],"tfng","He made two great saves later, and everyone forgot about his mistake."],
  ["What does Theo think about the yellow card?",["It was a silly decision.","It was good for the team.","It was a card for City."],"inference","Theo says “For dancing? Typical!”. He doesn't like the decision."]];
 I.text.title="⚽ United 2–1 City: Nico dances to the top";
 I.text.body="United **beat** City 2–1 on Saturday night in front of 40,000 fans. The visitors **started** better. They **scored** after only twelve minutes, when United's goalkeeper, Tom Price, **dropped** an easy ball. But United **didn't give** up. Rafa Lima **scored** a fantastic goal just before half-time. In the second half, Price **made** two great saves. Then, in the 80th minute, Nico Sá **scored** a perfect penalty, and he **danced** in front of the fans. City **didn't score** again. “We **lost** to City last season, so this **was** important,” the coach **said**. “But Nico is a terrible dancer!” United are now top of the league.";
 I.text.pt="O United venceu o City por 2 a 1 no sábado à noite, diante de 40 mil torcedores. Os visitantes começaram melhor. Marcaram com apenas doze minutos, quando o goleiro do United, Tom Price, soltou uma bola fácil. Mas o United não desistiu. Rafa Lima fez um gol fantástico pouco antes do intervalo. No segundo tempo, Price fez duas grandes defesas. Aí, aos 80 minutos, Nico Sá marcou um pênalti perfeito e dançou na frente da torcida. O City não marcou de novo. “Perdemos para o City na temporada passada, então isso foi importante”, disse o técnico. “Mas o Nico dança muito mal!” O United agora lidera o campeonato.";
 I.textQs=[
  ["What is the report mainly about?",["A win after a bad start.","A goalkeeper's last match.","A new dance for the fans."],"gist","City scored first, but United scored two goals and won."],
  ["“The visitors started better” means…",["City played well at the beginning.","The City fans arrived early.","City kicked the ball first."],"vocab","The visitors are the team from another place. Here, the visitors are City."],
  ["City scored two goals.",["False","True","The text doesn't say"],"tfng","The result was 2–1 to United, so City scored only once."],
  ["Why was this win important for the coach?",["City won last season's match.","It was his first match.","United needed a new player."],"inference","The coach remembers last season: “We lost to City”."]];
 I.l2={who:"Neighbour",name:"Mia",
  sit:{t:"The morning after the stadium",en:"On Sunday you went to the stadium with Theo. On Monday morning, your neighbour Mia sees your new scarf and asks about the match.",pt:"No domingo você foi ao estádio com o Theo. Na segunda de manhã, a sua vizinha Mia vê o seu cachecol novo e pergunta sobre o jogo.",pic:"🧣⚽🚌"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["Brazil ___ Japan three-one last night.",["beat","won","beated"],"recall","You beat a team. You win a match. The past of beat is beat."],
   ["My sister ___ a goal in her first match.",["scored","marked","score"],"recall","You score a goal. The past of score is scored."],
   ["We didn't ___ the cup last year.",["win","won","winned"],"recall","After didn't, use the base verb: win."],
   ["They ___ the final, so they cried.",["lost","losed","lose"],"recall","The past of lose is lost."]],
  conv:[
   ["them","Morning! Nice scarf! **Who gave** you that?","Bom dia! Que cachecol legal! Quem te deu?"],
   ["me","My friend Theo. We went to the match yesterday!","O meu amigo Theo. Fomos ao jogo ontem!"],
   ["them","Lucky you! Who did you play, and **who won**?","Que sorte! Contra quem vocês jogaram, e quem ganhou?"],
   ["me","We played Rovers, and nobody won! It was a draw, one-one.","Jogamos contra o Rovers, e ninguém ganhou! Foi empate, um a um."],
   ["them","Oh well. **Who scored** for United?","Paciência. Quem marcou para o United?"],
   ["me","Nico scored with his head. And then he danced again!","O Nico marcou de cabeça. E depois dançou de novo!"],
   ["them","Ha ha! And **who scored** for Rovers?","Haha! E quem marcou para o Rovers?"],
   ["me","Our own defender! In the last minute, the ball hit his back and went in.","O nosso próprio zagueiro! No último minuto, a bola bateu nas costas dele e entrou."],
   ["them","Ouch! Poor Theo! **What happened** after the match?","Ai! Coitado do Theo! O que aconteceu depois do jogo?"],
   ["me","Theo didn't say a word on the bus. Then somebody asked for his seat!","O Theo não disse uma palavra no ônibus. Aí alguém pediu o lugar dele!"],
   ["them","Really? **Who wanted** his seat?","Sério? Quem queria o lugar dele?"],
   ["me","An old Rovers fan! He was very tired after the match.","Um senhor que torce para o Rovers! Ele estava muito cansado depois do jogo."],
   ["them","A Rovers fan! And what did Theo do?","Um torcedor do Rovers! E o que o Theo fez?"],
   ["me","He gave the man his seat, and they talked about football all the way home!","Ele deu o lugar para o senhor, e os dois falaram de futebol o caminho todo!"]],
  brk:[0,4,8,12],ans:[-1,1,7,12],
  convQs:[
   ["What does Mia want to know?",["How your Sunday was.","Where to buy a scarf.","When the next match is."],"gist","Mia asks about the match and about the bus home."],
   ["What do we learn about your scarf?",["It was a present.","It was Mia's idea.","It was very cheap."],"paraphrase","Theo gave you the scarf."],
   ["How did Rovers get their goal?",["The ball touched a United player.","Their striker used his head.","The goalkeeper dropped the ball."],"paraphrase","The ball hit a United defender and went into the wrong goal."],
   ["How did Theo's feelings change on the bus?",["He was sad, and then he was happy.","He was angry, and then he was bored.","He was happy, and then he was tired."],"inference","First he didn't say a word. Then he talked about football all the way home."]],
  nuT:Q,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodStep:"Your turn: Ask about a match",prodTitle:["Ask a friend about a match or a party","Pergunte a um amigo sobre um jogo ou uma festa"],
  prodIntro:["Your friends went to a match or a party, but you stayed at home. Write 3 questions for them.","Os seus amigos foram a um jogo ou a uma festa, mas você ficou em casa. Escreva 3 perguntas para eles."],
  prodDone:["Real task: you asked about something that you missed","Tarefa real: você perguntou sobre algo que perdeu"],prodUnit:["questions","perguntas"],
  prod:[["Ask about the person who did something, with Who","Pergunte sobre a pessoa que fez algo, com Who","Who scored the first goal?"],
   ["Ask about the events, with What happened","Pergunte sobre os acontecimentos, com What happened","What happened after the match?"],
   ["Ask what your friends did, with did","Pergunte o que os seus amigos fizeram, com did","Who did you meet there?"]],
  need:[["\\bwho('s)?\\s+(?!did\\b|do\\b|does\\b)(else\\s+)?\\w+","Put the verb after Who: Who scored the first goal?","Coloque o verbo depois de Who: Who scored the first goal?"],
   ["\\bwhat\\s+(else\\s+)?happened\\b","Use What happened: What happened after the match?","Use What happened: What happened after the match?"],
   ["\\bdid\\s+(you|they|we|he|she|it|the|your|my|\\w+)\\s+\\w+","Use did + person + base verb: Who did you meet there?","Use did + pessoa + verbo na forma base: Who did you meet there?"]],
  checks:[["\\bwho\\s+did\\s+(won|scored|played|came|went|gave|made|took|started|danced|sang|paid|brought|organised|lost|got|saw|bought)\\b","Don't use did here: Who won? Who came?","Aqui não use did: Who won? Who came?"],
   ["\\bwho\\s+did\\s+(win|score|come|go|start|dance|sing|pay|lose)\\b","Who is the person in the action, so don't use did: Who won? Who came?","Who é quem fez a ação, então não use did: Who won? Who came?"],
   ["\\bwhat\\s+did\\s+happen(ed)?\\b","Don't use did with happened: What happened?","Não use did com happened: What happened?"],
   ["\\bdid\\s+(you|they|we|he|she|it)\\s+(won|went|saw|met|played|had|ate|scored|danced|came|got|did|liked|enjoyed|talked|bought|took|sat)\\b","After did, use the base verb: Who did you meet?","Depois de did, use o verbo na forma base: Who did you meet?"],
   ["(^|[.?!]\\s*)(who|where|what|when)\\s+(you|they)\\s+\\w+","Use did before the person: Who did you meet?","Use did antes da pessoa: Who did you meet?"],
   ["\\b(made|did|make|do)\\s+(a|the|two|three|\\d+)\\s+goals?\\b","You score a goal: Who scored the goal?","Fazer gol é score a goal: Who scored the goal?"]],
  prac:[
   ["Who ___ the window? There's glass on the floor!",["broke","did broke","breaked"],"grammar","Who is the person in the action, so there's no did. The past of break is broke."],
   ["What ___ to your leg? It's blue!",["happened","did happened","was happen"],"grammar","With What happened, there's no did."],
   ["Who ___ to the party with? — My cousin.",["did you go","you went","went you"],"grammar","The person in the action is you, so use did + you + base verb."],
   ["Who ___ you English at school? — Mr Reis.",["taught","did taught","teached"],"grammar","Mr Reis is the person in the action, so there's no did."],
   ["How many people ___ to your birthday lunch?",["came","did came","comed"],"grammar","The people are in the action, so there's no did."],
   ["I ___ home when the rain started.",["was walking","were walking","was walk"],"grammar","The action was in progress. Use was + -ing with I."],
   ["There ___ any seats on the bus last night.",["weren't","wasn't","didn't"],"grammar","Seats is plural, so use there weren't."]],
  cans:[["I can ask about the person who did something: Who scored? Who gave you that?","Eu sei perguntar quem fez algo: Who scored? Who gave you that?"],["I can ask about the events: What happened after the match?","Eu sei perguntar sobre os acontecimentos: What happened after the match?"],["I can use did when the person is you: Who did you play?","Eu sei usar did quando a pessoa é you: Who did you play?"]]};
 I.l2.nuEx[Q]=["Who gave you that?","Who scored for United?","What happened after the match?"];
 GRSET(id,A,{use:"Use the past simple to tell the story of a match. You win a match or a cup. You beat the other team. You score a goal.",pt:"Use o past simple para contar o jogo. Ganhar o jogo é win the match. Ganhar de um time é beat the team. Fazer gol é score a goal. O placar 2–1 se lê two-one.",
  form:[["win + match","We won the match."],["beat + team","We beat City. (✗ We won City.)"],["score + goal","Rafa scored a fantastic goal."],["results","We lost two-one. It was a draw, one-one."],["negative","The keeper didn't move."],["UK and US","A match in the UK is a game in the US. A draw is a tie."]],ex:["We beat City two-one.","Our goalkeeper dropped the ball.","The keeper didn't even move!"],bad:["We won City.","We beat City."]});
 GRADD(id,1,{t:Q,use:"When who or what is in the action, don't use did: Who scored? What happened? When another person is in the action, use did: Who did you play?",pt:"Quando who ou what é quem faz a ação, não use did: Who scored? (Quem marcou?), What happened? (O que aconteceu?). Quando quem faz a ação é outra pessoa, use did: Who did you play? (Contra quem vocês jogaram?).",
  form:[["who + past verb","Who scored for United?"],["what + past verb","What happened after the match?"],["how many + past verb","How many people came?"],["who + did + person","Who did you play?"],["short answer","Who scored? Nico did."]],ex:["Who gave you that?","Who won?","What happened after the match?"],bad:["Who did scored the goal?","Who scored the goal?"]});
 GR[id].qc=[["Last week my cousins ___ the cup.",["won","beat","winned"]],["Our captain ___ play on Friday.",["didn't","wasn't","not"]],["Who ___ my sandwich? It was on the table!",["ate","did ate","eated"]],["Who ___ at the stadium?",["did you see","you saw","did you saw"]]];
 XP1.par(id,[
  [[["**win** + the match. **beat** + the other team.",["We **won** the match.","We **beat** City."]],["**score** + a goal.",["Rafa **scored** just before half-time."]],["**didn't** + base verb: what didn't happen.",["The keeper **didn't move**."]]],
   {tips:["You win a match, and you beat a team.","You score a goal.","The score 2–1 is two-one, with no “to” and no “x”."],tl:[["Ganhamos do City.","We beat City."],["Ganhamos o jogo.","We won the match."],["Ele fez um gol.","He scored a goal."],["Foi empate.","It was a draw."]],note:"Portuguese uses “ganhar” for the match and for the other team. English has two verbs: win the match, beat the team."},
   "WIN the match. BEAT the team. SCORE the goal.","won,beat,scored,lost,draw,didn't,dropped",["Ganhamos do|beat","Ganhamos|won","fez um gol|scored","empate|draw"]],
  [[["**Who** + past verb: you ask about the person in the action.",["**Who scored** for United?"]],["**What happened**: you ask about the events.",["**What happened** after the match?"]],["**Who did you** + base verb: the person in the action is you.",["**Who did** you **play**?"]]],
   {tips:["Look at the answer. Nico scored, so ask Who scored?","With What happened, never use did.","Use did when there is another person: Who did you meet?"],tl:[["Quem marcou?","Who scored?"],["O que aconteceu?","What happened?"],["Quem você encontrou?","Who did you meet?"]],note:"Portuguese says “Quem marcou?”, with only two words. English does the same: Who scored?"},
   "WHO did the action? Then DID stays at home: Who scored?","who,what happened,did",["Quem marcou|Who scored","aconteceu|happened","você encontrou|did you meet"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'City '+r("started")+' better, and they '+y("scored")+' first. But United '+r("didn't give")+' up. Rafa '+y("scored")+', and then Nico '+y("scored")+' a penalty and '+r("danced")+'. United '+y("won")+' the match. They '+y("beat")+' City two-one!',
  leg:leg("Pink = the other actions in the story","Yellow = win, beat and score"),
  rule:"Tell the story in the past simple. You win a match, you beat a team, and you score a goal.",
  uses:[{n:"Win or beat?",v:{two:[["🏆 the match","We **won** the match.",1],["👥 the team","We **beat** City.",1]]},u:"Look at the word after the verb.",e:"We [beat] City, so we [won] the cup."},
   {n:"One action after another",v:{t:{d:[[50,"dropped","o"],[115,"scored","o"],[180,"won","o"]]}},u:"Tell the story in order.",e:"He [dropped] the ball, and City [scored]."},
   {n:"What didn’t happen",v:{s:[["didn’t","k"],["move","v"]],note:"✗ didn’t moved"},u:"After didn’t, use the base verb.",e:"The keeper **didn’t** [move]."}],
  pt:"ganhar o jogo = win the match · ganhar do City = beat City · fazer um gol = score a goal",
  bad:["We won City two-one.",'We '+y("beat")+' City two-one.'],
  tip:'In Portuguese, “ganhar” works for the match and for the team. In English, you '+y("win")+' the match and you '+y("beat")+' the team.',
  qs:[["My school ___ your school last Friday!",["beat","won","gained"]],["He was alone in front of the goal, but he ___ score!",["didn't","wasn't","not"]],["Which team scored first?",["City.","United.","We don't know."]]],
  ptx:{rule:"Conte a história no past simple. Win é para o jogo, beat é para o time e score é para o gol.",n:["Win ou beat?","Uma ação depois da outra","O que não aconteceu"],u:["Olhe a palavra que vem depois do verbo.","Conte a história em ordem.","Depois de didn’t, use o verbo na forma base."],note:[null,null,"✗ didn’t moved"],two:[["🏆 o jogo","👥 o time"],null,null],
   leg:leg("Rosa = as outras ações da história","Amarelo = win, beat e score"),
   tip:'Em português, “ganhar” serve para o jogo e para o time. Em inglês, você '+y("win")+' o jogo e '+y("beat")+' o time.'}};
 GSL[id][Q]={
  story:'Mia '+r("sees")+' your scarf. “'+y("Who gave")+' you that?” “Theo.” Then she '+r("asks")+' about the match. “'+y("Who won")+'?” “Nobody!” And “'+y("who wanted")+' Theo\'s seat?” It '+r("was")+' an old Rovers fan!',
  leg:leg("Pink = the other verbs in the story","Yellow = who + the verb, with no did"),
  rule:"Is who the person in the action? Then don't use did.",
  uses:[{n:"Who did it?",v:{s:[["Who","k"],["scored?","v"]],note:"✗ Who did scored?"},u:"Nico scored. Put who in the place of Nico.",e:"[Who scored] for United?"},
   {n:"What happened?",v:{s:[["What","k"],["happened?","v"]],note:"✗ What did happened?"},u:"Ask about the events, with no did.",e:"[What happened] after the match?"},
   {n:"Another person in the action",v:{two:[["Nico scored.","**Who scored?**",1],["You met a fan.","**Who did you meet?**",1]]},u:"The person is you, they or she? Use did.",e:"Who **did you** [meet] on the bus?"}],
  pt:"Quem marcou? = Who scored? · O que aconteceu? = What happened? · Quem você encontrou? = Who did you meet?",
  bad:["Who did scored the goal?",y("Who scored")+' the goal?'],
  tip:'Think of the answer. '+y("Nico")+' scored, so change only the name: '+y("Who")+' scored? It\'s the same as “Quem marcou?”.',
  qs:[["Who ___ dinner last night? — My uncle did.",["cooked","did cooked","was cook"]],["Who ___ for your birthday?",["did you invite","you invited","did you invited"]],["Where did Theo get a surprise?",["On the bus.","At work.","In Mia's house."]]],
  ptx:{rule:"Who é quem faz a ação? Então não use did.",n:["Quem fez?","O que aconteceu?","Outra pessoa na ação"],u:["O Nico marcou. Coloque who no lugar de Nico.","Pergunte sobre os acontecimentos, sem did.","A pessoa é you, they ou she? Use did."],note:["✗ Who did scored?","✗ What did happened?",null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = who + o verbo, sem did"),
   tip:'Pense na resposta. '+y("Nico")+' scored, então troque só o nome: '+y("Who")+' scored? É igual a “Quem marcou?”.'}};
 GXWHY[id]=[{x:["We won City","He made a goal"],pt:["[Ganhamos do] City.","Ele [fez um gol]."],en:["We [beat] City.","He [scored] a goal."],tip:"Win é para o jogo, beat é para o time e score é para o gol."},
  {x:["Who did scored?","What did happened?"],pt:["[Quem marcou]?","[O que aconteceu]?"],en:["[Who scored]?","[What happened]?"],tip:"Quando who ou what é quem faz a ação, não use did."}];
 EXP[id]=["c|No way!|you say this when you can't believe the news|Não acredito!|We beat City? No way!","c|top of the league|the team with the most points|líder do campeonato|We won again, and now we're top of the league.","c|Not really.|a kind way to say no|Não muito.|Was the referee good? — Not really."].concat(EXP[id].map(function(x){return x.replace("i|move the goalposts|to change the rules to make it harder|mudar as regras do jogo|They keep moving the goalposts.","c|Poor guy!|you say this when you feel sorry for a man|Coitado!|He lost his shoe in the match. Poor guy!")}));
 WV[id]=WV[id].concat(["🧣|scarf|cachecol|long and warm, you wear it around your neck","🎯|score|marcar, fazer gol|put the ball in the goal"]);
 m.quiz=[
  ["We ___ the match three-nil.",["won","beat","gained"],"You win a match, a game or a cup."],
  ["We ___ Rovers three-nil.",["beat","won","gained"],"You beat a team or a person."],
  ["Rafa ___ two goals last Sunday.",["scored","marked","did"],"You score a goal."],
  ["It was cold, so the fans ___ stay after the match.",["didn't","weren't","not"],"For the past negative, use didn't + base verb."],
  ["The match ended one-one. It was a ___.",["draw","tie-break","loss"],"When the two teams have the same score, it's a draw."],
  ["The person who controls the match is the ___.",["referee","judge","coach"],"The referee controls the match and shows the cards."],
  ["The first 45 minutes are the first ___.",["half","time","period"],"A football match has two halves."],
  ["Who ___ the captain last year?",["was","did be","did was"],"Who is the person here, so there's no did."],
  ["Who ___ the corner? — Sofia did.",["took","did took","taked"],"Sofia is the person in the action, so there's no did."]];
 m.speed=[["We won Rovers.",0,"We beat Rovers."],["He scored a great goal.",1],["The match finished two x one.",0,"The match finished two-one."],["They didn't score.",1],["He maked a goal.",0,"He scored a goal."],["It was a draw.",1],["I love the football.",0,"I love football."]];
 m.build=["We beat them two-one.","Rafa scored in the first half.","The referee didn't give a penalty.","It was a draw."];
 CAN[id]="tell the story of a match and ask who did what";PTX_CAN[id]="Eu consigo contar a história de um jogo e perguntar quem fez o quê.";
 XP1.fix(id,{"Who ___ the second goal?|scored":"did scored|scoring","Flamengo ___ the match 2–0.|won":null,"Flamengo ___ Vasco 2–0.|beat":null,"We won Vasco.|We beat Vasco.":null,"The juiz gave a red card.|The referee gave a red card.":null,"He made a goal.|He scored a goal.":null,"They did a goal after ten minutes.|They scored a goal after ten minutes.":null,"He ___ a goal in the last minute.|scored":"maked|did","She ___ a fantastic goal.|scored":"maked|did","Brazil ___ Argentina 2–0.|beat":"won|gained"});
 PTX_LS[id]={
  l1:{sit:{t:"Depois do jogo"},convQs:[
   ["Sobre o que é a conversa, em geral?",["A história de um jogo.","Planos para uma festa.","Um problema no trabalho."],"O Theo estava no trabalho, então você conta o jogo para ele."],
   ["Por que o Theo diz “No way!”?",["O resultado é uma grande surpresa.","Ele não quer ouvir a história.","Ele acha que o City ganhou de novo."],"O Theo não consegue acreditar que o time dele ganhou do City."],
   ["A torcida ficou brava com o goleiro até o fim.",["Falso","Verdadeiro","O texto não diz"],"Depois ele fez duas grandes defesas, e todo mundo esqueceu o erro."],
   ["O que o Theo acha do cartão amarelo?",["Foi uma decisão boba.","Foi bom para o time.","Foi um cartão para o City."],"O Theo diz “For dancing? Typical!”. Ele não gosta da decisão."]],
   textQs:[
   ["Sobre o que é a reportagem, em geral?",["Uma vitória depois de um começo ruim.","O último jogo de um goleiro.","Uma dança nova para a torcida."],"O City marcou primeiro, mas o United fez dois gols e ganhou."],
   ["“The visitors started better” quer dizer…",["O City jogou bem no começo.","Os torcedores do City chegaram cedo.","O City deu o primeiro chute."],"Os visitantes são o time de outro lugar. Aqui, é o City."],
   ["O City fez dois gols.",["Falso","Verdadeiro","O texto não diz"],"O resultado foi 2 a 1 para o United, então o City marcou só uma vez."],
   ["Por que esta vitória foi importante para o técnico?",["O City ganhou o jogo da temporada passada.","Foi o primeiro jogo dele.","O United precisava de um jogador novo."],"O técnico lembra a temporada passada: “We lost to City”."]]},
  l2:{sit:{t:"A manhã depois do estádio"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Who scored? Perguntando sobre o jogo",prodStep:"Sua vez: pergunte sobre um jogo",
   warm:XP1.pt(["Use beat para o time e win para o jogo. O passado de beat é beat.","Fazer gol é score a goal. O passado de score é scored.","Depois de didn't, use o verbo na forma base: win.","O passado de lose é lost."]),
   convQs:[
   ["O que a Mia quer saber?",["Como foi o seu domingo.","Onde comprar um cachecol.","Quando é o próximo jogo."],"A Mia pergunta sobre o jogo e sobre a volta de ônibus."],
   ["O que ficamos sabendo sobre o seu cachecol?",["Foi um presente.","Foi ideia da Mia.","Foi muito barato."],"O Theo deu o cachecol para você."],
   ["Como o Rovers conseguiu o gol?",["A bola tocou num jogador do United.","O atacante deles usou a cabeça.","O goleiro soltou a bola."],"A bola bateu num zagueiro do United e entrou no gol errado."],
   ["Como mudaram os sentimentos do Theo no ônibus?",["Ele estava triste e depois ficou feliz.","Ele estava bravo e depois ficou entediado.","Ele estava feliz e depois ficou cansado."],"Primeiro ele não disse uma palavra. Depois falou de futebol o caminho todo."]],
   prac:XP1.pt(["Who é a pessoa que fez a ação, então não tem did. O passado de break é broke.","Com What happened, não tem did.","Quem faz a ação é you, então use did + you + verbo na forma base.","Mr Reis é quem fez a ação, então não tem did.","As pessoas é que fizeram a ação, então não tem did.","A ação estava em andamento. Com I, use was + -ing.","Seats está no plural, então use there weren't."])}};
 LESSON_GAME[id]=["penalty","duel"];
})();

/* ---------- Volleyball (A2): 1 the rules · 2 Do we have to…? ---------- */
(function(){
 var id="sp-volley",m=mod(id),I=INPUT2[id],A="Rules: can, can't, have to, don't have to",Q="Asking about rules: Do we have to…?",y=XP1.y,r=XP1.r,leg=XP1.leg;
 m.g="Rules: can, can't, have to, don't have to · Do we have to…?";m.sit.pic="🏐🏖️📋";
 m.sit.en="You play beach volleyball at a club in Rio. Today there's a new player from England, and you explain the rules to her.";
 m.sit.pt="Você joga vôlei de praia num clube no Rio. Hoje há uma jogadora nova, da Inglaterra, e você explica as regras para ela.";
 m.sit.turns=[
  ["Can I catch the ball?",["No, you can't. You have to hit it.","No, you don't can. You must hit it.","No, you can't to catch it."],"After can't, use the verb with no to."],
  ["How many times can we touch the ball?",["Three times, and then you have to send it over the net.","Three times, and then you have to sending it over the net.","Three times, and then you has to send it over the net."],"After have to, use the base verb: send."],
  ["Do I have to serve from behind the line?",["Yes, you do. You can't step on the line.","Yes, you have. You don't can step on the line.","Yes, you are. You can't to step on the line."],"The question starts with Do, so the short answer is Yes, you do."],
  ["Do we have to wear shoes?",["No, you don't. Most people play with no shoes.","No, you haven't. Most people play with no shoes.","No, you aren't. Most people play with no shoes."],"The question starts with Do, so the short answer is No, you don't."]];
 I.grN=1;
 I.conv=[
  ["them","Hi! It's my first time here. What are the rules?","Oi! É a minha primeira vez aqui. Quais são as regras?"],
  ["me","They're easy! You **can't catch** the ball. You **have to hit** it.","São fáceis! Você não pode segurar a bola. Tem que bater nela."],
  ["them","OK. How many times **can** we **touch** it?","Tá. Quantas vezes a gente pode tocar nela?"],
  ["me","Three times. Then you **have to send** it over the net.","Três vezes. Depois você tem que mandar a bola por cima da rede."],
  ["them","**Can** I **touch** it twice?","Eu posso tocar nela duas vezes?"],
  ["me","Yes, but not twice in a row. Your partner **has to touch** it in the middle.","Pode, mas não duas vezes seguidas. A sua dupla tem que tocar nela no meio."],
  ["them","Got it. And where do I stand when I serve?","Entendi. E onde eu fico quando vou sacar?"],
  ["me","Behind the line. You **can't step** on it.","Atrás da linha. Você não pode pisar nela."],
  ["them","What about shoes? I only have these old sandals.","E o tênis? Eu só tenho estas sandálias velhas."],
  ["me","You **don't have to wear** shoes. The sand is soft!","Você não precisa usar tênis. A areia é macia!"],
  ["them","Great! **Can** I **use** my feet too?","Ótimo! Posso usar os pés também?"],
  ["me","Yes, you **can**. But you **mustn't touch** the net.","Pode. Mas é proibido encostar na rede."],
  ["them","OK, I'm ready. Watch my serve… Was that good?","Tá, estou pronta. Olhe o meu saque… Foi bom?"],
  ["me","Good? It was perfect! Emma, is this really your first time?","Bom? Foi perfeito! Emma, é mesmo a sua primeira vez?"]];
 I.brk=[0,4,8,12];I.ans=[-1,3,5,9];
 I.convQs=[
  ["What is happening in this conversation?",["A new player is learning a game.","Two friends are buying beach shoes.","A teacher is closing the beach club."],"gist","It's Emma's first time, and you explain the rules."],
  ["What happens after three touches?",["The other team gets the ball.","The same team starts again.","The players change places."],"paraphrase","You have to send the ball over the net, to the other team."],
  ["One player can hit the ball, and then hit it again immediately.",["False","True","The text doesn't say"],"tfng","You can't touch it twice in a row. Your partner has to touch it in the middle."],
  ["What do you say about shoes?",["They aren't necessary.","They're against the rules.","They're cheap at the club."],"paraphrase","Don't have to means that it isn't necessary. Emma can choose."]];
 I.text.title="🏐 Blue Wave Beach Volleyball Club: rules for visitors";
 I.text.body="Welcome! Our classes are for everyone, and you **don't have to be** an expert. Please read these rules. You **have to book** your class online the day before. Classes start at eight in the morning, and you **can't arrive** late, because the teacher closes the gate at eight. You **don't have to bring** a ball. We have lots! But you **must bring** water and sun cream, because the sun is very strong. Children under twelve **can play**, but an adult **has to stay** with them. And remember: you **mustn't leave** rubbish on the beach. Have fun!";
 I.text.pt="Bem-vindo(a)! As nossas aulas são para todos, e você não precisa ser especialista. Leia estas regras, por favor. Você tem que reservar a aula pela internet no dia anterior. As aulas começam às oito da manhã, e você não pode chegar atrasado(a), porque o professor fecha o portão às oito. Você não precisa trazer bola. Temos muitas! Mas tem que trazer água e protetor solar, porque o sol é muito forte. Crianças com menos de doze anos podem jogar, mas um adulto tem que ficar com elas. E lembre: é proibido deixar lixo na praia. Divirta-se!";
 I.textQs=[
  ["Who is this notice for?",["People who are new to the club.","Teachers who work at the club.","Children who are under twelve."],"gist","It gives rules for visitors, so it's for new people."],
  ["What happens if you arrive at ten past eight?",["You can't go in.","You pay more.","You play alone."],"inference","The teacher closes the gate at eight."],
  ["The club gives balls to the players.",["True","False","The text doesn't say"],"tfng","You don't have to bring a ball, because the club has lots."],
  ["What does the club want visitors to do with the beach?",["Keep it clean.","Share it with dogs.","Use it at night."],"inference","You mustn't leave rubbish on the beach."]];
 I.l2={who:"Coach",name:"Carla",
  sit:{t:"Signing up for the tournament",en:"The club has a tournament on Saturday. You want to play with Emma, so you ask the coach, Carla, about the rules.",pt:"O clube tem um torneio no sábado. Você quer jogar com a Emma, então pergunta à treinadora, a Carla, sobre as regras.",pic:"🏐🏆📝"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["You ___ park here. It's against the rules.",["can't","don't have to","can't to"],"recall","It's against the rules, so use can't."],
   ["The museum is free, so you ___ pay.",["don't have to","mustn't","don't must"],"recall","It isn't necessary, so use don't have to."],
   ["My son ___ wear a uniform at school.",["has to","have to","must to"],"recall","With he, she or my son, use has to."],
   ["You can ___ your bag on this chair.",["leave","to leave","leaving"],"recall","After can, use the verb with no to."]],
  conv:[
   ["me","Hi, Carla! Emma and I want to play on Saturday. **Do** we **have to sign up** online?","Oi, Carla! A Emma e eu queremos jogar no sábado. A gente tem que se inscrever pela internet?"],
   ["them","No, you **don't**. Just write your names on this list.","Não. É só escrever os nomes nesta lista."],
   ["me","Great. **Do** we **have to wear** the same colour?","Ótimo. A gente tem que usar a mesma cor?"],
   ["them","Yes, you **do**. Pink is the only colour left!","Têm, sim. Rosa é a única cor que sobrou!"],
   ["me","Pink is fine! **Does** Emma **have to bring** her passport? She's a tourist.","Rosa está ótimo! A Emma tem que trazer o passaporte? Ela é turista."],
   ["them","No, she **doesn't**. We only need a phone number.","Não, não precisa. Só precisamos de um telefone."],
   ["me","OK. And how early **do** we **have to arrive**?","Tá. E a que horas a gente tem que chegar?"],
   ["them","At half past six. The first game is at seven, and you're in it!","Às seis e meia. O primeiro jogo é às sete, e vocês estão nele!"],
   ["me","Half past six? **Do** I **have to smile** too?","Seis e meia? Eu também tenho que sorrir?"],
   ["them","Ha ha! No, you **don't**. But the winners have to do one more thing.","Haha! Não. Mas os campeões têm que fazer mais uma coisa."],
   ["me","Oh no! What **do** they **have to do**?","Ah, não! O que eles têm que fazer?"],
   ["them","They have to teach my class on Monday morning. I want to sleep!","Eles têm que dar a minha aula na segunda de manhã. Eu quero dormir!"]],
  brk:[0,4,8],ans:[-1,1,5,10],
  convQs:[
   ["Why are you talking to Carla?",["To learn about a competition.","To change the time of a class.","To find a partner for Emma."],"gist","You ask about the list, the colour, the time and the other rules."],
   ["How can you enter the tournament?",["With a pen.","With an app.","With a card."],"inference","You don't have to go online. You just write your names on the list."],
   ["Emma needs a document to play.",["False","True","The text doesn't say"],"tfng","She doesn't have to bring her passport. A phone number is enough."],
   ["What do we learn about Carla?",["She likes sleeping late.","She never plays in the morning.","She wants to win on Saturday."],"inference","The winners have to teach her Monday class, because she wants to sleep."]],
  nuT:Q,nuLabel:"Same grammar, new use",nuEyebrow:["Same grammar, new use","Mesma gramática, novo uso"],nuEx:{},
  prodStep:"Your turn: Ask about the rules",prodTitle:["Ask about the rules of a club or a course","Pergunte sobre as regras de um clube ou curso"],
  prodIntro:["You want to join a gym, a club or a course, and someone in your family wants to go too. Write 3 questions.","Você quer entrar numa academia, num clube ou num curso, e alguém da sua família quer ir também. Escreva 3 perguntas."],
  prodDone:["Real task: you asked about the rules before you joined","Tarefa real: você perguntou sobre as regras antes de entrar"],prodUnit:["questions","perguntas"],
  prod:[["Ask if something is necessary for you, with Do I have to or Do we have to","Pergunte se algo é necessário para você, com Do I have to ou Do we have to","Do I have to bring a towel?"],
   ["Ask about one person in your family, with Does","Pergunte sobre uma pessoa da sua família, com Does","Does my brother have to pay today?"],
   ["Ask for more information, with What, When, Where or How","Peça mais informações, com What, When, Where ou How","What time do we have to arrive?"]],
  need:[["\\bdo\\s+([\\w']+\\s+){1,5}have\\s+to\\s+\\w+","Use Do + I or we + have to: Do I have to bring a towel?","Use Do + I ou we + have to: Do I have to bring a towel?"],
   ["\\bdoes\\s+([\\w']+\\s+){1,5}have\\s+to\\s+\\w+","Use Does + the person + have to: Does my brother have to pay today?","Use Does + a pessoa + have to: Does my brother have to pay today?"],
   ["\\b(what|when|where|how|which|who|why)\\b.*\\b(do|does)\\s+([\\w']+\\s+){1,5}have\\s+to\\b","Start with a question word: What time do we have to arrive?","Comece com a palavra interrogativa: What time do we have to arrive?"]],
  checks:[["\\bdoes\\s+([\\w']+\\s+){1,4}has\\s+to\\b","After does, use have to: Does she have to pay?","Depois de does, use have to: Does she have to pay?"],
   ["\\bdo\\s+(he|she|it|my (son|daughter|brother|sister|mother|father|mum|dad|wife|husband|friend|cousin|boyfriend|girlfriend))\\s+have\\b","With he, she or one person, use does: Does my son have to pay?","Com he, she ou uma pessoa só, use does: Does my son have to pay?"],
   ["\\b(has|have)\\s+(i|we|he|she|they|my \\w+)\\s+to\\b","Use do or does in the question: Do I have to pay?","Use do ou does na pergunta: Do I have to pay?"],
   ["\\b(what|when|where|how|what time)\\s+(i|we|he|she|they)\\s+(have|has)\\s+to\\b","Use do or does before the person: What time do we have to arrive?","Use do ou does antes da pessoa: What time do we have to arrive?"],
   ["\\bhave\\s+to\\s+(bringing|paying|arriving|wearing|doing|buying|going|being|signing|taking)\\b","After have to, use the base verb: Do I have to pay?","Depois de have to, use o verbo na forma base: Do I have to pay?"],
   ["\\b(must|have)\\s+that\\b","“Ter que” is have to: Do I have to pay?","“Ter que” é have to: Do I have to pay?"]],
  prac:[
   ["___ your daughter have to take the test again?",["Does","Do","Has"],"grammar","With your daughter, use does."],
   ["Does he have to ___ a tie at work?",["wear","wears","wearing"],"grammar","After have to, use the base verb."],
   ["How much ___ for the course?",["do I have to pay","I have to pay","have I pay"],"grammar","In a question, do comes before I."],
   ["Do we have to cook tonight? — No, we ___. Let's order pizza!",["don't","haven't","aren't"],"grammar","The question starts with do, so the short answer is No, we don't."],
   ["Does the new nurse ___ work on Sundays?",["have to","has to","must"],"grammar","After does, use have to."],
   ["You look terrible! You ___ see a doctor.",["should","should to","shoulds"],"grammar","For advice, use should + verb, with no to."],
   ["The meeting is ___ Tuesday, so you don't have to come today.",["on","in","at"],"grammar","Use on with days."]],
  cans:[["I can ask if something is necessary: Do we have to sign up online?","Eu sei perguntar se algo é necessário: Do we have to sign up online?"],["I can ask about another person: Does Emma have to bring her passport?","Eu sei perguntar sobre outra pessoa: Does Emma have to bring her passport?"],["I can answer with the short form: Yes, you do. No, she doesn't.","Eu sei responder com a forma curta: Yes, you do. No, she doesn't."]]};
 I.l2.nuEx[Q]=["Do we have to sign up online?","Does Emma have to bring her passport?","What do they have to do?"];
 GRSET(id,A,{use:"Use can for what is allowed and can't for what isn't allowed. Use have to for what is necessary and don't have to for what isn't necessary.",pt:"Can é pode. Can't é não pode. Have to é tem que. Don't have to é não precisa, você escolhe. Cuidado: don't have to não é proibido.",
  form:[["allowed","You can use your feet."],["not allowed","You can't catch the ball. You mustn't touch the net."],["necessary","You have to hit the ball. Your partner has to touch it."],["not necessary","You don't have to wear shoes."],["✗","You can't to catch it. She have to serve."]],ex:["You can't catch the ball.","You have to send it over the net.","You don't have to wear shoes."],bad:["You don't can touch the net.","You can't touch the net."]});
 GRADD(id,1,{t:Q,use:"To ask if something is necessary, use do or does + person + have to + verb. After does, use have to. Answer with do or does.",pt:"Para perguntar se precisa, use do ou does + pessoa + have to + verbo: Do we have to pay? (A gente tem que pagar?). Depois de does, use have to, e não has to. Responda com do ou does: Yes, you do. No, she doesn't.",
  form:[["I, you, we, they","Do we have to sign up online?"],["he, she, it","Does Emma have to bring her passport?"],["question word","What do they have to do?"],["yes","Yes, you do."],["no","No, she doesn't."]],ex:["Do we have to wear the same colour?","Does Emma have to bring her passport?","How early do we have to arrive?"],bad:["Does she has to pay?","Does she have to pay?"]});
 GR[id].qc=[["You ___ use your phone in the cinema. It's not allowed.",["can't","don't have to","can't to"]],["It's Sunday! I ___ get up early.",["don't have to","mustn't","haven't"]],["___ the players have to wear a number?",["Do","Does","Have"]],["Does your father ___ travel for work?",["have to","has to","must"]]];
 XP1.par(id,[
  [[["**can**: it's allowed. **can't**: it isn't allowed.",["You **can use** your feet.","You **can't catch** the ball."]],["**have to**: it's necessary.",["You **have to hit** the ball.","Your partner **has to touch** it."]],["**don't have to**: it isn't necessary.",["You **don't have to wear** shoes."]]],
   {tips:["Não pode is can't. Não precisa is don't have to.","With he, she and it, use has to and doesn't have to.","After can and must, use the verb with no to."],tl:[["Você não pode segurar a bola.","You can't catch the ball."],["Você tem que sacar.","You have to serve."],["Não precisa usar tênis.","You don't have to wear shoes."]],note:"Portuguese has “não pode” and “não precisa”. English has can't and don't have to. The sport is volleyball, not volley."},
   "CAN'T: it's against the rules. DON'T HAVE TO: you choose!","can,can't,have to,has to,don't have to,mustn't",["não pode|can't","tem que|have to","Não precisa|don't have to"]],
  [[["**Do** I, we, you, they **have to**…?",["**Do** we **have to sign up** online?"]],["**Does** he, she, Emma **have to**…?",["**Does** Emma **have to bring** her passport?"]],["Question word + **do** or **does**.",["What **do** they **have to do**?"]]],
   {tips:["Does takes the -s, so has goes back to have.","The short answer uses do or does: Yes, you do.","Put do or does before the person in every question."],tl:[["A gente tem que pagar?","Do we have to pay?"],["Ela tem que vir?","Does she have to come?"],["O que eles têm que fazer?","What do they have to do?"]],note:"In Portuguese, only the voice changes in a question: “A gente tem que pagar?”. In English, the question needs do or does."},
   "DOES takes the S. HAS goes back to HAVE: Does she HAVE to?","do,does,have to,don't,doesn't",["tem que pagar|have to pay","Ela tem que|Does she have to","têm que fazer|do they have to do"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'Emma '+r("is")+' new, and you '+r("explain")+' the rules. She '+y("can't catch")+' the ball, and she '+y("has to hit")+' it. She '+r("has")+' only old sandals, but she '+y("doesn't have to wear")+' shoes. Then she '+r("serves")+', and it '+r("is")+' perfect!',
  leg:leg("Pink = the other verbs in the story","Yellow = the rules of the game"),
  rule:"can't = it isn't allowed. have to = it's necessary. don't have to = you choose.",
  uses:[{n:"Allowed or not",v:{two:[["✅","You **can** use your feet.",1],["🚫","You **can’t** catch it.",1]]},u:"Can and can’t never change. Use no to.",e:"You [can’t catch] the ball."},
   {n:"Necessary",v:{s:[["have to","v"],["hit","v"]],note:"he, she, it: has to"},u:"There’s no choice.",e:"You [have to send] it over the net."},
   {n:"Not necessary",v:{two:[["🚫 not allowed","You **can’t** wear shoes.",1],["🤷 you choose","You **don’t have to** wear shoes.",1]]},u:"It’s OK if you do it, and it’s OK if you don’t.",e:"You [don’t have to wear] shoes."}],
  pt:"não pode = can't · tem que = have to · não precisa = don't have to",
  bad:["You don't can touch the net.",'You '+y("can't touch")+' the net.'],
  tip:'“Não pode” is '+y("can't")+', and “não precisa” is '+y("don't have to")+'. They are very different: one is a rule, and the other is your choice.',
  qs:[["Dogs ___ come in. Look at the sign!",["can't","don't have to","haven't"]],["There's a lot of food here. You ___ bring any.",["don't have to","don't must","haven't"]],["What surprises you about Emma?",["She plays very well.","She has new shoes.","She knows the rules."]]],
  ptx:{rule:"can't = não é permitido. have to = é necessário. don't have to = você escolhe.",n:["Pode ou não pode","É necessário","Não é necessário"],u:["Can e can’t nunca mudam. Não use to.","Não há escolha.","Tudo bem se você fizer, e tudo bem se não fizer."],note:[null,"he, she, it: has to",null],two:[null,null,["🚫 não é permitido","🤷 você escolhe"]],
   leg:leg("Rosa = os outros verbos da história","Amarelo = as regras do jogo"),
   tip:'“Não pode” é '+y("can't")+', e “não precisa” é '+y("don't have to")+'. São bem diferentes: um é uma regra, e o outro é escolha sua.'}};
 GSL[id][Q]={
  story:'You '+r("want")+' to play on Saturday, so you '+r("ask")+' Carla: “'+y("Do")+' we '+y("have to sign up")+' online?” Emma '+r("is")+' a tourist. “'+y("Does")+' she '+y("have to bring")+' her passport?” “No, she '+y("doesn't")+'.”',
  leg:leg("Pink = the other verbs in the story","Yellow = do or does + have to"),
  rule:"Put do or does before the person, and have to after the person.",
  uses:[{n:"Do or does?",v:{two:[["I, you, we, they","**Do** we have to pay?",1],["he, she, it","**Does** she have to pay?",1]]},u:"After does, use have to, with no -s.",e:"[Does] Emma [have to bring] her passport?"},
   {n:"With a question word",v:{s:[["What","k"],["do","v"],["they","n"],["have to do?","v"]]},u:"The question word comes first.",e:"How early [do] we [have to arrive]?"},
   {n:"Short answers",v:{two:[["✅","Yes, you **do**.",1],["❌","No, she **doesn’t**.",1]],note:"✗ Yes, I have"},u:"Repeat do or does, not have.",e:"**Do** I have to smile? No, you **don’t**."}],
  pt:"A gente tem que pagar? = Do we have to pay? · Ela tem que vir? = Does she have to come?",
  bad:["Does she has to pay?",y("Does")+' she '+y("have to")+' pay?'],
  tip:'In Portuguese, the question has the same words: “Ela tem que pagar?”. In English, start with '+y("do")+' or '+y("does")+': '+y("Does")+' she '+y("have to")+' pay?',
  qs:[["___ the children have to take off their shoes?",["Do","Does","Are"]],["What time does your dad ___ get up?",["have to","has to","must to"]],["Is Emma's passport necessary?",["No, it isn't.","Yes, for all the games.","Yes, but only on Saturday."]]],
  ptx:{rule:"Coloque do ou does antes da pessoa e have to depois da pessoa.",n:["Do ou does?","Com palavra interrogativa","Respostas curtas"],u:["Depois de does, use have to, sem -s.","A palavra interrogativa vem primeiro.","Repita do ou does, e não have."],note:[null,null,"✗ Yes, I have"],
   leg:leg("Rosa = os outros verbos da história","Amarelo = do ou does + have to"),
   tip:'Em português, a pergunta tem as mesmas palavras: “Ela tem que pagar?”. Em inglês, comece com '+y("do")+' ou '+y("does")+': '+y("Does")+' she '+y("have to")+' pay?'}};
 GXWHY[id]=[{x:["I play volley","You don't can touch the net"],pt:["Eu jogo [vôlei].","Você [não pode] encostar na rede."],en:["I play [volleyball].","You [can't] touch the net."],tip:"O esporte é volleyball. A negativa de can é can't, sem don't."},
  {x:["Does she has to pay?"],pt:["Ela [tem que] pagar?","O que eles [têm que] fazer?"],en:["[Does] she [have to] pay?","What [do] they [have to] do?"],tip:"Does já leva o -s. Depois dele, use have to."}];
 EXP[id]=["c|twice in a row|two times, one after the other|duas vezes seguidas|You can't touch the ball twice in a row.","c|Got it.|I understand|Entendi.|You can't step on the line. — Got it.","c|What about shoes?|you ask about one more thing|E o tênis?|I have a hat and water. What about shoes?","c|sign up|put your name on a list for a course or a competition|inscrever-se|Let's sign up for the tournament!"].concat(EXP[id].map(function(x){return x.replace("Nice spike! Unstoppable.","Nice spike! Nobody touched it.")}));
 WV[id]=WV[id].concat(["🏖️|sand|areia|you walk on it at the beach","🏆|tournament|torneio|a competition with many games"]);
 m.match=[["🏐","ball"],["🥅","net"],["🙌","block"],["💥","spike"],["🏖️","beach"],["🟧","court"],["🏆","tournament"],["🧴","sun cream"]];
 m.quiz=[
  ["You ___ catch the ball. It's against the rules.",["can't","don't have to","haven't"],"It isn't allowed, so use can't."],
  ["You ___ wear shoes on the beach. It's your choice.",["don't have to","can't","mustn't"],"It isn't necessary, so use don't have to."],
  ["My partner ___ stand behind the line.",["has to","have to","must to"],"With he, she or my partner, use has to."],
  ["We can ___ our bags in the tent.",["leave","to leave","leaving"],"After can, use the verb with no to."],
  ["The first hit of a point is the ___.",["serve","spike","block"],"Every point starts with a serve."],
  ["A strong attack down into the court is a ___.",["spike","set","serve"],"A spike is a strong hit down."],
  ["Two players jump at the net to stop the attack. It's a ___.",["block","serve","pass"],"A block stops the ball at the net."],
  ["People play volleyball on a ___.",["court","track","pitch"],"Volleyball, tennis and basketball have a court. Football has a pitch."],
  ["___ Emma have to wear a number?",["Does","Do","Is"],"With one person, the question starts with does."],
  ["Do we have to bring lunch? — Yes, you ___.",["do","have","are"],"The question starts with do, so the answer is Yes, you do."]];
 m.build=["You can't catch the ball.","You have to serve from behind the line.","We don't have to wear shoes.","She has to send it over the net."];
 CAN[id]="explain the rules of a game and ask if something is necessary";PTX_CAN[id]="Eu consigo explicar as regras de um jogo e perguntar se algo é necessário.";
 XP1.fix(id,{"You ___ touch the net.|can't":null,"You ___ hit the ball over the net.|have to":null,"We ___ wear shoes on the sand.|don't have to":null,"No, you don't ___ to.|have":null,"You haven't to wear shoes.|You don't have to wear shoes.":null,"There are only two players in ___ volleyball.|beach":null});
 PTX_LS[id]={
  l1:{sit:{t:"Vôlei de praia para iniciantes"},convQs:[
   ["O que está acontecendo nesta conversa?",["Uma jogadora nova está aprendendo um jogo.","Duas amigas estão comprando calçados de praia.","Uma professora está fechando o clube de praia."],"É a primeira vez da Emma, e você explica as regras."],
   ["O que acontece depois de três toques?",["O outro time recebe a bola.","O mesmo time começa de novo.","Os jogadores trocam de lugar."],"Você tem que mandar a bola por cima da rede, para o outro time."],
   ["Um jogador pode bater na bola e bater de novo logo em seguida.",["Falso","Verdadeiro","O texto não diz"],"Não pode tocar duas vezes seguidas. A dupla tem que tocar nela no meio."],
   ["O que você diz sobre calçados?",["Eles não são necessários.","Eles são contra as regras.","Eles são baratos no clube."],"Don't have to quer dizer que não é necessário. A Emma pode escolher."]],
   textQs:[
   ["Para quem é este aviso?",["Pessoas que são novas no clube.","Professores que trabalham no clube.","Crianças com menos de doze anos."],"Ele dá regras para visitantes, então é para pessoas novas."],
   ["O que acontece se você chegar às oito e dez?",["Você não pode entrar.","Você paga mais.","Você joga sozinho(a)."],"O professor fecha o portão às oito."],
   ["O clube oferece bolas para os jogadores.",["Verdadeiro","Falso","O texto não diz"],"Não precisa trazer bola, porque o clube tem muitas."],
   ["O que o clube quer que os visitantes façam com a praia?",["Que a mantenham limpa.","Que a dividam com cachorros.","Que a usem à noite."],"É proibido deixar lixo na praia."]]},
  l2:{sit:{t:"A inscrição no torneio"},warmLabel:"Você lembra?",nuLabel:"Mesma gramática, novo uso",nuT:"Perguntando sobre regras: Do we have to…?",prodStep:"Sua vez: pergunte sobre as regras",
   warm:XP1.pt(["É contra as regras, então use can't.","Não é necessário, então use don't have to.","Com he, she ou my son, use has to.","Depois de can, use o verbo sem to."]),
   convQs:[
   ["Por que você está falando com a Carla?",["Para saber sobre uma competição.","Para mudar o horário de uma aula.","Para achar uma dupla para a Emma."],"Você pergunta sobre a lista, a cor, o horário e as outras regras."],
   ["Como você pode entrar no torneio?",["Com uma caneta.","Com um aplicativo.","Com um cartão."],"Não precisa usar a internet. É só escrever os nomes na lista."],
   ["A Emma precisa de um documento para jogar.",["Falso","Verdadeiro","O texto não diz"],"Ela não precisa trazer o passaporte. Um telefone basta."],
   ["O que ficamos sabendo sobre a Carla?",["Ela gosta de dormir até tarde.","Ela nunca joga de manhã.","Ela quer ganhar no sábado."],"Os campeões têm que dar a aula dela na segunda, porque ela quer dormir."]],
   prac:XP1.pt(["Com your daughter, use does.","Depois de have to, use o verbo na forma base.","Na pergunta, do vem antes de I.","A pergunta começa com do, então a resposta curta é No, we don't.","Depois de does, use have to.","Para dar conselho, use should + verbo, sem to.","Use on com dias da semana."])}};
 LESSON_GAME[id]=["hoops","penalty"];
})();

/* ---------- Swimming & athletics (A2): 1 comparing athletes · 2 as … as ---------- */
(function(){
 var id="sp-swim",m=mod(id),I=INPUT2[id],A="Comparing athletes",Q="As fit as her: as … as / not as … as",H="How we run: faster, more slowly, better",y=XP1.y,r=XP1.r,leg=XP1.leg;
 m.g="Comparatives and superlatives: faster, the fastest · as fit as her";m.sit.pic="🏊🥇📺";
 m.sit.en="You are watching the Olympics on TV with your American friend Kyle. The women's final is starting.";
 m.sit.pt="Você está assistindo às Olimpíadas na TV com o Kyle, um amigo americano. A final feminina vai começar.";
 m.sit.turns=[
  ["Who's the fastest swimmer in this race?",["The Australian in lane four. She's faster than everyone.","The Australian in lane four. She's more fast than everyone.","The Australian in lane four. She's the more fast."],"Fast is a short word, so use faster and the fastest."],
  ["Is the 100 metres harder than the 200?",["No, the 200 is harder. You need more energy.","No, the 200 is more hard. You need more energy.","No, the 200 is hardest than. You need more energy."],"Hard is a short word, so use harder."],
  ["Wow! Did she break the world record?",["Yes! It's the best time in history.","Yes! It's the better time of history.","Yes! It's the most good time in history."],"Good, better, the best."],
  ["And which medal did the Brazilian win?",["She won silver. It's her best result.","She won silver. It's her better result of all.","She won silver. It's her most good result."],"The best is for number one. With her, don't use the."]];
 I.grN=1;
 I.conv=[
  ["them","The final is starting! Who's **the fastest** swimmer?","A final vai começar! Quem é a nadadora mais rápida?"],
  ["me","The Australian in lane four. Her time this morning was **the best** of all.","A australiana da raia quatro. O tempo dela hoje de manhã foi o melhor de todos."],
  ["them","Is she **faster than** the American?","Ela é mais rápida que a americana?"],
  ["me","A little. But the American is **younger**, and she's getting **better** every year.","Um pouco. Mas a americana é mais nova e está melhorando a cada ano."],
  ["them","And the Brazilian in lane six?","E a brasileira da raia seis?"],
  ["me","Her start is always **slower**, but at the end she's **stronger than** everyone.","A largada dela é sempre mais lenta, mas no fim ela é mais forte que todo mundo."],
  ["them","Go, go! Wow, this is **more exciting than** football!","Vai, vai! Nossa, isso é mais emocionante que futebol!"],
  ["me","Look! The Australian is first… and the Brazilian is right behind her!","Olha! A australiana está em primeiro… e a brasileira está logo atrás dela!"],
  ["them","I can't see! Your dog is in front of the TV!","Não consigo ver! O seu cachorro está na frente da TV!"],
  ["me","Move, Bob! The Australian won! It's **the fastest** time in history!","Sai, Bob! A australiana ganhou! É o tempo mais rápido da história!"],
  ["them","And the Brazilian?","E a brasileira?"],
  ["me","She was second! It's **the best** day of her life!","Ela ficou em segundo! É o melhor dia da vida dela!"],
  ["them","Amazing! I'm going to start swimming tomorrow!","Incrível! Vou começar a nadar amanhã!"],
  ["me","Great! But remember, Kyle, the pool is **colder than** my sofa!","Ótimo! Mas lembre, Kyle, a piscina é mais fria que o meu sofá!"]];
 I.brk=[0,4,8,12];I.ans=[-1,3,5,11];
 I.convQs=[
  ["What are you and Kyle doing?",["Watching a race together.","Swimming in the same pool.","Talking about a football match."],"gist","You are watching the Olympic final on TV."],
  ["What do we learn about the American swimmer?",["She's improving.","She's the oldest.","She's always first."],"paraphrase","She's getting better every year, so she's improving."],
  ["When is the Brazilian a problem for the others?",["In the last metres.","In the first metres.","In the morning races."],"inference","Her start is slower, but at the end she's stronger than everyone."],
  ["The Brazilian won a medal.",["True","False","The text doesn't say"],"tfng","She was second, so she won the silver medal."]];
 I.text.title="🏊 Iara Rocha: the girl from the river";
 I.text.body="Iara Rocha, 19, is one of **the most exciting** young swimmers in Brazil. She learned to swim in a river near her town, because there was no pool. “The river was **colder than** any pool, and the fish were **faster than** me!” she says. Today she trains in São Paulo, and her time in the 200 metres is two seconds **better than** last year. “My start is **the worst** part of my race,” she says. “I'm **slower than** the others at the beginning, so I have to be **stronger** at the end.” Her coach believes that **the best** is still to come. Her dream? An Olympic gold.";
 I.text.pt="Iara Rocha, 19 anos, é uma das jovens nadadoras mais empolgantes do Brasil. Ela aprendeu a nadar num rio perto da cidade dela, porque não havia piscina. “O rio era mais frio que qualquer piscina, e os peixes eram mais rápidos que eu!”, diz ela. Hoje ela treina em São Paulo, e o tempo dela nos 200 metros é dois segundos melhor que no ano passado. “A largada é a pior parte da minha prova”, diz ela. “Sou mais lenta que as outras no começo, então tenho que ser mais forte no fim.” O técnico dela acredita que o melhor ainda está por vir. O sonho dela? Um ouro olímpico.";
 I.textQs=[
  ["What is the profile mainly about?",["A young swimmer and her progress.","A winner of an Olympic gold medal.","A river that is good for swimming."],"gist","It tells how Iara started, and how she is improving."],
  ["Iara's town had a swimming pool when she was a child.",["False","True","The text doesn't say"],"tfng","She learned in a river, because there was no pool."],
  ["Why does Iara need to be strong at the end of a race?",["The others are in front of her.","The water is colder at the end.","Her coach is in the last lane."],"inference","She's slower than the others at the beginning."],
  ["How does her coach see her future?",["He's very positive.","He's a bit worried.","He isn't interested."],"feeling","He believes that the best is still to come."]];
 I.l2={who:"Friend",name:"Kyle",
  sit:{t:"Our first 5K",en:"Kyle didn't like the cold pool, so today you both ran five kilometres in the park. The race is over, and you compare your times.",pt:"O Kyle não gostou da piscina fria, então hoje vocês dois correram cinco quilômetros no parque. A corrida acabou, e vocês comparam os tempos.",pic:"🏃👵🏆"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["My suitcase is ___ than yours.",["heavier","more heavy","heaviest"],"recall","Heavy is a short word. Change -y to -ier: heavier."],
   ["This is ___ beach in the country.",["the most beautiful","the more beautiful","the beautifulest"],"recall","Beautiful is a long word. For number one, use the most."],
   ["My cold is ___ than yesterday.",["worse","worst","more bad"],"recall","Bad, worse, the worst. Use worse with than."],
   ["The train is cheaper ___ the plane.",["than","that","as"],"recall","After cheaper, use than."]],
  conv:[
   ["them","Phew, I finished! What was your time?","Ufa, terminei! Qual foi o seu tempo?"],
   ["me","Twenty-eight minutes. And yours?","Vinte e oito minutos. E o seu?"],
   ["them","Thirty-five. I'm **not as fast as** you!","Trinta e cinco. Não sou tão rápido quanto você!"],
   ["me","But at the start you were **as fast as** the winners!","Mas no começo você estava tão rápido quanto os vencedores!"],
   ["them","I know. Then, after two kilometres, my legs were **as heavy as** stones!","Eu sei. Aí, depois de dois quilômetros, as minhas pernas estavam pesadas como pedras!"],
   ["me","Next time, start slowly. Five kilometres **isn't as short as** it looks.","Da próxima vez, comece devagar. Cinco quilômetros não são tão pouco quanto parecem."],
   ["them","Look, the results are on the board! Who was first?","Olha, os resultados estão no painel! Quem ficou em primeiro?"],
   ["me","A woman of sixty-five! The young runners **weren't as quick as** her.","Uma mulher de sessenta e cinco anos! Os corredores jovens não foram tão rápidos quanto ela."],
   ["them","Sixty-five? She's **as old as** my grandma!","Sessenta e cinco? Ela tem a mesma idade da minha avó!"],
   ["me","Kyle, is your grandma's name Linda Brown?","Kyle, a sua avó se chama Linda Brown?"],
   ["them","Yes, it is. Why? Wait… is that her name on the board?","Sim. Por quê? Espere… é o nome dela no painel?"],
   ["me","Yes, next to number one! And look, she's waving at you!","É, do lado do número um! E olha, ela está acenando para você!"],
   ["them","Grandma? She said that she was at the supermarket!","Vó? Ela disse que estava no supermercado!"],
   ["me","Ask her to train you! Then you can be **as fit as** her!","Peça para ela treinar você! Aí você pode ficar em forma como ela!"]],
  brk:[0,4,8,12],ans:[-1,3,5,12],
  convQs:[
   ["What is the conversation mainly about?",["A race with a surprising winner.","A plan for a family lunch.","A problem with running shoes."],"gist","You compare your times, and then you discover that Kyle's grandma won."],
   ["How was the beginning of the race for Kyle?",["He ran very quickly.","He started after you.","He walked with you."],"paraphrase","At the start he was as fast as the winners."],
   ["What was Kyle's mistake?",["He used his energy too early.","He stopped to see the board.","He carried heavy stones."],"inference","He started very fast, and after two kilometres his legs were heavy."],
   ["What did Kyle know about his grandma's plans?",["Nothing about the race.","She wanted to run with him.","She was ill at home."],"inference","She said that she was at the supermarket."]],
  nuT:Q,nuLabel:"Same grammar, new use",nuEyebrow:["Same grammar, new use","Mesma gramática, novo uso"],nuEx:{},
  prodStep:"Your turn: Compare yourself",prodTitle:["Compare yourself with people you know","Compare você com pessoas que você conhece"],
  prodIntro:["Think of your family, your friends and the things that you do. Write 3 sentences.","Pense na sua família, nos seus amigos e nas coisas que você faz. Escreva 3 frases."],
  prodDone:["Real task: you compared yourself with other people","Tarefa real: você se comparou com outras pessoas"],prodUnit:["sentences","frases"],
  prod:[["You and another person are the same, with as … as","Você e outra pessoa são iguais, com as … as","I'm as tall as my mother."],
   ["You and another person are different, with not as … as","Você e outra pessoa são diferentes, com not as … as","I'm not as organised as my sister."],
   ["Compare two sports, two places or two foods, with as … as or not as … as","Compare dois esportes, dois lugares ou duas comidas, com as … as ou not as … as","Running isn't as fun as dancing."]],
  need:[["\\bas\\s+([\\w'-]+\\s+){1,4}as\\b","Use as + adjective + as: I'm as tall as my mother.","Use as + adjetivo + as: I'm as tall as my mother."],
   ["(n't|\\bnot|\\bnever)\\s+([\\w'-]+\\s+){0,3}(as|so)\\s+([\\w'-]+\\s+){1,4}as\\b","Use not as + adjective + as: I'm not as organised as my sister.","Use not as + adjetivo + as: I'm not as organised as my sister."],
   ["\\b(as|so)\\s+([\\w'-]+\\s+){1,4}as\\b","Use as … as: Running isn't as fun as dancing.","Use as … as: Running isn't as fun as dancing."]],
  checks:[["\\b(as|so)\\s+\\w+\\s+than\\b","Use as two times: as tall as my mother.","Use as duas vezes: as tall as my mother."],
   ["\\b(as|so)\\s+\\w+\\s+like\\b","Use as two times: as tall as my mother.","Use as duas vezes: as tall as my mother."],
   ["\\bas\\s+(faster|taller|older|younger|better|stronger|bigger|smaller|shorter|slower|worse|fitter|funnier|happier|easier|harder|cheaper)\\s+as\\b","Between as and as, use the normal adjective: as tall as.","Entre as e as, use o adjetivo normal: as tall as."],
   ["\\bas\\s+more\\s+\\w+","Don't use more with as: as popular as.","Não use more com as: as popular as."],
   ["\\bmore\\s+(fast|tall|old|young|good|strong|big|small|short|slow)\\b","Short words take -er: faster, taller. Or use as … as.","Palavras curtas levam -er: faster, taller. Ou use as … as."]],
  prac:[
   ["My new boss is as friendly ___ my old one.",["as","than","like"],"grammar","Use the same word two times: as friendly as."],
   ["The book isn't as ___ as the film.",["funny","funnier","funniest"],"grammar","Between as and as, use the normal adjective."],
   ["Dad's car is fast, but it's not ___ a motorbike.",["as fast as","as fast than","as faster as"],"grammar","Use not as + adjective + as."],
   ["I'm 1.70 and Pedro is 1.70. I'm ___ him.",["as tall as","taller than","not as tall as"],"grammar","You are the same, so use as tall as."],
   ["Tea is £2 and coffee is £3. Tea ___ coffee.",["isn't as expensive as","is as expensive as","is more expensive than"],"grammar","Coffee costs more, so tea isn't as expensive as coffee."],
   ["My grandma sings ___. Everybody stops and listens.",["beautifully","beautiful","more beautiful"],"grammar","To say how she sings, use the adverb: beautifully."],
   ["Saturday was ___ than Friday. We didn't sit down all day!",["busier","more busy","busiest"],"grammar","Busy is a short word. Change -y to -ier: busier."]],
  cans:[["I can say that two people are the same: She's as old as my grandma.","Eu sei dizer que duas pessoas são iguais: She's as old as my grandma."],["I can say that two people are different: I'm not as fast as you.","Eu sei dizer que duas pessoas são diferentes: I'm not as fast as you."],["I can describe with a picture: My legs were as heavy as stones.","Eu sei descrever com uma imagem: My legs were as heavy as stones."]]};
 I.l2.nuEx[Q]=["I'm not as fast as you!","My legs were as heavy as stones!","She's as old as my grandma!"];
 GRSET(id,A,{use:"Use -er than or more than to compare two people or two things. Use the -est or the most for number one in a group.",pt:"Mais rápido que é faster than. O mais rápido é the fastest. Palavras longas usam more e the most: more exciting, the most exciting. Good e bad são irregulares: better, the best; worse, the worst.",
  form:[["short words","fast, faster, the fastest"],["-y changes to -i","easy, easier, the easiest"],["long words","exciting, more exciting, the most exciting"],["good","good, better, the best"],["bad","bad, worse, the worst"],["UK and US","Athletics in the UK is track and field in the US."]],ex:["Is she faster than the American?","This is more exciting than football!","It's the fastest time in history!"],bad:["She's more fast than me.","She's faster than me."]});
 GRADD(id,1,{t:Q,use:"Use as + adjective + as when two people or things are the same. Use not as + adjective + as when the second one has more.",pt:"As + adjetivo + as é tão … quanto. Not as + adjetivo + as é não … tão … quanto, e o segundo tem mais. O adjetivo fica na forma normal, sem -er e sem more.",
  form:[["the same","She's as old as my grandma."],["different","I'm not as fast as you."],["a picture","My legs were as heavy as stones."],["question","Are you as tired as me?"],["less + than","Running is less dangerous than skiing."]],ex:["I'm not as fast as you!","You were as fast as the winners!","The young runners weren't as quick as her."],bad:["I'm not as fast than you.","I'm not as fast as you."]});
 GRADD(id,2,{t:H,use:"To compare how people do things, add -er to short adverbs and use more with -ly adverbs. Well and badly are irregular.",pt:"Para comparar como as pessoas fazem algo, as palavras curtas levam -er (faster, harder) e as com -ly usam more (more slowly). Well vira better, e badly vira worse.",
  form:[["short","You ran faster than me."],["-ly","Start more slowly next time."],["well","I want to run better."],["badly","I ran worse than last week."]],ex:["You ran much faster than me!","Start more slowly next time."],bad:["You ran more fast than me.","You ran faster than me."]});
 GR[id].qc=[["Elephants are ___ than horses.",["heavier","more heavy","heaviest"]],["What's ___ city in the world?",["the oldest","the most old","the older"]],["My phone isn't as new ___ yours.",["as","than","that"]],["Is the lake as ___ as the sea?",["deep","deeper","deepest"]]];
 XP1.par(id,[
  [[["**-er than** or **more … than**: two people or things.",["Is she **faster than** the American?","This is **more exciting than** football!"]],["**the -est** or **the most**: number one.",["It's **the fastest** time in history!"]],["**better, the best** and **worse, the worst**.",["She's getting **better** every year.","My start is **the worst** part."]]],
   {tips:["Never use more and -er together.","After a comparative, use than.","You break a record, and you win a medal."],tl:[["Ela é mais rápida que a americana.","She's faster than the American."],["O melhor tempo do mundo","The best time in the world"],["Isso é mais emocionante que futebol.","This is more exciting than football."]],note:"Portuguese uses “mais” with every adjective. English adds -er to short words and uses more with long words."},
   "Short word: -ER. Long word: MORE. Never both!","faster,the fastest,better,the best,more,than,the most",["mais rápida que|faster than","O melhor|The best","mais emocionante que|more exciting than"]],
  [[["**as** + adjective + **as**: the same.",["She's **as old as** my grandma."]],["**not as** + adjective + **as**: the second one has more.",["I'm **not as fast as** you."]],["**as … as** for a picture.",["My legs were **as heavy as** stones."]]],
   {tips:["Use as two times, with the adjective in the middle.","The adjective doesn't change. Don't use -er or more.","I'm not as fast as you means that you are faster."],tl:[["tão velha quanto a minha avó","as old as my grandma"],["Não sou tão rápido quanto você.","I'm not as fast as you."],["pesadas como pedras","as heavy as stones"]],note:"Portuguese has two words, “tão” and “quanto”. English uses the same word two times: as fast as."},
   "AS on the left, AS on the right, and the adjective stays the same!","as,not as",["tão velha quanto|as old as","tão rápido quanto|as fast as","pesadas como|as heavy as"]],
  [[["short adverbs + **-er**.",["You ran **faster than** me."]],["**more** + **-ly**.",["Start **more slowly**."]],["**better** and **worse**.",["I want to run **better**."]]],
   {tips:["Faster and harder don't need more.","Slowly becomes more slowly."],tl:[["Você correu mais rápido que eu.","You ran faster than me."],["Comece mais devagar.","Start more slowly."]],note:"“Muito mais rápido” is much faster."},
   "Run FASTER, start MORE SLOWLY, finish BETTER!","faster,more slowly,better,worse",["mais rápido que|faster than","mais devagar|more slowly"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'The Australian '+r("is")+' '+y("the fastest")+' swimmer in the race. The American '+r("is")+' '+y("younger")+'. The Brazilian\'s start '+r("is")+' '+y("slower")+', but at the end she '+r("is")+' '+y("stronger than")+' everyone. Kyle '+r("says")+' that this '+r("is")+' '+y("more exciting than")+' football!',
  leg:leg("Pink = the verbs in the story","Yellow = comparing: -er, more, than, the -est"),
  rule:"Two people: use -er than or more than. Number one: use the -est or the most.",
  uses:[{n:"Two people",v:{sc:[["American",2,0],["Australian",3,1]]},u:"Short words take -er. Then use than.",e:"She [is] **faster than** the American."},
   {n:"Number one",v:{sc:[["fast",1,0],["faster",2,0],["the fastest",3,1]]},u:"One person against all the others.",e:"It[’s] **the fastest** time in history!"},
   {n:"Long words",v:{sc:[["exciting",1,0],["more …",2,1],["the most …",3,1]]},u:"Use more than or the most, with no -er.",e:"This [is] **more exciting than** football!"}],
  pt:"mais rápida que = faster than · a mais rápida = the fastest · o melhor = the best",
  bad:["She's more fast than me.",'She\'s '+y("faster than")+' me.'],
  tip:'In Portuguese, “mais” works with every word. In English, short words take '+y("-er")+' and long words use '+y("more")+': fast'+y("er")+', '+y("more")+' exciting.',
  qs:[["My grandpa is ___ than his doctor!",["younger","more young","youngest"]],["January is ___ month of the year here.",["the hottest","the most hot","hotter"]],["Who is the strongest at the end of the race?",["The Brazilian.","The American.","The Australian."]]],
  ptx:{rule:"Duas pessoas: use -er than ou more than. Número um: use the -est ou the most.",n:["Duas pessoas","A número um","Palavras longas"],u:["Palavras curtas levam -er. Depois use than.","Uma pessoa contra todas as outras.","Use more than ou the most, sem -er."],
   leg:leg("Rosa = os verbos da história","Amarelo = comparando: -er, more, than, the -est"),
   tip:'Em português, “mais” serve para qualquer palavra. Em inglês, as curtas levam '+y("-er")+' e as longas usam '+y("more")+': fast'+y("er")+', '+y("more")+' exciting.'}};
 GSL[id][Q]={
  story:'Kyle '+r("started")+' '+y("as fast as")+' the winners, but soon his legs '+r("were")+' '+y("as heavy as")+' stones. The young runners '+r("weren't")+' '+y("as quick as")+' the winner, a woman of sixty-five. She '+r("was")+' Kyle\'s grandma!',
  leg:leg("Pink = the verbs in the story","Yellow = as + adjective + as"),
  rule:"The same: as + adjective + as. The second one has more: not as + adjective + as.",
  uses:[{n:"The same",v:{sc:[["winner",2,1],["Grandma",2,0]]},u:"The two people or things are equal.",e:"She[’s] **as old as** my grandma."},
   {n:"The second one has more",v:{sc:[["Kyle",1,1],["you",3,0]]},u:"You are faster than Kyle.",e:"I[’m] **not as fast as** you."},
   {n:"How to build it",v:{s:[["as","k"],["heavy","n"],["as","k"]],note:"✗ as heavier as, ✗ as heavy than"},u:"Use the normal adjective, with no -er and no more.",e:"My legs [were] **as heavy as** stones."}],
  pt:"as old as = tão velha quanto · not as fast as = não tão rápido quanto · as heavy as stones = pesadas como pedras",
  bad:["I'm not as fast than you.",'I\'m not '+y("as fast as")+' you.'],
  tip:'Portuguese has “tão … quanto”. English uses the same word two times: '+y("as")+' fast '+y("as")+'. Than is only for faster, better and more.',
  qs:[["Your dog is as big ___ a horse!",["as","than","like"]],["The exam wasn't as ___ as last year.",["difficult","more difficult","difficulter"]],["How were Kyle's legs after two kilometres?",["Very tired.","Very cold.","Very quick."]]],
  ptx:{rule:"Igual: as + adjetivo + as. O segundo tem mais: not as + adjetivo + as.",n:["Igual","O segundo tem mais","Como montar"],u:["As duas pessoas ou coisas são iguais.","Você é mais rápido(a) que o Kyle.","Use o adjetivo normal, sem -er e sem more."],note:[null,null,"✗ as heavier as, ✗ as heavy than"],
   leg:leg("Rosa = os verbos da história","Amarelo = as + adjetivo + as"),
   tip:'Em português dizemos “tão … quanto”. Em inglês, a mesma palavra aparece duas vezes: '+y("as")+' fast '+y("as")+'. Than é só para faster, better e more.'}};
 GXWHY[id]=[{x:["more fast","the best of the world"],pt:["[mais rápido] que","o melhor [do] mundo","[bater] um recorde"],en:["[faster] than","the best [in] the world","[break] a record"],tip:"Palavra curta leva -er. O melhor do mundo é the best in the world."},
  {x:["as fast than you","as faster as you"],pt:["Não sou [tão] rápido [quanto] você."],en:["I'm not [as] fast [as] you."],tip:"Use as duas vezes, com o adjetivo normal no meio."},null];
 EXP[id]=["c|She's getting better.|she's improving, little by little|Ela está melhorando.|Her first race was terrible, but she's getting better.","c|right behind her|very near, at her back|logo atrás dela|The Brazilian is right behind her!","c|in history|of all time|da história|It's the fastest time in history!","c|as heavy as stones|very, very heavy|pesado como pedra|My bags are as heavy as stones!"].concat(EXP[id]);
 WV[id]=WV[id].concat(["🥽|goggles|óculos de natação|swimmers wear them to see in the water","🏁|start|largada|the beginning of a race"]);
 m.match=[["🥇","gold medal"],["🥈","silver medal"],["🥉","bronze medal"],["🏊","swimmer"],["🏃","runner"],["⏱️","stopwatch"],["🥽","goggles"],["🏟️","track"]];
 m.quiz=[
  ["She is ___ than her sister.",["faster","more fast","fastest"],"Fast is a short word, so use faster."],
  ["This race is ___ than the last one.",["more difficult","difficulter","most difficult"],"Difficult is a long word, so use more."],
  ["Who was ___ runner in the team last year?",["the fastest","the most fast","the faster"],"For number one, use the + -est."],
  ["My second jump was ___ than the first. I fell!",["worse","worst","more bad"],"Bad, worse, the worst."],
  ["Third place gets a ___ medal.",["bronze","silver","copper"],"Gold is first, silver is second and bronze is third."],
  ["In a pool, each swimmer has a ___.",["lane","track","court"],"A lane is each swimmer's space in the pool."],
  ["A race with four runners in each team is a ___.",["relay","marathon","lap"],"In a relay, four runners share the race."],
  ["My left foot isn't as big ___ my right foot!",["as","than","like"],"Use the same word two times: as big as."],
  ["Is your coach as ___ as mine?",["strict","stricter","strictest"],"Between as and as, use the normal adjective."]];
 m.build=["She is faster than her sister.","He is the best swimmer in Brazil.","This race is more exciting.","My time was worse than yours."];
 ["They broke the world record.","She won a silver medal."].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 CAN[id]="compare athletes, times and people that you know";PTX_CAN[id]="Eu consigo comparar atletas, tempos e pessoas que conheço.";
 XP1.fix(id,{"He's ___ than me.|faster":null,"She's ___ than her friend.|faster":null,"Usain Bolt was ___ man in the world.|the fastest":null,"Michael Phelps won ___ gold medals than anyone else.|more":null,"This year we won ___ medals than last year: two, not five.|fewer":null,"We have fewer homework than last year.|We have less homework than last year.":null,"There were fewer people than last week.":null,"The ___ shows the time.|stopwatch":"gold medal|lane"});
 PTX_LS[id]={
  l1:{sit:{t:"Assistindo às Olimpíadas"},convQs:[
   ["O que você e o Kyle estão fazendo?",["Assistindo a uma prova juntos.","Nadando na mesma piscina.","Falando de um jogo de futebol."],"Vocês estão vendo a final olímpica na TV."],
   ["O que ficamos sabendo sobre a nadadora americana?",["Ela está melhorando.","Ela é a mais velha.","Ela é sempre a primeira."],"Ela fica melhor a cada ano, ou seja, está melhorando."],
   ["Quando a brasileira é um problema para as outras?",["Nos últimos metros.","Nos primeiros metros.","Nas provas da manhã."],"A largada dela é mais lenta, mas no fim ela é mais forte que todo mundo."],
   ["A brasileira ganhou uma medalha.",["Verdadeiro","Falso","O texto não diz"],"Ela ficou em segundo, então ganhou a medalha de prata."]],
   textQs:[
   ["Sobre o que é o perfil, em geral?",["Uma jovem nadadora e o progresso dela.","Uma vencedora de ouro olímpico.","Um rio que é bom para nadar."],"Ele conta como a Iara começou e como ela está melhorando."],
   ["A cidade da Iara tinha piscina quando ela era criança.",["Falso","Verdadeiro","O texto não diz"],"Ela aprendeu num rio, porque não havia piscina."],
   ["Por que a Iara precisa ser forte no fim da prova?",["As outras estão na frente dela.","A água é mais fria no fim.","O técnico dela está na última raia."],"Ela é mais lenta que as outras no começo."],
   ["Como o técnico vê o futuro dela?",["Ele está muito otimista.","Ele está um pouco preocupado.","Ele não tem interesse."],"Ele acredita que o melhor ainda está por vir."]]},
  l2:{sit:{t:"Nossos primeiros 5 km"},warmLabel:"Você lembra?",nuLabel:"Mesma gramática, novo uso",nuT:"Em forma como ela: as … as / not as … as",prodStep:"Sua vez: compare você",
   warm:XP1.pt(["Heavy é uma palavra curta. Troque -y por -ier: heavier.","Beautiful é uma palavra longa. Para o número um, use the most.","Bad, worse, the worst. Com than, use worse.","Depois de cheaper, use than."]),
   convQs:[
   ["Sobre o que é a conversa, em geral?",["Uma corrida com uma vencedora surpreendente.","Um plano para um almoço de família.","Um problema com tênis de corrida."],"Vocês comparam os tempos e depois descobrem que a avó do Kyle ganhou."],
   ["Como foi o começo da corrida para o Kyle?",["Ele correu muito rápido.","Ele largou depois de você.","Ele andou com você."],"No começo ele estava tão rápido quanto os vencedores."],
   ["Qual foi o erro do Kyle?",["Ele gastou a energia cedo demais.","Ele parou para ver o painel.","Ele carregou pedras pesadas."],"Ele começou muito rápido, e depois de dois quilômetros as pernas pesaram."],
   ["O que o Kyle sabia sobre os planos da avó?",["Nada sobre a corrida.","Ela queria correr com ele.","Ela estava doente em casa."],"Ela disse que estava no supermercado."]],
   prac:XP1.pt(["Use a mesma palavra duas vezes: as friendly as.","Entre as e as, use o adjetivo normal.","Use not as + adjetivo + as.","Vocês são iguais, então use as tall as.","O café custa mais, então tea isn't as expensive as coffee.","Para dizer como ela canta, use o advérbio: beautifully.","Busy é uma palavra curta. Troque -y por -ier: busier."])}};
 LESSON_GAME[id]=["race","cross"];
})();

/* ---------- Basketball (B1): 1 stats and careers, present perfect · 2 used to ---------- */
(function(){
 var id="sp-basket",m=mod(id),I=INPUT2[id],A="Present perfect for stats and careers",Q="Life at the club before: used to",y=XP1.y,r=XP1.r,leg=XP1.leg;
 m.g="Present perfect for stats and careers · used to";m.sit.pic="🏀🎟️🏟️";
 m.sit.en="You're at a big basketball game in the US for the first time. You start talking to Dana, the fan in the next seat.";
 m.sit.pt="Você está num grande jogo de basquete nos EUA pela primeira vez. Você começa a conversar com a Dana, a torcedora do assento ao lado.";
 m.sit.who="A basketball fan";
 m.sit.turns=[
  ["Who's your favourite player?",["Jamal Reed. He's played for this team since 2018.","Jamal Reed. He plays for this team since 2018.","Jamal Reed. He's played for this team for 2018."],"He still plays for the team, so use the present perfect. Since goes with the start."],
  ["How many titles has he won?",["He's won two titles so far.","He wins two titles until now.","He has winned two titles so far."],"So far means until now, so use has won."],
  ["Has he scored a lot this season?",["Yes, he's scored over 500 points.","Yes, he's score over 500 points.","Yes, he has scoring over 500 points."],"After has, use the participle: scored."],
  ["Did you see the game last night?",["Yes! He made eight three-pointers.","Yes! He has made eight three-pointers last night.","Yes! He was make eight three-pointers."],"Last night is finished, so use the past simple: made."]];
 I.grN=1;
 I.conv=[
  ["them","Great seats, right? Is this your first game here?","Ótimos lugares, né? É o seu primeiro jogo aqui?"],
  ["me","Yes! I**'ve watched** hundreds of games on TV, but I**'ve never been** to a real one.","É! Já vi centenas de jogos na TV, mas nunca fui a um de verdade."],
  ["them","Welcome! Who's your favourite player?","Seja bem-vindo(a)! Quem é o seu jogador favorito?"],
  ["me","Jamal Reed, number twelve. He**'s played** for this team **since** 2018.","O Jamal Reed, número doze. Ele joga neste time desde 2018."],
  ["them","Good choice! He**'s scored** more than 500 points this season.","Boa escolha! Ele já fez mais de 500 pontos nesta temporada."],
  ["me","I know, and he **hasn't missed** a single game!","Eu sei, e ele não ficou fora de nenhum jogo!"],
  ["them","Did you see him last week? He made eight three-pointers!","Você viu ele na semana passada? Acertou oito bolas de três!"],
  ["me","Yes! I jumped off the sofa and broke a lamp.","Vi! Pulei do sofá e quebrei um abajur."],
  ["them","Ha ha! My favourite is Andre Ortiz. He**'s been** my hero **for** ten years.","Haha! O meu favorito é o Andre Ortiz. Ele é meu ídolo há dez anos."],
  ["me","Ten years! How many titles **has** he **won**?","Dez anos! Quantos títulos ele já ganhou?"],
  ["them","Two so far. He won the first one in 2019, when I was in college.","Dois até agora. Ele ganhou o primeiro em 2019, quando eu estava na faculdade."],
  ["me","And how many games **have** you **seen** this season?","E quantos jogos você já viu nesta temporada?"],
  ["them","All of them! My uncle played for this club, so my tickets are free.","Todos! O meu tio jogou neste clube, então os meus ingressos são de graça."],
  ["me","Free? We**'ve known** each other **for** ten minutes, but I already love your family!","De graça? A gente se conhece há dez minutos, mas eu já adoro a sua família!"]];
 I.brk=[0,4,8,11];I.ans=[-1,5,10,12];
 I.convQs=[
  ["What are you and Dana mainly talking about?",["The players and games you love.","The best way to buy cheap tickets.","The reasons why the team is losing."],"gist","You both talk about your favourite players and the season."],
  ["What is true about Jamal Reed this season?",["He's taken part in every game.","He's made 500 three-pointers so far.","He's had a few weeks off."],"paraphrase","He hasn't missed a single game, so he's played in all of them."],
  ["Dana was a child when Ortiz won his first title.",["False","True","The text doesn't say"],"tfng","He won it in 2019, and she was in college then, not at school."],
  ["Why can Dana go to so many games?",["Someone in her family helps her.","She works at the arena.","She's a good friend of Andre Ortiz."],"inference","Her uncle played for the club, so she doesn't pay for her tickets."]];
 I.text.body="It's only January, but Jamal Reed **has** already **had** an amazing season. He **has scored** 510 points in eighteen games, and he **hasn't missed** a single one. Reed **has played** for the club **since** 2018, and fans **have watched** him grow from a nervous rookie into a leader. Last night he scored 41 points against the Lions, and the crowd sang his name for five minutes. “I**'ve worked** really hard on my shooting **since** the summer,” he said after the game. “My neighbours **haven't slept** well **for** months!” The team **has won** fifteen games so far. Can they win the title? I**'ve followed** this club **for** twenty years, and I**'ve** never **felt** so positive.";
 I.text.pt="Ainda é janeiro, mas Jamal Reed já teve uma temporada incrível. Ele fez 510 pontos em dezoito jogos e não ficou fora de nenhum. Reed joga no clube desde 2018, e os torcedores o viram crescer de novato nervoso a líder. Ontem à noite ele fez 41 pontos contra os Lions, e a torcida cantou o nome dele por cinco minutos. “Trabalhei muito o meu arremesso desde o verão”, disse ele depois do jogo. “Os meus vizinhos não dormem bem há meses!” O time ganhou quinze jogos até agora. Será que pode ser campeão? Acompanho este clube há vinte anos e nunca me senti tão otimista.";
 I.textQs=[
  ["What is the blog post mainly about?",["A player's excellent year.","A new player for the Lions.","A plan for a bigger arena."],"gist","It's about Reed's points, his hard work and the team's chances."],
  ["A “rookie” is…",["a player in his first season.","a fan who sings at games.","a coach who trains leaders."],"vocab","Reed was a nervous rookie in the beginning, and now he's a leader."],
  ["Why haven't Reed's neighbours slept well?",["He practises a lot near his home.","He has parties after every game.","He sings when his team wins."],"inference","He has worked hard on his shooting since the summer, and basketball is noisy."],
  ["How does the writer feel about this season?",["More hopeful than ever before.","As nervous as a young player.","Sure that the Lions will win."],"feeling","The writer has followed the club for twenty years and has never felt so positive."]];
 I.l2={who:"Former player",name:"Marcus",
  sit:{t:"Meeting a club legend",en:"After the game, Dana takes you to meet her uncle Marcus. He played for the club in the 1990s, and he remembers everything.",pt:"Depois do jogo, a Dana leva você para conhecer o tio dela, o Marcus. Ele jogou no clube nos anos 1990 e se lembra de tudo.",pic:"🏀🧤🍲"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["My aunt ___ in this hospital since 2015.",["has worked","works","worked"],"recall","She started in 2015 and she still works there: has worked."],
   ["We've had this car ___ six years.",["for","since","during"],"recall","Six years is a period, so use for."],
   ["How many books ___ so far this year?",["have you read","you have read","are you reading"],"recall","So far means until now. In a question, have comes before you."],
   ["They ___ a new player last Monday.",["bought","have bought","have buy"],"recall","Last Monday is finished, so use the past simple."]],
  conv:[
   ["them","So you're Dana's friend! Did you enjoy your first game?","Então é você que está com a Dana! Gostou do seu primeiro jogo?"],
   ["me","I loved it! Dana says you **used to play** here. What was it like?","Adorei! A Dana disse que você jogava aqui. Como era?"],
   ["them","Very different! We **used to train** in an old gym with no heating.","Muito diferente! A gente treinava num ginásio velho sem aquecimento."],
   ["me","Seriously? **Did** you **use to wear** gloves?","Sério? Vocês usavam luvas?"],
   ["them","Sometimes! And we **didn't use to have** screens, so a man called Bob **used to shout** the score!","Às vezes! E a gente não tinha telão, então um homem chamado Bob gritava o placar!"],
   ["me","Poor Bob! **Did** many fans **use to come**?","Coitado do Bob! Vinham muitos torcedores?"],
   ["them","About two hundred. My mom **used to make** soup for all of them!","Uns duzentos. A minha mãe fazia sopa para todos eles!"],
   ["me","That's so sweet! And what was your best moment?","Que fofa! E qual foi o seu melhor momento?"],
   ["them","The 1998 final. I scored in the last second, and we won by one point.","A final de 1998. Marquei no último segundo, e ganhamos por um ponto."],
   ["me","Amazing! And what do you do now?","Incrível! E o que você faz agora?"],
   ["them","I've coached children for twenty years. Jamal Reed **used to be** in my under-14 team!","Treino crianças há vinte anos. O Jamal Reed era do meu time sub-14!"],
   ["me","No way! He's my favourite player! What was he like?","Não acredito! Ele é o meu jogador favorito! Como ele era?"],
   ["them","Short and shy! But he stayed after every class to practise, and he loved my mom's soup.","Baixinho e tímido! Mas ele ficava depois de toda aula para treinar e adorava a sopa da minha mãe."],
   ["me","So that's the secret! Does she still make it?","Então esse é o segredo! Ela ainda faz a sopa?"]],
  brk:[0,3,7,11],ans:[-1,2,4,12],
  convQs:[
   ["What does Marcus mainly talk about?",["The club in the past.","His plans for the next season.","The rules of a basketball school."],"gist","He remembers the old gym, the fans, the final and young Jamal."],
   ["What do we learn about training in the 1990s?",["The players were often cold.","The players had two gyms.","The players trained in the evening."],"inference","The old gym had no heating."],
   ["How did the fans know the score?",["Somebody called it out.","It was on a big screen.","Marcus's mom wrote it down."],"paraphrase","There were no screens, so Bob used to shout the score."],
   ["Why did Jamal become so good?",["He worked very hard.","He was taller than the others.","He was louder than the others."],"inference","He was short and shy, but he stayed after every class to practise."]],
  nuT:Q,nuLabel:"Same grammar, new use",nuEyebrow:["Same grammar, new use","Mesma gramática, novo uso"],nuEx:{},
  prodStep:"Your turn: Then and now",prodTitle:["Talk about your life in the past","Fale da sua vida no passado"],
  prodIntro:["Think of your childhood: sports, games, school, your street. Marcus wants to know about you too.","Pense na sua infância: esportes, brincadeiras, escola, a sua rua. O Marcus também quer saber de você."],
  prodDone:["Real task: you talked about your life then and now","Tarefa real: você falou da sua vida antes e agora"],prodUnit:["sentences","frases"],
  prod:[["Something that was normal for you, but isn't now","Algo que era normal para você, mas não é mais","I used to play volleyball in the street."],
   ["Something that wasn't normal for you in the past","Algo que não era normal para você no passado","I didn't use to like running."],
   ["A question for Marcus about his life in the 1990s","Uma pergunta para o Marcus sobre a vida dele nos anos 1990","Did you use to travel by bus?"]],
  need:[["\\bused to\\s+\\w+","Use used to + verb: I used to play volleyball in the street.","Use used to + verbo: I used to play volleyball in the street."],
   ["\\b(didn't|did not)\\s+use to\\s+\\w+|\\bnever used to\\s+\\w+","Use didn't use to + verb: I didn't use to like running.","Use didn't use to + verbo: I didn't use to like running."],
   ["\\bdid\\s+([\\w']+\\s+){1,5}use to\\s+\\w+","Use Did you use to + verb: Did you use to travel by bus?","Use Did you use to + verbo: Did you use to travel by bus?"]],
  checks:[["\\b(didn't|did not)\\s+used to\\b|\\bdid\\s+([\\w']+\\s+){1,3}used to\\b","After did or didn't, write use to, with no -d: I didn't use to like it.","Depois de did ou didn't, escreva use to, sem -d: I didn't use to like it."],
   ["(^|[.!?,]\\s*|\\b(and|but|so|because)\\s+)(i|you|we|they|he|she|my \\w+)\\s+use to\\b","In a positive sentence, write used to: I used to play.","Na frase afirmativa, escreva used to: I used to play."],
   ["\\b(am|is|are|was|were|i'm|he's|she's|we're|they're)\\s+used to\\s+(play|go|live|have|eat|watch|run|work|study|be|do|like|travel|walk|swim)\\b","Don't use be before used to: I used to play.","Não use be antes de used to: I used to play."],
   ["\\bused to\\s+(playing|going|living|having|eating|watching|running|working|studying|being|doing|liking|travelling|walking|swimming)\\b","After used to, use the base verb: I used to play.","Depois de used to, use o verbo na forma base: I used to play."]],
  prac:[
   ["My grandfather ___ a boat, but he sold it.",["used to have","use to have","used to having"],"grammar","Use used to + base verb. It was true in the past, but not now."],
   ["I ___ coffee, but now I drink three cups a day.",["didn't use to like","don't use to like","didn't used like"],"grammar","For a past negative, use didn't use to + verb."],
   ["Where ___ before you moved to Recife?",["did you use to live","you used to live","do you use to live"],"grammar","In a question, use did + person + use to."],
   ["There ___ a cinema in this street. Now it's a car park.",["used to be","used to being","use to be"],"grammar","Use used to with be for something that has changed."],
   ["In 2010, my sister ___ her leg at a basketball game.",["broke","used to break","has broken"],"grammar","It happened once, in a finished year, so use the past simple."],
   ["Our coach ___ with this team since March.",["has been","is","was"],"grammar","She started in March and she's still here, so use has been."],
   ["I've played the guitar ___ I was nine.",["since","for","from"],"grammar","I was nine is the start, so use since."]],
  cans:[["I can talk about life in the past: We used to train in an old gym.","Eu sei falar da vida no passado: We used to train in an old gym."],["I can say what wasn't normal: We didn't use to have screens.","Eu sei dizer o que não era normal: We didn't use to have screens."],["I can ask an older person about the past: Did many fans use to come?","Eu sei perguntar a uma pessoa mais velha sobre o passado: Did many fans use to come?"]]};
 I.l2.nuEx[Q]=["We used to train in an old gym with no heating.","We didn't use to have screens.","Did many fans use to come?"];
 GRSET(id,A,{use:"Use have or has + participle for a career or a season that continues: He's played here since 2018. He's scored 500 points this season. For one finished game, use the past simple.",pt:"Use have ou has + particípio para uma carreira ou temporada que continua: He has played here since 2018 (Ele joga aqui desde 2018). Para um jogo que já terminou, use o past simple: He scored 40 points last night. For é para o período, e since é para o início.",
  form:[["a career","He's played for this team since 2018."],["this season, so far","He's scored more than 500 points this season."],["for + period","He's been my hero for ten years."],["since + start","He's been here since 2018."],["a finished game","He made eight three-pointers last week."]],ex:["He's played for this team since 2018.","He hasn't missed a single game.","How many titles has he won?"],bad:["He plays for this team since 2018.","He's played for this team since 2018."]});
 GRADD(id,1,{t:Q,use:"Use used to + verb for habits and situations that were normal in the past, but not now. With did and didn't, write use to. For one moment, use the past simple.",pt:"Used to + verbo mostra o que era normal no passado e não é mais: We used to train in an old gym (A gente treinava num ginásio velho). Com did e didn't, escreva use to, sem -d. Para um momento só, use o past simple: I scored in the last second.",
  form:[["positive","We used to train in an old gym."],["negative","We didn't use to have screens."],["question","Did many fans use to come?"],["a situation","Jamal used to be in my team."],["one moment","I scored in the last second."]],ex:["My mom used to make soup for all of them!","We didn't use to have screens.","Did you use to wear gloves?"],bad:["We use to train in an old gym.","We used to train in an old gym."]});
 GR[id].qc=[["My cousin ___ three medals so far.",["has won","wins","is winning"]],["I've been a member of this club ___ April.",["since","for","in"]],["We ___ a dog, but now we have two cats.",["used to have","use to have","are used to have"]],["Did your parents ___ in the same street?",["use to live","used live","use to living"]]];
 XP1.par(id,[
  [[["**have / has** + participle: a career or a season that continues.",["He**'s played** for this team since 2018."]],["**for** + a period. **since** + the start.",["He's been my hero **for** ten years.","He's been here **since** 2018."]],["past simple: one finished game.",["He **made** eight three-pointers last week."]]],
   {tips:["Is he still in the team? Use has played.","So far and this season often go with the present perfect.","Last night, last week and in 2019 go with the past simple."],tl:[["Ele joga aqui desde 2018.","He's played here since 2018."],["Ele é meu ídolo há dez anos.","He's been my hero for ten years."],["Ele fez 41 pontos ontem à noite.","He scored 41 points last night."]],note:"Portuguese says “ele joga aqui desde 2018”, in the present. English looks back to the start: He's played here since 2018."},
   "Still in the team? HAS PLAYED. One game last night? SCORED.","has,have,since,for,so far,this season",["joga aqui desde|played here since","é meu ídolo há|been my hero for","fez|scored"]],
  [[["**used to** + verb: it was normal, but not now.",["We **used to train** in an old gym."]],["**didn't use to** + verb: it wasn't normal.",["We **didn't use to have** screens."]],["**Did** + person + **use to**…?",["**Did** many fans **use to come**?"]]],
   {tips:["After did and didn't, write use to, with no -d.","For one moment in the past, use the past simple.","Used to is only for the past. For now, use usually: I usually train on Mondays."],tl:[["A gente treinava num ginásio velho.","We used to train in an old gym."],["A gente não tinha telão.","We didn't use to have screens."],["Vinham muitos torcedores?","Did many fans use to come?"]],note:"Portuguese shows this with the end of the verb: “treinava”, “tinha”, “vinham”. English uses two words before the verb: used to."},
   "Then it was normal, and now it's over: USED TO!","used to,didn't use to,did",["treinava|used to train","não tinha|didn't use to have","Vinham|Did,use to come"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'Jamal Reed '+r("joined")+' the team in 2018, and he'+y("'s played")+' here '+y("since")+' then. He'+y("'s scored")+' more than 500 points this season. Last week he '+r("made")+' eight three-pointers, and you '+r("broke")+' a lamp!',
  tl:{aria:"Timeline: Jamal joined the team in 2018 and he still plays there. Last week he made eight three-pointers.",real:[{x:138,t:"2018",lab:"joined",rest:" the team",sub:"past simple"},{x:450,t:"last week",lab:"made",rest:" eight",sub:"past simple"}],spans:[{x1:138,x2:575,y:118,w:7}],ghost:[],boxes:[{x1:8,x2:300,to:138,l:['He<tspan class="gsy">\'s played</tspan> here','<tspan class="gsy">since</tspan> 2018.']},{x1:318,x2:632,to:450,l:['He <tspan class="gsr">made</tspan> eight','three-pointers.']}],arrow:null,now:575},
  vrows:[{t:"2018",k:"real",tx:'Jamal '+r("joined")+' the team.',im:'He'+y("'s played")+' here '+y("since")+' 2018.'},{t:"last week",k:"real",tx:'He '+r("made")+' eight three-pointers.'}],vnow:"He still plays for this team.",
  leg:leg("Pink = finished: past simple","Yellow = until now: have or has + participle"),
  rule:"The career or season continues? Use have or has + participle.",
  uses:[{n:"A career until now",v:{t:{sp:[[90,230,"still here","y"]],d:[[90,"2018","o",72]]}},u:"Use since with the start, and for with a period.",e:"He[’s played] for this team **since** 2018."},
   {n:"This season, so far",v:{s:[["has","v"],["scored","v"],["so far","k"]]},u:"You count until now, and the number can grow.",e:"He[’s scored] 500 points this season."},
   {alt:1,n:"One finished game",v:{t:{d:[[125,"last week","o"]]}},u:"You say when, so use the past simple.",e:"He [made] eight three-pointers last week."}],
  pt:"Ele joga aqui desde 2018 = He's played here since 2018 · É meu ídolo há dez anos = He's been my hero for ten years",
  bad:["He plays here since 2018.",'He'+y("'s played")+' here since 2018.'],
  tip:'Portuguese says “ele joga aqui desde 2018”, in the present. English looks back to the start, so use '+y("has played")+' with '+y("since")+'.',
  qs:[["I ___ this player since I was a child.",["have loved","love","am loving"]],["The Lions ___ three games last month.",["won","have won","have win"]],["When did you break a lamp?",["During a game on TV.","During a game at the arena.","During a party at home."]]],
  ptx:{rule:"A carreira ou a temporada continua? Use have ou has + particípio.",n:["Uma carreira até hoje","Nesta temporada, até agora","Um jogo que já terminou"],u:["Use since com o início e for com um período.","Você conta até agora, e o número pode crescer.","Você diz quando foi, então use o past simple."],note:[null,null,null],
   leg:leg("Rosa = terminado: past simple","Amarelo = até agora: have ou has + particípio"),
   tip:'Em português dizemos “ele joga aqui desde 2018”, no presente. O inglês olha para trás, até o início: use '+y("has played")+' com '+y("since")+'.'}};
 GSL[id][Q]={
  story:'In the 1990s, Marcus '+y("used to train")+' in an old gym. The club '+y("didn't use to have")+' screens, so Bob '+y("used to shout")+' the score. In 1998, Marcus '+r("scored")+' in the last second, and his team '+r("won")+' the final.',
  tl:{aria:"Timeline: in the 1990s Marcus used to train in an old gym. In 1998 he scored in the final. Now he coaches children.",real:[{x:330,t:"1998",lab:"scored",rest:"",sub:"one moment"}],spans:[{x1:100,x2:440,y:122,w:9}],ghost:[],boxes:[{x1:8,x2:290,to:170,l:['He <tspan class="gsy">used to train</tspan>','in an old gym.']},{x1:318,x2:632,to:330,l:['He <tspan class="gsr">scored</tspan> in the','last second.']}],arrow:null,now:575},
  vrows:[{t:"1990s",k:"real",tx:'Marcus '+y("used to train")+' in an old gym.'},{t:"1998",k:"real",tx:'He '+r("scored")+' in the last second.'}],vnow:"Now he coaches children.",
  leg:leg("Pink = one moment: past simple","Yellow = normal in the past, but not now: used to"),
  rule:"used to + verb = it was normal in the past, but not now.",
  uses:[{n:"Then, but not now",v:{two:[["then","We **used to** train in a gym.",1],["now","They train in an arena.",1]]},u:"Use it for habits and for situations.",e:"Jamal [used to be] in my team."},
   {n:"With did and didn’t",v:{s:[["didn’t","k"],["use to","v"],["have","v"]],note:"Did you use to have…?"},u:"Did shows the past, so use has no -d.",e:"We **didn’t** [use to have] screens."},
   {alt:1,n:"One moment",v:{t:{d:[[125,"1998","o"]]}},u:"It happened once, so use the past simple.",e:"I [scored] in the last second."}],
  pt:"a gente treinava = we used to train · a gente não tinha = we didn't use to have · ele era = he used to be",
  bad:["We use to train in an old gym.",'We '+y("used to train")+' in an old gym.'],
  tip:'In Portuguese, the end of the verb shows the habit: “treinava”. In English, put '+y("used to")+' before the verb: We '+y("used to train")+' here.',
  qs:[["My dad ___ curly hair. Now he has no hair!",["used to have","use to have","used to having"]],["Did you ___ afraid of dogs?",["use to be","used be","use to being"]],["Who used to shout the score?",["Bob.","Marcus.","The fans."]]],
  ptx:{rule:"used to + verbo = era normal no passado, mas não é mais.",n:["Antes, mas não agora","Com did e didn’t","Um momento só"],u:["Serve para hábitos e para situações.","Did já mostra o passado, então use fica sem -d.","Aconteceu uma vez, então use o past simple."],note:[null,"Did you use to have…?",null],two:[["antes","agora"],null,null],
   leg:leg("Rosa = um momento: past simple","Amarelo = normal no passado, mas não agora: used to"),
   tip:'Em português, o fim do verbo mostra o hábito: “treinava”. Em inglês, coloque '+y("used to")+' antes do verbo: We '+y("used to train")+' here.'}};
 GXWHY[id]=[{x:["He plays here since 2018"],pt:["Ele [joga] aqui [desde] 2018.","Ele [é] meu ídolo [há] dez anos."],en:["He['s played] here [since] 2018.","He['s been] my hero [for] ten years."],tip:"It started in the past and it's still true, so use the present perfect."},
  {x:["I use to play here"],pt:["A gente [treinava] aqui.","A gente [não tinha] telão."],en:["We [used to train] here.","We [didn't use to have] screens."],tip:"Write used to in positive sentences, and use to after did and didn't."}];
 EXP[id]=["c|so far|until now|até agora|They've won fifteen games so far.","c|a single game|even one game|nenhum jogo, um jogo sequer|He hasn't missed a single game.","c|Good choice!|you say this when you like what someone chose|Boa escolha!|Reed is my favourite. — Good choice!","c|What was it like?|you ask someone to describe an experience|Como era?|You played here in the 1990s? What was it like?","c|by one point|the difference at the end of a game|por um ponto|We won the final by one point."].concat(EXP[id]);
 WV[id]=["🏀|basketball|basquete|a sport with a ball and two hoops","⭕|hoop|aro, cesta|the ball goes through it","🎯|three-pointer|bola de três|a shot from far away","💥|dunk|enterrada|a player jumps and puts the ball into the hoop with the hands","🔁|rebound|rebote|you catch the ball after a missed shot","🤝|assist|assistência|a pass that helps another player to score","🙌|free throw|lance livre|a shot that you get after a foul","⏱️|timeout|pedido de tempo|a short stop when the coach talks to the team","🏟️|arena|arena, ginásio|a big building for games and concerts","📅|season|temporada|the months when the teams play","🏆|title|título|you win it when you are the champion","📣|coach|técnico(a)|the person who trains the team"];
 m.match=[["🏀","ball"],["⛹️","player"],["⏱️","timeout"],["🎯","three-pointer"],["🔁","rebound"],["🤝","assist"],["🏟️","arena"],["🏆","title"]];
 m.quiz=[
  ["He ___ for the Lions since 2018.",["has played","plays","played"],"He started in 2018 and he still plays there, so use has played."],
  ["She's been a coach ___ ten years.",["for","since","during"],"Ten years is a period, so use for."],
  ["How many points ___ so far this season?",["has he scored","is he scoring","he has scored"],"So far means until now. In a question, has comes before he."],
  ["He ___ 40 points last night.",["scored","has scored","have scored"],"Last night is finished, so use the past simple."],
  ["A shot from far away is a ___.",["three-pointer","free throw","dunk"],"A shot from behind the long line gives the team three points."],
  ["You catch the ball after a missed shot. It's a ___.",["rebound","assist","dunk"],"A rebound comes after a shot that doesn't go in."],
  ["Before the internet, my dad ___ the scores in the newspaper.",["used to read","use to read","used to reading"],"It was a habit in the past, so use used to + base verb."],
  ["This arena ___ a market hall before 1990.",["used to be","use to be","used to being"],"It was a market hall, but it isn't now, so use used to be."]];
 m.speed=[["He plays here since 2020.",0,"He's played here since 2020."],["She's won three titles so far.",1],["He has scored 40 points last night.",0,"He scored 40 points last night."],["I've been a fan for ten years.",1],["They have winned the title.",0,"They have won the title."],["He's never missed a game this season.",1]];
 m.build=["He has played here since 2015.","She has scored thirty points this season.","They have won four titles so far.","I've been a fan for ten years."];
 if(m.raceX.indexOf("He made eight three-pointers last night.")<0)m.raceX.push("He made eight three-pointers last night.");
 CAN[id]="talk about a player's career and about life in the past";if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo falar da carreira de um jogador e da vida no passado.";
 XP1.fix(id,{"He ___ for the Celtics since 2017.|has played":null,"She ___ here since 2019.|has played":null,"___ you ever seen an NBA game?|Have":null,"Did you ever seen an NBA game?|Have you ever seen an NBA game?":null,"How many points ___ so far this season?|has she scored":null,"They ___ the title three times so far.|have won":null,"They ___ 110 points last night.|scored":null,"He ___ 50 points last Sunday.|scored":null});
 LESSON_GAME[id]=["hoops","darts"];
})();
