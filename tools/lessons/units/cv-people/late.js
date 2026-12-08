/* B2 · People in our lives: slide decks, why-cards, games (Word tubes: phrasal) */
(function(){
 var id="cv-people",y=function(s){return '<b class="gsy">'+s+'</b>'},r=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'},
  rows=function(al,L){return '<div class="gsvis" role="img" aria-label="'+al+'" style="grid-template-columns:auto minmax(0,1fr)">'+L.map(function(x){return '<span style="color:var(--muted)">'+x[0]+'</span><span>'+x[1]+'</span>'}).join("")+'</div>'},
  G=GSL[id]={};
 G["Verbs for friendship: get on with, look up to, stand up for"]={
  story:'At first, you '+r("didn't")+' '+y("get on with")+' Nico. Then he '+y("stood up for")+' you at school, and you '+y("look up to")+' him today. You '+y("fell out with")+' him once, because he '+r("ate")+' your cake. He '+y("made up for")+' it with four terrible cakes!',
  leg:leg("Pink = the other verbs in the story","Yellow = three-part verbs for friendship"),
  vis:rows("Admire: look up to him. Defend: stand up for him. Stop being friends: fall out with him.",[["🤩 admire",y("look up to")+" him"],["🛡️ defend",y("stand up for")+" him"],["⛈️ argue",y("fall out with")+" him"]]),
  rule:"Keep the three parts together, and put the person after the last part.",
  uses:[{n:"Up or down?",v:{two:[["⬆️ admire","look **up to** him",1],["⬇️ feel superior","look **down on** him",0]]},u:"Up shows respect. Down shows that you feel superior.",e:"He’s brave, so I [look up to] him."},
   {n:"Up for",v:{two:[["🛡️ defend","stand **up for** a friend",1],["🎂 repair","make **up for** a mistake",0]]},u:"Stand up for a person. Make up for a mistake.",e:"He was small, but he [stood up for] me."},
   {n:"With",v:{s:[["get on","v"],["fall out","v"],["put up","v"],["with him","k"]]},u:"These verbs need with before the person.",e:"I [get on with] his whole family."}],
  pt:"Eu me dou bem com ele = I get on with him · Ele me defendeu = He stood up for me",
  bad:["He's my hero. I look him up to.","He's my hero. I "+y("look up to")+" him."],
  tip:'In Portuguese, the pronoun can come first: ele '+y("me")+' defendeu. In English, the person goes last: He '+y("stood up for me")+'.',
  qs:[["Some boys laughed at you, but Nico stood up ___ you.",["for","at","of"]],["Nico's cakes were awful, but you ___.",["put up with them","put them up with","put up them with"]],["In the story, how do you feel about Nico today?",["You admire him.","You avoid him.","You pity him."]]],
  ptx:{rule:"Mantenha as três partes juntas e coloque a pessoa depois da última.",n:["Up ou down?","Up for","With"],u:["Up mostra respeito. Down mostra que você se acha superior.","Stand up for uma pessoa. Make up for um erro.","Estes verbos precisam de with antes da pessoa."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = verbos de três partes para amizade"),
   tip:'Em português, o pronome pode vir antes: ele '+y("me")+' defendeu. Em inglês, a pessoa vem no fim: He '+y("stood up for me")+'.'}};
 G["Both sides of the story: She accused him of…, he denied…"]={
  story:'Petra and Joel '+r("slept")+' in the car because they '+r("had")+' no tent. She '+y("accused him of forgetting")+' it. He '+y("denied being")+' responsible. He '+r("says")+' that she '+y("promised to pack")+' it, and she '+y("admits")+' it. Now she '+r("wants")+' to '+y("apologise for shouting")+'.',
  leg:leg("Pink = the other verbs in the story","Yellow = each person's side, with its pattern"),
  vis:rows("Her side: She accused him of forgetting the tent. His side: He denied being responsible.",[["🙎‍♀️ her side","She "+y("accused him of forgetting")+" it."],["🙎‍♂️ his side","He "+y("denied being")+" responsible."]]),
  rule:"Give each person a reporting verb, and use the pattern of that verb.",
  uses:[{n:"A complaint",v:{s:[["accuse","v"],["him","n"],["of forgetting","k"]]},u:"Accuse takes of. Blame takes for.",e:"Petra [accused] Joel **of forgetting** the tent."},
   {n:"The answer",v:{two:[["about the past","deny, admit **doing**",1],["about the future","refuse, promise **to do**",0]]},u:"Is it about the past, or about what comes next?",e:"He [refused] **to carry** anything heavy."},
   {n:"Peace",v:{s:[["apologise","v"],["to him","n"],["for shouting","k"]]},u:"Apologise to a person, and for a mistake.",e:"She wants to [apologise] to him **for shouting**."}],
  pt:"Ela o acusou de esquecer = She accused him of forgetting · Ele negou ter feito = He denied doing it",
  bad:["He denied to forget the tent.","He "+y("denied forgetting")+" the tent."],
  tip:'Portuguese says “negou ter esquecido”. In English, '+y("denied forgetting")+' is enough. For the future, use to: He '+y("refused to help")+'.',
  qs:[["Petra accused Joel ___ lazy.",["of being","to be","for being"]],["Joel denied ___ the tent at home.",["leaving","to leave","leave"]],["In the story, what does Petra accept?",["She had said she'd pack the tent.","She had slept very well in the car.","She had nothing to be sorry about."]]],
  ptx:{rule:"Dê um verbo a cada pessoa e use a estrutura desse verbo.",n:["Uma reclamação","A resposta","A paz"],u:["Accuse pede of. Blame pede for.","É sobre o passado ou sobre o que vem depois?","Apologise to uma pessoa e for um erro."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = o lado de cada pessoa, com a sua estrutura"),
   tip:'Em português dizemos “negou ter esquecido”. Em inglês, '+y("denied forgetting")+' basta. Para o futuro, use to: He '+y("refused to help")+'.'}};
 if(typeof GXWHY!=="undefined")GXWHY[id]=[
  {x:["I look him up to","I get on well my sister"],pt:["Eu [admiro] o Nico.","Eu me [dou bem com] a minha irmã."],en:["I [look up to] Nico.","I [get on well with] my sister."],tip:"Keep the parts together and put the person at the end."},
  {x:["She accused him to forget it","He denied to do it"],pt:["Ela o [acusou de esquecer].","Ele [negou ter feito] isso."],en:["She [accused him of forgetting] it.","He [denied doing] it."],tip:"Accuse takes of and -ing. Deny takes only -ing."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo falar de uma amizade e contar os dois lados de uma briga com justiça.";
 if(typeof TMOD!=="undefined")TMOD[id]=["phrasal"];
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["tennis","penalty"];
})();
