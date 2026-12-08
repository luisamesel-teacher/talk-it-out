/* B2 · Introducing yourself properly: slide decks, Portuguese × English of the guide, games */
(function(){
 var ID="lv-intro",F="A formal letter: in response to, proof of, a reason for",S2="Telling your story: I found a job here, which was lucky",
  Y=function(s){return '<b class="gsy">'+s+'</b>'},R=function(s){return '<b class="gsr">'+s+'</b>'},
  leg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[ID]={};
 GSL[ID][F]={
  story:'Your first letter '+R("says")+' “Please '+R("pick")+' me!” Moira '+R("makes")+' it formal. You '+R("are writing")+' '+Y("in response to")+' an ad. You '+R("have")+' '+Y("proof of")+' your income and a good '+Y("reason for")+' moving. And Bernard? You\'d like to '+Y("discuss")+' him in person.',
  leg:leg("Pink = the other verbs in the story","Yellow = noun + preposition, and discuss with no preposition"),
  rule:"For a formal tone, use a noun with its preposition: in response to, proof of, a reason for.",
  uses:[
   {n:"From chat to letter",v:{two:[["to a friend","I saw your ad.",0],["to a landlady","**in response to** your ad",1]]},u:"A noun and its preposition sound more professional.",e:"I [am writing] **in response to** your advertisement."},
   {n:"Show the facts",v:{s:[["proof","n"],["of","k"],["a reason","n"],["for","k"]],note:"a complaint about, experience of"},u:"Learn the noun and the preposition together.",e:"I [can send] **proof of** my income."},
   {n:"No preposition",v:{s:[["discuss","v"],["contact","v"],["mention","v"]],note:"✗ discuss about, ✗ contact with"},u:"These formal verbs go straight to the object.",e:"I [would like] to [discuss] this in person."}],
  form:["my "+Y("reason for")+" moving","noun + preposition + noun or -ing","to "+Y("discuss")+" the rent","verb + object"],
  ex:["There was no "+Y("damage to")+" the walls.","Please "+Y("contact")+" my present landlord."],
  pt:"em resposta ao seu anúncio = in response to your advertisement · o meu motivo para me mudar = my reason for moving",
  bad:["I am writing in response of your advertisement.","I am writing "+Y("in response to")+" your advertisement."],
  tip:'In Portuguese, you can say “motivo de” or “motivo para”. Before a noun or -ing, English has only one: a '+Y("reason for")+' moving.',
  qs:[["I have a strong preference ___ flats with big windows.",["for","of","to"]],["You're welcome to ___ my manager at any time.",["contact","contact with","contact to"]],["Why does Moira change your letter in the story?",["It sounds too informal.","It has too many facts.","It doesn't mention Bernard."]]],
  ptx:{rule:"Para um tom formal, use um substantivo com a sua preposição: in response to, proof of, a reason for.",n:["Da conversa para a carta","Mostre os fatos","Sem preposição"],u:["Um substantivo com a sua preposição soa mais profissional.","Aprenda o substantivo junto com a preposição.","Estes verbos formais vão direto ao objeto."],note:[null,"a complaint about, experience of","✗ discuss about, ✗ contact with"],
   leg:leg("Rosa = os outros verbos da história","Amarelo = substantivo + preposição, e discuss sem preposição"),
   tip:'Em português, dizemos “motivo de” ou “motivo para”. Antes de substantivo ou -ing, o inglês só tem uma forma: a '+Y("reason for")+' moving.'}};
 GSL[ID][S2]={
  story:'You '+R("came")+' to Edinburgh for a short course, but you '+R("found")+' a job'+Y(", which")+' '+R("changed")+' your plans. You '+R("live")+' with Bernard'+Y(", whose")+' idea of a busy day '+R("is")+' crossing the kitchen. He '+R("loves")+' being outdoors'+Y(", which is why")+' you '+R("want")+' to join the garden club.',
  leg:leg("Pink = the verbs in the story","Yellow = the comments and the details"),
  rule:"Give a fact, and then comment on it: a comma and which. Add details with whose.",
  uses:[
   {n:"Comment on a fact",v:{s:[["I found a job here","n"],[", which","k"],["was lucky","v"]],ar:1,note:"✗ , what was lucky"},u:"Say what you think about everything before the comma.",e:"I[’m] from Belém**, which** [explains] the two coats."},
   {n:"Give the result",v:{s:[["He loves grass","n"],[", which is why","k"],["we’re here","v"]],ar:1},u:"It means “and that’s the reason why”.",e:"I [work] from home**, which is why** I [joined] the club."},
   {n:"Add a detail",v:{s:[["Mr Baird","n"],[", whose","k"],["strawberries","n"]],note:"his strawberries → whose strawberries"},u:"Use whose to make the person interesting.",e:"I [live] with Rita**, whose** cooking [is] famous."}],
  form:["fact + "+Y(", which")+" + verb","your comment","person + "+Y(", whose")+" + noun","a detail about the person"],
  ex:["I can't drive"+Y(", which is why")+" I cycle everywhere.","My boss"+Y(", whose")+" office is tiny"+Y(",")+" has a huge dog."],
  pt:", o que foi uma sorte = , which was lucky · , e é por isso que = , which is why · , cujos morangos = , whose strawberries",
  bad:["I found a job here, what was lucky.","I found a job here"+Y(", which")+" was lucky."],
  tip:'“Cujo” is formal in Portuguese, so people avoid it. '+Y("Whose")+' is normal in conversation: my neighbour'+Y(", whose")+' dog you know.',
  qs:[["I talk to everyone on the bus, ___ my kids hate.",["which","what","who"]],["This is Nuno, ___ bread we all love.",["whose","who's","which"]],["Why are you in Edinburgh in the story?",["You chose the wrong place online.","You couldn't find a flat in Canada.","You wanted to work in a garden."]]],
  ptx:{rule:"Dê um fato e depois comente: vírgula e which. Acrescente detalhes com whose.",n:["Comente um fato","Diga o resultado","Acrescente um detalhe"],u:["Diga o que você acha de tudo o que veio antes da vírgula.","Significa “e é por isso que”.","Use whose para deixar a pessoa interessante."],note:["✗ , what was lucky",null,"his strawberries → whose strawberries"],
   leg:leg("Rosa = os verbos da história","Amarelo = os comentários e os detalhes"),
   tip:'“Cujo” é formal em português, então as pessoas evitam. '+Y("Whose")+' é normal na conversa: my neighbour'+Y(", whose")+' dog you know.'}};
 if(typeof GXWHY!=="undefined")GXWHY[ID]=[
  {x:["I am writing in response of your ad","We discussed about the rent"],pt:["Escrevo [em resposta ao] seu anúncio.","[Discutimos sobre] o aluguel."],en:["I am writing [in response to] your ad.","We [discussed] the rent."],tip:"Learn the noun with its preposition. The verb discuss has none."},
  {x:["I found a job here, what was lucky","My friend that his dad is a diver"],pt:["Achei um emprego aqui, [o que] foi uma sorte.","Tenho um amigo [que o pai dele] é mergulhador."],en:["I found a job here, [which] was lucky.","I have a friend [whose] dad is a diver."],tip:"Comment with a comma and which. Use whose for possession."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[ID]="Eu consigo escrever uma carta formal de apresentação a um proprietário e contar a minha história a um grupo de novos vizinhos.";
 /* Bridge cars with the verbs of this module, and the Bridge Words card in the Arcade */
 if(typeof BRMOD!=="undefined")BRMOD[ID]=[
  [4,"I'd like to {apply} {for} the flat in Juniper Street.",["to","at"],["respond","insist"]],
  [4,"She never {responded} {to} my first letter.",["at","of"],["applied","insisted"]],
  [4,"The building {consists} {of} six flats and a garden.",["in","on"],["relies","results"]],
  [4,"You can {rely} {on} the night bus here.",["of","in"],["consist","belong"]],
  [4,"This garden {belongs} {to} the whole street.",["of","for"],["relies","consists"]],
  [4,"Please {refer} {to} page two of the contract.",["at","on"],["rely","deal"]],
  [4,"Who {deals} {with} lost keys in this building?",["of","to"],["refers","insists"]],
  [4,"The owner {insisted} {on} meeting my tortoise.",["in","to"],["applied","belonged"]],
  [4,"Her choice was {based} {on} our letters.",["in","at"],["belonged","consisted"]],
  [4,"I'm {waiting} {for} the owner's decision.",["by","at"],["relying","insisting"]],
  [4,"We {apologised} {for} the noise of the piano.",["of","at"],["insisted","relied"]],
  [4,"Everybody {participated} {in} the street party.",["of","at"],["applied","belonged"]]];
 if(typeof SOLO!=="undefined")SOLO.forEach(function(g){if(g.n==="Bridge Words"&&g.sets)g.sets[ID]=""});
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[ID]=["bridgecar","hoops"];
})();
