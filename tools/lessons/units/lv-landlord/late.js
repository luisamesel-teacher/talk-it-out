/* B2 · Dealing with the landlord: slide decks, Portuguese × English of the guide, lesson games */
(function(){
 var ID="lv-landlord",A="Whose job is it? The owner has to have it repaired",B="Insisting politely: Could you let me know when…?",Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[ID]={};
 GSL[ID][A]={
  story:'The heating '+R("has stopped")+'. Mr Finch '+R("wants")+' to fix it himself, but your shower still '+R("whistles")+' after his last repair! Page five '+R("is")+' clear. The owner '+Y("has to have")+' the heating '+Y("repaired")+'. So he\'ll '+Y("have")+' an engineer '+Y("sent")+' round.',
  leg:leg("Pink = the other verbs in the story","Yellow = who has to arrange the job"),
  rule:"It's the owner's job to arrange it? Say he has to have + thing + participle.",
  uses:[
   {n:"Whose job is it?",v:{two:[["📄 page five","**He** has to have it repaired.",1],["📄 page six","**I** have to change the bulb.",0]]},u:"Start with the person who has to arrange the work.",e:"The owner [has to have] the heating [repaired]."},
   {n:"A regular check",v:{s:[["has","v"],["the boiler","n"],["serviced","v"]],note:"every year"},u:"Use the present for a check that happens again and again.",e:"My aunt [has] her boiler [serviced] every year."},
   {alt:1,n:"Have or the passive?",v:{two:[["who arranges it","You can **have it fixed**.",1],["only the thing","It can **be fixed**.",0]]},u:"The passive doesn’t say who has to arrange the job.",e:"It [can’t be fixed] without an engineer."}],
  pt:"O proprietário tem que consertar = The owner has to have it repaired · Vou mandar um técnico = I'll have an engineer sent round",
  bad:["The owner has to make the heating repaired.","The owner "+Y("has to have")+" the heating "+Y("repaired")+"."],
  tip:'Portuguese says “mandar fazer”, but don\'t use make or send here. Say I\'ll '+Y("have")+' it '+Y("done")+', or I\'ll '+Y("get")+' it '+Y("done")+'.',
  qs:[["The roof is the owner's job. He has to have it ___.",["repaired","repair","repairing"]],["When did Mr Finch last ___ the boiler serviced?",["have","had","make"]],["Why is there a problem with the shower?",["Mr Finch repaired it himself.","The engineer broke it.","Nobody has ever repaired it."]]],
  ptx:{rule:"A obrigação de providenciar é do proprietário? Diga he has to have + coisa + particípio.",n:["De quem é a obrigação?","Uma revisão regular","Have ou voz passiva?"],u:["Comece pela pessoa que tem que providenciar o serviço.","Use o presente para uma revisão que se repete.","A passiva não diz quem tem que providenciar o serviço."],note:[null,"todo ano",null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = quem tem que providenciar o serviço"),
   tip:'Em português dizemos “mandar fazer”, mas não use make nem send aqui. Diga I\'ll '+Y("have")+' it '+Y("done")+' ou I\'ll '+Y("get")+' it '+Y("done")+'.'}};
 GSL[ID][B]={
  story:'You '+R("ask")+' for a date, and Mr Finch '+R("says")+' “soon”. You\'re cold, so you '+R("insist")+': “'+Y("I\'d be grateful if you could ring")+' him now.” The part '+R("is")+' in his own house! “'+Y("Could you tell me whether")+' the engineer '+Y("can come")+' today?”',
  leg:leg("Pink = the other verbs in the story","Yellow = polite, but firm"),
  rule:"To insist, keep the soft opening and add a reason or a date.",
  uses:[
   {n:"Ask for a date",v:{s:[["when","k"],["the part","n"],["will arrive","v"]],note:"✗ when will the part arrive"},u:"After when or whether, the subject comes before the verb.",e:"Could you let me know when the new part [will arrive]?"},
   {n:"Insist",v:{two:[["rude","Ring him now!",0],["firm","I’d be grateful if you **could ring** him now.",1]]},u:"Use I’d be grateful if or I’d appreciate it if, and say why.",e:"I’d appreciate it if you [could reply] by Friday."},
   {alt:1,n:"Able to or mind?",v:{two:[["be able","**to give** me a date",1],["mind","**giving** me a date",1]]},u:"Use to + verb after able, and -ing after mind.",e:"Would you be able [to give] me a date?"}],
  pt:"Você poderia me dizer quando ele vem? = Could you let me know when he's coming?",
  bad:["Could you let me know when will it arrive?","Could you let me know when it "+Y("will arrive")+"?"],
  tip:'Portuguese says “eu agradeceria se você ligasse”. In English, don\'t forget it: I\'d appreciate '+Y("it")+' if you could call.',
  qs:[["I'm sorry to ask again, but could you tell me when ___?",["he's coming","is he coming","he coming is"]],["I'd appreciate ___ if you could ring the engineer.",["it","you","so"]],["Where was the new part?",["At Mr Finch's house.","At the engineer's shop.","In your kitchen."]]],
  ptx:{rule:"Para insistir, mantenha a abertura suave e acrescente um motivo ou um prazo.",n:["Peça uma data","Insista","Able to ou mind?"],u:["Depois de when ou whether, o sujeito vem antes do verbo.","Use I’d be grateful if ou I’d appreciate it if e diga o motivo.","Use to + verbo depois de able e -ing depois de mind."],note:["✗ when will the part arrive",null,null],
   leg:leg("Rosa = os outros verbos da história","Amarelo = educado, mas firme"),
   tip:'Em português dizemos “eu agradeceria se você ligasse”. Em inglês, não esqueça o it: I\'d appreciate '+Y("it")+' if you could call.'}};
 if(typeof GXWHY!=="undefined")GXWHY[ID]=[
  {x:["The owner has to make it repaired"],pt:["O proprietário [tem que consertar].","Vou [mandar fazer] isso amanhã."],en:["The owner [has to have it repaired].","I'll [get that done] tomorrow."],tip:"Use have or get + thing + participle when somebody else does the work."},
  {x:["Could you let me know when will it arrive"],pt:["Você poderia me dizer [quando vai chegar]?","Eu [agradeceria se] você ligasse."],en:["Could you let me know [when it will arrive]?","I'd [appreciate it if] you could call."],tip:"Keep the subject before the verb, and use it after appreciate."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[ID]="Eu consigo dizer de quem é a obrigação de um conserto e insistir num prazo sem ser grosseiro(a).";
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[ID]=["darts","tennis"];
})();
