/* b1-3 · Lesson 4 (I'd rather… than, the "Would you rather…?" night at the science club) */
LSNEW["b1-3"]={
4:{who:"Friend",name:"Zoe",
 sit:{t:"“Would you rather…?” night",en:"It's games night at the science club. Your friend Zoe is asking the questions, and you have to choose.",pt:"É noite de jogos no clube de ciências. Sua amiga Zoe faz as perguntas, e você tem que escolher.",pic:"🎲🌙🐟"},
 warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
 warm:[
  ["Wear good shoes. We're likely ___ a lot.",["to walk","walk","walking"],"recall","After likely, use to and the verb: likely to walk."],
  ["That bus is never on time, so it ___ late again.",["is likely to be","likely to be","does likely to be"],"recall","Likely needs the verb be: it is likely to be late."],
  ["He hates parties, so he's ___ to come.",["unlikely","likely","impossible"],"recall","He probably won't come, so he's unlikely to come."],
  ["___ likely to be a problem with the tickets?",["Is there","Has","There is"],"recall","In a question, is comes before there: Is there likely to be…?"]],
 conv:[
  ["them","OK, first question! **Would** you **rather live** on the Moon or under the sea?","Tá, primeira pergunta! Você preferia morar na Lua ou embaixo do mar?"],
  ["me","On the Moon! I**'d rather look** at the stars **than talk** to fish.","Na Lua! Prefiro olhar as estrelas a conversar com peixes."],
  ["them","Ha ha! Next one. **Would** you **rather visit** the past or the future?","Haha! Próxima. Você preferia visitar o passado ou o futuro?"],
  ["me","The future. The past is interesting, but I**'d rather have** hot showers!","O futuro. O passado é interessante, mas prefiro ter banho quente!"],
  ["them","Not me. I**'d rather go** back in time and see a dinosaur.","Eu não. Prefiro voltar no tempo e ver um dinossauro."],
  ["me","A dinosaur? I**'d rather not**, thanks! And you must be joking. You're scared of my cat!","Um dinossauro? Prefiro não, obrigado(a)! E você só pode estar brincando. Você tem medo do meu gato!"],
  ["them","Your cat is scary! Question three. **Would** you **rather eat** astronaut food or cook dinner for fifty people?","Seu gato dá medo! Pergunta três. Você preferia comer comida de astronauta ou fazer o jantar para cinquenta pessoas?"],
  ["me","Astronaut food. I**'d rather eat** something horrible **than wash** fifty plates!","Comida de astronauta. Prefiro comer uma coisa horrível a lavar cinquenta pratos!"],
  ["them","Interesting… Last question, then. **Would** you **rather wash** thirty cups or put away forty chairs?","Interessante… Então, última pergunta. Você prefere lavar trinta xícaras ou guardar quarenta cadeiras?"],
  ["me","Wait. Is that part of the game?","Espera. Isso faz parte do jogo?"],
  ["them","No. The club closes in ten minutes, and nobody else is likely to help us!","Não. O clube fecha em dez minutos, e dificilmente mais alguém vai ajudar a gente!"],
  ["me","Then I**'d rather do** the chairs. The cups are all yours!","Então prefiro as cadeiras. As xícaras são todas suas!"]],
 brk:[0,4,8],
 convQs:[
  ["What are you and Zoe doing?",["Playing a game about choices.","Planning a trip into space.","Organising a dinner for the club."],"gist","Zoe gives you two choices each time, and you choose one."],
  ["Why don't you choose the past?",["You like the comfort of modern life.","You don't find history interesting.","You want to see the stars every night."],"inference","You say the past is interesting, but you want hot showers."],
  ["You are a terrible cook.",["The text doesn't say","True","False"],"tfng","You don't want to wash fifty plates. You don't say how well you cook."],
  ["“The cups are all yours” means that Zoe…",["has to wash them.","can take them home.","brought them to the club."],"paraphrase","You choose the chairs, so the other job is for Zoe."]],
 ans:[-1,3,7,10],
 nuT:"I'd rather… than",nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
 nuEx:{"I'd rather… than":["I'd rather look at the stars than talk to fish.","A dinosaur? I'd rather not, thanks!","Would you rather visit the past or the future?"]},
 prodStep:"Your turn: plan a weekend",prodTitle:["Reply to a friend about the weekend","Responda a um amigo sobre o fim de semana"],prodIntro:["A friend wants to spend the weekend with you and asks for ideas. Write 3 sentences.","Um amigo quer passar o fim de semana com você e pede ideias. Escreva 3 frases."],prodDone:["Real task: plan a weekend with a friend","Tarefa real: planejar um fim de semana com um amigo"],prodUnit:["sentences","frases"],
 prod:[
  ["Choose between two plans (I'd rather… than)","Escolha entre dois planos (I'd rather… than)","I'd rather go to the beach than stay in the city."],
  ["Say what you don't want to do (I'd rather not)","Diga o que você não quer fazer (I'd rather not)","I'd rather not get up early on Sunday."],
  ["Ask your friend to choose (Would you rather…?)","Peça para o seu amigo escolher (Would you rather…?)","Would you rather eat out or cook at home?"]],
 need:[
  ["\\b(?:'d|would)\\s+(?:much\\s+)?rather\\s+(?!not\\b|to\\b)\\w+.*\\bthan\\b","Use I'd rather, a verb and than: I'd rather go to the beach than stay in the city.","Use I'd rather, um verbo e than: I'd rather go to the beach than stay in the city."],
  ["\\b(?:'d|would)\\s+(?:much\\s+)?rather\\s+not\\s+(?!to\\b)\\w+","Use I'd rather not and a verb: I'd rather not get up early.","Use I'd rather not e um verbo: I'd rather not get up early."],
  ["\\bwould\\s+(?:\\w+\\s+){1,3}rather\\s+(?!to\\b)\\w+","Start with Would you rather and a verb: Would you rather eat out or cook?","Comece com Would you rather e um verbo: Would you rather eat out or cook?"]],
 checks:[
  ["\\brather\\s+(?:not\\s+)?to\\s+\\w+","After rather, use the verb with no to: I'd rather stay.","Depois de rather, use o verbo sem to: I'd rather stay."],
  ["\\brather\\s+(?:don't|doesn't|didn't|no)\\b","Use rather not: I'd rather not go.","Use rather not: I'd rather not go."],
  ["\\bdo(?:es)?\\s+\\w+\\s+rather\\b","Ask with would: Would you rather stay?","Pergunte com would: Would you rather stay?"],
  ["(?:^|[.!?]\\s+|\\b(?:but|and|so|because)\\s+)(?:i|we|they|he|she)\\s+rather\\b","Don't forget 'd (would): I'd rather stay.","Não esqueça o 'd (would): I'd rather stay."],
  ["\\brather\\b.*\\b(?:that|then)\\s+(?:go|stay|eat|cook|watch|take|walk|do|play|be|get|travel|spend)\\b","Compare with than: I'd rather walk than take the bus.","Compare com than: I'd rather walk than take the bus."]],
 prac:[
  ["The film starts at eleven at night? I'd rather ___ an earlier one.",["see","to see","seeing"],"grammar","After I'd rather, use the verb with no to."],
  ["Paula would rather lose her phone ___ lose her keys.",["than","that","to"],"grammar","Compare two choices with than."],
  ["“Do you want to hold the snake?” “I'd ___!”",["rather not","rather don't","not rather to"],"grammar","I'd rather not is a short and polite no."],
  ["___ you rather have the aisle seat or the window seat?",["Would","Do","Are"],"grammar","'d is short for would, so the question starts with Would."],
  ["“I'd rather walk than take a taxi.” This person wants to…",["go on foot.","go by taxi.","stay at home."],"grammar","The choice that comes first, before than, is the one you want."],
  ["We'd rather ___ the dog at home alone. He gets scared.",["not leave","don't leave","not to leave"],"grammar","For the negative, put not before the verb, with no to."],
  ["It's a holiday, so the roads ___ busy.",["are likely to be","are likely be","likely to be"],"grammar","Use be likely to and the verb: are likely to be busy."]],
 cans:[["I can say which choice I want: I'd rather walk than take the bus.","Eu sei dizer qual opção eu quero: I'd rather walk than take the bus."],["I can say no politely: I'd rather not, thanks.","Eu sei recusar com educação: I'd rather not, thanks."],["I can ask someone to choose: Would you rather eat out or cook?","Eu sei pedir para alguém escolher: Would you rather eat out or cook?"]]}
};
