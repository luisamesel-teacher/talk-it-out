/* B2 · Getting your deposit back: slide decks, Portuguese × English of the guide, lesson games */
(function(){
 var ID="lv-deposit",E="Using evidence: The stain must have been there before",C="Complaining calmly: I should have been told",
  Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[ID]={};
 GSL[ID][E]={
  story:'Gareth '+R("finds")+' a coffee stain and '+R("wants")+' 200 pounds. “I only '+R("drink")+' tea, so I '+Y("can't have done")+' it.” Then you '+R("show")+' him two photos. In the first, his cup '+R("is")+' full. In the second, it'+R("'s")+' empty. “Oh dear. I '+Y("must have spilt")+' it!”',
  leg:leg("Pink = the evidence and the story","Yellow = what the evidence proves"),
  rule:"Give your evidence first. Then say what it proves with must have or can't have.",
  uses:[
   {n:"The evidence says yes",v:{s:[["It’s dry,","n"],["so it must have been there","k"]],ar:1},u:"You’re almost sure that it happened.",e:"Somebody [must have covered] it."},
   {n:"The evidence says no",v:{s:[["I only drink tea,","n"],["so I can’t have done it","k"]],ar:1},u:"What you know makes it impossible.",e:"I [can’t have done] it. I’ve never moved that rug."},
   {alt:1,n:"Who did it? Nobody knows",v:{two:[["you know who","Gareth **must have moved** it.",0],["you don’t","It **must have been moved**.",1]]},u:"Use been + participle when you don’t know the person.",e:"The rug [must have been moved]."}],
  form:["evidence + "+Y("must have")+" + participle","you're almost sure: yes","evidence + "+Y("can't have")+" + participle","you're almost sure: no"],
  ex:["The paint is fresh. It "+Y("must have been done")+" today.","The crack "+Y("might have been")+" there before."],
  pt:"Deve ter sido ele = It must have been him · Não posso ter sido eu = It can't have been me",
  bad:["It must been there before I moved in.","It "+Y("must have been")+" there before I moved in."],
  tip:'Must be is a guess about now: It must be old. For the past, use '+Y("must have been")+': It '+Y("must have been")+' there before.',
  qs:[["The lock isn't broken, so a thief ___ in this way.",["can't have come","must have come","can't have came"]],["This letter has been opened. Somebody ___ it.",["must have read","must have readed","can't have read"]],["What do the two photos show in the story?",["The coffee was Gareth's.","The stain was very old.","The rug was always there."]]],
  ptx:{rule:"Mostre primeiro a prova. Depois diga o que ela indica com must have ou can't have.",n:["A prova diz que sim","A prova diz que não","Quem foi? Ninguém sabe"],u:["Você tem quase certeza de que aconteceu.","O que você sabe torna isso impossível.","Use been + particípio quando você não sabe quem foi."],note:[null,null,null],
   leg:leg("Rosa = as provas e a história","Amarelo = o que as provas indicam"),
   tip:'Must be é um palpite sobre agora: It must be old. Para o passado, use '+Y("must have been")+': It '+Y("must have been")+' there before.'}};
 GSL[ID][C]={
  story:'135 pounds '+R("is")+' missing. You '+R("stay")+' calm: “I '+Y("should have received")+' nine hundred.” Nobody '+R("called")+' you before: “Somebody '+Y("could have phoned")+' me.” Ms Bevan '+R("agrees")+': “You '+Y("should have been told")+'.” Then she '+R("sees")+' your receipt for two keys: “We '+Y("shouldn't have charged")+' you!”',
  leg:leg("Pink = what really happened","Yellow = what was right, wrong or possible"),
  rule:"Talk about what should have happened. Don't attack the person.",
  uses:[
   {n:"Say what was right",v:{two:[["😠","You stole my money!",0],["🙂","I **should have received** 900.",1]]},u:"Start with the correct number or the correct action.",e:"I [should have received] nine hundred pounds."},
   {n:"They had to tell you",v:{two:[["I had to tell them","I **should have told** them.",0],["they had to tell me","I **should have been told**.",1]]},u:"Use been + participle when the other person had to act.",e:"I [should have been told] about the fee."},
   {n:"An easy thing nobody did",v:{s:[["Somebody","n"],["could have","k"],["phoned me","v"]],note:"It was possible, but it didn’t happen."},u:"The word “somebody” sounds softer than “you”.",e:"Somebody [could have phoned] me."}],
  form:["I "+Y("should have")+" + participle","I had to do it, or it had to happen","I "+Y("should have been")+" + participle","another person had to do it"],
  ex:["This "+Y("should have been")+" in the contract.","You "+Y("could")+" at least "+Y("have sent")+" an email."],
  pt:"Eu devia ter sido avisado(a) = I should have been told · Alguém podia ter me ligado = Somebody could have phoned me",
  bad:["I should have told about the fee. Nobody told me!","I "+Y("should have been told")+" about the fee."],
  tip:'In Portuguese, you need “sido”: eu devia ter sido avisado(a). In English, you need '+Y("been")+': I '+Y("should have been told")+'.',
  qs:[["The keys ___ to my new address, but they went to the old one.",["should have been sent","should have sent","should been sent"]],["The office ___ me a new bill. They had my email!",["could have sent","could have send","can have sent"]],["What changes Ms Bevan's mind about the key?",["A paper from Gareth.","A photo of the door.","A call from the bank."]]],
  ptx:{rule:"Fale do que devia ter acontecido. Não ataque a pessoa.",n:["Diga qual era o certo","Eles é que deviam avisar","Algo fácil que ninguém fez"],u:["Comece com o valor certo ou a atitude certa.","Use been + particípio quando a outra pessoa é que devia agir.","A palavra “somebody” soa mais suave do que “you”."],note:[null,null,"Era possível, mas não aconteceu."],
   leg:leg("Rosa = o que aconteceu de verdade","Amarelo = o que era certo, errado ou possível"),
   tip:'Em português, você precisa de “sido”: eu devia ter sido avisado(a). Em inglês, você precisa de '+Y("been")+': I '+Y("should have been told")+'.'}};
 if(typeof GXWHY!=="undefined")GXWHY[ID]=[
  {x:["It must been there before","I can't have did it"],pt:["[Deve ter sido] o agente.","[Não posso ter sido] eu."],en:["It [must have been] the agent.","It [can't have been] me."],tip:"Use must or can't, and then have + participle."},
  {x:["I should have told about the fee","They could asked me"],pt:["Eu [devia ter sido avisado(a)].","Alguém [podia ter me ligado]."],en:["I [should have been told].","Somebody [could have phoned] me."],tip:"If another person had to act, use been + participle."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[ID]="Eu consigo usar provas para mostrar quem causou um estrago e reclamar com calma de uma cobrança errada.";
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[ID]=["duel","race"];
})();
