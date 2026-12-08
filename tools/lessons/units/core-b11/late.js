/* b1-1 Life changes: L1 used to · L2 for / since + present perfect or past simple? · L3 present perfect continuous */
(function(){
 var ID="b1-1",I=INPUT2[ID],U="Used to",F="For / since + present perfect or past simple?",C="Present perfect continuous: How long have you been…?",m=mod(ID),
  Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 m.g="Used to · for / since + present perfect × past simple · present perfect continuous";

 /* ---------- the guide ---------- */
 GRMOVE(ID,U,0);
 GRSET(ID,U,{
  use:"Use used to + verb for past habits and past states that are not true now. After did and didn't, write use to, with no -d.",
  pt:"Use used to + verbo para hábitos e situações do passado que não são mais verdade: eu morava, eu costumava jogar, eu tinha. Depois de did e didn't, escreva use to, sem o d. Na fala, used to e use to têm o mesmo som: /ˈjuːstə/.",
  form:[["Old habit","I used to skip classes."],["Old state","This shop used to be a cinema."],["−","I didn't use to like vegetables."],["?","Did you use to have long hair?"],["Say it","Used to and use to sound the same: /ˈjuːstə/. The s sounds like the s in see."]],
  ex:["We used to live near the sea, but now we live in the city.","Did your parents use to take you to school? — No, I used to walk."],
  bad:["I use to play tennis when I was young.","I used to play tennis when I was young."]});
 USES[ID][0][2]=["After **did** and **didn't**, write **use to**, with no -d.",["I **didn't use to** like coffee.","**Did** you **use to** live here?"]];
 GRSET(ID,F,{
  use:"Use the past simple when the time is finished. Use the present perfect with for or since when something started in the past and is still true now.",
  pt:"Moro aqui há três anos é I've lived here for three years, e nunca I live here for three years. Use o present perfect quando algo começou no passado e continua até agora. Use o past simple quando já terminou ou quando você diz a data: I moved in 2022.",
  form:[["for + a period","I've been a teacher for two years."],["since + the start","I've lived here since 2019."],["Finished","I worked at a bank for two years. I left in May."],["Question","How long have you known Carla?"]],
  ex:["I've always lived in this street.","She's had that car for ten years, and it still works."],
  bad:["I live here for five years.","I've lived here for five years."]});
 GRSET(ID,C,{
  use:"Use have or has been + -ing for an activity that started in the past and is still going on. Use it too for an activity that has just stopped when you can see the result. Verbs such as know, like and have don't take -ing here.",
  pt:"Em português, dizemos no presente: estudo inglês desde 2020, estou esperando há uma hora. Em inglês, a atividade que começou no passado e continua pede have ou has been + -ing: I've been studying English since 2020. Com know, like e have, use o present perfect simples: I've known her for years.",
  form:[["+","She's been working all day."],["−","I haven't been sleeping well."],["?","How long have you been waiting?"],["Result now","I'm tired because I've been running."],["know, like, have","I've known her for years."]],
  ex:["I've been studying English since 2020.","It's been raining since this morning."],
  bad:["I'm studying English since 2020.","I've been studying English since 2020."]});
 GX[ID][2]={tips:["Build it in three steps: have or has, then been, then the verb with -ing.","Ask How long have you been…? to start a conversation.","Know, like and have don't take -ing here: I've had this bike for years."],
  tl:[["Estudo inglês há dois anos.","I've been studying English for two years."],["Faz tempo que você está esperando?","Have you been waiting long?"]],
  note:"Portuguese uses the present for an activity that started in the past and continues. English needs have been + -ing."};
 HLT[ID][2]=["Estudo,há|'ve been studying,for","está esperando|been waiting"];
 HOOK[ID][2]="It started in the past and it's still going on? HAVE BEEN + -ING.";
 GSLX[ID]=[null,GSLX[ID][0]];
 GXWHY[ID][2]={x:["I'm studying English since 2020","How long are you waiting?"],pt:["[Estudo] inglês [desde] 2020.","[Há quanto tempo] você [está esperando]?"],en:["I['ve been studying] English [since] 2020.","[How long] have you [been waiting]?"],tip:"It started in the past and it's still going on = have been + -ing."};
 GR[ID].qc=[
  ["She ___ bite her nails, but she stopped.",["used to","use to","was used to"],"It's an old habit that is over, so say used to + verb."],
  ["___ your parents use to live in this street?",["Did","Do","Were"],"Used to is about the past, so the question starts with did: Did they use to…?"],
  ["I ___ my wallet last night.",["lost","have lost","lose"],"Last night is a finished time, so use the past simple."],
  ["We ___ neighbours since 2018.",["have been","are","were"],"It started in 2018 and it's still true, so use the present perfect."],
  ["I ___ for the bus since eight o'clock.",["'ve been waiting","'m waiting","wait"],"It started at eight and it's still going on, so use have been + -ing."]];

 /* ---------- slides ---------- */
 Object.assign(GSL[ID][U],{
  story:'Daniel '+R("is")+' a chef now. But he '+Y("used to burn")+' everything, even toast! He '+Y("didn't use to cook")+' at all, so his neighbour '+Y("used to cook")+' for him. Then he '+R("took")+' a course and '+R("fell")+' in love with it.',
  leg:leg("Pink = the other verbs in the story","Yellow = old habits, over now: used to"),
  tl:{aria:"Timeline: an old habit that is over, then a cooking course, and cooking every day now",real:[{x:450,t:"2024",lab:"took",rest:" a course",sub:"became a chef"}],spans:[{x1:50,x2:250}],ghost:[],
   boxes:[{x1:8,x2:300,to:150,l:['He <tspan class="gsy">used to burn</tspan>','everything!']},{x1:330,x2:632,to:575,l:['Now he <tspan class="gsr">cooks</tspan>','every day.']}],arrow:null,now:575},
  vrows:[{t:"before",k:"real",tx:'He '+Y("used to burn")+' everything.',im:'He '+Y("didn't use to cook")+' at all.'},{t:"2024",k:"real",tx:'He '+R("took")+' a course and '+R("became")+' a chef.'}],
  vnow:'He '+R("cooks")+' every day.',
  rule:"Use used to + verb for a past habit or state that is not true now.",
  uses:[
   {n:"An old habit",v:{t:{r:[[30,150,5]],tx:[[90,28,"again and again","cu-ty"],[262,30,"✗ now","cu-tm"]],now:230}},u:"You did it again and again. You don’t do it now.",e:"You [used to hide] from the sports teacher!"},
   {n:"An old state",v:{two:[["before","blue hair",1],["now","brown hair",0]]},u:"It was true for a long time. It isn’t true now.",e:"You [used to have] blue hair!"},
   {alt:1,n:"Negatives and questions",v:{two:[["−","I didn’t **use to**…",1],["?","Did you **use to**…?",1]]},u:"After did and didn’t, write use to, with no -d.",e:"[Did] you [use to eat] out every day?"}],
  form:['You '+Y("used to hate")+' sport.',"an old habit or state, over now",'I '+Y("didn't use to cook")+'.',"negative: didn't + use to"],
  ex:['She '+Y("used to look")+' like a rock star.','I '+Y("didn't use to like")+' vegetables.'],
  pt:"Eu tinha cabelo azul = I used to have blue hair · Eu não cozinhava = I didn't use to cook",
  bad:["I use to play tennis when I was young.",'I '+Y("used to")+' play tennis when I was young.'],
  tip:'Used to is only for the past. For a habit now, say '+R("usually")+': I '+Y("used to drive")+' to work, but now I '+R("usually walk")+'.',
  qs:[["My grandad ___ work on a farm, but he's a baker now.",["used to","use to","was used to"]],["___ you use to play the guitar at school?",["Did","Were","Used"]],["Daniel: “I didn't use to cook at all.” What's true now?",["He cooks for a living.","He still doesn't cook.","His neighbour cooks for him."]]]});
 Object.assign(GSL[ID][F],{
  story:'Grandma '+R("lived")+' in Porto Alegre for six years. In 1981, she '+R("moved")+' to this house, and she'+Y("'s lived")+' here '+Y("since")+' then. And Chico the parrot? She'+Y("'s had")+' him '+Y("for")+' about forty years!',
  leg:leg("Pink = finished: past simple","Yellow = still true now: present perfect + for / since"),
  tl:{aria:"Timeline: Grandma moved in 1981 and still lives there. Chico arrived in 1985 and is still with her.",
   real:[{x:138,t:"1981",lab:"moved",rest:" here",sub:"past simple"},{x:400,t:"1985",lab:"got",rest:" a parrot",sub:"past simple"}],
   spans:[{x1:138,x2:575,y:118,w:7},{x1:400,x2:575,y:130,w:7}],ghost:[],
   boxes:[{x1:8,x2:300,to:138,l:['She<tspan class="gsy">\'s lived</tspan> here','<tspan class="gsy">since</tspan> 1981.']},{x1:318,x2:632,to:400,l:['She<tspan class="gsy">\'s had</tspan> Chico','<tspan class="gsy">for</tspan> forty years.']}],arrow:null,now:575},
  vrows:[{t:"1981",k:"real",tx:'Grandma '+R("moved")+' to this house.',im:'She'+Y("'s lived")+' here '+Y("since")+' 1981.'},{t:"1985",k:"real",tx:'She '+R("got")+' a parrot, Chico.',im:'She'+Y("'s had")+' him '+Y("for")+' forty years.'}],
  vnow:"She still lives here, and she still has Chico.",
  rule:"Is it still true now? Use the present perfect. Is it finished? Use the past simple.",
  uses:[
   {n:"Still true now",v:{t:{sp:[[90,230,"still true","y"]],d:[[90,"start","o",72]]}},u:"It started in the past and continues. Use the present perfect.",e:"We[’ve lived] in this house **since** 1981."},
   {n:"For or since?",v:{two:[["a period","**for** forty years",1],["the start","**since** 1985",1]]},u:"For tells how long. Since tells when it started.",e:"I[’ve had] him **for** about forty years."},
   {alt:1,n:"Finished",v:{t:{sp:[[40,150,"thirty years","g"]],tx:[[195,30,"over","cu-tm"]]}},u:"It’s over, or you say when. Use the past simple.",e:"I [taught] maths for thirty years. I [retired] in 2005."}],
  form:['She '+R("moved")+' here in 1981.',"finished: past simple",'She'+Y("'s lived")+' here since 1981.',"still true: present perfect"],
  ex:['I'+Y("'ve had")+' this watch '+Y("since")+' my birthday.','He'+Y("'s been")+' a chef '+Y("for")+' two years.'],
  pt:"Moro aqui há 3 anos = I've lived here for 3 years · Moro aqui desde 2021 = I've lived here since 2021",
  bad:["I live in this house for five years.",'I'+Y("'ve lived")+' in this house for five years.'],
  tip:'Portuguese says “moro aqui há cinco anos”, in the present. English looks back to the start, so use '+Y("have + participle")+': I'+Y("'ve lived")+' here for five years.',
  qs:[["We ___ to this house in 1981.",["moved","have moved","move"]],["I haven't seen my cousin ___ her wedding.",["since","for","from"]],["Does Grandma still have Chico?",["Yes. She's had him for years.","No. She had him for years.","No. Her sister has him now."]]]});
 Object.assign(GSL[ID][C],{
  story:'Carla '+R("found")+' the school photos on Monday, and she'+Y("'s been thinking")+' about you all week. You '+R("call")+' her today, but there '+R("is")+' a lot of noise. The dog next door '+Y("has been barking")+' since six o\'clock!',
  leg:leg("Pink = the other verbs in the story","Yellow = still going on: have been + -ing"),
  tl:{aria:"Timeline: two activities that started in the past and are still going on now",
   real:[{x:140,t:"Monday",lab:"found",rest:" the photos",sub:"Carla"},{x:420,t:"6 a.m.",lab:"started",rest:" barking",sub:"the dog"}],
   spans:[{x1:140,x2:575,y:118,w:7},{x1:420,x2:575,y:130,w:7}],ghost:[],
   boxes:[{x1:8,x2:290,to:140,l:['She<tspan class="gsy">\'s been thinking</tspan>','about you all week.']},{x1:306,x2:634,to:420,l:['It<tspan class="gsy">\'s been barking</tspan>',"since six o'clock."]}],arrow:null,now:575},
  vrows:[{t:"Monday",k:"real",tx:'Carla '+R("found")+' the school photos.',im:'She'+Y("'s been thinking")+' about you all week.'},{t:"6 a.m.",k:"real",tx:'The dog '+R("started")+' barking.',im:'It'+Y("'s been barking")+' since six o\'clock.'}],
  vnow:"She's still thinking about you, and the dog is still barking!",
  rule:"Use have or has been + -ing for an activity that started in the past and is still going on.",
  uses:[
   {n:"Still going on",v:{t:{sp:[[80,230,"been running","y"]],d:[[80,"start","o",72]]}},u:"It started in the past and it isn’t finished.",e:"I[’ve been running] **for** two years."},
   {n:"You see the result",v:{s:[["been running","v"],["red face","k"]],ar:1},u:"It has just stopped, and you can see the result.",e:"Your face is red. [Have] you [been running]?"},
   {alt:1,n:"know, like, have",v:{two:[["✗","I’ve been knowing her",0],["✓","I**’ve known** her",1]]},u:"These verbs are states. Use the present perfect, with no -ing.",e:"I[’ve had] the same shoes since then."}],
  form:['I'+Y("'ve been running")+' a lot.',"have or has + been + -ing",'How long '+Y("have")+' you '+Y("been running")+'?',"question: How long + have + you + been + -ing"],
  ex:['It'+Y("'s been raining")+' since this morning.','She'+Y("'s been working")+' as a lawyer for four years.'],
  pt:"Estudo inglês há seis meses = I've been studying English for six months",
  bad:["I'm studying English for six months now.",'I'+Y("'ve been studying")+' English for six months now.'],
  tip:'It started six months ago and it continues. Use '+Y("have")+' or '+Y("has")+', then '+Y("been")+', then the verb with '+Y("-ing")+': I'+Y("'ve been studying")+' English for six months.',
  qs:[["It ___ since breakfast. Take an umbrella!",["has been raining","is raining","rains"]],["How long have you ___ waiting?",["been","be","being"]],["Is the dog next door still barking?",["Yes. It started at six.","No. It stopped at six.","No. It barked for six hours."]]]});

 /* ---------- Lesson 1: an old friend, used to ---------- */
 I.grN=1;
 m.sit.en="You meet Daniel, an old school friend, in the street. A lot has changed!";m.sit.pt="Você encontra na rua o Daniel, um velho amigo da escola. Muita coisa mudou!";
 I.conv=[
  ["them","No way! Is that really you? You **used to have** blue hair!","Não acredito! É você mesmo? Você tinha cabelo azul!"],
  ["me","Daniel! Long time no see! I'm too old for blue hair now. Are you still at the bank?","Daniel! Quanto tempo! Já passei da idade de ter cabelo azul. Você ainda está no banco?"],
  ["them","No, I left two years ago. I live in Curitiba now, and I'm a chef!","Não, saí há dois anos. Agora moro em Curitiba e sou chef!"],
  ["me","A chef? Seriously? You **used to burn** everything! Even toast!","Chef? Sério? Você queimava tudo! Até torrada!"],
  ["them","I know! I **didn't use to cook** at all. Then I took a course and fell in love with it.","Eu sei! Eu não cozinhava nada. Aí fiz um curso e me apaixonei."],
  ["me","That's amazing! So before that, **did** you **use to eat** out every day?","Que incrível! Então, antes disso, você comia fora todo dia?"],
  ["them","No, my neighbour **used to cook** for me. She felt sorry for me! Now I make her lunch every Sunday.","Não, a minha vizinha cozinhava para mim. Ela tinha pena de mim! Agora eu faço o almoço dela todo domingo."],
  ["me","That's so kind! I have news too. I've run three half marathons!","Que gentileza! Eu também tenho novidade. Já corri três meias maratonas!"],
  ["them","You? Running? You **used to hide** from the sports teacher!","Você? Correndo? Você se escondia do professor de educação física!"],
  ["me","People change! And Carla? She **used to look like** a rock star.","As pessoas mudam! E a Carla? Ela parecia uma estrela do rock."],
  ["them","She's a lawyer now! She wears grey suits, but she still has the big black boots. Here's her number.","Agora ela é advogada! Usa terno cinza, mas ainda tem as botas pretas enormes. Aqui está o número dela."],
  ["me","Thanks, I'll call her! And let's keep in touch this time!","Valeu, vou ligar para ela! E vamos manter contato desta vez!"]];
 I.brk=[0,4,7];
 I.convQs=[
  ["What is the conversation mainly about?",["How old friends have changed.","Why Daniel left his home town.","A plan to visit Daniel's restaurant."],"gist","They compare the past with now: Daniel's job, your running and Carla's clothes. ⟦Vocês comparam o passado com o presente.⟧"],
  ["Why is it hard to believe that Daniel is a chef?",["He was a terrible cook.","He loved his job at the bank.","He never liked restaurants."],"inference","“You used to burn everything! Even toast!” means he couldn't cook in the past. ⟦Antes ele não sabia cozinhar.⟧"],
  ["What is different between Daniel and his neighbour now?",["He's the one who cooks.","They work in the same kitchen.","She lives in another city."],"paraphrase","His neighbour used to cook for him. Now he makes lunch for her on Sundays. ⟦Antes ela cozinhava para ele. Agora é o contrário.⟧"],
  ["What does Daniel say about Carla?",["Her style has changed, but not completely.","She looks the same as she did at school.","She plays in a rock band at weekends."],"inference","She wears suits for work now, but she still has the boots. ⟦Ela usa terno, mas ainda tem as botas.⟧"]];
 I.ans=[-1,3,6,10];
 I.text.body="I moved to Lisbon from São Paulo ten years ago, and my life is completely different now. In Brazil I **used to work** in an office, and I **used to spend** two hours a day in traffic. Now I have a small bike-tour business, and I cycle to work along the river. I **didn't use to worry** about accents. I spoke Portuguese, right? Well, the Lisbon accent was a real shock at first! I've made some wonderful friends here, but I still miss my family. We **used to have** lunch together every Sunday. People often ask me about regrets. I don't have any. The first year was hard, but it taught me that it's never too late to start again.";
 I.text.pt="Eu me mudei de São Paulo para Lisboa há dez anos, e a minha vida é completamente diferente agora. No Brasil, eu trabalhava num escritório e passava duas horas por dia no trânsito. Agora tenho uma pequena empresa de passeios de bicicleta e vou pedalando para o trabalho pela beira do rio. Eu não me preocupava com sotaques. Eu falava português, certo? Bom, o sotaque de Lisboa foi um choque no começo! Fiz amigos maravilhosos aqui, mas ainda sinto falta da minha família. A gente almoçava junto todo domingo. As pessoas sempre me perguntam se me arrependo. Não me arrependo de nada. O primeiro ano foi difícil, mas me ensinou que nunca é tarde para recomeçar.";
 I.textQs=[
  ["What is the blog post mainly about?",["Life before and after a move abroad.","How to run a bike-tour business in Lisbon.","Why the writer misses home and family so much."],"gist","The writer compares life before and after the move. ⟦Antes e depois da mudança.⟧"],
  ["The writer still works in an office.",["False","True","The text doesn't say"],"tfng","“I used to work in an office” is about the past. Now the writer has a bike-tour business. ⟦Trabalhava antes. Agora não trabalha mais.⟧"],
  ["Why does the writer say “I spoke Portuguese, right?”",["The language seemed easy before the move.","Nobody in Lisbon understood Portuguese.","The writer wanted to teach Portuguese there."],"inference","The writer didn't expect any problem with the language. Then the accent was a shock. ⟦Parecia que a língua ia ser fácil.⟧"],
  ["The writer's friends in Lisbon are Brazilian.",["The text doesn't say","True","False"],"tfng","The writer has made wonderful friends in Lisbon, but the text doesn't say where they are from. ⟦O texto não diz de onde são os amigos.⟧"],
  ["How does the writer feel about the decision to move?",["Happy with it, although the start was difficult.","Sorry about it, because the first year was hard.","Unsure about it, because people often ask."],"feeling","The writer has no regrets and says it's never too late to start again. ⟦A pessoa não se arrepende.⟧"]];
 m.build=["We used to live near the sea.","I didn't use to like vegetables.","Did you use to share a bedroom?","My grandad used to drive a taxi."];

 /* ---------- Lesson 2: old photos with Grandma, for / since ---------- */
 I.l2={who:"Grandmother",name:"Grandma Rose",
  sit:{t:"Old photos with Grandma",en:"You visit your grandmother. She shows you some old photos and tells you about her life.",pt:"Você visita a sua avó. Ela mostra fotos antigas e conta sobre a vida dela.",pic:"👵📷🦜"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["My dad ___ have a motorbike, but he sold it.",["used to","use to","was used to"],"recall","He doesn't have it now, so say used to + verb. ⟦Ele tinha uma moto e não tem mais.⟧"],
   ["___ you use to share a room with your sister?",["Did","Have","Were"],"recall","Questions with use to start with did. ⟦A pergunta começa com did.⟧"],
   ["We ___ to eat fish, but now we love it.",["didn't use","don't use","not used"],"recall","It's about the past, so use didn't. After didn't, write use to with no -d. ⟦Depois de didn't, use to fica sem o d.⟧"],
   ["Which sentence is right?",["I usually walk to work these days.","I use to walk to work these days.","I used to walking to work before."],"recall","Used to is only for the past. For a habit now, say usually. ⟦Para um hábito de agora, use usually.⟧"]],
  conv:[
   ["them","Look at this photo! That's our old flat in Porto Alegre. We **lived** there **for** six years.","Olha esta foto! É o nosso antigo apartamento em Porto Alegre. Moramos lá por seis anos."],
   ["me","It looks lovely! When **did** you **move** here?","Parece lindo! Quando vocês se mudaram para cá?"],
   ["them","In 1981. We**'ve lived** in this house **since** then.","Em 1981. Moramos nesta casa desde então."],
   ["me","That's more than forty years! **Have** you always **liked** it here?","São mais de quarenta anos! Você sempre gostou daqui?"],
   ["them","Always! I**'ve** never **wanted** to live anywhere else.","Sempre! Nunca quis morar em outro lugar."],
   ["me","And who's this woman in front of the board? She looks very serious!","E quem é esta mulher em frente à lousa? Parece muito séria!"],
   ["them","That's me! I **taught** maths **for** thirty years. I **retired** in 2005.","Sou eu! Dei aula de matemática por trinta anos. Eu me aposentei em 2005."],
   ["me","Maths? I didn't know that! I**'ve been** terrible at maths **since** primary school.","Matemática? Eu não sabia! Sou péssimo(a) em matemática desde o ensino fundamental."],
   ["them","Oh, I know! Your mum used to call me every night for help with your homework.","Ah, eu sei! Sua mãe me ligava toda noite pedindo ajuda com a sua lição de casa."],
   ["me","Ha ha! And here you've got a parrot on your shoulder!","Haha! E aqui você está com um papagaio no ombro!"],
   ["them","That's Chico! My sister **gave** him to me in 1985.","É o Chico! A minha irmã me deu ele em 1985."],
   ["me","How funny! What happened to him?","Que engraçado! O que aconteceu com ele?"],
   ["them","Nothing! He's behind you. I**'ve had** him **for** about forty years!","Nada! Ele está atrás de você. Tenho o Chico há uns quarenta anos!"],
   ["me","Wow! Hello, Chico! You **haven't changed** at all **since** this photo!","Uau! Oi, Chico! Você não mudou nada desde esta foto!"]],
  brk:[0,5,9],
  convQs:[
   ["What are you and Grandma doing?",["Talking about her life through old photos.","Choosing photos for a big family party.","Looking for a photo of your mum at school."],"gist","Each photo starts a story: the flat, her job and Chico. ⟦Cada foto traz uma história da vida dela.⟧"],
   ["Where did Grandma live in 1978?",["In the flat in the photo.","In the house where she lives now.","In her sister's house."],"inference","She moved to this house in 1981. Before that, she lived in the flat for six years. ⟦Ela morou no apartamento por seis anos, até 1981.⟧"],
   ["How does Grandma know about your problems with maths?",["Your mum often phoned her about them.","She was your teacher at primary school.","You told her about a bad test."],"inference","“Your mum used to call me every night for help with your homework.” ⟦Sua mãe ligava para ela pedindo ajuda.⟧"],
   ["Why does Grandma say “Nothing!”?",["Chico is fine and still lives with her.","She can't remember what happened to him.","She doesn't want to talk about Chico."],"inference","“I've had him for about forty years” means she still has him now. ⟦Ela ainda tem o Chico.⟧"]],
  ans:[-1,2,8,12],
  nuT:F,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{},
  prodStep:"Your turn: captions for your photos",prodTitle:["Write captions for your photos","Escreva legendas para as suas fotos"],prodIntro:["Choose three photos on your phone, or imagine them. Write one sentence for each photo.","Escolha três fotos no seu celular ou imagine as fotos. Escreva uma frase para cada uma."],prodDone:["Real task: captions for your photos","Tarefa real: legendas para as suas fotos"],prodUnit:["captions","legendas"],
  prod:[
   ["A thing or a pet you still have, with for or since","Uma coisa ou um bicho que você ainda tem, com for ou since","I've had this guitar for ten years."],
   ["A person who is important to you, with for or since","Uma pessoa importante para você, com for ou since","I've known Paula since 2012."],
   ["Something that is finished, with the past simple","Algo que já terminou, com o past simple","We lived in this flat for two years."]],
  need:[
   ["\\b(have|has|haven't|hasn't|\\w+'ve|\\w+'s)\\b.*\\b(for|since)\\b","Use have or has + participle with for or since: I've had this guitar for ten years.","Use have ou has + particípio com for ou since: I've had this guitar for ten years."],
   ["\\b(have|has|haven't|hasn't|\\w+'ve|\\w+'s)\\b.*\\b(for|since)\\b","Use have or has + participle with for or since: I've known Paula since 2012.","Use have ou has + particípio com for ou since: I've known Paula since 2012."],
   ["^(?!.*\\b(have|has|i've|we've|they've)\\s+(never |always )?(\\w+ed|been|had|known|gone|done|met)\\b).*\\b(\\w+ed|didn't|was|were|had|went|got|met|left|took|made|did|bought|sold|saw|won|lost|came|became|began|taught|spent|had|ate|found|gave|built|ran|swam|rode|drove|flew|slept|wrote|read|sang|grew|fell|broke|kept|wore|felt|said|told|put|thought|brought|caught|paid|sent|stood|sat|knew|spoke|drew|hurt|cut|held|heard|led|fed|won)\\b","Use the past simple for something finished: We lived in this flat for two years.","Use o past simple para algo que já terminou: We lived in this flat for two years."]],
  checks:[
   ["\\b(i|we|they|you|my \\w+)\\s+(live|work|know|have|study|play|love|like)\\b(?!\\s+(been|had|known|always|never|taught|done|made|kept|worn|owned|seen|met|driven|ridden|written|read|run|felt|spent|gone|got|taken|sung|slept|not|also|only|just|really|\\w+ed)\\b)[^.!?]*\\b(since|for (\\w+ )?(years|months|weeks|\\w+ years|\\w+ months))\\b","With for or since until now, use the present perfect: I've lived here for five years.","Com for ou since até agora, use o present perfect: I've lived here for five years."],
   ["\\b(he|she|it|my \\w+)\\s+(lives|works|knows|has|studies|plays|loves|likes)\\b(?!\\s+(been|had|known|always|never|taught|done|made|kept|worn|owned|seen|met|driven|ridden|written|read|run|felt|spent|gone|got|taken|sung|slept|not|also|only|just|really|\\w+ed)\\b)[^.!?]*\\b(since|for (\\w+ )?(years|months|weeks))\\b","With for or since until now, use the present perfect: She's lived here for five years.","Com for ou since até agora, use o present perfect: She's lived here for five years."],
   ["\\bsince (a|an|one|two|three|four|five|six|seven|eight|nine|ten|many|some|\\d{1,2}) (years?|months?|weeks?|days?)\\b(?! ago)","Use for with a period: for two years. Use since with the start: since 2023.","Use for com um período: for two years. Use since com o começo: since 2023."],
   ["\\bfor (19|20)\\d\\d\\b","Use since with the start: since 2012.","Use since com o começo: since 2012."],
   ["\\b(have|has|i've|we've|they've)\\s+(\\w+ed|been|gone|done|made|had|bought|seen|met)\\b(?:(?!\\bsince\\b)[^.])*\\b(in (19|20)\\d\\d|last (week|month|year|summer)|yesterday|\\w+ (years|months|days) ago)\\b","With a finished time, use the past simple: I moved in 2023.","Com tempo terminado, use o past simple: I moved in 2023."]],
  prac:[
   ["I ___ this watch since my eighteenth birthday. It still works!",["'ve had","have","had"],"grammar","You got it in the past and you still have it. The participle of have is had: I've had. ⟦Tenho este relógio desde… vira I've had.⟧"],
   ["We ___ in Salvador for two years, and then we came back to Natal.",["lived","have lived","live"],"grammar","The two years are over, so use the past simple, even with for. ⟦Os dois anos já terminaram.⟧"],
   ["My aunt has been a nurse ___ more than ten years.",["for","since","during"],"grammar","More than ten years is a period, so use for. ⟦For vem antes de um período.⟧"],
   ["“When ___ at this school?” “In March.”",["did you start","have you started","you started"],"grammar","When asks for a finished time, so use did. ⟦When pergunta por um tempo terminado.⟧"],
   ["Tina and I ___ best friends since we were six.",["have been","are","were"],"grammar","It started at the age of six and it's still true, so use the present perfect. ⟦Somos amigas desde… vira have been friends since.⟧"],
   ["Which sentence is right?",["I've always lived in this street.","I've lived always in this street.","I always live in this street since 2010."],"grammar","Always goes between have and the participle. ⟦Always fica entre have e o particípio.⟧"],
   ["This shop ___ be a cinema. We watched a lot of films here.",["used to","use to","has used to"],"grammar","It isn't a cinema now, so say used to + verb. ⟦A loja era um cinema e não é mais.⟧"]],
  cans:[["I can say how long something has been true: I've had him for forty years.","Eu sei dizer há quanto tempo algo é verdade: I've had him for forty years."],["I can say when something started: We've lived here since 1981.","Eu sei dizer desde quando: We've lived here since 1981."],["I can talk about parts of my life that are over: I taught maths for thirty years.","Eu sei falar de fases da vida que já terminaram: I taught maths for thirty years."]]};
 I.l2.nuEx[F]=["We lived there for six years.","We've lived in this house since 1981.","I've had him for about forty years!"];

 /* ---------- Lesson 3: a call to Carla, present perfect continuous ---------- */
 I.l3={who:"Old friend",name:"Carla",
  sit:{t:"A call, then a message to the old class",en:"You call Carla, an old school friend. Then you write a message to your old class group.",pt:"Você liga para a Carla, uma amiga dos tempos de escola. Depois escreve uma mensagem para o grupo da antiga turma.",pic:"📞🐕💬"},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["My parents ___ married since 1995.",["have been","are","were"],"recall","It started in 1995 and it's still true, so use the present perfect. ⟦São casados desde… vira have been married since.⟧"],
   ["Poor Lia! She's had a cold ___ three days.",["for","since","from"],"recall","Three days is a period, so use for. ⟦For vem antes de um período.⟧"],
   ["He ___ as a driver for five years, but now he's a teacher.",["worked","has worked","works"],"recall","He isn't a driver now. The five years are over, so use the past simple. ⟦Os cinco anos já terminaram.⟧"],
   ["We've known Bia ___ we moved to this street.",["since","for","when"],"recall","We moved to this street is the starting point, so use since. ⟦Since vem antes do começo.⟧"]],
  conv:[
   ["them","Hello? Sorry about the noise! The dog next door **has been barking** since six o'clock.","Alô? Desculpa o barulho! O cachorro do vizinho está latindo desde as seis."],
   ["me","Hi, Carla! It's me, from your old class! Daniel gave me your number.","Oi, Carla! Sou eu, da sua antiga turma! O Daniel me deu o seu número."],
   ["them","No way! I found our school photos on Monday, and I**'ve been thinking** about you all week!","Não acredito! Achei as nossas fotos da escola na segunda e estou pensando em você a semana toda!"],
   ["me","What a surprise! So, what **have** you **been doing** all these years?","Que surpresa! E aí, o que você tem feito todos esses anos?"],
   ["them","Well, I**'ve been working** as a lawyer for four years. And you?","Bom, trabalho como advogada há quatro anos. E você?"],
   ["me","I**'ve been running** a lot. There's a lovely park near my flat.","Tenho corrido bastante. Tem um parque lindo perto do meu apartamento."],
   ["them","Running? You used to hate sport! How long **have** you **been doing** that?","Correndo? Você odiava esporte! Há quanto tempo você faz isso?"],
   ["me","For two years. And I've had the same shoes since then. They look terrible!","Há dois anos. E tenho o mesmo tênis desde então. Ele está horrível!"],
   ["them","Ha ha! Listen, Daniel and I **have been planning** a class reunion.","Haha! Escuta, o Daniel e eu estamos planejando um reencontro da turma."],
   ["me","I love the idea! When is it?","Adorei a ideia! Quando vai ser?"],
   ["them","That's the problem! We**'ve been waiting** for someone to write to the class group.","Esse é o problema! A gente está esperando alguém escrever para o grupo da turma."],
   ["me","OK, I'll do it tonight! What should I say?","Tá bom, eu escrevo hoje à noite! O que eu devo dizer?"],
   ["them","Just tell everyone what you**'ve been doing**. People love news!","É só contar para todo mundo o que você tem feito. As pessoas adoram novidades!"]],
  brk:[0,3,8],
  convQs:[
   ["What happens in this call?",["You talk about your lives, and you offer to help.","You ask Carla for help with a legal problem.","You and Carla choose a date for the reunion."],"gist","You share your news, and then you offer to write to the class. ⟦Vocês contam as novidades e você se oferece para ajudar.⟧"],
   ["Why is your call a nice surprise for Carla?",["You were already on her mind.","She was trying to find your number.","She was waiting for a call from Daniel."],"inference","She found the school photos, and she's been thinking about you all week. ⟦Ela já estava pensando em você.⟧"],
   ["You stopped running two years ago.",["False","True","The text doesn't say"],"tfng","“I've been running” + “for two years” means you started two years ago and you still run. ⟦Você começou há dois anos e continua correndo.⟧"],
   ["Why is there no date for the reunion?",["Nobody has contacted the class.","Daniel has too much work.","The class doesn't like the idea."],"inference","They've been waiting for someone to write to the group, and nobody has done it yet. ⟦Ninguém escreveu para a turma ainda.⟧"]],
  ans:[-1,2,7,10],
  nuT:C,nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
  nuEx:{},
  prodStep:"Your turn: a message to your old class",prodTitle:["Write a message to your old class group","Escreva uma mensagem para o grupo da antiga turma"],prodIntro:["Write the three parts of the message. Use have been + -ing in each part.","Escreva as três partes da mensagem. Use have been + -ing em cada parte."],prodDone:["Real task: a message to your old class","Tarefa real: uma mensagem para a sua antiga turma"],prodUnit:["parts","partes"],
  prod:[
   ["Say hello and say what you've been thinking about or planning","Diga oi e conte em que você tem pensado ou o que tem planejado","Hi everyone! Carla and I have been planning a class reunion."],
   ["Give your news: what you've been doing, and for how long","Conte as suas novidades: o que você tem feito e há quanto tempo","I've been working as a nurse for three years."],
   ["Ask your old friends about their lives","Pergunte sobre a vida dos seus velhos amigos","What have you all been doing since school?"]],
  need:[
   ["\\b(have|has|haven't|hasn't|\\w+'ve|\\w+'s)\\s+(\\w+\\s+)?been\\s+(\\w+ly\\s+)?\\w+ing\\b","Use have been + -ing: We've been planning a class reunion.","Use have been + -ing: We've been planning a class reunion."],
   ["\\b(have|has|haven't|hasn't|\\w+'ve|\\w+'s)\\s+(\\w+\\s+)?been\\s+(\\w+ly\\s+)?\\w+ing\\b","Use have been + -ing, with for or since: I've been working as a nurse for three years.","Use have been + -ing, com for ou since: I've been working as a nurse for three years."],
   ["\\b(have|has)\\s+(you|everyone|everybody|we|they)\\b.*\\bbeen\\s+(\\w+ing|up to)\\b","Ask with have you been + -ing: What have you been doing?","Pergunte com have you been + -ing: What have you been doing?"]],
  checks:[
   ["\\b(i'm|i am|you're|you are|we're|we are|they're|they are|he's|he is|she's|she is)\\s+(?!been\\b)\\w+ing\\b(?:(?!\\bbeen\\b|'ve\\b|\\bhave\\b|\\bhas\\b)[^.])*\\b(since|for (\\w+ )?(years|months|weeks|days))\\b","It started in the past, so use have been + -ing: I've been studying since March.","Começou no passado, então use have been + -ing: I've been studying since March."],
   ["\\b(have|has|i've|we've|they've|you've|he's|she's)\\s+being\\b","Write been, not being: I've been working.","Escreva been, e não being: I've been working."],
   ["\\b(have|has|i've|we've|they've|you've|he's|she's)\\s+been\\s+(work|study|live|learn|teach|play|run|travel|wait|plan|think|do|try|look|save)\\b","After been, use the verb with -ing: I've been working.","Depois de been, use o verbo com -ing: I've been working."],
   ["\\bbeen\\s+(knowing|liking|wanting|believing|understanding|owning)\\b","These verbs don't take -ing here: I've known her for years.","Esses verbos não vão com -ing aqui: I've known her for years."],
   ["(?:^|[.!?,]\\s*)(?:so,? |and )?what you have been\\b[^.]*\\?","In a question, have comes before you: What have you been doing?","Na pergunta, have vem antes de you: What have you been doing?"],
   ["\\bsince (a|an|one|two|three|four|five|six|seven|eight|nine|ten|many|some|\\d{1,2}) (years?|months?|weeks?|days?)\\b(?! ago)","Use for with a period: for two years. Use since with the start: since 2023.","Use for com um período: for two years. Use since com o começo: since 2023."]],
  prac:[
   ["I ___ for my keys since eight o'clock, and I still can't find them.",["'ve been looking","'m looking","looked"],"grammar","It started at eight and it's still going on, so use have been + -ing. ⟦Começou às oito e continua.⟧"],
   ["“How long ___ the guitar?” “Since March. I love my lessons!”",["have you been learning","are you learning","do you learn"],"grammar","The lessons started in March and continue, so ask with have you been + -ing. ⟦Há quanto tempo você aprende…? vira How long have you been learning…?⟧"],
   ["My sister ___ her boss for ten years.",["has known","has been knowing","knows"],"grammar","Know is a state, not an activity. Use the present perfect, with no -ing. ⟦Know não vai com -ing aqui.⟧"],
   ["Your eyes are red. Have you ___ onions?",["been cutting","been cut","being cutting"],"grammar","You can see the result of a recent activity. Say have you been + -ing. ⟦Você vê o resultado do que a pessoa estava fazendo.⟧"],
   ["Which sentence is right?",["It's been raining all day.","It's raining since this morning.","It has being raining all day."],"grammar","Build it with has + been + -ing. Is raining doesn't go with since. ⟦Has + been + -ing.⟧"],
   ["He's been driving ___ this morning. He needs a break.",["since","for","during"],"grammar","This morning is the starting point, so use since. ⟦Since vem antes do começo.⟧"],
   ["We ___ write letters, but now we send voice messages.",["used to","use to","have used to"],"grammar","It's an old habit that is over, so say used to + verb. ⟦A gente escrevia cartas e não escreve mais.⟧"]],
  cans:[["I can say how long I've been doing something: I've been running for two years.","Eu sei dizer há quanto tempo faço uma coisa: I've been running for two years."],["I can ask about someone's news: What have you been doing?","Eu sei perguntar as novidades: What have you been doing?"],["I can write a message with my news to an old group of friends.","Eu sei escrever uma mensagem com as minhas novidades para um grupo de velhos amigos."]]};
 I.l3.nuEx[C]=["The dog next door has been barking since six o'clock.","How long have you been doing that?","We've been waiting for someone to write to the class group."];

 /* shorter definitions: the expressions screen was too tall */
 EXP[ID]=EXP[ID].map(function(x){return x.replace("to change your behaviour and start again in a better way","to start behaving in a better way").replace("something or someone from your past (a song, a photo, an old friend) that suddenly appears again and brings back memories","a person or thing that brings back old memories").replace("to stop doing something, often a habit (like eating sweets at night) or something difficult","to stop doing something, often a habit")});

 /* ---------- games ---------- */
 LESSON_GAME[ID]=["hoops","race","zap"];
 /* the old warm-up before Lesson 1 trained participles, which used to doesn't need */
 delete WU[ID];
 /* quiz: a second answer was possible */
 m.quiz.forEach(function(q){
  if(q[0]==="How long ___ for the bus?")q[0]="How long ___ for me? Sorry I'm late!";
  if(q[0].indexOf("She's tired because she ___ all day")===0)q[1]=["has been working","has been work","has being working"]});
 /* possible English on their own ("I'm living here for three years" = my plan), or a second answer in the gap */
 var OUT=["I'm living here for three years.","I am studying English for three years.","How long are you waiting?","We hadn't time to say goodbye.","She ___ to work. She stayed at home.","My grandma ___ to the same song all morning."],ok=function(x){return OUT.indexOf(x.split("|")[0])<0};
 [1,2,3].forEach(function(n){var L=LSNX[n]&&LSNX[n][ID];if(L){L.z=L.z.filter(ok);if(n>1)L.q=L.q.filter(ok)}});ZAPX[ID]=ZAPX[ID].filter(ok);
 /* "didn't see you for ages" and (US) "a lot changed since" are possible; the place in the list stays */
 var FIX={"I ___ you for ages!|haven't seen":"|don't see|haven't see","A lot ___ since we last met.|has changed":"|have changed|is change"},fx=function(x){if(typeof x!=="string")return x;var k=x.split("|").slice(0,2).join("|");return FIX[k]?k+FIX[k]:x};
 [1,2,3].forEach(function(n){var L=LSNX[n]&&LSNX[n][ID];if(L)L.q=L.q.map(fx)});Object.keys(BK[ID]||{}).forEach(function(k){BK[ID][k]=BK[ID][k].map(fx)});
 /* used to is now the point of Lesson 1: its old sentences come from Lessons 2 and 3 (added at the end, because the catch-up test uses fixed positions) */
 [2,3].forEach(function(n){["q","z","b"].forEach(function(k){var L=LSNX[n][ID],T=LSN1[ID];L[k]=L[k].filter(function(x){if(QL.lab(x)!=="usedto")return true;if(T[k].indexOf(x)<0)T[k].push(x);return false})})});
 /* good module sentences that also belong to the lesson of their point */
 [["I use to play tennis when I was young.",1],["I used to wake up early now.",1],["I didn't use to liked vegetables.",1],["He used to playing football.",1],["I used to go to the beach last weekend.",1],["I'm studying English since 2020.",3],["It's raining since this morning.",3]].forEach(function(p){var x=ZAPX[ID].filter(function(z){return z.split("|")[0]===p[0]})[0],L=LSNX[p[1]][ID];if(x&&L.z.indexOf(x)<0)L.z.push(x)});
})();
