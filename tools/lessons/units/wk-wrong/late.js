/* B1 · What went wrong?: slide decks, lesson games, Past tenses study card */
(function(){
 var id="wk-wrong",A="Mistakes without blame: The wrong box was sent",B="The facts in order: I'd already sent it",
  lg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[id]={};
 GSL[id][A]={
  story:'A school <b class="gsr">ordered</b> sixty chairs, but sixty beach umbrellas <b class="gsy">were delivered</b>. You <b class="gsr">call</b> Victor, and you <b class="gsr">don\'t blame</b> him. You <b class="gsr">ask</b>: “When <b class="gsy">was</b> the order <b class="gsy">packed</b>?” Now a van <b class="gsy">is being prepared</b>.',
  leg:lg("Pink = the other verbs in the story","Yellow = be + past participle, with no name"),
  rule:"To talk about a mistake and not a person, use be + past participle.",
  uses:[{n:"Say what went wrong",v:{two:[["😠","**You sent** the wrong box.",0],["🙂","The wrong box **was sent**.",1]]},u:"Start with the thing, not with the person.",e:"Sixty umbrellas [were delivered] to a school."},
    {n:"Ask for the facts",v:{s:[["When","k"],["was","v"],["the order","n"],["packed?","v"]]},u:"Put was or were before the thing.",e:"When [was] the order [packed]?"},
    {n:"Show the solution",v:{s:[["A van","k"],["is being prepared","v"],["now","n"]]},u:"Use am, is or are, and being, for now.",e:"The chairs [are being collected]."}],
  pt:"Enviaram a caixa errada = The wrong box was sent · Está sendo preparada = It is being prepared",
  bad:["The wrong box was send.",'The wrong box was <b class="gsy">sent</b>.'],
  tip:'In Portuguese we can say “enviaram a caixa errada”. In English, use the passive and the participle: The wrong box <b class="gsy">was sent</b>.',
  qs:[["I'm sorry. The wrong chairs ___ to your office.",["were sent","sent","were send"]],
      ["You want the facts, and you don't want to blame Victor. What do you ask?",["How was the mistake made?","Why did you do this to us?","How did you make this mistake?"]],
      ["Why were the labels written by hand?",["The printer stopped.","The boxes were too small.","The school asked for it."]]],
  ptx:{rule:"Para falar do erro e não da pessoa, use be + particípio.",n:["Diga o que deu errado","Pergunte os fatos","Mostre a solução"],u:["Comece pela coisa, não pela pessoa.","Coloque was ou were antes da coisa.","Use am, is ou are, e being, para agora."],note:[null,null,null],
    leg:lg("Rosa = os outros verbos da história","Amarelo = be + particípio, sem nome de ninguém"),
    tip:'Em português podemos dizer “enviaram a caixa errada”. Em inglês, use a passiva e o particípio: The wrong box <b class="gsy">was sent</b>.'}};
 GSL[id][B]={
  story:'Grace\'s message with the new date <b class="gsr">arrived</b> at ten past five. But the email <b class="gsy">had gone</b> to everyone at five. It <b class="gsr">was</b> too late, because you<b class="gsy">\'d already sent</b> the email!',
  tl:{aria:"Timeline: first you sent the email at five, then Grace's message arrived at ten past five",
   real:[{x:150,t:"5:00",lab:"sent",rest:" the email",sub:"① earlier"},{x:420,t:"5:10",lab:"arrived",rest:"",sub:"② later"}],ghost:[],
   boxes:[{x1:8,x2:300,to:150,l:["You<tspan class=\"gsy\">'d already sent</tspan>","the email."]},{x1:316,x2:632,to:420,l:["Grace's message","<tspan class=\"gsr\">arrived</tspan>."]}],arrow:[166,402],now:575},
  leg:lg("Pink = the later past: past simple","Yellow = the earlier past: had + participle"),
  vrows:[{t:"5:00",k:"real",tx:'① You <b class="gsr">sent</b> the email.',im:'You<b class="gsy">\'d already sent</b> the email.'},{t:"5:10",k:"real",tx:'② Grace\'s message <b class="gsr">arrived</b>.'}],
  vnow:'You <b class="gsr">explain</b> the facts to Grace.',
  rule:"To explain a problem, use had + past participle for the fact that came first.",
  uses:[{n:"It was too late",v:{t:{d:[[55,"① sent it","o",72],[150,"② you wrote","o",72]],a:[[55,146]]}},u:"Put already between had and the participle.",e:"When you wrote, I[’d already sent] it."},
    {n:"It wasn’t done",v:{s:[["They","n"],["hadn’t","k"],["opened it","v"]]},u:"Use hadn’t and the participle.",e:"Most people [hadn’t opened] the first email."},
    {alt:1,n:"The facts in order",v:{t:{d:[[60,"read","o"],[130,"went","o"],[200,"wrote","o"]]}},u:"One, two, three? The past simple is enough.",e:"I [read] your message and [went] to your office."}],
  pt:"Eu já tinha enviado = I'd already sent it · Eles não tinham aberto = They hadn't opened it",
  bad:["When you wrote, I have already sent it.",'When you wrote, I <b class="gsy">had</b> already <b class="gsy">sent</b> it.'],
  tip:'“Já tinha enviado” is <b class="gsy">had already sent</b>. Both languages use a verb for the earlier past, so don\'t use have here.',
  qs:[["When I got to your desk, you ___ home.",["had gone","had went","have gone"]],
      ["Which sentence is right?",["I hadn't seen the new date.","I hadn't saw the new date.","I didn't had seen the new date."]],
      ["What happened first?",["You sent the email.","Grace wrote to you.","You went to her office."]]],
  ptx:{rule:"Para explicar um problema, use had + particípio para o fato que veio primeiro.",n:["Já era tarde","Não estava feito","Os fatos em ordem"],u:["Coloque already entre had e o particípio.","Use hadn’t e o particípio.","Um, dois, três? O past simple basta."],note:[null,null,null],
    leg:lg("Rosa = o passado mais recente: past simple","Amarelo = o passado anterior: had + particípio"),
    tip:'“Já tinha enviado” é <b class="gsy">had already sent</b>. As duas línguas têm uma forma para o passado anterior, então não use have aqui.'}};
 if(typeof GXWHY!=="undefined")GXWHY[id]=[
  {x:["Sent the wrong box","The wrong box was send"],pt:["[Enviaram] a caixa errada.","O pedido [foi embalado] ontem."],en:["The wrong box [was sent].","The order [was packed] yesterday."],tip:"Use was or were and the participle."},
  {x:["I have already sent it when you wrote"],pt:["Eu [já tinha enviado].","Eles [não tinham lido]."],en:["I[’d already sent] it.","They [hadn't read] it."],tip:"Tinha is had: had already sent."}];
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo explicar um erro no trabalho sem culpar ninguém e contar os fatos em ordem a um gerente.";
 /* Past tenses study card: also here, open at the past perfect */
 if(typeof SOLO!=="undefined")SOLO.forEach(function(x){if(x.p!=="materiais/past-tenses/")return;var f=x.mods,g=x.hash;x.mods=function(m){return m.id===id||f.call(x,m)};x.hash=function(m){return m&&m.id===id?"#pastperfect":g?g.call(x,m):""};x.dm=x.dm||{};x.dm[id]="See the past perfect next to the other past tenses, with timelines."});
 /* the card was locked until C1 because only c1-1 used it */
 if(typeof soloC1=="function"){var s0=soloC1;soloC1=function(x){return x&&x.p==="materiais/past-tenses/"?false:s0(x)}}
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["penalty","race"];
})();
