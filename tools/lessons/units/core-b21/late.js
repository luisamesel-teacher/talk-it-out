/* b2-1 Famous lives · one point per lesson (numbers are the FINAL ones) */
(function(){
 var id="b2-1",I=INPUT2[id],m=mod(id),G=GSL[id],
  E="Extra information: , who · , which · whose",W="Preposition + whom / which",P="Participle clauses: Having finished…",V="Verb, noun and preposition: discuss / a discussion about",
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  vis=function(al,L){return '<div role="img" aria-label="'+al+'" class="gsvis">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><b class="gsy">'+x[1]+'</b><span>'+x[2]+'</span>'}).join("")+'</div>'},
  y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'};

 /* ---------- the four points of the guide, in the order of the lessons ---------- */
 /* "Whose, and , which" joins the first point (the same labels), and the two futures go to b2-4 */
 ['Whose, and ", which" for the whole idea',"Future continuous and future perfect: will be doing, will have done"].forEach(function(t){var i=GRIX(id,t),n=GR[id].pts.length;GR[id].pts.splice(i,1);GRPAR(id,n,function(a){a.splice(i,1)});delete G[t]});
 GRSET(id,"Non-defining relative clauses",{t:E,
  use:"Put extra information between commas. Use who for people, which for things, where for places and whose for possession. Never use that here, and never leave the word out. A comma and which can also comment on the whole idea before it.",
  pt:"A informação extra vai entre vírgulas, como em português: se você tirar, a frase continua clara. Use who para pessoas, which para coisas, where para lugares e whose para posse (cujo). Aqui nunca se usa that, e a palavra não pode sumir. Vírgula + which também comenta a ideia toda: é o nosso “, o que…”.",
  form:[["extra information","Ana, who sings, is my cousin. Without the extra part, you still know who she is."],["necessary information","The girl who sings is Ana. There are no commas, because you need it to know which girl."],["things and places","My phone, which is new, is slow. Salvador, where my parents met, is beautiful."],["whose + noun","Mr Lima, whose son is in my class, is a vet. (who's = who is)"],[", which = the whole idea","He passed the test, which was a surprise."]],
  ex:["My grandmother, who is 90, still cooks every day.","The singer, whose songs I love, is coming to Rio.","It rained all day, which ruined our picnic."],
  bad:["He arrived late, what annoyed everyone.","He arrived late, which annoyed everyone."]});
 GRADD(id,1,{t:W,
  use:"In formal English, the preposition comes before whom (people) or which (things): the man with whom she worked. In conversation, it usually goes to the end: the man she worked with. Use some of whom or most of which to talk about part of a group.",
  pt:"No inglês formal, a preposição vem antes de whom (pessoas) ou which (coisas), na mesma ordem do português: o homem com quem ela trabalhava = the man with whom she worked. Na conversa, ela costuma ir para o fim: the man she worked with. Para falar de parte de um grupo, use some of whom ou most of which (a maioria dos quais).",
  form:[["formal, people","the man with whom she worked, the friend to whom I wrote"],["formal, things","the chair in which she sat, the piano on which she played"],["conversation","the man she worked with, the chair she sat in"],["part of a group","She has three sons, two of whom are pilots. I read ten books, most of which were good."],["where = in which","the house where she lived, the house in which she lived"]],
  ex:["The person to whom I spoke was very helpful.","This is the desk at which he wrote his letters.","He has four cousins, none of whom live here."],
  bad:["The friend with who I travelled is a doctor.","The friend with whom I travelled is a doctor."]},
  [[["**Formal English**: the **preposition** comes before **whom** or **which**.",["The man **with whom** she worked was a poet.","The chair **in which** she sat is green."]],["**Conversation**: the preposition goes to the **end**, and you can drop who or which.",["The man she worked **with** was a poet.","The chair she sat **in** is green."]],["**Part of a group**: some, most, none, two + **of whom** or **of which**.",["I have three sisters, **two of whom** are pilots."]]],
   {tips:["After a preposition, never use who or that: with whom, in which.","Use the preposition only once: the chair in which she sat, not in which she sat in.","With friends, with whom sounds too formal. Put the preposition at the end."],tl:[["O homem com quem ela trabalhava era poeta.","The man with whom she worked was a poet."],["A cadeira em que ela se sentava é verde.","The chair in which she sat is green."],["Tenho três irmãs, duas das quais são pilotas.","I have three sisters, two of whom are pilots."]],note:"Portuguese puts the preposition first in every situation: a pessoa com quem eu moro. English does this only in formal language: the person with whom I live. With friends, say the person I live with."},
   "Formal: WITH WHOM, IN WHICH. With friends: the preposition goes to the END.","with whom,to whom,in which,on which,of whom,of which",["com quem|with whom","em que|in which","duas das quais|two of whom"],null]);
 GRADD(id,2,{t:P,
  use:"Use a participle clause to join two ideas in few words, mostly in writing. Having + past participle means that this happened first. The -ing form gives a reason or says what was happening at the same time. The two parts must have the same subject.",
  pt:"A oração com particípio junta duas ideias em poucas palavras, sobretudo na escrita. Having + particípio (tendo feito) mostra o que aconteceu primeiro. A forma com -ing dá o motivo (não tendo carro, como não tinha carro) ou diz o que acontecia ao mesmo tempo. O sujeito das duas partes tem que ser o mesmo.",
  form:[["first this, then that","Having finished the course, they opened a café."],["reason","Feeling tired, I went to bed. Not knowing the way, we asked a policeman."],["at the same time","Walking home, I saw a fox."],["negative","Not having a classroom, he taught them in his kitchen."],["same subject","Having finished dinner, we washed up. (We finished, and we washed up.)"]],
  ex:["Having lost my keys, I called a neighbour.","Not speaking Greek, she pointed at the menu.","Waiting for the train, I read the whole paper."],
  bad:["Having finish the course, she found a job.","Having finished the course, she found a job."]},
  [[["**Having + past participle**: this happened **first**.",["**Having finished** dinner, we went out.","**Having lost** my keys, I called a neighbour."]],["**-ing**: a **reason**, or two things at the **same time**.",["**Feeling** tired, I went to bed.","**Walking** home, I saw a fox."]],["The negative is **not + -ing**.",["**Not knowing** the way, we asked for help."]]],
   {tips:["Ask who does each action. If it's not the same person, use a normal sentence with after, because or while.","Having goes with the participle: having seen, having gone, having written.","In conversation, people usually say After I finished or Because I didn't know."],tl:[["Tendo terminado o jantar, saímos.","Having finished dinner, we went out."],["Sem saber o caminho, pedimos ajuda.","Not knowing the way, we asked for help."],["Sentindo-me cansado, fui dormir.","Feeling tired, I went to bed."]],note:"Portuguese often uses an infinitive here: depois de terminar, sem saber, por não ter. English uses having finished, not knowing, not having."},
   "HAVING + participle = first this, then that. Same person in both parts.","Having finished,Having lost,Feeling,Not knowing,having,-ing",["Tendo terminado|Having finished","Sem saber|Not knowing","Sentindo-me|Feeling"],null]);
 GRSET(id,V,{use:"Some verbs go straight to the object, but the noun from the same family needs a preposition: we discussed the plan, we had a discussion about the plan. Other verbs always have the same preposition: rely on, consist of, apply for.",
  pt:"Alguns verbos vão direto ao objeto, sem preposição, mas o substantivo da mesma família pede uma: we discussed the plan (discutimos o plano), we had a discussion about the plan (tivemos uma discussão sobre o plano). Outros verbos têm sempre a mesma preposição: rely on (depender de), consist of (consistir em), apply for (candidatar-se a).",
  form:[["verb + object","discuss the plan, enter the room, approach the door, answer the question, reach the city"],["noun + preposition","a discussion about, an approach to, an answer to, a lack of, an impact on, emphasis on, a decision about"],["verb + preposition","consist of, rely on, apply for a job, respond to, be based on"],["no article","do research into something (never a research)"]]});
 (function(){var e=GRIX(id,E);
  USES[id][e]=[["Put **extra information** between **commas**, with **who, which** or **where**, never **that**.",["My sister**, who lives in Lisbon,** is a doctor.","Rio**, where I was born,** is beautiful."]],["Use **whose + noun** for **possession**.",["The singer**, whose songs** I love**,** is coming to Rio."]],["Use **, which** to comment on the **whole idea** before it.",["He passed the exam**, which** surprised everyone."]]];
  GX[id][e]={tips:["Take the extra part out. If the sentence is still clear, use commas.","Who's means who is. Whose shows possession.","For “, o que…” use , which, never what."],tl:[["Minha avó, que tem 90 anos, ainda cozinha.","My grandmother, who is 90, still cooks."],["A cantora, cujas músicas eu adoro, vem ao Rio.","The singer, whose songs I love, is coming to Rio."],["Choveu o dia todo, o que estragou o piquenique.","It rained all day, which ruined the picnic."]],note:"Both languages use commas for extra information. Portuguese uses que for people and things, but English needs who or which, never that. Cujo is formal in Portuguese, but whose is common in conversation."};
  HOOK[id][e]="Extra information → COMMAS. Never THAT. The whole idea → , WHICH.";KW[id][e]="who,which,where,whose";HLT[id][e]=["que|who","cujas|whose","o que|which"];
  if(typeof GXWHY!=="undefined"&&GXWHY[id]){
   GXWHY[id][e]={x:["My grandmother, that is 90, still cooks","He won, what is amazing"],pt:["Minha avó, [que] tem 90 anos, ainda cozinha.","Ele ganhou, [o que] é incrível."],en:["My grandmother, [who] is 90, still cooks.","He won, [which] is amazing."],tip:"After a comma, use who or which. Never use that or what."};
   GXWHY[id][GRIX(id,W)]={x:["The friend with who I live","She's the friend with that I live"],pt:["A amiga [com quem] eu moro é médica."],en:["The friend [with whom] I live is a doctor. (formal)","The friend I live [with] is a doctor. (to a friend)"],tip:"Formal: preposition + whom or which. With friends, put the preposition at the end."};
   GXWHY[id][GRIX(id,P)]={x:["Having finish the course","Not have a car, I walked"],pt:["[Depois de terminar] o curso, ela viajou.","[Por não ter] carro, fui a pé."],en:["[Having finished] the course, she travelled.","[Not having] a car, I walked."],tip:"The infinitive in Portuguese becomes having + participle or not + -ing."}}
  if(typeof USUK!=="undefined"&&USUK[id])USUK[id].forEach(function(u){if(u.pt.test("non-defining"))u.pt=/^extra information/i});
  if(typeof DWN!=="undefined"&&DWN[id])[].concat(DWN[id]).forEach(function(u){if(u.pt&&u.pt.test("non-defining"))u.pt=/^preposition \+ whom/i})})();
 GR[id].qc=[["Rio, ___ is in Brazil, is famous.",["which","that","where"]],["It rained all day, ___ ruined our picnic.",["which","what","that"]],["The woman with ___ he worked was a pilot.",["whom","who","that"]],["I sent ten emails, none of ___ arrived.",["which","them","that"]],["Having ___ the race, she cried.",["won","win","winning"]],["Not ___ the answer, he said nothing.",["knowing","know","knew"]],["The test consists ___ four parts.",["of","in","on"]],["Choose the correct sentence.",["We discussed the problem.","We discussed about the problem.","We discussed on the problem."]]];
 m.g="Extra information · Preposition + whom · Participle clauses · Verb, noun and preposition";

 /* ---------- Lesson 1 · a class presentation: extra information ---------- */
 I.grN=1;
 I.conv=[
  ["them","OK, we need a famous Brazilian for our presentation. Any ideas?","Bom, precisamos de um brasileiro famoso para a apresentação. Alguma ideia?"],
  ["me","What about Oscar Niemeyer**, who** designed many of the main buildings in Brasília?","Que tal o Oscar Niemeyer, que projetou muitos dos principais prédios de Brasília?"],
  ["them","Good idea! Isn't he the architect **whose** buildings look like waves?","Boa ideia! Ele não é o arquiteto cujos prédios parecem ondas?"],
  ["me","That's him. He loved curves**, which** was unusual for architects at that time.","É ele. Ele adorava curvas, o que era incomum para os arquitetos daquela época."],
  ["them","When was Brasília built?","Quando Brasília foi construída?"],
  ["me","In the late 1950s. The city**, which** became the capital in 1960**,** was built in less than four years.","No fim dos anos 1950. A cidade, que virou a capital em 1960, foi construída em menos de quatro anos."],
  ["them","Four years! My uncle**, whose** kitchen still has no floor**,** started the work six years ago!","Quatro anos! O meu tio, cuja cozinha ainda está sem piso, começou a obra há seis anos!"],
  ["me","Ha ha! And Niemeyer kept working after he turned 100**, which** is amazing.","Haha! E o Niemeyer continuou trabalhando depois dos 100 anos, o que é incrível."],
  ["them","Brilliant. I'll make the slides tonight, and you can write the script.","Ótimo. Eu faço os slides hoje à noite, e você escreve o roteiro."],
  ["me","Fine. Let's finish with the museum in Niterói**, whose** shape looks like a flying saucer.","Combinado. Vamos terminar com o museu de Niterói, cujo formato parece um disco voador."],
  ["them","Oh, my little cousin**, who** went there last year**,** was so disappointed. Not one alien!","Ah, a minha priminha, que foi lá no ano passado, ficou tão decepcionada. Nenhum ET!"],
  ["me","Poor thing! And who's going to do the talking on Monday?","Coitadinha! E quem vai falar na segunda-feira?"],
  ["them","Me, of course! I never stop talking in class**, which** our teacher mentions every week.","Eu, claro! Eu não paro de falar na aula, o que a nossa professora comenta toda semana."]];
 I.brk=[0,4,8];
 I.convQs=[
  ["What are you and Leo doing?",["Planning a talk about an architect.","Planning a trip to the capital.","Choosing a design for a new museum."],"gist","You choose Niemeyer and share the work for the presentation. ⟦Vocês escolhem o Niemeyer e dividem o trabalho da apresentação.⟧"],
  ["“He loved curves, which was unusual.” What was unusual?",["His taste in shapes.","His love of the sea.","His age at that time."],"paraphrase","Which comments on the whole idea: an architect who loved curves. ⟦Which comenta a ideia toda: um arquiteto que adorava curvas.⟧"],
  ["The uncle's kitchen has taken longer than a whole city.",["True","False","The text doesn't say"],"tfng","The city took less than four years. His kitchen started six years ago, and it isn't ready. ⟦A cidade levou menos de quatro anos. A cozinha começou há seis e ainda não está pronta.⟧"],
  ["Why wasn't Leo's cousin happy at the museum?",["The outside gave her the wrong idea.","The rooms were too dark and scary.","The exhibition about space was closed."],"inference","It looks like a flying saucer, so she expected aliens. ⟦O museu parece um disco voador, então ela esperava ver ETs.⟧"]];
 I.ans=[-1,3,6,10];
 I.text.body="Marta Vieira da Silva**, who** grew up in a small town in Alagoas**,** is often called the best female footballer of all time. As a girl, she played with boys**, which** wasn't easy in a place where many people thought football was only for men. At fourteen, she travelled to Rio de Janeiro**, where** a coach **whose** team needed new players gave her a chance. She has won FIFA's World Player award six times, and by 2023 she had scored more World Cup goals than any other player, men included. Today Marta**, whose** story has inspired girls all over the world**,** also speaks out for equal opportunities in sport.";
 I.text.pt="Marta Vieira da Silva, que cresceu numa cidade pequena de Alagoas, é muitas vezes chamada de a melhor jogadora de futebol de todos os tempos. Quando menina, jogava com os meninos, o que não era fácil num lugar onde muita gente achava que futebol era só para homens. Aos catorze anos, foi para o Rio de Janeiro, onde um técnico cujo time precisava de novas jogadoras lhe deu uma chance. Ela ganhou seis vezes o prêmio da FIFA de melhor jogadora do mundo e, até 2023, tinha marcado mais gols em Copas do Mundo do que qualquer outra pessoa, incluindo os homens. Hoje a Marta, cuja história inspira meninas do mundo todo, também defende oportunidades iguais no esporte.";
 I.textQs=[
  ["What is the main idea of the profile?",["How a girl from a small town became a legend.","Why people in Alagoas used to dislike football.","How a young player became a coach in Rio."],"gist","It tells Marta's story from her childhood to her records. ⟦O texto conta a história da Marta, da infância aos recordes.⟧"],
  ["“Gave her a chance” is closest to…",["let her show her talent","paid for her trip to Rio","made her the team captain"],"vocab","To give someone a chance is to let them try. ⟦Dar uma chance é deixar a pessoa tentar.⟧"],
  ["Why was it hard for Marta to play with boys?",["People felt the sport wasn't for girls.","The boys were much older and stronger.","Her family wanted her to study more."],"inference","Many people there thought football was only for men. ⟦Muita gente ali achava que futebol era só para homens.⟧"],
  ["What does “men included” tell us about her record?",["No man had scored more by then.","She has also played in men's teams.","Some men had scored as many goals."],"inference","The comparison is with every player, men and women. ⟦A comparação é com todos, homens e mulheres.⟧"],
  ["Marta was the first girl in her town to play football.",["The text doesn't say","True","False"],"tfng","She played with boys, but we don't know about other girls. ⟦Ela jogava com meninos, mas não sabemos de outras meninas.⟧"]];
 ["For extra information, use commas and who, never that.","A place needs where, between commas.","The wings are the plane's, so use whose. Who's means who is.","Which comments on the whole idea before the comma."].forEach(function(x,i){m.sit.turns[i][2]=x});
 m.sit.pic="🏛️🎤🛸";
 m.build=m.build.concat(["Her brother, who is a chef, never eats breakfast.","The hotel, whose garden is famous, is closed today."]);
 BD["Her brother, who is a chef, never eats breakfast."]="sslvoodvo|Say something surprising about a cook.|O irmão dela, que é chef, nunca toma café da manhã.";
 BD["The hotel, whose garden is famous, is closed today."]="sslsvavad|Tell a tourist some bad news.|O hotel, cujo jardim é famoso, está fechado hoje.";
 G[E].vis=G[E].vis.replace("extra information · take it out and the sentence still works","Take it out, and the sentence still works.");
 G[E]=Object.assign(G[E],{
  story:'You and Leo '+r("choose")+' Oscar Niemeyer'+y(", who")+' '+r("designed")+' many buildings in Brasília. He '+r("loved")+' curves'+y(", which")+' '+r("was")+' unusual then. The talk '+r("ends")+' with a museum'+y(", whose")+' shape '+r("looks")+' like a flying saucer.',
  leg:leg("Pink = the verbs in the story","Yellow = the comma and who, which or whose"),
  rule:"Put extra information between commas, with who, which, whose or where, never that.",
  uses:[{n:"Extra or necessary?",v:{two:[["extra","Niemeyer**, who** loved curves**,** …",1],["necessary","the man **who** lives next door",0]]},u:"Take the extra part out, and the sentence still works.",e:"The city**, which** [became] the capital in 1960**,** is beautiful."},
   {n:"whose + noun",v:{s:[["the museum","n"],[", whose","k"],["shape","n"]],note:"who’s = who is"},u:"Whose replaces his, her, its or their.",e:"My uncle**, whose** kitchen [has] no floor**,** [eats] out."},
   {n:"The whole idea",v:{s:[["He loved curves","n"],[", which","k"],["was unusual","v"]],ar:1,note:"✗ , what"},u:"A comma and which can comment on everything before them.",e:"He [worked] after he [turned] 100**, which** [is] amazing."}],
  form:["Niemeyer"+y(", who")+" was born in Rio"+y(",")+" …","extra information: commas","He loved curves"+y(", which")+" was unusual.","a comment on the whole idea"],
  ex:["Rio"+y(", where")+" he was born"+y(",")+" has some of his buildings.","The singer"+y(", whose")+" songs I love"+y(",")+" is coming to Rio."],
  pt:", que projetou = , who designed · , cujo formato = , whose shape · , o que é incrível = , which is amazing",
  bad:["He arrived late, what annoyed everyone.","He arrived late"+y(", which")+" annoyed everyone."],
  tip:'In Portuguese, “, o que é incrível” has o que, so Brazilians often say what. After a comma, English needs '+y("which")+': He won'+y(", which")+' is amazing.',
  qs:[["My great-aunt, ___ was a spy, never told anyone.",["who","that","which"]],["They arrived two hours early, ___ was a problem.",["which","what","that"]],["In the story, what was unusual?",["Niemeyer's love of curves.","The shape of the capital.","The end of Leo's talk."]]]});

 /* ---------- Lesson 2 · at the composer's house: preposition + whom / which ---------- */
 G[W]={
  story:'Mr Pratt '+r("shows")+' you a photo of the man '+y("with whom")+' Nora '+r("wrote")+' her first songs, and the piano '+y("on which")+' she '+r("composed")+'. The chair '+y("in which")+' she '+r("worked")+' '+r("is")+' a treasure. Sadly, you'+r("'re sitting")+' in it!',
  leg:leg("Pink = the verbs in the story","Yellow = preposition + whom or which"),
  vis:vis("Use whom for people and which for things after a preposition. Of whom and of which are for part of a group.",[["👤","with whom","the man with whom she wrote"],["🪑","in which","the chair in which she sat"],["👥","most of whom","fans, most of whom were young"]]),
  rule:"In formal English, put the preposition before whom for people or which for things.",
  uses:[{n:"Formal or with friends?",v:{two:[["formal","the man **with whom** she worked",1],["friends","the man she worked **with**",0]]},u:"The meaning is the same. With friends, the preposition goes last.",e:"The chair **in which** she [sat] is green."},
   {n:"whom or which?",v:{s:[["👤 to whom","k"],["📦 on which","k"]],note:"✗ with who, ✗ in that"},u:"After a preposition, never use who or that.",e:"The friend **to whom** I [wrote] never [answered]."},
   {n:"Part of a group",v:{s:[["1,000 letters","n"],[", most of which","k"],["she answered","v"]],ar:1},u:"Put some, most, none or a number before of whom or of which.",e:"I [have] three sisters, **two of whom** [are] pilots."}],
  form:["the man "+y("with whom")+" she worked","formal: preposition + whom or which","the man she worked "+y("with"),"with friends: the preposition goes last"],
  ex:["This is the desk "+y("at which")+" he wrote his letters.","She has five brothers, "+y("none of whom")+" can cook."],
  pt:"com quem = with whom · em que, na qual = in which · a maioria dos quais = most of whom, most of which",
  bad:["The friend with who I travelled is a doctor.","The friend "+y("with whom")+" I travelled is a doctor."],
  tip:'Portuguese always puts the preposition first: “a amiga com quem eu moro”. In English, that is formal. To a friend, say: the friend I live '+y("with")+'.',
  qs:[["The teacher to ___ I owe everything is retiring.",["whom","who","that"]],["We saw six flats, none of ___ had a balcony.",["which","them","that"]],["What is the problem in the story?",["You're in the wrong seat.","You've damaged the piano.","You've lost an old photo."]]]};

 /* ---------- Lesson 3 · forty words, no more: participle clauses ---------- */
 G[P]={
  story:y("Having retired")+' from his bakery, Walter '+r("started")+' free classes for teenagers. '+y("Not having")+' a classroom, he '+r("taught")+' them in his kitchen. '+y("Having finished")+' the course, two of them '+r("opened")+' a café.',
  leg:leg("Pink = the main verbs","Yellow = the participle clauses"),
  vis:vis("Having finished means after they finished. Not having means because he didn't have.",[["after","Having finished","the course, they opened…"],["because","Not having","a classroom, he taught…"]]),
  rule:"Having + past participle = this happened first. The -ing form = a reason or the same time.",
  uses:[{n:"First this, then that",v:{s:[["1 Having finished the course,","k"],["2 they opened a café","n"]],ar:1},u:"Use having + past participle for the first action.",e:"**Having lost** my keys, I [called] a neighbour."},
   {n:"The reason",v:{two:[["long","**Because I didn’t know** it, …",0],["short","**Not knowing** it, …",1]]},u:"Use -ing. For the negative, put not before it.",e:"**Not having** a classroom, he [taught] in his kitchen."},
   {n:"The same person",v:{s:[["Having retired,","k"],["Walter","n"],["taught them","v"]],note:"Who retired? Walter. Who taught them? Walter."},u:"Both parts need the same subject.",e:"**Walking** home, I [saw] a fox."}],
  form:[y("Having finished")+" dinner, we went out.","having + past participle",y("Not knowing")+" the way, we asked for help.","(not) + verb-ing"],
  ex:[y("Having read")+" the reviews, we chose another hotel.",y("Feeling")+" tired, I went to bed."],
  pt:"Tendo terminado, depois de terminar = Having finished · Por não ter, como não tinha = Not having",
  bad:["Having finish the course, she found a job.",y("Having finished")+" the course, she found a job."],
  tip:'Portuguese often uses an infinitive: “depois de terminar”, “por não ter”. English uses '+y("having finished")+' and '+y("not having")+'. These forms are common in texts, not in a chat.',
  qs:[["Having ___ the film twice, I know every line.",["seen","saw","see"]],["Not ___ to be late, she took a taxi.",["wanting","want","wanted"]],["In the story, why did Walter teach in his kitchen?",["He had no other place for it.","He wanted to save on electricity.","He was making lunch for his family."]]]};

 /* ---------- Lesson 4 · a profile for the newsletter: verb, noun and preposition, and the mini-test of the module ---------- */
 Object.assign(I.l4,{
  sit:{t:"A profile for the newsletter",en:"You offered to write about someone you admire for your neighbourhood newsletter. The editor, Ms Reid, helps you to plan the text. Then you do a mini-test about this module.",pt:"Você se ofereceu para escrever sobre alguém que admira no jornalzinho do bairro. A editora, Ms Reid, ajuda a planejar o texto. Depois você faz um mini-teste sobre este módulo.",pic:"📰🥁👩‍🏫"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
  warm:[
   ["Having ___ his homework, Davi went out to play.",["done","did","doing"],"recall","After having, use the participle: done. ⟦Depois de having, use o particípio: done.⟧"],
   ["___ a good seat, I could see the whole stage.",["Having","Have","Had"],"recall","For the reason, use the -ing form: because I had a good seat. ⟦Para o motivo, use a forma com -ing: como eu tinha um bom lugar.⟧"],
   ["Not ___ to disturb anyone, we whispered.",["wanting","want","wanted"],"recall","The negative is not + -ing. ⟦A negativa é not + -ing.⟧"],
   ["Having walked for six hours, ___.",["they took off their boots","their boots were dirty","it was nice to sit down"],"recall","They walked, so they must be the subject of the next part. ⟦Quem andou foram eles, então o sujeito da outra parte é they.⟧"]],
  conv:[
   ["them","Thanks for offering to write the profile! Who have you chosen?","Obrigada por se oferecer para escrever o perfil! Quem você escolheu?"],
   ["me","My old music teacher, Mrs Costa, who started a free band for local kids.","A minha antiga professora de música, a Mrs Costa, que criou uma banda gratuita para as crianças do bairro."],
   ["them","Lovely. What's her **approach to** teaching?","Que lindo. Qual é a abordagem dela no ensino?"],
   ["me","She puts a lot of **emphasis on** confidence. I was a terrible drummer, and she called me “original”.","Ela dá muita ênfase à confiança. Eu era um desastre na bateria, e ela dizia que eu era “original”."],
   ["them","Ha ha! Now let's **discuss** the structure. Have you done any research?","Haha! Agora vamos discutir a estrutura. Você fez alguma pesquisa?"],
   ["me","Yes. She grew up in a small town with a **lack of** music schools, so she learned from the radio.","Fiz. Ela cresceu numa cidade pequena onde faltavam escolas de música, então aprendeu com o rádio."],
   ["them","What a great detail! And who pays for the band?","Que detalhe ótimo! E quem paga a banda?"],
   ["me","It **relies on** donations. She's **applied for** a grant, but the council hasn't made a **decision about** it yet.","Ela depende de doações. A professora pediu uma verba, mas a prefeitura ainda não tomou uma decisão sobre isso."],
   ["them","Then mention it! Our readers are generous people.","Então mencione isso! Os nossos leitores são generosos."],
   ["me","Good idea. I'll end with her **impact on** the students, two of whom play in an orchestra now.","Boa ideia. Vou terminar com o impacto dela nos alunos, dois dos quais tocam numa orquestra hoje."],
   ["them","Wonderful! And you? Do you still play the drums?","Que maravilha! E você? Ainda toca bateria?"],
   ["me","Only when my neighbours are away. We had a long **discussion about** it!","Só quando os meus vizinhos viajam. Tivemos uma longa discussão sobre isso!"],
   ["them","I can imagine! Well, enjoy writing. It's a much quieter hobby.","Imagino! Bom, divirta-se escrevendo. É um hobby bem mais silencioso."]],
  brk:[0,4,9],
  convQs:[
   ["What are you and Ms Reid doing?",["Preparing a text about a teacher.","Preparing a concert for the area.","Preparing a lesson for young kids."],"gist","You plan a profile of Mrs Costa for the newsletter. ⟦Vocês planejam um perfil da Mrs Costa para o jornalzinho.⟧"],
   ["Why did Mrs Costa call you “original”?",["She wanted you to keep believing.","She had never heard such good drums.","She thought you wrote unusual songs."],"inference","You played badly, but she cares about confidence. ⟦Você tocava mal, mas ela se preocupa com a confiança.⟧"],
   ["Why does Ms Reid want you to write about the money?",["People may decide to help the band.","The council may give a faster answer.","Parents may want to pay for lessons."],"inference","The band needs donations, and the readers are generous. ⟦A banda precisa de doações, e os leitores são generosos.⟧"],
   ["You stopped playing because of your neighbours.",["False","True","The text doesn't say"],"tfng","You still play, but only when they are away. ⟦Você ainda toca, mas só quando eles viajam.⟧"]],
  ans:[-1,3,8,11],
  nuT:V,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],nuEx:{},
  prodIntro:["Write three parts: the person's approach, the person's story and the impact on other people.","Escreva três partes: a abordagem da pessoa, a história dela e o impacto nas outras pessoas."],prodDone:["Real task: write a short profile","Tarefa real: escrever um perfil curto"],
  prod:[
   ["Who the person is and what is important to them, with approach to, emphasis on or interest in","Quem é a pessoa e o que é importante para ela, com approach to, emphasis on ou interest in","Mrs Costa, who taught me music, has a relaxed approach to teaching.","long"],
   ["Their story, with apply for, rely on, a lack of or a decision about","A história, com apply for, rely on, a lack of ou a decision about","Despite a lack of money, she applied for a grant and started a free band.","long"],
   ["What they changed, with an impact on, an influence on or a solution to","O que a pessoa mudou, com an impact on, an influence on ou a solution to","She has had a huge impact on our neighbourhood, and on me too.","long"]],
  need:[
   ["\\b(approach|attitude|dedication|commitment)\\s+to\\b|\\bemphasis\\s+on\\b|\\binterest\\s+in\\b|\\b(passion|respect|love|talent)\\s+for\\b|\\bfocus(es)?\\s+on\\b","Use a noun and its preposition: She has a relaxed approach to teaching.","Use um substantivo com a preposição dele: She has a relaxed approach to teaching."],
   ["\\bappl(y|ies|ied|ying)\\s+for\\b|\\brel(y|ies|ied|ying)\\s+on\\b|\\black\\s+of\\b|\\bdecision\\s+(about|on)\\b|\\bconsist(s|ed)?\\s+of\\b|\\brespond(s|ed)?\\s+to\\b|\\bbased\\s+on\\b|\\b(reason|need)\\s+for\\b|\\bresearch\\s+(into|on)\\b|\\bdiscuss(es|ed)?\\b","Use one of these: apply for, rely on, a lack of, a decision about.","Use uma destas: apply for, rely on, a lack of, a decision about."],
   ["\\b(impact|influence|effect)\\s+on\\b|\\b(solution|answer|contribution|difference)\\s+to\\b|\\b(change|increase|improvement)\\s+in\\b","Use a noun and its preposition: a huge impact on our neighbourhood.","Use um substantivo com a preposição dele: a huge impact on our neighbourhood."]],
  checks:[
   ["\\bdiscuss(es|ed|ing)?\\s+about\\b","The verb discuss has no preposition: We discussed the plan.","O verbo discuss não tem preposição: We discussed the plan."],
   ["\\b(impact|influence|effect|emphasis)\\s+(in|of|to|at)\\s+(the|my|our|his|her|their|your|me|us|people|kids|children|confidence)\\b","Say an impact on, an influence on, emphasis on.","Diga an impact on, an influence on, emphasis on."],
   ["\\b(rel(y|ies|ied)|depend(s|ed)?)\\s+(of|in)\\b","Say rely on and depend on.","Diga rely on e depend on."],
   ["\\bconsist(s|ed)?\\s+(in|on)\\b","Say consist of: The band consists of twelve kids.","Diga consist of: The band consists of twelve kids."],
   ["\\ba\\s+(\\w+\\s+)?research\\b(?!\\s+(project|group|centre|center|team|paper|trip|job))|\\bresearches\\b(?=\\s+(about|into|on))","Research has no a and no plural: She did research into old songs.","Research não leva a nem plural: She did research into old songs."],
   [",\\s*that\\s+(is|was|taught|works|worked|lives|lived|has|had)\\b","After a comma, use who or which, never that.","Depois da vírgula, use who ou which, nunca that."]],
  pracLabel:"Mini-test",
  prac:[
   ["We spent an hour ___ the colour of the door.",["discussing","discussing about","discussing on"],"grammar","The verb discuss goes straight to the object. ⟦O verbo discuss vai direto ao objeto.⟧"],
   ["Is there an easy answer ___ this question?",["to","of","at"],"grammar","The verb has no preposition, but the noun does: an answer to. ⟦O verbo answer não tem preposição, mas o substantivo tem: an answer to.⟧"],
   ["My sister has applied ___ a place on a cooking show.",["for","to","at"],"grammar","You apply for the thing you want. ⟦Use apply for com a coisa que você quer conseguir.⟧"],
   ["I need to make a decision ___ my job.",["about","of","at"],"grammar","Say make a decision, and then about. ⟦Diga make a decision (tomar uma decisão), seguido de about.⟧"],
   ["He's doing ___ into the history of football.",["research","a research","researches"],"grammar","You can't count research, so there is no a and no plural. ⟦Research é incontável: não leva a nem plural.⟧"],
   ["The drummer, ___ sticks broke, used two spoons.",["whose","who's","which"],"grammar","The sticks are the drummer's, so use whose. ⟦As baquetas são do baterista, então use whose.⟧"],
   ["She wrote forty songs, only two of ___ became famous.",["which","them","that"],"grammar","Songs are things, and of comes before. Use which. ⟦São coisas, e antes vem of. Use which.⟧"],
   ["___ the guitar for years, Rita formed her own band.",["Having played","Have played","Having play"],"grammar","First she played, and then she formed a band. ⟦Primeiro ela tocou, depois formou a banda.⟧"]],
  cans:[["I can describe someone's way of working: She has a relaxed approach to teaching.","Eu sei descrever o jeito de alguém trabalhar: She has a relaxed approach to teaching."],["I can use the verb and the noun: We discussed it. We had a discussion about it.","Eu sei usar o verbo e o substantivo: We discussed it. We had a discussion about it."],["I can write a short profile of a person I admire.","Eu sei escrever um perfil curto de uma pessoa que admiro."]]});
 I.l4.nuEx[V]=["She puts a lot of emphasis on confidence.","Now let's discuss the structure.","It relies on donations.","We had a long discussion about it!"];
 Object.assign(G[V],{
  story:'You'+r("'re planning")+' a profile of Mrs Costa. Her '+y("approach to")+' teaching '+r("is")+' relaxed, with a lot of '+y("emphasis on")+' confidence. Her band '+y("relies on")+' donations. You and Ms Reid '+y("discuss")+' the structure, and then you '+r("talk")+' about your drums.',
  leg:leg("Pink = the other verbs in the story","Yellow = the point of this lesson"),
  vis:vis("The verb discuss has no preposition. The noun discussion takes about. The verb rely takes on.",[["verb","discuss","the plan"],["noun","a discussion about","the plan"],["verb","rely on","donations"]]),
  rule:"Some verbs take no preposition, but their nouns do. Other verbs always have one.",
  uses:[{n:"Verb: no preposition",v:{s:[["discuss","v"],["enter","v"],["answer","v"],["reach","v"]],note:"✗ discuss about, ✗ enter in"},u:"These verbs go straight to the object.",e:"Let’s [discuss] the structure."},
   {n:"Noun + preposition",v:{s:[["a discussion","n"],["about","k"],["an answer","n"],["to","k"]],note:"a lack of, an impact on, an approach to"},u:"The noun needs a preposition. Learn the two together.",e:"She [had] a big **impact on** me."},
   {n:"Verb + preposition",v:{s:[["rely","v"],["on","k"],["apply","v"],["for","k"]],note:"consist of, respond to, be based on"},u:"These verbs always have the same preposition.",e:"She[’s applied] **for** a grant."}],
  form:["We "+y("discussed")+" the plan.","verb + object","We had a "+y("discussion about")+" the plan.","noun + preposition"],
  ex:["The band "+y("consists of")+" twelve kids.","There's a "+y("lack of")+" music schools here."],
  pt:"discutir sobre o plano = discuss the plan · uma discussão sobre o plano = a discussion about the plan",
  tip:'In Portuguese, you can say “discutir sobre”. In English, only the noun has a preposition: We '+y("discussed")+' it. We had a '+y("discussion about")+' it.',
  qs:[["They ___ the house through a window.",["entered","entered in","entered to"]],["What's your approach ___ saving money?",["to","of","at"]],["In the story, what matters most to Mrs Costa?",["That her students feel confident.","That her students play perfectly.","That her students pay for lessons."]]]});

 /* ---------- lesson games ---------- */
 LESSON_GAME[id]=["commas","race","hoops","bridgecar"];
 /* a discussion of the budget is right too */
 var fxD=function(x){return x==="We had a long discussion ___ the budget.|about|of|with"?"We had a long discussion ___ the budget.|about|to|at":x};
 [1,2,3,4].forEach(function(n){var S=LSNX[n]&&LSNX[n][id];if(S)S.q=S.q.map(fxD)});Object.keys(BK[id]).forEach(function(k){BK[id][k]=BK[id][k].map(fxD)});
 /* “There's a lack in music schools” is possible English in another context */
 [1,2,3,4].forEach(function(n){var S=LSNX[n]&&LSNX[n][id];if(S)S.z=S.z.filter(function(x){return x.indexOf("There's a lack in music schools")<0})});
 if(ZAPX[id])ZAPX[id]=ZAPX[id].filter(function(x){return x.indexOf("There's a lack in music schools")<0});
})();
