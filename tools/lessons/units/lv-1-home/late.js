GSL["lv-home"]={};
GSL["lv-home"]["This, that, these, those"]={
  story:'Mrs Patel <b class="gsr">gives</b> you the keys. “<b class="gsy">These are</b> your keys.” You <b class="gsr">look</b> at the wall. “What\'s <b class="gsy">that</b> white box?” “<b class="gsy">That\'s</b> the boiler.” But a cat <b class="gsr">is</b> on your bed! “Sorry, Pickle. <b class="gsy">This is</b> my bed now!”',
  leg:LEG("Pink = the other verbs in the story","Yellow = this, that, these"),
  rule:"Use this and these for things near you. Use that and those for things far from you.",
  uses:[{n:"One thing",v:{two:[["near","🔑 **this** key",1],["far","🚪 **that** door",1]]},u:"Use this or that with is.",e:"[This is] the kitchen. [That’s] the boiler."},
    {n:"Two or more",v:{two:[["near","🔑🔑 **these** keys",1],["far","🚪🚪 **those** doors",1]]},u:"Use these or those with are.",e:"[These are] your keys. [Those are] your plates."},
    {n:"Before a noun",v:{s:[["These","v"],["cups","k"],["are","v"],["new","n"]],note:"✗ This cups"},u:"Two or more cups, so use these.",e:"[These cups are] for you."}],
  pt:"Esta chave = this key · Estas chaves = these keys · Aquela porta = that door · Aquelas portas = those doors",
  bad:["This are your keys.",'<b class="gsy">These are</b> your keys.'],
  tip:'For two or more things, use <b class="gsy">these</b> with are. Listen to the sounds. <b class="gsy">This</b> is short. <b class="gsy">These</b> is long, like “cheese”.',
  qs:[["___ shoes are new.",["These","This","That"]],
      ["___ tree over there is very old.",["That","Those","These"]],
      ["Where is the cat in the story?",["On your bed.","At the front door.","In a white box."]]],
  ptx:{rule:"Use this e these para o que está perto de você. Use that e those para o que está longe.",n:["Uma coisa","Duas ou mais","Antes do nome da coisa"],u:["Use this ou that com is.","Use these ou those com are.","São duas xícaras ou mais, então use these."],note:[null,null,null],two:[["perto","longe"],["perto","longe"],null],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = this, that, these</span></div>',
    tip:'Para duas coisas ou mais, use <b class="gsy">these</b> com are. Preste atenção no som. <b class="gsy">This</b> é curto. <b class="gsy">These</b> é longo, como em “cheese”.'}};
GSL["lv-home"]["Where's the kettle? in, on, under"]={
  story:'You <b class="gsr">call</b> Mrs Patel. “<b class="gsy">Where are</b> the towels?” “<b class="gsy">They\'re on</b> your bed.” But the bed <b class="gsr">is</b> empty! “<b class="gsy">Where\'s</b> Pickle?” “<b class="gsy">He\'s under</b> the bed, and <b class="gsy">he\'s on</b> the towels!”',
  leg:LEG("Pink = the other verbs in the story","Yellow = where something is"),
  vis:'<div role="img" aria-label="A ball in a box, a ball on a box and a ball under a box" style="display:flex;justify-content:center;gap:24px;font-weight:800">'+[["in"],["on"],["under"]].map(function(x){return '<span style="display:grid;justify-items:center;gap:2px"><svg viewBox="0 0 70 60" width="76" height="65" aria-hidden="true">'+(x[0]==="under"?'<path d="M10 18H60M16 18V56M54 18V56" fill="none" stroke="var(--gsi,#93abff)" stroke-width="4" stroke-linecap="round"/><circle cx="35" cy="47" r="9" fill="var(--gsy)"/>':x[0]==="on"?'<path d="M10 28H60M16 28V56M54 28V56" fill="none" stroke="var(--gsi,#93abff)" stroke-width="4" stroke-linecap="round"/><circle cx="35" cy="17" r="9" fill="var(--gsy)"/>':'<circle cx="35" cy="40" r="9" fill="var(--gsy)"/><path d="M14 18V54H56V18" fill="none" stroke="var(--gsi,#93abff)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')+'</svg><b class="gsy">'+x[0]+'</b></span>'}).join('')+'</div>',
  rule:"Ask Where's the…? for one thing and Where are the…? for two or more. Answer with It's or They're.",
  uses:[{n:"Ask",v:{s:[["Where","k"],["are","v"],["the towels?","n"]],note:"✗ Where the towels are?"},u:"Put is or are after where.",e:"[Where’s] the kettle?"},
    {n:"Answer",v:{s:[["They’re","v"],["on","k"],["the bed.","n"]],note:"✗ Are on the bed."},u:"Start with It’s or They’re.",e:"[It’s] in the cupboard."},
    {n:"in, on or under?",v:{s:[["in","k"],["on","k"],["under","k"]],note:"inside, on top, below"},u:"A cupboard has an inside. A table has a top.",e:"The tea is [in] the box [on] the table."}],
  pt:"Onde está a chaleira? = Where's the kettle? · Está no armário = It's in the cupboard · Está na mesa = It's on the table",
  bad:["The box is in the table.",'The box is <b class="gsy">on</b> the table.'],
  tip:'In Portuguese, you say “no armário” and “na mesa”. In English, use <b class="gsy">in</b> the cupboard (inside), but <b class="gsy">on</b> the table (on top).',
  qs:[["Where ___ my glasses?",["are","is","be"]],
      ["“Where's the butter?” — “___ on the table.”",["It's","Is","They're"]],
      ["Where are the towels in the story?",["Under the bed.","On the bed.","In the cupboard."]]],
  ptx:{rule:"Pergunte Where's the…? para uma coisa e Where are the…? para duas ou mais. Responda com It's ou They're.",n:["Perguntar","Responder","in, on ou under?"],u:["Coloque is ou are logo depois de where.","Comece com It’s ou They’re.","O armário tem a parte de dentro. A mesa tem a parte de cima."],note:[null,null,"dentro, em cima, embaixo"],
    leg:'<div class="gsleg"><span><i class="gsdot"></i>Rosa = os outros verbos da história</span><span><i class="gsdot" style="background:var(--gsy)"></i>Amarelo = onde algo está</span></div>',
    tip:'Em português dizemos “no armário” e “na mesa”. Em inglês, use <b class="gsy">in</b> the cupboard (dentro), mas <b class="gsy">on</b> the table (em cima).'}};
if(typeof PTX_LS!=="undefined"){PTX_LS["lv-home"]={
 l1:{sit:{t:"As chaves do seu apartamento novo"},convQs:[["Sobre o que é a conversa?",["Os cômodos e as coisas do seu apartamento.","O preço e as regras do seu apartamento.","As pessoas e os bichos do seu prédio."],null],["A chave grande é para as suas cartas.",["Falso","Verdadeiro","O texto não diz"],null],["Por que a caixa branca é importante?",["Sem ela, a água fica fria.","As xícaras e os pratos estão nela.","É a caixa de correio do apartamento."],null],["“He's from next door.” O que é verdade sobre o Pickle?",["A casa dele é perto do seu apartamento.","A casa dele é no seu apartamento.","A cama dele é na porta da frente."],null]]},
 l2:{sit:{t:"A sua primeira noite no apartamento"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: escreva para uma visita",warm:[[null,null,null],[null,null,null],["Qual frase está certa?",null,null]],convQs:[["Sobre o que é a ligação?",["O lugar das coisas no apartamento.","O preço das coisas para o apartamento.","Um problema com a água quente."],null],["Nesta conversa, a kettle serve para…",["água quente","xícaras limpas","caixas pequenas"],null],["Qual é o problema com as toalhas?",["Agora elas são a cama do Pickle.","Elas estão embaixo da caixa azul.","Elas estão molhadas do banho."],null],["O Pickle está no seu quarto porque a janela está aberta.",["Verdadeiro","Falso","O texto não diz"],null]],prac:[[null,null,null],["Qual pergunta está certa?",null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null]],cans:{0:"Eu sei perguntar onde as coisas estão: Where's the kettle? Where are the towels?",1:"Eu sei responder com It's e They're: They're on your bed.",2:"Eu sei usar in, on e under: He's under the bed."}}};
 if(typeof PTXD!=="undefined")PTXD=null;if(typeof PTXD2!=="undefined")PTXD2=null}
if(typeof CANPT!=="undefined")CANPT["I can talk about the things in a flat, here and over there."]="Eu sei falar das coisas de um apartamento, as que estão perto e as que estão longe.";
if(typeof PTX_WHO!=="undefined"&&!PTX_WHO.Landlady)PTX_WHO.Landlady="dona do apartamento";
if(typeof LESSON_GAME!=="undefined")LESSON_GAME["lv-home"]=["hoops","tennis"];
