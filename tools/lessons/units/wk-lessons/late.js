/* B2 · Lessons learned: slide decks, Portuguese × English of the guide, lesson games */
(function(){
 var ID="wk-lessons",A="Criticism with we: We should have tested it earlier",B="Explaining a problem to a client: If we had tested it…",Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[ID]={};
 GSL[ID][A]={
  story:'People '+R("booked")+' a lane at three in the morning! “Who '+R("typed")+' in those hours?” Yusuf '+R("asked")+'. You '+R("didn\'t blame")+' anyone. “We '+Y("shouldn\'t have relied")+' on one person.” “You\'re right. We '+Y("should have had")+' a checklist.” Then he '+R("remembered")+'. It '+R("was")+' him!',
  leg:leg("Pink = what really happened","Yellow = criticism of the work, not of a person"),
  rule:"To criticise the work and not a person, say we should have + participle.",
  uses:[
   {n:"Blame or learn?",v:{two:[["blame","**You** should have checked it.",0],["learn","**We** should have checked it.",1]]},u:"With we, nobody feels attacked, and everybody learns.",e:"We [should have had] a checklist."},
   {n:"A missed chance",v:{two:[["possible","in March",1],["what happened","in the last week",0]]},u:"It was possible, but the team didn’t do it.",e:"We [could have shown] it to them in March."},
   {n:"Your own mistake",v:{ic:"🙋",cap:"**I** shouldn’t have…"},u:"Say I when the mistake was yours. It sounds honest.",e:"I [shouldn’t have said] yes so quickly."}],
  pt:"Faltou testar antes = We should have tested it earlier · A gente podia ter perguntado = We could have asked",
  bad:["We should have spoke to the staff.","We "+Y("should have spoken")+" to the staff."],
  tip:'Portuguese says “faltou testar”, with no person. In English, say what the right thing was: We '+Y("should have tested")+' it.',
  qs:[["The staff weren't happy. We ___ to them in March.",["should have spoken","should have spoke","should spoken"]],["Which sentence doesn't blame one person?",["We should have checked the hours.","You should have checked the hours.","Yusuf should have checked the hours."]],["Who typed in the wrong hours?",["Yusuf did.","You did.","The pool staff did."]]],
  ptx:{rule:"Para criticar o trabalho e não uma pessoa, diga we should have + particípio.",n:["Culpar ou aprender?","Uma chance perdida","O seu próprio erro"],u:["Com we, ninguém se sente atacado, e todos aprendem.","Era possível, mas a equipe não fez.","Diga I quando o erro foi seu. Soa honesto."],note:[null,null,null],
   leg:leg("Rosa = o que aconteceu de verdade","Amarelo = crítica ao trabalho, não a uma pessoa"),
   tip:'Em português dizemos “faltou testar”, sem dizer quem. Em inglês, diga qual era a coisa certa: We '+Y("should have tested")+' it.'}};
 GSL[ID][B]={
  story:'Ms Carver '+R("wants")+' the truth. “'+Y("If")+' we'+Y("\'d tested")+' it earlier, we '+Y("would have found")+' the mistakes.” And her posters? “'+Y("If")+' we'+Y("\'d told")+' you sooner, you '+Y("could have changed")+' them.” She '+R("likes")+' honest people, so she '+R("offers")+' you a new project!',
  leg:leg("Pink = the other verbs in the story","Yellow = the past you imagine"),
  rule:"Say what was missing with if + had. Say the better result with would have.",
  uses:[
   {n:"What was missing?",v:{two:[["what happened","We tested it late.",0],["imagined","If we **had tested** it earlier…",1]]},u:"Start with we, so the client doesn’t feel blamed.",e:"If we[’d tested] it earlier, we [would have found] the mistakes."},
   {n:"What did the client lose?",v:{ic:"🪧🗑️",cap:"two thousand posters"},u:"Use could have to show that you understand.",e:"If we[’d told] you sooner, you [could have changed] them."},
   {n:"You aren’t sure",v:{m:50,lab:"might have"},u:"Use might have when the result isn’t certain.",e:"It [might have helped] if we[’d had] more people."}],
  pt:"Se a gente tivesse avisado, você poderia ter mudado = If we had told you, you could have changed it",
  bad:["If we would have tested it, we would have found the mistakes.","If we "+Y("had tested")+" it, we "+Y("would have found")+" the mistakes."],
  tip:'In Portuguese, we say “se a gente tivesse testado”, not “se a gente teria testado”. In English, too, the if part takes '+Y("had")+', not would.',
  qs:[["If we ___ you in April, you'd have had time.",["had warned","would have warned","have warned"]],["You ___ fewer posters if you'd known about the delay.",["could have printed","could printed","could had printed"]],["What happened to Ms Carver's posters?",["She threw them away.","She changed the date.","She used them in the gyms."]]],
  ptx:{rule:"Diga o que faltou com if + had. Diga o resultado melhor com would have.",n:["O que faltou?","O que o cliente perdeu?","Você não tem certeza"],u:["Comece com we, para o cliente não se sentir culpado.","Use could have para mostrar que você entende.","Use might have quando o resultado não é certo."],note:[null,null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = o passado que você imagina"),
   tip:'Em português dizemos “se a gente tivesse testado”, e não “se a gente teria testado”. Em inglês também: a parte do if leva '+Y("had")+', e não would.'}};
 if(typeof GXWHY!=="undefined")GXWHY[ID]=[
  {x:["We should have spoke to them","We should tested it"],pt:["[Faltou testar] antes.","A gente [podia ter perguntado]."],en:["We [should have tested] it earlier.","We [could have asked]."],tip:"Use should have or could have + participle."},
  {x:["If we would have tested it"],pt:["Se a gente [tivesse testado], [teria achado] os erros."],en:["If we [had tested] it, we [would have found] the mistakes."],tip:"Use had in the if part, and would have in the result."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[ID]="Eu consigo avaliar um projeto sem culpar ninguém e explicar um atraso a um cliente com sinceridade.";
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[ID]=["hoops","cross"];
})();
