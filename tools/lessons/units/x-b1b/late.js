/* B1 interest modules (08/12): Staying safe, Bank account & address, Tech life: one point per lesson */
var XB={y:function(s){return '<b class="gsy">'+s+'</b>'},r:function(s){return '<b class="gsr">'+s+'</b>'},
 leg:function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
 par:function(id,P){[USES,GX,HOOK,KW,HLT].forEach(function(o,k){o[id]=P.map(function(p){return p[k]})})},
 /* every list of strings of the module */
 lists:function(id){var A=[],m=mod(id);Object.keys(LSNX).forEach(function(n){var S=LSNX[n][id];if(S)["q","z","b"].forEach(function(k){if(S[k])A.push(S[k])})});Object.keys(BK[id]||{}).forEach(function(k){A.push(BK[id][k])});["raceX"].forEach(function(k){if(m[k])A.push(m[k])});if(ZAPX[id])A.push(ZAPX[id]);if(typeof XQ!=="undefined"&&XQ[id])A.push(XQ[id]);return A.filter(Array.isArray)},
 /* fix("id",{"question|right":"new wrong|new wrong" or null}): other wrong options, or the item leaves */
 fix:function(id,F){Object.keys(F).forEach(function(k){XB.lists(id).forEach(function(a){for(var i=a.length-1;i>=0;i--)if(typeof a[i]==="string"&&a[i].indexOf(k+"|")===0){if(F[k])a[i]=k+"|"+F[k];else a.splice(i,1)}});
  var q=mod(id).quiz;for(var j=q.length-1;j>=0;j--)if(q[j][0]+"|"+q[j][1][0]===k){if(F[k])q[j][1]=[q[j][1][0]].concat(F[k].split("|"));else q.splice(j,1)}})},
 /* the sentences of each label go to the lesson of their point: home("id",{steal:1,pastc:2}) */
 home:function(id,H){[1,2].forEach(function(n){var S=LSNX[n][id],t=3-n;if(!S)return;var T=LSNX[t][id]||(LSNX[t][id]={q:[],z:[],b:[]});["q","z","b"].forEach(function(k){T[k]=T[k]||[];S[k]=(S[k]||[]).filter(function(x){if(H[QL.lab(x)]!==t)return true;if(T[k].indexOf(x)<0)T[k].push(x);return false})})})},
 /* quiz: the point of Lesson 1 first */
 quiz:function(id,L){var m=mod(id),a=m.quiz.filter(function(x){return L.indexOf(QL.lab(x))>=0});m.quiz=a.concat(m.quiz.filter(function(x){return a.indexOf(x)<0}))},
 /* quiz explanations in plain English, in the order of the quiz */
 why:function(id,W){var q=mod(id).quiz;q.forEach(function(x){var w=W[x[0]];if(!w)throw new Error("why "+id+" "+x[0]);x[2]=w})},
 build:function(id,B){var m=mod(id);m.build.forEach(function(s){if(B.indexOf(s)<0){if(m.raceX.indexOf(s)<0)m.raceX.push(s);var T=LSNX[2][id];if(T.b.indexOf(s)<0)T.b.push(s)}});m.build=B}};

/* ---------- Staying safe: 1 steal × rob, was stolen · 2 past continuous ---------- */
(function(){
 var id="safety",m=mod(id),I=INPUT2[id],A="Steal × rob: My phone was stolen",Q="Telling the police what happened",y=XB.y,r=XB.r,leg=XB.leg;
 m.g="Steal × rob · My phone was stolen · I was standing near the door when…";m.sit.pic="👮📱🚌";
 m.sit.turns[0][2]="You report a crime to the police. A thief steals a thing, and robs a person or a place.";m.sit.turns[2][2]="After didn't, the verb doesn't change. Start the next sentence with It: It all happened very fast.";m.sit.turns[3][2]="A card is a thing, so it was stolen. Say bank card, with bank first.";m.sit.turns[4][2]="For a polite request, use Could you and the verb.";
 m.sit.turns[1]=["I'm sorry to hear that. Were you robbed in the street?",["No, someone stole it from my bag on the bus.","No, someone robbed it from my bag on the bus.","No, it was stole from my bag on the bus."],"You steal a thing. You rob a person or a place. The past of steal is stole."];
 GRSET(id,"Steal × rob · crime words",{t:A,use:"You steal a thing. You rob a person or a place. When you don't know who did it, or it isn't important, use be + past participle: My phone was stolen. I was robbed.",pt:"Steal + a coisa (They stole my phone). Rob + a pessoa ou o lugar (They robbed a bank). Quando não sabemos quem foi, usamos be + particípio: My phone was stolen (meu celular foi roubado), I was robbed (fui assaltado). Registrar um furto na polícia = report a theft.",
  form:[["steal + thing","Someone stole my wallet."],["rob + person or place","Two men robbed a bank."],["thing + was / were stolen","My phone was stolen this morning."],["person + was / were robbed","Were you robbed in the street?"],["the people","A pickpocket steals from bags and pockets. A burglar breaks into houses. A witness sees the crime."]],ex:["My phone was stolen this morning.","Someone stole it from my bag.","Was anything else stolen?"],bad:["My phone was robbed.","My phone was stolen."]});
 GRMOVE(id,A,0);
 GRSET(id,"Telling what happened",{t:Q,use:"Use was or were + -ing for what was already happening: where people were standing, what they were doing, what they were wearing. Use the past simple for the short actions in your story.",pt:"Use was ou were + -ing para o que já estava acontecendo (I was standing… = eu estava em pé…) e o past simple para as ações curtas da história (he got off = ele desceu). While = enquanto.",
  form:[["the scene","I was standing near the back door."],["clothes","He was wearing a yellow raincoat."],["while + long action","While I was helping her, the man got off."],["when + short action","I was having breakfast when three photos appeared."],["questions","What were you doing at ten o'clock?"]],ex:["I was looking at a map on my phone.","He was wearing a yellow raincoat.","While I was helping her, the man got off."],bad:["What you were doing at ten o'clock?","What were you doing at ten o'clock?"]});
 GR[id].qc=[["The tourists ___ on the night bus.",["were robbed","were stolen","was robbed"]],["Somebody has ___ my gloves.",["stolen","robbed","stole"]],["What ___ the man carrying?",["was","did","were"]],["I was locking my bike when I ___ a noise.",["heard","hear","hearing"]]];
 I.grN=1;
 I.conv=[
  ["them","Good afternoon. How can I help you?","Boa tarde. Como posso ajudar?"],
  ["me","Hi. I'd like to report a theft. My phone **was stolen** this morning.","Oi. Gostaria de registrar um furto. O meu celular foi roubado hoje de manhã."],
  ["them","I'm sorry to hear that. **Were** you **robbed** in the street?","Sinto muito. Você foi assaltado(a) na rua?"],
  ["me","No, nobody hurt me. Someone **stole** it from my bag on the bus to the museum.","Não, ninguém me machucou. Alguém roubou o celular da minha bolsa no ônibus para o museu."],
  ["them","Not again! Phones **are stolen** on that bus every week.","De novo, não! Toda semana roubam celulares nesse ônibus."],
  ["me","Really? I thought that only banks **were robbed** in London, like in the films!","Sério? Eu achava que em Londres só assaltavam bancos, como nos filmes!"],
  ["them","Ha! No, pickpockets prefer tourists. **Was** anything else **stolen**?","Haha! Não, os batedores de carteira preferem os turistas. Roubaram mais alguma coisa?"],
  ["me","Yes, my bank card. It was in the phone case.","Sim, o meu cartão do banco. Estava na capinha do celular."],
  ["them","Oh dear. Did you call the bank?","Puxa. Você ligou para o banco?"],
  ["me","Yes, straight away. They cancelled the card before anyone could use it.","Sim, na mesma hora. Eles cancelaram o cartão antes que alguém pudesse usá-lo."],
  ["them","Well done. Here's your crime reference number. You'll need it for your insurance.","Muito bem. Aqui está o número da ocorrência. Você vai precisar dele para o seguro."],
  ["me","Could you write it down, please? I usually put everything in my phone!","Você pode anotar, por favor? Eu costumo colocar tudo no celular!"],
  ["them","Of course. And you can keep the pen. Nobody ever **steals** those.","Claro. E pode ficar com a caneta. Essas ninguém nunca rouba."],
  ["me","Are you sure? It says “Park Hotel” on it!","Tem certeza? Nela está escrito “Park Hotel”!"]];
 I.brk=[0,4,8,10];I.ans=[-1,3,6,9];
 I.convQs=[
  ["What is the conversation mainly about?",["Reporting a theft to the police.","Describing a thief to a witness.","Getting a new card from the bank."],"gist","You tell the officer what was stolen, and you get a reference number."],
  ["What happened to you on the bus?",["A thief took your phone quietly.","A man hurt you and took your phone.","You left your phone on a seat."],"paraphrase","Nobody hurt you. Someone stole the phone from your bag."],
  ["What do we learn about the bus to the museum?",["It's a popular place for thieves.","It stops in front of a big bank.","It's a new bus for tourists."],"inference","Phones are stolen on it every week."],
  ["The thief bought something with your card.",["False","True","The text doesn't say"],"tfng","The bank cancelled the card before anyone could use it."]];
 I.text.body="Every summer, thousands of phones and wallets **are stolen** from tourists in big cities. Pickpockets don't usually **rob** people with violence. They just wait for a moment when you aren't paying attention. Here's how they do it. While you are looking at a map, someone asks you a question and a friend opens your bag. On a crowded train, a person pushes you, and your wallet **is taken** at the same time. Some thieves even spill coffee on your jacket and “help” you clean it. Last year, a woman in Rome was sitting in a café when her phone disappeared from the table. The good news? Most of these tricks fail if you keep your bag in front of you and your phone in an inside pocket. It's hard to **steal** what you can't reach!";
 I.text.pt="Todo verão, milhares de celulares e carteiras são roubados de turistas nas grandes cidades. Os batedores de carteira normalmente não assaltam com violência. Eles só esperam um momento em que você não está prestando atenção. Veja como eles fazem. Enquanto você olha um mapa, alguém faz uma pergunta e um amigo abre a sua bolsa. Num trem lotado, uma pessoa empurra você, e a sua carteira é levada ao mesmo tempo. Alguns ladrões até derramam café na sua jaqueta e “ajudam” a limpar. No ano passado, uma mulher em Roma estava sentada num café quando o celular dela sumiu da mesa. A boa notícia? A maioria desses truques falha se você mantiver a bolsa na frente do corpo e o celular num bolso interno. É difícil roubar o que não dá para alcançar!";
 I.textQs[3][3]="The writer gives the good news and shows that simple actions stop most tricks.";
 I.l2={who:"Police officer",name:"Officer Grant",
  sit:{t:"Back at the police station",en:"Two days later, you go back to the police station in London. Officer Grant has more questions about the theft, and you have something to show.",pt:"Dois dias depois, você volta à delegacia em Londres. O policial Grant tem mais perguntas sobre o furto, e você tem uma coisa para mostrar.",pic:"👮🧥🤳"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["Someone ___ my umbrella from the library.",["stole","robbed","stealed"],"recall","You steal a thing. The past of steal is stole."],
   ["Two men ___ a jewellery shop in our street.",["robbed","stole","were robbed"],"recall","You rob a place or a person."],
   ["Our bikes ___ from the garage last night.",["were stolen","were robbed","stole"],"recall","We don't know who did it, and bikes are things: were stolen."],
   ["Poor Mr Lee ___ on his way home.",["was robbed","was stolen","were robbed"],"recall","He's a person, so he was robbed."]],
  conv:[
   ["them","Hello again. We're checking the cameras on the bus. What **were** you **doing** at ten o'clock?","Olá de novo. Estamos verificando as câmeras do ônibus. O que você estava fazendo às dez horas?"],
   ["me","I **was standing** near the back door, and I **was looking** at a map on my phone.","Eu estava em pé perto da porta de trás, olhando um mapa no celular."],
   ["them","**Was** anybody **standing** close to you?","Havia alguém bem perto de você?"],
   ["me","Yes, a tall man. He **was wearing** a yellow raincoat, but it **wasn't raining**!","Sim, um homem alto. Ele estava usando uma capa de chuva amarela, mas não estava chovendo!"],
   ["them","That's useful. And when did you put your phone away?","Isso ajuda. E quando você guardou o celular?"],
   ["me","When a woman with a pushchair got on. I put it in my bag and helped her.","Quando uma mulher com um carrinho de bebê entrou. Coloquei o celular na bolsa e a ajudei."],
   ["them","And what did the man do?","E o que o homem fez?"],
   ["me","While I **was helping** her, he got off in a hurry. Then I checked my bag. My phone had gone!","Enquanto eu a ajudava, ele desceu com pressa. Aí olhei a minha bolsa. O meu celular tinha sumido!"],
   ["them","It might be him, but we can't see his face on the video.","Pode ser ele, mas não dá para ver o rosto dele no vídeo."],
   ["me","I've got his face! This morning I **was having** breakfast when three new photos appeared in my account.","Eu tenho o rosto dele! Hoje de manhã eu estava tomando café quando três fotos novas apareceram na minha conta."],
   ["them","New photos? But you don't have your phone!","Fotos novas? Mas você está sem o celular!"],
   ["me","No, but he does. He **was taking** selfies, and my phone saved them online!","Eu estou, mas ele não. Ele estava tirando selfies, e o meu celular salvou tudo na internet!"],
   ["them","Let me see. There's the yellow raincoat! And he **was smiling** at the camera!","Deixe eu ver. Olha a capa de chuva amarela! E ele estava sorrindo para a câmera!"],
   ["me","I know. It's a very good camera. Can I have it back, please?","Pois é. A câmera é muito boa. Posso ter o meu celular de volta, por favor?"]],
  brk:[0,4,8,12],ans:[-1,3,7,11],
  convQs:[
   ["Why is this second visit useful for the police?",["You bring them a picture of the man.","You tell them the name of the man.","You find your phone on the bus."],"gist","They had only a video without his face, and you have his selfies."],
   ["Why was the man's raincoat strange?",["The weather was dry.","It was too small for him.","He was carrying it in a bag."],"inference","He was wearing a raincoat, but it wasn't raining."],
   ["When did the thief probably open your bag?",["While you were busy with the woman.","While you were looking at the map.","While you were waiting for the bus."],"inference","The phone was in your bag only after you stopped looking at the map."],
   ["How did the photos get to your account?",["Your phone sent them automatically.","The police found them on the video.","The woman with the pushchair sent them."],"paraphrase","He took selfies, and your phone saved them online."]],
  nuT:Q,nuLabel:"Same grammar, new use",nuEyebrow:["Same grammar, new use","Mesma gramática, novo uso"],nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: talking to the police",use:"Use these sentences when you explain what you saw, and what you didn't see.",pt:"Use estas frases para explicar o que você viu e o que não viu.",
   form:[["It was quick","It all happened so fast."],["Not sure","I didn't see his face clearly."],["The problem","I checked my bag, and my phone had gone."]],ex:[],bad:[["Happened so fast.","It all happened so fast."]]}],
  prodStep:"Your turn: Tell the police what happened",prodTitle:["Tell the police what happened","Conte à polícia o que aconteceu"],
  prodIntro:["Imagine that someone stole your bag on a bus, on a train or in a café. Officer Grant is listening to you.","Imagine que alguém roubou a sua bolsa num ônibus, num trem ou num café. O policial Grant está ouvindo você."],
  prodDone:["Real task: you told the police what happened","Tarefa real: você contou à polícia o que aconteceu"],prodUnit:["sentences","frases"],
  prod:[["Where you were, and what you were doing","Onde você estava e o que estava fazendo","I was sitting near the window, and I was reading."],
   ["What happened while you were doing something (when / while)","O que aconteceu enquanto você fazia alguma coisa (when / while)","While I was paying for my coffee, someone took my bag."],
   ["What a person near you was wearing or doing","O que uma pessoa perto de você estava vestindo ou fazendo","A young man was wearing a green hat."]],
  need:[["\\b(was|were|wasn't|weren't)\\b[^.!?]*\\s(?!(?:morning|evening|something|anything|nothing|everything|building)\\b)\\w+ing\\b","Use was or were + -ing: I was sitting near the window.","Use was ou were + -ing: I was sitting near the window."],
   ["^(?=.*\\b(when|while|as)\\b)(?=.*(\\b(?!(?:morning|evening|something|anything|nothing|everything|building)\\b)\\w+ing\\b|\\bwhile\\b.*\\b(was|were)\\b))","Use when or while and a verb with -ing: While I was paying, someone took my bag.","Use when ou while e um verbo com -ing: While I was paying, someone took my bag."],
   ["\\b(was|were|wasn't|weren't)\\b[^.!?]*\\s(?!(?:morning|evening|something|anything|nothing|everything|building)\\b)\\w+ing\\b","Use was or were + -ing: A young man was wearing a green hat.","Use was ou were + -ing: A young man was wearing a green hat."]],
  checks:[["\\b(was|were)\\s+(sit|walk|wait|look|stand|travel|run|sleep|talk|eat|drink|shop|wear|carry|buy|pay|listen|hold|try)\\b","After was or were, the verb needs -ing: I was waiting.","Depois de was ou were, o verbo precisa de -ing: I was waiting."],
   ["\\brob(bed|s)?\\s+(my|his|her|our|their|your|the)\\s+(phone|wallet|bag|bike|card|camera|laptop|money|passport|watch|headphones|purse|backpack|suitcase)\\b","You steal a thing: Someone stole my bag.","Use steal para coisas: Someone stole my bag."],
   ["\\bstealed\\b|\\bstoled\\b","The past of steal is stole: Someone stole my bag.","O passado de steal é stole: Someone stole my bag."],
   ["\\b(you|we|they)\\s+was\\b","Use were with you, we and they: They were standing near me.","Use were com you, we e they: They were standing near me."],
   ["\\bduring\\s+(i|you|he|she|we|they)\\b","Before a person and a verb, use while: While I was paying…","Antes de pessoa e verbo, use while: While I was paying…"]],
  prac:[
   ["I ___ my teeth when I heard a noise downstairs.",["was brushing","am brushing","was brush"],"grammar","You were in the middle of it when you heard the noise."],
   ["What ___ you doing at nine last night?",["were","did","was"],"grammar","Use were with you, and then the verb with -ing."],
   ["___ we were queuing for tickets, somebody opened my backpack.",["While","During","Meanwhile"],"grammar","While comes before a person and a verb. During comes before a noun."],
   ["My brother was crossing the square when a bird ___ his hat.",["took","take","taking"],"grammar","It's the short action in the story, so use the past simple."],
   ["The man and the woman ___ the same red scarf.",["were wearing","was wearing","were wear"],"grammar","Two people, so use were, and the verb with -ing."],
   ["When the police arrived, the thieves ___.",["had already gone","have already gone","had already went"],"grammar","They went first, and the police came later. Use had + participle."],
   ["The missing paintings ___ in a garage last week.",["were found","found","were find"],"grammar","We don't say who found them. Use were + participle."]],
  cans:[["I can describe the scene: I was standing near the door. He was wearing a raincoat.","Eu sei descrever a cena: I was standing near the door. He was wearing a raincoat."],["I can tell what happened: While I was helping her, the man got off.","Eu sei contar o que aconteceu: While I was helping her, the man got off."],["I can answer the police: What were you doing at ten o'clock?","Eu sei responder à polícia: What were you doing at ten o'clock?"]]};
 I.l2.nuEx[Q]=["I was standing near the back door.","He was wearing a yellow raincoat.","While I was helping her, he got off in a hurry."];
 XB.par(id,[
  [[["**steal** + a thing.",["Someone **stole** it from my bag."]],["**rob** + a person or a place.",["They **robbed** a bank."]],["**was / were** + participle: you don't know who did it.",["My phone **was stolen**.","**Were** you **robbed**?"]]],
   {tips:["Steal, stole, stolen. Rob, robbed, robbed.","Things are stolen. People and places are robbed.","To tell the police about a crime, use report: I'd like to report a theft."],tl:[["Roubaram o meu celular.","My phone was stolen."],["Fui assaltado(a) no ônibus.","I was robbed on the bus."],["Assaltaram um banco.","They robbed a bank."],["Quero registrar um furto.","I'd like to report a theft."]],note:"Portuguese can say “roubaram o meu celular”, with no person. English puts the phone first: My phone was stolen."},
   "STEAL the thing. ROB the person. The thief runs with the THING!","steal,stole,stolen,rob,robbed,was stolen,was robbed,report",["Roubaram|was stolen","Fui assaltado|I was robbed","Assaltaram|robbed","registrar|report"]],
  [[["**was / were + -ing**: what was already happening.",["I **was standing** near the back door."]],["**while** + the long action.",["**While** I **was helping** her, he got off."]],["**when** + the short action.",["I **was having** breakfast **when** three photos appeared."]]],
   {tips:["Begin with the scene: Where were you? What were people doing?","Describe clothes with was wearing: He was wearing a raincoat.","In questions, was or were comes before the person: What were you doing?"],tl:[["Eu estava em pé perto da porta.","I was standing near the door."],["Ele estava de capa de chuva.","He was wearing a raincoat."],["O que você estava fazendo?","What were you doing?"],["Enquanto eu a ajudava, ele desceu.","While I was helping her, he got off."]],note:"Portuguese can say “enquanto eu ajudava”. English needs two words: while I was helping."},
   "First paint the SCENE with -ING. Then the short action runs in!","was,were,-ing,when,while",["estava em pé|was standing","estava de|was wearing","estava fazendo|were,doing","ajudava|was helping"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("are")+' at a police station because your phone '+y("was stolen")+' on the bus. Nobody '+r("hurt")+' you, so you '+y("weren't robbed")+' in the street. A pickpocket '+y("stole")+' it from your bag. Your bank card '+y("was stolen")+' too.',
  leg:leg("Pink = the other verbs in the story","Yellow = steal and rob"),
  rule:"Steal a thing. Rob a person or a place.",
  uses:[{n:"What or who?",v:{two:[["📱 a thing","They **stole** my phone.",1],["🏦 a place","They **robbed** a bank.",1]]},u:"Look at the word after the verb.",e:"Someone [stole] it from my bag."},
   {n:"You don’t know who did it",v:{s:[["My phone","n"],["was","v"],["stolen","v"]],note:"✗ My phone stole"},u:"Start with the thing. Use was or were + participle.",e:"My phone [was stolen] this morning."},
   {n:"Stolen or robbed?",v:{two:[["🧍 a person","I **was robbed**.",1],["💳 a thing","It **was stolen**.",1]]},u:"People and places are robbed. Things are stolen.",e:"[Were] you [robbed] in the street?"}],
  pt:"roubaram o meu celular = my phone was stolen · fui assaltado(a) = I was robbed · assaltaram um banco = they robbed a bank",
  bad:["My phone was robbed.",'My phone '+y("was stolen")+'.'],
  tip:'In Portuguese, “roubar” works for things and for people. In English, use '+y("steal")+' for the thing and '+y("rob")+' for the person or the place.',
  qs:[["My grandparents ___ on the train last week.",["were robbed","were stolen","was robbed"]],["Where was your camera ___?",["stolen","robbed","stole"]],["What did the pickpocket take?",["A phone and a bank card.","A bag and a map.","A phone and a passport."]]],
  ptx:{rule:"Steal uma coisa. Rob uma pessoa ou um lugar.",n:["O quê ou quem?","Você não sabe quem foi","Stolen ou robbed?"],u:["Olhe a palavra que vem depois do verbo.","Comece pela coisa. Use was ou were + particípio.","Pessoas e lugares são robbed. Coisas são stolen."],note:[null,"✗ My phone stole",null],two:[["📱 uma coisa","🏦 um lugar"],null,["🧍 uma pessoa","💳 uma coisa"]],
   leg:leg("Rosa = os outros verbos da história","Amarelo = steal e rob"),
   tip:'Em português, “roubar” serve para coisas e para pessoas. Em inglês, use '+y("steal")+' para a coisa e '+y("rob")+' para a pessoa ou o lugar.'}};
 GSL[id][Q]={
  story:'At ten, you '+y("were looking")+' at a map. A man '+y("was standing")+' close to you. While you '+y("were helping")+' a woman, he '+r("got off")+' with your phone. Then he '+r("took")+' selfies, and now the police '+r("have")+' his photo. He '+y("was smiling")+'!',
  tl:{aria:"Timeline: you were helping a woman when the man got off the bus",real:[{x:360,t:"10:05",lab:"got off",rest:"",sub:"short action"}],spans:[{x1:150,x2:520,y:122,w:9}],ghost:[],boxes:[{x1:8,x2:300,to:200,l:['While you <tspan class="gsy">were</tspan>','<tspan class="gsy">helping</tspan> a woman…']},{x1:330,x2:632,to:360,l:['…the man','<tspan class="gsr">got off</tspan> the bus.']}],arrow:null,now:575},
  vrows:[{t:"10:03",k:"real",tx:'While you '+y("were helping")+' a woman…'},{t:"10:05",k:"real",tx:'…the man '+r("got off")+' the bus.'}],
  leg:leg("Pink = the other verbs in the story","Yellow = what was already happening"),
  rule:"First the scene, with was or were + -ing. Then the short action, in the past simple.",
  uses:[{n:"Describe the scene",v:{s:[["He","n"],["was wearing","v"],["a raincoat","n"]]},u:"Say where people were, and what they were doing or wearing.",e:"I [was standing] near the back door."},
   {n:"While or when?",v:{two:[["long action","**while** I was helping her",1],["short action","**when** the photos appeared",1]]},u:"While means during that time. Put it before the long action.",e:"**While** I [was helping] her, he [got off]."},
   {n:"Answer the police",v:{s:[["What","k"],["were","v"],["you","n"],["doing?","v"]],note:"✗ What you were doing?"},u:"In a question, was or were comes before the person.",e:"What [were] you [doing] at ten o’clock?"}],
  pt:"eu estava em pé = I was standing · ele estava de capa = he was wearing a raincoat · enquanto eu ajudava = while I was helping",
  bad:["While I helping her, he got off.",'While I '+y("was helping")+' her, he got off.'],
  tip:'In Portuguese, “enquanto eu ajudava” has one verb. In English, use two words: while I '+y("was helping")+'.',
  qs:[["The guard ___ a sandwich when the alarm went off.",["was eating","were eating","was eat"]],["Two women ___ in front of the shop at that time.",["were talking","was talking","are talking"]],["How did the police get the man's photo?",["He took it himself.","The woman took it.","You took it on the bus."]]],
  ptx:{rule:"Primeiro a cena, com was ou were + -ing. Depois a ação curta, no past simple.",n:["Descreva a cena","While ou when?","Responda à polícia"],u:["Diga onde as pessoas estavam e o que faziam ou vestiam.","While = enquanto. Coloque antes da ação longa.","Na pergunta, was ou were vem antes da pessoa."],note:[null,null,"✗ What you were doing?"],two:[null,["ação longa","ação curta"],null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = o que já estava acontecendo"),
   tip:'Em português, “enquanto eu ajudava” tem um verbo só. Em inglês são duas palavras: while I '+y("was helping")+'.'}};
 GXWHY[id]=[{x:["They robbed my phone","I was stolen"],pt:["[Roubaram] meu celular.","[Fui assaltado(a)]."],en:["They [stole] my phone.","I [was robbed]."],tip:"Steal a thing. Rob a person or a place."},
  {x:["What you were doing?","I was stand"],pt:["O que você [estava fazendo]?","Eu [estava em pé]."],en:["What [were] you [doing]?","I [was standing]."],tip:"Use was or were and the verb with -ing. In a question, was or were comes first."}];
 EXP[id]=["c|straight away|immediately, with no delay|na mesma hora|I called the bank straight away.","c|in a hurry|when you have very little time|com pressa|He got off the bus in a hurry."].concat(EXP[id]);
 CAN[id]="report a theft to the police, and describe what people were doing and wearing";
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo registrar um furto na polícia e descrever o que as pessoas estavam fazendo e vestindo.";
 XB.fix(id,{"I ___ home when I saw the smoke.|was walking":"am walking|was walk","I ___ to music when the man took my bag.|was listening":"was listen|am listening","I was sleeping when the alarm ___.|went off":"go off|goes off","Don't click that link. It's a ___!|scam":"scan|scram","A message that tricks you to get your money is a ___.|scam":"scan|scram","Keep your bag ___ to you on the bus.|close":"nearly|closed","I sat on the bus when someone was taking my bag.":null,"They ___ my bike last night.|stole":null,"Someone ___ my bike.|stole":null,"I was reading ___ the alarm went off.|when":"during|for"});
 XB.home(id,{steal:1,passive:1,pastc:2});
 XB.build(id,["My phone was stolen on the bus.","I'd like to report a crime.","They stole the wrong suitcase.","We were robbed in front of the hotel."]);
 XB.quiz(id,["steal","passive"]);
 XB.why(id,{"Someone ___ my wallet on the train.":"A wallet is a thing, so use steal. The past is stole.","Two men ___ a bank last night.":"A bank is a place, so use rob.","My phone ___ yesterday.":"We don't know who did it, and a phone is a thing: was stolen.","A message that tricks you to get your money is a ___.":"A scam is a trick to get your money or your passwords.","A person who sees a crime is a ___.":"A witness can tell the police what happened.","I want to ___ the theft to the police.":"You report a crime to the police.","Someone who breaks into a house to steal things is a ___.":"A burglar breaks into houses. A pickpocket steals from bags and pockets.","I ___ to music when the man took my bag.":"It was already happening when the man came, so use was + -ing.","___ a police station near here?":"To ask if a place exists, use Is there. Don't use have."});
})();

/* ---------- Bank account & address: 1 just, already, yet · 2 polite questions ---------- */
(function(){
 var id="bankreg",m=mod(id),I=INPUT2[id],A="Giving your news: just, already, yet",Q="Polite questions: Could you tell me…? Do you know if…?",y=XB.y,r=XB.r,leg=XB.leg;
 m.g="News: just, already, yet · Polite questions: Could you tell me…? Do you know if…?";m.sit.pic="🏦📄🍁";m.sit.t="Opening a bank account in Toronto";I.name="Adrian"; /* Daniel is the chef of b1-1 who left a bank */
 m.sit.turns[2]=["No problem. A letter from your employer is fine too.",["Great. My manager has just written one for me.","Great. My manager has just wrote one for me.","Great. My manager just have written one for me."],"Use has + just + participle: has just written."];
 m.sit.turns[3]=["Perfect. Have you downloaded our app yet?",["Yes, I've already downloaded it.","Yes, I've downloaded already it.","Yes, I've already download it."],"Put already between have and the participle: I've already downloaded it."];
 m.sit.turns[4][0]="Excellent! And there's no fee for the first year.";
 GRSET(id,"News with present perfect: just, already, yet",{t:A,use:"Use have or has + participle to give news that is important now. Just = a short time ago. Already = before now, often sooner than expected. Yet = until now, in negatives and questions.",pt:"Para novidades que importam agora, use have ou has + particípio. Acabei de = I've just… Já (em afirmativas) = I've already… Ainda não = I haven't… yet. Já (em perguntas) = Have you… yet?",
  form:[["just","I've just moved to Toronto."],["already","I've already found a room."],["not … yet","I haven't received any bills yet."],["yet in questions","Have you found a place to live yet?"]],ex:["I've just moved to Toronto.","I've already found a room near my office.","I haven't received any bills yet."],bad:["I've found already a room.","I've already found a room."]});
 GRSET(id,Q,{use:"To sound polite, begin with Could you tell me… or Do you know… Then use the order of a normal sentence: the person or thing first, and then the verb. For yes / no questions, add if.",pt:"Para soar educado, comece com Could you tell me… ou Do you know… Depois vem a ordem normal da frase: primeiro a pessoa ou a coisa, depois o verbo. Não use do, does nem did. Em perguntas de sim ou não, use if (= se).",
  form:[["Could you tell me + question word","Could you tell me how much the cheapest one costs?"],["Do you know + question word","Do you know what time the shop closes?"],["yes / no question: if","Do you know if I can call Brazil?"],["the order changes","Where is the bank? Could you tell me where the bank is?"]],ex:["Could you tell me how long the contract is?","Do you know if I can call Brazil?","Do you know what time the shop closes?"],bad:["Could you tell me where is the bank?","Could you tell me where the bank is?"]});
 GR[id].qc=[["We've ___ arrived. Our coats are still on!",["just","yet","ever"]],["Have you chosen a bank ___?",["yet","just","ever"]],["Do you know when ___?",["the film starts","does the film start","starts the film"]],["Could you tell me ___ this seat is free?",["if","that","is"]]];
 I.grN=1;
 I.conv=[
  ["them","Good morning! Take a seat. How can I help you today?","Bom dia! Sente-se. Como posso ajudar?"],
  ["me","Hi. **I've just moved** to Toronto, and I'd like to open an account.","Oi. Acabei de me mudar para Toronto e gostaria de abrir uma conta."],
  ["them","Welcome to Canada! **Have** you **found** a place to live **yet**?","Boas-vindas ao Canadá! Você já encontrou um lugar para morar?"],
  ["me","Yes, **I've already found** a room near my office. It's tiny, but it has a balcony.","Sim, já encontrei um quarto perto do trabalho. É minúsculo, mas tem varanda."],
  ["them","That was quick! I'll need your passport and proof of address, like a phone bill.","Que rápido! Vou precisar do seu passaporte e de um comprovante de endereço, como uma conta de telefone."],
  ["me","Here's my passport. But I **haven't received** any bills **yet**.","Aqui está o meu passaporte. Mas ainda não recebi nenhuma conta."],
  ["them","That's very common. A letter from your employer is fine too.","Isso é muito comum. Uma carta da sua empresa também serve."],
  ["me","Great! My manager **has just written** one for me. Let me look… Oh no, it's in my kitchen!","Ótimo! A minha gerente acabou de escrever uma para mim. Deixe eu ver… Ah, não, está na minha cozinha!"],
  ["them","No problem. We're open until five.","Não tem problema. Ficamos abertos até as cinco."],
  ["me","Thanks. And is there a monthly fee?","Obrigado(a). E tem taxa mensal?"],
  ["them","Not for newcomers. The first year is free.","Para quem acabou de chegar ao país, não. O primeiro ano é grátis."],
  ["me","That's great news! Oh, sorry, it's a message from my flatmate. He**'s just found** my letter!","Que ótima notícia! Ah, desculpe, é uma mensagem do rapaz que mora comigo. Ele acabou de achar a minha carta!"],
  ["them","Perfect! **Has** he **sent** you a photo of it **yet**?","Perfeito! Ele já mandou uma foto dela para você?"],
  ["me","Yes, he**'s already sent** me one. But you need the original, so I'm going home right now!","Já, ele já me mandou uma. Mas você precisa da original, então vou para casa agora mesmo!"]];
 I.brk=[0,4,8,11];I.ans=[-1,3,5,11];
 I.convQs=[
  ["What is the conversation mainly about?",["What you need to open an account.","How to find a room in Toronto.","Why your first bill is so high."],"gist","Adrian explains which documents the bank needs. ⟦Os documentos para abrir a conta.⟧"],
  ["What do we know about your new home?",["It's small and close to work.","It's big, but far from the office.","It's still empty and very cold."],"paraphrase","Tiny means very small, and it's near your office. ⟦Tiny = minúsculo.⟧"],
  ["Why don't you have a phone bill?",["You've been in the city for a short time.","You left all your papers at the office.","You pay for everything with your phone."],"inference","You've just moved, so no bills have arrived. ⟦Você acabou de se mudar.⟧"],
  ["Why is the message from your flatmate good news?",["The document you need isn't lost.","The bank has opened your account.","The first phone bill has arrived."],"inference","He's found the letter from your manager, and you need it for the bank. ⟦Ele achou a carta de que você precisa.⟧"]];
 I.text.body="I've been in Toronto for exactly one week, and **I've already learned** one thing: everything needs a document! On Monday I applied for my social insurance number. It was quick. I **haven't opened** a bank account **yet**, because the bank wants proof of address, and no bills have arrived. But there's good news! My manager **has just written** a letter for me, so I'm going to the bank tomorrow. My advice? Bring copies of everything, and don't be shy. Ask people what you need. They're really patient with newcomers here.";
 I.text.pt="Estou em Toronto há exatamente uma semana e já aprendi uma coisa: tudo precisa de documento! Na segunda-feira, pedi o meu número de seguro social. Foi rápido. Ainda não abri uma conta no banco, porque o banco quer um comprovante de endereço e nenhuma conta chegou. Mas tenho uma boa notícia! A minha gerente acabou de escrever uma carta para mim, então vou ao banco amanhã. O meu conselho? Leve cópias de tudo e não tenha vergonha. Pergunte às pessoas do que você precisa. Aqui elas são muito pacientes com quem acabou de chegar.";
 I.textQs[0][1]=["Moving abroad means a lot of documents, but people help you.","Toronto is a very expensive city for people from other countries.","Banks in Toronto don't open accounts for people from abroad."];
 I.textQs[2][1]=["Now they have a letter that works as proof of address.","They want to complain about a fee on their first bill.","They need to apply for a new work permit there."];
 I.textQs[4][3]="The writer says that people are really patient with newcomers. ⟦A pessoa gosta de quem mora lá.⟧";
 I.l2={who:"Phone company assistant",name:"Megan",
  sit:{t:"Getting a phone contract",en:"You've been in Toronto for two weeks. You go to a phone shop because you want a monthly plan. Your mother in Brazil loves long phone calls.",pt:"Você está em Toronto há duas semanas. Vai a uma loja de telefonia porque quer um plano mensal. A sua mãe, no Brasil, adora ligações longas.",pic:"📱🇧🇷⏳"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["The soup is still hot. I've ___ made it.",["just","yet","ever"],"recall","Just means a short time ago. It goes before the participle."],
   ["Have you spoken to the landlord ___?",["yet","just","ever"],"recall","In questions, yet goes at the end."],
   ["Don't pay the bill again. I've ___ paid it.",["already","yet","ever"],"recall","It happened before now, so use already."],
   ["The boxes ___ arrived yet.",["haven't","didn't","aren't"],"recall","With yet, use haven't or hasn't + participle."]],
  conv:[
   ["them","Hi there! Are you looking for a new phone?","Oi! Você está procurando um celular novo?"],
   ["me","No, just a monthly plan. **Could you tell me how much the cheapest one costs**?","Não, só um plano mensal. Você poderia me dizer quanto custa o mais barato?"],
   ["them","It's 35 dollars a month, with unlimited calls inside Canada and 20 gigs of data.","São 35 dólares por mês, com ligações ilimitadas dentro do Canadá e 20 giga de internet."],
   ["me","That sounds good. **Do you know if I can call Brazil** too?","Parece bom. Você sabe se também dá para ligar para o Brasil?"],
   ["them","You can, but it's two dollars a minute.","Dá, mas são dois dólares por minuto."],
   ["me","Two dollars! My mother never talks for less than an hour! **Do you know if there's a cheaper way**?","Dois dólares! A minha mãe nunca fala menos de uma hora! Você sabe se tem um jeito mais barato?"],
   ["them","Most people call home with an app. It only uses your data.","A maioria das pessoas liga para casa por um aplicativo. Ele só usa a sua internet."],
   ["me","Perfect. She's just learned how to use one. She loves the stickers!","Perfeito. Ela acabou de aprender a usar um. Ela adora as figurinhas!"],
   ["them","Great! So, would you like the 35-dollar plan?","Ótimo! Então, você quer o plano de 35 dólares?"],
   ["me","I think so. **Could you tell me how long the contract is**?","Acho que sim. Você poderia me dizer de quanto tempo é o contrato?"],
   ["them","One year. And you need a Canadian bank card to pay.","Um ano. E você precisa de um cartão de um banco canadense para pagar."],
   ["me","I've already got mine. Oh, sorry, my phone's ringing. It's my mother!","Já tenho o meu. Ah, desculpe, o meu celular está tocando. É a minha mãe!"],
   ["them","Go ahead, answer it! I can wait.","Pode atender! Eu espero."],
   ["me","Are you sure? **Do you know what time the shop closes**?","Tem certeza? Você sabe a que horas a loja fecha?"]],
  brk:[0,3,8,11],ans:[-1,2,6,12],
  convQs:[
   ["What are you trying to do in the shop?",["Choose a mobile plan.","Buy your mother a phone.","Complain about a bill."],"gist","You don't need a new phone, only a monthly plan."],
   ["Which call is included in the 35 dollars?",["A call to a friend in Montreal.","A call to your mother in Brazil.","A call to a hotel in London."],"inference","The plan has unlimited calls, but only inside Canada."],
   ["Why is the price of calls to Brazil a problem?",["Your mother likes long conversations.","Your mother doesn't use apps.","Your mother calls only at night."],"inference","She never talks for less than an hour, and each minute costs two dollars."],
   ["Why do you ask about closing time?",["You expect a very long call.","You want to come back tomorrow.","You have to go to the bank first."],"inference","Your mother is calling, and Megan says that she can wait."]],
  nuT:Q,nuLabel:"Same grammar, new use",nuEyebrow:["Same grammar, new use","Mesma gramática, novo uso"],nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: choosing a plan",use:"Use these sentences when you choose a plan or a service.",pt:"Use estas frases quando você escolhe um plano ou um serviço.",
   form:[["You like the offer","That sounds good."],["You're almost sure","I think so."],["You can wait","Go ahead, I'm not in a hurry."]],ex:[],bad:[["I think yes.","I think so."]]}],
  prodStep:"Your turn: Ask polite questions",prodTitle:["Write to a school, a gym or a shop","Escreva para uma escola, academia ou loja"],
  prodIntro:["Choose a real place near you, such as a language school, a gym or a phone shop. Ask for the information that you need.","Escolha um lugar real perto de você, como uma escola de idiomas, uma academia ou uma loja de celulares. Peça as informações de que você precisa."],
  prodDone:["Real task: you asked for information politely","Tarefa real: você pediu informações com educação"],prodUnit:["questions","perguntas"],
  prod:[["A question about the price or the time, with Could you tell me…","Uma pergunta sobre o preço ou o horário, com Could you tell me…","Could you tell me how much the course costs?"],
   ["A yes / no question, with Do you know if…","Uma pergunta de sim ou não, com Do you know if…","Do you know if there's a discount for students?"],
   ["Another polite question about the place","Outra pergunta educada sobre o lugar","Could you tell me where I can park my car?"]],
  need:[["\\b(tell me|tell us|let me know|do you know|do you have any idea|explain|wondering|i'd like to know|i would like to know)\\b.*\\b(how|what|when|where|which|who|whose|why|if|whether)\\b","After Could you tell me, use a question word: Could you tell me how much the course costs?","Depois de Could you tell me, use uma palavra interrogativa: Could you tell me how much the course costs?"],
   ["\\b(tell me|tell us|let me know|know|remember|any idea|wondering|wonder|check|sure)\\b.*\\b(if|whether)\\b","Use if for a yes / no question: Do you know if there's a discount?","Use if na pergunta de sim ou não: Do you know if there's a discount?"],
   ["\\b(tell me|tell us|let me know|know|remember|any idea|explain|show me|wondering|wonder)\\b.*\\b(how|what|when|where|which|who|whose|why|if|whether)\\b","Begin with Could you tell me or Do you know: Could you tell me where I can park?","Comece com Could you tell me ou Do you know: Could you tell me where I can park?"]],
  checks:[["\\b(tell me|tell us|let me know|do you know|to know)\\s+(what time|how much|how many \\w+|how long|how often|how far|what|where|when|how|why|which \\w+)\\s+(is|are|was|were|does|do|did|can|will|should)\\s+(the|a|an|my|your|it|he|she|they|this|that|these|i|we|you|there)\\b","Use the order of a normal sentence: Could you tell me where the bank is?","Use a ordem normal da frase: Could you tell me where the bank is?"],
   ["\\b(if|whether)\\s+(is|are|do|does|did|can|will|has|have)\\s+","After if, the person or thing comes first: if there's a fee, if the gym is open.","Depois de if, vem primeiro a pessoa ou a coisa: if there's a fee, if the gym is open."],
   ["\\b(say|explain)\\s+me\\b","Use tell me: Could you tell me…?","Use tell me: Could you tell me…?"],
   ["\\bhow much (costs|cost)\\b","The thing comes first: how much the course costs.","Primeiro vem a coisa: how much the course costs."]],
  prac:[
   ["Could you tell me where ___? I need a new photo for my ID.",["the photo shop is","is the photo shop","does the photo shop"],"grammar","After Could you tell me where, the thing comes first, and then the verb."],
   ["Do you know ___ this ticket works on the tram?",["if","what","does"],"grammar","The answer is yes or no, so use if."],
   ["Could you tell me when ___?",["the post office opens","does the post office open","opens the post office"],"grammar","There's no does in the second part, so the verb takes the -s."],
   ["Excuse me, do you know how much ___ to send this box?",["it costs","does it cost","costs"],"grammar","Use the normal order, with it before the verb."],
   ["Do you know why ___?",["the lift isn't working","isn't the lift working","doesn't work the lift"],"grammar","The lift comes first, and then the verb."],
   ["___ the room is tiny, I love the balcony.",["Although","Despite","But"],"grammar","Although comes before a subject and a verb. Despite comes before a noun or -ing."],
   ["I'm calling ___ my new address.",["to confirm","for confirm","for to confirm"],"grammar","To say why you're calling, use to + verb."]],
  cans:[["I can ask about prices politely: Could you tell me how much it costs?","Eu sei perguntar preços com educação: Could you tell me how much it costs?"],["I can ask yes / no questions politely: Do you know if I can call Brazil?","Eu sei fazer perguntas de sim ou não com educação: Do you know if I can call Brazil?"],["I can choose a phone plan and ask about the contract.","Eu sei escolher um plano de celular e perguntar sobre o contrato."]]};
 I.l2.nuEx[Q]=["Could you tell me how much the cheapest one costs?","Do you know if I can call Brazil too?","Do you know what time the shop closes?"];
 XB.par(id,[
  [[["**just**: a short time ago.",["**I've just moved** to Toronto."]],["**already**: before now.",["**I've already found** a room."]],["**yet**: until now, in negatives and questions.",["I **haven't received** any bills **yet**.","**Have** you **found** a place **yet**?"]]],
   {tips:["Put just and already before the participle.","Put yet at the end.","Never put already between the verb and the thing: I've already found a room."],tl:[["Acabei de me mudar.","I've just moved."],["Já encontrei um quarto.","I've already found a room."],["Ainda não recebi nenhuma conta.","I haven't received any bills yet."],["Você já encontrou um lugar?","Have you found a place yet?"]],note:"In Portuguese, “já” works in statements and in questions. In English, use already in statements, and usually yet in questions."},
   "JUST now. ALREADY done. Not YET? Keep waiting!","just,already,yet,have,has,haven't,hasn't",["Acabei de|I've just","Já|already","Ainda não|yet","já|yet"]],
  [[["**Could you tell me** + question word + normal order.",["Could you tell me how much **it costs**?"]],["**Do you know if** + normal order: yes / no questions.",["Do you know if **I can call** Brazil?"]],["No do, does or did in the second part.",["Do you know what time **the shop closes**?"]]],
   {tips:["After the question word, put the person or thing first: where the bank is.","For a yes / no question, use if.","Take out does, and the verb gets its -s back: what time it closes."],tl:[["Você poderia me dizer quanto custa?","Could you tell me how much it costs?"],["Você sabe se tem taxa?","Do you know if there's a fee?"],["Você sabe a que horas a loja fecha?","Do you know what time the shop closes?"],["Você poderia me dizer onde fica o banco?","Could you tell me where the bank is?"]],note:"In Portuguese we can say “onde fica o banco”, with the verb first. In English the bank comes first: where the bank is."},
   "The polite part is the question. The rest goes back to NORMAL order.","Could you tell me,Do you know,if,how much,what time",["poderia me dizer|Could you tell me","Você sabe se|Do you know if","a loja fecha|the shop closes","onde fica o banco|where the bank is"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You'+y("'ve just moved")+' to Toronto, and you'+y("'ve already found")+' a room. You '+r("want")+' a bank account, but you '+y("haven't received")+' any bills '+y("yet")+'. Your manager '+r("wrote")+' a letter this morning. Your flatmate '+y("has just found")+' it at home!',
  tl:{aria:"Timeline: you found a room some time ago, your manager wrote the letter this morning, and your flatmate has just found it",real:[{x:310,t:"8:30",lab:"wrote",rest:"",sub:"this morning"}],spans:[],ghost:[],boxes:[{x1:8,x2:260,to:130,l:["I<tspan class=\"gsy\">'ve already</tspan>","<tspan class=\"gsy\">found</tspan> a room."]},{x1:395,x2:632,to:545,l:["He<tspan class=\"gsy\">'s just</tspan>","<tspan class=\"gsy\">found</tspan> my letter!"]}],arrow:null,now:575},
  vrows:[{t:"before",k:"real",tx:"I"+y("'ve already found")+" a room."},{t:"8:30",k:"real",tx:"My manager "+r("wrote")+" a letter."},{t:"11:59",k:"real",tx:"My flatmate "+y("has just found")+" it!"}],
  leg:leg("Pink = the other verbs in the story","Yellow = your news: just, already, yet"),
  rule:"For news that is important now, use have or has + participle with just, already or yet.",
  uses:[{n:"Just",v:{s:[["I’ve","v"],["just","k"],["moved","v"]]},u:"It happened a short time ago.",e:"I[’ve] **just** [moved] to Toronto."},
   {n:"Already",v:{s:[["I’ve","v"],["already","k"],["found","v"]],note:"✗ I’ve found already a room"},u:"It’s done, often sooner than people expect.",e:"I[’ve] **already** [found] a room."},
   {n:"Yet",v:{two:[["−","I haven’t received it **yet**.",1],["?","Have you found a place **yet**?",1]]},u:"You’re waiting for it. Put yet at the end.",e:"I [haven’t received] any bills **yet**."}],
  pt:"acabei de me mudar = I've just moved · já encontrei = I've already found · ainda não recebi = I haven't received it yet",
  bad:["I've found already a room.",'I'+y("'ve already found")+' a room.'],
  tip:'In Portuguese, “já” works in statements and in questions. In English, use '+y("already")+' in statements and usually '+y("yet")+' in questions: Have you eaten '+y("yet")+'?',
  qs:[["Please wait. The doctor hasn't arrived ___.",["yet","already","just"]],["I don't need a map. I've ___ found the house.",["already","yet","ever"]],["What don't you have?",["A phone bill.","A place to live.","A letter from work."]]],
  ptx:{rule:"Para novidades que importam agora, use have ou has + particípio com just, already ou yet.",n:["Just = acabar de","Already = já","Yet = ainda não, ou já em perguntas"],u:["Aconteceu há pouco tempo.","Está feito, muitas vezes antes do que se espera.","Você está esperando. Coloque yet no fim."],note:[null,"✗ I’ve found already a room",null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = as novidades: just, already, yet"),
   tip:'Em português, “já” serve para afirmações e para perguntas. Em inglês, use '+y("already")+' em afirmações e normalmente '+y("yet")+' em perguntas: Have you eaten '+y("yet")+'?'}};
 GSL[id][Q]={
  story:'In the phone shop, you '+r("ask")+': “Could you tell me how much '+y("the plan costs")+'?” It '+r("is")+' cheap, but calls to Brazil '+r("aren't")+'. “Do you know if '+y("there's")+' a cheaper way?” Then your mother '+r("calls")+'. “Do you know what time '+y("the shop closes")+'?”',
  leg:leg("Pink = the other verbs in the story","Yellow = normal order: the thing first, and then the verb"),
  rule:"After Could you tell me or Do you know, use the order of a normal sentence.",
  uses:[{n:"The verb moves",v:{two:[["direct","Where **is** the bank?",0],["polite","…where the bank **is**?",1]]},u:"Put the person or thing first, and then the verb.",e:"Could you tell me how long the contract [is]?"},
   {n:"Do and does disappear",v:{two:[["direct","What time **does** it close?",0],["polite","…what time it **closes**?",1]]},u:"Without does, the verb takes the -s again.",e:"Do you know what time the shop [closes]?"},
   {n:"Yes / no questions",v:{s:[["Do you know","n"],["if","k"],["I can call","v"]],note:"✗ Do you know can I call"},u:"No question word? Use if.",e:"Do you know **if** I [can call] Brazil?"}],
  pt:"quanto custa o plano = how much the plan costs · se tem taxa = if there's a fee · onde fica o banco = where the bank is",
  bad:["Could you tell me how much costs the plan?",'Could you tell me how much '+y("the plan costs")+'?'],
  tip:'In Portuguese we say “quanto custa o plano”, with the verb first. In English the plan comes first: how much '+y("the plan costs")+'.',
  qs:[["Do you know where ___?",["the toilets are","are the toilets","the toilets do"]],["Could you tell me ___ the museum is free?",["if","that","is"]],["What is expensive in the story?",["Calls to Brazil.","The monthly plan.","The app."]]],
  ptx:{rule:"Depois de Could you tell me ou Do you know, use a ordem normal da frase.",n:["O verbo muda de lugar","Do e does somem","Perguntas de sim ou não"],u:["Primeiro a pessoa ou a coisa, depois o verbo.","Sem does, o verbo volta a ter -s.","Não há palavra interrogativa? Use if."],note:[null,null,"✗ Do you know can I call"],two:[["direta","educada"],["direta","educada"],null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = ordem normal: primeiro a coisa, depois o verbo"),
   tip:'Em português dizemos “quanto custa o plano”, com o verbo antes. Em inglês o plano vem primeiro: how much '+y("the plan costs")+'.'}};
 GXWHY[id]=[{x:["I've found already a room","I finished to move"],pt:["[Já encontrei] um quarto.","[Acabei de] me mudar."],en:["I['ve already found] a room.","I['ve just moved]."],tip:"Put just and already before the participle. Put yet at the end."},
  {x:["Could you tell me where is the bank?"],pt:["Você poderia me dizer onde [fica o banco]?","Você sabe [se tem] taxa?"],en:["Could you tell me where [the bank is]?","Do you know [if there's] a fee?"],tip:"In the second part, use the order of a normal sentence."}];
 EXP[id]=["c|That was quick!|you say this when something took little time|Que rápido!|You've already found a room? That was quick!","c|Go ahead.|you can start, I don't mind|Pode ir em frente.|Can I answer this call? — Go ahead."].concat(EXP[id].map(function(x){return x.replace("is a good proof of address","is good proof of address")}));
 CAN[id]="open a bank account, give news about your move and ask polite questions about a contract";
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo abrir uma conta no banco, contar as novidades da mudança e fazer perguntas educadas sobre um contrato.";
 /* proof has no a · a bank tax is possible English */
 XB.lists(id).forEach(function(a){a.forEach(function(x,i){if(typeof x==="string")a[i]=x.replace("I need a ___ of address.|proof","I need ___ of address.|proof").replace("shows where you live is a…|proof","shows where you live is…|proof")})});
 m.quiz.forEach(function(x){if(x[0]==="A paper that shows where you live is a ___.")x[0]="The bank needs to know where you live. Bring ___."});
 m.speed=m.speed.map(function(x){return x[0]==="The bank charges a tax every month."?["I've found already a flat.",0,"I've already found a flat."]:x});
 XB.fix(id,{"The bank charges a tax every month.":null,"Which sentence is correct?|I've already opened an account.":"I've opened already an account.|I've already open an account."});
 XB.home(id,{jay:1,indq:2});
 XB.build(id,["I've just moved to Toronto.","I haven't got a bill yet.","Have you met your neighbours yet?","We've just signed the contract."]);
 XB.quiz(id,["jay"]);
 XB.why(id,{"I ___ moved here, so I don't have a bill yet.":"Use have + just + participle for something that happened a short time ago.","I haven't received my bank card ___.":"In negative sentences, yet goes at the end.","I've ___ opened an account, so now I can pay my rent.":"It's done, so use already before the participle.","Could you tell me where ___?":"After Could you tell me where, the bank comes first, and then the verb.","Do you know if ___ a fee?":"After if, use the order of a normal sentence: there's a fee.","The bank needs to know where you live. Bring ___.":"Banks often ask for proof of address, such as a bill or a letter.","The bank charges a monthly ___.":"You pay a fee to a bank for a service. You pay a tax to the government.","I need to ___ for a tax number.":"You apply for a document, a job or a course.","Could you tell me ___ I need to bring?":"In a polite question, there's no do in the second part."});
})();

/* ---------- Tech life: 1 tech problems · 2 tech phrasal verbs ---------- */
(function(){
 var id="tech",m=mod(id),I=INPUT2[id],A="Talking about tech problems",Q="Tech phrasal verbs: set it up, log in to",y=XB.y,r=XB.r,leg=XB.leg;
 m.g="Tech problems: It won't turn on · It keeps freezing · Phrasal verbs: set it up, log in to";m.sit.pic="📱🔧🦖";
 m.sit.pt=m.sit.pt.replace("O atendente","A atendente");m.sit.turns[0][2]="Use won't + verb when a machine refuses to work. The screen is cracked.";m.sit.turns[1][2]="Running was already happening, and the fall was the short action: I dropped it while I was running.";m.sit.turns[2][2]="You charge a phone. When there's no power left, the battery is dead.";m.sit.turns[3][2]="Files that have a copy online are saved in the cloud.";
 m.sit.turns[0][1]=["It won't turn on, and the screen is cracked.","It won't to turn on, and the screen is crack.","Not turn on, and the screen broked."];
 m.sit.turns[4]=["Good. We can fix it by Friday. We'll need your code to test it.",["No problem. I'll write it down for you.","No problem. I'll write down it for you.","No problem. I will to write it down for you."],"To offer something now, use I'll + verb. It goes in the middle: write it down."];
 GRSET(id,A,{use:"Say what is wrong with a machine. It won't + verb means that it refuses to work. It keeps + -ing means that the problem happens again and again. If you aren't sure, say There's something wrong with it.",pt:"It won't + verbo = ele não faz de jeito nenhum (It won't turn on = não liga). It keeps + verbo com -ing = fica fazendo (It keeps freezing = fica travando). Sem bateria = The battery is dead. Carregar a bateria = charge, mas a página load (carrega).",
  form:[["won't + verb","It won't turn on."],["keep + -ing","It keeps freezing."],["stop + -ing","It stopped working yesterday."],["the state","The screen is cracked. The battery is dead."],["you aren't sure","There's something wrong with the sound."]],ex:["It won't turn on, and the screen is cracked.","It kept freezing last week.","There's something wrong with this one."],bad:["My phone is without battery.","My phone battery is dead."]});
 GRSET(id,"Tech phrasal verbs and safe habits",{t:Q,use:"Many tech actions are phrasal verbs: turn on, set up, back up, log in to. With most of them, it or them goes in the middle: turn it on, back them up. With log in to and look after, it comes at the end.",pt:"Muitas ações de tecnologia são phrasal verbs: turn on (ligar), set up (configurar), back up (fazer uma cópia), log in to (entrar na conta). Com a maioria, it e them ficam no meio: turn it on, back them up. Com log in to e look after, eles ficam no fim: look after it.",
  form:[["it in the middle","Turn it on. Set it up. Write it down."],["them in the middle","I never backed them up!"],["it at the end","Look after it."],["accounts","Log in to your account. Log out of it later."]],ex:["Can I turn it on?","You need to set it up again.","Log in to your account."],bad:["Can I turn on it?","Can I turn it on?"]});
 GR[id].qc=[["The vacuum cleaner ___ start. I've tried three sockets.",["won't","isn't","hasn't"]],["My screen keeps ___ green.",["going","go","to go"]],["This is my new tablet. I set ___ yesterday.",["it up","up it","it on"]],["I can't log in ___ the school website.",["to","at","on"]]];
 I.grN=1;
 I.conv=[
  ["them","Hi there. What's the problem with your phone?","Oi. Qual é o problema com o seu celular?"],
  ["me","Where do I start? It **won't turn on**, and the screen **is cracked**.","Por onde eu começo? Ele não liga, e a tela está trincada."],
  ["them","Oh dear. When did it **stop working**?","Puxa. Quando ele parou de funcionar?"],
  ["me","Yesterday. I was running for the bus when I dropped it.","Ontem. Eu estava correndo para pegar o ônibus quando deixei cair."],
  ["them","That happens a lot! Let me plug it in. Hmm, the battery **isn't charging**.","Isso acontece muito! Deixe eu ligar na tomada. Hmm, a bateria não está carregando."],
  ["me","Last week it **kept freezing** too. My friends call it “the dinosaur”.","Na semana passada ele também ficava travando. Os meus amigos o chamam de “dinossauro”."],
  ["them","Really? How long have you had it?","Sério? Há quanto tempo você tem esse celular?"],
  ["me","Nine years. I know, I know! But can you fix it?","Nove anos. Eu sei, eu sei! Mas você consegue consertar?"],
  ["them","I think so. It needs a new screen and a new battery.","Acho que sim. Ele precisa de uma tela nova e de uma bateria nova."],
  ["me","That's a relief! How long will it take to fix?","Que alívio! Quanto tempo leva para consertar?"],
  ["them","About three days. You can borrow this phone until then.","Uns três dias. Você pode usar este celular emprestado até lá."],
  ["me","Thanks! Hmm, **there's something wrong with** this one. The sound **isn't working**.","Obrigado(a)! Hmm, tem alguma coisa errada com este aqui. O som não está funcionando."],
  ["them","Um… you're holding it upside down.","É que… você está segurando de cabeça para baixo."],
  ["me","Oh! Please don't tell my friends!","Ah! Por favor, não conte para os meus amigos!"]];
 I.brk=[0,4,8,11];I.ans=[-1,3,7,12];
 I.convQs=[
  ["What is the conversation mainly about?",["Getting an old phone repaired.","Choosing a new phone in a shop.","Selling a phone that doesn't work."],"gist","Aoife looks at your broken phone, and she can fix it."],
  ["How was the phone damaged?",["It fell while you were hurrying.","It got wet while you were running.","It was left on the seat of a bus."],"paraphrase","You were running for the bus when you dropped it."],
  ["Why do your friends call your phone “the dinosaur”?",["It's very old for a phone.","It's too heavy to carry.","It makes a terrible noise."],"inference","You've had it for nine years."],
  ["What was wrong with the second phone?",["Nothing at all.","The sound was broken.","The battery was dead."],"inference","You were holding it upside down, so you couldn't hear it well."]];
 I.text.body="Most people set up a new phone in ten minutes and never think about safety again. That's a mistake. Here are five easy habits. One: use a strong password. A long sentence like “mybluebikeisfast” is much safer than your birthday. Two: update your apps. Old versions often **keep crashing**. Updates also fix problems that hackers use. Three: back up your photos every week. If your phone is stolen, or if it **won't turn on** one day, you won't lose your memories. Four: don't click on strange links. If a message says that **there's something wrong with** your account, call your bank first. Five: log out of your accounts when you use a shared computer. It's not difficult to protect yourself. It just takes a few minutes a month.";
 I.text.pt="A maioria das pessoas configura um celular novo em dez minutos e nunca mais pensa em segurança. Isso é um erro. Aqui vão cinco hábitos fáceis. Um: use uma senha forte. Uma frase longa como “mybluebikeisfast” é muito mais segura do que o seu aniversário. Dois: atualize os seus aplicativos. As versões antigas muitas vezes ficam travando. As atualizações também corrigem falhas que os hackers usam. Três: faça uma cópia das suas fotos toda semana. Se o celular for roubado, ou se um dia ele não ligar, você não perde as suas lembranças. Quatro: não clique em links estranhos. Se uma mensagem disser que há algo errado com a sua conta, ligue primeiro para o banco. Cinco: saia das suas contas quando usar um computador compartilhado. Não é difícil se proteger. Leva só alguns minutos por mês.";
 I.textQs[1][3]="The text says that updates also fix problems that hackers use.";
 I.textQs[2][0]="Why should you call the bank if a message talks about a problem?";I.textQs[2][1]=["The message may be a trick.","The bank will reset your phone.","The bank never sends messages."];I.textQs[2][3]="Strange links can come in messages that look real.";
 I.textQs[4][3]="The writer says that it's not difficult to protect yourself.";
 I.l2={who:"Shop assistant",name:"Aoife",
  sit:{t:"Picking up your phone",en:"Three days later, you go back to the repair shop in Dublin. Your old phone has a new screen, but there's nothing on it!",pt:"Três dias depois, você volta à assistência técnica em Dublin. O seu celular velho está com a tela nova, mas não tem nada nele!",pic:"📱☁️🔑"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["My printer ___ print anything today.",["won't","isn't","hasn't"],"recall","Won't + verb means that the machine refuses to work."],
   ["This page keeps ___, so I can't read the news.",["closing","close","to close"],"recall","After keep, use the verb with -ing."],
   ["There's something wrong ___ my keyboard.",["with","of","in"],"recall","Say wrong with: something wrong with my keyboard."],
   ["My tablet is dead. I need to ___ it.",["charge","load","fill"],"recall","You charge a battery. A page loads."]],
  conv:[
   ["them","Hi again! The dinosaur is ready, with a brand-new screen.","Oi de novo! O dinossauro está pronto, com uma tela novinha."],
   ["me","Wow, it looks perfect! Can I **turn it on**?","Uau, ficou perfeito! Posso ligar?"],
   ["them","Of course. But it's empty now, so you need to **set it up** again.","Claro. Mas agora ele está vazio, então você precisa configurar de novo."],
   ["me","Empty? What about my photos? I never **backed them up**!","Vazio? E as minhas fotos? Eu nunca fiz uma cópia delas!"],
   ["them","Don't panic. Your phone does that for you. Just **log in to** your account.","Calma. O seu celular faz isso por você. É só entrar na sua conta."],
   ["me","Thank goodness! Now, my password. I **wrote it down** on a piece of paper…","Ainda bem! Agora, a minha senha. Eu anotei num pedaço de papel…"],
   ["them","Good. And where's the paper?","Ótimo. E cadê o papel?"],
   ["me","Oh no. I think I **threw it away** by mistake!","Ah, não. Acho que joguei fora por engano!"],
   ["them","No problem. Click on “Forgot my password”, and they'll send you a code.","Sem problema. Clique em “Esqueci a minha senha”, e eles mandam um código para você."],
   ["me","It's here! And look, my photos are coming back!","Chegou! E olha, as minhas fotos estão voltando!"],
   ["them","Great! Now choose a strong password, and not your birthday this time.","Ótimo! Agora escolha uma senha forte, e desta vez não use o seu aniversário."],
   ["me","How did you know? You guessed it, didn't you?","Como você sabia? Você adivinhou, não foi?"],
   ["them","Everybody does it! Here's a case for your phone. Please **look after it**!","Todo mundo faz isso! Aqui está uma capinha para o seu celular. Por favor, cuide bem dele!"],
   ["me","I will. No more running for buses!","Pode deixar. Nada de correr atrás de ônibus!"]],
  brk:[0,3,8,10],ans:[-1,2,7,12],
  convQs:[
   ["What is the conversation mainly about?",["Getting a repaired phone ready to use.","Choosing a phone with a better screen.","Finding the photos of another customer."],"gist","The screen is new, and now you need your account and your photos."],
   ["What does Aoife mean by “it's empty now”?",["Nothing is saved on the phone.","The battery has no power.","The case has no phone in it."],"vocab","You need to set it up again, because your photos and apps aren't on it."],
   ["Why can't you log in straight away?",["Your password is in the bin.","The shop has no internet.","Aoife has changed your password."],"inference","You wrote the password on a piece of paper, and then you threw it away."],
   ["Why does Aoife talk about your birthday?",["A lot of people use theirs as a password.","She saw the date on the piece of paper.","The case is a birthday present for you."],"inference","She didn't know your password. Everybody does the same thing!"]],
  nuT:Q,nuLabel:"Same grammar, new use",nuEyebrow:["Same grammar, new use","Mesma gramática, novo uso"],nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: good news and bad news",use:"Use these sentences when something goes wrong, and then it's fine.",pt:"Use estas frases quando algo dá errado e depois se resolve.",
   form:[["You calm someone","Don't panic. Your photos are safe."],["You feel better","Thank goodness!"],["You promise","I will."]],ex:[],bad:[["Please be careful! — I do.","Please be careful! — I will."]]}],
  prodStep:"Your turn: Help a friend with a new phone",prodTitle:["Help a friend with a new phone","Ajude um amigo com um celular novo"],
  prodIntro:["A friend has a new phone and doesn't know what to do first. Write three short messages.","Um amigo está com um celular novo e não sabe o que fazer primeiro. Escreva três mensagens curtas."],
  prodDone:["Real task: you helped a friend with a new phone","Tarefa real: você ajudou um amigo com um celular novo"],prodUnit:["messages","mensagens"],
  prod:[["What to do first with the phone, with it in the middle","O que fazer primeiro com o celular, com it no meio","Turn it on and choose your language."],
   ["How to get into an account","Como entrar numa conta","Log in to your email account."],
   ["How to keep photos or a password safe, with a phrasal verb","Como proteger as fotos ou a senha, com um phrasal verb","Back up your photos every week."]],
  need:[["\\b(turn\\w*|switch\\w*|set\\w*|back\\w*|plug\\w*|pick\\w*|writ\\w*|throw|shut\\w*|charg\\w*|tak\\w*|put\\w*|try|start\\w*|open\\w*|clean\\w*)\\s+(it|them)\\s+(on|off|up|in|down|away|back|out)\\b","Put it in the middle of a phrasal verb: Turn it on.","Coloque it no meio do phrasal verb: Turn it on."],
   ["\\b(log|logging|sign|signing)\\s+(\\w+\\s+)?(in|on|into|up)\\b|\\bset\\w*\\s+([\\w']+\\s+){0,4}up\\b","Use log in to, sign up or set up: Log in to your email account.","Use log in to, sign up ou set up: Log in to your email account."],
   ["\\b(back|backing|turn|turning|switch|write|writing|log|logging|sign|set|setting|look|looking|throw|lock|shut|give|keep|hand)\\s+([\\w'-]+\\s+){0,4}(up|down|on|off|out|away|after|to)\\b","Use a phrasal verb, such as back up, write down or turn on: Back up your photos every week.","Use um phrasal verb, como back up, write down ou turn on: Back up your photos every week."]],
  checks:[["\\b(turn|switch|set|back|shut|pick|write|throw|plug)\\s+(on|off|up|out|in|down|away)\\s+(it|them)\\b","Put it or them in the middle: turn it on, back them up.","Coloque it ou them no meio: turn it on, back them up."],
   ["\\b(enter|entering)\\s+(in|on)\\s+(my|the|your|his|her)\\b","Use log in to: Log in to your account.","Use log in to: Log in to your account."],
   ["\\bload\\s+(my|the|your|his|her|it)\\s*(phone|battery|laptop|tablet)?\\s*(first|before|for|with|$)","Use charge for a battery: Charge your phone.","Use charge para a bateria: Charge your phone."],
   ["(^|[.!?]\\s*)is (important|easy|good|safe|safer|better|necessary|essential)\\s+(to|for)\\b","Start with It: It's important to back up your photos.","Comece com It: It's important to back up your photos."]],
  prac:[
   ["Your alarm is ringing. Please turn ___!",["it off","off it","it of"],"grammar","It goes in the middle: turn it off."],
   ["I don't use these apps. How can I get rid ___ them?",["of","off","from"],"grammar","Get rid of has three parts. Them comes at the end."],
   ["She left the library computer and forgot to log ___.",["out","away","down"],"grammar","Log out means leave your account."],
   ["Grandpa's radio still works because he looks ___ it.",["after","for","up"],"grammar","Look after means take care of. It comes at the end."],
   ["The files are safe. I backed ___ this morning.",["them up","up them","it up"],"grammar","Files is plural, so use them, in the middle."],
   ["You've saved the file, ___?",["haven't you","didn't you","aren't you"],"grammar","The sentence has have, so the tag has haven't."],
   ["Sorry! I deleted your message ___ mistake.",["by","for","with"],"grammar","By mistake is a fixed phrase."]],
  cans:[["I can help someone with a phone: Turn it on. Set it up.","Eu sei ajudar alguém com um celular: Turn it on. Set it up."],["I can talk about accounts and passwords: Log in to your account. I wrote it down.","Eu sei falar de contas e senhas: Log in to your account. I wrote it down."],["I can ask someone to be careful with my things: Please look after it!","Eu sei pedir cuidado com as minhas coisas: Please look after it!"]]};
 I.l2.nuEx[Q]=["Can I turn it on?","I never backed them up!","Just log in to your account."];
 XB.par(id,[
  [[["**won't** + verb: it refuses to work.",["It **won't turn on**."]],["**keep** + -ing: again and again.",["It **kept freezing** last week."]],["**something wrong with**: you aren't sure.",["There's **something wrong with** this one."]]],
   {tips:["Never put to after won't: It won't open.","After keep and stop, use -ing: It keeps crashing. It stopped working.","You charge a phone, but a page loads."],tl:[["Não liga.","It won't turn on."],["Fica travando.","It keeps freezing."],["Acabou a bateria.","The battery is dead."],["A tela está trincada.","The screen is cracked."]],note:"Portuguese says “estou sem bateria”. English says My battery is dead, or I'm out of battery."},
   "It WON'T work. It KEEPS crashing. The battery is DEAD. Poor dinosaur!","won't,keeps,stopped working,dead,cracked,charge,wrong with",["Não liga|won't turn on","Fica travando|keeps freezing","Acabou a bateria|is dead","trincada|cracked"]],
  [[["**it / them** in the middle.",["**Turn it on**.","I never **backed them up**."]],["**log in to** + account.",["**Log in to** your account."]],["**look after** + it: never in the middle.",["Please **look after it**!"]]],
   {tips:["Turn on, set up, back up, write down and throw away: put it or them in the middle.","Look after, look for and get rid of: put it or them at the end.","You log in to an account, and you log out of it."],tl:[["Posso ligar?","Can I turn it on?"],["Eu anotei.","I wrote it down."],["Entre na sua conta.","Log in to your account."],["Cuide bem dele.","Look after it."]],note:"In Portuguese we can say just “Posso ligar?”. In English you need the object: Can I turn it on?"},
   "Turn IT on. Set IT up. The little word IT loves the middle!","turn on,set up,back up,log in to,write down,throw away,look after",["ligar|turn it on","anotei|wrote it down","Entre na|Log in to","Cuide bem dele|Look after it"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("dropped")+' your phone, and now it '+y("won't turn on")+'. The screen '+y("is cracked")+', and the battery '+y("isn't charging")+'. Aoife '+r("lends")+' you another one. “'+y("There's something wrong with")+' it!” No, there '+r("isn't")+'. You\'re just holding it upside down.',
  leg:leg("Pink = the other verbs in the story","Yellow = how you describe the problem"),
  rule:"Say what it won't do, what it keeps doing, or what is wrong with it.",
  uses:[{n:"It refuses to work",v:{s:[["It","n"],["won’t","k"],["turn on","v"]],note:"✗ It won’t to turn on"},u:"Use won’t + verb. The machine says no!",e:"My phone [won’t turn on]."},
   {n:"Again and again",v:{s:[["It","n"],["keeps","k"],["freezing","v"]],note:"✗ It keeps to freeze"},u:"Use keep and a verb with -ing.",e:"Last week it [kept freezing]."},
   {n:"What’s wrong with it?",v:{two:[["you know","The screen **is cracked**.",1],["you aren’t sure","There’s **something wrong with** it.",1]]},u:"Describe the part, or say that something is wrong.",e:"There[’s] something **wrong with** the sound."}],
  pt:"não liga = it won't turn on · fica travando = it keeps freezing · está sem bateria = the battery is dead",
  bad:["The battery isn't loading.",'The battery isn\'t '+y("charging")+'.'],
  tip:'In Portuguese, “carregar” works for a battery and for a page. In English, you '+y("charge")+' a battery, but a page '+y("loads")+'.',
  qs:[["The oven door ___ close, so I can't bake the cake.",["won't","isn't","hasn't"]],["My laptop keeps ___ off during meetings.",["turning","turn","to turn"]],["Which phone has no problem?",["The one from the shop.","The one with a cracked screen.","The one that you dropped."]]],
  ptx:{rule:"Diga o que ele não faz, o que ele fica fazendo ou o que há de errado com ele.",n:["Ele se recusa a funcionar","Toda hora","O que há de errado?"],u:["Use won’t + verbo. A máquina diz não!","Use keep e um verbo com -ing.","Descreva a parte, ou diga que há algo errado."],note:["✗ It won’t to turn on","✗ It keeps to freeze",null],two:[null,null,["você sabe","você não tem certeza"]],
   leg:leg("Rosa = os outros verbos da história","Amarelo = como você descreve o problema"),
   tip:'Em português, “carregar” serve para a bateria e para a página. Em inglês, você '+y("charge")+' a bateria, mas a página '+y("loads")+'.'}};
 GSL[id][Q]={
  story:'Your phone '+r("is")+' ready, so you '+y("turn it on")+'. It '+r("is")+' empty! You '+y("set it up")+' again and try to '+y("log in to")+' your account. Where '+r("is")+' the password? You '+y("wrote it down")+', and then you '+y("threw it away")+'.',
  leg:leg("Pink = the other verbs in the story","Yellow = phrasal verbs"),
  rule:"With most tech phrasal verbs, it and them go in the middle.",
  uses:[{n:"In the middle",v:{s:[["turn","v"],["it","k"],["on","v"]],note:"✗ turn on it"},u:"Set up, back up, write down and throw away are the same.",e:"You need to [set] **it** [up] again."},
   {n:"At the end",v:{s:[["look after","v"],["it","k"]],note:"✗ look it after"},u:"Some never separate: look after, look for, get rid of.",e:"Please [look after] **it**!"},
   {n:"In and out",v:{two:[["➡️🔑","log in **to** your account",1],["🚪➡️","log out **of** your account",1]]},u:"Add to or of before the account.",e:"Just [log in] **to** your account."}],
  pt:"ligar = turn on · configurar = set up · fazer uma cópia = back up · entrar na conta = log in to your account",
  bad:["Can I turn on it?",'Can I '+y("turn it on")+'?'],
  tip:'In Portuguese we say “entrar na conta”. In English, don\'t say enter in. Say '+y("log in to")+' your account.',
  qs:[["I can't hear the radio. Please ___.",["turn it up","turn up it","turn it down"]],["The photos are on my laptop. I backed ___ last night.",["them up","up them","it up"]],["Where's the password in the story?",["In the bin.","On the phone.","In the cloud."]]],
  ptx:{rule:"Com a maioria dos phrasal verbs de tecnologia, it e them ficam no meio.",n:["No meio","No fim","Entrar e sair"],u:["Set up, back up, write down e throw away são iguais.","Alguns nunca se separam: look after, look for, get rid of.","Coloque to ou of antes da conta."],note:["✗ turn on it","✗ look it after",null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = phrasal verbs"),
   tip:'Em português dizemos “entrar na conta”. Em inglês, não diga enter in. Diga '+y("log in to")+' your account.'}};
 GXWHY[id]=[{x:["I need to load my phone","It won't to turn on"],pt:["Preciso [carregar] o celular.","[Não liga]."],en:["I need to [charge] my phone.","It [won't turn on]."],tip:"Use won't + verb, with no to. You charge a battery."},
  {x:["Turn on it","Enter in your account"],pt:["[Ligue].","[Entre na] sua conta."],en:["[Turn it on].","[Log in to] your account."],tip:"It goes in the middle. For accounts, use log in to."}];
 EXP[id]=["c|Where do I start?|you say this when you have many problems to tell|Por onde eu começo?|What's wrong? — Where do I start?","c|upside down|with the top part at the bottom|de cabeça para baixo|You're holding the map upside down!","c|Thank goodness!|you feel better because there is no problem|Ainda bem!|My photos are safe. Thank goodness!"].concat(EXP[id].map(function(x){return x.replace("your voice is cutting in a call","I can only hear parts of what you say")}));
 CAN[id]="explain a tech problem in a repair shop, and help someone set up a phone";
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo explicar um problema de tecnologia numa assistência técnica e ajudar alguém a configurar um celular.";
 XB.fix(id,{"My phone doesn't want to turn on.":null,"My laptop ___. It just shows a black screen.|won't turn on":"won't to turn on|isn't turn on","Which sentence is correct?|It won't turn on.":"It won't to turn on.|It not turns on.","I can't ___ to the Wi-Fi.|connect":"enter|plug","Please ___ your phones during the film.|turn off":"put off|turn of","I was watching a video when the Wi-Fi ___.|stopped working":"stop working|stopping work","I was texting my friend when my phone ___.|died":"die|dying"});
 XB.home(id,{techp:1,phr:2,itsubj:2});
 XB.build(id,["My phone won't turn on.","This button doesn't do anything.","We have no internet at home.","My battery lasts three hours."]);
 XB.quiz(id,["techp"]);
 XB.why(id,{"My laptop ___. It just shows a black screen.":"Use won't + verb, with no to, when a machine refuses to work.","My phone is ___. Can I use your charger?":"A dead phone has no battery left.","I can't ___ to my account. I forgot my password.":"You log in to an account.","You need to ___ the app to get the new features.":"When you update an app, you get the new version.","Please ___ your phones during the film.":"Turn off has two f's. It's the opposite of turn on.","I ___ the photos to my laptop.":"When you download a file, you copy it to your phone or computer.","Never ___ your password with anyone.":"You share something with a person.","I was watching a video when the Wi-Fi ___.":"It's the short action in the story, so use the past simple.","Is it safe ___ on this link?":"After It's safe, It's easy or It's important, use to + verb."});
})();
