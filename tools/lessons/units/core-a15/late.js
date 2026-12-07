/* A1 Right now, Lesson 4: object pronouns. The deck tells this lesson's conversation */
(function(){var T="Object pronouns: me, him, her, them",D=GSL["a1-5"][T],Y=function(s){return '<b class="gsy">'+s+'</b>'},row=function(a,b,c){return '<span style="color:var(--muted)">'+a+'</span>'+Y(b)+'<span>'+c+'</span>'};
 D.story='Maya <b class="gsr">calls</b> Ana about a party for Sam. “His friends? I can <b class="gsr">invite</b> '+Y("them")+' tonight,” Ana <b class="gsr">says</b>. “The cake is under my bed. Don\'t tell '+Y("him")+'!” Oh no, is Sam listening to '+Y("us")+'?';
 D.vis='<div role="img" aria-label="Object pronouns: I me, he him, she her, we us, they them" class="gsvis gspos">'+row("I","me","He can hear "+Y("me")+"!")+row("he","him","Don't tell "+Y("him")+"!")+row("she","her","Can you call "+Y("her")+"?")+row("we","us","Come with "+Y("us")+"!")+row("they","them","I can invite "+Y("them")+".")+'</div>';
 D.uses[0].u="Put me, him or them after the verb, never before it.";D.uses[0].e="I can [invite] **them** tonight.";
 D.uses[1].u="Use the same words after with, for and to.";D.uses[1].e="They [are listening] to **us**.";
 D.pt="Me ajuda = Help me · Ligo para ela = I call her · Vem com a gente = Come with us";
 D.bad=["Don't tell for him!","Don't tell "+Y("him")+"!"];
 D.tip='In Portuguese we say “conto <b>para</b> ele”. In English, tell and call don\'t need to or for: I can tell '+Y("him")+'. I can call '+Y("her")+'.';
 D.qs=[["My cousins live near here. I often visit ___.",["them","they","their"]],["Which sentence is right?",["Please tell her my address.","Please tell for her my address.","Please her tell my address."]],["Where is the cake in the story?",["Under Ana's bed.","In Sam's room.","At Maya's house."]]];
 var P=["Coloque me, him ou them depois do verbo, nunca antes.","Use as mesmas palavras depois de with, for e to."],tp='Em português dizemos “conto <b>para</b> ele”. Em inglês, tell e call não precisam de to nem for: I can tell '+Y("him")+'. I can call '+Y("her")+'.';
 [D.ptx,typeof GSPTX!=="undefined"&&GSPTX["a1-5"]&&GSPTX["a1-5"][T]].forEach(function(X){if(!X)return;X.u=[P[0],P[1],X.u[2]];X.tip=tp});
 GOALV_GS.travel["a1-5"][T]={story:'Emma <b class="gsr">is preparing</b> a goodbye party: “Can you <b class="gsr">help</b> '+Y("me")+'?” Ana <b class="gsr">asks</b>: “Is it for Nina? I share a room with '+Y("her")+'.” Then she <b class="gsr">sees</b> the card. “Surprise! The party is for '+Y("you")+', from all of '+Y("us")+'!”',
  rep:[["He can hear "+Y("me")+"!","Can you help "+Y("me")+"?"],["Don't tell "+Y("him")+"!","I know "+Y("him")+" well."],["Can you call "+Y("her")+"?","I live with "+Y("her")+"."],["I can invite "+Y("them")+".","I can call "+Y("them")+"."]],
  qs:[["My cousins live near here. I often visit ___.",["them","they","their"]],["Which sentence is right?",["Please tell her my address.","Please tell for her my address.","Please her tell my address."]],["Who is the party for in the story?",["Ana.","Nina.","Emma."]]]};
})();
PTX_LS["a1-5"].l4={sit:{t:"Uma festa surpresa para o Sam"},warmLabel:"Você lembra?",nuLabel:"Gramática nova",prodStep:"Sua vez: organize uma festa surpresa",nuT:"Pronomes depois do verbo: me, him, her, them",
 nuX:[{t:"Expressões úteis: organizar uma festa",use:"Use estas frases prontas quando organizar alguma coisa com um amigo.",form:["Pedir ajuda","Convidar","Guardar segredo"]}],
 warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
 convQs:[
  ["O que você e a Maya estão fazendo?",["Estão organizando uma festa secreta.","Estão pedindo comida por telefone.","Estão convidando o Sam para uma festa."],null],
  ["Os amigos do Sam já sabem da festa.",["Falso","Verdadeiro","O texto não diz"],null],
  ["O que a Maya quer da irmã do Sam?",["Comida para a festa.","Um presente para o irmão dela.","Um lugar para o bolo."],null],
  ["Por que você diz “Two large pizzas, please!”?",["O Sam consegue te ouvir agora.","A Maya está num restaurante.","A lasanha não está pronta."],null]],
 prac:[[null,null,null],[null,null,null],[null,null,null],["Qual frase está certa?",null,null],[null,null,null],[null,null,null],[null,null,null]]};
GOALV_PT.travel["a1-5"].l4={sit:{t:"Uma festa de despedida no hostel"},who:"recepcionista",lab:{prodStep:"Sua vez: organize uma festa de despedida"},
 nuX:[{t:"Expressões úteis: organizar uma festa",use:"Use estas frases prontas quando organizar alguma coisa com outros viajantes.",form:["Pedir ajuda","Convidar","Se despedir"]}],
 warm:[[null,null,null],[null,null,null],[null,null,null],[null,null,null]],
 convQs:[
  ["Qual é a surpresa desta conversa?",["Você é a pessoa homenageada.","A Nina vai embora amanhã.","O Jake e a Lia são os cozinheiros."],null],
  ["Por que a Emma diz “I can't tell you”?",["Ela não quer dizer o nome.","Ela não sabe o nome do hóspede.","Ela não entende a sua pergunta."],null],
  ["O que você precisa dizer ao Jake e à Lia?",["“Por favor, comprem pão!”","“Por favor, voltem agora!”","“Por favor, não comprem pão!”"],null],
  ["“From all of us.” Aqui, us quer dizer…",["as pessoas do hostel","a família da Ana no Brasil","o Jake e a Lia, sem a Emma"],null]],
 prac:[[null,null,null],[null,null,null],[null,null,null],["Qual frase está certa?",null,null],[null,null,null],[null,null,null],[null,null,null]]};
LESSON_GAME["a1-5"][3]="zap";
