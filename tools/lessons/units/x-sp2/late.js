/* Sports (08/12): Tennis, Surfing, Formula 1, MMA & martial arts. One point per lesson. */
var XT={y:function(s){return '<b class="gsy">'+s+'</b>'},r:function(s){return '<b class="gsr">'+s+'</b>'},
 nl:{warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],nuLabel:"Same grammar, new use",nuEyebrow:["Same grammar, new use","Mesma gramática, novo uso"],prodUnit:["sentences","frases"]},
 /* par = [uses,gx,hook,kw,hlt] of each point, in the order of GR */
 par:function(id,P){[USES,GX,HOOK,KW,HLT].forEach(function(o,k){o[id]=P.map(function(p){return p[k]})})},
 /* every list of game sentences of the module */
 lists:function(id){var A=[],m=mod(id);Object.keys(LSNX).forEach(function(n){var S=LSNX[n][id];if(S)["q","z","b"].forEach(function(k){A.push(S[k])})});Object.keys(BK[id]).forEach(function(k){A.push(BK[id][k])});A.push(m.raceX,ZAPX[id],typeof XQ!=="undefined"&&XQ[id]);return A.filter(Array.isArray)},
 /* takes out old sentences (exact beginnings) */
 out:function(id,L){XT.lists(id).forEach(function(a){for(var i=a.length-1;i>=0;i--)if(typeof a[i]==="string"&&L.some(function(s){return a[i].indexOf(s)===0}))a.splice(i,1)})},
 /* other wrong options: {"question|right":"wrong|wrong"} */
 fix:function(id,F){XT.lists(id).forEach(function(a){a.forEach(function(x,i){if(typeof x!=="string")return;var k=x.split("|").slice(0,2).join("|");if(F[k])a[i]=k+"|"+F[k]})})},
 /* each sentence goes to the lesson of its point. f(label,sentence) = lesson, 0 (only the games of the whole module) or null (stays) */
 home:function(id,f){[1,2].forEach(function(n){var S=LSNX[n][id];if(!S)return;var T=LSNX[3-n][id]||(LSNX[3-n][id]={q:[],z:[],b:[]});["q","z","b"].forEach(function(k){T[k]=T[k]||[];S[k]=(S[k]||[]).filter(function(x){var t=f(QL.lab(x),x);if(t==null||t===n)return true;
  if(t){if(T[k].indexOf(x)<0)T[k].push(x)}else{var B=k==="q"?BK[id].g:k==="z"?ZAPX[id]:mod(id).raceX;if(B.indexOf(x)<0)B.push(x)}return false})})})}};

/* ---------- Tennis (B1): 1 first conditional · 2 if and unless ---------- */
(function(){
 var id="sp-tennis",m=mod(id),I=INPUT2[id],A="First conditional for match moments",Q="If and unless: planning the game",SC="The score, the calls and the shots",y=XT.y,r=XT.r;
 m.g="If she wins this game, she'll win the match · Unless it rains, we'll play at seven";
 Object.assign(m.sit,{en:"You're watching a tennis final on TV with your friend Emma. She doesn't know the rules.",pt:"Você está assistindo a uma final de tênis na TV com a sua amiga Emma. Ela não conhece as regras.",pic:"🎾🏆🍕",
  turns:[
   ["What will happen if she wins this point?",["If she wins this point, she'll win the set.","If she will win this point, she'll win the set.","If she win this point, she'll win the set."],"After if, use the present. With she, the verb needs -s."],
   ["Why did the umpire say “love”?",["Love is zero. If she wins a point, she'll have fifteen.","Love is zero. If she will win a point, she has fifteen.","Love is zero. If she win a point, she'll have fifteen."],"After if, use the present. For the result, use will."],
   ["And what will they do if it rains?",["If it rains, they'll close the roof.","If it will rain, they'll close the roof.","If rains, they'll close the roof."],"The weather needs it: if it rains."],
   ["Do you want to watch the next match too?",["Yes! I'll be sad if I miss it.","Yes! I'll be sad if I'll miss it.","Yes! I'm be sad if I miss it."],"The result can come first: I'll be sad if I miss it."]]});
 GRSET(id,A,{use:"Use if + present simple for something that is possible in the match. Use will + verb for the result. The if part can come first or second.",
  pt:"Depois de if, use o presente: If she wins = Se ela ganhar. No resultado, use will: she'll win the match = ela vai ganhar a partida. Nunca use will logo depois de if para falar dessa possibilidade.",
  form:[["If comes first","If she wins this game, she'll win the match."],["The result comes first","They'll close the roof if it rains."],["Negative","If she doesn't win it, we'll be here all night."],["Question","What will happen if she loses this point?"]],
  ex:["If she wins this game, she'll win the match.","If she gets the first one, she'll have a match point.","What will happen if she doesn't get it?"],bad:["If she will win, I'll scream.","If she wins, I'll scream."]});
 delete GR[id].pts[0].warn;
 GRADD(id,1,{t:Q,use:"Unless means if … not. Use a positive verb in the present after it. For the result, use will or won't.",
  pt:"Unless quer dizer a não ser que, ou se … não. O verbo que vem depois fica no presente e na forma afirmativa: Unless you hurry, we'll miss it = Se você não se apressar, vamos perder.",
  form:[["if","If you book it now, it'll be yours."],["if … not","If you don't wear proper shoes, you'll slip."],["unless","Unless you hear from me, you'll play as planned."],["The result comes first","We won't play unless it stops raining."]],
  ex:["If it rains, I'll call you before six.","Unless you hear from me, you'll play as planned.","Unless she changes them, she won't get past me!"],bad:["Unless you don't hurry, we'll be late.","Unless you hurry, we'll be late."]});
 GRSET(id,SC,{form:[["0","fifteen–love = 15–0"],["The same score","thirty all = 30–30"],["40–40","deuce"],["After deuce","advantage Silva"],["The end","Game, set and match!"],["let","The serve touches the net and goes in. Serve again."],["fault","The serve goes into the net or out."]],
  ex:["It's thirty all.","Deuce! Advantage Silva!"]});
 GRADD(id,3,{t:"Asking the club: the right question",use:"Choose the question for what you want to know. To ask if something exists, use Is there or Are there.",
  pt:"Escolha a pergunta pelo que você quer saber. Para perguntar se existe, use Is there ou Are there, e não have: Is there a court free? = Tem uma quadra livre?",
  form:[["It exists","Is there a court free at seven?"],["Price","How much is a court?"],["Permission","Can we rent rackets?"],["Time","What time do you open?"],["Place","Where are the courts?"]],
  ex:["Is there a court free tomorrow at seven?","Can we rent rackets?"],bad:["Have a court free at seven?","Is there a court free at seven?"]});
 GR[id].qc=[["If this ball ___ out, she'll win the title.",["goes","will go","go"]],["My dad ___ me a lift if the bus is late.",["will give","giving","give"]],["___ you call them today, the club will be full.",["Unless","If","When"]],["I'll wait here unless you ___ my help.",["need","don't need","will need"]]];
 XT.par(id,[
  [[["**if** + present: it's possible.",["**If** she **wins** this game…"]],["**will** + verb: the result.",["…she**'ll win** the match."]],["**Questions** with will.",["What **will happen if** she **loses**?"]]],
   {tips:["After if, use the present, even for tomorrow.","When if comes first, use a comma. When if comes second, don't.","With he, she and it, the verb needs -s: if she wins."],tl:[["Se ela ganhar, vai levar a taça.","If she wins, she'll get the cup."],["Se chover, vão fechar o teto.","If it rains, they'll close the roof."],["O que vai acontecer se ela perder?","What will happen if she loses?"]],note:"Portuguese has a special form after se: ganhar, chover, perder. English uses the simple present: wins, rains, loses."},
   "IF takes the PRESENT. The RESULT takes WILL.","If,if,will,'ll,won't",["Se ela ganhar|If she wins","vai levar|'ll get","Se chover|If it rains","vão fechar|'ll close"]],
  [[["**if**: when the condition is true.",["**If** you **book** it now, it**'ll be** yours."]],["**unless** = if … not.",["**Unless** you **hurry**, we**'ll miss** it."]],["**won't … unless**: the only way.",["We **won't play unless** it **stops** raining."]]],
   {tips:["Unless already has the idea of not. Keep the verb positive.","Change unless to if … not to check your sentence.","Never use will just after unless."],tl:[["Se vocês não se apressarem, vão perder a quadra.","Unless you hurry, you'll lose the court."],["A não ser que chova, vamos jogar.","Unless it rains, we'll play."],["Só vou se você for.","I won't go unless you go."]],note:"Portuguese says “a não ser que chova”. English says unless it rains, with the simple present."},
   "UNLESS has a NOT inside. Don't put another one!","unless,Unless,if,If,will,won't,'ll",["Se vocês não se apressarem|Unless you hurry","A não ser que chova|Unless it rains","Só vou se|won't go unless"]],
  [[["**Love** = 0.",["It's fifteen–**love**."]],["**All** = the same score.",["It's thirty **all**."]],["**Deuce** = 40–40.",["After **deuce**, one player gets **advantage**."]]],
   {tips:["Say the server's score first.","A let is on the serve, and the player serves again.","On the court, people say Nice shot! or Was that in?"],tl:[["Quinze a zero","fifteen–love"],["Trinta iguais","thirty all"],["Vantagem da Silva","advantage Silva"]],note:"Portuguese says zero and iguais. Tennis English says love and all."},
   "Zero is LOVE. The same score is ALL. 40–40 is DEUCE.","love,all,deuce,advantage,let,fault",["zero|love","iguais|all","Vantagem|advantage"]],
  [[["**Is there…?** It exists.",["**Is there** a court free?"]],["**How much…?** The price.",["**How much is** a court?"]],["**Can we…?** Permission.",["**Can we** rent rackets?"]]],
   {tips:["Don't use have to ask if something exists.","For a plural price, use How much are.","For the address, use Where is."],tl:[["Tem quadra livre?","Is there a court free?"],["Quanto é?","How much is it?"],["Dá para alugar raquetes?","Can we rent rackets?"]],note:"Portuguese uses tem for “exists”. English uses there is."},
   "TEM uma quadra? IS THERE a court?","Is there,How much,Can we,What time,Where",["Tem|Is there","Quanto é|How much is","Dá para|Can we"]]]);
 GXWHY[id]=[{x:["If she will win this point"],pt:["[Se ela ganhar] este ponto, ela vai ganhar o set."],en:["[If she wins] this point, she['ll win] the set."],tip:"Use the present after if, and will in the result."},
  {x:["Unless you don't hurry"],pt:["[Se você não se apressar], vamos perder o jogo."],en:["[Unless you hurry], we['ll miss] the game."],tip:"Unless already means if … not."},
  {x:["fifteen–zero","thirty–equal"],pt:["quinze a [zero]","trinta [iguais]"],en:["fifteen–[love]","thirty [all]"],tip:"In tennis, zero is love and iguais is all."},
  {x:["Have a court free?"],pt:["[Tem] uma quadra livre?"],en:["[Is there] a court free?"],tip:"Use Is there to ask if something exists."}];
 I.grN=1;delete LSCUTS[id];delete LSCUTS[id+"#2"];
 I.conv=[
  ["them","OK, I've never watched a whole tennis match. Who's winning?","Tá, eu nunca assisti a uma partida de tênis inteira. Quem está ganhando?"],
  ["me","Silva, the one in white. She won the first set, and she's five–four up in this one.","A Silva, a de branco. Ela ganhou o primeiro set e está com cinco a quatro neste."],
  ["them","So is it nearly over?","Então está quase acabando?"],
  ["me","Maybe. **If** she **wins** this game, she**'ll win** the match. And that big silver cup!","Talvez. Se ela ganhar este game, vai ganhar a partida. E aquela taça de prata enorme!"],
  ["them","Wait, the umpire said “fifteen–love”. Is that romantic?","Espera, a juíza disse “fifteen–love”. Isso é romântico?"],
  ["me","Ha ha, no! Love means zero. **If** the other player **gets** a point, it**'ll be** fifteen all.","Haha, não! Love quer dizer zero. Se a outra jogadora fizer um ponto, vai ficar quinze iguais."],
  ["them","What a shame! I was hoping for a wedding.","Que pena! Eu estava torcendo por um casamento."],
  ["me","Look, now it's forty–forty. We call that deuce.","Olha, agora está quarenta a quarenta. A gente chama isso de deuce."],
  ["them","And how long does deuce last? My pizza is in the oven!","E quanto tempo dura o deuce? A minha pizza está no forno!"],
  ["me","Who knows? She needs two points in a row. **If** she **gets** the first one, she**'ll have** a match point.","Quem sabe? Ela precisa de dois pontos seguidos. Se fizer o primeiro, vai ter um match point."],
  ["them","And what **will happen if** she **doesn't get** it?","E o que vai acontecer se ela não fizer?"],
  ["me","**If** they **go** back to deuce every time, we**'ll be** here all night. And your pizza **will burn**!","Se elas voltarem para o deuce toda hora, vamos ficar aqui a noite inteira. E a sua pizza vai queimar!"],
  ["them","Come on, Silva! Do it for my pizza! … Yes! She did it!","Vai, Silva! Faz isso pela minha pizza! … Isso! Ela conseguiu!"],
  ["me","Game, set and match! Now run, Emma! I can smell something.","Fim de jogo! Agora corre, Emma! Estou sentindo um cheiro."]];
 I.brk=[0,4,7,10];I.ans=[-1,3,6,12];
 I.convQs=[
  ["What is happening in this conversation?",["You're explaining a sport to a friend.","You're planning a game with a friend.","You're cooking for a friend after a match."],"gist","Emma doesn't know the rules, and you explain them during the final."],
  ["What does Silva need to become the champion?",["One more game.","One more set.","Two more sets."],"inference","She won the first set. If she wins this game, she'll win the match."],
  ["Why was Emma thinking of a wedding?",["She didn't know the tennis meaning of a word.","She saw a player in a long white dress.","She heard that two players were in love."],"inference","The umpire said love, and Emma didn't know that it means zero."],
  ["Why does Emma want the match to end soon?",["Her dinner is in danger.","She finds tennis boring.","She has to go home."],"inference","If the match is long, the pizza in the oven will burn."]];
 I.text.body="Brazil's Rita Silva won her first big title yesterday after a dramatic final. She took the first set 6–3, but her opponent fought back in the second. At 5–4, Silva was one game from the title. “I told myself: **if** you **stay** calm, you**'ll win** this,” she said later.\n\nThe final point was long, with more than twenty shots. When the ball landed out, Silva fell to the ground and cried. “**If** I **start** talking about my family, I**'ll cry** again,” she told reporters.\n\nHer coach believes that there is more to come. “**If** she **keeps** working this hard, she**'ll be** in the top ten next year,” he said. “But **if** she **doesn't take** a holiday first, her mother **won't speak** to me again!”";
 I.text.pt="A brasileira Rita Silva conquistou ontem o seu primeiro grande título depois de uma final emocionante. Ela venceu o primeiro set por 6–3, mas a adversária reagiu no segundo. Com 5–4, Silva estava a um game do título. “Eu disse a mim mesma: se você ficar calma, vai ganhar”, contou depois.\n\nO último ponto foi longo, com mais de vinte golpes. Quando a bola caiu fora, Silva se jogou no chão e chorou. “Se eu começar a falar da minha família, vou chorar de novo”, disse aos repórteres.\n\nO técnico dela acredita que vem mais por aí. “Se ela continuar trabalhando assim, vai estar entre as dez melhores no ano que vem”, disse. “Mas, se ela não tirar férias antes, a mãe dela nunca mais vai falar comigo!”";
 I.textQs=[
  ["What is the report mainly about?",["How a player won an important match.","Why a coach decided to stop working.","What the rules of a long point are."],"gist","It tells the story of Silva's first big title."],
  ["Silva's opponent gave up in the second set.",["False","True","The text doesn't say"],"tfng","Her opponent fought back, so she didn't give up."],
  ["Why did Silva fall to the ground?",["She was full of emotion.","She had hurt her leg.","She had lost the last point."],"feeling","The ball landed out, so the title was hers. She cried because she was happy."],
  ["What does the coach believe about Silva?",["Hard work will take her even higher.","She's already one of the ten best players.","She should change her coach next year."],"inference","If she keeps working this hard, she'll be in the top ten."],
  ["Who would like Silva to rest?",["Her mother.","Her coach.","The reporters."],"inference","If Silva doesn't take a holiday, her mother won't speak to the coach again."]];
 I.l2=Object.assign({},XT.nl,{who:"Receptionist",name:"Dan",
  sit:{t:"Booking a court",en:"After the final on TV, you and Emma want to play tennis tomorrow evening. You call the Sunset Tennis Club.",pt:"Depois da final na TV, você e a Emma querem jogar tênis amanhã à noite. Você liga para o Sunset Tennis Club.",pic:"📞🎾🩴"},
  warm:[
   ["If my sister ___ the match, she'll phone us.",["wins","will win","win"],"recall","After if, use the present. With she, the verb needs -s."],
   ["I'll lend you my racket if you ___ careful.",["are","will be","be"],"recall","After if, use the present, even when if comes second."],
   ["If we get up late, we ___ the first game.",["'ll miss","missing","'ll to miss"],"recall","For the result, use will + verb, with no to."],
   ["What ___ if nobody brings the balls?",["will we do","we will do","do we will"],"recall","In a question, will comes before the person."]],
  conv:[
   ["them","Sunset Tennis Club, Dan speaking. How can I help?","Sunset Tennis Club, aqui é o Dan. Como posso ajudar?"],
   ["me","Hi! Is there a court free tomorrow at seven? My friend and I watched the final last night.","Oi! Tem uma quadra livre amanhã às sete? Eu e a minha amiga assistimos à final ontem à noite."],
   ["them","Ha ha, you and the whole city! There's one court left. **If** you **book** it now, it**'ll be** yours.","Haha, vocês e a cidade inteira! Sobrou uma quadra. Se você reservar agora, ela é sua."],
   ["me","Great! We don't have rackets. Can we rent them?","Ótimo! Não temos raquetes. Dá para alugar?"],
   ["them","Sure, five dollars each. **If** you **become** members, you **won't pay** anything for them.","Claro, cinco dólares cada. Se vocês virarem sócios, não vão pagar nada por elas."],
   ["me","Let's wait. **Unless** we **fall** in love with tennis, we**'ll** only **play** once!","Vamos esperar. A não ser que a gente se apaixone por tênis, só vamos jogar uma vez!"],
   ["them","OK! But please be on time. **Unless** you**'re** here by quarter past, we**'ll give** your court to someone else.","Certo! Mas seja pontual, por favor. Se vocês não chegarem até sete e quinze, vamos passar a quadra para outra pessoa."],
   ["me","Don't worry. And what **will happen if** it **rains**?","Pode deixar. E o que acontece se chover?"],
   ["them","**If** it **rains**, I**'ll call** you before six. **Unless** you **hear** from me, you**'ll play** as planned.","Se chover, eu ligo antes das seis. A não ser que eu ligue, vocês jogam como combinado."],
   ["me","Perfect. Do we have to wear white, like the players on TV?","Perfeito. Temos que usar branco, como os jogadores da TV?"],
   ["them","No, wear anything comfortable. But **if** you **don't wear** sports shoes, you**'ll slip**.","Não, usem qualquer roupa confortável. Mas, se não usarem tênis esportivo, vão escorregar."],
   ["me","Good to know. My friend wants to play in flip-flops!","Bom saber. A minha amiga quer jogar de chinelo!"],
   ["them","In flip-flops? **Unless** she **changes** them, she **won't get** past me!","De chinelo? Se ela não trocar, não passa por mim!"],
   ["me","I'll tell her tonight. See you tomorrow, Dan!","Vou avisar hoje à noite. Até amanhã, Dan!"]],
  brk:[0,3,6,9],ans:[-1,5,8,12],
  convQs:[
   ["Why are you calling the club?",["To arrange a game for the next day.","To become a member of the tennis club.","To ask about the final on TV."],"gist","You want a court for tomorrow at seven."],
   ["Why don't you become a member now?",["You aren't sure that you'll play again.","You think that it's too expensive.","You already have your own rackets."],"inference","Unless you fall in love with tennis, you'll only play once."],
   ["Dan doesn't call you before six. What does that mean?",["The game will happen.","The court isn't free.","It's raining at the club."],"paraphrase","Unless you hear from him, you'll play as planned."],
   ["What is Dan thinking about when he talks about shoes?",["Your safety.","The club's colours.","The price of the court."],"inference","If you don't wear sports shoes, you'll slip."]],
  nuT:Q,nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: booking a court",use:"Use these questions when you call a sports club.",pt:"Use estas perguntas quando ligar para um clube.",
   form:[["A free court","Is there a court free tomorrow at seven?"],["The price","How much is it for an hour?"],["Renting","Can we rent rackets?"]],ex:[],bad:[["Have a court free tomorrow?","Is there a court free tomorrow?"]]}],
  prodStep:"Your turn: plan a game",prodTitle:["Plan a game or a trip with a friend","Planeje um jogo ou um passeio com um amigo ou uma amiga"],
  prodIntro:["You and a friend are going to do something together at the weekend. Write 3 messages about the plan.","Você vai fazer alguma coisa com um amigo ou uma amiga no fim de semana. Escreva 3 mensagens sobre o plano."],
  prodDone:["Real task: you planned a day with a friend","Tarefa real: você planejou um dia com um amigo ou uma amiga"],prodUnit:["messages","mensagens"],
  prod:[["What you'll do if the weather is bad (if)","O que vocês vão fazer se o tempo estiver ruim (if)","If it rains, we'll go to the cinema."],
   ["The plan, with unless","O plano, com unless","Unless you call me, I'll meet you at nine."],
   ["What will happen if your friend is late or forgets something","O que vai acontecer se a outra pessoa se atrasar ou esquecer alguma coisa","If you forget your ticket, they won't let you in."]],
  need:[["\\bif\\b.*(\\b(will|won't|can|can't|could|might|may|should|going to|let's)\\b|'ll\\b)|(\\b(will|won't|can|can't|could|might|may|should|going to|let's)\\b|'ll\\b).*\\bif\\b","Use if + present, and will for the result: If it rains, we'll go to the cinema.","Use if + presente, e will no resultado: If it rains, we'll go to the cinema."],
   ["\\bunless\\s+\\w+","Use unless + present: Unless you call me, I'll meet you at nine.","Use unless + presente: Unless you call me, I'll meet you at nine."],
   ["\\b(if|unless)\\b.*(\\b(will|won't|can|can't|could|might|may|should|going to|let's)\\b|'ll\\b)|(\\b(will|won't|can|can't|could|might|may|should|going to|let's)\\b|'ll\\b).*\\b(if|unless)\\b","Use if or unless, and will for the result: If you're late, I'll go without you.","Use if ou unless, e will no resultado: If you're late, I'll go without you."]],
  checks:[["\\b(if|unless)\\s+(it|we|you|i|they|he|she|the \\w+|my \\w+)(\\s+(will|won't)\\b|'ll\\b)","After if and unless, use the present: if it rains.","Depois de if e unless, use o presente: if it rains."],
   ["\\bunless\\s+(it|we|you|i|they|he|she|the \\w+|my \\w+)\\s+(don't|doesn't|isn't|aren't)\\b","Unless already means if … not, so use a positive verb: unless you call me.","Unless já tem o sentido de não, então o verbo fica afirmativo: unless you call me."],
   ["\\b(if|unless)\\s+(rains|is (raining|sunny|hot|cold|late|too|full|closed))\\b","Don't forget it: if it rains.","Não esqueça o it: if it rains."],
   ["\\b(if|unless)\\s+(it|he|she)\\s+(rain|snow|start|stop|call|come|arrive|forget|want|need|have|go|get)\\b","With he, she and it, the verb needs -s: if it rains.","Com he, she e it, o verbo precisa de -s: if it rains."],
   ["(\\b(will|won't)|'ll)\\s+to\\s+\\w+","After will, use the verb with no to: we'll play.","Depois de will, use o verbo sem to: we'll play."]],
  prac:[
   ["___ you hurry, we'll miss the bus to the club.",["Unless","If","When"],"grammar","It means if you don't hurry, so use unless."],
   ["I won't play tomorrow unless my knee ___ better.",["feels","will feel","doesn't feel"],"grammar","After unless, use a positive verb in the present."],
   ["If the café ___ closed, we'll eat at home.",["is","will be","being"],"grammar","After if, use the present."],
   ["Unless you wear a hat, you ___ a headache.",["'ll get","got","getting"],"grammar","This is the result, so use will + verb."],
   ["Where ___ if the car park is full?",["will you park","you will park","do you will park"],"grammar","In a question, will comes before the person."],
   ["Members ___ pay for rackets. They're free.",["don't have to","mustn't","haven't to"],"grammar","It isn't necessary to pay, so use don't have to."],
   ["I've had this racket ___ my birthday.",["since","for","from"],"grammar","My birthday is the moment when it started, so use since."]],
  cans:[["I can book a court: Is there a court free tomorrow at seven?","Eu sei reservar uma quadra: Is there a court free tomorrow at seven?"],["I can explain a plan with if: If it rains, I'll call you.","Eu sei explicar um plano com if: If it rains, I'll call you."],["I can give a condition with unless: Unless you hear from me, we'll play.","Eu sei dar uma condição com unless: Unless you hear from me, we'll play."]]});
 I.l2.nuEx[Q]=["If you book it now, it'll be yours.","Unless you hear from me, you'll play as planned.","Unless she changes them, she won't get past me!"];
 GSL[id]={};
 GSL[id][A]={
  story:'You and Emma '+r("are watching")+' a final. '+y("If")+' Silva '+y("wins")+' this game, she'+y("'ll win")+' the match. But '+y("if")+' the game '+y("goes")+' on and on, Emma\'s pizza '+y("will burn")+'!',
  leg:LEG("Pink = the other verbs in the story","Yellow = if + present, and the result with will"),
  rule:"After if, use the present. For the result, use will + verb.",
  uses:[{n:"A possible result",v:{s:[["If she wins","k"],["she’ll win the cup","v"]],ar:1,note:"✗ If she will win"},u:"First the possibility, then the result.",e:"**If** she [wins] this game, she[’ll win] the match."},
   {n:"The result first",v:{two:[["if first","If it rains**,** they’ll stop.",1],["if second","They’ll stop if it rains.",1]]},u:"When if comes second, don’t use a comma.",e:"They[’ll close] the roof **if** it [rains]."},
   {n:"Negatives and questions",v:{s:[["What will happen","v"],["if she doesn’t win?","k"]]},u:"Use don’t or doesn’t after if. Will starts the question.",e:"What [will happen] **if** she [doesn’t get] it?"}],
  pt:"se ela ganhar = if she wins · se chover = if it rains · a pizza vai queimar = the pizza will burn",
  bad:["If she will win, she'll get the cup.",'If she '+y("wins")+', she\'ll get the cup.'],
  tip:'In Portuguese, we say “se ela ganhar” and “se chover”. In English, use the simple present after if: '+y("if she wins")+', '+y("if it rains")+'.',
  qs:[["If he ___ his racket again, the umpire will be angry.",["throws","will throw","throw"]],["The crowd ___ wild if she wins.",["will go","going","will to go"]],["What's the danger in the story?",["A burnt dinner.","A broken racket.","A wet court."]]],
  ptx:{rule:"Depois de if, use o presente. No resultado, use will + verbo.",n:["Um resultado possível","O resultado primeiro","Negativas e perguntas"],u:["Primeiro a possibilidade, depois o resultado.","Quando o if vem depois, não use vírgula.","Use don’t ou doesn’t depois de if. Na pergunta, comece com will."],note:["✗ If she will win",null,null],two:[null,["if primeiro","if depois"],null],
   leg:LEG("Rosa = os outros verbos da história","Amarelo = if + presente, e o resultado com will"),
   tip:'Em português, dizemos “se ela ganhar” e “se chover”. Em inglês, use o presente simples depois de if: '+y("if she wins")+', '+y("if it rains")+'.'}};
 GSL[id][Q]={
  story:'You '+r("book")+' a court for seven. '+y("If")+' it '+y("rains")+', Dan '+y("will call")+' you. '+y("Unless")+' he '+y("calls")+', you'+y("'ll play")+' as planned. And Emma? '+y("Unless")+' she '+y("changes")+' her flip-flops, she '+y("won't play")+'!',
  leg:LEG("Pink = the other verbs in the story","Yellow = if or unless + present, and the result"),
  rule:"Unless means if … not. Use a positive verb in the present after it.",
  uses:[{n:"Two ways to say it",v:{two:[["if … not","**If** you **don’t** hurry…",1],["unless","**Unless** you hurry…",1]]},u:"The meaning is the same.",e:"**Unless** you [arrive] by quarter past, you[’ll lose] the court."},
   {n:"The plan is ready",v:{s:[["Unless it rains","k"],["we’ll play","v"]],ar:1,note:"✗ Unless it will rain"},u:"Only one thing can change the plan.",e:"**Unless** you [hear] from me, you[’ll play] as planned."},
   {n:"The only way",v:{s:[["won’t play","v"],["unless","k"],["she changes them","n"]]},u:"Nothing happens without this condition.",e:"She [won’t play] **unless** she [changes] her shoes."}],
  pt:"a não ser que chova = unless it rains · se vocês não se apressarem = unless you hurry",
  bad:["Unless you don't hurry, we'll be late.",'Unless you '+y("hurry")+', we\'ll be late.'],
  tip:'Portuguese has the word não in “a não ser que”. In English, the idea of não is inside the word: '+y("unless")+'. Don\'t add another not.',
  qs:[["We'll eat outside ___ it gets cold.",["unless","if not","without"]],["Unless the bus ___ soon, I'll take a taxi.",["comes","doesn't come","will come"]],["What will happen if Dan doesn't call?",["You'll play.","You'll stay at home.","You'll call him."]]],
  ptx:{rule:"Unless quer dizer se … não. Depois dele, use um verbo afirmativo no presente.",n:["Dois jeitos de dizer","O plano está pronto","O único jeito"],u:["O sentido é o mesmo.","Só uma coisa pode mudar o plano.","Nada acontece sem essa condição."],note:[null,"✗ Unless it will rain",null],
   leg:LEG("Rosa = os outros verbos da história","Amarelo = if ou unless + presente, e o resultado"),
   tip:'O português tem a palavra não em “a não ser que”. Em inglês, a ideia do não já está dentro da palavra: '+y("unless")+'. Não coloque outro not.'}};
 m.quiz=[["If he ___ this point, he'll win the match.",["wins","will win","won"],"After if, use the present."],
  ["If she loses this game, she ___ the set.",["will lose","losing","lose"],"This is the result, so use will + verb."],
  ["The players will be tired if the match ___ five hours.",["lasts","will last","last"],"After if, use the present, even when if comes second."],
  ["If you ___ the rules, I'll explain them.",["don't know","won't know","not know"],"The negative after if is don't or doesn't."],
  ["___ she cry if she wins the final?",["Will","Has","Is"],"You're asking about the result, so start with will."],
  ["If ___ windy tomorrow, we'll play indoors.",["it's","is","it'll be"],"The weather needs it, and if needs the present."],
  ["In tennis, love means…",["zero","a good shot","a tie"],"Thirty–love is 30–0."],
  ["40–40 is called…",["deuce","advantage","tie-break"],"After deuce, a player needs two points in a row."],
  ["A serve the other player can't touch is an…",["ace","love","fault"],"The player wins the point with one shot."],
  ["The person in the high chair who calls the score is the…",["umpire","referee","coach"],"Tennis has an umpire. Football has a referee."]];
 m.speed=[["If she will win, I'll be happy.",0,"If she wins, I'll be happy."],["If it rains, they'll close the roof.",1],["If he loses this point, he lose the set.",0,"If he loses this point, he'll lose the set."],["She'll win if she keeps calm.",1],["If he serve well, he'll win.",0,"If he serves well, he'll win."],["What will you do if you lose?",1]];
 m.build=["If she wins this point, she'll win the set.","If it rains, they'll close the roof.","They'll stop if the light is bad.","What will happen if she loses?"];
 ["It's thirty-love now.","He served an ace."].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 EXP[id]=["c|in a row|one after the other, with no break|seguidos, um atrás do outro|She won three games in a row.","c|Game, set and match!|you say this when somebody wins everything|Fim de jogo!|That was the last point. Game, set and match!","c|What a shame!|you say this when you're a little sad about something|Que pena!|You can't come? What a shame!"].concat(EXP[id].slice(1).map(function(x){return x.replace("Haddad Maia","Silva")}),EXP[id].slice(0,1),["c|as planned|with no changes|como combinado|The weather is good, so we'll meet as planned."]);
 WV[id]=WV[id].concat(["🏟️|court|quadra|the place where you play tennis","💥|ace|ace|a serve that the other player can't touch"]);
 CAN[id]="explain to a friend what will happen next in a tennis match";
 XT.out(id,["If he ___ this point, he'll win.|wins","He hit the ball into the ___.|net","The ___ calls the score.|umpire","It's thirty-zero.","The referee called the score","Unless she doesn't win"]);
 XT.fix(id,{"If it rains, they ___ the roof.|will close":"closing|closes","She ___ the final if she plays like this.|will win":"win|winning","She hits the ball with her ___.|racket":"net|court","The ___ calls the score in tennis.|umpire":"coach|player","A soft ball just after the net is a ___ shot.|drop":"lob|fault"});
 XT.home(id,function(l,x){if(l==="cond1")return /unless/i.test(x)?2:null;return l==="vocab"?null:0});
})();

/* ---------- Surfing (B1): 1 verb + -ing or to · 2 remember, stop, try ---------- */
(function(){
 var id="sp-surf",m=mod(id),I=INPUT2[id],A="Verb + -ing or verb + to",Q="Same verb, new meaning: remember, stop, try + to or -ing",P="Before going in: -ing after prepositions and as a subject",y=XT.y,r=XT.r;
 m.g="I enjoy surfing · I want to learn · Remember to wear the leash";
 Object.assign(m.sit,{en:"You're on a beach in California for your first surf lesson.",pt:"Você está numa praia da Califórnia para a sua primeira aula de surfe.",pic:"🏄🌊😅",
  turns:[
   ["Have you surfed before?",["No, but I want to learn. I enjoy swimming.","No, but I want learn. I enjoy to swim.","No, but I want learning. I enjoy swim."],"Use want + to and enjoy + -ing."],
   ["First, you need to practise on the sand.",["OK. I don't mind waiting for the water.","OK. I don't mind to wait for the water.","OK. I don't mind wait for the water."],"After mind, use -ing."],
   ["Now the sea! Are your arms tired?",["Yes, but I'll keep paddling.","Yes, but I'll keep to paddle.","Yes, but I'll keep paddle."],"After keep, use -ing."],
   ["You did it! Are you going home now?",["No, I've decided to stay all day!","No, I've decided staying all day!","No, I've decided stay all day!"],"After decide, use to + verb."]]});
 GRSET(id,A,{use:"The first verb decides the form of the second one. After enjoy, keep, avoid, mind and finish, use -ing. After want, need, decide, hope and learn, use to + verb.",
  pt:"O primeiro verbo decide a forma do segundo. Em português os dois casos ficam iguais: gosto de nadar, quero aprender. Em inglês, enjoy pede -ing (I enjoy swimming) e want pede to (I want to learn).",
  form:[["verb + -ing","I enjoy swimming."],["more verbs like enjoy","Keep paddling. Avoid falling forward. Do you mind waiting?"],["verb + to","I want to learn."],["more verbs like want","You need to practise. I've decided to stay. I hope to come back."],["both are right","I love surfing. I love to surf."]],
  ex:["I've always wanted to learn, and I enjoy swimming.","Keep paddling until you pass the small waves.","I've decided to stay here until I stand up."],bad:["I enjoy to surf.","I enjoy surfing."]});
 delete GR[id].pts[0].warn;
 GRADD(id,1,{t:Q,use:"Some verbs take to or -ing, but the meaning changes. Use remember to for something that you have to do, and remember + -ing for a memory. Stop + -ing ends an action. Stop to gives the reason for a break.",
  pt:"Alguns verbos mudam de sentido. Remember to = não esquecer de fazer. Remember + -ing = ter a lembrança de algo que aconteceu. Stop + -ing = parar de. Stop to = parar para. Try to = tentar com esforço. Try + -ing = experimentar uma ideia.",
  form:[["remember to","Remember to wear the leash."],["remember + -ing","I remember seeing a board without a surfer."],["stop + -ing","Stop paddling and wait."],["stop to","You stopped to buy an ice cream."],["try to","I tried to stay on my feet, but I fell."],["try + -ing","Try looking at the beach. It may help."]],
  ex:["Remember to wear the leash.","I remember seeing a board without a surfer yesterday.","You stopped to buy an ice cream!"],bad:["I remember to see a shark last year.","I remember seeing a shark last year."]});
 GRADD(id,2,{t:P,use:"After a preposition, such as before, without, of, at or about, use -ing. When an action is the subject of the sentence, use -ing too.",
  pt:"Depois de preposição (before, without, afraid of, good at), o verbo vai com -ing: before going in = antes de entrar. Quando a ação é o sujeito da frase, também: Sharing waves is fun = Dividir as ondas é divertido.",
  form:[["before","Before going in, look at the waves."],["afraid of","I'm not afraid of falling."],["instead of","Jump instead of standing up slowly."],["look forward to","I'm looking forward to coming back."],["the subject","Sharing waves is part of the fun."]],
  ex:["Before going in, look at the waves.","I'm looking forward to coming back.","Sharing waves is part of the fun."],bad:["I'm afraid of fall.","I'm afraid of falling."]});
 GR[id].qc=[["I can't swim today because I need ___ for a test.",["to study","studying","study"]],["Do you enjoy ___ up before the sun?",["getting","to get","get"]],["Did you remember ___ a towel? — Oh no!",["to bring","bringing","bring"]],["The baby stopped ___ when she saw the sea.",["crying","to cry","cry"]]];
 XT.par(id,[
  [[["**enjoy, keep, avoid, mind, finish** + **-ing**.",["I **enjoy swimming**.","**Keep paddling**!"]],["**want, need, decide, hope, refuse** + **to**.",["I **want to learn**.","I've **decided to stay**."]],["**like, love, hate** take both.",["I **love surfing**. I **love to surf**."]]],
   {tips:["Learn the two verbs together: enjoy swimming, want to learn.","After keep, never use to: Keep trying!","In the negative, put not before to: I decided not to go."],tl:[["Gosto de nadar.","I enjoy swimming."],["Quero aprender.","I want to learn."],["Continue remando.","Keep paddling."],["Decidi ficar.","I decided to stay."]],note:"Portuguese uses the infinitive almost always: nadar, aprender, ficar. English has two forms, and the first verb chooses."},
   "ENJOY the -ING. WANT the TO.","enjoy,want,need,keep,avoid,mind,decided,to,-ing",["Gosto de nadar|enjoy swimming","Quero aprender|want to learn","Continue remando|Keep paddling","Decidi ficar|decided to stay"]],
  [[["**remember to**: don't forget. **remember + -ing**: a memory.",["**Remember to wear** the leash.","I **remember seeing** it."]],["**stop + -ing**: it's finished. **stop to**: the reason.",["**Stop paddling**.","You **stopped to buy** an ice cream."]],["**try to**: it's hard. **try + -ing**: it's an idea.",["I **tried to stand** up.","**Try looking** at the beach."]]],
   {tips:["To looks forward. -ing often looks back.","Stop smiling means no more smiles. Stop to smile means a break for a smile.","Don't forget to is the same as remember to."],tl:[["Lembre-se de usar a cordinha.","Remember to wear the leash."],["Lembro de ter visto uma prancha.","I remember seeing a board."],["Parei de remar.","I stopped paddling."],["Parei para comprar um sorvete.","I stopped to buy an ice cream."]],note:"Portuguese changes the little word: parar de, parar para. English changes the second verb: stop paddling, stop to buy."},
   "Parar DE is stop -ING. Parar PARA is stop TO.","remember,stop,stopped,try,tried,to,-ing",["Lembre-se de usar|Remember to wear","Lembro de ter visto|remember seeing","Parei de remar|stopped paddling","Parei para comprar|stopped to buy"]],
  [[["**preposition + -ing**.",["**Before going** in, look at the waves."]],["**look forward to + -ing**.",["I'm **looking forward to coming** back."]],["**-ing** as the subject.",["**Sharing** waves is part of the fun."]]],
   {tips:["After before, after, without and by, use -ing.","In look forward to, to is a preposition.","An action as the subject takes a singular verb: Surfing is fun."],tl:[["Antes de entrar","before going in"],["Tenho medo de cair.","I'm afraid of falling."],["Surfar é divertido.","Surfing is fun."]],note:"Portuguese uses the infinitive after a preposition: antes de entrar. English uses -ing: before going in."},
   "PREPOSITION? Then -ING!","before,afraid of,instead of,looking forward to,-ing",["Antes de entrar|before going in","medo de cair|afraid of falling","Surfar|Surfing"]]]);
 GXWHY[id]=[{x:["I enjoy to surf","I want learn"],pt:["Gosto de [surfar].","Quero [aprender]."],en:["I enjoy [surfing].","I want [to learn]."],tip:"The first verb chooses the form of the second one."},
  {x:["I stopped to paddle (= parei de remar)"],pt:["Parei [de remar].","Parei [para beber] água."],en:["I stopped [paddling].","I stopped [to drink] some water."],tip:"Parar de is stop + -ing. Parar para is stop to."},
  {x:["before go in","afraid of fall"],pt:["antes de [entrar]","medo de [cair]"],en:["before [going] in","afraid of [falling]"],tip:"After a preposition, use -ing."}];
 I.grN=1;delete LSCUTS[id];delete LSCUTS[id+"#2"];
 I.conv=[
  ["them","Hi! Welcome to the beach. Is this your first surf lesson?","Oi! Que bom ver você aqui na praia. É a sua primeira aula de surfe?"],
  ["me","Yes! I've always **wanted to learn**. And I **enjoy swimming**, so maybe that helps.","É! Eu sempre quis aprender. E gosto de nadar, então talvez isso ajude."],
  ["them","It helps a lot! But first, you **need to practise** here on the sand.","Ajuda muito! Mas primeiro você precisa treinar aqui na areia."],
  ["me","On the sand? In front of all these people?","Na areia? Na frente de toda essa gente?"],
  ["them","Don't worry, everybody starts like this. Lie on the board, and then jump to your feet.","Não se preocupe, todo mundo começa assim. Deite na prancha e depois pule para ficar de pé."],
  ["me","Like this? Oh! I nearly fell, and there isn't any water here!","Assim? Opa! Quase caí, e aqui nem tem água!"],
  ["them","Not bad! Now the sea. Use your arms, and **keep paddling** until you pass the small waves.","Nada mal! Agora o mar. Use os braços e continue remando até passar as ondas pequenas."],
  ["me","I'm tired already! Do you **mind waiting** a minute?","Já cansei! Você se importa de esperar um minuto?"],
  ["them","I don't, but the sea does! Here comes a good wave. Up, up, up!","Eu não, mas o mar se importa! Lá vem uma onda boa. Sobe, sobe, sobe!"],
  ["me","Whoa! … Kai, I think I drank half the ocean.","Uou! … Kai, acho que bebi metade do oceano."],
  ["them","That's normal! **Avoid falling** forward. Fall flat, like a starfish.","Isso é normal! Evite cair para a frente. Caia com o corpo aberto, como uma estrela-do-mar."],
  ["me","A starfish. Got it. I've **decided to stay** here until I stand up!","Estrela-do-mar. Entendi. Decidi ficar aqui até conseguir ficar de pé!"],
  ["them","That's the spirit! Here's another one. Look up… You're standing! You caught a wave!","É assim que se fala! Lá vem outra. Olhe para a frente… Você está de pé! Pegou uma onda!"],
  ["me","Did anybody take a photo? Nobody? Then I **want to do** it all again!","Alguém tirou uma foto? Ninguém? Então quero fazer tudo de novo!"]];
 I.brk=[0,2,6,10];I.ans=[-1,5,9,12];
 I.convQs=[
  ["What is the conversation mainly about?",["A beginner's first time on a board.","A swimmer's fear of deep water.","A surfer's plan for a competition."],"gist","It's your first lesson with Kai, first on the sand and then in the sea."],
  ["Why don't you like the idea of starting on the sand?",["Other people will be watching.","It's hotter than the water.","You've already done it before."],"inference","You ask if you have to do it in front of all these people."],
  ["“I think I drank half the ocean.” What has just happened?",["You've fallen off the board.","You've finished your water.","You've seen a very big wave."],"paraphrase","You fell, and you swallowed a lot of sea water."],
  ["You stood up on your first wave.",["False","True","The text doesn't say"],"tfng","You fell on the first one, and you stood up on another one."]];
 I.text.title="🏄 “I fell hundreds of times!”";
 I.text.body="We talked to Lara Costa, 19, a surf teacher in Florianópolis.\n\nWhen did you start?\nAt twelve. My dad **wanted to teach** me, but I **hated getting** up early!\n\nWhat changed?\nI **agreed to try** a competition with my friends. I finished last, but I **enjoyed being** part of a team.\n\nWhat's the hardest part for beginners?\nPatience. People **expect to stand** up on day one. You **need to practise** on the sand first, and you can't **avoid falling**. I fell hundreds of times!\n\nAny advice?\nNever surf alone, always wear sun cream, and **keep trying**. One good wave is worth all the falls.";
 I.text.pt="Conversamos com Lara Costa, 19 anos, professora de surfe em Florianópolis.\n\nQuando você começou?\nAos doze. O meu pai queria me ensinar, mas eu odiava acordar cedo!\n\nO que mudou?\nAceitei participar de um campeonato com os meus amigos. Fiquei em último lugar, mas gostei de fazer parte de um time.\n\nQual é a parte mais difícil para quem começa?\nA paciência. As pessoas esperam ficar de pé no primeiro dia. Você precisa treinar na areia primeiro, e não dá para evitar as quedas. Eu caí centenas de vezes!\n\nAlgum conselho?\nNunca surfe sem companhia, use sempre protetor solar e continue tentando. Uma onda boa vale todas as quedas.";
 I.textQs=[
  ["What is the interview mainly about?",["How Lara learned to love surfing.","How Lara won her first competition.","Why surfing is dangerous for children."],"gist","She tells her story, and then she gives advice to beginners."],
  ["At first, Lara was happy to surf in the early morning.",["False","True","The text doesn't say"],"tfng","She hated getting up early."],
  ["Why did the competition change Lara's mind?",["She discovered the fun of being in a group.","She was the best surfer of her team.","She finally did better than her dad."],"inference","She finished last, but she enjoyed being part of a team."],
  ["What mistake do many beginners make?",["They want quick results.","They train too much on the sand.","They start when they're too young."],"inference","They expect to stand up on day one."],
  ["“One good wave is worth all the falls.” What does Lara mean?",["The good moments make up for the bad ones.","The best waves are the most expensive ones.","You learn more from a fall than from a wave."],"paraphrase","Falling is hard, but one good wave is a great reward."]];
 I.l2=Object.assign({},XT.nl,{who:"Surf instructor",name:"Kai",
  sit:{t:"Day two: sharing the waves",en:"You come back the next morning for your second lesson with Kai. The sea is full of surfers today, so he starts with some rules.",pt:"Você volta na manhã seguinte para a segunda aula com o Kai. Hoje o mar está cheio de surfistas, então ele começa com algumas regras.",pic:"🏄🪢🍦"},
  nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  warm:[
   ["My cousin has decided ___ a surfboard.",["to buy","buying","buy"],"recall","After decide, use to + verb."],
   ["Please keep ___. We're nearly there!",["swimming","to swim","swim"],"recall","After keep, use -ing."],
   ["Would you mind ___ my towel for a second?",["holding","to hold","hold"],"recall","After mind, use -ing."],
   ["Grandma hopes ___ some whales this year.",["to see","seeing","see"],"recall","After hope, use to + verb."]],
  conv:[
   ["them","Good morning! You came back! How are your arms?","Bom dia! Você voltou! Como estão os braços?"],
   ["me","They hurt! But I can't **stop thinking** about that wave.","Estão doendo! Mas não consigo parar de pensar naquela onda."],
   ["them","I know the feeling! It's busy today, so here's rule one. Never take another surfer's wave.","Eu sei como é! Hoje está cheio, então vamos à regra número um. Nunca pegue a onda de outro surfista."],
   ["me","So if somebody is already on it, I **stop paddling** and wait?","Então, se alguém já estiver nela, eu paro de remar e espero?"],
   ["them","Exactly. Rule two: **remember to wear** this leash. It ties the board to your leg.","Exatamente. Regra dois: lembre-se de usar esta cordinha. Ela prende a prancha à sua perna."],
   ["me","Oh! I **remember seeing** a board with no surfer yesterday. Everybody was swimming away from it!","Ah! Eu me lembro de ter visto uma prancha sem surfista ontem. Todo mundo estava nadando para longe dela!"],
   ["them","Yes, that was mine. Even teachers don't always **remember to follow** the rules!","Pois é, era a minha. Nem os professores se lembram sempre de seguir as regras!"],
   ["me","Ha ha! I have another problem. Yesterday I **tried to stay** on my feet, but I fell again and again.","Haha! Tenho outro problema. Ontem eu tentei ficar de pé, mas caí várias vezes."],
   ["them","Were you looking at your feet? **Try looking** at the beach.","Você estava olhando para os pés? Experimente olhar para a praia."],
   ["me","At the beach? There's only a man with an ice cream cart over there.","Para a praia? Lá só tem um homem com um carrinho de sorvete."],
   ["them","Perfect! Don't look at anything else.","Perfeito! Não olhe para mais nada."],
   ["me","OK, here I go! … I did it! Kai, why are you laughing?","Tá, lá vou eu! … Consegui! Kai, por que você está rindo?"],
   ["them","Because you surfed all the way to the sand, and then you **stopped to buy** an ice cream!","Porque você surfou até a areia e depois parou para comprar um sorvete!"],
   ["me","I was only following your advice. Chocolate or lemon?","Eu só segui o seu conselho. Chocolate ou limão?"]],
  brk:[0,5,7,11],ans:[-1,4,6,10],
  convQs:[
   ["What do you learn in this lesson?",["How to surf safely and stand for longer.","How to choose the right board and leash.","How to teach a friend the rules of surfing."],"gist","Kai explains two rules, and then he helps you to stay on your feet."],
   ["Somebody is on a wave that you want. What's the rule?",["Let that person have it.","Share it with that person.","Get there before that person."],"paraphrase","Never take another surfer's wave. You stop paddling and wait."],
   ["What do we learn about Kai?",["He broke his own rule yesterday.","He saved some swimmers yesterday.","He lost his favourite board yesterday."],"inference","The board with no surfer was his, so he wasn't wearing the leash."],
   ["Why does Kai like the ice cream cart?",["It gives you something to look at.","It's a good place for a break.","It belongs to a friend of his."],"inference","You fell because you were looking at your feet. Now you can look at the cart."]],
  nuT:Q,nuEx:{},
  prodStep:"Your turn: help a friend",prodTitle:["Help a friend who is starting something new","Ajude alguém que está começando algo novo"],
  prodIntro:["A friend is starting a sport, a course or a new job. You've already done it. Write 3 messages.","Alguém que você conhece está começando um esporte, um curso ou um emprego. Você já passou por isso. Escreva 3 mensagens."],
  prodDone:["Real task: you helped a friend with advice and a memory","Tarefa real: você ajudou alguém com conselhos e uma lembrança"],prodUnit:["messages","mensagens"],
  prod:[["Something your friend can't forget (remember to)","Algo que a pessoa não pode esquecer (remember to)","Remember to take some water with you."],
   ["An idea for a problem (try + -ing)","Uma ideia para um problema (try + -ing)","If you're nervous, try breathing slowly."],
   ["A memory of your first day (remember + -ing)","Uma lembrança do seu primeiro dia (remember + -ing)","I remember getting lost on my first day."]],
  need:[["\\b(remember|forget)\\s+(not\\s+)?to\\s+\\w+","Use remember to + verb: Remember to take some water.","Use remember to + verbo: Remember to take some water."],
   ["\\b(try|tried|trying)\\s+(not\\s+)?\\w+ing\\b","Use try + -ing for an idea: Try breathing slowly.","Use try + -ing para uma ideia: Try breathing slowly."],
   ["\\bremember\\s+((my|the|our|his|her|him|them|me|us)\\s+)?(\\w+\\s+)?(not\\s+)?\\w+ing\\b|\\bnever forget\\s+\\w+ing\\b","Use remember + -ing for a memory: I remember getting lost.","Use remember + -ing para uma lembrança: I remember getting lost."]],
  checks:[["\\bremember\\s+to\\s+\\w+\\b[^.?!]*\\b(yesterday|last (week|month|year|summer)|ago|when i was|on my first)\\b","For a memory, use remember + -ing: I remember getting lost.","Para uma lembrança, use remember + -ing: I remember getting lost."],
   ["\\b(remember|try)\\s+(take|bring|wear|drink|arrive|study|ask|listen|look|talk|use|sleep|eat|go|call|write|practise|practice|get|meet|breathe)\\b","Use to + verb or -ing after remember and try: Remember to take some water. Try breathing slowly.","Depois de remember e try, use to + verbo ou -ing: Remember to take some water. Try breathing slowly."],
   ["\\bto\\s+(taking|bringing|wearing|drinking|arriving|studying|asking|listening|looking|breathing|calling|sleeping|eating)\\b","Use to + verb or -ing, not both: Remember to take some water.","Use to + verbo ou -ing, e não os dois: Remember to take some water."],
   ["\\bremember\\s+(of|about)\\s+\\w+ing\\b|\\bremember\\s+of\\b","Don't use of after remember: I remember getting lost.","Não use of depois de remember: I remember getting lost."]],
  prac:[
   ["We were lost, so we stopped ___ a lifeguard for help.",["to ask","asking","ask"],"grammar","They stopped for this reason. Parar para is stop to."],
   ["My back hurt, so I stopped ___ heavy boards.",["carrying","to carry","carry"],"grammar","The action ended. Parar de is stop + -ing."],
   ["Please remember ___ the door when you leave.",["to lock","locking","lock"],"grammar","It's something to do, so use remember to."],
   ["I remember ___ my first bike. I was only four!",["riding","to ride","ride"],"grammar","It's a memory, so use remember + -ing."],
   ["The window is stuck. I've tried ___ it, but I can't.",["to open","open","opened"],"grammar","It was an effort, and you didn't manage it. Use try to."],
   ["We'll go into the water as soon as the rain ___.",["stops","will stop","stopping"],"grammar","After as soon as, use the present for the future."],
   ["You ___ swim near the rocks. It's dangerous!",["mustn't","don't have to","haven't to"],"grammar","It's a bad and dangerous idea, so use mustn't."]],
  cans:[["I can remind people: Remember to wear the leash.","Eu sei lembrar alguém de fazer algo: Remember to wear the leash."],["I can talk about a memory: I remember seeing a board with no surfer.","Eu sei contar uma lembrança: I remember seeing a board with no surfer."],["I can suggest an idea: Try looking at the beach.","Eu sei sugerir uma ideia: Try looking at the beach."]]});
 I.l2.nuEx[Q]=["Remember to wear this leash.","I remember seeing a board with no surfer yesterday.","You stopped to buy an ice cream!"];
 GSL[id]={};
 GSL[id][A]={
  story:'You '+y("enjoy swimming")+', and now you '+y("want to learn")+' to surf. First, you '+y("need to practise")+' on the sand. Then you '+r("fall")+' and drink half the ocean. But you '+y("keep trying")+', and you '+r("catch")+' a wave!',
  leg:LEG("Pink = the other verbs in the story","Yellow = two verbs together"),
  rule:"The first verb decides. After it, use -ing or to + verb.",
  uses:[{n:"Verb + -ing",v:{s:[["enjoy","k"],["swimming","v"]],note:"✗ enjoy to swim"},u:"Enjoy, keep, avoid, mind and finish take -ing.",e:"**Keep** [paddling]! Do you **mind** [waiting]?"},
   {n:"Verb + to",v:{s:[["want","k"],["to learn","v"]],note:"✗ want learn"},u:"Want, need, decide, hope and agree take to.",e:"I’ve **decided** [to stay] here."},
   {n:"Both are right",v:{two:[["-ing","I love **surfing**.",1],["to","I love **to surf**.",1]]},u:"Like, love and hate take -ing or to.",e:"Lara **hated** [getting up] early."}],
  pt:"gosto de nadar = I enjoy swimming · quero aprender = I want to learn · continue remando = keep paddling",
  bad:["I enjoy to swim.",'I enjoy '+y("swimming")+'.'],
  tip:'In Portuguese, the second verb doesn\'t change: gosto de nadar, quero nadar. In English, it does: I enjoy '+y("swimming")+', I want '+y("to swim")+'.',
  qs:[["My neighbours avoid ___ to the beach in summer.",["going","to go","go"]],["She hopes ___ a job near the sea.",["to find","finding","find"]],["What did you do after you fell?",["You didn't give up.","You went home.","You sat on the sand."]]],
  ptx:{rule:"O primeiro verbo decide. Depois dele, use -ing ou to + verbo.",n:["Verbo + -ing","Verbo + to","Os dois estão certos"],u:["Enjoy, keep, avoid, mind e finish pedem -ing.","Want, need, decide, hope e agree pedem to.","Like, love e hate aceitam -ing ou to."],note:["✗ enjoy to swim","✗ want learn",null],
   leg:LEG("Rosa = os outros verbos da história","Amarelo = dois verbos juntos"),
   tip:'Em português, o segundo verbo não muda: gosto de nadar, quero nadar. Em inglês, ele muda: I enjoy '+y("swimming")+', I want '+y("to swim")+'.'}};
 GSL[id][Q]={
  story:'Yesterday you '+y("tried to stay")+' on your feet, but you '+r("fell")+'. Kai '+r("has")+' an idea. “'+y("Try looking")+' at the beach!” It '+r("works")+'! You '+r("surf")+' to the sand, and you '+y("stop to buy")+' an ice cream.',
  leg:LEG("Pink = the other verbs in the story","Yellow = remember, stop and try + another verb"),
  rule:"Remember, stop and try take to or -ing, but the meaning changes.",
  uses:[{n:"Remember",v:{two:[["📝 to do","remember **to wear** it",1],["💭 a memory","remember **seeing** it",1]]},u:"Use to for a duty, and -ing for a memory.",e:"Remember [to wear] the leash. I remember [seeing] a board."},
   {n:"Stop",v:{two:[["🛑 no more","stop **paddling**",1],["🍦 the reason","stop **to buy** one",1]]},u:"Use -ing for the action that ends.",e:"You stopped [to buy] an ice cream."},
   {n:"Try",v:{two:[["💪 an effort","try **to stand** up",1],["💡 an idea","try **looking** up",1]]},u:"Use -ing for an idea that may help.",e:"Try [looking] at the beach."}],
  pt:"parar de remar = stop paddling · parar para comprar = stop to buy · lembrar de ter visto = remember seeing",
  bad:["I was thirsty, so I stopped drinking some water.",'I was thirsty, so I stopped '+y("to drink")+' some water.'],
  tip:'In Portuguese, a little word makes the difference. Parar <b>de</b> is '+y("stop + -ing")+'. Parar <b>para</b> is '+y("stop to")+'.',
  qs:[["It's getting dark. Remember ___ your lights on.",["to turn","turning","turn"]],["Your phone is slow? Try ___ some old photos.",["deleting","delete","deleted"]],["In the story, what was Kai's idea?",["To look ahead.","To eat something.","To jump higher."]]],
  ptx:{rule:"Remember, stop e try aceitam to ou -ing, mas o sentido muda.",n:["Remember = lembrar","Stop = parar","Try = tentar, experimentar"],u:["Use to para algo a fazer e -ing para uma lembrança.","Use -ing para a ação que termina.","Use -ing para uma ideia que pode ajudar."],note:[null,null,null],two:[["📝 a fazer","💭 uma lembrança"],["🛑 parar de","🍦 parar para"],["💪 um esforço","💡 uma ideia"]],
   leg:LEG("Rosa = os outros verbos da história","Amarelo = remember, stop e try + outro verbo"),
   tip:'Em português, uma palavrinha faz a diferença. Parar <b>de</b> é '+y("stop + -ing")+'. Parar <b>para</b> é '+y("stop to")+'.'}};
 m.quiz=[["I enjoy ___ in the morning.",["surfing","to surf","surf"],"After enjoy, use -ing."],
  ["I want ___ to surf.",["to learn","learning","learn"],"After want, use to + verb."],
  ["She decided ___ a board.",["to buy","buying","buy"],"After decide, use to + verb."],
  ["Don't give up! Keep ___!",["trying","to try","try"],"After keep, use -ing."],
  ["Do you mind ___ these wet boards in your car?",["putting","to put","put"],"After mind, use -ing."],
  ["We hope ___ some dolphins from the boat.",["to see","seeing","see"],"After hope, use to + verb."],
  ["When you fall off the board, you…",["wipe out","stand up","paddle out"],"Surfers say wipe out for a fall."],
  ["The suit that keeps you warm is a…",["wetsuit","swimsuit","raincoat"],"You wear a wetsuit in cold water."]];
 m.match=[["🏄","surfer"],["🌊","wave"],["🦈","shark"],["🧴","sun cream"],["🏝️","beach"],["🌅","sunrise"],["🐬","dolphin"],["🐚","shell"]];
 m.speed=[["I enjoy to surf.",0,"I enjoy surfing."],["I want to learn to surf.",1],["She avoids to surf when it's windy.",0,"She avoids surfing when it's windy."],["We decided to stay another day.",1],["Keep to paddle!",0,"Keep paddling!"],["Do you mind waiting here?",1]];
 m.build=["I really enjoy surfing.","I want to learn to surf.","Keep paddling until you pass the small waves.","We've decided to come back tomorrow."];
 ["Paddle out and wait for a wave.","I'm looking forward to catching a wave."].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 WV[id]=["🌊|wave|onda|you ride it on a board","🏄|surfboard|prancha de surfe|you lie or stand on it in the sea","🪢|leash|cordinha|it ties the board to your leg","🤿|wetsuit|roupa de neoprene|you wear it in cold water","🧴|sun cream|protetor solar|it protects your skin from the sun","🏖️|sand|areia|the beach is made of it","🛟|lifeguard|salva-vidas (pessoa)|the person who helps swimmers in danger","⭐|starfish|estrela-do-mar|a sea animal with five arms","💪|paddle|remar com os braços|move on the water with your arms","💦|wipe out|levar um caldo|fall off your board","🌗|tide|maré|the sea comes in and goes out with it","🚩|flag|bandeira|its colour tells you if the sea is safe"];
 EXP[id]=["c|That's the spirit!|you say this when somebody doesn't give up|É assim que se fala!|One more try? That's the spirit!","c|Got it.|you say this when you understand|Entendi.|Turn left at the beach? Got it.","c|Not bad!|you say this when something is quite good|Nada mal!|Is this your first cake? Not bad!"].concat(EXP[id],["c|Here I go!|you say this when you start something difficult|Lá vou eu!|I'm ready. Here I go!","c|I know the feeling.|you have felt the same thing|Eu sei como é.|You're tired? I know the feeling."]);
 CAN[id]="take my first surf lesson and say what I want, need and enjoy";
 XT.out(id,["Leo offered driving us","I enjoy ___ .|surfing","She wants ___ to surf.|to learn","He decided ___ a lesson.|to take"]);
 XT.home(id,function(l){return l==="ingto"?1:l==="ingmean"?2:l==="vocab"?null:0});
})();

/* ---------- Formula 1 (B2): 1 the passive in a race report · 2 is said to have ---------- */
(function(){
 var id="sp-f1",m=mod(id),I=INPUT2[id],A="Passive voice in race reports",Q="Rumours in the news: He is said to have won with a broken car",F="Things to fix: needs replacing, got damaged",y=XT.y,r=XT.r;
 m.g="He was overtaken on lap one · He is said to have won with a broken car";REVIEWM[id]=["b1-4","b2-5"];
 Object.assign(m.sit,{en:"You write about motor racing for a sports website. After the race, your editor Claire calls and asks for the facts.",pt:"Você escreve sobre automobilismo para um site de esportes. Depois da corrida, a sua editora, Claire, liga e pede os fatos.",pic:"🏎️☔🏆",
  turns:[
   ["What happened at the start?",["Martens was overtaken on the first lap.","Martens was overtook on the first lap.","Martens overtaken on the first lap."],"The passive needs be and the past participle: was overtaken."],
   ["Why did he lose so much time?",["His tyres were changed too late.","His tyres was changed too late.","His tyres were change too late."],"Tyres is plural, so use were. Then use the participle."],
   ["Did the officials punish anyone?",["Yes, Duarte was given a penalty.","Yes, Duarte was gave a penalty.","Yes, Duarte given a penalty."],"The participle of give is given."],
   ["And when will I see your report?",["It will be sent in an hour.","It will sent in an hour.","It will be send in an hour."],"After will, use be and the participle."]]});
 GRSET(id,A,{use:"In a race report, the action often matters more than the person who did it. Use be + past participle. Only be changes with the time: was, has been, is being, will be. Add by only when the person is important.",
  pt:"Num relato de corrida, a ação importa mais do que quem fez. Use be + particípio: He was overtaken = Ele foi ultrapassado. Só o be muda com o tempo: was, has been, is being, will be. Use by apenas quando a pessoa é importante.",
  form:[["past","He was overtaken on lap one."],["in progress","The garage is being searched."],["with a result now","The trophy has been damaged."],["future and modals","The report will be sent before six. He can't be found."],["with by","The trophy was presented by his old teacher."]],
  ex:["He was overtaken by two cars on lap one.","The race was stopped, and the cars were covered.","The whole garage is being searched."],bad:["He was overtook on the last lap.","He was overtaken on the last lap."]});
 GRADD(id,1,{t:Q,use:"Use be said, be thought or be believed when you report something without naming the source. For now, use to + verb. For the past, use to have + past participle. You can also start with It: It is said that…",
  pt:"Use be said, thought ou believed para contar algo sem dizer a fonte: He is said to be very shy = Dizem que ele é muito tímido. Para o passado, use to have + particípio: He is said to have won with a broken car = Dizem que ele ganhou com o carro quebrado. Também dá para começar com It: It is said that…",
  form:[["now","Her coffee is known to be terrible."],["the past","He is said to have driven with a broken floor."],["in progress","She is believed to be keeping biscuits in it."],["with It","It's said that your engine runs on a secret fuel."],["official news","It was announced that he's staying."]],
  ex:["Okafor is said to have driven the last ten laps with a broken floor.","A piece of another car is thought to have hit it.","It was announced this morning that he's staying."],bad:["He is said to won with a broken car.","He is said to have won with a broken car."]});
 GRSET(id,"More passives for B2",{t:F,use:"To say that something must be repaired, use need + -ing or need to be + participle. In informal English, get + participle is common for accidents and surprises.",
  pt:"Para dizer que algo precisa de conserto, use need + -ing ou need to be + particípio: The floor needs replacing = O assoalho precisa ser trocado. Na fala, get + particípio é comum para acidentes: The car got damaged.",
  form:[["need + -ing","The floor needs replacing."],["need to be + participle","The front wing needs to be checked."],["get + participle","The car got damaged on the last lap."]],
  ex:["The floor needs replacing.","The front wing needs to be checked too."],bad:["The floor needs replace.","The floor needs replacing."]});
 GR[id].qc=[["The flags ___ by local schoolchildren last month.",["were painted","was painted","were painting"]],["The track ___ cleaned at the moment.",["is being","is been","has being"]],["The champion is said ___ his first car when he was nine.",["to have built","to built","to have build"]],["___ is thought that the old track will close.",["It","He","There"]]];
 XT.par(id,[
  [[["**was / were** + participle: the report.",["He **was overtaken** by two cars."]],["**is being** or **has been**: the latest news.",["The garage **is being searched**."]],["**will be** or **can be**: what comes next.",["The report **will be sent** before six."]]],
   {tips:["Start with the car, the driver or the race, not with the mechanics.","Check the participle: overtaken, given, driven, won.","Leave out by when everybody knows who did it."],tl:[["Ele foi ultrapassado.","He was overtaken."],["A corrida foi interrompida.","The race was stopped."],["A garagem está sendo revistada.","The garage is being searched."],["O relatório vai ser enviado.","The report will be sent."]],note:"Portuguese builds the passive in the same way: foi ultrapassado, está sendo revistada. The difficult part is the English participle: overtaken, not overtook."},
   "BE changes. The PARTICIPLE never does.","was,were,been,being,be,overtaken,stopped,given",["foi ultrapassado|was overtaken","foi interrompida|was stopped","está sendo revistada|is being searched","vai ser enviado|will be sent"]],
  [[["**is said to be**: now.",["Her coffee **is known to be** terrible."]],["**is said to have** + participle: the past.",["He **is said to have driven** with a broken floor."]],["**It is said that** + sentence.",["**It's said that** the fuel is secret."]]],
   {tips:["After said to, choose be for now and have + participle for the past.","With a person or a thing first, use to. With It first, use that.","Serious news uses reported, believed and thought."],tl:[["Dizem que ele é tímido.","He is said to be shy."],["Dizem que ele ganhou.","He is said to have won."],["Acredita-se que o motor seja novo.","It is believed that the engine is new."]],note:"Portuguese says “dizem que ele ganhou”. English often starts with the person: He is said to have won."},
   "Now: said TO BE. Before: said TO HAVE been.","is said,is thought,is believed,to be,to have,It is said that",["Dizem que ele é|is said to be","Dizem que ele ganhou|is said to have won","Acredita-se|It is believed"]],
  [[["**need + -ing**.",["The floor **needs replacing**."]],["**need to be** + participle.",["The wing **needs to be checked**."]],["**get** + participle.",["The car **got damaged**."]]],
   {tips:["Needs replacing and needs to be replaced have the same meaning.","Get + participle is informal."],tl:[["Precisa ser trocado.","It needs replacing."],["O carro foi danificado.","The car got damaged."]],note:"Portuguese says “precisa ser trocado”. English can say it with one word: replacing."},
   "The floor NEEDS REPLACING. Not you!","needs,-ing,to be,got",["Precisa ser trocado|needs replacing","foi danificado|got damaged"]]]);
 GXWHY[id]=[{x:["He was overtook","The tyres was changed"],pt:["Ele [foi ultrapassado].","Os pneus [foram trocados]."],en:["He [was overtaken].","The tyres [were changed]."],tip:"Use be and the past participle. With a plural, use were."},
  {x:["He is said to won"],pt:["[Dizem que] ele [ganhou]."],en:["He [is said to have won]."],tip:"For the past, use to have and the participle."},
  {x:["The floor needs replace"],pt:["O assoalho [precisa ser trocado]."],en:["The floor [needs replacing]."],tip:"Use need + -ing or need to be + participle."}];
 I.grN=1;delete LSCUTS[id];delete LSCUTS[id+"#2"];
 I.conv=[
  ["them","What a race! I need your report in an hour. How did it start?","Que corrida! Preciso do seu texto em uma hora. Como começou?"],
  ["me","With a surprise. Martens started in first place, but he **was overtaken** by two cars on lap one.","Com uma surpresa. O Martens largou em primeiro, mas foi ultrapassado por dois carros na primeira volta."],
  ["them","Poor Martens! Was it his fault?","Coitado do Martens! Foi culpa dele?"],
  ["me","Not at all. The wrong tyres **had been fitted**, and nobody noticed until he was on the track!","Nem um pouco. Tinham colocado os pneus errados, e ninguém percebeu até ele estar na pista!"],
  ["them","Ouch. And what about Duarte? Why did he finish so far behind?","Ai. E o Duarte? Por que ele terminou tão atrás?"],
  ["me","He left the track and gained an advantage, so he **was given** a ten-second penalty.","Ele saiu da pista e levou vantagem, então recebeu uma punição de dez segundos."],
  ["them","And then the rain came. It looked terrible on TV.","E aí veio a chuva. Parecia horrível na TV."],
  ["me","It was. The race **was stopped** on lap thirty, and the cars **were covered** with beach umbrellas.","E foi. A corrida foi interrompida na volta trinta, e os carros foram cobertos com guarda-sóis."],
  ["them","Beach umbrellas? Put that in the report! So who won in the end?","Guarda-sóis? Coloque isso no texto! E quem ganhou no fim?"],
  ["me","Okafor! He's only twenty. The trophy **was presented** by his old maths teacher, and they both cried.","O Okafor! Ele só tem vinte anos. O troféu foi entregue pelo antigo professor de matemática dele, e os dois choraram."],
  ["them","That's your headline! **Has** he **been interviewed** yet?","Essa é a sua manchete! Ele já foi entrevistado?"],
  ["me","No, because he **can't be found**. The whole building **is being searched**.","Não, porque ninguém consegue encontrá-lo. Estão procurando no prédio inteiro."],
  ["them","How do you lose a champion?","Como é que se perde um campeão?"],
  ["me","His mechanic has just told me. He's gone to show the trophy to his grandmother, and dinner is at eight!","O mecânico dele acabou de me contar. Ele foi mostrar o troféu para a avó, e o jantar é às oito!"]];
 I.brk=[0,4,8,12];I.ans=[-1,3,7,11];
 I.convQs=[
  ["What is the purpose of this conversation?",["To collect facts for an article.","To plan the team's next race.","To choose photos for a website."],"gist","Claire asks you about the race because she needs your report in an hour."],
  ["Who do you blame for Martens's bad start?",["The people who prepared his car.","The two drivers who passed him.","The officials who started the race."],"inference","The wrong tyres had been fitted, so it was his team's mistake."],
  ["Why did Duarte lose ten seconds?",["He broke a rule on the track.","He stopped to change his tyres.","He slowed down because of the rain."],"paraphrase","He left the track and gained an advantage, so he was given a penalty."],
  ["What does Claire think of Okafor's story?",["It should be the focus of the article.","It's too personal for a sports website.","It needs to be confirmed by his teacher."],"inference","She hears about his teacher and says, “That's your headline!”"]];
 I.text.body="Every time it rains on race day, the same argument starts. Some fans believe that a race **should** never **be stopped**. The drivers are the best in the world, they say, and they **are paid** to take risks. I disagree.\n\nModern racing cars **are designed** for speed, not for rivers of water. When water **is thrown** into the air, the drivers behind can see almost nothing. On Sunday, the race **was stopped** on lap thirty, and many fans booed. But no one **was hurt**, and the cars **were sent** out again an hour later.\n\nIn my view, an hour under an umbrella is a small price. A race **can be won** next year. A driver **can't be replaced**.";
 I.text.pt="Toda vez que chove no dia da corrida, começa a mesma discussão. Alguns fãs acham que uma corrida nunca deveria ser interrompida. Os pilotos são os melhores do mundo, dizem eles, e são pagos para correr riscos. Eu discordo.\n\nOs carros de corrida modernos são projetados para a velocidade, não para rios de água. Quando a água é lançada no ar, quem vem atrás não enxerga quase nada. No domingo, a corrida foi interrompida na volta trinta, e muitos fãs vaiaram. Mas ninguém se machucou, e os carros voltaram para a pista uma hora depois.\n\nNa minha opinião, uma hora debaixo de um guarda-chuva é um preço pequeno. Uma corrida pode ser vencida no ano que vem. Um piloto não pode ser substituído.";
 I.textQs=[
  ["What is the writer's main argument?",["Safety matters more than the show.","Fans should decide when a race starts.","Modern cars are too slow in the rain."],"gist","The writer thinks that it's right to stop a race when it's dangerous."],
  ["What makes it hard for drivers to see in heavy rain?",["The water from the cars in front.","The umbrellas near the track.","The design of their helmets."],"paraphrase","Water is thrown into the air, so the drivers behind can see almost nothing."],
  ["How did many people in the crowd react to the decision?",["They showed that they were unhappy.","They went home before the end.","They cheered for the officials."],"feeling","They booed, so they made a loud noise to show that they didn't like it."],
  ["The race on Sunday was won by a local driver.",["The text doesn't say","True","False"],"tfng","The writer says nothing about the winner."],
  ["“A small price” means something that is…",["worth accepting.","cheap to buy.","easy to forget."],"vocab","You lose an hour, but nobody gets hurt."]];
 I.l2=Object.assign({},XT.nl,{who:"Chief engineer",name:"Priya",
  sit:{t:"Monday at the factory",en:"The day after the race, the internet is full of rumours about Okafor's team. Claire sends you to the factory, where the chief engineer, Priya, is waiting for you.",pt:"No dia seguinte à corrida, a internet está cheia de boatos sobre a equipe do Okafor. A Claire manda você à fábrica, onde a engenheira-chefe, Priya, está à sua espera.",pic:"🏭🕵️🍪"},
  nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  warm:[
   ["The winning car ___ by a team of twelve engineers.",["was built","was build","built"],"recall","The passive needs be and the participle built."],
   ["Two drivers have ___ a warning this season.",["been given","being given","been gave"],"recall","After have, use been and the participle given."],
   ["Don't go in! The floor is ___ washed.",["being","been","be"],"recall","It's happening now, so use is being."],
   ["The new car will ___ next Friday.",["be shown","shown","be show"],"recall","After will, use be and the participle shown."]],
  conv:[
   ["them","Welcome to the factory! Don't touch that car, please. It won yesterday, and it still has mud on it.","Que bom receber você na fábrica! Não toque nesse carro, por favor. Ele ganhou ontem e ainda está com lama."],
   ["me","Thanks for seeing me! I'm here about the rumours. Okafor **is said to have driven** the last ten laps with a broken floor.","Obrigado(a) por me receber! Vim por causa dos boatos. Dizem que o Okafor dirigiu as últimas dez voltas com o assoalho quebrado."],
   ["them","That one's true. A piece of another car **is thought to have hit** it. We only noticed after the race.","Esse é verdade. Acreditamos que um pedaço de outro carro bateu nele. Só percebemos depois da corrida."],
   ["me","And he still won! He must be really talented.","E mesmo assim ele ganhou! Ele deve ter muito talento."],
   ["them","He is! So what else do people say about us?","E tem! E o que mais dizem sobre a gente?"],
   ["me","Well, **it's said that** your new engine runs on a secret fuel.","Bom, dizem que o novo motor de vocês usa um combustível secreto."],
   ["them","Ha! The only secret fuel here is my coffee. It**'s known to be** terrible, but nobody falls asleep!","Haha! O único combustível secreto aqui é o meu café. Ele é conhecido por ser horrível, mas ninguém pega no sono!"],
   ["me","And Okafor? He**'s reported to have signed** for a bigger team.","E o Okafor? Há notícias de que ele assinou com uma equipe maior."],
   ["them","Nonsense! **It was announced** an hour ago **that** he's staying with us.","Bobagem! Anunciaram há uma hora que ele vai ficar com a gente."],
   ["me","Great news! One last rumour, then. His grandmother **is said to have refused** to give the trophy back.","Ótima notícia! Um último boato, então. Dizem que a avó dele se recusou a devolver o troféu."],
   ["them","I can't possibly comment on that.","Sobre isso eu não posso comentar de jeito nenhum."],
   ["me","But there's an empty space on that shelf, and somebody has put a biscuit tin there!","Mas tem um espaço vazio naquela prateleira, e alguém colocou uma lata de biscoitos ali!"],
   ["them","All right, you win! She sent us the tin. She**'s believed to be keeping** her biscuits in the trophy.","Tá bom, você venceu! Foi ela que mandou a lata. Acreditamos que ela está guardando os biscoitos no troféu."],
   ["me","Forget the engine, Priya. That's my headline!","Esqueça o motor, Priya. Essa é a minha manchete!"]],
  brk:[0,4,7,9],ans:[-1,3,8,12],
  convQs:[
   ["Why are you at the factory?",["To find out which stories are true.","To write a description of the new engine.","To offer the winning driver a contract."],"gist","You ask Priya about one rumour after another."],
   ["What was unusual about Okafor's win?",["His car was damaged at the time.","His engine used a new kind of fuel.","His team told him to slow down."],"paraphrase","He is said to have driven the last ten laps with a broken floor."],
   ["Okafor will drive for another team next season.",["False","True","The text doesn't say"],"tfng","It was announced that he's staying with Priya's team."],
   ["Why does Priya finally tell you about the trophy?",["You've noticed a clue.","You've promised to keep quiet.","You've already spoken to the driver."],"inference","You see the empty space and the biscuit tin, so she can't hide the truth."]],
  nuT:Q,nuEx:{},
  prodStep:"Your turn: write the news",prodTitle:["Write three lines of news","Escreva três linhas de notícia"],
  prodIntro:["Write about a famous person, a team, a building or your town. You can invent the news!","Escreva sobre uma pessoa famosa, um time, um prédio ou a sua cidade. Você pode inventar a notícia!"],
  prodDone:["Real task: you wrote news without naming the source","Tarefa real: você escreveu notícias sem dizer a fonte"],
  prod:[["A rumour about now (is said to + verb)","Um boato sobre o presente (is said to + verbo)","The old hotel is said to be full of cats."],
   ["A rumour about the past (is said to have + participle)","Um boato sobre o passado (is said to have + particípio)","The mayor is believed to have lost his keys in the river."],
   ["A piece of news that starts with It","Uma notícia que começa com It","It has been announced that the pool will open in May."]],
  need:[["(\\b(is|are|was|were)|'s|'re)\\s+(\\w+\\s+)?(said|thought|believed|reported|known|expected|rumou?red|considered|supposed|understood)\\s+(not\\s+)?to\\s+\\w+","Use is said to + verb: The old hotel is said to be full of cats.","Use is said to + verbo: The old hotel is said to be full of cats."],
   ["(\\b(is|are|was|were)|'s|'re)\\s+(\\w+\\s+)?(said|thought|believed|reported|known|rumou?red|considered|supposed|understood)\\s+(not\\s+)?to\\s+have\\s+(\\w+\\s+)?\\w+","Use is said to have + participle: The mayor is said to have lost his keys.","Use is said to have + particípio: The mayor is said to have lost his keys."],
   ["\\bit(\\s+(is|was|has been|had been)|'s(\\s+been)?)\\s+(\\w+\\s+)?(said|thought|believed|reported|known|expected|rumou?red|announced|confirmed|decided|hoped|feared|understood)\\s+\\w+","Start with It and a passive: It has been announced that the pool will open in May.","Comece com It e uma passiva: It has been announced that the pool will open in May."]],
  checks:[["\\b(said|thought|believed|reported|known|rumou?red)\\s+to\\s+(lost|won|broken|taken|gone|given|been|bought|found|left|sold|stolen|met|made|said|seen|written)\\b","For the past, use to have + participle: He is said to have lost it.","Para o passado, use to have + particípio: He is said to have lost it."],
   ["\\bto\\s+have\\s+(broke|took|went|ate|gave|saw|wrote|ran|did|was|were|drove|flew|fell|began|spoke|stole|chose|forgot|rode|lose|win|break|take|go|give|buy|sell|find|leave|make)\\b","After to have, use the past participle: to have broken, to have taken.","Depois de to have, use o particípio: to have broken, to have taken."],
   ["(^|[.!?]\\s*)(is|was|has been)\\s+(said|thought|believed|reported|announced|confirmed)\\b","Don't forget the subject: It is said that…","Não esqueça o sujeito: It is said that…"],
   ["\\bit\\s+(has|have)\\s+(announced|confirmed|reported|decided)\\b|\\bit\\s+(announced|confirmed|reported)\\s+that\\b","The passive needs been: It has been announced that…","A passiva precisa de been: It has been announced that…"],
   ["\\b(he|she|they)\\s+(is|are|'s|'re)\\s+said\\s+that\\b","After a person, use to: She is said to have…","Depois da pessoa, use to: She is said to have…"]],
  prac:[
   ["The singer is said ___ in this tiny house as a child.",["to have lived","to live","to have live"],"grammar","It was in the past, so use to have and the participle."],
   ["The tunnel is thought ___ by hand 200 years ago.",["to have been dug","to have dug","to be dug"],"grammar","Somebody dug it, and it was in the past: to have been dug."],
   ["___ believed that the painting is a copy.",["It is","Is","He is"],"grammar","Before that, the subject is It."],
   ["Our new neighbour is known ___ five languages.",["to speak","speaking","that speaks"],"grammar","It's true now, so use to + verb."],
   ["It has ___ that the museum is closing.",["been confirmed","confirmed","being confirmed"],"grammar","Somebody confirmed it, so you need the passive: has been confirmed."],
   ["When we arrived, the race ___.",["had already started","has already started","had already start"],"grammar","The start came before your arrival, so use had and the participle."],
   ["There's a light in the garage, so somebody ___ there.",["must be","can't be","must to be"],"grammar","The light is your evidence, so you're almost sure: must be."]],
  cans:[["I can pass on a rumour about the past: He is said to have won with a broken car.","Eu sei contar um boato sobre o passado: He is said to have won with a broken car."],["I can talk about what people believe now: Her coffee is known to be terrible.","Eu sei falar do que as pessoas acham agora: Her coffee is known to be terrible."],["I can give official news: It was announced that he's staying.","Eu sei dar uma notícia oficial: It was announced that he's staying."]]});
 I.l2.nuEx[Q]=["Okafor is said to have driven the last ten laps with a broken floor.","It's said that your new engine runs on a secret fuel.","She's believed to be keeping her biscuits in the trophy."];
 GSL[id]={};
 GSL[id][A]={
  story:'Martens '+y("was overtaken")+' on lap one, and then the race '+y("was stopped")+' because of the rain. Okafor '+r("won")+', and the trophy '+y("was presented")+' by his old teacher. Now he '+y("can't be found")+'. The building '+y("is being searched")+'!',
  leg:LEG("Pink = the other verbs in the story","Yellow = the passive"),
  rule:"Use be + past participle when the action matters more than the person.",
  uses:[{n:"What happened",v:{s:[["He","n"],["was","k"],["overtaken","v"]],note:"✗ was overtook"},u:"Start with the driver, the car or the race.",e:"He [was given] a ten-second penalty."},
   {n:"Only be changes",v:{two:[["now","It **is being** searched.",1],["next","It **will be** sent.",1]]},u:"The participle is always the same.",e:"He [can’t be found], so the building [is being searched]."},
   {n:"Who did it?",v:{two:[["important","by his old teacher",1],["not important","The race was stopped.",1]]},u:"Use by only when the person adds something.",e:"The trophy [was presented] **by** his old teacher."}],
  pt:"foi ultrapassado = was overtaken · está sendo revistado = is being searched · vai ser enviado = will be sent",
  bad:["He was overtook on lap one.",'He '+y("was overtaken")+' on lap one.'],
  tip:'In Portuguese, we often say “levou uma punição”. In English, use the passive of give: he '+y("was given")+' a penalty.',
  qs:[["The winner's helmet ___ for a lot of money last week.",["was sold","was sell","sold it"]],["Wait! Your car ___ checked right now.",["is being","is been","has being"]],["Why can't the champion be interviewed?",["Nobody knows where he is.","He's still on the track.","He doesn't like reporters."]]],
  ptx:{rule:"Use be + particípio quando a ação importa mais do que a pessoa.",n:["O que aconteceu","Só o be muda","Quem fez?"],u:["Comece pelo piloto, pelo carro ou pela corrida.","O particípio é sempre igual.","Use by só quando a pessoa acrescenta algo."],note:["✗ was overtook",null,null],two:[null,["agora","depois"],["importante","não importa"]],
   leg:LEG("Rosa = os outros verbos da história","Amarelo = a voz passiva"),
   tip:'Em português, dizemos “levou uma punição”. Em inglês, use a passiva de give: he '+y("was given")+' a penalty.'}};
 GSL[id][Q]={
  story:'The internet '+r("is")+' full of rumours. Okafor '+y("is said to have driven")+' with a broken floor, and that\'s true! The team\'s coffee '+y("is known to be")+' terrible. And the trophy? Grandma '+y("is believed to be keeping")+' biscuits in it.',
  leg:LEG("Pink = the other verbs in the story","Yellow = news without the source"),
  rule:"Use is said to + verb for now, and is said to have + participle for the past.",
  uses:[{n:"Now or before?",v:{two:[["now","is said **to be** fast",1],["before","is said **to have won**",1]]},u:"The part after to shows the time.",e:"He [is said to have driven] with a broken floor."},
   {n:"Start with It",v:{s:[["It is said","v"],["that","k"],["the fuel is secret","n"]],note:"✗ Is said that"},u:"After that, use a complete sentence.",e:"[It’s said that] your engine runs on a secret fuel."},
   {n:"Rumour or official news?",v:{two:[["🤫 rumour","is said, is believed",1],["📢 official","was announced",1]]},u:"The verb shows how sure the news is.",e:"[It was announced that] he’s staying with us."}],
  pt:"dizem que ele ganhou = he is said to have won · dizem que ele é tímido = he is said to be shy",
  bad:["He is said to won the race.",'He is said '+y("to have won")+' the race.'],
  tip:'In Portuguese, we say “dizem que ele ganhou”, and nobody knows who says it. English can start with the person: '+y("He is said to have won")+'.',
  qs:[["The actor is believed ___ the island in 2019.",["to have bought","to buy","to have buy"]],["___ is reported that the bridge is safe again.",["It","He","That"]],["Which rumour in the story is about the past?",["The one about the floor.","The one about the coffee.","The one about the biscuits."]]],
  ptx:{rule:"Use is said to + verbo para o presente e is said to have + particípio para o passado.",n:["Agora ou antes?","Comece com It","Boato ou notícia oficial?"],u:["A parte depois de to mostra o tempo.","Depois de that, use uma frase completa.","O verbo mostra se a notícia é certa."],note:[null,"✗ Is said that",null],two:[["agora","antes"],null,["🤫 boato","📢 oficial"]],
   leg:LEG("Rosa = os outros verbos da história","Amarelo = notícia sem dizer a fonte"),
   tip:'Em português, dizemos “dizem que ele ganhou”, e ninguém sabe quem diz. O inglês pode começar pela pessoa: '+y("He is said to have won")+'.'}};
 m.quiz=[["He ___ on the last lap.",["was overtaken","was overtook","overtaken"],"The past is overtook, but the participle is overtaken."],
  ["The race ___ because of the rain.",["was stopped","stopped by","was stop"],"The passive needs be and the participle."],
  ["The tyres ___ in two seconds.",["were changed","was changed","were change"],"Tyres is plural, so use were."],
  ["A new track ___ in the desert at the moment.",["is being built","is been built","has being built"],"It's in progress now, so use is being."],
  ["The winner's name hasn't ___ yet.",["been announced","being announced","announced"],"After hasn't, use been and the participle."],
  ["Helmets must ___ in the pit lane.",["be worn","be wore","to be worn"],"After must, use be and the participle, with no to."],
  ["The first place on the grid is…",["pole position","the podium","the pit lane"],"The fastest driver on Saturday starts from pole position."],
  ["The top three drivers stand on the…",["podium","grid","pit wall"],"The winners get their trophies on the podium."],
  ["The flag that ends the race is the…",["chequered flag","blue flag","yellow flag"],"It's the black and white flag."]];
 m.match=[["🏎️","racing car"],["🏁","chequered flag"],["🛞","tyre"],["🔧","pit stop"],["🏆","trophy"],["🚩","red flag"],["🪖","helmet"],["⛽","fuel"]];
 m.speed=[["He was overtook on lap 3.",0,"He was overtaken on lap 3."],["The race was stopped after a crash.",1],["The tyres was changed.",0,"The tyres were changed."],["She was given a penalty.",1],["The trophy has been stole!",0,"The trophy has been stolen!"],["A new record has been set.",1]];
 WV[id]=["🔄|lap|volta|one time around the track","🏁|chequered flag|bandeira quadriculada|the flag that ends the race","🛞|tyre|pneu|the black rubber part of a wheel","🔧|pit stop|parada nos boxes|a quick stop to change the tyres","🥇|pole position|primeira posição na largada|the first place at the start of the race","🏆|podium|pódio|the place where the top three stand","🚓|safety car|carro de segurança|it slows down the race after an accident","🚦|grid|grid de largada|the starting positions of the cars","⏱️|penalty|punição|extra time because you broke a rule","🪖|helmet|capacete|it protects your head","👩‍🔧|mechanic|mecânico|the person who repairs the car","📰|headline|manchete|the title of a news story"];
 EXP[id]=["c|That's your headline!|you've heard the best part of the story|Essa é a sua manchete!|The winner is seventy? That's your headline!","c|Not at all.|a strong way to say no|De jeito nenhum.|Was it difficult? Not at all.","c|so far behind|a long way after the others|tão atrás|Why are we so far behind the others?"].concat(EXP[id],["c|I can't possibly comment.|you know the answer, but you don't want to say it|Não posso comentar de jeito nenhum.|Is the boss leaving? I can't possibly comment."]);
 CAN[id]="report a race, with the facts in the first place";
 XT.out(id,["The race ___ by Norris.","The race ___ by Verstappen.","The race won by Norris.","He ___ on the last lap.|was overtaken|was overtook|overtook by","The tyres ___ quickly.","He ___ a penalty.","The front wing is damaged, so it needs","Two mechanics ___ hurt","The crash could ___","The brakes need ___","The car ___ damaged when"]);
 XT.fix(id,{"The ___ flag ends the race.|chequered":"blue|yellow","She ___ a five-second penalty.|was given":"was gave|given"});m.sit.who="Your editor";
 XT.home(id,function(l,x){return l==="passrep"?2:l==="passive"||l==="passive2"?(/should have been/.test(x)?0:1):l==="vocab"?null:0});
})();

/* ---------- MMA & martial arts (B2): 1 reported speech · 2 reporting verbs ---------- */
(function(){
 var id="sp-mma",m=mod(id),I=INPUT2[id],A="Reported speech: what the athletes said",Q="A coach's advice: She advised him to…, she suggested doing…",y=XT.y,r=XT.r;
 m.t="Sports · MMA & martial arts";m.v="Training words";m.g="He said he was hungry · I asked him if he was nervous · She advised him to try yoga";REVIEWM[id]=["b1-4","b2-5"];
 Object.assign(m.sit,{t:"What did they say?",en:"You present a sports podcast with Danny. You went to the athletes' interviews, and now you tell him what everybody said.",pt:"Você apresenta um podcast de esportes com o Danny. Você foi às entrevistas dos atletas e agora conta o que cada um disse.",pic:"🎙️🥋🍝",
  turns:[
   ["What did the champion say before the event?",["He said he was in great shape.","He said me he was in great shape.","He told he was in great shape."],"Use say with no person. Use tell with a person."],
   ["And did he promise to win?",["Yes, he told us he would win.","Yes, he told to us he would win.","Yes, he said us he would win."],"After tell, the person comes directly: he told us."],
   ["What did you ask the challenger?",["I asked him if he was nervous.","I asked him if was he nervous.","I asked to him if he was nervous."],"In a reported question, the person comes before the verb."],
   ["And what did his coach say?",["She said she had never seen him so calm.","She said she had never saw him so calm.","She told she had never seen him so calm."],"After had, use the participle: had seen."]]});
 GRSET(id,"Reported speech and reporting verbs",{t:A,use:"To report somebody's words from the past, move the verb one step back: am becomes was, will becomes would, have done becomes had done. Use tell with a person and say without one. In a reported question, the person comes before the verb.",
  pt:"Para contar o que alguém disse, o verbo volta um passo no tempo: am vira was, will vira would, have done vira had done. Tell pede a pessoa (He told me) e say não pede (He said). Na pergunta contada, a pessoa vem antes do verbo: I asked him if he was nervous.",
  form:[["“I'm hungry.”","He said he was hungry."],["“I'll win.”","He said he would win."],["“I've never met a calmer opponent.”","He said he had never met a calmer opponent."],["tell + person","She told everyone he had said the same thing before."],["yes or no question","I asked him if he was nervous."],["what, how, why…","I asked him what his secret was."]],
  ex:["He said he would win in one minute.","He told me he was hungry.","I asked him if he was nervous."],bad:["He said me he was ready.","He told me he was ready."],
  warn:["If it's **still true** now, you can keep the present: He said he **is** Brazilian."]});
 GRADD(id,1,{t:Q,use:"Reporting verbs tell us what somebody did with the words: gave advice, said sorry, promised. Each verb has its own pattern. Learn the verb and the pattern together.",
  pt:"Estes verbos mostram o que a pessoa fez com as palavras: aconselhou, pediu desculpas, prometeu. Cada um tem a sua estrutura. Atenção ao suggest: She suggested doing yoga, e nunca suggested him to do.",
  form:[["person + to","She advised him to try one class."],["person + not to","He warned me not to be late."],["to + verb","He promised to listen. I refused to teach him."],["-ing","I suggested doing yoga."],["preposition + -ing","He apologised for shouting. He accused me of wasting his time."]],
  ex:["I suggested doing yoga for six months.","He apologised for shouting, and he promised to listen.","I advised him to try one class."],bad:["She suggested him to do yoga.","She suggested doing yoga."]});
 GR[id].qc=[["The coach ___ the team that the bus was late.",["told","said","explained"]],["I asked her where ___ her first medal.",["she had won","had she won","did she win"]],["The doctor advised my brother ___ for a week.",["to rest","resting","rest"]],["She apologised for ___ the wrong date.",["giving","give","to give"]]];
 XT.par(id,[
  [[["**One step back**: am → was, will → would.",["He **said** he **was** hungry.","He **said** he **would win**."]],["**tell** + person, **say** with no person.",["He **told me** he was hungry.","He **said** he was hungry."]],["**ask if** and **ask what**.",["I **asked** him **if** he **was** nervous."]]],
   {tips:["Say it to yourself: told me, told us, told everyone.","In a reported question, don't use do, does or did.","Change the person too: “my coach” becomes his coach."],tl:[["Ele disse que ia ganhar.","He said he would win."],["Ele me disse que estava com fome.","He told me he was hungry."],["Perguntei se ele estava nervoso.","I asked him if he was nervous."],["Perguntei qual era o segredo dele.","I asked him what his secret was."]],note:"Portuguese also moves the verb back: disse que estava. The difficult part is say and tell, because Portuguese uses dizer for both."},
   "SAY the words. TELL the person.","said,told,asked,if,was,would,had",["disse que ia|said he would","me disse|told me","Perguntei se|asked him if","qual era|what,was"]],
  [[["**advise, remind, warn** + person + **to**.",["I **advised him to try** one class."]],["**suggest, recommend** + **-ing**.",["I **suggested doing** yoga."]],["**apologise for, accuse of, thank for** + **-ing**.",["He **apologised for shouting**."]]],
   {tips:["After suggest, never use a person and to.","For a negative, put not before to: warned me not to be late.","With promise, refuse and offer, use to and no person before it."],tl:[["Ela me aconselhou a descansar.","She advised me to rest."],["Ela sugeriu que ele fizesse ioga.","She suggested doing yoga."],["Ele pediu desculpas por gritar.","He apologised for shouting."],["Ele me avisou para não me atrasar.","He warned me not to be late."]],note:"Portuguese says “sugeriu que ele fizesse”. English prefers suggested doing."},
   "ADVISE him TO do it. SUGGEST DOING it.","advised,reminded,warned,suggested,apologised for,accused,promised,refused,thanked",["aconselhou a|advised,to","sugeriu|suggested","pediu desculpas por|apologised for","avisou para não|warned,not to"]]]);
 GXWHY[id]=[{x:["He said me he was ready","I asked if was he nervous"],pt:["Ele [me disse] que estava pronto.","Perguntei se [ele estava] nervoso."],en:["He [told me] he was ready.","I asked if [he was] nervous."],tip:"Use tell with a person. In a reported question, the person comes first."},
  {x:["She suggested him to rest"],pt:["Ela [sugeriu que ele descansasse]."],en:["She [suggested resting]."],tip:"After suggest, use -ing."}];
 I.grN=1;delete LSCUTS[id];delete LSCUTS[id+"#2"];
 I.conv=[
  ["them","Welcome back to the podcast! So, you were at the interviews on Friday. What was Brandt like, our champion?","Bem-vindos de volta ao podcast! Então, você estava nas entrevistas na sexta. Como estava o Brandt, o nosso campeão?"],
  ["me","Very confident! He **said** he **was** in the best shape of his life, and that he **would win** in one minute.","Muito confiante! Ele disse que estava na melhor forma da vida e que ia ganhar em um minuto."],
  ["them","In one minute? Did anybody laugh?","Em um minuto? Alguém riu?"],
  ["me","Only his mother. She **told** everyone he **had said** the same thing about his driving test!","Só a mãe dele. Ela contou para todo mundo que ele tinha dito a mesma coisa sobre a prova de direção!"],
  ["them","I love her already! And Tiago, the challenger? He's usually so quiet.","Já adorei essa mãe! E o Tiago, o desafiante? Ele costuma ser tão quieto."],
  ["me","I **asked** him **if** he **was** nervous. He **told** me he **was** hungry!","Perguntei se ele estava nervoso. Ele me disse que estava com fome!"],
  ["them","That's my kind of athlete! And then came the big night.","Esse é dos meus! E aí chegou a grande noite."],
  ["me","Yes, and after three long rounds, the judges chose Tiago.","Sim, e depois de três rounds longos, os juízes escolheram o Tiago."],
  ["them","Wow! How did Brandt take it?","Nossa! E como o Brandt reagiu?"],
  ["me","Really well. He bowed to Tiago and **said** he **had** never **met** a calmer opponent.","Muito bem. Ele fez uma reverência para o Tiago e disse que nunca tinha enfrentado um adversário tão calmo."],
  ["them","That's real respect. But how does Tiago stay so calm?","Isso é respeito de verdade. Mas como o Tiago fica tão calmo?"],
  ["me","I **asked** him what his secret **was**. He **said** his coach, Marta, **had taught** him to wait.","Perguntei qual era o segredo dele. Ele disse que a treinadora, a Marta, tinha ensinado a ele a esperar."],
  ["them","To wait? For what?","A esperar? O quê?"],
  ["me","I **asked** him the same thing. He **said** he **would tell** me after dinner!","Perguntei a mesma coisa. Ele disse que me contaria depois do jantar!"]];
 I.brk=[0,4,8,12];I.ans=[-1,3,5,11];
 I.convQs=[
  ["What are the two presenters mainly doing?",["Sharing what the athletes told the press.","Training for a competition of their own.","Deciding who should win the next event."],"gist","Danny asks, and you report the words of Brandt, his mother and Tiago."],
  ["What does Brandt's mother think of his promise?",["He's too sure of himself.","He'll keep it this time.","He should practise driving."],"inference","He had said the same thing about his driving test, so she doesn't believe him."],
  ["How did Tiago seem before the big night?",["More relaxed than you expected.","More nervous than his opponent.","Too shy to speak to reporters."],"inference","You asked him if he was nervous, but he was only thinking about food."],
  ["What does Brandt's reaction to the result show?",["He can lose with dignity.","He disagrees with the judges.","He's thinking of giving up the sport."],"inference","He bowed to Tiago and said something kind about him."]];
 I.text.body="Marta Reis was a judo athlete before she became a coach. When she opened her gym in Recife, people **told** her that a woman **would** never **succeed** there. She didn't listen. Today, one of her students is a world champion.\n\nMarta's rules are simple. Every session starts and ends with a bow to your partner. And nobody trains when they're tired. “One parent **asked** me **if** I **was** too soft,” she says. “I **told** him that discipline **mattered** more than muscles.”\n\nLast month, her most famous student gave an interview on TV. He **said** that Marta **had changed** his life. What did she think of that? “I phoned him,” she laughs. “I **said** it **was** very kind, but that he **had done** all the hard work. Then I **asked** him **why** he **wasn't** in bed!”";
 I.text.pt="Marta Reis era atleta de judô antes de virar treinadora. Quando abriu a academia no Recife, disseram a ela que uma mulher nunca teria sucesso ali. Ela não deu ouvidos. Hoje, um dos alunos dela é campeão mundial.\n\nAs regras da Marta são simples. Todo treino começa e termina com uma reverência ao parceiro. E ninguém treina com cansaço. “Um pai me perguntou se eu não era boazinha demais”, conta ela. “Eu disse a ele que a disciplina importava mais do que os músculos.”\n\nNo mês passado, o aluno mais famoso dela deu uma entrevista na TV. Ele disse que a Marta tinha mudado a vida dele. O que ela achou? “Eu liguei para ele”, ri a treinadora. “Disse que era muita gentileza, mas que ele é que tinha feito todo o trabalho duro. Depois perguntei por que ele não estava na cama!”";
 I.textQs=[
  ["What is the profile mainly about?",["A coach and the values that she teaches.","A champion and his road to the title.","A gym that was saved by its students."],"gist","It tells Marta's story and explains her rules."],
  ["Why do Marta's students bow to each other?",["To show respect for their partner.","To prepare their muscles for training.","To thank the parents who are watching."],"inference","It's one of her rules, and it's always for the partner."],
  ["According to Marta, strength is more important than discipline.",["False","True","The text doesn't say"],"tfng","She said that discipline mattered more than muscles."],
  ["How did many people react when Marta opened her gym?",["They doubted that she could do it.","They offered to help her for free.","They asked her to train champions."],"paraphrase","They told her that a woman would never succeed there."],
  ["What does Marta's phone call show?",["She still looks after her student.","She's angry about the interview.","She wants to be on TV herself."],"inference","She was pleased, and then she asked him why he wasn't in bed."]];
 I.l2=Object.assign({},XT.nl,{who:"Coach",name:"Marta",
  sit:{t:"A morning at Marta's gym",en:"A week later, you record an episode at Marta's gym in Recife. She tells you how a very difficult teenager became a calm champion.",pt:"Uma semana depois, você grava um episódio na academia da Marta, no Recife. Ela conta como um adolescente muito difícil virou um campeão calmo.",pic:"🥋🧘🧦"},
  nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  warm:[
   ["“I'm tired.” Last night, my sister ___ me she was tired.",["told","said","talked"],"recall","There's a person after the verb, so use tell."],
   ["We asked the referee what time ___.",["the event started","did the event start","started the event"],"recall","In a reported question, the person or thing comes before the verb, with no did."],
   ["“I'll be there at six.” He said he ___ there at six, but he wasn't!",["would be","will be","would"],"recall","The verb moves one step back: will becomes would."],
   ["“I've lost my belt.” She told us she ___ her belt.",["had lost","had lose","has lose"],"recall","The verb moves one step back: have lost becomes had lost."]],
  conv:[
   ["them","Welcome to the gym! Shoes off on the mat, please. So, you want to hear about Tiago?","Que bom receber você na academia! Tire os sapatos no tatame, por favor. Então, você quer saber do Tiago?"],
   ["me","Yes! Danny **reminded me to ask** about his first day here.","Quero! O Danny me lembrou de perguntar sobre o primeiro dia dele aqui."],
   ["them","Oh dear! He was fifteen, and he argued with everybody, even the drinks machine. I **refused to teach** him.","Ai, ai! Ele tinha quinze anos e discutia com todo mundo, até com a máquina de bebidas. Eu me recusei a dar aula para ele."],
   ["me","But he came back, didn't he?","Mas ele voltou, não voltou?"],
   ["them","The next morning, at six! He **apologised for shouting**, and he **promised to listen**.","Na manhã seguinte, às seis! Ele pediu desculpas por gritar e prometeu ouvir."],
   ["me","So he started training right away?","Então ele começou a treinar na hora?"],
   ["them","Not exactly. I **suggested doing** yoga for six months.","Não exatamente. Eu sugeri que ele fizesse ioga por seis meses."],
   ["me","Yoga? I'm sure he loved that!","Ioga? Aposto que ele adorou!"],
   ["them","He **accused me of wasting** his time! So I **advised him to try** one class before he complained.","Ele me acusou de fazer ele perder tempo! Então eu o aconselhei a experimentar uma aula antes de reclamar."],
   ["me","And now he's the calmest champion in the world. Has he ever said thank you?","E agora ele é o campeão mais calmo do mundo. Ele já agradeceu?"],
   ["them","After the final, he **thanked me for being** so strict. Then he **invited me to join** his Saturday class.","Depois da final, ele me agradeceu por ser tão rígida. Aí me convidou para entrar na aula dele de sábado."],
   ["me","His class? What does he teach?","Aula dele? O que ele ensina?"],
   ["them","Yoga, of course! And he **warned me not to be** late.","Ioga, é claro! E me avisou para não chegar atrasada."],
   ["me","At six in the morning, I suppose!","Às seis da manhã, imagino!"]],
  brk:[0,5,9],ans:[-1,4,8,12],
  convQs:[
   ["What is the episode mainly about?",["How a difficult teenager changed.","How yoga can help older athletes.","How Marta won her first judo title."],"gist","Marta tells the story of Tiago, from his first day to today."],
   ["Why did Marta send Tiago away at first?",["Because of his behaviour.","Because of his poor results.","Because of his young age."],"inference","He argued with everybody, and the next day he apologised for shouting."],
   ["What did Tiago think of Marta's idea of yoga?",["It was of no use to him.","It was too hard for a beginner.","It was a good way to relax."],"paraphrase","He accused her of wasting his time."],
   ["What is funny about Tiago's Saturday class?",["He teaches what he once complained about.","He invites only the people who are late.","He has to learn yoga from his own coach."],"inference","At fifteen, he thought that yoga was a waste of time. Now he's a yoga teacher."]],
  nuT:Q,nuEx:{},
  prodStep:"Your turn: report some advice",prodTitle:["Report advice from people in your life","Conte conselhos de pessoas da sua vida"],
  prodIntro:["Think of a coach, a teacher, a doctor, a boss or a friend. Write 3 sentences about what they said to you, without their exact words.","Pense em alguém que treinou, ensinou, atendeu ou ajudou você. Escreva 3 frases sobre o que essa pessoa disse, sem repetir as palavras exatas."],
  prodDone:["Real task: you reported advice, a suggestion and a promise","Tarefa real: você contou um conselho, uma sugestão e uma promessa"],
  prod:[["Some advice or a warning (advised, warned, reminded… to)","Um conselho ou um aviso (advised, warned, reminded… to)","My doctor advised me to walk every day."],
   ["A suggestion (suggested or recommended + -ing)","Uma sugestão (suggested ou recommended + -ing)","My sister suggested taking a dance class."],
   ["A promise, an apology or a thank you","Uma promessa, um pedido de desculpas ou um agradecimento","My friend apologised for forgetting my birthday."]],
  need:[["\\b(told|tell|tells|advise[sd]?|remind(s|ed)?|warn(s|ed)?|asked|asks|encourage[sd]?|persuade[sd]?|convince[sd]?|urge[sd]?|order(s|ed)?|beg(s|ged)?|invite[sd]?)\\s+[\\w' ]+?\\s+(not\\s+)?to\\s+\\w+|\\bwarn(s|ed)?\\s+\\w+\\s+(about|against)\\b|\\badvised\\s+(\\w+\\s+)?against\\b","Use advised, warned or reminded + person + to: My doctor advised me to walk every day.","Use advised, warned ou reminded + pessoa + to: My doctor advised me to walk every day."],
   ["\\brecommend(s|ed)?\\s+\\w+\\s+to\\s+\\w+|\\b(suggest(s|ed)?|recommend(s|ed)?)\\s+(not\\s+)?(\\w+ing\\b|that\\b|(i|we|he|she|they|you)\\s+\\w+|(a|an|the|some|my|this|that)\\s+\\w+)","Use suggested + -ing: My sister suggested taking a dance class.","Use suggested + -ing: My sister suggested taking a dance class."],
   ["\\b(promise[sd]?|offer(s|ed)?|agree[sd]?|refuse[sd]?)\\s+((me|us|him|her|them)\\s+)?((not\\s+)?to\\b|that\\b|(i|we|he|she|they)\\b)|\\b(apologi[sz]e[sd]?|thank(s|ed)?|said sorry|said thank you)\\b[\\w' ]*\\sfor\\s+\\w+","Use promised to, apologised for or thanked me for: My friend apologised for forgetting my birthday.","Use promised to, apologised for ou thanked me for: My friend apologised for forgetting my birthday."]],
  checks:[["\\bsuggest(ed|s)?\\s+(me|him|her|us|them|you)\\s+to\\b","After suggest, use -ing: She suggested taking a class.","Depois de suggest, use -ing: She suggested taking a class."],
   ["\\bsuggest(ed|s)?\\s+to\\s+(go|do|take|start|try|eat|sleep|study|walk|run|rest|buy|talk|call|learn|make|read|drink|see|visit|change|stop)\\b","After suggest, use -ing: She suggested taking a class.","Depois de suggest, use -ing: She suggested taking a class."],
   ["\\bsaid\\s+(me|him|her|us|them)\\b","Use told with a person: She told me…","Com a pessoa, use told: She told me…"],
   ["\\b(advise|remind|warn|invite|encourage)(d|ed|s)?\\s+(me|him|her|us|them)\\s+(don't|for|of)\\b","Use to or not to after the person: She warned me not to be late.","Depois da pessoa, use to ou not to: She warned me not to be late."],
   ["\\b(apologi[sz]ed|thanked\\s+\\w+)\\s+for\\s+(be|forget|help|come|call|shout|arrive|give|teach|listen|wait|lose|break|make|take)\\b","After for, use -ing: He apologised for shouting.","Depois de for, use -ing: He apologised for shouting."],
   ["\\b(promised|offered|refused|agreed)\\s+\\w+ing\\b","Use to + verb: He promised to listen.","Use to + verbo: He promised to listen."]],
  prac:[
   ["My teacher suggested ___ a podcast in English.",["starting","me to start","to start"],"grammar","After suggest, use -ing, with no person."],
   ["The guide warned us ___ the plants.",["not to touch","don't touch","to not touching"],"grammar","For a negative, use not to + verb."],
   ["Our neighbour apologised ___ so much noise.",["for making","to make","for make"],"grammar","After apologise, use for and -ing."],
   ["My boss ___ me to take a few days off.",["advised","suggested","recommended to"],"grammar","With a person and to, use advise. After suggest, you can't say me to."],
   ["They accused the goalkeeper ___ asleep.",["of falling","to fall","for fall"],"grammar","After accuse and the person, use of and -ing."],
   ["Tiago ___ shout a lot, but he's very calm now.",["used to","use to","was used to"],"grammar","It was true in the past, but it isn't now. Use used to + verb."],
   ["Marta has trained athletes ___ more than twenty years.",["for","since","during"],"grammar","Twenty years is a period of time, so use for."]],
  cans:[["I can report advice: She advised him to try one class.","Eu sei contar um conselho: She advised him to try one class."],["I can report a suggestion: She suggested doing yoga.","Eu sei contar uma sugestão: She suggested doing yoga."],["I can report an apology or a promise: He apologised for shouting, and he promised to listen.","Eu sei contar um pedido de desculpas ou uma promessa: He apologised for shouting, and he promised to listen."]]});
 I.l2.nuEx[Q]=["He apologised for shouting, and he promised to listen.","I suggested doing yoga for six months.","I advised him to try one class."];
 GSL[id]={};
 GSL[id][A]={
  story:'Brandt '+y("said")+' he '+y("would win")+' in one minute. Then you '+y("asked")+' Tiago if he '+y("was")+' nervous, and he '+y("told")+' you he '+y("was")+' hungry! Who '+r("won")+'? The hungry one, of course.',
  leg:LEG("Pink = the other verbs in the story","Yellow = what people said and asked"),
  rule:"When you report words from the past, the verb moves one step back.",
  uses:[{n:"One step back",v:{two:[["“I will win.”","He said he **would** win.",1],["“I’ve met him.”","He said he **had met** him.",1]]},u:"Am becomes was, will becomes would, have becomes had.",e:"He said he [was] in the best shape of his life."},
   {n:"Say or tell?",v:{two:[["no person","He **said** he was hungry.",1],["a person","He **told me** he was hungry.",1]]},u:"After tell, always name the person.",e:"She [told] **everyone** the truth."},
   {n:"Report a question",v:{s:[["I asked him","n"],["if","k"],["he was nervous","v"]],note:"✗ if was he nervous"},u:"The person comes before the verb, with no do or did.",e:"I asked him what his secret [was]."}],
  pt:"ele disse que ia ganhar = he said he would win · ele me disse = he told me · perguntei se = I asked if",
  bad:["He said me he was hungry.",'He '+y("told me")+' he was hungry.'],
  tip:'In Portuguese, dizer works in both cases: ele disse, ele me disse. In English, use '+y("told")+' when you name the person: he '+y("told me")+'.',
  qs:[["Yesterday, the coach ___ us that training was cancelled.",["told","said","spoke"]],["I asked the judge how long ___ there.",["he had worked","had he worked","did he work"]],["Who was more confident in the story?",["Brandt.","Tiago.","You."]]],
  ptx:{rule:"Quando você conta o que alguém disse, o verbo volta um passo no tempo.",n:["Um passo para trás","Say ou tell?","Conte uma pergunta"],u:["Am vira was, will vira would, have vira had.","Depois de tell, sempre diga a pessoa.","A pessoa vem antes do verbo, sem do nem did."],note:[null,null,"✗ if was he nervous"],two:[null,["sem a pessoa","com a pessoa"],null],
   leg:LEG("Rosa = os outros verbos da história","Amarelo = o que as pessoas disseram e perguntaram"),
   tip:'Em português, dizer serve nos dois casos: ele disse, ele me disse. Em inglês, use '+y("told")+' quando disser a pessoa: he '+y("told me")+'.'}};
 GSL[id][Q]={
  story:'Marta '+y("refused to teach")+' Tiago because he '+r("argued")+' with everybody. He '+y("apologised for shouting")+', and she '+y("suggested doing")+' yoga. He '+r("hated")+' the idea! Today he '+r("teaches")+' yoga, and he '+y("warns Marta not to be")+' late.',
  leg:LEG("Pink = the other verbs in the story","Yellow = reporting verbs and their patterns"),
  rule:"Each reporting verb has its own pattern. Learn the two together.",
  uses:[{n:"Person + to",v:{s:[["advised","k"],["him","n"],["to try","v"]],note:"✗ advised to him"},u:"Advise, remind, warn, invite and encourage work like this.",e:"He [warned] **me** [not to be] late."},
   {n:"No person before the verb",v:{two:[["to","He promised **to listen**.",1],["-ing","I suggested **doing** yoga.",1]]},u:"Promise and refuse take to. Suggest and recommend take -ing.",e:"I [suggested doing] yoga for six months."},
   {n:"Preposition + -ing",v:{s:[["apologised","k"],["for","n"],["shouting","v"]],note:"✗ for shout"},u:"Learn apologise for, thank for and accuse of.",e:"He [accused] me **of** [wasting] his time."}],
  pt:"aconselhou ele a tentar = advised him to try · sugeriu que ele fizesse = suggested doing",
  bad:["Marta suggested him to do yoga.",'Marta '+y("suggested doing")+' yoga.'],
  tip:'In Portuguese, we say “sugeriu que ele fizesse ioga”. In English, don\'t put him to after suggest. Say '+y("suggested doing")+' yoga.',
  qs:[["The nurse reminded my dad ___ his tablets.",["to take","taking","take"]],["My friends suggested ___ the old town.",["visiting","us to visit","to visit"]],["What changed in Tiago's life?",["His opinion of yoga.","His opinion of judo.","His opinion of school."]]],
  ptx:{rule:"Cada verbo tem a sua estrutura. Aprenda os dois juntos.",n:["Pessoa + to","Sem pessoa antes do verbo","Preposição + -ing"],u:["Advise, remind, warn, invite e encourage são assim.","Promise e refuse pedem to. Suggest e recommend pedem -ing.","Aprenda apologise for, thank for e accuse of."],note:["✗ advised to him",null,"✗ for shout"],
   leg:LEG("Rosa = os outros verbos da história","Amarelo = verbos para contar o que foi dito"),
   tip:'Em português, dizemos “sugeriu que ele fizesse ioga”. Em inglês, não coloque him to depois de suggest. Diga '+y("suggested doing")+' yoga.'}};
 m.quiz=[["He ___ me he was tired.",["told","said","spoke"],"There's a person after the verb, so use tell."],
  ["“Are you ready?” The coach asked me if ___ ready.",["I was","was I","am I"],"In a reported question, the person comes before the verb."],
  ["After the final, she said she ___ for a year to get there.",["had trained","has trained","had train"],"Her training came before her words, so use had and the participle."],
  ["In 2020, he told us he ___ a gym one day, and he did.",["would open","will open","would opened"],"The verb moves one step back: will becomes would."],
  ["The reporter ___ that the hall was full.",["said","told","asked to"],"There's no person after the verb, so use say."],
  ["We asked the winner how ___.",["she felt","did she feel","felt she"],"Don't use did in a reported question."],
  ["At the end of a judo class, students ___ to their partner.",["bow","jump","clap"],"When you bow, you bend your body to show respect."],
  ["The person who makes sure that everybody follows the rules is the…",["referee","opponent","reporter"],"The referee stands next to the athletes."]];
 m.match=[["🥊","gloves"],["🔔","bell"],["🏆","trophy"],["🧑‍⚖️","judge"],["🎙️","interview"],["🥋","martial arts"],["🧘","yoga"],["🥇","medal"]];
 m.speed=[["He said me he was ready.",0,"He told me he was ready."],["She said she had trained for months.",1],["I asked him where did he train.",0,"I asked him where he trained."],["He told us he would be late.",1],["She told that she was tired.",0,"She said that she was tired."],["I asked her if she was nervous.",1]];
 m.build=["He said he was ready for the final.","She told reporters she would win.","I asked him if he was nervous.","He said he had never felt better."];
 ["He promised to come back stronger."].forEach(function(s){if(m.raceX.indexOf(s)<0)m.raceX.push(s)});
 WV[id]=["🥋|belt|faixa, cinturão|its colour shows your level in judo or karate","🟦|mat|tatame|the soft floor where you train","🙇|bow|fazer uma reverência|bend your body to show respect","🥊|gloves|luvas|you wear them to protect your hands","🔔|bell|sino, gongo|it rings at the start of a round","⏱️|round|round, assalto|one part of the contest, usually five minutes","👩‍🏫|coach|treinador, treinadora|the person who trains you","🧑‍⚖️|referee|árbitro|the person who makes sure that everybody follows the rules","🤼|opponent|adversário|the person on the other side","🤸|warm up|aquecer|do easy exercises before you train","🧠|discipline|disciplina|you train even when you don't feel like it","🎙️|podcast|podcast|a show that you can listen to on your phone"];
 EXP[id]=["c|in great shape|fit and healthy|em ótima forma|My aunt is seventy, and she's in great shape.","c|How did she take it?|you ask about somebody's reaction to news|Como ela reagiu?|You told her the truth? How did she take it?","c|That's my kind of…|you like this type of person or thing|Esse é dos meus!|She brought cake? That's my kind of boss!","c|the big night|the night of an important event|a grande noite|I'm singing on Saturday, and Mum can't wait for the big night."].concat(EXP[id].filter(function(x){return !/below the belt/.test(x)}),["c|right away|with no waiting|na hora, imediatamente|She answered my message right away."]);
 CAN[id]="report what people said and asked in an interview";
 XT.out(id,["Before the fight, she said she will win","He won by ___ in the first round.","She won by ___: her opponent tapped out.","The judges gave a split ___.","She ___ using illegal products.","He begged his coach not to stop the fight.","She ___ fight again","He ___ me he was nervous.","He ___ me he was ready."]);
 XT.fix(id,{"The champion keeps the ___.|belt":"mat|bell","The ___ stopped the fight.|referee":"bell|belt","The ___ rings at the end of each round.|bell":"mat|belt","“I'll win tomorrow.” → He said he ___ win the next day.|would":"wills|won"});
 XT.home(id,function(l){return l==="rep"?1:l==="repv"?2:l==="vocab"?null:0});
})();
