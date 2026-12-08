/* B1 · Will it be ready?: slide decks, lesson games, Grammar genius (future) */
(function(){
 var id="wk-ready",P="How sure are you? Deadlines with definitely, probably and might",D="Kind guesses: He must be busy, he might be travelling",
  lg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[id]={};
 GSL[id][P]={
  story:'Helen <b class="gsr">asks</b> about Friday. The home page <b class="gsy">will definitely be</b> ready. The online shop <b class="gsy">might be</b> ready, but you <b class="gsr">need</b> the photos. If they <b class="gsr">don\'t arrive</b>, it <b class="gsy">definitely won\'t be</b> ready.',
  leg:lg("Pink = the other verbs in the story","Yellow = how sure you are about the deadline"),
  rule:"Put definitely and probably after will, but before won't.",
  uses:[{n:"You can promise",v:{m:100,lab:"will definitely · definitely won’t"},u:"You’re sure that the answer is yes or no.",e:"The home page [will definitely be] ready."},
    {n:"Almost sure",v:{m:80,lab:"will probably · probably won’t"},u:"You think so, but a surprise is possible.",e:"I[’ll probably finish] on Thursday night."},
    {n:"You don’t know",v:{m:50,lab:"might · might not"},u:"Don’t promise. Say what you still need.",e:"It [might be] ready, but I need the photos."}],
  form:['It <b class="gsy">will probably</b> be ready.',"after will",'It <b class="gsy">probably won\'t</b> be ready.',"before won't"],
  pt:"Talvez fique pronto = It might be ready · Provavelmente não vai ficar pronto = It probably won't be ready",
  bad:["Maybe will be ready on Friday.",'It <b class="gsy">might be</b> ready on Friday.'],
  tip:'In Portuguese we say “talvez fique pronto”. In English, put <b class="gsy">might</b> before the verb: It <b class="gsy">might be</b> ready.',
  qs:[["You have my word. The menu ___ ready at noon.",["will definitely be","might be","probably won't be"]],
      ["Which sentence is right?",["We probably won't finish today.","We probably don't will finish today.","We probable won't finish today."]],
      ["What does the online shop need?",["The photos.","A new name.","A translator."]]],
  ptx:{rule:"Coloque definitely e probably depois de will, mas antes de won't.",n:["Você pode prometer","Quase certeza","Você não sabe"],u:["Você tem certeza de que a resposta é sim ou não.","Você acha que sim, mas pode haver uma surpresa.","Não prometa. Diga o que ainda falta."],note:[null,null,null],
    leg:lg("Rosa = os outros verbos da história","Amarelo = o quanto você tem certeza do prazo"),
    tip:'Em português dizemos “talvez fique pronto”. Em inglês, coloque <b class="gsy">might</b> antes do verbo: It <b class="gsy">might be</b> ready.'}};
 GSL[id][D]={
  story:'Mr Doyle <b class="gsr">doesn\'t answer</b> your emails. Marcus <b class="gsr">thinks</b> he <b class="gsy">must be</b> angry. But he <b class="gsr">loved</b> the design, so he <b class="gsy">can\'t be</b> angry. It<b class="gsr">\'s</b> spring, and he <b class="gsr">sells</b> plants. His team <b class="gsy">must be working</b> day and night!',
  leg:lg("Pink = what you know","Yellow = your guesses"),
  rule:"Before you complain, guess a kind reason with must be, can't be or might be.",
  uses:[{n:"Guess, don’t accuse",v:{two:[["😠","Why don’t you answer?",0],["🙂","You **must be** very busy.",1]]},u:"Start with a good reason. Then ask again.",e:"You [must be] very busy, so I’ll be quick."},
    {n:"How sure are you?",v:{two:[["almost sure","**must** be",1],["possible","**might** be",0],["not possible","**can’t** be",0]]},u:"Look at the facts before you choose.",e:"He loved the design, so he [can’t be] angry."},
    {n:"Happening now",v:{s:[["He","n"],["might be","k"],["travelling","v"]]},u:"Add a verb with -ing after be.",e:"They [must be working] day and night."}],
  pt:"Ele deve estar ocupado = He must be busy · Talvez ele esteja viajando = He might be travelling",
  bad:["He must to be busy.",'He <b class="gsy">must be</b> busy.'],
  tip:'In Portuguese, “deve estar” is a guess. In English, use <b class="gsy">must be</b> with no to: She <b class="gsy">must be</b> in a meeting.',
  qs:[["Mr Doyle's line is always busy. He ___ to a lot of customers.",["must be talking","must talking","must to be talking"]],
      ["He sent us flowers yesterday! He ___ angry.",["can't be","must be","mustn't be"]],
      ["Why are you sure that Mr Doyle is busy?",["It's spring, and he sells plants.","He told Marcus on the phone.","He wrote it in his last email."]]],
  ptx:{rule:"Antes de reclamar, dê um palpite gentil com must be, can't be ou might be.",n:["Dê um palpite, não acuse","Quanta certeza você tem?","Acontecendo agora"],u:["Comece com um bom motivo. Depois pergunte de novo.","Olhe os fatos antes de escolher.","Acrescente um verbo com -ing depois de be."],note:[null,null,null],
    leg:lg("Rosa = o que você sabe","Amarelo = os seus palpites"),
    tip:'Em português, “deve estar” é um palpite. Em inglês, use <b class="gsy">must be</b>, sem to: She <b class="gsy">must be</b> in a meeting.'}};
 if(typeof GXWHY!=="undefined")GXWHY[id]=[
  {x:["Maybe will be late","It might to be late"],pt:["[Talvez atrase].","[Provavelmente não vai] ficar pronto."],en:["It [might be late].","It [probably won't] be ready."],tip:"Put might before the verb. Put probably before won't."},
  {x:["He must to be busy","He must busy"],pt:["Ele [deve estar] ocupado.","[Talvez ele esteja] viajando."],en:["He [must be] busy.","He [might be] travelling."],tip:"Use must be with no to."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo dar um prazo, dizer se ele é certo ou só possível e escrever um lembrete gentil a um cliente que não responde.";
 if(typeof GNM!=="undefined")GNM[id]=["future"];
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["race","hoops"];
})();
