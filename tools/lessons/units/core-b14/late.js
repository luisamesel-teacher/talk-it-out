/* b1-4 News & stories: L1 passive voice · L2 past perfect · L3 (new) reported speech · L4 more passives */
(function(){
 var ID="b1-4",I=INPUT2[ID],P1="Passive voice",P2="Past perfect: the earlier past",P3="Reported speech",P4="More passives: can be done · get + participle · have something done",m=mod(ID),G=GSL[ID],
  Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};

 CAN[ID]="talk about a story in the news";PTX_CAN[ID]="Eu consigo falar de uma notícia.";

 /* ---------- the guide ---------- */
 GRSET(ID,P1,{
  form:[["Present","This app is used by millions of people."],["Past","A painting was stolen last night."],["Right now","The coin is being studied."],["News or result","The video has been shared online."],["Question","When was this house built?"]],
  warn:["**Be** shows the tense. The **participle** never changes.","How was it done? Put the adverb before the participle: The coin was **badly** damaged."]});
 USES[ID][0][2][1]=["This poem **was written by** a student.","The cake **was made by** my brother."];
 GRSET(ID,P2,{
  use:"Use had + past participle for something that happened before another moment in the past. It is the earlier of two past actions.",
  form:[["+","The train had left before we arrived."],["−","I hadn't checked my email."],["?","Had you met her before the party?"],["Short form","She'd already eaten, so she wasn't hungry."]],
  warn:["If you tell the actions in order, the past simple is enough: I **got** up, **had** a coffee and **left**."]});
 USES[ID][1]=[["Use **had + participle** for the **earlier** of two past actions.",["When we got to the station, the train **had left**.","I opened my bag, but somebody **had taken** my wallet."]],["Use it to explain **why** something happened in the past.",["I was tired because I **hadn't slept**.","She knew the city because she**'d lived** there."]]];
 GX[ID][1].tips=["Find the two past actions. The earlier one takes had + participle.","Had is the same for everybody: I had, she had, they had.","Já tinha is had already: I had already eaten."];
 GX[ID][1].tl=[["Quando cheguei, o filme já tinha começado.","When I arrived, the film had already started."],["Eu não tinha visto o e-mail.","I hadn't seen the email."]];
 HLT[ID][1]=["já tinha começado|had already started","não tinha visto|hadn't seen"];
 GRSET(ID,P3,{
  use:"Use reported speech to tell someone what another person said. The verb usually goes one step back in time. The people change too: “I'm tired” becomes She said she was tired.",
  pt:"Use o reported speech para contar o que outra pessoa disse. O verbo normalmente recua um tempo, como em português: “Estou cansada” vira Ela disse que estava cansada. Com uma pessoa depois do verbo, use tell: Ela me disse é She told me.",
  form:[["am, is, are","“I'm tired.” → She said she was tired."],["will","“I'll call you.” → He said he would call me."],["can","“I can't swim.” → He said he couldn't swim."],["must","“You must wait.” → She said I had to wait."],["past or perfect","“I've lost my keys.” → She said she had lost her keys."],["Question","“Do you live here?” → He asked me if I lived here."]],
  warn:["**Tell** needs a person: She **told me**… **Say** doesn't: She **said**…","A reported question has normal word order, with no do or did: He asked me where **I lived**.","If it is still true now, the present is also possible: She said the museum **opens** at nine."]});
 USES[ID][2]=[USES[ID][2][0],["**Will** becomes **would**, **can** becomes **could**, **must** becomes **had to**, and the past simple becomes **had + participle**.",["\"I **will** call.\" → He said he **would** call.","\"I **saw** it.\" → She said she **had seen** it."]],["Use **tell** with a person after it. Use **say** without a person.",["She **said** (that) she was late.","She **told me** (that) she was late."]],["For a question, use **asked if** or **asked + question word**, with normal word order.",["\"Are you busy?\" → She **asked me if I was** busy.","\"Where do you live?\" → He **asked me where I lived**."]]];
 GRSET(ID,P4,{
  use:"After can, must, should or will, use be + past participle. Get + past participle is an informal passive for things that happen to someone. Use have + thing + participle when another person does a job for you.",
  form:[["Modal","The form must be sent by Friday."],["will","The parcels will be delivered tomorrow."],["get","My bike got stolen."],["have something done","I had my hair cut."]]});
 if(GXWHY[ID]&&GXWHY[ID][2])GXWHY[ID][2].tip="Use tell with a person after it. Use say without a person.";
 GR[ID].qc=[
  ["Chocolate ___ from cocoa beans.",["is made","makes","is make"],"The beans and the chocolate matter, not the person. Use is + participle."],
  ["The photos ___ by a professional last June.",["were taken","took","were took"],"The photographer took them, so the photos were taken. Take, took, taken."],
  ["When we got to the party, everybody ___.",["had left","had leave","has leave"],"They left before we arrived. Use had + participle: had left."],
  ["\"I'm busy.\" → She said she ___ busy.",["was","is being","were"],"The verb goes one step back: am becomes was."],
  ["The tickets can ___ online.",["be bought","bought","buy"],"After can, use be + participle."]];

 /* ---------- slides ---------- */
 Object.assign(G[P1],{
  story:'A sixteen-year-old boy '+R("had")+' a new metal detector. On his second day, a Roman coin '+Y("was found")+' in a field near Bristol. One side '+Y("was")+' badly '+Y("damaged")+'. The coin '+Y("was taken")+' to a museum.',
  rule:"Use be + past participle when the action matters more than who did it.",
  uses:[
   {n:"The action matters",v:{s:[["The bridge","k"],["was built","v"],["in 1974","n"]]},u:"We don't know who did it, or it isn't important.",e:"The bridge [was built] in 1974."},
   {n:"By + person",v:{s:[["This app","k"],["is used","v"],["by millions","n"]]},u:"Add by only when the person is important.",e:"This app [is used] **by** millions of people."},
   {alt:1,n:"Be shows the tense",v:{two:[["right now","**is being** studied",1],["news","**has been** invited",1]]},u:"Change be for the tense. The participle stays the same.",e:"The coin [is being studied] by experts."}],
  tip:'Put '+Y("be")+' in the right tense and add the '+Y("participle")+'. Don\'t forget be: The coin '+Y("was found")+' in a field.',
  qs:[["An old coin ___ in a field last week.",["was found","found","was find"]],["Now the coin ___ by experts.",["is being studied","is studying","is been studied"]],["“The coin was taken to a museum.” Who took it?",["We don't know.","The coin.","A museum."]]]});
 Object.assign(G[P2],{
  rule:"Two past actions? Use had + past participle for the earlier one.",
  qs:[["When Julia got to the airport, the airline ___ her flight.",["had cancelled","had cancel","has cancelled"]],["She hadn't ___ her inbox.",["checked","check","checking"]],["What happened first?",["The airline sent an email.","Julia got to the airport.","Julia read her emails."]]]});
 G[P2].uses[1].n="Actions in order";
 G[P2].uses[1].u="If you tell the story in order, the past simple is enough.";
 Object.assign(G[P3],{
  story:'At the meeting, Ruth '+R("said")+': “We'+Y("'re moving")+' in June.” Later, Nadia '+R("asked")+' for the news. You '+R("told")+' her: “Ruth '+Y("said")+' we '+Y("were moving")+' in June.”',
  tl:{aria:"Timeline: Ruth's words at the meeting at ten, and your report to Nadia at eleven",
   real:[{x:150,t:"10:00",lab:"said",rest:"",sub:"Ruth's words"},{x:450,t:"11:00",lab:"asked",rest:"",sub:"you report"}],ghost:[],
   boxes:[{x1:8,x2:300,to:150,l:["“We<tspan class=\"gsy\">'re moving</tspan>","in June.”"]},{x1:316,x2:632,to:450,l:["Ruth <tspan class=\"gsy\">said</tspan> we","<tspan class=\"gsy\">were moving</tspan> in June."]}],arrow:[166,432],now:575},
  leg:leg("Pink = the verbs in the story","Yellow = Ruth's words and your report"),
  vrows:[{t:"10:00",k:"real",tx:"Ruth "+R("said")+":",im:"“We"+Y("'re moving")+" in June.”"},{t:"11:00",k:"real",tx:"You "+R("told")+" Nadia:",im:"“Ruth "+Y("said")+" we "+Y("were moving")+" in June.”"}],
  rule:"To tell what someone said, move the verb one step back in time.",
  uses:[
   {n:"One step back",v:{two:[["her words","“You **can** work at home.”",0],["your report","She said we **could** work at home.",1]]},u:"Can becomes could, will becomes would, and must becomes had to.",e:"She [said] we [would have] a whole floor."},
   {n:"Say or tell?",v:{two:[["say","She **said** we were moving.",0],["tell","She **told us** we were moving.",1]]},u:"Tell needs a person after it. Say doesn't.",e:"She [told] **everyone** you [had done] a great job."},
   {alt:1,n:"Questions",v:{two:[["your question","“**Is there** a car park?”",0],["your report","I asked if **there was** one.",1]]},u:"Use asked if, or asked where. Don't use do or did.",e:"He [asked] me **where** I [lived]."}],
  form:["“I "+Y("can't")+" swim.”","her words","She said she "+Y("couldn't")+" swim.","your report"],
  ex:["“We"+Y("'ll call")+" you.” → They "+Y("told me")+" they "+Y("would call")+" me.","“You "+Y("must")+" wait.” → She said I "+Y("had to")+" wait."],
  pt:"Ela disse que estava ocupada = She said she was busy · Ela me disse = She told me",
  bad:["Ruth said me the office was small.","Ruth "+Y("told")+" me the office was small."],
  tip:'Is there a person after the verb? Use '+Y("told")+': Ruth '+Y("told us")+' we could work from home. No person? Use '+Y("said")+'.',
  qs:[["“You'll have more space.” → She told us we ___ more space.",["would have","would to have","would had"]],["Nadia, Ruth ___ us you had done a great job.",["told","said","asked"]],["Ruth said, “We're moving in June.” How do you report it?",["She said we were moving in June.","She said us we were moving in June.","She told we were moving in June."]]]});
 Object.assign(G[P4],{
  story:'Joe '+R("tells")+' you the news. Two bikes '+Y("got stolen")+' from the garage! The garage door '+Y("must be repaired")+'. Joe '+Y("had")+' his own lock '+Y("changed")+', and now he '+R("feels")+' much safer.',
  leg:leg("Pink = the verbs in the story","Yellow = the three passives"),
  vis:G[P4].vis.replace("The lock <b class=\"gsy\">must be","The door <b class=\"gsy\">must be").replace("the lock must be repaired","the door must be repaired"),
  rule:"After a modal, use be + participle. For a service, use have + thing + participle.",
  uses:[
   {n:"Modal + be + participle",v:{s:[["Cameras","k"],["could be installed","v"]]},u:"Use it after can, could, must, should and will.",e:"It [can be done] in half an hour."},
   {n:"Get + participle",v:{s:[["Two bikes","k"],["got stolen","v"]]},u:"It's informal. Something happens to a person or a thing.",e:"He [got hurt] during the match."},
   {n:"Have something done",v:{s:[["🙋 I","n"],["🧑‍🔧 someone does it","k"]],ar:1},u:"You ask or pay another person to do the job.",e:"I need to [have] my car [repaired]."}],
  bad:["The door must repair soon.",'The door '+Y("must be repaired")+' soon.'],
  tip:'The door can\'t do the job, so use the passive. After a modal, use '+Y("be + participle")+': must '+Y("be repaired")+', can '+Y("be done")+'.',
  qs:[["The garage door must ___ soon.",["be repaired","been repaired","to be repaired"]],["Two bikes ___ stolen from the garage last night!",["got","get","have"]],["“Joe had his lock changed.” Who changed the lock?",["A person Joe paid.","Joe himself.","The building manager."]]]});

 /* ---------- Lesson 1: only the passive ---------- */
 I.grN=1;
 I.conv=[
  ["them","You look excited. What are you reading?","Que animação! O que você está lendo?"],
  ["me","A great news story. A Roman coin **was found** in a field near Bristol last weekend.","Uma notícia ótima. Uma moeda romana foi encontrada num campo perto de Bristol no fim de semana passado."],
  ["them","Really? Who found it?","Sério? Quem encontrou?"],
  ["me","A sixteen-year-old boy called Jake. It was only his second day with a metal detector!","Um garoto de dezesseis anos chamado Jake. Era só o segundo dia dele com um detector de metais!"],
  ["them","That's so lucky! Is the coin in good condition?","Que sorte! A moeda está em bom estado?"],
  ["me","One side **was badly damaged**, but on the other side you can still see a face.","Um lado foi muito danificado, mas no outro ainda dá para ver um rosto."],
  ["them","Wow! So where is it now?","Uau! E onde ela está agora?"],
  ["me","It **was taken** to the city museum, and it**'s being studied** by experts.","Foi levada para o museu da cidade e está sendo estudada por especialistas."],
  ["them","Poor Jake! So he can't keep it.","Coitado do Jake! Então ele não pode ficar com ela."],
  ["me","Don't worry. He**'s been offered** some money, and he**'s been invited** to the exhibition.","Não se preocupe. Ofereceram dinheiro a ele, e ele foi convidado para a exposição."],
  ["them","Not bad! But are you sure it's true? So many stories **are invented** these days.","Nada mal! Mas você tem certeza de que é verdade? Tantas histórias são inventadas hoje em dia."],
  ["me","Well, it **was published** by the local paper. Look, here's a photo of the field.","Bom, foi publicada pelo jornal local. Olha, aqui tem uma foto do campo."],
  ["them","Wait, I know that place! That's my uncle's farm! I have to call him!","Espera, eu conheço esse lugar! É a fazenda do meu tio! Tenho que ligar para ele!"]];
 I.brk=[0,4,8];
 I.convQs=[
  ["What is the conversation mainly about?",["A young person's surprising discovery.","A museum that has lost a Roman coin.","A boy who wants to sell his metal detector."],"gist","Jake found a Roman coin on his second day with a metal detector."],
  ["What do we learn about Jake?",["He's new to this hobby.","He lives near a museum.","He has a box of old coins."],"inference","It was only his second day with a metal detector."],
  ["Part of the coin isn't clear any more.",["True","False","The text doesn't say"],"tfng","“Badly damaged” means that one side is in very bad condition."],
  ["Why does Sam want to call his uncle?",["The coin was found on his land.","He works for the local paper.","He knows a lot about old coins."],"inference","Sam sees the photo of the field and recognises his uncle's farm."]];
 I.ans=[-1,3,5,11];
 I.text.body="A Roman coin **was found** last weekend in a field near Bristol. It is almost 2,000 years old. Jake Turner, 16, was out with his new metal detector for only the second time. “On my first day, I found ten bottle tops,” he laughed. One side of the coin **was badly damaged**, but the other side is still beautiful. It **was taken** to the city museum, where it **is being cleaned** by experts. An exhibition **is being prepared** for January, and Jake's whole class **has been invited**. His science teacher isn't surprised by the story. “Jake asks more questions than anybody I know,” she says.";
 I.text.pt="Uma moeda romana foi encontrada no fim de semana passado num campo perto de Bristol. Ela tem quase 2.000 anos. Jake Turner, de 16 anos, tinha saído com seu detector de metais novo apenas pela segunda vez. “No meu primeiro dia, encontrei dez tampinhas de garrafa”, ele riu. Um lado da moeda foi muito danificado, mas o outro ainda é bonito. Ela foi levada ao museu da cidade, onde está sendo limpa por especialistas. Uma exposição está sendo preparada para janeiro, e a turma inteira do Jake foi convidada. A professora de ciências dele não se surpreendeu com a história. “O Jake faz mais perguntas do que qualquer pessoa que eu conheço”, ela diz.";
 I.textQs=[
  ["What kind of story is this?",["Good news about a lucky find.","Advice for people who collect coins.","A report about a problem at a museum."],"gist","It tells how a teenager found a Roman coin."],
  ["Visitors can see the coin in the museum this week.",["False","True","The text doesn't say"],"tfng","The coin is being cleaned now, and the exhibition is in January."],
  ["Why does Jake talk about the bottle tops?",["His first finds weren't worth anything.","He wants people to keep the fields clean.","The museum asked him to collect them."],"inference","He laughs because he went from ten bottle tops to a Roman coin."],
  ["What does the teacher think of Jake?",["He always wants to learn more.","He's the best student in her class.","He needs to listen more at school."],"inference","A student who asks a lot of questions is curious."]];
 m.build=["The article was written by a student.","The video has been shared online.","When was this castle built?","The garden is watered twice a week."];
 [["When was this castle built?","qvssv|Ask the guide about the history.|Quando este castelo foi construído?","❓📅 ⏪ 👇🏰🔨"],["The garden is watered twice a week.","ssvvddd|Explain why the flowers are beautiful.|O jardim é regado duas vezes por semana.","🌷🏡 💧 2️⃣/📅"]].forEach(function(x){BD[x[0]]=x[1];if(typeof BDE!=="undefined")BDE[x[0]]=x[2]});

 /* ---------- Lesson 2: only the past perfect ---------- */
 I.l2={who:"Friend",name:"Julia",
  sit:{t:"A very long day at the airport",en:"Your friend Julia calls you. Her day at the airport did not go as planned.",pt:"Sua amiga Julia liga para você. O dia dela no aeroporto não saiu como planejado."},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["“Nice bag!” “Thanks! It ___ by my aunt.”",["was made","made","was make"],"recall","My aunt made the bag, so the bag was made by her. Use was + participle."],
   ["You can't go in. The room ___ right now.",["is being cleaned","is cleaning","is been cleaned"],"recall","For an action happening now, use is being + participle."],
   ["The car was ___ damaged, but nobody was hurt.",["badly","bad","a bad"],"recall","How was it damaged? Use an adverb before the participle: badly damaged."],
   ["Which sentence is right?",["Milk is kept in the fridge.","Milk is keep in the fridge.","Milk are kept in the fridge."],"recall","Milk is singular, and the participle of keep is kept."]],
  conv:[
   ["them","You won't believe my day! I got to the airport at six, but they**'d cancelled** my flight.","Você não vai acreditar no meu dia! Cheguei ao aeroporto às seis, mas tinham cancelado o meu voo."],
   ["me","Oh no! Didn't they send you a message?","Ah, não! Eles não mandaram nenhuma mensagem?"],
   ["them","Yes, they**'d sent** an email at midnight, but I **hadn't checked** my inbox.","Mandaram, tinham enviado um e-mail à meia-noite, mas eu não tinha olhado a minha caixa de entrada."],
   ["me","Well, nobody checks their email at midnight!","Bom, ninguém olha o e-mail à meia-noite!"],
   ["them","Exactly! The next flight was at two, so I sat in a café and fell asleep.","Pois é! O próximo voo era às duas, então sentei num café e peguei no sono."],
   ["me","With all your bags? Julia!","Com todas as suas malas? Julia!"],
   ["them","I know! And when I woke up, my suitcase **had disappeared**.","Eu sei! E quando acordei, a minha mala tinha sumido."],
   ["me","No way! **Had** somebody **stolen** it?","Não acredito! Alguém tinha roubado?"],
   ["them","No! I**'d left** it in the toilets, and a cleaner **had taken** it to the security desk.","Não! Eu tinha esquecido a mala no banheiro, e uma faxineira tinha levado para o balcão da segurança."],
   ["me","Ha ha! And did you catch the two o'clock flight?","Haha! E você conseguiu pegar o voo das duas?"],
   ["them","Only just! When I got to the gate, everybody **had boarded**.","Por pouco! Quando cheguei ao portão, todo mundo já tinha embarcado."],
   ["me","Lucky you! At least you got your seat.","Que sorte! Pelo menos você conseguiu o seu lugar."],
   ["them","Not exactly. They**'d given** my seat to another passenger, so I flew in first class!","Não exatamente. Tinham dado o meu lugar a outro passageiro, então viajei na primeira classe!"]],
  brk:[0,4,9],
  convQs:[
   ["What is Julia's story about?",["A trip with a lot of problems.","A thief who worked at the airport.","Her first time on a plane."],"gist","Her flight was cancelled, she lost her suitcase and she was almost late."],
   ["Why was the cancelled flight a surprise for Julia?",["She didn't look at her messages.","She went to the wrong airport.","She had an old phone number."],"inference","The airline had sent an email, but she hadn't checked her inbox."],
   ["Somebody stole Julia's suitcase while she was asleep.",["False","True","The text doesn't say"],"tfng","Julia had left it in the toilets herself, and a cleaner had found it."],
   ["Why was Julia lucky in the end?",["She travelled in a better seat.","She didn't pay for the new ticket.","She sat next to a friend."],"inference","They had given her seat to another person, so she flew in first class."]],
  ans:[-1,2,8,11],
  nuT:P2,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{},
  prodStep:"Your turn: A day that went wrong",prodTitle:["Tell the story of a day that went wrong","Conte a história de um dia que deu errado"],prodIntro:["A friend asks: “What happened?” Write 3 sentences with had + participle.","Um amigo pergunta: “O que aconteceu?” Escreva 3 frases com had + particípio."],prodDone:["Real task: tell the story of a bad day","Tarefa real: conte a história de um dia ruim"],prodUnit:["sentences","frases"],
  prod:[
   ["Something that had already happened when you arrived","Algo que já tinha acontecido quando você chegou","When I got to the station, the train had already left."],
   ["The reason for a problem, with because","O motivo de um problema, com because","I couldn't get in because I had lost my keys."],
   ["Something you hadn't done, or had never done, before that day","Algo que você não tinha feito, ou nunca tinha feito, antes daquele dia","I had never been so late before."]],
  checks:[
   ["\\b(had|hadn't|\\w+'d)\\s+(already\\s+|just\\s+|never\\s+)?(went|saw|did|ate|took|gave|wrote|spoke|drank|began|came|ran|drove|flew|broke|forgot|chose|stole|fell|woke)\\b","After had, use the participle: had gone, had taken, had forgotten.","Depois de had, use o particípio: had gone, had taken, had forgotten."],
   ["\\b(had|hadn't)\\s+(already\\s+|just\\s+|never\\s+)?(leave|start|finish|close|go|lose|forget|see|eat|take|arrive|miss|send|buy)\\b","After had, use the participle: had left, had started, had lost.","Depois de had, use o particípio: had left, had started, had lost."],
   ["\\bdidn't had\\b","For the negative, use hadn't + participle: I hadn't seen it.","Na negativa, use hadn't + particípio: I hadn't seen it."],
   ["\\bhadn't never\\b","Use only one negative: I had never seen it.","Use só uma negativa: I had never seen it."]],
  prac:[
   ["The house was quiet. Everybody ___ to bed.",["had gone","had went","has go"],"grammar","They went to bed before that moment. Use had + participle: had gone."],
   ["We got lost because Tom ___ the map at home.",["had left","had leave","has leave"],"grammar","Tom left the map first, and then we got lost. Use had left."],
   ["I ___ live music before that concert.",["had never heard","have never hear","had never hear"],"grammar","Before that concert is the earlier past. Hear, heard, heard."],
   ["___ you finished dinner when the lights went out?",["Had","Have","Were"],"grammar","The question is about an earlier past. Put had before you."],
   ["Which sentence is right?",["The bank had already closed when I arrived.","The bank has already closed when I arrived.","The bank had already close when I arrived."],"grammar","The bank closed first. Use had + already + participle."],
   ["First I closed the windows, and then I ___ to work.",["went","had went","have gone"],"grammar","You tell the actions in order, so the past simple is enough."],
   ["The stolen car ___ by two children in a forest.",["was found","found","was find"],"grammar","The children found the car, so the car was found by them."]],
  cans:[["I can say what happened earlier: They'd cancelled my flight.","Eu sei dizer o que tinha acontecido antes: They'd cancelled my flight."],["I can explain why something went wrong: I hadn't checked my inbox.","Eu sei explicar por que algo deu errado: I hadn't checked my inbox."],["I can ask about an earlier past: Had somebody stolen it?","Eu sei perguntar sobre algo anterior: Had somebody stolen it?"]]};
 I.l2.nuEx[P2]=["They'd sent an email, but I hadn't checked my inbox.","When I woke up, my suitcase had disappeared.","When I got to the gate, everybody had boarded."];
 var PP="((already|just|never|not|even|also|always|all|ever|\\w+ly)\\s+)*(been|done|made|seen|had|gone|met|read|won|lost|bought|brought|taught|thought|caught|built|sent|spent|slept|kept|left|felt|held|told|sold|heard|said|paid|led|run|cut|put|hit|hurt|shut|set|sung|swum|drunk|begun|come|become|found|got|stood|understood|learnt|worn|burnt|\\w+ed|\\w+en|\\w+wn)\\b";
 I.l2.need=[
  ["(\\bhad|\\bhadn't|'d)\\s+"+PP,"Use had + participle for the earlier action: When I got to the station, the train had already left.","Use had + particípio para a ação anterior: When I got to the station, the train had already left."],
  ["\\b(because|so|as|since)\\b.*(\\bhad|\\bhadn't|'d)\\s+"+PP+"|(\\bhad|\\bhadn't|'d)\\s+"+PP+".*\\b(because|so)\\b","Use because and had + participle: I couldn't get in because I had lost my keys.","Use because e had + particípio: I couldn't get in because I had lost my keys."],
  ["(\\bhadn't|\\bhad not|\\bhad never|'d never|'d not|\\b(nobody|no one|nothing) had)\\s+"+PP,"Use hadn't or had never + participle: I had never been so late before.","Use hadn't ou had never + particípio: I had never been so late before."]];

 /* ---------- Lesson 4: the garage, only the new passives in bold ---------- */
 Object.assign(I.l4,{
  sit:{t:"Problems in the building",en:"Your neighbour Joe has bad news about the garage. After the conversation, you write to the building manager.",pt:"Seu vizinho Joe tem uma notícia ruim sobre a garagem. Depois da conversa, você escreve para o síndico."},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
  warm:[
   ["My neighbour ___ me she had a new job.",["told","said","explained"],"recall","There is a person after the verb, so use told: told me."],
   ["The doctor asked me ___ any problems.",["if I had","did I have","that I had"],"recall","A yes or no question becomes if + normal word order."],
   ["You said you ___ here at eight, and it's nine!",["would be","would to be","would been"],"recall","“I'll be there” becomes would + base verb: you said you would be here."],
   ["The driver told us ___ our seat belts.",["to put on","putting on","for put on"],"recall","To pass on an instruction, use told + person + to + verb."]],
  conv:[
   ["them","Have you heard? Two bikes **got stolen** from the garage last night!","Você soube? Duas bicicletas foram roubadas da garagem ontem à noite!"],
   ["me","Oh no! Mine's down there!","Ah, não! A minha está lá embaixo!"],
   ["them","Relax, I've just checked. Nobody wanted yours!","Calma, acabei de olhar. Ninguém quis a sua!"],
   ["me","Ha ha! Well, it's twenty years old, and the wheels **should be changed**.","Haha! Bom, ela tem vinte anos, e as rodas deveriam ser trocadas."],
   ["them","Seriously, though, the garage door **must be repaired**. The lock has been broken for weeks!","Falando sério, a porta da garagem tem que ser consertada. A fechadura está quebrada há semanas!"],
   ["me","I know. The manager said it **would be fixed** in May, and now it's July!","Eu sei. O síndico disse que ela seria consertada em maio, e já estamos em julho!"],
   ["them","I didn't want to wait, so I **had** my own front door lock **changed**. I feel much safer now.","Eu não quis esperar, então mandei trocar a fechadura da minha porta. Agora me sinto bem mais seguro."],
   ["me","Good idea. Was it expensive?","Boa ideia. Foi caro?"],
   ["them","Not really. And it **can be done** in half an hour.","Não muito. E dá para fazer em meia hora."],
   ["me","I'll write to the manager today. The door **must be locked** at night, and cameras **could be installed**.","Vou escrever para o síndico hoje. A porta tem que ficar trancada à noite, e câmeras poderiam ser instaladas."],
   ["them","Great! And tell him he won't **get invited** to my barbecue if he doesn't answer!","Ótimo! E diga que ele não vai ser convidado para o meu churrasco se não responder!"],
   ["me","Ha ha! That will work. He loves your burgers!","Haha! Isso vai funcionar. Ele adora os seus hambúrgueres!"]],
  brk:[0,4,9],
  convQs:[
   ["What do you and Joe decide to do?",["Complain about the garage.","Look for the stolen bikes.","Have a meeting with the neighbours."],"gist","The door has been broken for weeks, so you're going to write to the manager."],
   ["What does Joe mean by “Nobody wanted yours”?",["Your bike is still there.","Your bike is for sale.","Your bike is in the street."],"paraphrase","Joe checked the garage. The thieves didn't take your bike."],
   ["The manager has kept his promise about the garage.",["False","True","The text doesn't say"],"tfng","He said it would be fixed in May. It's July, and the lock is still broken."],
   ["Why does Joe talk about the barbecue?",["He's joking about the manager.","He wants to change the subject.","He needs help with the cooking."],"inference","It's a funny way to say that the manager needs to answer quickly."]],
  ans:[-1,2,5,10],
  nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  prodStep:"Your turn: A message to the building manager",
  prodIntro:["Write the 3 parts of your message. Use passives.","Escreva as 3 partes da sua mensagem. Use a voz passiva."],
  prodDone:["Real task: write to the building manager","Tarefa real: escreva para o síndico"],
  prod:[["What happened in the building","O que aconteceu no prédio","Dear Mr Evans, two bikes got stolen from the garage last night.","long"],["What must or should be done","O que tem que ser feito ou deveria ser feito","The door must be repaired this week, and cameras should be installed.","long"],["A question about when, and a polite ending","Uma pergunta sobre quando, e um final educado","When will the lock be changed? Thank you for your help.","long"]],
  prac:[
   ["The report must ___ by Friday.",["be sent","be send","sent"],"grammar","After must, use be + participle: must be sent."],
   ["My phone ___ stolen on the bus yesterday.",["got","get","had"],"grammar","Got stolen is an informal way to say was stolen."],
   ["I ___ my hair cut last week.",["had","did","made"],"grammar","A hairdresser did it for you. Use have + thing + participle."],
   ["These boxes can't ___ in the lift.",["be carried","carried","be carry"],"grammar","After can't, use be + participle: can't be carried."],
   ["The heating isn't working. We should have it ___.",["checked","check","checking"],"grammar","Another person will check it for you. Use have + it + participle."],
   ["The plumber said he ___ come before Monday.",["couldn't","can't to","didn't can"],"grammar","“I can't come” becomes he said he couldn't come."],
   ["Our car ___ at the garage at the moment.",["is being repaired","is repairing","is been repaired"],"grammar","For an action happening now, use is being + participle."]],
  cans:[["I can say what must be done: The door must be repaired.","Eu sei dizer o que tem que ser feito: The door must be repaired."],["I can talk about a job someone did for me: I had my lock changed.","Eu sei falar de um serviço que alguém fez para mim: I had my lock changed."],["I can tell bad news informally: Two bikes got stolen.","Eu sei contar uma notícia ruim de modo informal: Two bikes got stolen."]]});
 I.l4.nuEx={};I.l4.nuEx[P4]=["Two bikes got stolen from the garage last night!","The garage door must be repaired.","I had my own front door lock changed."];
 I.l4.need=[
  [I.l4.need[0][0],"Use got or was + participle: Two bikes got stolen from the garage.","Use got ou was + particípio: Two bikes got stolen from the garage."],
  [I.l4.need[1][0],"Use must or should + be + participle: The door must be repaired this week.","Use must ou should + be + particípio: The door must be repaired this week."],
  ["\\?","Ask a question: When will the lock be changed?","Faça uma pergunta: When will the lock be changed?"]];
 I.l4.checks=[
  [I.l4.checks[0][0],"After be, use the participle: must be sent, should be repaired.","Depois de be, use o particípio: must be sent, should be repaired."],
  [I.l4.checks[1][0],"After got, use the participle: got stolen, got broken.","Depois de got, use o particípio: got stolen, got broken."],
  [I.l4.checks[2][0],"Don't forget be: was broken by, was stolen by.","Não esqueça o be: was broken by, was stolen by."],
  ["\\b(must|should|can|could|will) (repaired|fixed|changed|installed|cleaned|replaced|checked|locked|done)\\b","Put be after the modal: must be repaired.","Coloque be depois do modal: must be repaired."]];
 LESSON_GAME[ID][2]="hoops";

 /* ---------- game sentences that had a problem ---------- */
 /* the "wrong" sentence is possible English */
 var OUT=["He told me he will be late.","I had cut my hair at the hairdresser's.","Two bikes stole from the garage."],ok=function(x){return OUT.indexOf(x.split("|")[0])<0};
 [1,2,3,4].forEach(function(n){var L=LSNX[n]&&LSNX[n][ID];if(L)L.z=L.z.filter(ok)});ZAPX[ID]=ZAPX[ID].filter(ok);
 /* a second option was also possible */
 var FIX={"They said they ___ give me a voucher.":"would|would to|were","She said I ___ get a seat on the next flight.":"would|would to|was","\"We'll come later.\" → They said they ___ come later.":"would|would to|were","\"I'll call you.\" → She said she ___ call me.":"would|would to|was","\"I will help.\" → He said he ___ help.":"would|would to|was","They told us they ___ waiting.":"were|was|be","The book was written ___ a famous author.":"by|of|from","English ___ spoken in many countries.":"is|are|has","Where ___ Coldplay formed? — In London.":"was|did|has"},fx=function(x){var q=String(x).split("|")[0];return FIX[q]?q+"|"+FIX[q]:x};
 [1,2,3,4].forEach(function(n){var L=LSNX[n]&&LSNX[n][ID];if(L)L.q=L.q.map(fx)});Object.keys(BK[ID]).forEach(function(k){BK[ID][k]=BK[ID][k].map(fx)});
 m.quiz.forEach(function(q){if(q[0]==="The windows must ___ every week.")q[1]=["be cleaned","cleaned","be cleaning"]});
 /* the level test says in which lesson the point is */
 if(typeof B9_TM!=="undefined"&&B9_TM["She asked me where ___."])B9_TM["She asked me where ___."]=["Reported questions",ID,3];
 /* the catch-up test: only passive questions of Lesson 1 */
 var L1=LSN1[ID].q,ix=function(s){for(var i=0;i<L1.length;i++)if(L1[i].indexOf(s)===0)return i;throw new Error("b1-4 CU "+s)};
 CU[ID][4]=[ix("The coin ___ to a museum"),ix("Now it ___ by experts"),ix("Three houses have ___"),ix("Who ___ this song written by?")];
})();
