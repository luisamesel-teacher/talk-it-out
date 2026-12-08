/* B1 · New city, new habits: slide decks, Portuguese × English of the guide, lesson games */
(function(){
 var ID="lv-habits",Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[ID]={};
 GSL[ID]["Weather warnings: The trains are likely to stop"]={
  story:'There '+R("is")+' an orange warning on your phone. The wind '+Y("is likely to get")+' very strong, and there '+Y("are likely to be")+' power cuts. The last bus '+R("leaves")+' at five, and you'+Y("'re unlikely to find")+' a taxi. So you '+R("stay")+' at home.',
  leg:leg("Pink = the other verbs in the story","Yellow = be likely to, be unlikely to"),
  rule:"In a warning, likely to means will probably. Unlikely to means probably won't.",
  uses:[
   {n:"Prepare for this",v:{m:80,lab:"are likely to = will probably"},u:"Use be + likely to + verb.",e:"The trains [are likely to stop] after six."},
   {n:"Don’t expect this",v:{m:20,lab:"are unlikely to = probably won’t"},u:"Use be + unlikely to + verb.",e:"You[’re unlikely to find] a taxi."},
   {n:"There + likely",v:{s:[["There","n"],["are","v"],["likely to","k"],["be","v"],["delays","n"]]},u:"After there, use be. Don’t use have.",e:"There [are likely to be] power cuts."}],
  pt:"Os trens devem parar = The trains are likely to stop · Deve haver atrasos = There are likely to be delays",
  bad:["There are likely to have power cuts.","There "+Y("are likely to be")+" power cuts."],
  tip:"“Os trens devem parar” isn't a rule, so don't use must. It's a probability: The trains "+Y("are likely to stop")+".",
  qs:[["The sea is likely ___ very high tonight.",["to be","be","being"]],["There are likely to ___ trees on the road.",["be","have","being"]],["Why do you stay at home in the story?",["It'll be hard to travel.","Your phone isn't working.","Gerald has lost his keys."]]]};
 GSL[ID]["Saying no kindly: I'd rather not, thanks"]={
  story:'Elliot '+R("loves")+' salsa, but you '+R("dance")+' like a fridge. “Thanks, but I'+Y("'d rather not")+'.” He '+R("suggests")+' running at six. “It '+R("sounds")+' healthy, but I'+Y("'d rather sleep than run")+' in the dark!” In the end, the other classes '+R("are")+' full, and you '+R("choose")+' salsa.',
  leg:leg("Pink = the other verbs in the story","Yellow = would rather (not) + verb"),
  rule:"Say something nice first. Then say I'd rather not, or give another idea.",
  uses:[
   {n:"A kind no",v:{two:[["too strong","I don’t want to.",0],["kind","Thanks, but I’d **rather not**.",1]]},u:"Put not after rather. Don’t use don’t.",e:"Thanks, but I[’d rather not dance]."},
   {n:"Another idea",v:{s:[["I’d rather","k"],["learn","v"],["something new","n"]]},u:"Use the verb with no to.",e:"I[’d rather learn] something new."},
   {alt:1,n:"I like or I’d rather?",v:{two:[["in general","I like **cooking**.",0],["this time","I’d rather **eat** out.",1]]},u:"Like is your taste. I’d rather is your choice now.",e:"I like cooking, but today I[’d rather eat] out."}],
  pt:"Obrigado(a), mas prefiro não = Thanks, but I'd rather not",
  bad:["Thanks, but I'd rather don't go.","Thanks, but I"+Y("'d rather not go")+"."],
  tip:"“Prefiro não” is a complete answer in Portuguese. In English, "+Y("I'd rather not")+" is complete too. You don't need another verb.",
  qs:[["It sounds great, but I'd rather ___ so early.",["not get up","don't get up","not to get up"]],["I like running, but today I'd rather ___ a book.",["read","reading","to read"]],["Why do you choose salsa in the end?",["The other classes are full.","You dance very well.","Elliot can't run."]]]};
 if(typeof GXWHY!=="undefined")GXWHY[ID]=[
  {x:["There are likely to have power cuts"],pt:["Os trens [devem parar].","[Deve haver] atrasos."],en:["The trains [are likely to stop].","There [are likely to be] delays."],tip:"Use be + likely to + verb. After there, use be."},
  {x:["Thanks, but I'd rather don't go"],pt:["Obrigado(a), mas [prefiro não ir]."],en:["Thanks, but I[’d rather not go]."],tip:"Put not after rather, and use the verb with no to."}];
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[ID]=["hoops","zap"];
})();
