/* Money matters, Renting a room, Health centre, At the office (08/12): one point per lesson */
var XC={y:function(s){return '<b class="gsy">'+s+'</b>'},r:function(s){return '<b class="gsr">'+s+'</b>'},
 leg:function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
 /* par = [uses,gx,hook,kw,hlt] of each point, in the order of GR */
 par:function(id,P){[USES,GX,HOOK,KW,HLT].forEach(function(o,k){o[id]=P.map(function(p){return p[k]})})},
 /* Lesson 1 builds only its own point; the other sentences go to the race */
 build:function(id,B){var m=mod(id);m.build.concat(m.raceX).forEach(function(s){if(B.indexOf(s)<0&&m.raceX.indexOf(s)<0)m.raceX.push(s)});m.build=B},
 /* new wrong options for an old item: opt(list,"start of the item","right|wrong|wrong") */
 opt:function(L,a,o){var n=0;L.forEach(function(x,i){if(typeof x==="string"&&x.indexOf(a)===0){L[i]=a+o;n++}});if(!n)throw new Error("XC.opt "+a)},
 /* new wrong options for an old game sentence, in all the lists (q = text, r = right answer) */
 old:function(id,q,r,w){var n=0,f=function(a){(a||[]).forEach(function(x,i){if(typeof x==="string"){var p=x.split("|");if(p[0]===q&&p[1]===r){a[i]=[q,r].concat(w).join("|");n++}}})};
  Object.keys(LSNX).forEach(function(k){var S=LSNX[k][id];if(S)f(S.q)});if(LSN1[id])f(LSN1[id].q);Object.keys(BK[id]).forEach(function(k){f(BK[id][k])});if(!n)throw new Error("XC.old "+q)},
 base:{warmLabel:"Do you remember?",nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"]},
 warm:function(n){return {warmDone:["Warm-up: you remembered Lesson "+n,"Aquecimento: você relembrou a Lesson "+n]}},
 gx:function(a){return a.map(function(t){return [null,null,t]})}};

/* ---------- Money matters (A2): 1 borrow, lend, owe, afford · 2 prices and paying ---------- */
(function(){
 var id="money",m=mod(id),I=INPUT2[id],A="Borrow × lend · owe · afford",Q="Prices and paying",y=XC.y,r=XC.r,leg=XC.leg;
 m.g="Borrow, lend, owe, afford · How much is it? pay for, by card, in cash";m.sit.pic="🏦🖊️💵";
 m.sit.en="You are studying in New York for six months. You go to a bank to open an account and ask a few questions.";
 m.sit.pt="Você está estudando em Nova York por seis meses. Você vai a um banco para abrir uma conta e fazer algumas perguntas.";
 m.sit.turns=[
  ["Hi! How can I help you today?",["Hi. I'd like to open a bank account, please.","Hi. I want open a count in the bank.","Hi. I would like to make an account of bank."],"Say open an account, and use to after I'd like."],
  ["Sure. Can you sign this form, please?",["Of course. Can I borrow your pen?","Of course. Can I lend your pen?","Of course. Can you borrow me your pen?"],"You take the pen for a short time, so you borrow it."],
  ["Here you are. Do you want a debit card?",["Yes, please. How much does it cost?","Yes, please. How much costs it?","Yes, please. How much it costs?"],"In a question, use does: How much does it cost?"],
  ["It's free. But some ATMs charge a fee.",["Oh no! I can't afford extra fees.","Oh no! I can't to afford extra fees.","Oh no! I don't can afford extra fees."],"After can't, use the verb with no to: can't afford."],
  ["Then use our ATMs. Anything else?",["Yes. I owe my friend fifty dollars. Can I send it?","Yes. I owe to my friend fifty dollars. Can I send it?","Yes. I must my friend fifty dollars. Can I send it?"],"Say owe + person + money: I owe my friend fifty dollars."]];
 I.grN=1;
 I.conv=[
  ["them","Hi! How can I help you today?","Oi! Como posso ajudar você hoje?"],
  ["me","Hi. I'd like to open an account. I'm studying here for six months.","Oi. Eu gostaria de abrir uma conta. Estou estudando aqui por seis meses."],
  ["them","Sure. Please sign this form.","Claro. Assine este formulário, por favor."],
  ["me","I don't have a pen. Can I **borrow** yours?","Não tenho caneta. Você me empresta a sua?"],
  ["them","Of course. People always **borrow** my pens, and I never see them again!","Claro. As pessoas sempre pegam as minhas canetas emprestadas, e eu nunca mais vejo!"],
  ["me","Ha ha! Don't worry. So, do I pay anything for the account?","Haha! Não se preocupe. Então, eu pago alguma coisa pela conta?"],
  ["them","No, it's free. But some ATMs charge three dollars every time.","Não, é de graça. Mas alguns caixas eletrônicos cobram três dólares cada vez."],
  ["me","Every time? I **can't afford** that! I'm a student.","Cada vez? Não tenho dinheiro para isso! Eu sou estudante."],
  ["them","Then use our ATMs. They're free, and there's one at the university.","Então use os nossos caixas. São de graça, e tem um na universidade."],
  ["me","Great. One more question. My roommate Kim **lent** me fifty dollars last week. How can I pay her back?","Ótimo. Mais uma pergunta. A Kim, que divide o quarto comigo, me emprestou cinquenta dólares na semana passada. Como posso devolver?"],
  ["them","Use our app. You only need her phone number.","Use o nosso aplicativo. Você só precisa do número de telefone dela."],
  ["me","Perfect! I don't like to **owe** people money.","Perfeito! Eu não gosto de dever dinheiro para as pessoas."],
  ["them","That's good. But you still **owe** me one thing…","Isso é bom. Mas você ainda me deve uma coisa…"],
  ["me","Your pen! Sorry! Here you are.","A sua caneta! Desculpe! Aqui está."]];
 I.brk=[0,3,5,9,11];I.ans=[-1,4,8,9];
 I.convQs=[
  ["What happens at the bank?",["You become a new customer.","You borrow money from the bank.","You ask about a lost card."],"gist","You open an account and learn how to use the app."],
  ["What is the problem with Mr Diaz's pens?",["Customers don't give them back.","He often leaves them at home.","They are too expensive for him."],"inference","People borrow them, and he never sees them again."],
  ["Why is the ATM at the university good for you?",["You don't pay extra there.","You can open an account there.","Your roommate works there."],"inference","Some ATMs charge three dollars, but this bank's ATMs are free."],
  ["You gave Kim fifty dollars last week.",["False","True","The text doesn't say"],"tfng","Kim lent you the money. You have to pay her back."]];
 I.text.body="My first month in New York was amazing, but expensive! Here are my tips. First, open an account at a local bank. I paid three dollars every time I used my Brazilian card. Second, don't buy everything. Other people can **lend** you things. I **borrowed** a winter coat from a classmate and a lamp from Mr Lee next door. Third, write down the money you **owe**. In week two I **borrowed** twenty dollars from my roommate, and then I forgot about it. She waited for two weeks and said nothing. I felt terrible! Finally, find free things to do. Many museums have free days, and a walk in the park costs nothing. I **can't afford** a big musical yet, but my neighbour Stella works at a theatre. Last night she **lent** me a book with all the songs. Now I sing in the shower. Sorry, Mr Lee!";
 I.text.pt="O meu primeiro mês em Nova York foi incrível, mas caro! Aqui vão as minhas dicas. Primeiro, abra uma conta num banco local. Eu paguei três dólares toda vez que usei o meu cartão brasileiro. Segundo, não compre tudo. Outras pessoas podem emprestar coisas para você. Peguei emprestado um casaco de inverno de uma pessoa da minha turma e uma luminária do Mr Lee, que mora ao lado. Terceiro, anote o dinheiro que você deve. Na segunda semana, peguei vinte dólares emprestados da minha colega de quarto e depois esqueci. Ela esperou duas semanas e não disse nada. Eu me senti péssimo(a)! Por fim, procure coisas de graça. Muitos museus têm dias gratuitos, e uma caminhada no parque não custa nada. Ainda não tenho dinheiro para um grande musical, mas a minha vizinha Stella trabalha num teatro. Ontem à noite ela me emprestou um livro com todas as músicas. Agora eu canto no chuveiro. Desculpe, Mr Lee!";
 I.textQs=[
  ["What is the blog post about?",["Living in a big city with little money.","Finding a cheap apartment in New York.","Getting a job in a theatre."],"gist","The writer gives tips for an expensive city."],
  ["Where did the writer get the winter coat?",["From another student.","From a shop near the bank.","From the neighbour next door."],"paraphrase","A classmate is another student. Mr Lee lent the lamp."],
  ["Why did the writer feel terrible?",["The roommate waited a long time for her money.","The roommate was angry and shouted.","The roommate didn't want to lend any money."],"inference","The writer forgot about the twenty dollars, and she waited for two weeks."],
  ["The writer went to a musical last night.",["False","True","The text doesn't say"],"tfng","The writer can't afford a musical yet. Stella only lent a book of songs."]];
 I.l2=Object.assign({},XC.base,XC.warm(1),{who:"Bank clerk",name:"Mr Diaz",
  sit:{t:"Saving up for Boston",en:"A month later, you go back to the bank in New York. You want to save money for a weekend trip, and Mr Diaz helps you again.",pt:"Um mês depois, você volta ao banco em Nova York. Você quer juntar dinheiro para viajar num fim de semana, e o Mr Diaz ajuda você de novo.",pic:"🚌🎁💳"},
  warm:[
   ["Can you ___ me your umbrella? I'll bring it back tonight.",["lend","borrow","owe"],"recall","You want the other person to give it to you for a short time. Use lend."],
   ["I ___ a suitcase from my cousin last week.",["borrowed","lent","borrow"],"recall","You took it for a short time, and it was last week. Use borrowed."],
   ["We ___ our neighbours twenty dollars, so let's pay them today.",["owe","lend","afford"],"recall","You need to pay the money back, so you owe it."],
   ["They can't ___ to buy a new fridge this month.",["afford","pay","owe"],"recall","Use can't afford when you don't have the money for something."]],
  conv:[
   ["them","Hello again! How's your new card?","Olá de novo! Como está o seu cartão novo?"],
   ["me","It's great, thanks. I **pay for** almost everything **by card** now.","Ótimo, obrigado(a). Agora eu pago quase tudo com cartão."],
   ["them","Good! So, how can I help you today?","Que bom! Então, como posso ajudar hoje?"],
   ["me","I'd like a savings account. I want to spend a weekend in Boston.","Eu gostaria de abrir uma poupança. Quero passar um fim de semana em Boston."],
   ["them","No problem. It's free for students. **How much is** the trip?","Sem problema. É de graça para estudantes. Quanto é a viagem?"],
   ["me","Two bus tickets **cost** a hundred and twenty dollars, and the hostel **is** eighty a night.","Duas passagens de ônibus custam cento e vinte dólares, e o hostel é oitenta por noite."],
   ["them","Two tickets? Who's going with you?","Duas passagens? Quem vai com você?"],
   ["me","My roommate Kim. It's her birthday, so I'm going to **pay for** her ticket.","A Kim, que divide o quarto comigo. É aniversário dela, então vou pagar a passagem dela."],
   ["them","What a lovely present!","Que presente lindo!"],
   ["me","Thanks! Can I **pay in cash** on the bus?","Obrigado(a)! Posso pagar em dinheiro no ônibus?"],
   ["them","No, you have to buy tickets online. My daughter always buys them on Tuesdays.","Não, você tem que comprar a passagem pela internet. A minha filha sempre compra às terças."],
   ["me","Why Tuesdays? **How much are** they then?","Por que às terças? Quanto custam nesse dia?"],
   ["them","Forty dollars, not sixty! I know because I **pay for** them.","Quarenta dólares, e não sessenta! Eu sei porque sou eu que pago."],
   ["me","Ha ha! Then we can afford a nice dinner too. Thanks, Mr Diaz!","Haha! Então dá para pagar um bom jantar também. Obrigado(a), Mr Diaz!"]],
  brk:[0,4,6,9,11],ans:[-1,1,7,12],
  convQs:[
   ["Why are you at the bank?",["To put money away for a trip.","To buy two bus tickets.","To borrow money for a hostel."],"gist","You want a savings account because you're going to Boston."],
   ["You don't use much cash now.",["True","False","The text doesn't say"],"tfng","You pay for almost everything by card."],
   ["How much is Kim going to pay for the bus?",["Nothing.","Sixty dollars.","Forty dollars."],"inference","It's her birthday, and you're going to pay for her ticket."],
   ["What is Mr Diaz's advice?",["Choose a better day to buy.","Take cash to the bus station.","Travel with his daughter."],"inference","The tickets are forty dollars on Tuesdays, not sixty."]],
  nuT:Q,nuEx:{},
  prodStep:"Your turn: The money for a trip",prodTitle:["Plan the money for a trip","Planeje o dinheiro de uma viagem"],
  prodIntro:["Think of a trip you want to make. Write 3 sentences about the money.","Pense numa viagem que você quer fazer. Escreva 3 frases sobre o dinheiro."],
  prodDone:["Real task: you planned the money for a trip","Tarefa real: você planejou o dinheiro de uma viagem"],prodUnit:["sentences","frases"],
  prod:[["Ask the price of something you need, with How much","Pergunte o preço de alguma coisa de que você precisa, com How much","How much is a double room?"],
   ["Say the price of one thing","Diga o preço de uma coisa","The bus ticket costs forty dollars."],
   ["Say who pays for something, or how you pay","Diga quem paga alguma coisa ou como você paga","I pay for the hotel by card, and my sister pays for dinner."]],
  need:[["\\bhow much\\b","Use How much is…? or How much does it cost?","Use How much is…? ou How much does it cost?"],
   ["\\b(costs?|is|are|was|were|free|pay|paid|charges?|charged)\\b|\\b(it|that|ticket|room|hotel|flight)'s\\b","Say the price: The bus ticket costs forty dollars.","Diga o preço: The bus ticket costs forty dollars."],
   ["\\b(pay|pays|paid|paying)\\b","Use pay: I pay for the hotel by card.","Use pay: I pay for the hotel by card."]],
  checks:[["\\bhow (much|many) costs?\\b","Ask How much does it cost? or How much is it?","Pergunte How much does it cost? ou How much is it?"],
   ["^\\s*how much (it|this|that|he|she) costs?\\b","In a question, use does: How much does it cost?","Na pergunta, use does: How much does it cost?"],
   ["\\bhow many (is|are|does it cost|do they cost)\\b","For prices, use How much: How much is it?","Para preços, use How much: How much is it?"],
   ["\\b(pay|pays|paid|paying) (the|my|her|his|our|your|their) (dinner|lunch|breakfast|tickets?|coffee|drinks?|trip|food|meal|room|flight)\\b","Say pay for + the thing you buy: I paid for the tickets.","Diga pay for + a coisa que você compra: I paid for the tickets."],
   ["\\b(pay|pays|paid) (in|on|of) (a |the |my )?(credit |debit )?card\\b","Say by card: I pay by card.","Diga by card: I pay by card."],
   ["\\b(is|are|was|were) costs?\\b","Use costs or is, not both: The ticket costs forty dollars.","Use costs ou is, não os dois: The ticket costs forty dollars."]],
  prac:[
   ["How much ___ these gloves?",["are","is","do"],"grammar","These gloves is plural, so use are."],
   ["How much ___ this lamp cost?",["does","is","do"],"grammar","With the verb cost, use does in the question."],
   ["My uncle paid ___ dinner last night.",["for","to","of"],"grammar","Say pay for + the thing you buy."],
   ["The boat tour ___ ten dollars a person.",["costs","costing","is cost"],"grammar","Say costs, with -s and no is. The boat tour is one thing."],
   ["You can pay ___ card or in cash here.",["by","in","on"],"grammar","Say by card, but in cash."],
   ["The shop ___ sells these bags is closed today.",["that","who","where"],"grammar","The shop is a thing here, and it sells bags. Use that."],
   ["A hotel is ___ than a hostel.",["more expensive","expensiver","most expensive"],"grammar","Expensive is a long word. Use more … than."]],
  cans:[["I can ask for a price: How much is the trip? How much does it cost?","Eu sei perguntar um preço: How much is the trip? How much does it cost?"],["I can say what things cost: The tickets cost sixty dollars.","Eu sei dizer quanto as coisas custam: The tickets cost sixty dollars."],["I can say how I pay: I pay for everything by card.","Eu sei dizer como eu pago: I pay for everything by card."]]});
 I.l2.nuEx[Q]=["How much is the trip?","Two bus tickets cost a hundred and twenty dollars.","I'm going to pay for her ticket."];
 GRSET(id,A,{use:"You borrow from another person: you take it for a short time. You lend to another person: you give it for a short time. If you owe money, you need to pay it back. If you can't afford something, you don't have the money for it.",
  pt:"Em português, “emprestar” serve para os dois lados. Em inglês, quem recebe usa borrow (pegar emprestado) e quem dá usa lend (emprestar). Dever dinheiro é owe. Não ter dinheiro para uma coisa é can't afford.",
  form:[["borrow: you take","Can I borrow your pen?"],["lend: you give","Kim lent me fifty dollars."],["owe: you need to pay","I owe Kim fifty dollars."],["can't afford: no money for it","I can't afford a taxi."],["✗","Can you borrow me your pen?"]],
  ex:["People always borrow my pens.","Can you lend me your umbrella?","We can't afford to eat out every day."],bad:["Can you borrow me five dollars?","Can you lend me five dollars?"]});
 GRSET(id,Q,{use:"Ask for a price with How much is it? How much are they? or How much does it cost? Use pay for + the thing you buy. You can pay by card or in cash.",
  pt:"“Quanto custa?” é How much is it? ou How much does it cost? “Pagar o jantar” é pay for dinner, sempre com for. Com cartão é by card, e em dinheiro é in cash. Troco é change.",
  form:[["one thing","How much is the trip?"],["two or more","How much are the tickets?"],["with cost","How much does it cost?"],["pay for","I paid for her ticket."],["how you pay","Can I pay by card? I'll pay in cash."],["✗","How much costs it? I paid the dinner."]],
  ex:["How much are these headphones?","The hostel costs eighty dollars a night.","I paid for lunch by card."],bad:["How much costs this jacket?","How much does this jacket cost?"]});
 GR[id].qc=[["My sister ___ me her bike last Saturday.",["lent","borrowed","owed"]],["Can I ___ your dictionary for an hour?",["borrow","lend","owe"]],["How much ___ a bus ticket cost?",["does","is","do"]],["Who paid ___ the pizza?",["for","to","of"]]];
 XC.par(id,[
  [[["**borrow**: you take it for a short time.",["Can I **borrow** your pen?"]],["**lend**: you give it for a short time.",["Kim **lent** me fifty dollars."]],["**owe** and **can't afford**: you need to pay, or you don't have the money.",["I **owe** Kim fifty dollars.","I **can't afford** that."]]],
   {tips:["The person who gets the thing borrows it.","The person who gives the thing lends it.","Say borrow from a person, but lend a person something."],tl:[["Posso pegar a sua caneta emprestada?","Can I borrow your pen?"],["Ela me emprestou cinquenta dólares.","She lent me fifty dollars."],["Eu te devo vinte dólares.","I owe you twenty dollars."],["Não tenho dinheiro para isso.","I can't afford it."]],note:"Portuguese uses emprestar in both directions. English has two verbs: lend to give and borrow to take."},
   "I BORROW and bring it back. You LEND and wait for it!","lend,lent,borrow,borrowed,owe,afford,pay back",["pegar a sua caneta emprestada|borrow","emprestou|lent","devo|owe","Não tenho dinheiro para|can't afford"]],
  [[["**How much is**, **are** or **does it cost**?",["**How much is** the trip?","**How much does** it **cost**?"]],["**pay for** + the thing you buy.",["I **paid for** her ticket."]],["**by card**, **in cash**.",["Can I pay **by card**?","I'll pay **in cash**."]]],
   {tips:["With the verb cost, the question needs does or do.","Use for before the thing you buy: pay for lunch.","Say by card, but in cash."],tl:[["Quanto custa isso?","How much does this cost?"],["Eu paguei o jantar.","I paid for dinner."],["Posso pagar com cartão?","Can I pay by card?"],["Pode ficar com o troco.","Keep the change."]],note:"Portuguese says pagar o jantar. English needs for: pay for dinner."},
   "How much DOES it cost? Pay FOR it, BY card or IN cash.","How much,cost,costs,pay for,paid for,by card,in cash,change",["Quanto custa|How much","paguei|paid for","com cartão|by card","troco|change"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("sign")+' a form with a pen that you '+y("borrow")+' from Mr Diaz. Then you '+r("ask")+' about Kim. She '+y("lent")+' you fifty dollars, so you '+y("owe")+' her money. You '+r("thank")+' Mr Diaz, but his pen is still in your hand!',
  leg:leg("Pink = the other verbs in the story","Yellow = borrow, lend and owe"),
  rule:"The person who takes the thing borrows it. The person who gives it lends it.",
  uses:[{n:"Borrow or lend?",v:{two:[["borrow","you take it",0],["lend","you give it",1]]},u:"Both are for a short time. The thing comes back.",e:"Can I [borrow] your pen? Can you [lend] me your pen?"},
   {n:"Owe",v:{s:[["I","n"],["owe","k"],["Kim","n"],["$50","v"]]},u:"You need to pay the money back.",e:"I [owe] Kim fifty dollars."},
   {n:"Can’t afford",v:{ic:"💸",cap:"can’t afford **a taxi** or can’t afford **to take** a taxi"},u:"You don’t have the money for it.",e:"I [can’t afford] a taxi every day."}],
  pt:"pegar emprestado = borrow · emprestar = lend · dever dinheiro = owe · não ter dinheiro para = can't afford",
  bad:["Can you borrow me your pen?",'Can you '+y("lend")+' me your pen?'],
  tip:'In Portuguese, “emprestar” works in both directions. In English, ask yourself: do I take it or give it? I take: '+y("Can I borrow")+' your pen? You give: '+y("Can you lend")+' me your pen?',
  qs:[["Can I ___ your pen for a minute?",["borrow","lend","owe"]],["Dad ___ me his car last weekend.",["lent","borrowed","owed"]],["Why is the pen in your hand in the story?",["You didn't give it back.","Mr Diaz gave you a present.","You bought it at the bank."]]],
  ptx:{rule:"Quem recebe a coisa usa borrow. Quem dá usa lend.",n:["Borrow ou lend?","Owe","Can’t afford"],u:["Os dois são por pouco tempo. A coisa volta para o dono.","Você precisa devolver o dinheiro.","Você não tem dinheiro para isso."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = borrow, lend e owe"),
   tip:'Em português, “emprestar” serve para os dois lados. Em inglês, pergunte: eu pego ou eu dou? Eu pego: '+y("Can I borrow")+' your pen? Você dá: '+y("Can you lend")+' me your pen?'}};
 GSL[id][Q]={
  story:'Mr Diaz '+r("asks")+': “'+y("How much is")+' the trip?” Two bus tickets '+y("cost")+' a hundred and twenty dollars, and you '+r("want")+' to '+y("pay for")+' Kim\'s ticket. Then he '+r("tells")+' you about Tuesdays. Now you can buy dinner too!',
  leg:leg("Pink = the other verbs in the story","Yellow = words for prices and paying"),
  rule:"Ask How much is it? or How much does it cost? Then pay for it.",
  uses:[{n:"Ask for the price",v:{s:[["How much","k"],["does","v"],["it","n"],["cost?","v"]],note:"✗ How much costs it?"},u:"Use is or are, or use does or do with cost.",e:"[How much are] the tickets? [How much does] it [cost]?"},
   {n:"Pay for something",v:{s:[["pay","v"],["for","k"],["the ticket","n"]],note:"✗ pay the ticket"},u:"Put for before the thing you buy.",e:"I’m going to [pay for] her ticket."},
   {n:"How you pay",v:{two:[["by","card",0],["in","cash",1]]},u:"Use by with card and in with cash.",e:"Can I [pay by card]? I want to [pay in cash]."}],
  pt:"Quanto custa? = How much does it cost? · pagar o jantar = pay for dinner · em dinheiro = in cash",
  bad:["I paid the tickets.",'I paid '+y("for")+' the tickets.'],
  tip:'In Portuguese, you pay “o jantar”. In English, you pay '+y("for")+' dinner. And the question “Quanto custa?” needs '+y("does")+': How much '+y("does")+' it cost?',
  qs:[["How much ___ these boots?",["are","is","does"]],["I paid ___ the taxi in cash.",["for","to","of"]],["What did you learn about Tuesdays in the story?",["The tickets are cheaper.","The bank is closed.","The bus is always full."]]],
  ptx:{rule:"Pergunte How much is it? ou How much does it cost? Depois, pague com pay for.",n:["Pergunte o preço","Pagar alguma coisa","Como você paga"],u:["Use is ou are. Com cost, use does ou do.","Coloque for antes da coisa que você compra.","Use by com cartão e in com dinheiro."],note:["✗ How much costs it?","✗ pay the ticket",null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = palavras de preço e pagamento"),
   tip:'Em português, você paga “o jantar”. Em inglês, você paga '+y("for")+' dinner. E a pergunta “Quanto custa?” precisa de '+y("does")+': How much '+y("does")+' it cost?'}};
 GXWHY[id]=[{x:["Can you borrow me ten dollars?","I must you twenty"],pt:["Você me [empresta] dez dólares?","Eu te [devo] vinte."],en:["Can you [lend] me ten dollars?","I [owe] you twenty."],tip:"Quem dá usa lend. Quem pega usa borrow. Dever dinheiro é owe."},
  {x:["I paid the dinner","How much costs this?"],pt:["[Paguei o] jantar.","[Quanto custa] isso?"],en:["I [paid for] dinner.","[How much does] this cost?"],tip:"Use pay for com a coisa que você compra."}];
 EXP[id]=["c|open an account|start to use a bank|abrir uma conta|I'd like to open an account, please.","p|pay back|return money you borrowed|devolver (dinheiro)|I'll pay you back on Friday.","p|give back|return a thing you borrowed|devolver (um objeto)|Please give my pen back!","c|One more question.|you say this when you want to ask another thing|Mais uma pergunta.|One more question. Is there an ATM here?"].concat(EXP[id].filter(function(x){return !/^p\|pay back/.test(x)}));
 m.quiz=[0,1,2,7,3,4,5,6,8].map(function(i){return m.quiz[i]});
 ["You want the other person to give it. Use lend.","You take it for a short time. Use borrow.","You don't have the money for it, so you can't afford it.","You need to pay him back, so you owe him money.","These shoes is plural, so use are.","Say pay for + the thing you buy.","The money you get back is your change.","An ATM is a machine that gives you cash.","After like, use the verb with -ing: I like saving."].forEach(function(t,i){m.quiz[i][2]=t});
 m.quiz[6][1]=["change","rest","price"];m.quiz[7][1]=["ATM","address","entrance"];
 XC.opt(BK[id].g,"Can I pay ___ card?|by|","of|in");XC.old(id,"Eating out in New York ___ a lot.","costs",["costing","is cost"]);XC.opt(BK[id].g,"I'm ___ money for a new bike.|saving|","guarding|economising");
 XC.build(id,["Can you lend me twenty dollars?","I can't afford a new laptop.","My sister borrowed my boots.","They don't owe us anything."]);
 CAN[id]="open a bank account, borrow and lend things, ask for prices and say how I pay";PTX_CAN[id]="Eu consigo abrir uma conta no banco, pegar emprestado e emprestar coisas, perguntar preços e dizer como eu pago.";
 PTX_LS[id]={
  l1:{sit:{t:"Num banco em Nova York"},convQs:[
   ["O que acontece no banco?",["Você vira cliente do banco.","Você pega dinheiro emprestado do banco.","Você pergunta sobre um cartão perdido."],"Você abre uma conta e aprende a usar o aplicativo."],
   ["Qual é o problema com as canetas do Mr Diaz?",["Os clientes não devolvem.","Ele muitas vezes deixa as canetas em casa.","Elas são caras demais para ele."],"As pessoas pegam emprestado, e ele nunca mais vê as canetas."],
   ["Por que o caixa eletrônico da universidade é bom para você?",["Você não paga nada a mais lá.","Você pode abrir uma conta lá.","A sua colega de quarto trabalha lá."],"Alguns caixas cobram três dólares, mas os deste banco são de graça."],
   ["Você deu cinquenta dólares para a Kim na semana passada.",["Falso","Verdadeiro","O texto não diz"],"Foi a Kim que emprestou o dinheiro. Você tem que devolver."]],
   textQs:[
   ["Sobre o que é o post do blog?",["Viver numa cidade grande com pouco dinheiro.","Achar um apartamento barato em Nova York.","Conseguir um emprego num teatro."],"Quem escreve dá dicas para uma cidade cara."],
   ["Onde a pessoa que escreve conseguiu o casaco de inverno?",["Com outro estudante.","Numa loja perto do banco.","Com o vizinho do lado."],"Classmate é colega de turma. O Mr Lee emprestou a luminária."],
   ["Por que a pessoa que escreve se sentiu péssima?",["A colega de quarto esperou muito tempo pelo dinheiro.","A colega de quarto ficou brava e gritou.","A colega de quarto não quis emprestar dinheiro."],"A pessoa esqueceu os vinte dólares, e a colega esperou duas semanas."],
   ["A pessoa que escreve foi a um musical ontem à noite.",["Falso","Verdadeiro","O texto não diz"],"Ela ainda não tem dinheiro para um musical. A Stella só emprestou um livro de músicas."]]},
  l2:{sit:{t:"Juntando dinheiro para ir a Boston"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Preços e pagamento",prodStep:"Sua vez: o dinheiro de uma viagem",
   warm:XC.gx(["Você quer que a outra pessoa dê a coisa por pouco tempo. Use lend.","Você pegou por pouco tempo, e foi na semana passada. Use borrowed.","Você precisa devolver o dinheiro, então você deve: owe.","Use can't afford quando você não tem dinheiro para uma coisa."]),
   convQs:[
   ["Por que você está no banco?",["Para guardar dinheiro para uma viagem.","Para comprar duas passagens de ônibus.","Para pegar dinheiro emprestado para um hostel."],"Você quer uma poupança porque vai a Boston."],
   ["Você não usa muito dinheiro em espécie agora.",["Verdadeiro","Falso","O texto não diz"],"Você paga quase tudo com cartão."],
   ["Quanto a Kim vai pagar pelo ônibus?",["Nada.","Sessenta dólares.","Quarenta dólares."],"É aniversário dela, e você vai pagar a passagem."],
   ["Qual é o conselho do Mr Diaz?",["Escolher um dia melhor para comprar.","Levar dinheiro para a rodoviária.","Viajar com a filha dele."],"As passagens custam quarenta dólares às terças, e não sessenta."]],
   prac:XC.gx(["These gloves está no plural, então use are.","Com o verbo cost, use does na pergunta.","Diga pay for + a coisa que você compra.","Diga costs, com -s e sem is. The boat tour é uma coisa só.","Diga by card, mas in cash.","Aqui a loja é uma coisa, e ela vende bolsas. Use that.","Expensive é uma palavra longa. Use more … than."])}};
 LESSON_GAME[id]=["penalty","zap"];
})();

/* ---------- Renting a room (A2): 1 asking about a room · 2 dates and time ---------- */
(function(){
 var id="renting",m=mod(id),I=INPUT2[id],A="Asking about a room",Q="Dates and time: on, for, from… to",y=XC.y,r=XC.r,leg=XC.leg;
 m.g="Asking about a room: Is there…? How much is…? · Dates and time: on, for, from… to";m.sit.pic="🏠🔑🥁";
 m.sit.en="You are in Dublin to study and work. You visit a room in a shared house and ask the owner some questions.";
 m.sit.pt="Você está em Dublin para estudar e trabalhar. Você visita um quarto numa casa compartilhada e faz algumas perguntas à dona.";
 m.sit.turns=[
  ["Hi! Nice to meet you. Come in. This is the room.",["Hi! Thanks. It's really bright. Is there a desk?","Hi! Thanks. Is very bright. Have a desk?","Hi! Thanks. It's very bright. Has a desk?"],"Ask with Is there…? when you want to know if something exists."],
  ["Yes, there's a desk and a wardrobe. The bathroom is next door.",["Great. How much is the rent?","Great. How much costs the rent?","Great. How many is the rent?"],"Ask for the price with How much is…?"],
  ["It's 650 euros a month.",["Are the bills included?","Do the bills included?","Is included the bills?"],"In a question, are comes first: Are the bills included?"],
  ["Yes, water, electricity and internet are included.",["Perfect. Are there any shops near here?","Perfect. Is there any shops near here?","Perfect. Have any shops near here?"],"Shops is plural, so use Are there any…?"],
  ["Yes, there's a supermarket on the corner. The contract is for six months.",["OK. Can I move in on the first of March?","OK. I can move in in first of March?","OK. Can I move in at first March?"],"Use on with a date: on the first of March."]];
 I.grN=1;
 I.conv=[
  ["them","Hi! Come in, come in. It's cold outside!","Oi! Entre, entre. Está frio lá fora!"],
  ["me","Hi, Mrs Byrne. Thanks! The house is lovely.","Oi, Mrs Byrne. Obrigado(a)! A casa é linda."],
  ["them","Thank you. And this is the room.","Obrigada. E este é o quarto."],
  ["me","Wow, it's really bright! **Is there** a desk? I need to study.","Nossa, é bem claro! Tem escrivaninha? Eu preciso estudar."],
  ["them","Yes, there is. It's behind the door.","Tem, sim. Fica atrás da porta."],
  ["me","Great. And **are there any** shops near here?","Ótimo. E tem lojas aqui perto?"],
  ["them","There's a supermarket on the corner. You can walk there in your slippers!","Tem um supermercado na esquina. Dá para ir até de chinelo!"],
  ["me","Perfect. **How much is** the rent?","Perfeito. Quanto é o aluguel?"],
  ["them","It's 650 euros a month, bills included.","São 650 euros por mês, com as contas incluídas."],
  ["me","That's good. And **how much is** the deposit?","Que bom. E quanto é a caução?"],
  ["them","The same: 650 euros. You get it back when you move out.","A mesma coisa: 650 euros. Você recebe de volta quando sair."],
  ["me","OK. And **how many** people **are there** in the house?","Certo. E quantas pessoas tem na casa?"],
  ["them","Two: a nurse and a music student. He plays the drums, but only at school!","Duas: uma enfermeira e um estudante de música. Ele toca bateria, mas só na escola!"],
  ["me","Ha ha! Good! Then I'd love to live here.","Haha! Que bom! Então eu adoraria morar aqui."]];
 I.brk=[0,3,7,11];I.ans=[-1,6,10,12];
 I.convQs=[
  ["What are you doing at Mrs Byrne's house?",["Choosing a place to live.","Moving out of an old room.","Paying the bills for a flat."],"gist","You look at the room, ask questions and say yes."],
  ["You need a car to buy food.",["False","True","The text doesn't say"],"tfng","The supermarket is on the corner, so you can walk there."],
  ["How much money do you need at the start?",["1,300 euros.","650 euros.","700 euros."],"inference","You pay 650 euros for the first month and 650 euros for the deposit."],
  ["Why is the music student not a problem?",["He practises in another place.","He only plays at night.","He is moving out soon."],"inference","He plays the drums only at school, so the house is quiet."]];
 I.text.genre="Ad";
 I.text.body="Bright double room in a quiet shared house, with a desk, a wardrobe and a big window. The rent is 650 euros a month, bills included.\n\nYour questions\n\n**How much is** the deposit? It's 650 euros.\n\n**Is there** a washing machine? Yes, there is. It's in the kitchen, and you don't pay to use it.\n\n**Are there any** pets? Yes! We have a fat old cat. His name is Boss, and he thinks it's his house.\n\n**Is there** a garden? Yes, and it's lovely for a quiet coffee.\n\n**Is there** a place for my car? No, sorry, there isn't. But the bus stop is two minutes away.";
 I.text.pt="Quarto de casal claro numa casa compartilhada tranquila, com escrivaninha, guarda-roupa e uma janela grande. O aluguel é 650 euros por mês, com as contas incluídas.\n\nSuas perguntas\n\nQuanto é a caução? São 650 euros.\n\nTem máquina de lavar? Tem, sim. Fica na cozinha, e você não paga para usar.\n\nTem animais de estimação? Sim! Temos um gato velho e gordo. O nome dele é Boss, e ele acha que a casa é dele.\n\nTem jardim? Tem, e é ótimo para um café tranquilo.\n\nTem lugar para o meu carro? Não, desculpe, não tem. Mas o ponto de ônibus fica a dois minutos.";
 I.textQs=[
  ["Why did the owner write this?",["To find a person for a room.","To sell a house with a garden.","To answer a question about a bus."],"gist","It's an ad for a room, with answers to common questions."],
  ["You pay extra to wash your clothes.",["False","True","The text doesn't say"],"tfng","You don't pay to use the washing machine."],
  ["Who is this house a bad choice for?",["A person who is afraid of cats.","A person who studies at home.","A person who goes to work by bus."],"inference","Boss, the cat, lives there."],
  ["“Bills included” means that you…",["pay one price for everything.","get the bills by email.","pay the bills in cash."],"paraphrase","Water, electricity and internet are part of the rent."]];
 I.l2=Object.assign({},XC.base,XC.warm(1),{who:"Flat owner",name:"Mr Walsh",
  sit:{t:"Five days without a home",en:"Your contract in Dublin ends in August. You call Mr Walsh about a studio flat near the university.",pt:"O seu contrato em Dublin termina em agosto. Você liga para o Mr Walsh para perguntar sobre um estúdio perto da universidade.",pic:"📞📅🛋️"},
  warm:[
   ["___ a lift in the building?",["Is there","Have","Are there"],"recall","A lift is one thing. Ask with Is there…?"],
   ["How much ___ the two small rooms?",["are","is","do"],"recall","The two small rooms is plural, so use are."],
   ["How many beds ___ in the room?",["are there","there are","have"],"recall","In a question, are comes before there."],
   ["Is there a garden? — No, ___.",["there isn't","it isn't","there doesn't"],"recall","The short answer is No, there isn't."]],
  conv:[
   ["them","Hello, Walsh Flats. How can I help?","Alô, Walsh Flats. Como posso ajudar?"],
   ["me","Hi! I'm calling about the studio near the university. Is it still free?","Oi! Estou ligando por causa do estúdio perto da universidade. Ainda está livre?"],
   ["them","Yes, it is. It's small, but it has its own kitchen.","Está, sim. É pequeno, mas tem cozinha própria."],
   ["me","Great! My contract ends **on** 31 August. Can I move in **on** 1 September?","Ótimo! O meu contrato termina no dia 31 de agosto. Posso me mudar no dia 1º de setembro?"],
   ["them","Sorry, no. We're going to paint it **from** the first **to** the fifth.","Desculpe, não. Vamos pintar o estúdio do dia primeiro ao dia cinco."],
   ["me","Oh no! Where can I stay **for** five days?","Ah, não! Onde posso ficar por cinco dias?"],
   ["them","Do you have a friend with a sofa?","Você tem algum amigo com um sofá?"],
   ["me","Yes, but her parents are visiting her that week!","Tenho uma amiga, mas os pais dela vão visitá-la nessa semana!"],
   ["them","Hmm. My mother has a small room. She usually rents it out **in** summer.","Hmm. A minha mãe tem um quartinho. Ela costuma alugar no verão."],
   ["me","Really? Is it expensive?","Sério? É caro?"],
   ["them","No, but be careful. She has dinner **at** six, and she cooks for ten people!","Não, mas cuidado. Ela janta às seis e cozinha para dez pessoas!"],
   ["me","That's not a problem. That's a dream! When can I see the studio?","Isso não é um problema. É um sonho! Quando posso ver o estúdio?"],
   ["them","**On** Saturday. I'm there **from** nine **to** eleven.","No sábado. Eu fico lá das nove às onze."],
   ["me","Perfect. And please tell your mother I'm always hungry!","Perfeito. E, por favor, diga à sua mãe que eu estou sempre com fome!"]],
  brk:[0,3,8,11],ans:[-1,5,10,12],
  convQs:[
   ["What is the call about?",["A new flat and the right dates.","A problem with the rent.","A week of holiday with friends."],"gist","You want the studio, but the dates are a problem."],
   ["What is the problem with the studio?",["It isn't ready when you need it.","It doesn't have its own kitchen.","It isn't near the university."],"inference","They're going to paint it from the first to the fifth of September."],
   ["Mr Walsh's mother makes a lot of food.",["True","False","The text doesn't say"],"tfng","She cooks for ten people!"],
   ["When can you visit the studio?",["In the morning.","At dinner time.","On 1 September."],"paraphrase","Mr Walsh is there on Saturday from nine to eleven."]],
  nuT:Q,nuEx:{},
  prodStep:"Your turn: Messages about a room",prodTitle:["Write to the owner of a room","Escreva para o dono de um quarto"],
  prodIntro:["You found a room in another city. Write 3 messages to the owner about your dates.","Você achou um quarto em outra cidade. Escreva 3 mensagens para o dono sobre as suas datas."],
  prodDone:["Real task: you agreed the dates for a room","Tarefa real: você combinou as datas de um quarto"],prodUnit:["messages","mensagens"],
  prod:[["The day you can visit the room, with on","O dia em que você pode visitar o quarto, com on","I can visit the room on Friday morning."],
   ["How long you need the room, with for","Por quanto tempo você precisa do quarto, com for","I need the room for three months."],
   ["The start and the end, with from and to","O começo e o fim, com from e to","I'm going to be in Dublin from June to August."]],
  need:[["\\bon\\b","Use on with a day or a date: on Friday, on 5 June.","Use on com dia ou data: on Friday, on 5 June."],
   ["\\bfor\\b","Use for with a period: for three months.","Use for com um período: for three months."],
   ["\\bfrom\\b.*\\b(to|until|till)\\b","Use from and to: from June to August.","Use from e to: from June to August."]],
  checks:[["\\b(in|at) (the )?(first|second|third|fourth|fifth|\\d+(st|nd|rd|th)|(?!north|south|month)\\w+th) of\\b","Use on with a date: on the first of March.","Use on com datas: on the first of March."],
   ["\\b(in|at) (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\\b","Use on with a day: on Friday.","Use on com dias: on Friday."],
   ["\\bon (january|february|march|april|may|june|july|august|september|october|november|december)\\b(?!,? (\\d|the |first|second|third|\\w+th\\b))","Use in with a month alone: in June.","Use in só com o mês: in June."],
   ["\\b(since|during) (a|one|two|three|four|five|six|seven|eight|nine|ten|\\d+) (years?|months?|weeks?|days?|nights?)\\b","Use for with a period: for two months.","Use for com um período: for two months."],
   ],
  prac:[
   ["The dance course is ___ ten weeks.",["for","since","on"],"grammar","Ten weeks is a period. Use for."],
   ["Our holiday starts ___ 15 July.",["on","in","at"],"grammar","Use on with a date."],
   ["The gym is open from seven ___ ten.",["to","at","for"],"grammar","Use from for the start and to for the end."],
   ["I can bring my boxes ___ Friday evening.",["on","in","at"],"grammar","With a day, use on, also in on Friday evening."],
   ["She's staying with us ___ Monday to Thursday.",["from","since","on"],"grammar","Monday is the start, and Thursday is the end. Use from."],
   ["“The shower is cold!” “Oh, I ___ the owner now.”",["'ll call","'m call","'ll to call"],"grammar","You decide now, so use I'll + verb."],
   ["We ___ a new flat next year.",["'re going to rent","going to rent","'re going rent"],"grammar","A plan needs are + going to + verb."]],
  cans:[["I can say a day or a date: My contract ends on 31 August.","Eu sei dizer um dia ou uma data: My contract ends on 31 August."],["I can say how long: I need a room for five days.","Eu sei dizer por quanto tempo: I need a room for five days."],["I can say the start and the end: from the first to the fifth.","Eu sei dizer o começo e o fim: from the first to the fifth."]]});
 I.l2.nuEx[Q]=["My contract ends on 31 August.","Where can I stay for five days?","I'm there from nine to eleven."];
 GRSET(id,A,{use:"Ask if something exists with Is there…? or Are there any…? Ask for the price with How much is…? Ask for a number with How many … are there?",
  pt:"Para perguntar se tem alguma coisa, use Is there…? (uma coisa) ou Are there any…? (várias). Nunca comece com Have. “Quanto é?” é How much is…? “Quantos … tem?” é How many … are there?",
  form:[["one thing","Is there a desk?"],["two or more","Are there any shops near here?"],["the price","How much is the rent?"],["the number","How many people are there in the house?"],["✗","Have a desk? How much costs the rent?"]],
  ex:["Is there a washing machine in the house?","Are there any buses at night?","How much is the deposit?"],bad:["Have a washing machine in the house?","Is there a washing machine in the house?"]});
 GRSET(id,Q,{use:"Use on with a day or a date. Use for with a period. Use from for the start and to for the end. Use at with the time and in with a month or a season.",
  pt:"Com dia ou data, use on: on Saturday, on 31 August. Com um período, use for: for five days. Para o começo e o fim, use from… to…: from June to August. Com hora, use at. Com mês ou estação do ano, use in.",
  form:[["on + day or date","My contract ends on 31 August."],["for + period","I need a room for five days."],["from… to…","I'm there from nine to eleven."],["at + time","She has dinner at six."],["in + month or season","She rents the room in summer."],["✗","I need a room since five days."]],
  ex:["I can move in on Saturday.","The contract is for twelve months.","I'm staying from March to August."],bad:["The contract is since six months.","The contract is for six months."]});
 GR[id].qc=[["___ a microwave in the kitchen?",["Is there","Have","Are there"]],["How much ___ a room with a balcony?",["is","are","do"]],["I'm going to stay here ___ two weeks.",["for","since","on"]],["The house is empty ___ July to September.",["from","on","since"]]];
 XC.par(id,[
  [[["**Is there** + one thing? **Are there any** + two or more?",["**Is there** a desk?","**Are there any** shops?"]],["**How much is**: the price.",["**How much is** the rent?"]],["**How many** … **are there**: the number.",["**How many** people **are there**?"]]],
   {tips:["Portuguese asks “Tem mesa?”. English asks Is there a desk?","Use any with the plural: Are there any shops?","The short answer is Yes, there is. or Yes, there are."],tl:[["Tem escrivaninha?","Is there a desk?"],["Tem lojas aqui perto?","Are there any shops near here?"],["Quanto é o aluguel?","How much is the rent?"],["Quantas pessoas tem na casa?","How many people are there in the house?"]],note:"Portuguese uses ter: “Tem uma mesa?”. English doesn't use have here. It uses is there or are there."},
   "Don't HAVE a desk. Ask: IS THERE a desk?","Is there,Are there,How much is,How many,any",["Tem escrivaninha|Is there","Tem lojas|Are there any","Quanto é|How much is","Quantas|How many"]],
  [[["**on** + day or date.",["My contract ends **on** 31 August."]],["**for** + period.",["I need a room **for** five days."]],["**from**… **to**…: the start and the end.",["I'm there **from** nine **to** eleven."]]],
   {tips:["Use on with days and dates.","Use for with a number of days, weeks or months.","From shows the start, and to shows the end."],tl:[["no dia 31 de agosto","on 31 August"],["por cinco dias","for five days"],["de março a agosto","from March to August"],["às seis","at six"]],note:"Portuguese uses no and na for days and dates, and em for months. English uses on for days and dates, and in for months."},
   "ON a day. FOR some days. FROM the first TO the last.","on,for,from,to,at,in",["no dia|on","por|for","de março a agosto|from March to August","às seis|at six"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("visit")+' a bright room in Dublin. You '+r("ask")+' Mrs Byrne: “'+y("Is there")+' a desk? '+y("Are there any")+' shops? '+y("How much is")+' the rent?” Then she '+r("tells")+' you about the music student and his drums. You '+r("say")+' yes!',
  leg:leg("Pink = the other verbs in the story","Yellow = your questions about the room"),
  rule:"Is there a desk? asks if it exists. How much is the rent? asks for the price.",
  uses:[{n:"Does it exist?",v:{two:[["Is there","a desk?",0],["Are there","any shops?",1]]},u:"Use is with one thing and are with two or more.",e:"[Is there] a desk? [Are there any] shops?"},
   {n:"The price",v:{s:[["How much","k"],["is","v"],["the rent?","n"]],note:"✗ How much costs the rent?"},u:"Use How much is…? for money.",e:"[How much is] the deposit?"},
   {n:"The number",v:{s:[["How many","k"],["people","n"],["are there?","v"]]},u:"Are comes before there in the question.",e:"[How many] people [are there] in the house?"}],
  pt:"Tem escrivaninha? = Is there a desk? · Quanto é o aluguel? = How much is the rent?",
  bad:["Have a desk in the room?",y("Is there")+' a desk in the room?'],
  tip:'In Portuguese, you ask “Tem escrivaninha?” with the verb ter. In English, don’t use have. Use '+y("Is there")+' or '+y("Are there")+': '+y("Is there")+' a desk?',
  qs:[["___ any cafés on this street?",["Are there","Is there","Have"]],["How much ___ the big room?",["is","costs","are"]],["Why isn't the house noisy in the story?",["The student plays only at school.","The student sold his drums.","Nobody lives there."]]],
  ptx:{rule:"Is there a desk? pergunta se a coisa existe. How much is the rent? pergunta o preço.",n:["Tem ou não tem?","O preço","O número"],u:["Use is com uma coisa e are com duas ou mais.","Use How much is…? para dinheiro.","Na pergunta, are vem antes de there."],note:[null,"✗ How much costs the rent?",null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = as suas perguntas sobre o quarto"),
   tip:'Em português, você pergunta “Tem escrivaninha?” com o verbo ter. Em inglês, não use have. Use '+y("Is there")+' ou '+y("Are there")+': '+y("Is there")+' a desk?'}};
 GSL[id][Q]={
  story:'Your contract '+r("ends")+' '+y("on")+' 31 August. But Mr Walsh '+r("needs")+' to paint the studio '+y("from")+' the first '+y("to")+' the fifth. Where can you stay '+y("for")+' five days? With his mother! She '+r("cooks")+' for ten people.',
  leg:leg("Pink = the verbs in the story","Yellow = the time words: on, for, from… to"),
  rule:"on + a day or date, for + a period, from + the start to the end.",
  uses:[{n:"On",v:{ic:"📅",cap:"**on** Saturday, **on** 31 August"},u:"Use on with a day or a date.",e:"My contract ends [on] 31 August."},
   {n:"For",v:{ic:"⏳",cap:"**for** five days, **for** a year"},u:"Use for with a period. It says how long.",e:"Where can I stay [for] five days?"},
   {n:"From… to",v:{s:[["from","k"],["the start","n"],["to","k"],["the end","n"]]},u:"Use from for the start and to for the end.",e:"I’m there [from] nine [to] eleven."}],
  pt:"no dia 31 = on the 31st · por cinco dias = for five days · de março a agosto = from March to August",
  bad:["The contract is since six months.",'The contract is '+y("for")+' six months.'],
  tip:'“No sábado” and “no dia 31” are '+y("on")+' Saturday and '+y("on")+' 31 August. But “em agosto” is '+y("in")+' August. A month alone has in, and a day or a date has on.',
  qs:[["I can see the flat ___ Tuesday.",["on","in","at"]],["We rented a house ___ two weeks.",["for","since","on"]],["Why can't you move in on 1 September in the story?",["They need to paint the studio.","Your friend lives in the studio.","The studio is very expensive."]]],
  ptx:{rule:"on + dia ou data, for + período, from + o começo e to + o fim.",n:["On","For","From… to"],u:["Use on com um dia ou uma data.","Use for com um período. Ele diz por quanto tempo.","Use from para o começo e to para o fim."],note:[null,null,null],
   leg:leg("Rosa = os verbos da história","Amarelo = as palavras de tempo: on, for, from… to"),
   tip:'“No sábado” e “no dia 31” são '+y("on")+' Saturday e '+y("on")+' 31 August. Mas “em agosto” é '+y("in")+' August. Só o mês leva in. Dia ou data leva on.'}};
 GXWHY[id]=[{x:["Have a desk?","How much costs the rent?"],pt:["[Tem] escrivaninha?","[Quanto é] o aluguel?"],en:["[Is there] a desk?","[How much is] the rent?"],tip:"“Tem…?” vira Is there…? ou Are there…?"},
  {x:["in the first of March","since six months"],pt:["[no] dia primeiro de março","[por] seis meses","[de] março [a] agosto"],en:["[on] the first of March","[for] six months","[from] March [to] August"],tip:"Datas usam on. Um período usa for."}];
 EXP[id]=["c|bills included|you don't pay extra for water and electricity|contas incluídas|It's 650 euros, bills included.","c|on the corner|where two streets meet|na esquina|There's a supermarket on the corner.","p|move out|stop living in a place|sair (de uma casa)|You get your deposit back when you move out.","c|I'd love to live here.|you say this when you really like a home|Eu adoraria morar aqui.|What a nice room! I'd love to live here."].concat(EXP[id].filter(function(x){return !/^c\|bills included/.test(x)}));
 ["A washing machine is one thing. Ask with Is there…?","Bills is plural, so use are.","Ask for the price with How much is…?","A deposit is money that comes back to you at the end.","A landlord is a man, and a landlady is a woman.","Use on with a date.","Six months is a period. Use for.","Bills tell you how much to pay for water and electricity.","After I'd like, use to + verb: I'd like to see."].forEach(function(t,i){m.quiz[i][2]=t});
 m.quiz[4][1]=["landlord / landlady","neighbour","flatmate"];
 m.quiz=[0,2,1,3,4,7,8,5,6].map(function(i){return m.quiz[i]});
 XC.opt(BK[id].g,"She is my ___. I pay the rent to her.|landlady|","flatmate|neighbour");
 XC.old(id,"The contract is ___ March to August.","from",["since","on"]);XC.old(id,"The rooms are cheaper ___ June to August.","from",["on","since"]);XC.old(id,"The studio is free ___ September to June.","from",["at","on"]);
 XC.build(id,["Is there a washing machine?","How much is the rent?","Is there space for my bike?","Are there any clean glasses?"]);
 CAN[id]="visit a room, ask about the rent and the house, and agree the dates";PTX_CAN[id]="Eu consigo visitar um quarto, perguntar sobre o aluguel e a casa e combinar as datas.";
 PTX_LS[id]={
  l1:{sit:{t:"Visitando um quarto para alugar em Dublin"},convQs:[
   ["O que você está fazendo na casa da Mrs Byrne?",["Escolhendo um lugar para morar.","Saindo de um quarto antigo.","Pagando as contas de um apartamento."],"Você olha o quarto, faz perguntas e aceita."],
   ["Você precisa de carro para comprar comida.",["Falso","Verdadeiro","O texto não diz"],"O supermercado fica na esquina, então dá para ir a pé."],
   ["De quanto dinheiro você precisa no começo?",["1.300 euros.","650 euros.","700 euros."],"Você paga 650 euros do primeiro mês e 650 euros de caução."],
   ["Por que o estudante de música não é um problema?",["Ele pratica em outro lugar.","Ele só toca à noite.","Ele vai sair da casa logo."],"Ele toca bateria só na escola, então a casa é tranquila."]],
   textQs:[
   ["Por que a dona da casa escreveu isto?",["Para achar uma pessoa para um quarto.","Para vender uma casa com jardim.","Para responder a uma pergunta sobre um ônibus."],"É um anúncio de quarto, com respostas a perguntas comuns."],
   ["Você paga a mais para lavar a roupa.",["Falso","Verdadeiro","O texto não diz"],"Você não paga para usar a máquina de lavar."],
   ["Para quem esta casa é uma má escolha?",["Para quem tem medo de gatos.","Para quem estuda em casa.","Para quem vai trabalhar de ônibus."],"O Boss, o gato, mora lá."],
   ["“Bills included” quer dizer que você…",["paga um preço só por tudo.","recebe as contas por e-mail.","paga as contas em dinheiro."],"Água, luz e internet fazem parte do aluguel."]]},
  l2:{sit:{t:"Cinco dias sem casa"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Datas e tempo: on, for, from… to",prodStep:"Sua vez: mensagens sobre um quarto",
   warm:XC.gx(["A lift é uma coisa só. Pergunte com Is there…?","The two small rooms está no plural, então use are.","Na pergunta, are vem antes de there.","A resposta curta é No, there isn't."]),
   convQs:[
   ["Sobre o que é a ligação?",["Um apartamento novo e as datas certas.","Um problema com o aluguel.","Uma semana de férias com amigos."],"Você quer o estúdio, mas as datas são um problema."],
   ["Qual é o problema com o estúdio?",["Ele não está pronto quando você precisa.","Ele não tem cozinha própria.","Ele não fica perto da universidade."],"Eles vão pintar o estúdio do dia primeiro ao dia cinco de setembro."],
   ["A mãe do Mr Walsh faz muita comida.",["Verdadeiro","Falso","O texto não diz"],"Ela cozinha para dez pessoas!"],
   ["Quando você pode visitar o estúdio?",["De manhã.","Na hora do jantar.","No dia 1º de setembro."],"O Mr Walsh fica lá no sábado, das nove às onze."]],
   prac:XC.gx(["Ten weeks é um período. Use for.","Use on com uma data.","Use from para o começo e to para o fim.","Com um dia da semana, use on, também em on Friday evening.","Monday é o começo, e Thursday é o fim. Use from.","Você decide na hora, então use I'll + verbo.","Um plano precisa de are + going to + verbo."])}};
 LESSON_GAME[id]=["cross","darts"];
})();

/* ---------- Health centre (A2): 1 making an appointment · 2 arrangements ---------- */
(function(){
 var id="health",m=mod(id),I=INPUT2[id],A="Making an appointment",Q="Arrangements: I'm working on Tuesday",D="Days and times: on, at, What time…?",y=XC.y,r=XC.r,leg=XC.leg;
 m.g="Making an appointment: I'd like to…, Can I…?, I need to… · Arrangements: I'm working on Tuesday";m.sit.pic="🏥📋🖊️";
 m.sit.en="You moved to Sydney last week. You go to the health centre near your home to register and make your first appointment.";
 m.sit.pt="Você se mudou para Sydney na semana passada. Você vai ao posto de saúde perto de casa para se cadastrar e marcar a primeira consulta.";
 m.sit.turns=[
  ["Hello! How can I help you?",["Hi. I'd like to register with a doctor, please.","Hi. I want register me with a doctor.","Hi. I would like registering with a doctor."],"After I'd like, use to + verb: I'd like to register."],
  ["Sure. Can you fill in this form, please?",["Of course. Can I use your pen?","Of course. I can use your pen?","Of course. Can I to use your pen?"],"In a question, can comes before I, and there is no to."],
  ["Here you are. Would you like an appointment too?",["Yes, please. I want to have a check-up.","Yes, please. I want have a check-up.","Yes, please. I want having a check-up."],"After want, use to + verb: I want to have."],
  ["OK. Can you come on Tuesday at ten?",["Sorry, I'm working on Tuesday.","Sorry, I working on Tuesday.","Sorry, I'm work on Tuesday."],"It is in your calendar, so use am + -ing: I'm working."],
  ["And what are you doing on Thursday at three?",["Nothing! Thursday at three is perfect.","Nothing! Thursday in three is perfect.","Nothing! In Thursday at three is perfect."],"Use at with the time: at three."]];
 I.grN=1;
 I.conv=[
  ["them","Good morning! Bondi Health Centre. How can I help?","Bom dia! Bondi Health Centre. Como posso ajudar?"],
  ["me","Hi. I moved here last week. **I'd like to** register with a doctor.","Oi. Eu me mudei para cá na semana passada. Gostaria de me cadastrar com um médico."],
  ["them","Welcome to Sydney! Please fill in this form.","Seja bem-vindo(a) a Sydney! Preencha este formulário, por favor."],
  ["me","Sure. What does “DOB” mean?","Claro. O que quer dizer “DOB”?"],
  ["them","Date of birth. Write the day, the month and the year.","Data de nascimento. Escreva o dia, o mês e o ano."],
  ["me","Ah, thanks! And **I'd like to** make an appointment, too.","Ah, obrigado(a)! E eu gostaria de marcar uma consulta também."],
  ["them","Of course. Is it urgent?","Claro. É urgente?"],
  ["me","No, I feel fine. I only **want to** have a check-up.","Não, estou bem. Só quero fazer um check-up."],
  ["them","OK. We have Tuesday at ten or Thursday at three.","Certo. Temos terça às dez ou quinta às três."],
  ["me","Thursday's perfect. Do I **need to** bring anything?","Quinta está perfeito. Preciso trazer alguma coisa?"],
  ["them","Only your passport. And please come ten minutes early.","Só o seu passaporte. E, por favor, chegue dez minutos antes."],
  ["me","No problem. **Can I** change the time by phone?","Sem problema. Posso mudar o horário por telefone?"],
  ["them","Yes, you can. Oh, look at your form! You were born… today?","Pode, sim. Ah, olhe o seu formulário! Você nasceu… hoje?"],
  ["me","Oh no! I wrote today's date! **Can I have** another form, please?","Ah, não! Escrevi a data de hoje! Pode me dar outro formulário, por favor?"]];
 I.brk=[0,5,8,11];I.ans=[-1,7,10,12];
 I.convQs=[
  ["What do you do at the health centre?",["You register and choose a time.","You see a doctor and get medicine.","You change the day of a visit."],"gist","You want to register and make your first appointment."],
  ["You need to see a doctor today.",["False","True","The text doesn't say"],"tfng","It isn't urgent. You feel fine, and you only want a check-up."],
  ["What is the best time to arrive on Thursday?",["Ten to three.","Three o'clock.","Ten o'clock."],"inference","The appointment is at three, and you need to come ten minutes early."],
  ["What is wrong with your form?",["The date of birth.","Your new address.","The name of the doctor."],"inference","You wrote today's date, so the form says you were born today!"]];
 I.text.body="Welcome to Bondi Health Centre!\n\n**Would you like to** register? Please bring your passport and fill in a form at reception. You **need to** register before your first visit.\n\nDo you **want to** make an appointment? You **can** call us from 8 am to 6 pm, Monday to Friday, or use our app.\n\nYour plans changed? No problem. You **can** choose another time, but please tell us 24 hours before.\n\nDo you **need to** see a doctor at night? Go to the hospital. For small problems, you **can** visit our walk-in clinic on Saturday mornings. You don't **need to** call first.";
 I.text.pt="Bem-vindo(a) ao Bondi Health Centre!\n\nGostaria de se cadastrar? Traga o seu passaporte e preencha um formulário na recepção. Você precisa se cadastrar antes da primeira consulta.\n\nQuer marcar uma consulta? Você pode ligar das 8h às 18h, de segunda a sexta, ou usar o nosso aplicativo.\n\nOs seus planos mudaram? Sem problema. Você pode escolher outro horário, mas avise 24 horas antes.\n\nPrecisa de um médico à noite? Vá ao hospital. Para problemas pequenos, você pode ir à nossa clínica sem hora marcada nos sábados de manhã. Não precisa ligar antes.";
 I.textQs=[
  ["Who is this leaflet for?",["New patients.","New doctors.","Hospital workers."],"gist","It explains how to register and make an appointment."],
  ["You can call the centre on Sunday.",["False","True","The text doesn't say"],"tfng","You can call from Monday to Friday. On other days, use the app."],
  ["It's Saturday morning, and you have a small problem. What can you do?",["Go to the clinic without a phone call.","Wait for the hospital to open.","Call the centre before 8 am."],"inference","You don't need to call before you visit the walk-in clinic."],
  ["What does the centre ask you to do when your plans change?",["Tell them the day before.","Go to the hospital.","Fill in a new form."],"paraphrase","24 hours before is the day before."]];
 I.l2=Object.assign({},XC.base,XC.warm(1),{who:"Receptionist",name:"Ethan",
  sit:{t:"Finding a good time",en:"You have an appointment at the health centre on Thursday, but now you can't go. You call to change it, and it's a very busy week.",pt:"Você tem uma consulta no posto de saúde na quinta, mas agora não pode ir. Você liga para mudar, e é uma semana muito cheia.",pic:"📞🗓️😅"},
  warm:[
   ["I'd like ___ to Dr Lee, please.",["to speak","speak","speaking"],"recall","After I'd like, use to + verb."],
   ["___ a copy of this form, please?",["Can I have","I can have","Do I can have"],"recall","In a question, can comes before I."],
   ["My son needs ___ new glasses.",["to get","get","getting"],"recall","After need, use to + verb."],
   ["Sorry, I can't ___ your name on the list.",["find","to find","finding"],"recall","After can't, use the verb with no to."]],
  conv:[
   ["them","Bondi Health Centre, Ethan speaking. How can I help?","Bondi Health Centre, aqui é o Ethan. Como posso ajudar?"],
   ["me","Hi. I have an appointment on Thursday, but I can't come. I**'m flying** to Melbourne that day.","Oi. Tenho uma consulta na quinta, mas não posso ir. Vou viajar de avião para Melbourne nesse dia."],
   ["them","No problem. Can you come on Monday at nine?","Sem problema. Você pode vir na segunda às nove?"],
   ["me","Sorry, I**'m working** on Monday. I**'m meeting** three clients before lunch!","Desculpe, vou trabalhar na segunda. Tenho reunião com três clientes antes do almoço!"],
   ["them","Wow! And what **are** you **doing** on Tuesday afternoon?","Nossa! E o que você vai fazer na terça à tarde?"],
   ["me","My sister**'s arriving** from Brazil. I need to be at the airport at four.","A minha irmã vai chegar do Brasil. Preciso estar no aeroporto às quatro."],
   ["them","OK. What about Wednesday evening?","Certo. E na quarta à noite?"],
   ["me","We**'re having** dinner with my boss. Is Friday possible?","Vamos jantar com a minha chefe. Sexta é possível?"],
   ["them","Sorry, Dr Lee **isn't working** on Friday. She**'s going** to a wedding.","Desculpe, a Dra. Lee não vai trabalhar na sexta. Ela vai a um casamento."],
   ["me","So the doctor is busier than me!","Então a doutora está mais ocupada do que eu!"],
   ["them","Ha ha! Wait, there's one more time. Saturday at half past seven in the morning?","Haha! Espere, tem mais um horário. Sábado às sete e meia da manhã?"],
   ["me","On a Saturday? Oh dear! Well, I**'m not doing** anything then.","Num sábado? Puxa! Bom, não tenho nada marcado nessa hora."],
   ["them","Great. I'll change it now. See you on Saturday!","Ótimo. Vou mudar agora. Até sábado!"],
   ["me","Thanks, Ethan. After this week, I'm really going to need a doctor!","Obrigado(a), Ethan. Depois desta semana, vou precisar mesmo de um médico!"]],
  brk:[0,2,6,10],ans:[-1,5,8,12],
  convQs:[
   ["Why is this call so long?",["It's hard to find a good time.","Ethan can't find your name.","The doctor is asking questions."],"gist","You are busy every day, and Dr Lee is busy on Friday."],
   ["Why is Tuesday afternoon a bad time for you?",["You have to meet a person from your family.","You have to talk to three clients.","You have to take a plane to Brazil."],"inference","Your sister is arriving, and you need to be at the airport."],
   ["Dr Lee is seeing patients on Friday.",["False","True","The text doesn't say"],"tfng","She isn't working on Friday. She's going to a wedding."],
   ["How do you feel about the new time?",["It's very early, but it's OK.","It's perfect for your Saturdays.","It's very late in the day."],"feeling","You say “Oh dear!”, but you have nothing in your calendar then."]],
  nuT:Q,nuEx:{},
  prodStep:"Your turn: Find another time",prodTitle:["Change an appointment by phone","Mude uma consulta por telefone"],
  prodIntro:["You have an appointment this week, but you can't go. Write 3 things you say on the phone.","Você tem uma consulta esta semana, mas não pode ir. Escreva 3 coisas que você diz ao telefone."],
  prodDone:["Real task: you changed an appointment","Tarefa real: você mudou uma consulta"],prodUnit:["sentences","frases"],
  prod:[["Why you can't come: say what is in your calendar","Por que você não pode ir: diga o que está na sua agenda","I can't come on Monday because I'm working."],
   ["Why another day is bad too: say what another person is doing","Por que outro dia também é ruim: diga o que outra pessoa vai fazer","My parents are arriving on Tuesday."],
   ["Ask if the doctor or another person is working on a day","Pergunte se o médico ou outra pessoa vai trabalhar num dia","Is the doctor working on Friday?"]],
  need:[["(\\b(am|is|are)|'m|'s|'re)\\s+(\\w+\\s+){0,2}\\w+ing\\b","Use am or are + -ing: I'm working on Monday.","Use am ou are + -ing: I'm working on Monday."],
   ["(\\b(is|are|isn't|aren't)|'s|'re)\\s+(\\w+\\s+){0,2}\\w+ing\\b","Use is or are + -ing: My parents are arriving on Tuesday.","Use is ou are + -ing: My parents are arriving on Tuesday."],
   ["\\b(is|are)\\s+(\\w+\\.?\\s+){1,4}\\w+ing\\b|\\bwho('s| is)\\s+\\w+ing\\b","Start with is or are: Is the doctor working on Friday?","Comece com is ou are: Is the doctor working on Friday?"]],
  checks:[["^(?!.*\\bam i\\b).*\\bi (working|travelling|traveling|going|flying|meeting|having|seeing|visiting|studying|staying|taking|doing)\\b","Don't forget am: I'm working on Monday.","Não esqueça am: I'm working on Monday."],
   ["\\b(i'm|i am) (work|travel|go|fly|meet|have|see|visit|study|stay|take)\\b","After am, use the verb with -ing: I'm working.","Depois de am, use o verbo com -ing: I'm working."],
   ["^(?!.*\\b(is|are|was|were)\\b).*\\b(he|she|they|we|parents|sister|brother|mother|father|boss) (working|travelling|traveling|going|flying|meeting|having|seeing|visiting|arriving|coming)\\b","Don't forget is or are: My sister is arriving.","Não esqueça is ou are: My sister is arriving."],
   ["\\b(do|does) (the |my |dr\\.? )?\\w+ (working|coming|seeing|going|having|meeting|arriving|travelling|staying)\\b","Use is or are, not does: Is the doctor working?","Use is ou are, não does: Is the doctor working?"],
   ["\\b(in|at) (monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\\b","Use on with a day: on Monday.","Use on com dias: on Monday."]],
  prac:[
   ["I ___ the dentist on Monday at two.",["'m seeing","seeing","'m see"],"grammar","It is in your calendar, so use am + -ing."],
   ["What ___ on Thursday evening?",["are you doing","you are doing","are you do"],"grammar","In a question, are comes before you."],
   ["We can't come on Sunday. We ___ lunch with friends.",["'re having","having","'re have"],"grammar","It is in your calendar, so use are + -ing."],
   ["My brother ___ from Lisbon tomorrow night.",["is arriving","are arriving","arriving"],"grammar","My brother is one person, so use is + -ing."],
   ["The nurse ___ next week. She's on holiday.",["isn't working","doesn't working","not working"],"grammar","For the negative, use isn't + -ing."],
   ["You ___ eat before this test. Only drink water!",["mustn't","don't have to","mustn't to"],"grammar","It isn't allowed before the test. Use mustn't + verb."],
   ["The new health centre is ___ than the old one.",["bigger","more big","biggest"],"grammar","Big is a short word: bigger than."]],
  cans:[["I can say what is in my calendar: I'm working on Monday.","Eu sei dizer o que está na minha agenda: I'm working on Monday."],["I can ask about another person's plans: What are you doing on Tuesday?","Eu sei perguntar o que a outra pessoa vai fazer: What are you doing on Tuesday?"],["I can change an appointment: I can't come on Thursday. Is Friday possible?","Eu sei mudar uma consulta: I can't come on Thursday. Is Friday possible?"]]});
 I.l2.nuEx[Q]=["I'm working on Monday.","What are you doing on Tuesday afternoon?","Dr Lee isn't working on Friday."];
 GRSET(id,A,{use:"Use I'd like to, I want to and I need to + verb. Use Can I + verb…? to ask if something is possible, and Can I have…? to ask for a thing. Make an appointment means choose a time with a doctor.",
  pt:"Use I'd like to (eu gostaria de), I want to (eu quero) e I need to (eu preciso) com o verbo depois de to. Para pedir, use Can I…?, sem to. “Marcar uma consulta” é make an appointment.",
  form:[["I'd like to + verb","I'd like to register with a doctor."],["want to, need to","I need to bring my passport."],["Can I + verb?","Can I change the time by phone?"],["Can I have + a thing?","Can I have another form, please?"],["✗","I'd like register. Can I to change it?"]],
  ex:["I'd like to make an appointment for next week.","Do I need to bring anything?","Can I see a doctor today?"],bad:["I want mark a consultation.","I'd like to make an appointment."]});
 GRADD(id,1,{t:Q,use:"Use am, is or are + -ing for things that are already in the calendar, with a day or a time: I'm working on Tuesday. The time is in the future, but the form is the same as for now.",
  pt:"Para o que já está marcado na agenda, use am, is ou are + verbo com -ing: I'm working on Tuesday = Vou trabalhar na terça. O dia ou a hora mostra que é futuro. Em português, usamos “vou trabalhar” ou “trabalho na terça”.",
  form:[["in my calendar","I'm flying to Melbourne on Thursday."],["another person","My sister's arriving on Tuesday."],["not in the calendar","Dr Lee isn't working on Friday."],["question","What are you doing on Wednesday evening?"],["✗","I working on Tuesday. What you are doing?"]],
  ex:["I'm meeting three clients on Monday.","We're having dinner with my boss.","Is the doctor working on Saturday?"],bad:["I working on Tuesday.","I'm working on Tuesday."]});
 GRSET(id,D,{form:[["on + day","My appointment is on Monday."],["at + time","Dr Lee starts at half past nine."],["What time…?","What time does the centre open?"],["early, late","Please come ten minutes early."]]});
 GR[id].qc=[["I'd like ___ a new card, please.",["to get","get","getting"]],["___ this chair, please?",["Can I take","I can take","Can I to take"]],["We ___ the eye doctor tomorrow at ten.",["'re seeing","seeing","'re see"]],["What time ___ on Sunday?",["are they leaving","they are leaving","are they leave"]]];
 XC.par(id,[
  [[["**I'd like to**, **want to**, **need to** + verb.",["**I'd like to** register.","I **need to** bring my passport."]],["**Can I** + verb?",["**Can I** change the time?"]],["**Can I have** + a thing?",["**Can I have** another form?"]]],
   {tips:["I'd like to is more polite than I want to.","After can, there is no to.","Say make an appointment or book an appointment."],tl:[["Eu gostaria de me cadastrar.","I'd like to register."],["Quero marcar uma consulta.","I want to make an appointment."],["Posso mudar o horário?","Can I change the time?"],["Preciso trazer o passaporte?","Do I need to bring my passport?"]],note:"Portuguese says marcar uma consulta. English says make an appointment, not mark a consultation."},
   "I'd like TO, want TO, need TO. But CAN goes alone!","I'd like to,want to,need to,Can I,make an appointment",["gostaria de|I'd like to","marcar uma consulta|make an appointment","Posso|Can I","Preciso|need to"]],
  [[["**am / is / are + -ing**: it is in the calendar.",["**I'm working** on Monday.","She**'s going** to a wedding on Friday."]],["**isn't**, **aren't** + -ing: the negative.",["Dr Lee **isn't working** on Friday."]],["**are** or **is** comes first in the question.",["What **are** you **doing** on Tuesday?"]]],
   {tips:["Say a day or a time, so the other person knows it's the future.","Don't forget am, is or are.","You decide now? Use I'll: I'll change it now."],tl:[["Vou trabalhar na terça.","I'm working on Tuesday."],["O que você vai fazer na quarta?","What are you doing on Wednesday?"],["A doutora não vai trabalhar na sexta.","The doctor isn't working on Friday."]],note:"Portuguese says “trabalho na terça” or “vou trabalhar na terça”. For a fixed day, English says I'm working on Tuesday."},
   "It's in my calendar, so I'M WORKING on it!","I'm working,are you doing,isn't working,is arriving,we're having",["Vou trabalhar|I'm working","você vai fazer|are you doing","não vai trabalhar|isn't working"]],
  [[["**on** + day, **at** + time.",["My appointment is **on** Thursday **at** three."]],["**What time does** it open?",["**What time does** the centre close?"]],["**early**, **late**.",["Come ten minutes **early**."]]],
   {tips:["“Na quinta” is on Thursday.","“Às três” is at three.","“Que horas abre?” is What time does it open?"],tl:[["na quinta às três","on Thursday at three"],["Que horas abre?","What time does it open?"],["Chegue dez minutos antes.","Come ten minutes early."]],note:"Portuguese uses na and no for days and às for times. English uses on for days and at for times."},
   "ON Thursday AT three. What time DOES it open?","on,at,What time,does,early,late",["na quinta|on Thursday","às três|at three","Que horas abre|What time does it open","antes|early"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'You '+r("go")+' to the health centre because you '+y("want to have")+' a check-up. You '+r("say")+': “'+y("I\'d like to make")+' an appointment.” Then Chloe '+r("looks")+' at your form. You '+r("wrote")+' today\'s date! “'+y("Can I have")+' another form?”',
  leg:leg("Pink = the other verbs in the story","Yellow = what you ask for"),
  rule:"I’d like to, want to and need to + verb. Can I + verb, with no to.",
  uses:[{n:"Say what you want",v:{s:[["I’d like","k"],["to","k"],["register","v"]],note:"✗ I’d like register"},u:"I’d like to is more polite than I want to.",e:"[I’d like to] make an appointment."},
   {n:"Say what you need",v:{s:[["need","k"],["to","k"],["bring","v"]],note:"✗ I need bring"},u:"After need, use to + verb.",e:"Do I [need to] bring my passport?"},
   {n:"Ask with can",v:{two:[["Can I","change the time?",0],["Can I have","a form?",0]]},u:"After can, use the verb with no to.",e:"[Can I] change the time? [Can I have] a form?"}],
  pt:"marcar uma consulta = make an appointment · Eu gostaria de… = I'd like to… · Posso…? = Can I…?",
  bad:["I want mark a consultation.",y("I'd like to make")+' an appointment.'],
  tip:'In Portuguese, the verb comes right after “quero” and “preciso”. In English, put '+y("to")+' in the middle: I want '+y("to")+' register, I need '+y("to")+' register. With can, there is no to.',
  qs:[["I need ___ my new address.",["to write","write","writing"]],["Can I ___ the doctor today?",["see","to see","seeing"]],["Why do you need another form in the story?",["You wrote the wrong date.","You lost your passport.","Chloe gave you an old form."]]],
  ptx:{rule:"I’d like to, want to e need to + verbo. Can I + verbo, sem to.",n:["Diga o que você quer","Diga do que você precisa","Peça com can"],u:["I’d like to é mais educado do que I want to.","Depois de need, use to + verbo.","Depois de can, use o verbo sem to."],note:["✗ I’d like register","✗ I need bring",null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = o que você pede"),
   tip:'Em português, o verbo vem logo depois de “quero” e “preciso”. Em inglês, coloque '+y("to")+' no meio: I want '+y("to")+' register, I need '+y("to")+' register. Com can, não tem to.'}};
 GSL[id][Q]={
  story:'Ethan '+r("asks")+': “What '+y("are")+' you '+y("doing")+' on Tuesday?” Your sister'+y("\'s arriving")+' that day. On Wednesday you'+y("\'re having")+' dinner with your boss. Friday? Dr Lee '+y("isn\'t working")+'. So you '+r("choose")+' Saturday at half past seven. Good luck!',
  leg:leg("Pink = the other verbs in the story","Yellow = in the calendar: am / is / are + -ing"),
  rule:"Is it in the calendar? Use am, is or are + -ing with a day or a time.",
  uses:[{n:"In the calendar",v:{ic:"🗓️",cap:"**Monday**: I’m working. **Thursday**: I’m flying."},u:"The day is fixed, and other people know about it.",e:"I[’m working] on Monday."},
   {n:"Not working, not coming",v:{s:[["Dr Lee","n"],["isn’t","k"],["working","v"]],note:"✗ doesn’t working"},u:"Put not after am, is or are.",e:"Dr Lee [isn’t working] on Friday."},
   {n:"Ask before you choose",v:{s:[["What","k"],["are","v"],["you","n"],["doing?","v"]],note:"✗ What you are doing?"},u:"Are or is comes before the person.",e:"What [are] you [doing] on Wednesday evening?"}],
  pt:"Vou trabalhar na terça = I'm working on Tuesday · O que você vai fazer na quarta? = What are you doing on Wednesday?",
  bad:["I working on Tuesday.",'I'+y("'m working")+' on Tuesday.'],
  tip:'In Portuguese, “trabalho na terça” can be about next Tuesday. In English, use '+y("am, is or are + -ing")+' for a fixed day: I'+y("'m working")+' on Tuesday, so can I come on Friday?',
  qs:[["I ___ my teacher tomorrow at five.",["'m meeting","meeting","'m meet"]],["___ on Saturday night?",["Are you working","You working","Do you working"]],["Why is Wednesday a bad day in the story?",["You have a dinner that evening.","Your sister is arriving.","Dr Lee isn't there."]]],
  ptx:{rule:"Está na agenda? Use am, is ou are + -ing com um dia ou uma hora.",n:["Na agenda","Não vai trabalhar, não vem","Pergunte antes de escolher"],u:["O dia está marcado, e outras pessoas sabem.","Coloque not depois de am, is ou are.","Are ou is vem antes da pessoa."],note:[null,"✗ doesn’t working","✗ What you are doing?"],
   leg:leg("Rosa = os outros verbos da história","Amarelo = na agenda: am / is / are + -ing"),
   tip:'Em português, “trabalho na terça” pode ser a próxima terça. Em inglês, use '+y("am, is ou are + -ing")+' para um dia marcado: I'+y("'m working")+' on Tuesday, so can I come on Friday?'}};
 GXWHY[id]=[{x:["I want mark a consultation"],pt:["[Quero marcar] uma consulta.","[Posso mudar] o horário?"],en:["I [want to make] an appointment.","[Can I change] the time?"],tip:"Depois de want, need e I'd like vem to. Depois de can, não."},
  {x:["I working on Tuesday","What you are doing?"],pt:["[Vou trabalhar] na terça.","O que você [vai fazer] na quarta?"],en:["I['m working] on Tuesday.","What [are you doing] on Wednesday?"],tip:"Está na agenda? Use am, is ou are + -ing."},
  {x:["in Thursday at three","What time opens?"],pt:["[na] quinta às três","Que horas [abre]?"],en:["[on] Thursday at three","What time [does it open]?"],tip:"Dias usam on. A pergunta precisa de does."}];
 EXP[id]=["p|fill in|write your information on a form|preencher|Please fill in this form.","c|date of birth|the day, month and year you were born|data de nascimento|What's your date of birth?","c|Is it urgent?|Do you need help today?|É urgente?|Is it urgent, or can you wait until Monday?","c|have a check-up|see a doctor when you feel fine|fazer um check-up|I have a check-up every year.","c|What about Friday?|you say this to offer another day|E na sexta?|I'm busy on Monday. What about Friday?","c|Oh dear!|you say this when something isn't good|Puxa!|Oh dear! I lost my health card."].concat(EXP[id].filter(function(x){return !/^p\|fill in|Is it urgent/.test(x)}));
 ["After I'd like, use to + verb.","Say make an appointment or book an appointment.","You fill in a form with your information.","Use on with a day and at with a time.","In a question with a verb, use does: What time does it open?","After need, use to + verb.","A receptionist works at the front desk.","Your date of birth is the day you were born.","You want another time, so you change your appointment."].forEach(function(t,i){m.quiz[i][2]=t});
 m.quiz[6][1]=["receptionist","patient","nurse"];m.quiz[8][1]=["change","exchange","turn"];m.quiz[1][0]="You want to see the doctor next week. What do you need to do?";m.quiz[2][1]=["fill in","fill of","write in"];
 m.quiz=[0,5,1,2,8,6,7,3,4].map(function(i){return m.quiz[i]});
 m.quiz.push(["Dr Lee ___ any patients tomorrow. It's her day off.",["isn't seeing","doesn't seeing","not seeing"],"For the negative, use isn't + -ing."],["Where ___ the doctor on Monday?",["are you meeting","you are meeting","are you meet"],"In a question, are comes before you."]);
 XC.build(id,["I'd like to make an appointment.","Do I need my passport?","Can we wait outside?","She needs to rest this week."]);
 CAN[id]="register at a health centre, make an appointment and find another time when I'm busy";PTX_CAN[id]="Eu consigo me cadastrar num posto de saúde, marcar uma consulta e achar outro horário quando estou ocupado(a).";
 PTX_LS[id]={
  l1:{sit:{t:"Cadastro num posto de saúde em Sydney"},convQs:[
   ["O que você faz no posto de saúde?",["Você se cadastra e escolhe um horário.","Você vê um médico e recebe remédio.","Você muda o dia de uma consulta."],"Você quer se cadastrar e marcar a primeira consulta."],
   ["Você precisa ver um médico hoje.",["Falso","Verdadeiro","O texto não diz"],"Não é urgente. Você está bem e só quer um check-up."],
   ["Qual é a melhor hora para chegar na quinta?",["Dez para as três.","Três horas.","Dez horas."],"A consulta é às três, e você precisa chegar dez minutos antes."],
   ["O que está errado no seu formulário?",["A data de nascimento.","O seu endereço novo.","O nome do médico."],"Você escreveu a data de hoje, então o formulário diz que você nasceu hoje!"]],
   textQs:[
   ["Para quem é este folheto?",["Pacientes novos.","Médicos novos.","Funcionários de hospital."],"Ele explica como se cadastrar e marcar uma consulta."],
   ["Você pode ligar para o posto no domingo.",["Falso","Verdadeiro","O texto não diz"],"Você pode ligar de segunda a sexta. Nos outros dias, use o aplicativo."],
   ["É sábado de manhã, e você tem um problema pequeno. O que você pode fazer?",["Ir à clínica sem ligar antes.","Esperar o hospital abrir.","Ligar para o posto antes das 8h."],"Você não precisa ligar antes de ir à clínica sem hora marcada."],
   ["O que o posto pede para você fazer quando os seus planos mudam?",["Avisar no dia anterior.","Ir ao hospital.","Preencher um formulário novo."],"24 horas antes é o dia anterior."]]},
  l2:{sit:{t:"Procurando um bom horário"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Compromissos marcados: I'm working on Tuesday",prodStep:"Sua vez: ache outro horário",
   warm:XC.gx(["Depois de I'd like, use to + verbo.","Na pergunta, can vem antes de I.","Depois de need, use to + verbo.","Depois de can't, use o verbo sem to."]),
   convQs:[
   ["Por que esta ligação é tão longa?",["É difícil achar um bom horário.","O Ethan não consegue achar o seu nome.","A médica está fazendo perguntas."],"Você está ocupado(a) todos os dias, e a Dra. Lee está ocupada na sexta."],
   ["Por que terça à tarde é um horário ruim para você?",["Você tem que encontrar uma pessoa da sua família.","Você tem que falar com três clientes.","Você tem que pegar um avião para o Brasil."],"A sua irmã vai chegar, e você precisa estar no aeroporto."],
   ["A Dra. Lee vai atender pacientes na sexta.",["Falso","Verdadeiro","O texto não diz"],"Ela não vai trabalhar na sexta. Ela vai a um casamento."],
   ["O que você acha do novo horário?",["É muito cedo, mas tudo bem.","É perfeito para os seus sábados.","É muito tarde."],"Você diz “Oh dear!”, mas não tem nada na agenda nessa hora."]],
   prac:XC.gx(["Está na sua agenda, então use am + -ing.","Na pergunta, are vem antes de you.","Está na sua agenda, então use are + -ing.","My brother é uma pessoa só, então use is + -ing.","Na negativa, use isn't + -ing.","Não é permitido antes do exame. Use mustn't + verbo.","Big é uma palavra curta: bigger than."])}};
 LESSON_GAME[id]=["hoops","darts"];
})();

/* ---------- At the office (A2): 1 routines and right now · 2 polite requests · 3 your job and your company ---------- */
(function(){
 var id="office",m=mod(id),I=INPUT2[id],A="Routines and right now at work",Q="Polite requests at work: Can you…? Could you…? Could I…?",J="Talking about your job and your company",y=XC.y,r=XC.r,leg=XC.leg;
 m.sit.pic="🖨️☕👩‍💻";
 m.sit.en="It's your first day at a design company in Toronto. Your coworker Megan shows you the office.";
 m.sit.pt="É o seu primeiro dia numa empresa de design em Toronto. A sua colega Megan mostra o escritório para você.";
 ["Say work for + company, and put the type first: a tech company.","Say how long with for: For four years.","This week is temporary, so use am + -ing: I'm learning.","It's a routine, so use the present simple: I usually start.","A polite request starts with could: Could you show me…?"].forEach(function(t,i){m.sit.turns[i][2]=t});
 I.grN=1;
 I.conv=[
  ["them","Hi! Are you the new designer? I'm Megan. Welcome to the team!","Oi! Você é a pessoa nova do design? Eu sou a Megan. Boas-vindas à equipe!"],
  ["me","Thanks! It's my first day, so I'm a bit nervous.","Obrigado(a)! É o meu primeiro dia, então estou com um friozinho na barriga."],
  ["them","Don't worry! This is your desk. We usually **start** at nine and **finish** at five, but at four on Fridays.","Não se preocupe! Esta é a sua mesa. A gente geralmente começa às nove e termina às cinco, mas às sextas termina às quatro."],
  ["me","Great! And where **do** you **have** lunch?","Ótimo! E onde vocês almoçam?"],
  ["them","I usually **go** to the park, but this week I**'m eating** at my desk.","Eu geralmente vou ao parque, mas esta semana estou comendo na minha mesa."],
  ["me","Oh no! What **are** you **working** on?","Ah, não! No que você está trabalhando?"],
  ["them","I**'m designing** a website for some coffee shops. It**'s taking** forever!","Estou criando um site para umas cafeterias. Está demorando uma eternidade!"],
  ["me","I love coffee! Is there any here?","Eu adoro café! Tem aqui?"],
  ["them","Yes, and it's free! The kitchen is next to the printer.","Tem, e é de graça! A cozinha fica ao lado da impressora."],
  ["me","Perfect. I need to print my contract, too.","Perfeito. Eu preciso imprimir o meu contrato também."],
  ["them","Oh, it's Monday. The printer never **works** on Mondays. Look, Tom**'s fixing** it now.","Ah, é segunda. A impressora nunca funciona às segundas. Olhe, o Tom está consertando agora."],
  ["me","Really? **Does** he **fix** it every Monday?","Sério? Ele conserta toda segunda?"],
  ["them","Yes! He says it needs a long weekend.","Conserta! Ele diz que ela precisa de um fim de semana prolongado."],
  ["me","Ha ha! I understand that printer!","Haha! Eu entendo essa impressora!"]];
 I.brk=[0,3,7,10];I.ans=[-1,6,8,12];
 I.convQs=[
  ["What is happening in this conversation?",["Someone is starting a new job.","Two friends are having lunch.","A client is asking for a website."],"gist","It's your first day, and Megan shows you the office."],
  ["Why isn't Megan going to the park this week?",["She has a lot of work.","The weather is very cold.","The park is closed."],"inference","The website is taking forever, so she's eating at her desk."],
  ["People pay for coffee at this office.",["False","True","The text doesn't say"],"tfng","Megan says the coffee is free."],
  ["What do you learn about the printer?",["It has the same problem every week.","It's new, and it works very well.","It's in the park near the office."],"paraphrase","It never works on Mondays, and Tom fixes it every Monday."]];
 I.text.body="Hi and welcome!\n\nHere is some information for your first week. The office **opens** at 8:30, and most people **start** at nine. On Fridays we **finish** at four.\n\nWe **have** a team meeting every Tuesday. This month Tom**'s painting** the meeting room, so we**'re using** the kitchen. It's small, but the coffee is free!\n\nPlease bring a photo for your badge on Monday. Lunch isn't free, but there's a microwave, and many people **bring** food from home.\n\nI usually **work** at the desk by the door, but this week I**'m working** from home. Call me at any time!\n\nSee you soon,\nLinda Park\nOffice Manager";
 I.text.pt="Olá e boas-vindas!\n\nAqui vão algumas informações para a sua primeira semana. O escritório abre às 8h30, e a maioria das pessoas começa às nove. Às sextas terminamos às quatro.\n\nTemos uma reunião de equipe toda terça. Este mês o Tom está pintando a sala de reunião, então estamos usando a cozinha. É pequena, mas o café é de graça!\n\nTraga uma foto para o seu crachá na segunda. O almoço não é de graça, mas tem um micro-ondas, e muita gente traz comida de casa.\n\nEu geralmente trabalho na mesa perto da porta, mas esta semana estou trabalhando de casa. Pode me ligar a qualquer hora!\n\nAté logo,\nLinda Park\nGerente do escritório";
 I.textQs=[
  ["Why did Linda write this email?",["To help a new worker.","To invite the team to lunch.","To find a new meeting room."],"gist","She writes about times, meetings, the badge and lunch."],
  ["Where is the team having its meetings this month?",["In a room with free coffee.","In the meeting room.","At Linda's house."],"inference","Tom's painting the meeting room, so they're using the kitchen."],
  ["Linda works from home every week.",["False","True","The text doesn't say"],"tfng","She usually works by the door. She's working from home only this week."],
  ["What does the new worker need to take to the office on Monday?",["A picture for an ID card.","Coffee for the team.","Paint for a room."],"paraphrase","A badge is a card with your name and photo."]];
 I.cans=[["I can talk about my routine at work: I usually start at nine.","Eu sei falar da minha rotina no trabalho: I usually start at nine."],["I can say what I'm doing now or this week: I'm designing a website.","Eu sei dizer o que estou fazendo agora ou nesta semana: I'm designing a website."],["I can ask about a task: What are you working on?","Eu sei perguntar sobre uma tarefa: What are you working on?"]];
 I.l2=Object.assign({},XC.base,XC.warm(1),{who:"Manager",name:"Linda",
  sit:{t:"A job from your manager",en:"It's your third week at Brightline Design. Your manager Linda stops at your desk. She has a job for you, and you want to ask her something too.",pt:"É a sua terceira semana na Brightline Design. A sua gerente, Linda, para na sua mesa. Ela tem um trabalho para você, e você também quer pedir uma coisa a ela.",pic:"✏️🕒🙏"},
  warm:[
   ["I usually ___ the bus, but today I'm walking.",["take","am taking","takes"],"recall","Usually shows a routine, so use the present simple."],
   ["Shh! The boss ___ to a client right now.",["is talking","talks","talk"],"recall","It's happening right now, so use is + -ing."],
   ["This month we ___ a new app.",["are testing","tests","testing"],"recall","This month is temporary, so use are + -ing."],
   ["What time ___ every morning?",["do you start","are you starting","you start"],"recall","Every morning shows a routine. Use do in the question."]],
  conv:[
   ["them","Good morning! How's the coffee shop website?","Bom dia! Como está o site das cafeterias?"],
   ["me","It's going well, thanks. Megan is a great teacher.","Está indo bem, obrigado(a). A Megan é uma ótima professora."],
   ["them","Good! **Could you help** me with something? We have a meeting with a fashion company on Thursday.","Que bom! Você poderia me ajudar com uma coisa? Temos uma reunião com uma empresa de moda na quinta."],
   ["me","Sure. What do you need?","Claro. Do que você precisa?"],
   ["them","A new logo. **Can you draw** three ideas before Wednesday evening?","Um logo novo. Você pode desenhar três ideias antes de quarta à noite?"],
   ["me","OK. **Could I ask** Megan for some help?","Certo. Eu poderia pedir ajuda para a Megan?"],
   ["them","Of course. She worked with them two years ago.","Claro. Ela trabalhou com eles há dois anos."],
   ["me","Perfect. Oh, and **could I leave** early on Friday? My parents are here from Brazil.","Perfeito. Ah, e eu poderia sair mais cedo na sexta? Os meus pais vieram do Brasil e estão aqui."],
   ["them","How nice! What time?","Que legal! A que horas?"],
   ["me","At four o'clock?","Às quatro?"],
   ["them","Ha ha! On Fridays we all go home at four!","Haha! Às sextas, todo mundo vai para casa às quatro!"],
   ["me","Oh, right! Then **can I go** at three?","Ah, é mesmo! Então posso ir às três?"],
   ["them","Good try! OK, at three. But **could you send** me the logos on Tuesday, then?","Boa tentativa! Tudo bem, às três. Mas então você poderia me mandar os logos na terça?"],
   ["me","Tuesday? Er… yes. No problem, Linda!","Terça? É… sim. Sem problema, Linda!"]],
  brk:[0,4,7,11],ans:[-1,6,10,12],
  convQs:[
   ["What is the conversation about?",["A job to do and some free time.","A problem with a website.","A visit to a fashion shop."],"gist","Linda needs three logos, and you want to leave early on Friday."],
   ["Why is Megan a good person to ask?",["She knows the fashion company.","She has three logos on her desk.","She's the manager of the team."],"inference","She worked with them two years ago."],
   ["Why does Linda laugh?",["Four o'clock isn't early on Fridays.","Your parents arrived at four.","You go home at four every day."],"inference","On Fridays, everyone goes home at four."],
   ["In the end, you have more time for the logos.",["False","True","The text doesn't say"],"tfng","First it was Wednesday. Now Linda wants the logos on Tuesday."]],
  nuT:Q,nuEx:{},
  prodStep:"Your turn: Polite requests",prodTitle:["Ask for things at work or at school","Peça coisas no trabalho ou na escola"],
  prodIntro:["Think of a normal day at work or at school. Write 3 polite requests.","Pense num dia normal no trabalho ou na escola. Escreva 3 pedidos educados."],
  prodDone:["Real task: you made three polite requests","Tarefa real: você fez três pedidos educados"],prodUnit:["requests","pedidos"],
  prod:[["Ask a colleague for help","Peça ajuda a um colega","Could you show me the printer, please?"],
   ["Ask your manager or your teacher if you can do something","Pergunte ao seu gerente ou professor se você pode fazer uma coisa","Could I start at ten tomorrow?"],
   ["Ask a person to send you, give you or bring you something","Peça a uma pessoa para mandar, dar ou trazer alguma coisa","Can you send me the photos today?"]],
  need:[["\\b(could|can|would) (you|someone|somebody|anyone)\\b","Start with Could you or Can you: Could you help me, please?","Comece com Could you ou Can you: Could you help me, please?"],
   ["\\b(could|can|may) (i|we)\\b","Start with Could I or Can I: Could I start at ten?","Comece com Could I ou Can I: Could I start at ten?"],
   ["\\b(could|can|would) (you|someone|somebody|anyone)\\b","Start with Could you or Can you: Can you send me the photos?","Comece com Could you ou Can you: Can you send me the photos?"]],
  checks:[["\\b(can|could)\\s+(you|i|we|she|he)\\s+to\\b","After can and could, there is no to: Could you help me?","Depois de can e could, não use to: Could you help me?"],
   ["\\b(can|could)\\s+(you|i|we)\\s+(please\\s+)?(?!bring\\b|sing\\b|ring\\b)[a-z]+ing\\b","After can and could, use the base verb: Could you send it?","Depois de can e could, use o verbo na forma base: Could you send it?"],
   ["^\\s*(please,?\\s+)?(you|i) (could|can)\\b.*\\?","Start the question with could or can: Could you help me?","Comece a pergunta com could ou can: Could you help me?"],
   ["\\bdo (you|i) (can|could)\\b","Don't use do with can or could: Can you help me?","Não use do com can ou could: Can you help me?"],
   ["\\bexplain me\\b","Say explain it to me: Could you explain it to me?","Diga explain it to me: Could you explain it to me?"]],
  prac:[
   ["___ you open this box for me, please?",["Could","Are","Have"],"grammar","A polite request starts with could."],
   ["Could I ___ your charger for a minute?",["use","to use","using"],"grammar","After could, use the base verb, with no to."],
   ["Can you ___ that again, please?",["say","saying","to say"],"grammar","After can, use the base verb, with no to."],
   ["Excuse me, ___ sit here?",["could I","I could","do I could"],"grammar","In a question, could comes before I."],
   ["Could someone ___ the window, please?",["close","closes","to close"],"grammar","After could, the verb never has -s or to."],
   ["I ___ the client yesterday. I forgot!",["didn't call","didn't called","not called"],"grammar","After didn't, use the base verb: call."],
   ["We ___ an email when the lights went out.",["were writing","was writing","were write"],"grammar","With we, use were + -ing for an action in progress."]],
  cans:[["I can ask a coworker for help: Could you help me with something?","Eu sei pedir ajuda a um colega: Could you help me with something?"],["I can ask my manager for permission: Could I leave early on Friday?","Eu sei pedir permissão à minha gerente: Could I leave early on Friday?"],["I can say yes to a request: Sure. What do you need?","Eu sei aceitar um pedido: Sure. What do you need?"]]});
 I.l2.nuEx[Q]=["Could you help me with something?","Could I leave early on Friday?","Can you draw three ideas?"];
 I.l3=Object.assign({},XC.base,XC.warm(2),{who:"Client",name:"Sofia",
  sit:{t:"The client is early",en:"It's Thursday. Sofia, from the fashion company, arrives early for the meeting. She waits with you and asks about your job.",pt:"É quinta-feira. A Sofia, da empresa de moda, chega cedo para a reunião. Ela espera com você e pergunta sobre o seu trabalho.",pic:"👗🧑‍✈️🧀"},
  warm:[
   ["___ help me with this form, please?",["Could you","You could","Do you could"],"recall","In a question, could comes before you."],
   ["Could I ___ a question?",["ask","to ask","asking"],"recall","After could, use the base verb, with no to."],
   ["Can you ___ here for a minute, please?",["wait","waiting","to wait"],"recall","After can, use the base verb, with no to."]],
  conv:[
   ["them","Hello! I'm Sofia, from Bloom Fashion. I'm a bit early for the meeting.","Olá! Eu sou a Sofia, da Bloom Fashion. Cheguei um pouco cedo para a reunião."],
   ["me","Nice to meet you! Linda's on the phone. Please sit down.","Prazer! A Linda está ao telefone. Sente-se, por favor."],
   ["them","Thanks! So, **what do you do** here?","Obrigada! Então, o que você faz aqui?"],
   ["me","I'm a graphic designer. I **work in** the digital team, with Megan.","Trabalho com design gráfico. Fico na equipe digital, com a Megan."],
   ["them","Oh, I remember Megan! And when did you start?","Ah, eu me lembro da Megan! E quando você começou?"],
   ["me","I **started** two weeks **ago**. Before that, I **worked for** a tech company in São Paulo.","Comecei há duas semanas. Antes disso, trabalhei numa empresa de tecnologia em São Paulo."],
   ["them","São Paulo! My sister **works at** the airport there.","São Paulo! A minha irmã trabalha no aeroporto de lá."],
   ["me","Really? **What does she do**?","Sério? O que ela faz?"],
   ["them","She's a pilot. She flies here every month, and she always brings me cheese bread!","Ela é piloto. Ela voa para cá todo mês e sempre me traz pão de queijo!"],
   ["me","Lucky you! And you? Do you **work in** marketing?","Que sorte! E você? Trabalha no marketing?"],
   ["them","Yes, I'm the marketing manager. I **joined** Bloom five years **ago**.","Sim, sou a gerente de marketing. Entrei na Bloom há cinco anos."],
   ["me","The manager? Then my three logos are for you!","A gerente? Então os meus três logos são para você!"],
   ["them","Yours? Wonderful! Now I'm really excited about this meeting.","Seus? Que maravilha! Agora estou animada de verdade com esta reunião."],
   ["me","Me too. Look, here's Linda!","Eu também. Olhe, a Linda chegou!"]],
  brk:[0,4,6,9,11],ans:[-1,3,8,12],
  convQs:[
   ["What are you and Sofia doing?",["Getting to know each other.","Choosing a logo together.","Planning a trip to Brazil."],"gist","You talk about your jobs before the meeting."],
   ["You and Megan work in the same team.",["True","False","The text doesn't say"],"tfng","You work in the digital team, with Megan."],
   ["What does Sofia get because of her sister's job?",["Food from Brazil.","Free plane tickets.","Clothes from São Paulo."],"inference","Her sister flies from São Paulo and always brings cheese bread."],
   ["Why is Sofia important for you today?",["Your logos are for her company.","She's looking for a new designer.","She's your new manager."],"inference","She's the marketing manager at Bloom, and you drew the three logos."]],
  nuT:J,nuEx:{},
  prodStep:"Your turn: Talk about jobs",prodTitle:["Talk about your job or a job in your family","Fale do seu trabalho ou do trabalho de alguém da família"],
  prodIntro:["You meet a new person at a meeting or at a party. Write 3 things you say.","Você conhece uma pessoa nova numa reunião ou numa festa. Escreva 3 coisas que você diz."],
  prodDone:["Real task: you talked about jobs with a new person","Tarefa real: você falou de trabalho com uma pessoa nova"],prodUnit:["sentences","frases"],
  prod:[["Where you, a friend or someone in your family works","Onde você, um amigo ou alguém da sua família trabalha","My sister works for a small bank."],
   ["When you started a job, a course or a hobby, with ago","Quando você começou um trabalho, um curso ou um hobby, com ago","I started my English course two months ago."],
   ["Ask the new person about his or her job","Pergunte à pessoa sobre o trabalho dela","What do you do?"]],
  need:[["\\bwork(s|ed|ing)?\\s+([\\w-]+\\s+){0,3}(for|in|at|from|with|on)\\b","Use work for, work in or work at: My sister works for a small bank.","Use work for, work in ou work at: My sister works for a small bank."],
   ["\\bago\\b","Use ago: I started two months ago.","Use ago: I started two months ago."],
   ["\\b(what|where|who|when|how|do|does|did|are|is)\\b.*\\b(you|your)\\b","Ask a question: What do you do?","Faça uma pergunta: What do you do?"]],
  checks:[["\\bcompany of (technology|tech|design|software|marketing|food|clothes|fashion|cars?|travel|sales|transport|insurance|construction|engineering|energy|music|tourism)\\b","Put the type first: a tech company.","Coloque o tipo antes: a tech company."],
   ["\\bi have\\s+(\\d+|a|one|two|three|four|five|six|seven|eight|nine|ten)\\s+(years?|months?|weeks?)\\s+(here|in|at|on|of)\\b","Use ago: I started here two years ago.","Use ago: I started here two years ago."],
   ["\\bago (\\d+|a|one|two|three|four|five|six|seven|eight|nine|ten)\\b","Ago comes after the time: two years ago.","Ago vem depois do tempo: two years ago."],
   ["\\bwhat (do|does) (you|he|she) work\\b(?! (on|as)\\b)","Ask What do you do?","Pergunte What do you do?"],
   ["^(?!.*\\b(do|does|did|doesn't|didn't|can|could|and)\\b).*\\b(he|she|sister|brother|mother|father|mum|dad|wife|husband|friend|son|daughter) work (for|in|at)\\b","With he or she, the verb needs -s: She works for a bank.","Com he ou she, o verbo leva -s: She works for a bank."]],
  prac:[
   ["My cousin works ___ a big toy company.",["for","of","to"],"grammar","Use work for with a company."],
   ["My mum works ___ the train station.",["at","of","to"],"grammar","Use work at with a place."],
   ["He started this job six weeks ___.",["ago","for","since"],"grammar","Count back from now with ago: six weeks ago."],
   ["What ___ your parents do? — They're teachers.",["do","are","does"],"grammar","Your parents is plural, so use do in the question."],
   ["My brother works for ___.",["a software company","a company of software","company software"],"grammar","The type comes first: a software company."],
   ["I'm interested ___ fashion and design.",["in","for","on"],"grammar","Learn it as one piece: interested in."],
   ["Nobody ___ the phone this morning.",["answered","didn't answer","not answered"],"grammar","Nobody is negative, so the verb is positive."]],
  cans:[["I can say where I work: I work for a tech company.","Eu sei dizer onde trabalho: I work for a tech company."],["I can say when I started: I started two weeks ago.","Eu sei dizer quando comecei: I started two weeks ago."],["I can ask about a person's job: What do you do?","Eu sei perguntar a profissão de uma pessoa: What do you do?"]]});
 I.l3.nuEx[J]=["I work in the digital team.","I started two weeks ago.","My sister works at the airport."];
 GRSET(id,A,{use:"Use the present simple for routines at work: We usually start at nine. Use am, is or are + -ing for now, today, this week or this month: This week I'm eating at my desk.",
  pt:"Para a rotina, use o present simple: We usually start at nine. Para agora, hoje, esta semana ou este mês, use am, is ou are + -ing: This week I'm eating at my desk. Verbos como know, like, want, need e understand não levam -ing.",
  form:[["routine","The printer never works on Mondays."],["now","Tom's fixing it now."],["this week, this month","This week I'm eating at my desk."],["two questions","What do you do? What are you working on?"],["✗","I'm usually starting at nine. I'm needing help."]],
  ex:["I usually have lunch at one, but today I'm eating at my desk.","We have a meeting every Monday.","This month we're using the kitchen."],bad:["I'm usually starting at nine.","I usually start at nine."]});
 GRSET(id,Q,{use:"Use Can you…? or Could you…? to ask a person to do something. Use Can I…? or Could I…? to ask for permission. Could is more polite. After can and could, use the verb with no to.",
  pt:"Para pedir que alguém faça uma coisa, use Can you…? ou Could you…? Para pedir permissão, use Can I…? ou Could I…? Could é mais educado. Depois de can e could, o verbo vem sem to. A pergunta começa com Could, e não com You.",
  form:[["ask a person","Could you send me the file?"],["ask for permission","Could I leave early on Friday?"],["say yes","Sure. Of course. No problem."],["say no","Sorry, I'm busy right now."],["✗","You could help me? Could you to send it?"]],
  ex:["Could you show me the printer, please?","Could I ask Megan for some help?","Can you call me after lunch?"],bad:["You could send me the file?","Could you send me the file?"]});
 GRSET(id,J,{use:"Use work for with a company, work in with an area or a team, and work at with a place. Say when you started with ago. Ask about a job with What do you do?",
  pt:"Com a empresa, use work for: I work for a tech company. Com a área ou a equipe, use work in: in sales, in marketing. Com o lugar, use work at: at the airport. “Comecei há dois anos” é I started two years ago. “O que você faz?” é What do you do?",
  form:[["work for + company","I work for a tech company."],["work in + area or team","He works in marketing."],["work at + place","They work at the airport."],["when you started","I started here two years ago."],["ask","What do you do?"],["✗","a company of technology, I have two years here"]],
  ex:["I work for a small design company.","My sister works in sales.","I started this job six months ago."],bad:["I work in a company of technology.","I work for a tech company."]});
 GR[id].qc=[["Linda ___ a new chair, so she's looking online.",["wants","is wanting","want"]],["This week Tom ___ in the kitchen.",["is working","working","is work"]],["Could you ___ me your email address?",["give","to give","giving"]],["My aunt works ___ a food company.",["for","of","to"]]];
 XC.par(id,[
  [[["**Present simple**: routines.",["We usually **start** at nine."]],["**am / is / are + -ing**: now, today, this week, this month.",["This week I**'m eating** at my desk."]],["**know**, **like**, **want**, **need**, **understand**: no -ing.",["I **need** to print my contract."]]],
   {tips:["Usually, never and every Monday show a routine.","Now, today and this week show something temporary.","Say I need, not I'm needing."],tl:[["Eu geralmente começo às nove.","I usually start at nine."],["O Tom está consertando a impressora.","Tom's fixing the printer."],["Esta semana estou comendo na minha mesa.","This week I'm eating at my desk."]],note:"In Portuguese, you can say “Escrevo um relatório agora”. In English, now needs -ing: I'm writing a report now."},
   "EVERY Monday it STOPS. Right NOW Tom IS FIXING it.","usually,every,never,now,this week,'m eating,'s fixing,are you working",["começo|start","está consertando|'s fixing","estou comendo|I'm eating"]],
  [[["**Could you** + verb: ask a person to do something.",["**Could you help** me?"]],["**Could I** + verb: ask for permission.",["**Could I leave** early?"]],["**Can** is fine too. **Could** is more polite.",["**Can you draw** three ideas?"]]],
   {tips:["“Você poderia…?” is Could you…?","“Eu poderia…?” is Could I…?","After could, there is no to."],tl:[["Você poderia me mandar o arquivo?","Could you send me the file?"],["Eu poderia sair mais cedo?","Could I leave early?"],["Você pode me ajudar?","Can you help me?"]],note:"In Portuguese, a question can start with “Você poderia…?”. In English, could comes first: Could you…?"},
   "COULD comes first, and TO stays at home: COULD YOU help me?","Can you,Could you,Can I,Could I,please",["Você poderia|Could you","Eu poderia|Could I","Você pode|Can you"]],
  [[["**work for** + company, **work in** + area, **work at** + place.",["I **work for** a tech company.","She **works at** the airport."]],["**started** … **ago**.",["I **started** two weeks **ago**."]],["**What do you do?** asks about the job.",["**What does she do?** She's a pilot."]]],
   {tips:["“Empresa de tecnologia” is a tech company.","“Há dois anos” is two years ago.","What do you do? means What's your job?"],tl:[["Trabalho numa empresa de tecnologia.","I work for a tech company."],["Ela trabalha no marketing.","She works in marketing."],["Comecei aqui há dois anos.","I started here two years ago."]],note:"Portuguese says “Tenho dois anos de empresa”. English says when you started: I started here two years ago."},
   "Work FOR the boss, IN a team, AT a place.","work for,work in,work at,ago,What do you do",["empresa de tecnologia|tech company","trabalha no|works in","há dois anos|two years ago"]]]);
 GSL[id]={};
 GSL[id][A]={
  story:'Megan usually '+r("eats")+' in the park, but this week she'+y("\'s eating")+' at her desk. She'+y("\'s designing")+' a website. The printer never '+r("works")+' on Mondays, so Tom'+y("\'s fixing")+' it now. He '+r("fixes")+' it every Monday!',
  leg:leg("Pink = routines: present simple","Yellow = now or this week: am / is / are + -ing"),
  rule:"Use the present simple for routines. Use am, is or are + -ing for now or this week.",
  uses:[{n:"Routines",v:{ic:"🗓️",cap:"usually, never, **every Monday**"},u:"You do it again and again.",e:"We usually [start] at nine."},
   {n:"Now or this week",v:{ic:"💻",cap:"now, today, **this week**"},u:"It’s happening now, or only for a short time.",e:"This week I[’m eating] at my desk."},
   {n:"No -ing",v:{s:[["know","v"],["like","v"],["want","v"],["need","v"]],note:"✗ I’m needing help now"},u:"These verbs don’t use -ing, even with now.",e:"I [need] to print my contract now."}],
  pt:"Eu começo às nove = I start at nine · Esta semana estou comendo aqui = This week I'm eating here",
  bad:["Right now I write a report.",'Right now I'+y("'m writing")+' a report.'],
  tip:'In Portuguese, “Escrevo um relatório agora” is possible. In English, now needs -ing: I'+y("'m writing")+' a report now. For a routine, there is no am: I '+r("write")+' reports every Friday.',
  qs:[["She usually ___ to the office.",["walks","is walking","walk"]],["Where's Linda? — She ___ to a client.",["is talking","talks","talk"]],["Why is Megan's lunch different this week in the story?",["She's busy with a website.","The park is closed.","She's helping Tom."]]],
  ptx:{rule:"Use o present simple para rotinas. Use am, is ou are + -ing para agora ou esta semana.",n:["Rotinas","Agora ou esta semana","Sem -ing"],u:["Você faz isso várias vezes.","Está acontecendo agora ou só por pouco tempo.","Estes verbos não usam -ing, nem com now."],note:[null,null,"✗ I’m needing help now"],
   leg:leg("Rosa = rotinas: present simple","Amarelo = agora ou esta semana: am / is / are + -ing"),
   tip:'Em português, dá para dizer “Escrevo um relatório agora”. Em inglês, now precisa de -ing: I'+y("'m writing")+' a report now. Na rotina, não tem am: I '+r("write")+' reports every Friday.'}};
 GSL[id][Q]={
  story:'Linda '+r("stops")+' at your desk. “'+y("Could you help")+' me?” You '+r("say")+' yes, and then you '+r("ask")+': “'+y("Could I leave")+' early on Friday?” She '+r("agrees")+', but she '+r("wants")+' something too: “'+y("Could you send")+' me the logos on Tuesday?”',
  leg:leg("Pink = the other verbs in the story","Yellow = polite requests: could + person + verb"),
  rule:"Could you…? asks a person to do something. Could I…? asks for permission.",
  uses:[{n:"Ask a person",v:{s:[["Could","k"],["you","n"],["send it?","v"]]},u:"Can you is fine too. Could is more polite.",e:"[Could] you [send] me the logos?"},
   {n:"Ask for permission",v:{s:[["Could","k"],["I","n"],["leave early?","v"]]},u:"You want to know if it’s OK.",e:"[Could] I [leave] early on Friday?"},
   {n:"Could comes first",v:{ic:"🥇",cap:"**Could you** help me? ✗ You could help me?"},u:"Start with could, and don’t use to.",e:"[Could] you [help] me with something?"}],
  pt:"Você poderia me mandar…? = Could you send me…? · Eu poderia sair mais cedo? = Could I leave early?",
  bad:["Could you to send me the file?",'Could you '+y("send")+' me the file?'],
  tip:'In Portuguese, you can start with “Você poderia…?”. In English, change the order: '+y("Could you")+' help me? After could, use the verb with no to.',
  qs:[["___ you wait here for a minute, please?",["Could","Do","Are"]],["Could I ___ this chair, please?",["take","to take","taking"]],["What does Linda want in the end in the story?",["The logos on Tuesday.","A free Friday.","Help from Megan."]]],
  ptx:{rule:"Could you…? pede que a pessoa faça uma coisa. Could I…? pede permissão.",n:["Peça a uma pessoa","Peça permissão","Could vem primeiro"],u:["Can you também serve. Could é mais educado.","Você quer saber se pode.","Comece com could e não use to."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = pedidos educados: could + pessoa + verbo"),
   tip:'Em português, você pode começar com “Você poderia…?”. Em inglês, mude a ordem: '+y("Could you")+' help me? Depois de could, use o verbo sem to.'}};
 GSL[id][J]={
  story:'Sofia '+r("arrives")+' early and '+r("asks")+': “'+y("What do you do")+'?” You '+y("work in")+' the digital team. You '+y("started")+' two weeks '+y("ago")+'. Her sister '+y("works at")+' the airport in São Paulo, and Sofia '+r("loves")+' cheese bread!',
  leg:leg("Pink = the other verbs in the story","Yellow = words for jobs"),
  rule:"Work for a company, in an area or a team, at a place.",
  uses:[{n:"Work for a company",v:{ic:"🏢",cap:"a **tech** company ✗ a company of technology"},u:"The type of company comes first.",e:"I [worked for] a tech company."},
   {n:"Work in or work at?",v:{two:[["work in","marketing",0],["work at","the airport",1]]},u:"Use in for the area or team and at for the place.",e:"I [work in] marketing. She [works at] the airport."},
   {n:"When you started",v:{s:[["I started","v"],["two weeks","n"],["ago","k"]],note:"✗ I have two weeks here"},u:"Use the past simple, and put ago at the end.",e:"I [started] two weeks [ago]."}],
  pt:"empresa de tecnologia = a tech company · Comecei há duas semanas = I started two weeks ago",
  bad:["I have two years in this company.",'I '+y("started")+' here two years '+y("ago")+'.'],
  tip:'“O que você faz?” is '+y("What do you do?")+' The first do makes the question, and the second do is the verb “fazer”. Answer with your job: I’m a designer.',
  qs:[["She works ___ a travel company.",["for","of","to"]],["They joined the team a month ___.",["ago","for","since"]],["Who is at the airport in the story?",["Sofia's sister.","Megan.","Your manager."]]],
  ptx:{rule:"Work for com a empresa, in com a área ou a equipe, at com o lugar.",n:["Trabalhar numa empresa","Work in ou work at?","Quando você começou"],u:["O tipo da empresa vem antes.","Use in para a área ou equipe e at para o lugar.","Use o past simple e coloque ago no fim."],note:[null,null,"✗ I have two weeks here"],
   leg:leg("Rosa = os outros verbos da história","Amarelo = palavras sobre trabalho"),
   tip:'“O que você faz?” é '+y("What do you do?")+' O primeiro do faz a pergunta, e o segundo do é o verbo “fazer”. Responda com a sua profissão: I’m a designer.'}};
 GXWHY[id][0].tip="Agora e esta semana usam am, is ou are + -ing.";
 EXP[id]=["c|Welcome to the team!|you say this to a new coworker|Boas-vindas à equipe!|Welcome to the team! Here's your desk.","c|It's taking forever!|It's very slow.|Está demorando uma eternidade!|This update is taking forever!","c|a long weekend|a weekend with three or four free days|um fim de semana prolongado|We're at the beach for a long weekend.","c|work from home|do your job at home|trabalhar de casa|Linda's working from home this week.","c|Good try!|you say this with a smile when a person asks for a bit more|Boa tentativa!|Two days off? Good try!","c|Lucky you!|you say this when a person has something good|Que sorte!|Free coffee? Lucky you!"].concat(EXP[id].filter(function(x){return !/Welcome to the team|taking forever/.test(x)}));
 ["With I, the verb has no -s: I work.","Use work in with an area: in marketing.","Right now needs am + -ing.","Every Monday is a routine, so use the present simple.","Look! shows that it's happening now.","A polite request starts with could.","You ask for permission with Could I…?","Count back from now with ago: two years ago.","What do you do? asks about a job."].forEach(function(t,i){m.quiz[i][2]=t});
 m.quiz[6][1]=["Could","Am","Have"];m.quiz=[2,3,4,0,5,6,1,7,8].map(function(i){return m.quiz[i]});
 XC.opt(BK[id].g,"___ I leave early today?|Could|","Have|Am");
 XC.build(id,["I'm writing a report right now.","We have a meeting every Monday.","We need more chairs in here.","I'm wearing my best shoes today."]);
 CAN[id]="talk about my routine at work, say what I'm doing this week, ask for things politely and talk about my job";PTX_CAN[id]="Eu consigo falar da minha rotina no trabalho, dizer o que estou fazendo esta semana, fazer pedidos educados e falar da minha profissão.";
 PTX_LS[id]={
  l1:{sit:{t:"Seu primeiro dia num escritório novo"},convQs:[
   ["O que está acontecendo nesta conversa?",["Uma pessoa está começando num emprego novo.","Dois amigos estão almoçando.","Um cliente está pedindo um site."],"É o seu primeiro dia, e a Megan mostra o escritório."],
   ["Por que a Megan não está indo ao parque esta semana?",["Ela tem muito trabalho.","O tempo está muito frio.","O parque está fechado."],"O site está demorando demais, então ela está comendo na mesa dela."],
   ["As pessoas pagam pelo café neste escritório.",["Falso","Verdadeiro","O texto não diz"],"A Megan diz que o café é de graça."],
   ["O que você descobre sobre a impressora?",["Ela tem o mesmo problema toda semana.","Ela é nova e funciona muito bem.","Ela fica no parque perto do escritório."],"Ela nunca funciona às segundas, e o Tom conserta toda segunda."]],
   textQs:[
   ["Por que a Linda escreveu este e-mail?",["Para ajudar uma pessoa nova na empresa.","Para convidar a equipe para almoçar.","Para achar uma sala de reunião nova."],"Ela escreve sobre horários, reuniões, o crachá e o almoço."],
   ["Onde a equipe está fazendo as reuniões este mês?",["Numa sala com café de graça.","Na sala de reunião.","Na casa da Linda."],"O Tom está pintando a sala de reunião, então eles estão usando a cozinha."],
   ["A Linda trabalha de casa toda semana.",["Falso","Verdadeiro","O texto não diz"],"Ela geralmente trabalha perto da porta. Só esta semana está trabalhando de casa."],
   ["O que a pessoa nova precisa levar ao escritório na segunda?",["Uma foto para um cartão de identificação.","Café para a equipe.","Tinta para uma sala."],"Badge é um crachá, com o seu nome e a sua foto."]]},
  l2:{sit:{t:"Um trabalho da sua gerente"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Pedidos educados no trabalho: Can you…? Could you…? Could I…?",prodStep:"Sua vez: pedidos educados",
   warm:XC.gx(["Usually mostra uma rotina, então use o present simple.","Está acontecendo agora, então use is + -ing.","This month é temporário, então use are + -ing.","Every morning mostra uma rotina. Use do na pergunta."]),
   convQs:[
   ["Sobre o que é a conversa?",["Um trabalho para fazer e um tempo livre.","Um problema com um site.","Uma visita a uma loja de moda."],"A Linda precisa de três logos, e você quer sair mais cedo na sexta."],
   ["Por que a Megan é uma boa pessoa para ajudar?",["Ela conhece a empresa de moda.","Ela tem três logos na mesa dela.","Ela é a gerente da equipe."],"Ela trabalhou com eles há dois anos."],
   ["Por que a Linda ri?",["Quatro horas não é cedo às sextas.","Os seus pais chegaram às quatro.","Você vai para casa às quatro todo dia."],"Às sextas, todo mundo vai para casa às quatro."],
   ["No fim, você tem mais tempo para os logos.",["Falso","Verdadeiro","O texto não diz"],"Primeiro era quarta. Agora a Linda quer os logos na terça."]],
   prac:XC.gx(["Um pedido educado começa com could.","Depois de could, use o verbo na forma base, sem to.","Depois de can, use o verbo na forma base, sem to.","Na pergunta, could vem antes de I.","Depois de could, o verbo nunca leva -s nem to.","Depois de didn't, use o verbo na forma base: call.","Com we, use were + -ing para uma ação em andamento."])},
  l3:{sit:{t:"A cliente chegou cedo"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",nuT:"Falar do seu trabalho e da sua empresa",prodStep:"Sua vez: fale de trabalho",
   warm:XC.gx(["Na pergunta, could vem antes de you.","Depois de could, use o verbo na forma base, sem to.","Depois de can, use o verbo na forma base, sem to."]),
   convQs:[
   ["O que você e a Sofia estão fazendo?",["Se conhecendo melhor.","Escolhendo um logo juntos.","Planejando uma viagem ao Brasil."],"Vocês falam do trabalho de cada um antes da reunião."],
   ["Você e a Megan trabalham na mesma equipe.",["Verdadeiro","Falso","O texto não diz"],"Você trabalha na equipe digital, com a Megan."],
   ["O que a Sofia ganha por causa do trabalho da irmã?",["Comida do Brasil.","Passagens de avião de graça.","Roupas de São Paulo."],"A irmã dela voa de São Paulo e sempre traz pão de queijo."],
   ["Por que a Sofia é importante para você hoje?",["Os seus logos são para a empresa dela.","Ela está procurando um designer novo.","Ela é a sua nova gerente."],"Ela é a gerente de marketing da Bloom, e você desenhou os três logos."]],
   prac:XC.gx(["Use work for com a empresa.","Use work at com o lugar.","Conte para trás a partir de agora com ago: six weeks ago.","Your parents está no plural, então use do na pergunta.","O tipo vem antes: a software company.","Aprenda como um bloco: interested in.","Nobody já é negativo, então o verbo fica afirmativo."])}};
 LESSON_GAME[id]=["penalty","race","darts"];
})();
