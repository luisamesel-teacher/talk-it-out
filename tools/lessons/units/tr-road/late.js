/* B1 · On the road: slide decks, why-cards and lesson games */
(function(){
 var id="tr-road",y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  vis=function(al,L){return '<div role="img" aria-label="'+al+'" class="gsvis">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><b class="gsy">'+x[1]+'</b><span>'+x[2]+'</span>'}).join("")+'</div>'},
  G=GSL[id]={};
 G["Choosing at the counter: I'd rather have the smaller one"]={
  story:'Fiona '+r("asks")+', “'+y("Would")+' you '+y("rather have")+' a manual or an automatic?” You '+r("choose")+' an automatic. You'+y("’d rather have")+' a small car '+y("than")+' a big one. A satnav? You'+y("’d rather not")+'. But you '+r("take")+' the free map and the yellow car!',
  leg:leg("Pink = the other verbs in the story","Yellow = would rather, the choices"),
  vis:vis("The small car is your choice. The big car is the other choice, after than.",[["👍","I’d rather have","a small car"],["👎","than","a big one"]]),
  rule:"Use would rather have for the thing you want, and than for the other choice.",
  uses:[{n:"The offer",v:{two:[["this","a manual",0],["or that","an automatic",0]]},u:"The assistant gives you two choices, with or.",e:"[Would] you [rather have] a manual or an automatic?"},
   {n:"Your choice",v:{s:[["I","n"],["’d rather","k"],["have","v"],["the smaller one","n"]]},u:"Use have and the thing you want. Add much to make it stronger.",e:"I[’d rather have] the smaller one."},
   {n:"Say the verb once",v:{two:[["long","than **have** a big one",0],["natural","than a big one",1]]},u:"Is the verb the same after than? You don’t need to repeat it.",e:"I[’d rather have] a small car **than** a big one."}],
  pt:"Prefiro o menor = I’d rather have the smaller one · Prefiro não = I’d rather not",
  bad:["I'd rather to have the smaller one.","I"+y("’d rather have")+" the smaller one."],
  tip:'“Prefiro o menor” has one verb. In English, you need '+y("’d rather")+' and '+y("have")+', with no to. Compare: I’d like to have the smaller one. I'+y("’d rather have")+' the smaller one.',
  qs:[["I'd rather ___ the cheaper one, please.",["have","to have","having"]],["We'd rather have a map ___ a satnav.",["than","that","as"]],["In the story, what do you get for free?",["Something to help you find the way.","A bigger car for the mountains.","Full insurance for five days."]]]};
 G["Reading the signs: This can't be the right road"]={
  story:'You and Kim '+r("are")+' lost. The sun '+r("is")+' behind you, so you '+y("can't be going")+' west. Then you '+r("see")+' a sign with a cup and a fork. There '+y("must be")+' a café near here! The car park '+r("is")+' empty, so they '+y("must be closing")+'.',
  leg:leg("Pink = the clues, what you see and know","Yellow = your guesses"),
  vis:vis("A cup and a fork on the sign: there must be a café. The sun is behind us: we can't be going west.",[["🍴","must be","a café"],["🌅","can’t be going","west"],["✈️","might be","a small airport"]]),
  rule:"Find the clue. Then guess with must be, can't be or might be.",
  uses:[{n:"How sure are you?",v:{two:[["almost sure","**must** be · **can’t** be",1],["maybe","**might** be · **could** be",0]]},u:"A good clue? Use must or can’t. You don’t know? Use might.",e:"This [can’t be] the right road."},
   {n:"There must be…",v:{two:[["✓","There must **be** a café",1],["✗","There must have a café",0]]},u:"To guess that something exists, use there and be.",e:"There [must be] a café near here."},
   {n:"Happening now",v:{s:[["They","n"],["must be","k"],["closing","v"]]},u:"Add a verb with -ing after be.",e:"The lights are going off. They [must be closing]."}],
  pt:"Deve ter um café aqui perto = There must be a café near here · Não pode ser = It can’t be",
  bad:["There must have a café near here.","There "+y("must be")+" a café near here."],
  tip:'In Portuguese, we say “deve '+r("ter")+' um café”. In English, things exist with there and '+y("be")+': there is a café, there '+y("must be")+' a café.',
  qs:[["I can smell bread. There ___ a bakery near here.",["must be","must have","must"]],["The sign says 2 km, so it ___ far.",["can't be","must be","can't"]],["How do you know that there is food near the road?",["From a picture on a sign.","From the smell of soup.","From the paper map."]]]};
 if(typeof GXWHY!=="undefined")GXWHY[id]=[
  {x:["I'd rather to have the smaller one","Do you rather have this one?"],pt:["[Prefiro] o menor.","[Você prefere] este?"],en:["I[’d rather have] the smaller one.","[Would] you [rather have] this one?"],tip:"Use would, rather and the verb with no to."},
  {x:["There must have a café here","This can't to be the road"],pt:["[Deve ter] um café aqui.","[Não pode ser] a estrada certa."],en:["[There must be] a café here.","This [can’t be] the right road."],tip:"Use there must be for things that probably exist."}];
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["duel","race"];
})();
