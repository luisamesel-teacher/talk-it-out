/* B2 · The story of a place: slide decks, why-cards, games */
(function(){
 var id="tr-story",W="Comments on your trip: It rained all day, which was perfect",P="Sound like a guide: Built in 1890, the theatre…",
  y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  G=GSL[id]={};
 G[W]={
  story:'Your photos '+r("have")+' no text, so Ellie '+r("asks")+' for the story. It '+r("rained")+' all day'+y(", which")+' was perfect. The ferry '+r("was cancelled")+y(", which")+' meant nobody could leave. You '+r("danced")+' with Maeve'+y(", which")+' made everybody laugh!',
  leg:leg("Pink = the facts","Yellow = your comment starts here"),
  rule:"After a fact, add a comma and which to say how it felt or what it caused.",
  uses:[{n:"How it felt",v:{s:[["It rained all day","n"],[", which","k"],["was perfect","v"]],ar:1,note:"✗ , what"},u:"Which means the whole idea, not one word.",e:"It rained all day[, which] was perfect."},
   {n:"What it caused",v:{s:[["no ferry","n"],[", which meant","k"],["a party","v"]],ar:1,note:"✗ which it meant"},u:"Use meant, made or gave for the result.",e:"The ferry was cancelled[, which meant] nobody could leave."},
   {alt:1,n:"People in your story",v:{s:[["a man","n"],["whose","k"],["grandfather","n"]],note:"who’s = who is"},u:"Use whose + noun to say who they are.",e:"I met a man **whose** grandfather was the last keeper."}],
  pt:"Choveu o dia todo, o que foi perfeito = It rained all day, which was perfect · um homem cujo avô… = a man whose grandfather…",
  bad:["I danced, what made everybody laugh.","I danced"+y(", which")+" made everybody laugh."],
  tip:'In Portuguese, the comment starts with “o que”. In English, it starts with '+y("which")+', never what. Say which made everybody laugh, not which it made.',
  qs:[["We got the last two seats, ___ felt like winning a prize.",["which","what","who"]],["The path was icy, which ___ everyone walk like a penguin.",["made","it made","making"]],["In the story, why did nobody leave?",["There was no boat.","The party was too good.","The photos weren't ready."]]],
  ptx:{rule:"Depois de um fato, ponha vírgula e which para dizer como foi ou o que isso causou.",n:["Como foi","O que isso causou","As pessoas da história"],u:["Which retoma a ideia toda, e não uma palavra só.","Use meant, made ou gave para a consequência.","Use whose + substantivo para dizer quem são."],note:[null,null,null],
   leg:leg("Rosa = os fatos","Amarelo = aqui começa o seu comentário"),
   tip:'Em português, o comentário começa com “o que”. Em inglês, começa com '+y("which")+', nunca com what. Diga which made everybody laugh, e não which it made.'}};
 G[P]={
  story:'“'+y("Built")+' in 1890, the theatre '+r("was paid")+' for by a farmer. '+y("Having heard")+' his wife, people '+r("wanted")+' a cinema!” Then Astrid '+r("sees")+' the mayor’s statue. “'+y("Turned")+' round by a storm, he now '+r("points")+' at the bakery.”',
  leg:leg("Pink = the main verbs","Yellow = the fact that comes first"),
  vis:'<div class="gsvis gsstrip" role="img" aria-label="The theatre was built in 1890. Drop the theatre was. Built in 1890, the theatre is still open."><span><s>The theatre was</s> built in 1890.</span><span aria-hidden="true">→</span><span class="gsxtra">'+y("Built")+' in 1890, the theatre…</span></div>',
  rule:"Start with a participle and a fact. Right after the comma, name the place or the person.",
  uses:[{n:"What was done to it",v:{s:[["Built in 1890,","k"],["the theatre","n"],["is open","v"]],note:"✗ Was built, ✗ Building"},u:"The place or the person received the action.",e:"[Known] for his love of sleep, he worked after lunch."},
   {n:"What came first",v:{s:[["1 Having heard her,","k"],["2 people decided","n"]],ar:1},u:"Use having + participle when the subject did it.",e:"[Having heard] her, people wanted a cinema."},
   {n:"Why not",v:{two:[["long","**Because I don’t have** a guidebook, …",0],["short","**Not having** a guidebook, …",1]]},u:"Use not + -ing for a negative reason.",e:"[Not having] a guidebook, I ask my grandmother."}],
  pt:"Construído em 1890, o teatro… = Built in 1890, the theatre… · Conhecida por… = Known for…",
  bad:["Was built in 1890, the theatre is still open.",y("Built")+" in 1890, the theatre is still open."],
  tip:'Portuguese does this too: Construído em 1890, o teatro… Check the subject. '+y("Built")+' in 1890, you can see the theatre means that you were built in 1890!',
  qs:[["___ by a famous architect, the library looks like a shell.",["Designed","Designing","Was designed"]],["Made of ice, ___.",["the hotel melts every spring","you can only visit the hotel in winter","guests love the hotel"]],["In the story, why does the statue point at the bakery?",["The weather moved it.","The mayor loved bread.","The baker paid for it."]]],
  ptx:{rule:"Comece com um particípio e um fato. Logo depois da vírgula, diga o lugar ou a pessoa.",n:["O que fizeram com ele","O que veio primeiro","Por que não"],u:["O lugar ou a pessoa recebeu a ação.","Use having + particípio quando o próprio sujeito fez a ação.","Use not + -ing para um motivo negativo."],note:[null,null,null],
   leg:leg("Rosa = os verbos principais","Amarelo = o fato que vem primeiro"),
   tip:'O português faz igual: Construído em 1890, o teatro… Confira o sujeito. '+y("Built")+' in 1890, you can see the theatre quer dizer que você foi construído em 1890!'}};
 if(typeof GXWHY!=="undefined")GXWHY[id]=[
  {x:["It rained, what was perfect","It rained, which it was perfect"],pt:["Choveu, [o que] foi perfeito.","Um homem [cujo] avô era marinheiro."],en:["It rained, [which] was perfect.","A man [whose] grandfather was a sailor."],tip:"“O que” after a comma is which. Don't add it."},
  {x:["Was built in 1890, the theatre is open","Knowing for its beaches"],pt:["[Construído] em 1890, o teatro…","[Conhecida] pelas praias, a cidade…"],en:["[Built] in 1890, the theatre…","[Known] for its beaches, the town…"],tip:"Start with the participle, and put the place after the comma."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo contar a história por trás de uma viagem e mostrar a minha cidade a um visitante como um guia.";
 /* Comma Detective: extra information or not? */
 if(typeof COMMAMODS!=="undefined"&&COMMAMODS.indexOf(id)<0)COMMAMODS.push(id);
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["hoops","race"];
})();
