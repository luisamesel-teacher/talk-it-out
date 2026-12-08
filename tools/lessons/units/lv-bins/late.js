/* B1 · Bins and bills: slide decks, Portuguese × English of the guide, lesson games */
(function(){
 var ID="lv-bins",Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[ID]={};
 GSL[ID]["Local rules: If the lid is open, we leave it"]={
  story:'The truck '+R("leaves")+' your bin, and you '+R("run")+' after it in your slippers. Dougie '+R("explains")+': “'+Y("If")+' the lid '+Y("doesn't close")+', we '+Y("leave")+' the bin.” And the pizza box? “'+Y("If")+' it '+Y("has")+' cheese on it, '+Y("put")+' it in the black one.”',
  leg:leg("Pink = the other verbs in the story","Yellow = a rule: if + present, present or an instruction"),
  rule:"A local rule is true every time. Use if + present, and then the present or an instruction.",
  uses:[
   {n:"Explain a rule",v:{s:[["If the lid is open,","n"],["they leave it","v"]],ar:1},u:"Say the situation. Then say what always happens.",e:"If the lid [doesn’t close], they [leave] the bin."},
   {n:"Give an instruction",v:{s:[["If it’s dirty,","n"],["put it here!","k"]],ar:1},u:"Use the verb alone in the second part.",e:"If a box [is] dirty, [put] it in the black bin."},
   {n:"Ask about a rule",v:{s:[["What","n"],["happens","v"],["if","k"],["I’m late?","n"]],note:"happens has -s, and there is no does"},u:"Use this question when you’re new in a place.",e:"What [happens] if I [put] out the wrong bin?"}],
  pt:"Se a tampa estiver aberta = If the lid is open · O que acontece se eu errar? = What happens if I get it wrong?",
  bad:["If the lid will be open, they leave the bin.","If the lid "+Y("is")+" open, they "+Y("leave")+" the bin."],
  tip:"Portuguese says “se a tampa estiver aberta”, with a special form. English uses the ordinary present: if the lid "+Y("is")+" open.",
  qs:[["If the recycling ___ clean, they don't take it.",["isn't","aren't","won't be"]],["What ___ if the truck doesn't come?",["happens","happen","is happen"]],["What's the problem with the bin in the story?",["The lid doesn't close.","It's the wrong colour.","There's cheese on it."]]]};
 GSL[ID]["Making a deal: If you cook, I'll wash up"]={
  story:'The bill '+R("is")+' 180 pounds! “'+Y("If")+' you only '+Y("sing")+' two songs in the shower, we'+Y("'ll save")+' hot water,” Jodie '+R("says")+'. But she '+R("has")+' eight lamps for her tomatoes. “'+Y("If")+' you '+Y("move")+' them to the window, I'+Y("'ll stop")+' singing!”',
  leg:leg("Pink = the other verbs in the story","Yellow = the deal: if + present, will + verb"),
  rule:"To make a deal, use If you + present. Then say your part with I'll + verb.",
  uses:[
   {n:"Make a deal",v:{s:[["If you cook,","n"],["I’ll wash up","v"]],ar:1},u:"You do one thing, and I’ll do another.",e:"If you [cook], I[’ll wash up]."},
   {n:"Explain a plan",v:{two:[["now","180 pounds",0],["with our plan","**100 pounds**",1]]},u:"Say what result you expect.",e:"If we [turn] the heating down, we[’ll pay] less."},
   {alt:1,n:"Every time or this time?",v:{two:[["every time","it **gets** cold",0],["tonight","we**’ll be** cold",1]]},u:"A rule takes the present. A plan takes will.",e:"If you leave the door open tonight, we[’ll be] cold."}],
  pt:"Se você cozinhar, eu lavo a louça = If you cook, I'll wash up",
  bad:["If we will use less power, we'll pay less.","If we "+Y("use")+" less power, we"+Y("'ll pay")+" less."],
  tip:"In Portuguese, a deal can take the present: “eu lavo a louça”. In English, your promise needs will: I"+Y("'ll wash up")+".",
  qs:[["If you carry the plants, I ___ the door.",["'ll open","opened","opening"]],["We'll pay less if Jodie ___ the lamps off.",["turns","will turn","turn"]],["Why does Jodie have eight lamps?",["To help her plants grow.","To save some money.","To sing at night."]]]};
 if(typeof GXWHY!=="undefined")GXWHY[ID]=[
  {x:["If the lid will be open, they leave it"],pt:["Se a tampa [estiver] aberta, eles não levam."],en:["If the lid [is] open, they don't take it."],tip:"Use the ordinary present after if."},
  {x:["If we will use less power, we'll pay less"],pt:["Se você [cozinhar], eu [lavo] a louça.","Se a gente [usar] menos energia, [vai pagar] menos."],en:["If you [cook], I[’ll wash up].","If we [use] less power, we[’ll pay] less."],tip:"Use the present after if, and will in your promise."}];
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[ID]=["penalty","race"];
})();
