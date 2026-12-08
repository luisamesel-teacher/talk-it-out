/* A2 · a2-6 People & places (08/12): one point per lesson */
(function(){
 var A=INPUT2["a2-6"],PL=PTX_LS["a2-6"],G=GSL["a2-6"],PX=GSPTX["a2-6"],M6=mod("a2-6"),
  y=function(s){return s.replace(/\[([^\]]+)\]/g,'<b class="gsy">$1</b>').replace(/\{([^}]+)\}/g,'<b class="gsr">$1</b>')},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  pt=function(t,o){PX[t]=Object.assign(PX[t]||{},o);G[t].ptx=Object.assign(G[t].ptx||{},o)},
  R="Relative pronouns: who, which, where, that",N="Don't repeat the person or thing",T="That: drop it or keep it?",L="Describing people: What does she look like?",
  NG=["New grammar","Gramática nova"];
 /* ---------- Lesson 1: who, which, where, that ---------- */
 A.grN=1;
 A.conv=[
  ["them","So, Ana, do you know anyone here?","E aí, Ana, você conhece alguém aqui?"],
  ["me","Only you and the girl **who** lives next door to you.","Só você e a menina que mora ao lado da sua casa."],
  ["them","Oh, Maya! She's the girl **who** made the cake. She's a great cook.","Ah, a Maya! Ela é a menina que fez o bolo. Ela cozinha muito bem."],
  ["me","It looks delicious. And what's that big box on the table?","Parece delicioso. E o que é aquela caixa grande na mesa?"],
  ["them","It's the present **which** my brother bought. He always buys expensive things!","É o presente que o meu irmão comprou. Ele sempre compra coisas caras!"],
  ["me","Ha! Is he the man **who**'s playing the guitar?","Ha! Ele é o homem que está tocando violão?"],
  ["them","No, that's Dan, a friend from university. He plays beautifully.","Não, aquele é o Dan, um amigo da faculdade. Ele toca lindamente."],
  ["me","He does! Is this the flat **where** you lived as a child?","Toca mesmo! Este é o apartamento onde você morou quando era criança?"],
  ["them","Yes! This is the room **where** I slept. Now it's my mum's office.","É, sim! Este é o quarto onde eu dormia. Agora é o escritório da minha mãe."],
  ["me","I love the photos on the wall. Who's the woman **who**'s wearing a red hat?","Adoro as fotos na parede. Quem é a mulher que está de chapéu vermelho?"],
  ["them","My grandma! She's the person **that** taught me to dance.","A minha avó! Ela é a pessoa que me ensinou a dançar."],
  ["me","She looks really happy. Does she still dance?","Ela parece muito feliz. Ela ainda dança?"],
  ["them","Every Sunday! It's the thing **that** makes her happiest.","Todo domingo! É a coisa que mais deixa ela feliz."],
  ["me","I love that. Come on, let's dance too!","Adorei. Vem, vamos dançar também!"]];
 A.brk=[0,3,7,9];A.ans=[-1,6,8,12];
 A.convQs=[
  ["What is the conversation about?",["Who is who at Lucy's party.","Organising a surprise party for Lucy.","Dance lessons with Lucy's grandma."],"gist","You ask about the people at the party, and Lucy explains who they are."],
  ["What do we know about Lucy's brother?",["He spends a lot on presents.","He plays the guitar very well.","He met Dan at university."],"paraphrase","He always buys expensive things, so he spends a lot. The man with the guitar is Dan."],
  ["What can we guess about the party?",["It's at Lucy's childhood home.","It's at the flat where Dan lives.","It's in Maya's flat next door."],"inference","Lucy lived in this flat as a child, and she slept in one of the rooms."],
  ["Lucy's grandma doesn't dance any more.",["False","True","The text doesn't say"],"tfng","She still dances every Sunday."]];
 A.text.body="Are you a student **who** needs a quiet place? We have a bright room in a flat **where** three friendly students live. The room has a desk, a comfortable bed and a big window **which** looks onto a park. The kitchen is small but clean, and there's a garden **where** you can relax. The bus **that** goes to the university stops at the door. Rent: £400 a month, bills included. We're looking for someone **who** is tidy and quiet in the evenings. Message Priya!";
 A.text.pt="Você é um estudante que precisa de um lugar tranquilo? Temos um quarto claro num apartamento onde moram três estudantes simpáticos. O quarto tem uma escrivaninha, uma cama confortável e uma janela grande que dá para um parque. A cozinha é pequena, mas limpa, e há um jardim onde você pode relaxar. O ônibus que vai para a universidade para na porta. Aluguel: £400 por mês, contas incluídas. Procuramos alguém que seja organizado e silencioso à noite. Mande uma mensagem para a Priya!";
 A.textQs=[
  ["What is the advert for?",["Finding a new flatmate.","Selling a flat near the park.","Renting a whole flat to a family."],"gist","Three students live in the flat, and they want one more person."],
  ["“Bills included” means…",["the rent covers water and electricity.","you pay for water and electricity separately.","the students pay the rent together."],"vocab","You pay £400, and the water and electricity are in that price."],
  ["Who would probably NOT be happy in this flat?",["Someone who plays loud music late.","A student who studies a lot.","Someone who needs a bus to the university."],"inference","They want someone who is quiet in the evenings."],
  ["It's hard to get to the university from the flat.",["False","True","The text doesn't say"],"tfng","The bus that goes to the university stops at the door."]];
 Object.assign(PL.l1,{convQs:[
   ["Sobre o que é a conversa?",["Quem é quem na festa da Lucy.","Organizar uma festa surpresa para a Lucy.","Aulas de dança com a avó da Lucy."],"Você pergunta sobre as pessoas da festa, e a Lucy explica quem elas são."],
   ["O que sabemos sobre o irmão da Lucy?",["Ele gasta muito com presentes.","Ele toca violão muito bem.","Ele conheceu o Dan na faculdade."],"Ele sempre compra coisas caras, então gasta muito. O homem do violão é o Dan."],
   ["O que dá para deduzir sobre a festa?",["É na casa onde a Lucy passou a infância.","É no apartamento onde o Dan mora.","É no apartamento da Maya, ao lado."],"A Lucy morou neste apartamento quando era criança e dormia num dos quartos."],
   ["A avó da Lucy não dança mais.",["Falso","Verdadeiro","O texto não diz"],"Falso. Ela ainda dança todo domingo."]],
  textQs:[
   ["Para que é o anúncio?",["Encontrar um novo colega de apartamento.","Vender um apartamento perto do parque.","Alugar um apartamento inteiro para uma família."],"Três estudantes moram no apartamento e querem mais uma pessoa."],
   ["“Bills included” quer dizer…",["que o aluguel inclui água e luz.","que você paga água e luz separadamente.","que os estudantes pagam o aluguel juntos."],"Você paga £400, e a água e a luz já estão nesse valor."],
   ["Quem provavelmente NÃO ficaria feliz neste apartamento?",["Alguém que ouve música alta tarde da noite.","Um estudante que estuda muito.","Alguém que precisa de ônibus para a universidade."],"Eles querem alguém que seja silencioso à noite."],
   ["É difícil chegar à universidade saindo do apartamento.",["Falso","Verdadeiro","O texto não diz"],"Falso. O ônibus que vai para a universidade para na porta."]]});
 M6.sit.en="You are at your friend Lucy's birthday party. You don't know many people, so Lucy tells you who they are.";M6.sit.pt="Você está na festa de aniversário da sua amiga Lucy. Você não conhece muita gente, então a Lucy conta quem é quem.";
 M6.sit.turns[3]=["And who's the man with the guitar?",["He's the musician who played at my cousin's wedding.","He's the musician which played at my cousin's wedding.","He's the musician where played at my cousin's wedding."],"People → who."];
 G[R].rule="Use who for people, which for things and where for places. That can replace who or which.";
 pt(R,{rule:"Use who para pessoas, which para coisas e where para lugares. That pode substituir who ou which."});
 GR["a2-6"].pts[0].ex=["She's the teacher who helped me.","This is the bus which goes to the beach.","That's the café where we met."];
 /* ---------- Lesson 2: don't repeat the person or thing ---------- */
 Object.assign(A.l2,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["The doctor ___ saw my dad is from Peru.",["who","which","where"],"recall","A doctor is a person, so use who."],
   ["Is there a train ___ stops at the airport?",["that","who","where"],"recall","A train is a thing, so use that or which."],
   ["That's the park ___ I learned to ride a bike.",["where","which","who"],"recall","I learned in that park. For a place, use where."]],
  conv:[
   ["them","Good afternoon. How can I help?","Boa tarde. Como posso ajudar?"],
   ["me","Hi. I lost a backpack on the train **that arrived** from Oxford at ten.","Oi. Perdi uma mochila no trem que chegou de Oxford às dez."],
   ["them","OK. Can you describe it?","Certo. Você pode descrever a mochila?"],
   ["me","It's a dark green backpack **which has** a small yellow sun on the front.","É uma mochila verde-escura que tem um solzinho amarelo na frente."],
   ["them","What was inside?","O que tinha dentro?"],
   ["me","A laptop, a red umbrella and a book **that I borrowed** from a friend.","Um notebook, um guarda-chuva vermelho e um livro que peguei emprestado de uma amiga."],
   ["them","Hmm. A man **who works** on the trains brought some bags this morning.","Hum. Um homem que trabalha nos trens trouxe algumas mochilas hoje de manhã."],
   ["me","Really? Where are they?","Sério? Onde elas estão?"],
   ["them","In the room **where we keep** everything. One moment… Is this the one?","Na sala onde a gente guarda tudo. Um momento… É esta?"],
   ["me","No, that's like the one **that my brother has**. Mine isn't blue.","Não, essa é igual à que o meu irmão tem. A minha não é azul."],
   ["them","And this one?","E esta?"],
   ["me","Yes! That's it! The sun is a bit dirty, but it's here!","Sim! É essa! O sol está meio sujo, mas está aqui!"],
   ["them","Great! Please check the things **that you left** inside.","Ótimo! Por favor, confira as coisas que você deixou dentro."],
   ["me","Laptop, umbrella, book… and a banana **that I forgot** last week. Oh dear!","Notebook, guarda-chuva, livro… e uma banana que eu esqueci na semana passada. Ai, ai!"]],
  brk:[0,4,6,10],ans:[-1,5,9,11],
  convQs:[
   ["What is the conversation mainly about?",["Getting a lost bag back.","Buying a new backpack.","Complaining about a late train."],"gist","You describe your backpack, and the officer finds it."],
   ["The book in the backpack belongs to you.",["False","True","The text doesn't say"],"tfng","You borrowed it from a friend, so it belongs to your friend."],
   ["Why do you say no to the first backpack?",["It's the wrong colour.","It's the wrong size.","It's my brother's bag."],"inference","The first one is blue, and you lost a green one."],
   ["How did your backpack get to the office?",["A train worker took it there.","My brother found it on the train.","My friend took it there."],"paraphrase","A man who works on the trains brought some bags, and yours was one of them."]],
  nuT:N,nuLabel:"New grammar",nuEyebrow:NG,
  nuEx:{},
  prodStep:"Your turn: describe a thing, a person and a place",prodTitle:["Describe a thing, a person and a place","Descreva uma coisa, uma pessoa e um lugar"],prodDone:["Real task: describe a thing, a person and a place","Tarefa real: descrever uma coisa, uma pessoa e um lugar"],
  prac:[
   ["The woman ___ upstairs has three dogs.",["who lives","who she lives","lives who"],"grammar","Who already means the woman. Don't add she."],
   ["I can't find the tickets that you ___.",["bought","bought them","bought it"],"grammar","That already means the tickets. Don't add them."],
   ["Which sentence is right?",["The film that we saw was very long.","The film that we saw it was very long.","The film who we saw was very long."],"grammar","That already means the film, so don't add it."],
   ["The boots that she ordered ___ too small.",["are","they are","them are"],"grammar","The boots are too small. Don't start again with they."],
   ["This is the beach where ___ last summer.",["we swam","we swam there","swam we"],"grammar","Where already means the beach. Don't add there."],
   ["I work in a shop ___ sells old furniture.",["which","who","where"],"grammar","The shop sells furniture. Use which or that, because it is the subject of sells."],
   ["I have ___ who speaks Japanese.",["a friend","friend","friends of mine"],"grammar","One person, first time: a friend. The verb speaks has -s, so it is only one person."]],
  cans:[["I can describe a lost thing: a backpack which has a yellow sun.","Eu sei descrever um objeto perdido: a backpack which has a yellow sun."],["I can say which person I mean: a man who works on the trains.","Eu sei dizer de qual pessoa estou falando: a man who works on the trains."],["I can stop before it or them: the book that I borrowed.","Eu sei parar antes do it ou do them: the book that I borrowed."]]});
 A.l2.nuEx[N]=["A man who works on the trains brought some bags.","It's a backpack which has a small yellow sun on the front.","I had a book that I borrowed from a friend."];
 Object.assign(PL.l2,{nuLabel:"Gramática nova",prodStep:"Sua vez: descreva uma coisa, uma pessoa e um lugar",warmLabel:"Você lembra?",
  warm:[[null,null,"Doctor é uma pessoa, então use who."],[null,null,"Trem é uma coisa, então use that ou which."],[null,null,"Eu aprendi naquele parque. Para lugar, use where."]],
  convQs:[
   ["Sobre o que é a conversa, principalmente?",["Recuperar uma mochila perdida.","Comprar uma mochila nova.","Reclamar de um trem atrasado."],"Você descreve a sua mochila, e o funcionário a encontra."],
   ["O livro que está na mochila é seu.",["Falso","Verdadeiro","O texto não diz"],"Falso. Você pegou o livro emprestado, então ele é da sua amiga."],
   ["Por que você diz não para a primeira mochila?",["A cor está errada.","O tamanho está errado.","É a mochila do meu irmão."],"A primeira é azul, e você perdeu uma verde."],
   ["Como a sua mochila chegou à seção?",["Um funcionário do trem levou.","O meu irmão achou no trem.","A minha amiga levou."],"Um homem que trabalha nos trens trouxe algumas mochilas, e a sua era uma delas."]],
  prac:[[null,null,"Who já é a mulher. Não coloque she."],[null,null,"That já são os ingressos. Não coloque them."],["Qual frase está certa?",null,"That já é o filme, então não coloque it."],[null,null,"As botas são pequenas demais. Não recomece com they."],[null,null,"Where já é a praia. Não coloque there."],[null,null,"A loja vende móveis. Use which ou that, porque é o sujeito de sells."],[null,null,"Uma pessoa, citada pela primeira vez: a friend. O verbo speaks tem -s, então é uma pessoa só."]]});
 Object.assign(GR["a2-6"].pts[1],{use:"Who, which, that and where already stand for the person, thing or place. Don't add he, she, it, them or there again.",pt:"Who, which, that e where já representam a pessoa, a coisa ou o lugar. Não repita he, she, it, them ou there depois.",
  form:[["✗","the boy who he lives here"],["✓","the boy who lives here"],["✗","the book that I read it"],["✓","the book that I read"],["✗","the café where we met there"],["✓","the café where we met"]],ex:["That's the phone that I bought last week.","The people who live here are friendly."]});
 GX["a2-6"][1].tips[1]="The thing comes before that, so don't say it again at the end: the keys that I lost.";
 Object.assign(G[N],{story:y("You {lost} a backpack. “It's a backpack [which has] a small yellow sun,” you {say}. The officer {finds} it. A man [who works] on the trains {brought} it. And the book [that you borrowed] {is} inside!"),
  leg:leg("Pink = the other verbs in the story","Yellow = who, which, that + verb, with no he, she or it"),
  vis:'<div class="gsvis gsstrip" role="img" aria-label="the book that I borrowed: that already means the book"><span>the book</span><span class="gsxtra"><b class="gsy">that</b> I borrowed<small>that = the book, so stop here</small></span></div>',
  rule:"Who, which and that already mean the person or thing. Don't add he, she, it or them.",
  pt:"a mochila que eu perdi = the backpack that I lost (✗ lost it)",
  bad:["This is the bag that I lost it.",y("This is the bag that I [lost].")],
  tip:y("Some Brazilians say “a mulher que ela me ajudou”. In English, this is always a mistake. Say the woman [who helped] me and the bag [that I lost]."),
  qs:[["A man ___ on the trains found my bag.",["who works","who he works","which works"]],["The umbrella that ___ is red.",["I lost","I lost it","lost it"]],["What is on the front of the backpack?",["A small sun.","A small train.","A red umbrella."]]]});
 G[N].uses=[{n:"who = the person",v:{s:[["the people","n"],["who","k"],["live here","v"]],note:"✗ who they live here"},u:"No he, she or they after who.",e:"The people **who** [live] here are friendly."},
  {n:"which / that = the thing",v:{s:[["the keys","n"],["that","k"],["I lost","v"]],note:"✗ that I lost them"},u:"No it or them at the end.",e:"This is the jacket **that** I [bought]."},
  {n:"where = the place",v:{s:[["the room","n"],["where","k"],["I sleep","v"]],note:"✗ where I sleep there"},u:"No there at the end.",e:"That’s the café **where** we [met]."}];
 pt(N,{rule:"Who, which e that já são a pessoa ou a coisa. Não coloque he, she, it ou them depois.",n:["who = a pessoa","which / that = a coisa","where = o lugar"],u:["Nada de he, she ou they depois de who.","Nada de it ou them no final.","Nada de there no final."],
  leg:leg("Rosa = os outros verbos da história","Amarelo = who, which, that + verbo, sem he, she ou it"),
  tip:y("Às vezes dizemos “a mulher que ela me ajudou”. Em inglês, isso é sempre um erro. Diga the woman [who helped] me e the bag [that I lost].")});
 /* ---------- Lesson 3: that, drop it or keep it ---------- */
 Object.assign(A.l3,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["The boy who ___ my wallet was very kind.",["found","he found","found it"],"recall","Who already means the boy. Don't add he."],
   ["Which sentence is right?",["This is the jacket that I want.","This is the jacket that I want it.","This is the jacket who I want."],"recall","That already means the jacket, so don't add it."],
   ["The hotel where we ___ was very quiet.",["stayed","stayed there","stayed it"],"recall","Where already means the hotel. Don't add there."]],
  conv:[
   ["them","I need a new flatmate. The guy **that lived** here before played the drums at night!","Preciso de alguém novo para dividir o apartamento. O cara que morava aqui antes tocava bateria à noite!"],
   ["me","Ha! And the room? Is it the one **that has** a balcony?","Ha! E o quarto? É aquele que tem varanda?"],
   ["them","Yes, it's the room **my cousin used** last summer.","É, é o quarto que o meu primo usou no verão passado."],
   ["me","It's lovely! Can I see the photos **you took**?","Ele é lindo! Posso ver as fotos que você tirou?"],
   ["them","Here. What do you think?","Aqui. O que você acha?"],
   ["me","Hmm, they're very dark. The ones **I took** last Sunday are better!","Hum, estão muito escuras. As que eu tirei no domingo passado são melhores!"],
   ["them","Great, I need those for the ad! Now, the person. I want someone **I can cook** with.","Ótimo, preciso dessas para o anúncio! Agora, a pessoa. Quero alguém com quem eu possa cozinhar."],
   ["me","Yes. Someone **that likes** cooking… and cleaning!","Isso. Alguém que goste de cozinhar… e de limpar!"],
   ["them","Exactly! And the flat is near the market **that opened** in May, five minutes from the station.","Exatamente! E o apartamento fica perto do mercado que abriu em maio, a cinco minutos da estação."],
   ["me","Good. That's the kind of detail **people want**. Anything else?","Que bom. É o tipo de detalhe que as pessoas querem. Mais alguma coisa?"],
   ["them","Yes, one thing. No drums!","Sim, uma coisa. Nada de bateria!"]],
  brk:[0,3,6,8],ans:[-1,2,5,9],
  convQs:[
   ["What are you doing in this conversation?",["Helping Lucy with an ad.","Looking for a flat with Lucy.","Teaching Lucy to cook."],"gist","Lucy needs a flatmate, and you help her with the ad for the room."],
   ["What was the problem with the last flatmate?",["He was too noisy.","He was very untidy.","He never cooked."],"inference","He played the drums at night."],
   ["Why are your photos better for the ad?",["They have more light.","They show the balcony.","They show the kitchen."],"inference","Lucy's photos are very dark."],
   ["What do you think people want to know?",["Where the flat is.","Who lived there before.","How old the market is."],"paraphrase","The detail is about the area. The flat is five minutes from the station."]],
  nuT:T,nuLabel:"New grammar",nuEyebrow:NG,nuEx:{},
  prodIntro:["Write 3 sentences for the ad. Use that before a verb, and drop it before I, you or people.","Escreva 3 frases para o anúncio. Use that antes de um verbo e tire o that antes de I, you ou people."],
  prodUnit:["sentences","frases"],
  prod:[["The place, with that or which","O lugar, com that ou which","It's a bright room in a flat that has a big balcony."],["A good thing near there, with no that","Uma coisa boa ali perto, sem that","The café I like best is two minutes away."],["The person you want, with who or that","A pessoa que você procura, com who ou that","I'd like a flatmate that likes cooking and keeps things clean."]],
  need:[["\\b(which|that)\\b","Use that or which: a flat that has a big balcony.","Use that ou which: a flat that has a big balcony."],
   ["\\S+\\s+(i|we|you|they|he|she|people|everyone|everybody|students|families|children|kids|teenagers|locals|my \\w+)\\s+\\w+","Put I, you or people after the thing: the café I like, the food people love.","Coloque I, you ou people depois da coisa: the café I like, the food people love."],
   ["\\b(who|that)\\b","Use who or that: a person who likes cooking.","Use who ou that: a person who likes cooking."]],
  prac:[
   ["The soup ___ is delicious.",["you made","made you","you made it"],"grammar","The soup (that) you made. You come next, so that can go. Don't add it."],
   ["My sister knows a man ___ clocks.",["that repairs","repairs","that he repairs"],"grammar","A verb comes next, so keep that."],
   ["In which sentence can you drop that?",["The bus that I take is always full.","The bus that stops here is always full.","The bus that goes to York is always full."],"grammar","I come after that, so that can go: The bus I take is always full."],
   ["“I think that it's a good idea.” Which sentence is also right?",["I think it's a good idea.","I think is a good idea.","I think what it's a good idea."],"grammar","After think, that can go. But keep it's, because the sentence needs a subject."],
   ["The neighbours ___ were very friendly.",["we invited","we invited them","invited we"],"grammar","The neighbours (that) we invited. Don't add them."],
   ["The phone that ___ was under the sofa.",["I lost","I lost it","lost it"],"grammar","That already means the phone, so don't add it."],
   ["My new flatmate sings very ___.",["badly","bad","worse"],"grammar","How does he sing? Use an adverb: badly."]],
  cans:[["I can write an ad for a room: a flat that has a big balcony.","Eu sei escrever um anúncio de quarto: a flat that has a big balcony."],["I can drop that before I, you or people: the photos you took.","Eu sei tirar o that antes de I, you ou people: the photos you took."],["I can keep that before a verb: someone that likes cooking.","Eu sei manter o that antes de um verbo: someone that likes cooking."]]});
 A.l3.nuEx[T]=["It's the room my cousin used last summer.","That's the kind of detail people want.","The flat is near the market that opened in May."];
 A.l3.checks=(A.l3.checks||[]).concat([["\\b(want|need|like|for)\\s+(a |an )?(\\w+\\s+){0,3}(person|someone|somebody|flatmate|student)\\s+(likes?|loves?|has|keeps?|works?|studies|lives?|speaks?|cooks?|cleans?|enjoys?|is)\\b","Before a verb, keep who or that: someone who likes cooking.","Antes de um verbo, mantenha who ou that: someone who likes cooking."]]);
 Object.assign(PL.l3,{nuLabel:"Gramática nova",warmLabel:"Você lembra?",
  warm:[[null,null,"Who já é o menino. Não coloque he."],["Qual frase está certa?",null,"That já é a jaqueta, então não coloque it."],[null,null,"Where já é o hotel. Não coloque there."]],
  convQs:[
   ["O que você está fazendo nesta conversa?",["Ajudando a Lucy com um anúncio.","Procurando um apartamento com a Lucy.","Ensinando a Lucy a cozinhar."],"A Lucy precisa de alguém para dividir o apartamento, e você ajuda com o anúncio do quarto."],
   ["Qual era o problema do último colega de apartamento?",["Ele era barulhento demais.","Ele era muito bagunceiro.","Ele nunca cozinhava."],"Ele tocava bateria à noite."],
   ["Por que as suas fotos são melhores para o anúncio?",["Elas têm mais luz.","Elas mostram a varanda.","Elas mostram a cozinha."],"As fotos da Lucy estão muito escuras."],
   ["O que você acha que as pessoas querem saber?",["Onde fica o apartamento.","Quem morou lá antes.","Quantos anos tem o mercado."],"O detalhe é sobre a região. O apartamento fica a cinco minutos da estação."]],
  prac:[[null,null,"The soup (that) you made. Depois vem you, então o that pode sair. Não coloque it."],[null,null,"Depois vem um verbo, então mantenha o that."],["Em qual frase dá para tirar o that?",null,"Depois do that vem I, então ele pode sair: The bus I take is always full."],["“I think that it's a good idea.” Qual frase também está certa?",null,"Depois de think, o that pode sair. Mas mantenha it's, porque a frase precisa de sujeito."],[null,null,"The neighbours (that) we invited. Não coloque them."],[null,null,"That já é o celular, então não coloque it."],[null,null,"Como ele canta? Use um advérbio: badly."]]});
 Object.assign(GR["a2-6"].pts[2],{use:"In conversation, people often drop that when a subject comes next: the book (that) I read, I think (that) it's a good idea. Who and which can go too. Keep that when it is the subject of the verb: the man that lives here."});
 Object.assign(G[T],{story:y("Lucy {has} a free room. It {is} the room her cousin {used} last summer. She {wants} someone she can {cook} with. But the guy [that lived] there before {played} the drums at night!"),
  leg:leg("Pink = the other verbs in the story","Yellow = that + verb: keep it"),
  vis:'<div role="img" aria-label="Drop that when a subject comes next; keep that before a verb" class="gsvis"><span style="color:var(--muted)">✂️ drop it</span><b class="gsy">(that) + I / you / people</b><span>the photos (that) you took</span><span style="color:var(--muted)">📌 keep it</span><b class="gsy">that + verb</b><span>the guy that lived here</span></div>',
  rule:"You can drop that before a subject (I, you, people). Keep it before a verb.",
  pt:"o quarto que eu quero = the room (that) I want · o homem que mora aqui = the man that lives here",
  tip:y("In Portuguese, que never goes away: “o quarto que eu quero”. In English, you can say the room I want. But before a verb, keep [that]: the man [that lives] here."),
  qs:[["Which sentence is correct?",["The photos you took are great.","The photos took you are great.","The photos you took them are great."]],["Where can you drop that?",["the room (that) I want","the man (that) lives here","a film (that) won a prize"]],["The guy ___ here before was very noisy.",["that lived","lived","that he lived"]]]});
 G[T].uses[0].u="A subject comes next. Who and which can go too.";G[T].uses[1].u="When you talk, you can drop it.";G[T].uses[1].e="I [think] it’s going to rain.";
 G[T].uses[2].u="A verb comes next. That is the subject, so keep it.";G[T].uses[2].e="It’s a film **that** [won] a big prize.";
 pt(T,{rule:"Você pode tirar o that antes de um sujeito (I, you, people). Mantenha antes de um verbo.",u:["Depois vem um sujeito. Who e which também podem sair.","Na conversa, você pode tirar.","Depois vem um verbo. O that é o sujeito, então mantenha."],
  leg:leg("Rosa = os outros verbos da história","Amarelo = that + verbo: mantenha"),
  tip:y("Em português, o que nunca sai: “o quarto que eu quero”. Em inglês, dá para dizer the room I want. Mas, antes de um verbo, mantenha o [that]: the man [that lives] here.")});
 /* ---------- Lesson 4: describing people ---------- */
 GRADD("a2-6",3,{t:L,use:"Ask What does he / she look like? about how a person looks. Ask What's he / she like? about personality. Use be for height, and have got or have for hair, eyes and a beard. Use with + hair or glasses and in + clothes to say which person.",
  pt:"What does she look like? = Como ela é fisicamente? What's she like? = Como ela é, que jeito ela tem? Para altura, use be (She's tall). Para cabelo, olhos e barba, use have got ou have (She's got curly hair). Para mostrar qual pessoa, use with + cabelo ou óculos e in + roupa: the woman with glasses, the man in the red coat. Hair é incontável: Her hair is long.",
  form:[["look like?","What does she look like? She's tall, and she's got long curly hair."],["be","tall, short, young, about thirty: He's quite short."],["have got / have","He's got dark hair and a beard. She has blue eyes."],["which person?","the woman with glasses, the man in the red coat, the girl who's wearing a hat"],["personality","What's she like? She's funny and a bit shy."]],
  ex:["My brother's quite tall, and he's got short dark hair.","She's the girl in the yellow raincoat.","What's your teacher like? She's really patient."],bad:["How does she look like?","What does she look like?"]},
  [[["**What does he look like?** = his appearance.",["**What does** your boss **look like**?","He**'s** tall, and he**'s got** a beard."]],["**What's he like?** = his personality.",["**What's** your boss **like**?","He's very **kind**."]],["**With** + hair or glasses, **in** + clothes.",["the woman **with** grey hair","the boy **in** the blue cap"]]],
   {tips:["Height and age use be: She's tall. She's thirty.","Hair has no a and no plural: She's got long hair. Her hair is long.","Glasses and clothes use wear: He wears glasses."],tl:[["Como ela é fisicamente?","What does she look like?"],["Como ele é, que jeito ele tem?","What's he like?"],["a mulher de casaco vermelho","the woman in the red coat"],["Ele tem barba.","He's got a beard."]],note:"Portuguese asks como ela é? for looks and personality. English has two different questions."},
   "LOOK LIKE = appearance. BE LIKE = personality.","look,like,with,in,got",["fisicamente|look like","jeito|like","de casaco|in the","tem|'s got"],null]);
 delete A.l4.nu;delete PL.l4.nu;
 Object.assign(A.l4,{
  sit:{t:"Who's who? At the station",en:"Lucy can't go to the station, so you are meeting Megan, her new flatmate. You don't know Megan. Lucy describes her on the phone.",pt:"A Lucy não pode ir à estação, então você vai buscar a Megan, a nova colega de apartamento dela. Você não conhece a Megan. A Lucy descreve a Megan pelo telefone."},
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
  warm:[
   ["The song ___ is from the seventies.",["they're playing","are playing","they're playing it"],"recall","The song (that) they're playing. They come next, so that can go."],
   ["The cat ___ in the bakery is very old.",["that sleeps","sleeps","that it sleeps"],"recall","A verb comes next, so keep that."],
   ["Where can you drop that?",["the photos (that) we took","the woman (that) works here","a train (that) goes to Leeds"],"recall","We come after that, so that can go: the photos we took."]],
  conv:[
   ["them","Hi! Thanks for meeting Megan. Her train gets in at 3:15.","Oi! Obrigada por buscar a Megan. O trem dela chega às 3h15."],
   ["me","No problem. But I've never seen her! **What does she look like?**","Sem problema. Mas eu nunca vi a Megan! Como ela é?"],
   ["them","**She's** quite **tall**, and **she's got** long curly red **hair**.","Ela é bem alta e tem cabelo ruivo, comprido e cacheado."],
   ["me","Easy! Does she **wear glasses**?","Fácil! Ela usa óculos?"],
   ["them","Only for reading. But she always **wears** a yellow raincoat.","Só para ler. Mas ela sempre usa uma capa de chuva amarela."],
   ["me","OK… There's a woman **with red hair** by the door, next to a man **with a beard**.","Tá… Tem uma mulher ruiva perto da porta, ao lado de um homem de barba."],
   ["them","No, that's not her. Megan's travelling alone.","Não, não é ela. A Megan está viajando sozinha."],
   ["me","Where does her train stop?","Onde o trem dela para?"],
   ["them","At platform 4. Wait under the big clock.","Na plataforma 4. Espere embaixo do relógio grande."],
   ["me","I'm under the clock now. Oh! There's a tall girl **in a yellow coat**!","Estou embaixo do relógio agora. Ah! Tem uma moça alta de casaco amarelo!"],
   ["them","Is she carrying a guitar?","Ela está carregando um violão?"],
   ["me","Yes, a huge one! Megan! … She's waving. **What's she like**, by the way?","Está, um enorme! Megan! … Ela está acenando. Aliás, como ela é, que jeito ela tem?"],
   ["them","Oh, she's lovely! She's very **funny**, but a bit **shy** at first.","Ah, ela é um amor! É muito engraçada, mas um pouco tímida no começo."],
   ["me","Shy? Lucy, she's talking to everybody on the platform!","Tímida? Lucy, ela está conversando com todo mundo na plataforma!"]],
  brk:[0,3,7,10],ans:[-1,2,6,12],
  convQs:[
   ["Why do you ask so many questions about Megan?",["I have to find her at the station.","I want to buy her a raincoat.","I need a flatmate too."],"gist","You don't know Megan, and you have to meet her at the station."],
   ["“Her train gets in at 3:15” means that…",["it arrives at 3:15.","it leaves at 3:15.","it's fifteen minutes late."],"vocab","When a train, a bus or a plane gets in, it arrives."],
   ["Why isn't the woman by the door Megan?",["The woman isn't alone.","The woman has dark hair.","The woman is too tall."],"inference","Megan is travelling alone, and that woman is with a man."],
   ["What surprises you at the end?",["Megan doesn't look shy.","Megan hasn't got a guitar.","Megan doesn't see you."],"inference","Lucy says Megan is a bit shy, but Megan is talking to everybody."]],
  nuT:L,nuLabel:"New grammar",nuEyebrow:NG,nuEx:{},
  prod:[["Height or age, with is","Altura ou idade, com is","My dad is quite tall."],["Hair, eyes or a beard, with has got or has","Cabelo, olhos ou barba, com has got ou has","He's got short grey hair and a beard."],["Which person, with with or in","Qual é a pessoa, com with ou in","He's the man with glasses in a blue jacket."]],
  prac:A.l4.prac.slice(0,6).map(function(q,i){return [q[0],i===3?["with","from","has"]:q[1],"grammar",["The question about appearance is What does she look like? Don't use how.","The adjectives come before hair, and there is no a.","Hair is uncountable, so use is.","Use with to say which person: the girl with the guitar.","Use wear for hats and clothes.","What's he like? asks about personality, not about hair or height."][i]]}).concat([
   ["The boy in the blue cap is ___ my parents.",["between","opposite of","next"],"grammar","My mum is on one side and my dad is on the other: between my parents."]]),
  cans:[["I can describe a person: She's tall, and she's got curly hair.","Eu sei descrever uma pessoa: She's tall, and she's got curly hair."],["I can ask about looks and personality: What does she look like? What's she like?","Eu sei perguntar sobre a aparência e o jeito: What does she look like? What's she like?"],["I can say which person I mean: the woman in the red coat by the door.","Eu sei mostrar qual é a pessoa: the woman in the red coat by the door."]]});
 A.l4.nuEx[L]=["What does she look like?","She's quite tall, and she's got long curly red hair.","There's a tall girl in a yellow coat!"];
 A.l4.need[0]=["\\b(is|'s|are|'re|am|'m|was)\\b","Use is: My dad is quite tall.","Use is: My dad is quite tall."];
 A.l4.need[2]=["\\b(with|in|wearing)\\b","Use with or in: the man with glasses, the woman in the red coat.","Use with ou in: the man with glasses, the woman in the red coat."];
 Object.assign(PL.l4,{nuLabel:"Gramática nova",warmLabel:"Você lembra?",nuT:"Descrever pessoas: What does she look like?",
  warm:[[null,null,"The song (that) they're playing. Depois vem they, então o that pode sair."],[null,null,"Depois vem um verbo, então mantenha o that."],["Onde dá para tirar o that?",null,"Depois do that vem we, então ele pode sair: the photos we took."]],
  convQs:[
   ["Por que você faz tantas perguntas sobre a Megan?",["Tenho que encontrá-la na estação.","Quero comprar uma capa de chuva para ela.","Também preciso dividir o meu apartamento."],"Você não conhece a Megan e tem que buscá-la na estação."],
   ["“Her train gets in at 3:15” quer dizer que…",["ele chega às 3h15.","ele sai às 3h15.","ele está quinze minutos atrasado."],"Quando um trem, um ônibus ou um avião gets in, ele chega."],
   ["Por que a mulher perto da porta não é a Megan?",["A mulher não está sozinha.","A mulher tem cabelo escuro.","A mulher é alta demais."],"A Megan está viajando sozinha, e aquela mulher está com um homem."],
   ["O que surpreende você no final?",["A Megan não parece tímida.","A Megan não tem violão.","A Megan não vê você."],"A Lucy diz que a Megan é um pouco tímida, mas ela está conversando com todo mundo."]],
  prac:[[null,null,"A pergunta sobre a aparência é What does she look like? Não use how."],[null,null,"Os adjetivos vêm antes de hair, e sem a."],[null,null,"Hair é incontável, então use is."],[null,null,"Use with para mostrar qual pessoa: the girl with the guitar, a moça do violão."],[null,null,"Para chapéu e roupa, use wear."],[null,null,"What's he like? pergunta sobre o jeito da pessoa, não sobre cabelo ou altura."],[null,null,"A minha mãe está de um lado e o meu pai do outro: between my parents."]]});
 G[L]={story:y("You {are} at the station. “[What does] Megan [look like]?” “[She's] tall, and [she's got] long red hair.” Then you {see} a tall girl [in] a yellow coat. “Great! And [what's] she [like]?” “Funny, but a bit shy.”"),
  leg:leg("Pink = the other verbs in the story","Yellow = how you describe a person"),
  vis:'<div role="img" aria-label="What does she look like? is about appearance. What is she like? is about personality" class="gsvis"><span style="color:var(--muted)">👀</span><b class="gsy">What does she look like?</b><span>She\'s tall, with red hair.</span><span style="color:var(--muted)">💛</span><b class="gsy">What\'s she like?</b><span>She\'s funny and a bit shy.</span></div>',
  rule:"What does she look like? is about appearance. What's she like? is about personality.",
  uses:[{n:"Height and hair",v:{two:[["be","She**’s** tall.",1],["have got","She**’s got** red hair.",1]]},u:"Use be for height. Use have got or have for hair.",e:"My uncle[’s] short, and he[’s got] dark hair."},
   {n:"Which person?",v:{two:[["hair, glasses","**with** glasses",1],["clothes","**in** a red coat",1]]},u:"Use with for hair and glasses. Use in for clothes.",e:"Ben is the boy **in** the blue cap."},
   {n:"Personality",v:{ic:"💛",cap:"funny, kind, shy"},u:"Ask What’s he like? Answer with he’s + adjective.",e:"What[’s] your boss **like**? She[’s] very kind."}],
  pt:"Como ela é fisicamente? = What does she look like? · Que jeito ela tem? = What's she like?",
  bad:["How does she look like?",y("[What] does she [look like]?")],
  tip:y("In Portuguese, “Como ela é?” asks about everything. In English, there are two questions. [What does she look like?] She's tall. [What's she like?] She's funny."),
  qs:[["What ___ like? — She's tall, with dark hair.",["does she look","is she look","she looks"]],["My uncle ___ a grey beard.",["has got","is with","is got"]],["What colour is the girl's coat in the story?",["Yellow.","Red.","Blue."]]],ptx:{}};
 pt(L,{rule:"What does she look like? é sobre a aparência. What's she like? é sobre o jeito da pessoa.",n:["Altura e cabelo","Qual pessoa?","Jeito da pessoa"],u:["Para altura, use be. Para cabelo, use have got ou have.","Para cabelo e óculos, use with. Para roupa, use in.","Pergunte What’s he like? Responda com he’s + adjetivo."],cap:[null,null,"engraçado, gentil, tímido"],two:[null,["cabelo, óculos","roupa"],null],
  leg:leg("Rosa = os outros verbos da história","Amarelo = como você descreve uma pessoa"),
  tip:y("Em português, “Como ela é?” pergunta sobre tudo. Em inglês, há duas perguntas. [What does she look like?] She's tall. [What's she like?] She's funny.")});
 /* guide checks and module quiz: only what the lessons teach */
 GR["a2-6"].qc[3]=["Choose the correct sentence.",["The film that we saw was great.","The film that we saw it was great.","The film who we saw was great."]];
 M6.quiz[10]=["What does your sister look like? — ___",["She's tall, with dark hair.","She likes tall people.","She's very funny."],"Look like asks about appearance: She's tall, with dark hair."];
 M6.quiz[11]=["My teacher is the man ___ the blue jacket.",["in","on","of"],"Use in for clothes: the man in the blue jacket."];
 LESSON_GAME["a2-6"][2]="darts";
 /* the four expressions before the Lesson 1 conversation fit the party */
 (function(E,F){E.sort(function(a,b){var i=F.indexOf(a.split("|")[1]),j=F.indexOf(b.split("|")[1]);return (i<0?99:i)-(j<0?99:j)})})(EXP["a2-6"],["You know, the one who…","What's the name of the place where…?","the life and soul of the party","I'm a bit shy."]);
})();
/* A2 · a2-7 Clothes & style (08/12): one point per lesson */
(function(){
 var A=INPUT2["a2-7"],PL=PTX_LS["a2-7"],G=GSL["a2-7"],PX=GSPTX["a2-7"],M7=mod("a2-7"),
  y=function(s){return s.replace(/\[([^\]]+)\]/g,'<b class="gsy">$1</b>').replace(/\{([^}]+)\}/g,'<b class="gsr">$1</b>')},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  pt=function(t,o){PX[t]=Object.assign(PX[t]||{},o);G[t].ptx=Object.assign(G[t].ptx||{},o)},
  O="Adjective order",W="Wear, put on, try on",C="Could I…? Could you…? In the shop",H="Whose is it? Possessive pronouns and 's",
  NG=["New grammar","Gramática nova"];
 /* ---------- Lesson 1: adjective order ---------- */
 A.grN=1;
 A.conv=[
  ["them","Hi! Can I help you?","Oi! Posso ajudar?"],
  ["me","Yes, please. I need something for a friend's birthday dinner on Saturday.","Sim, por favor. Preciso de uma roupa para o jantar de aniversário de um amigo no sábado."],
  ["them","Lovely! What are you looking for?","Que legal! O que você está procurando?"],
  ["me","A **nice long blue** dress.","Um vestido azul longo e bonito."],
  ["them","What about this **beautiful Italian silk** dress?","Que tal este vestido italiano de seda, lindo?"],
  ["me","Wow! It's perfect. And how much is that **small black leather** bag?","Uau! É perfeito. E quanto custa aquela bolsinha preta de couro?"],
  ["them","Er… that's my bag!","É… aquela é a minha bolsa!"],
  ["me","Oh, sorry! You have good taste.","Ah, desculpe! Você tem bom gosto."],
  ["them","Ha ha, thanks! We have these **new brown** bags, too.","Haha, obrigada! Também temos estas bolsas marrons novas."],
  ["me","They're nice, but they're too big for me.","São bonitas, mas são grandes demais para mim."],
  ["them","No problem. Do you need shoes?","Sem problema. Você precisa de sapatos?"],
  ["me","Yes! I love those **little black** shoes in the window.","Sim! Adorei aqueles sapatinhos pretos da vitrine."],
  ["them","Good choice. And this **warm red wool** scarf is half price.","Boa escolha. E este cachecol vermelho quentinho, de lã, está pela metade do preço."],
  ["me","No, thanks. Just the dress and the shoes. Not the scarf, and not your bag!","Não, obrigado(a). Só o vestido e os sapatos. O cachecol não, e a sua bolsa também não!"]];
 A.brk=[0,4,8,10];A.ans=[-1,7,9,12];
 A.convQs=[
  ["What is the conversation about?",["Buying an outfit for a party.","Returning a dress that doesn't fit.","Choosing a present for a friend."],"gist","You need a dress and shoes for a birthday dinner."],
  ["Why do you say sorry?",["The black bag isn't for sale.","The dress is too expensive.","I don't like the Italian dress."],"inference","You ask the price of the bag, but it belongs to the shop assistant."],
  ["You want one of the brown bags.",["False","True","The text doesn't say"],"tfng","You think the brown bags are too big for you."],
  ["What do you buy in the end?",["A dress and shoes.","A dress and a bag.","Shoes and a scarf."],"detail","You say: Just the dress and the shoes."]];
 A.text.body="Not sure what to wear tonight? Keep it simple! Choose one special piece, like a **lovely red silk** shirt or a **long black** dress. Then add comfortable shoes. Remember: you're going to sit, eat and maybe dance! Choose your clothes the day before, not five minutes before you leave. Take a **nice warm** jacket, because some restaurants are cold. And please, don't wear **new white** trainers to a dinner with tomato sauce… we've all made that mistake! 😉";
 A.text.pt="Não sabe o que vestir hoje à noite? Simplifique! Escolha uma peça especial, como uma camisa linda de seda vermelha ou um vestido preto longo. Depois, acrescente sapatos confortáveis. Lembre-se: você vai sentar, comer e talvez dançar! Escolha a roupa no dia anterior, não cinco minutos antes de sair. Leve uma jaqueta boa e quentinha, porque alguns restaurantes são frios. E, por favor, não use tênis brancos novos num jantar com molho de tomate… todo mundo já cometeu esse erro!";
 [["One special piece is enough, and the rest can be simple."],["You're going to sit, eat and maybe dance."],["Tomato sauce on white trainers is a bad idea."],["The blog gives advice. It doesn't say where the writer went."]].forEach(function(x,i){A.textQs[i][3]=x[0]});
 A.textQs[1][1][0]="Maybe there's dancing after dinner.";PL.l1.textQs[1][1][0]="Talvez tenha dança depois do jantar.";
 A.textQs[0][1]=["Choose one special thing.","Wear old clothes to dinner.","Buy something new for every party."];
 PL.l1.textQs[0][1]=["Escolha uma coisa especial.","Use roupas velhas no jantar.","Compre algo novo para cada festa."];PL.l1.textQs[0][2]="Uma peça especial já basta, e o resto pode ser simples.";
 PL.l1.textQs[2][2]="Molho de tomate em tênis branco é uma péssima ideia.";PL.l1.textQs[3][2]="O blog dá conselhos. Ele não diz aonde a autora foi.";PL.l1.textQs[1][2]="Você vai sentar, comer e talvez dançar.";
 PL.l1.convQs=[
  ["Sobre o que é a conversa?",["Comprar uma roupa para uma festa.","Devolver um vestido que não serviu.","Escolher um presente para um amigo."],"Você precisa de um vestido e de sapatos para um jantar de aniversário."],
  ["Por que você pede desculpa?",["A bolsa preta não está à venda.","O vestido é caro demais.","Eu não gosto do vestido italiano."],"Você pergunta o preço da bolsa, mas ela é da vendedora."],
  ["Você quer uma das bolsas marrons.",["Falso","Verdadeiro","O texto não diz"],"Falso. Você acha as bolsas marrons grandes demais."],
  ["O que você compra no final?",["Um vestido e sapatos.","Um vestido e uma bolsa.","Sapatos e um cachecol."],"Você diz: Just the dress and the shoes."]];
 M7.sit.turns[2]=["Sure. And what about shoes?",["I'd like those little black shoes.","I'd like those black little shoes.","I'd like those blacks little shoes."],"Size → colour → noun: little black shoes. Adjectives never take -s."];
 /* the expressions before the Lesson 1 conversation come from that conversation; try on, put on and take off belong to Lesson 2 */
 EXP["a2-7"].unshift("c|What are you looking for?|The shop assistant asks what you want.|O que você está procurando?|Good morning! What are you looking for?","c|It's half price.|You pay only 50% of the price.|Está pela metade do preço.|I'll take this scarf. It's half price!","c|You have good taste.|You say that a person chooses nice things.|Você tem bom gosto.|What a lovely room! You have good taste.","c|Good choice!|You say that a person chose well.|Boa escolha!|The blue one? Good choice!");
 M7.build=["She is wearing a long red dress.","I have a nice old leather jacket.","Those little black shoes are perfect.","I want that big green umbrella."];
 GR["a2-7"].qc.splice(1,0,["Look at those ___ boots!",["old brown leather","leather old brown","brown leather old"]]);
 Object.assign(G[O],{story:y("Ana {wants} a [nice long blue] dress for a party. She also {likes} a [small black leather] bag, but the bag {isn't} for sale. It {belongs} to the shop assistant! In the end, Ana {buys} some [little black] shoes."),
  rule:"Adjectives go before the noun. Say your opinion first, then size, age, colour, origin and material.",
  tip:y("In Portuguese, we say “um vestido longo azul”. In English, the dress comes last: a [long blue] dress. Your opinion comes first: a [nice long blue] dress.")});
 pt(O,{rule:"Os adjetivos vêm antes do substantivo. Diga primeiro a opinião, depois tamanho, idade, cor, origem e material.",
  tip:y("Em português, dizemos “um vestido longo azul”. Em inglês, o vestido vem por último: a [long blue] dress. A opinião vem primeiro: a [nice long blue] dress.")});
 G[O].qs=[["She's looking for a ___ dress.",["nice long blue","blue long nice","long blue nice"]],["I love those ___.",["red shoes","reds shoes","shoes red"]],["What does Ana buy in the story?",["Little black shoes.","A small leather bag.","A long black dress."]]];
 /* ---------- Lesson 2: wear, put on, try on ---------- */
 Object.assign(A.l2,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 1","Aquecimento: você relembrou a Lesson 1"],
  warm:[
   ["I need a ___ coat for the winter.",["long black","black long","longs black"],"recall","Size comes before colour: a long black coat."],
   ["My uncle drives a ___ car.",["beautiful old","old beautiful","beautiful olds"],"recall","Your opinion comes first: a beautiful old car."],
   ["Which sentence is right?",["I like those green gloves.","I like those greens gloves.","I like those gloves green."],"recall","The adjective goes before the noun and never takes -s."]],
  conv:[
   ["them","Hello, customer service. How can I help?","Alô, atendimento ao cliente. Como posso ajudar?"],
   ["me","Hi. I ordered a warm grey wool jumper, but I got a thin white T-shirt.","Oi. Pedi um suéter cinza quentinho, de lã, mas recebi uma camiseta branca fina."],
   ["them","I'm so sorry. Is everything else OK?","Sinto muito. O resto está tudo certo?"],
   ["me","No. The trousers are wrong too. They're too short.","Não. A calça também está errada. Ela é curta demais."],
   ["them","Oh dear. Did you **try** them **on**?","Puxa. Você experimentou?"],
   ["me","Yes. I **put** them **on** this morning, and my flatmate laughed!","Sim. Vesti a calça hoje de manhã, e quem mora comigo riu!"],
   ["them","Really? How short are they?","Sério? Ela é tão curta assim?"],
   ["me","Well, I'm **wearing** them now, and I can see my socks. I can't **wear** them to work!","Bom, estou com ela agora e dá para ver as minhas meias. Não posso usar essa calça no trabalho!"],
   ["them","I see. **Take** them **off** and send them back, please. We'll send you longer ones tomorrow.","Entendi. Tire a calça e mande de volta, por favor. Vamos mandar uma mais comprida amanhã."],
   ["me","And my jumper?","E o meu suéter?"],
   ["them","That too. And please keep the T-shirt. It's a gift.","Também. E fique com a camiseta, por favor. É um presente."],
   ["me","Oh, thank you! I can **wear** it at the gym.","Ah, obrigado(a)! Posso usar na academia."],
   ["them","Great idea. Have a good day!","Ótima ideia. Tenha um bom dia!"]],
  brk:[0,4,8],ans:[-1,3,7,10],
  convQs:[
   ["Why are you calling?",["The order was wrong.","The order was late.","I want to order more."],"gist","You got the wrong T-shirt and trousers that are too short."],
   ["What did you want to buy?",["Something for cold days.","Something for the gym.","Something very short."],"inference","You ordered a warm wool jumper."],
   ["Why did your flatmate laugh?",["The trousers looked funny on me.","The T-shirt was too thin for me.","I put on the wrong socks."],"inference","The trousers are so short that everybody can see your socks."],
   ["You have to send the T-shirt back.",["False","True","The text doesn't say"],"tfng","The T-shirt is a gift, so you can keep it."]],
  nuT:W,nuLabel:"New grammar",nuEyebrow:NG,nuEx:{},
  prodStep:"Your turn: 3 sentences about your clothes",
  prac:[
   ["It's cold. ___ your coat before you go out.",["Put on","Wear on","Dress"],"grammar","Put on is the action. After that, you wear the coat."],
   ["My brother ___ a tie to work every day.",["wears","uses","puts"],"grammar","For clothes, say wear, not use."],
   ["Can I ___ these jeans? Where are the changing rooms?",["try on","put","prove"],"grammar","In a shop, you try clothes on to see if they are the right size."],
   ["This hat is too hot. I'm going to take it ___.",["off","out","on"],"grammar","Take off is the opposite of put on."],
   ["What a lovely hat! Can I ___?",["try it on","try on it","prove it"],"grammar","With it and them, the word goes in the middle: try it on."],
   ["Which is right?",["I'm wearing a red dress.","I'm using a red dress.","I'm dressing a red dress."],"grammar","For clothes on your body, say wear."],
   ["I bought a ___ jacket.",["beautiful black leather","leather black beautiful","black beautiful leather"],"grammar","Opinion, then colour, then material."]],
  cans:[["I can explain a problem with an order: The trousers are too short.","Eu sei explicar um problema com um pedido: The trousers are too short."],["I can talk about my clothes: I'm wearing jeans today.","Eu sei falar das minhas roupas: I'm wearing jeans today."],["I can say put it on, take it off and try it on.","Eu sei dizer put it on, take it off e try it on."]]});
 A.l2.nuEx[W]=["Did you try them on?","I put them on this morning.","I can't wear them to work!"];
 Object.assign(PL.l2,{nuLabel:"Gramática nova",prodStep:"Sua vez: 3 frases sobre as suas roupas",warmLabel:"Você lembra?",
  warm:[[null,null,"O tamanho vem antes da cor: a long black coat."],[null,null,"A opinião vem primeiro: a beautiful old car."],["Qual frase está certa?",null,"O adjetivo vem antes do substantivo e nunca leva -s."]],
  convQs:[
   ["Por que você está ligando?",["O pedido veio errado.","O pedido atrasou.","Quero pedir mais coisas."],"Você recebeu a camiseta errada e uma calça curta demais."],
   ["O que você queria comprar?",["Uma roupa para dias frios.","Uma roupa para a academia.","Uma roupa bem curta."],"Você pediu um suéter de lã quentinho."],
   ["Por que a pessoa que mora com você riu?",["A calça ficou engraçada em mim.","A camiseta era fina demais para mim.","Eu calcei as meias erradas."],"A calça é tão curta que todo mundo vê as suas meias."],
   ["Você tem que devolver a camiseta.",["Falso","Verdadeiro","O texto não diz"],"Falso. A camiseta é um presente, então você pode ficar com ela."]],
  prac:[[null,null,"Put on é a ação de vestir. Depois disso, you wear the coat."],[null,null,"Para roupa, diga wear, e não use."],[null,null,"Na loja, você experimenta a roupa para ver se é o tamanho certo: try on."],[null,null,"Take off é o contrário de put on."],[null,null,"Com it e them, a palavra vai no meio: try it on."],["Qual está certa?",null,"Para a roupa que está no corpo, diga wear."],[null,null,"Primeiro a opinião, depois a cor, depois o material."]]});
 Object.assign(G[W],{story:y("Your new trousers {are} too short. “Did you [try] them [on]?” Tom {asks}. You [put] them [on] this morning, and your flatmate {laughed}. You {can't} [wear] them to work, so you [take] them [off]."),
  leg:leg("Pink = the other verbs in the story","Yellow = wear, put on, take off, try on"),
  rule:"Wear is for clothes on your body. Put on and take off are actions.",
  tip:y("In Portuguese, we “use” clothes. In English, we [wear] them: I [wear] jeans. With it and them, put the word in the middle: [try] it [on], [take] them [off]."),
  qs:[["I don't usually ___ scarves.",["wear","use","dress"]],["It's hot in here. I'm going to ___ my jacket.",["take off","put on","wear off"]],["Why can't you wear the trousers to work?",["They're too short.","They're too thin.","They're too warm."]]]});
 G[W].uses[0].u="Say I’m wearing for now and I usually wear for habits.";G[W].uses[1].u="Put on is the start. Take off is the end.";
 G[W].uses[2].u="Wear it in a shop for a minute to check the size.";
 pt(W,{rule:"Wear é para a roupa que está no corpo. Put on e take off são ações: vestir e tirar.",u:["Diga I’m wearing para agora e I usually wear para hábitos.","Put on é o começo (vestir). Take off é o fim (tirar).","Vestir na loja por um minuto para ver o tamanho."],
  leg:leg("Rosa = os outros verbos da história","Amarelo = wear, put on, take off, try on"),
  tip:y("Em português, nós “usamos” roupa. Em inglês, o verbo é [wear]: I [wear] jeans. Com it e them, coloque a palavra no meio: [try] it [on], [take] them [off].")});
 /* ---------- Lesson 3: Could I…? Could you…? ---------- */
 GRADD("a2-7",2,{t:C,use:"Use **Could I** + verb when you want to do or have something. Use **Could you** + verb when you want the other person to do something. Can is right too, but could is more polite.",
  warn:["After could, the verb has **no to**: ✗ Could you to help me? → ✓ Could you help me?"],
  pt:"Could I…? = Eu poderia…? Posso…? Could you…? = Você poderia…? Could vem primeiro, e o verbo vem sem to. Can também está certo, mas could é mais educado. Para responder sim, diga Of course ou Sure.",
  form:[["Could I","Could I try this on, please?"],["Could I have","Could I have a refund, please?"],["Could you","Could you bring me a bigger size?"],["yes","Of course. Sure. Here you are."],["no","Sorry, we haven't got a 39."]],
  ex:["Could I see that jacket, please?","Could you look for a medium?","Could I pay by card?"],bad:["Could you to bring me a small?","Could you bring me a small?"]},
  [[["**Could I…?** You want to do or have something.",["**Could I try** this on?","**Could I have** a bag?"]],["**Could you…?** You want the other person to do something.",["**Could you bring** me a small?","**Could you check** the price?"]]],
   {tips:["Who does the action? Me → Could I. You → Could you.","The verb after could has no to and no -ing.","Add please at the end to be extra polite."],tl:[["Eu poderia experimentar este?","Could I try this one on?"],["Você poderia trazer um maior?","Could you bring me a bigger one?"],["Posso pagar com cartão?","Could I pay by card?"]],note:"In Portuguese, the question can be “Você poderia me ajudar?” In English, could comes before you: Could you help me?"},
   "COULD I = I do it. COULD YOU = you do it.","Could,I,you",["Eu poderia|Could I","Você poderia|Could you","Posso|Could I"],null]);
 delete A.l3.nu;delete PL.l3.nu;
 Object.assign(A.l3,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 2","Aquecimento: você relembrou a Lesson 2"],
  warm:[
   ["My grandma never ___ trousers. She loves skirts.",["wears","uses","puts"],"recall","For clothes, say wear, not use."],
   ["Your boots are dirty. Please ___ at the door.",["take them off","take off them","put them on"],"recall","Take off is the action, and them goes in the middle."],
   ["I'm cold. I'm going to ___ a jumper.",["put on","take off","try"],"recall","Put on is the action of starting to wear clothes."]],
  conv:[
   ["them","Hi there. How can I help?","Oi. Como posso ajudar?"],
   ["me","Hi. I bought these trainers last week, but they're too small. **Could I change** them?","Oi. Comprei este tênis na semana passada, mas ele é pequeno demais. Eu poderia trocar?"],
   ["them","Of course. **Could I see** the receipt, please?","Claro. Eu poderia ver a nota, por favor?"],
   ["me","Here it is. **Could you look** for a 39?","Aqui está. Você poderia procurar um 39?"],
   ["them","One moment… Sorry, we only have a 39 in black.","Um momento… Desculpe, só temos o 39 em preto."],
   ["me","Hmm, OK. **Could I try** those on?","Hum, tudo bem. Eu poderia experimentar esse?"],
   ["them","Sure. Here you are. Are they big enough?","Claro. Aqui está. O tamanho está bom?"],
   ["me","Yes, but black isn't really my colour. **Could I have** a refund?","Está, mas preto não é muito a minha cor. Eu poderia receber o dinheiro de volta?"],
   ["them","No problem. You'll get the money in three to five days.","Sem problema. Você recebe o dinheiro em três a cinco dias."],
   ["me","Great, thanks. Oh, what lovely red socks! **Could you pass** me a pair?","Ótimo, obrigado(a). Ah, que meias vermelhas lindas! Você poderia me passar um par?"],
   ["them","Sure. They're four pounds a pair, or three pairs for ten.","Claro. Custam quatro libras o par, ou três pares por dez."],
   ["me","Then **could I have** three pairs, please? Oh dear, I came here for a refund!","Então eu poderia levar três pares, por favor? Ai, ai, eu vim aqui buscar o meu dinheiro de volta!"],
   ["them","Ha ha! **Could you put** your card here?","Haha! Você poderia colocar o seu cartão aqui?"]],
  brk:[0,5,9],ans:[-1,4,7,11],
  convQs:[
   ["Why did you go back to the shop?",["The trainers were the wrong size.","The trainers were the wrong colour.","The receipt was wrong."],"gist","The trainers are too small, so you want to change them."],
   ["The shop has your trainers in a 39 in white.",["False","True","The text doesn't say"],"tfng","They only have a 39 in black."],
   ["Why don't you take the black trainers?",["I don't like the colour.","They aren't big enough.","They're too expensive."],"inference","They are big enough, but black isn't really your colour."],
   ["Why do you take three pairs of socks?",["It's cheaper that way.","I have very cold feet.","The shop only has three."],"inference","Three pairs at four pounds each cost twelve pounds, but here they cost ten."]],
  nuT:C,nuLabel:"New grammar",nuEyebrow:NG,nuEx:{},
  nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: in the shop",use:"Use these phrases to change clothes or get your money back.",pt:"Use estas frases para trocar uma roupa ou receber o dinheiro de volta.",
   form:[["Size","Have you got this shirt in a medium?"],["Right size","These boots fit me."],["Looks good","That colour suits you."],["Another one","I'd like to exchange this jacket."],["Money back","I'd like a refund, please."]],
   ex:["These jeans don't fit me. They're too small.","Green really suits you!"],bad:[["These shoes don't serve me.","These shoes don't fit me."],["I'd like a devolution, please.","I'd like a refund, please."]]}],
  prod:[["The problem with your clothes","O problema com a sua roupa","I bought this jacket on Saturday, but it's too big."],["Ask for another size, with Could you","Peça outro tamanho, com Could you","Could you look for a small, please?"],["Ask to change it or get a refund, with Could I","Peça para trocar ou receber o dinheiro de volta, com Could I","Could I change it for a smaller one, please?"]],
  prac:[
   ["Could you ___ me a bigger size, please?",["bring","to bring","bringing"],"grammar","After could you, use the verb with no to."],
   ["___ this jacket on, please? Where's the mirror?",["Could I try","I could try","Could I to try"],"grammar","In a question, could comes before I, and there is no to."],
   ["My hands are full. ___ the door, please?",["Could you open","Could I open","You could to open"],"grammar","The other person opens the door, so use Could you."],
   ["I don't have any cash. ___ by card?",["Could I pay","Could you pay","I could to pay"],"grammar","I pay, so use Could I."],
   ["“Could I see that bag, please?” “___”",["Of course. Here you are.","Yes, you could it.","Yes, I could see."],"grammar","To say yes, use Of course or Sure."],
   ["I'm a 38, and these boots are a 36. They aren't ___.",["big enough","enough big","too much big"],"grammar","Enough comes after the adjective: big enough."],
   ["These trainers are too small. They don't ___ me.",["fit","suit","serve"],"vocab","Fit is about size. Suit is about how it looks on you."]],
  cans:[["I can ask to do something in a shop: Could I try this on?","Eu sei pedir para fazer algo numa loja: Could I try this on?"],["I can ask for help in a shop: Could you look for a 39?","Eu sei pedir ajuda numa loja: Could you look for a 39?"],["I can get my money back: Could I have a refund?","Eu sei pedir o meu dinheiro de volta: Could I have a refund?"]]});
 A.l3.nuEx[C]=["Could I see the receipt, please?","Could you look for a 39?","Could I have a refund?"];
 A.l3.need=[["\\b(but|too|fits?|enough|broken|damaged|wrong|hole|work|working|stain\\w*|ripped|torn)\\b","Say the problem: It's too big. It doesn't fit.","Diga o problema: It's too big. It doesn't fit."],
  ["\\bcould\\s+you\\b","Start with Could you: Could you look for a small, please?","Comece com Could you: Could you look for a small, please?"],
  ["\\bcould\\s+(i|we)\\b","Start with Could I: Could I have a refund, please?","Comece com Could I: Could I have a refund, please?"]];
 A.l3.checks=[["\\bcould\\s+(i|you|we)\\s+to\\b","After could, use the verb with no to: Could you bring me a small?","Depois de could, o verbo vem sem to: Could you bring me a small?"],["\\b(i|you)\\s+could\\s+[^.!]*\\?","In a question, could comes first: Could you help me?","Na pergunta, could vem primeiro: Could you help me?"],["\\benough (big|small|long|short|warm|large)\\b","Enough comes after the adjective: big enough.","Enough vem depois do adjetivo: big enough."]].concat(A.l3.checks||[]);
 Object.assign(PL.l3,{nuLabel:"Gramática nova",warmLabel:"Você lembra?",nuT:"Could I…? Could you…? Na loja",nuX:[{t:"Expressões úteis: na loja",use:"Use estas frases para trocar uma roupa ou receber o dinheiro de volta.",form:["Tamanho","Tamanho certo","Fica bem","Trocar por outro","Dinheiro de volta"]}],
  warm:[[null,null,"Para roupa, diga wear, e não use."],[null,null,"Take off é a ação de tirar, e them vai no meio."],[null,null,"Put on é a ação de vestir."]],
  convQs:[
   ["Por que você voltou à loja?",["O tênis era do tamanho errado.","O tênis era da cor errada.","A nota estava errada."],"O tênis é pequeno demais, então você quer trocar."],
   ["A loja tem o seu tênis no número 39 em branco.",["Falso","Verdadeiro","O texto não diz"],"Falso. Eles só têm o 39 em preto."],
   ["Por que você não leva o tênis preto?",["Não gosto da cor.","O tamanho não é grande o suficiente.","É caro demais."],"O tamanho está bom, mas preto não é muito a sua cor."],
   ["Por que você leva três pares de meias?",["Assim sai mais barato.","Eu tenho muito frio nos pés.","A loja só tem três."],"Três pares a quatro libras cada custam doze, mas aqui eles saem por dez."]],
  prac:[[null,null,"Depois de could you, use o verbo sem to."],[null,null,"Na pergunta, could vem antes de I, e não há to."],[null,null,"É a outra pessoa que abre a porta, então use Could you."],[null,null,"Sou eu que pago, então use Could I."],[null,null,"Para dizer sim, use Of course ou Sure."],[null,null,"Enough vem depois do adjetivo: big enough."],[null,null,"Fit é sobre o tamanho (servir). Suit é ficar bem em você."]]});
 G[C]={story:y("Your trainers {are} too small. “[Could I change] them?” “Of course. [Could I see] the receipt?” You {get} a refund. Then you {see} some lovely red socks. “[Could you pass] me a pair, please?”"),
  leg:leg("Pink = the other verbs in the story","Yellow = polite questions: could + person + verb"),
  rule:"Use Could I when I do it. Use Could you when the other person does it.",
  uses:[{n:"Could I…?",v:{s:[["Could","v"],["I","n"],["try","k"],["this on?","n"]]},u:"You want to do or have something.",e:"[Could I see] that jacket, please?"},
   {n:"Could you…?",v:{s:[["Could","v"],["you","n"],["bring","k"],["a small?","n"]],note:"✗ Could you to bring"},u:"You want the other person to do something.",e:"[Could you check] the price, please?"},
   {n:"Can or could?",v:{two:[["👋 friend","**Can I** try it?",1],["🛍️ shop","**Could I** try it on?",1]]},u:"Both are right. Could is more polite.",e:"[Could I have] a bag, please? Of course."}],
  pt:"Eu poderia ver…? = Could I see…? · Você poderia trazer…? = Could you bring…?",
  bad:["Could you to bring me a small?",y("[Could you bring] me a small?")],
  tip:y("I couldn't is about the past. But the question [Could I…?] is about now. It's a polite way to ask. In Portuguese, we do the same: “Eu poderia ver?”"),
  qs:[["___ those boots, please?",["Could I see","I could see","Could I to see"]],["I can't find a medium. ___ me, please?",["Could you help","Could I help","You could to help"]],["What does the shop assistant want to see?",["The receipt.","The socks.","The card."]]],ptx:{}};
 pt(C,{rule:"Use Could I quando sou eu que faço. Use Could you quando é a outra pessoa que faz.",n:["Could I…?","Could you…?","Can ou could?"],u:["Você quer fazer ou receber alguma coisa.","Você quer que a outra pessoa faça alguma coisa.","Os dois estão certos. Could é mais educado."],two:[null,null,["👋 amigo","🛍️ loja"]],
  leg:leg("Rosa = os outros verbos da história","Amarelo = perguntas educadas: could + pessoa + verbo"),
  tip:y("I couldn't fala do passado. Mas a pergunta [Could I…?] fala de agora. É um jeito educado de pedir. Em português, fazemos igual: “Eu poderia ver?”")});
 /* ---------- Lesson 4: whose, mine, 's ---------- */
 Object.assign(A.l4,{
  warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
  warm:[
   ["Excuse me, could I ___ this skirt on?",["try","to try","trying"],"recall","After could I, use the verb with no to."],
   ["I don't know the price. ___ it for me, please?",["Could you check","Could I check","You could to check"],"recall","The other person checks the price, so use Could you."],
   ["Which question is right?",["Could I have a bag, please?","Could I to have a bag, please?","Could have I a bag, please?"],"recall","The order is could + I + verb: Could I have a bag?"]],
  brk:[0,4,8],ans:[-1,3,7,9],
  convQs:[
   ["Where are you and Jess?",["At home, after a party.","In a clothes shop.","At a party with friends."],"gist","You had a party last night, and now you are cleaning up."],
   ["Why do you think the scarf is Paula's?",["I saw her in it.","She told me about it.","She always wears black."],"inference","Paula was wearing the scarf when she arrived."],
   ["Why are your brother's shoes still at your flat?",["He left in my slippers.","They were too big for him.","He gave them to the neighbours."],"paraphrase","He put on your slippers and went home in them."],
   ["The red hat belongs to your sister.",["False","True","The text doesn't say"],"tfng","It's Jess's hat. Your sister's hat is green."]],
  nuT:H,nuLabel:"New grammar",nuEyebrow:NG,nuEx:{},
  prac:[
   ["Whose bag is this? — It's ___.",["mine","my","me"],"grammar","There is no noun after it, so use mine."],
   ["Which sentence sounds natural?",["This is my sister's jacket.","This is the jacket of my sister.","This is my sister jacket."],"grammar","With people, use 's: my sister's jacket."],
   ["The umbrellas are my ___. (two neighbours)",["neighbours'","neighbour's","neighbours"],"grammar","Neighbours already ends in -s, so add only the apostrophe."],
   ["Is this Jess's hat? — Yes, it's ___.",["hers","her","her's"],"grammar","There is no noun after it, so use hers. It has no apostrophe."],
   ["___ shoes are these?",["Whose","Who's","Who"],"grammar","Whose asks about the owner. Who's is short for who is."],
   ["My parents sold their car, but we still have ___.",["ours","our","us"],"grammar","Ours means our car. There is no noun after it."],
   ["That's not my coat. ___ you pass me the green one, please?",["Could","Are","Do"],"grammar","Use Could you to ask for help politely."]]});
 A.l4.conv=A.l4.conv.map(function(c){return c.slice()});
 A.l4.conv[9][1]=A.l4.conv[9][1].replace("You tried it on in my room.","You wore it all night!");A.l4.conv[9][2]=A.l4.conv[9][2].replace("Você experimentou no meu quarto.","Você usou a noite toda!");
 A.l4.nuEx[H]=["Whose jacket is this? It's mine!","They're my brother's.","They're my neighbours'. They always forget theirs!"];
 Object.assign(PL.l4,{nuLabel:"Gramática nova",warmLabel:"Você lembra?",
  warm:[[null,null,"Depois de could I, use o verbo sem to."],[null,null,"É a outra pessoa que confere o preço, então use Could you."],["Qual pergunta está certa?",null,"A ordem é could + I + verbo: Could I have a bag?"]],
  convQs:[
   ["Onde estão você e a Jess?",["Em casa, depois de uma festa.","Numa loja de roupas.","Numa festa com amigos."],"Você deu uma festa ontem à noite, e agora vocês estão arrumando a casa."],
   ["Por que você acha que o cachecol é da Paula?",["Eu vi a Paula com ele.","Ela me falou dele.","Ela sempre usa preto."],"A Paula estava usando o cachecol quando chegou."],
   ["Por que os sapatos do seu irmão ainda estão no seu apartamento?",["Ele foi embora com os meus chinelos.","Eles eram grandes demais para ele.","Ele deu os sapatos para os vizinhos."],"Ele calçou os seus chinelos e foi para casa com eles."],
   ["O chapéu vermelho é da sua irmã.",["Falso","Verdadeiro","O texto não diz"],"Falso. O chapéu é da Jess. O da sua irmã é verde."]],
  prac:[[null,null,"Não vem substantivo depois, então use mine."],["Qual frase soa natural?",null,"Com pessoas, use 's: my sister's jacket."],[null,null,"Neighbours já termina em -s, então coloque só o apóstrofo."],[null,null,"Não vem substantivo depois, então use hers. Ele não tem apóstrofo."],[null,null,"Whose pergunta quem é o dono. Who's é a forma curta de who is."],[null,null,"Ours quer dizer our car. Não vem substantivo depois."],[null,null,"Use Could you para pedir ajuda com educação."]]});
 G[H].rule="Ask Whose…? Answer with a person + 's, or with mine, yours, hers…";
 G[H].uses=[{n:"Whose…?",v:{s:[["Whose","k"],["jacket","n"],["is this?","v"]]},u:"Ask about the owner. The thing comes after whose.",e:"**Whose** shoes [are] these?"},
  {n:"Person + ’s",v:{two:[["one person","my **sister’s** hat",1],["two or more","my **parents’** house",1]]},u:"After a plural with -s, add only the apostrophe.",e:"They[’re] my **brother’s** shoes."},
  {n:"mine, yours, hers…",v:{two:[["before a noun","It’s **my** hat.",1],["no noun","It’s **mine**.",1]]},u:"Use them when no noun comes next.",e:"This umbrella [isn’t] **ours**."}];
 pt(H,{rule:"Pergunte Whose…? Responda com uma pessoa + 's, ou com mine, yours, hers…",n:["Whose…? (De quem…?)","Pessoa + ’s","mine, yours, hers…"],u:["Pergunte quem é o dono. A coisa vem depois de whose.","Depois de um plural com -s, coloque só o apóstrofo.","Use quando não vem substantivo depois."],two:[null,["uma pessoa","duas ou mais"],["antes de substantivo","sem substantivo"]]});
 LESSON_GAME["a2-7"]=["doll","penalty","darts","tennis"];
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null;
})();
/* the Portuguese page of the text uses the same words as the lesson */
["a2-6","a2-7"].forEach(function(id){var T=typeof PTX_TEXT!=="undefined"&&PTX_TEXT[id]&&PTX_TEXT[id].l1,I=INPUT2[id],P=PTX_LS[id].l1.textQs;if(!T||!P)return;if(I.text.pt)T.p=[I.text.pt];T.qs.forEach(function(q,i){q.q=P[i][0]||q.q;q.o=P[i][1]||q.o;q.x=P[i][2]||q.x})});
INPUT2["a2-6"].l2.prodIntro=["Think of your own life. Write 3 sentences.","Pense na sua vida. Escreva 3 frases."];
INPUT2["a2-7"].l2.prodIntro=["A friend wants to know your style. Write 3 sentences.","Um amigo quer conhecer o seu estilo. Escreva 3 frases."];
