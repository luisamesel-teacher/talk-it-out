/* C1 · Advanced Lab 1 · Speak for yourself: slide decks, lesson games, Key Word Squeeze without exam words */
(function(){
 var id="lab-self",A="Telling a good story: She'd always…, until one night…",B="Setting a limit kindly: I'd rather you didn't…",
  lg=function(a,b){return '<div class="gsleg"><span><i class="gsdot"></i>'+a+'</span><span><i class="gsdot" style="background:var(--gsy)"></i>'+b+'</span></div>'};
 GSL[id]={};
 GSL[id][A]={
  story:'Your grandmother <b class="gsy">used to</b> rule the street. Every morning, she<b class="gsy">\'d</b> shout at a scruffy cat, and you <b class="gsy">were used to</b> the noise. Then, one night, you <b class="gsr">came</b> down and <b class="gsr">saw</b> her feeding it the fish left over from dinner.',
  tl:{aria:"Timeline: your grandmother shouted at the cat every morning, then one night you came down and saw her feeding it",
   real:[{x:145,t:"daily",lab:"shouted",rest:"",sub:"again and again"},{x:420,t:"one night",lab:"came",rest:" down",sub:"just once"}],spans:[{x1:50,x2:240}],ghost:[],
   boxes:[{x1:8,x2:300,to:145,l:["She<tspan class=\"gsy\">'d shout</tspan> at the cat","every morning."]},{x1:330,x2:632,to:420,l:["One night, I <tspan class=\"gsr\">came</tspan>","down and <tspan class=\"gsr\">saw</tspan> them."]}],arrow:null,now:575},
  leg:lg("Pink = the moment that changes the story","Yellow = the habit: used to, would, be used to"),
  vrows:[{t:"daily",k:"real",tx:'She <b class="gsy">used to</b> rule the street.',im:'She<b class="gsy">\'d shout</b> at the cat.'},{t:"one night",k:"real",tx:'You <b class="gsr">came</b> down and <b class="gsr">saw</b> them.'}],
  vnow:'You <b class="gsr">tell</b> the story at dinner.',
  rule:"Build the habit with used to and would, then break it with one moment in the past simple.",
  uses:[{n:"Build the habit",v:{t:{now:250,sp:[[24,180,"used to, then would","y"]],tx:[[102,76,"again and again","cu-tm"]]}},u:"Open with used to, then go on with would.",e:"She [used to] rule our street. The postman [would] cross the road."},
    {n:"Make it feel normal",v:{two:[["We used to shout.","we did it",0],["We were used to the shouting.","it felt normal",1]]},u:"Use be used to with a noun or -ing.",e:"We [were] so [used to] the shouting that nobody noticed it."},
    {alt:1,n:"Break the habit",v:{t:{now:250,sp:[[24,140,"'d shout","y"]],d:[[190,"came down","o"]]}},u:"One night, one day, suddenly? Use the past simple.",e:"Then, one night, I [came] down for a glass of water."}],
  bad:["One night, I would come down and see her.",'One night, I <b class="gsy">came</b> down and <b class="gsy">saw</b> her.'],
  tip:'In Portuguese, the verb changes from gritava to gritou when the story turns. In English, it changes from she<b class="gsy">\'d shout</b> to she <b class="gsy">shouted</b>.',
  qs:[["My uncle ___ greet every guest with a song.",["would","was used to","got used to"]],
      ["Then, one evening, nobody ___ at his joke.",["laughed","would laugh","used to laugh"]],
      ["Why is “one night” so important in your story?",["It breaks the habit you've described.","It shows how often she fed the cat.","It explains why she hated the cat."]]]};
 GSL[id][B]={
  story:'Priya <b class="gsr">told</b> the whole group about your interview. You <b class="gsr">don\'t attack</b> her. You <b class="gsr">say</b>: “<b class="gsy">I wish you hadn\'t told</b> everyone. <b class="gsy">I\'d rather people didn\'t know</b> yet.” She <b class="gsr">understands</b>, and you <b class="gsr">stay</b> friends.',
  leg:lg("Pink = what happens in the story","Yellow = kind limits: I'd rather, I wish"),
  rule:"Say what you'd rather, not what they did wrong, and put the other person's verb in the past.",
  uses:[{n:"Set the limit",v:{two:[["Don't post my photos!","an order",0],["I'd rather you didn't post them.","a limit",1]]},u:"The form is past. The meaning is now or next time.",e:"I'd rather people [didn't know] yet."},
    {n:"It’s already done",v:{s:[["I wish","n"],["you hadn’t","k"],["told them","v"]]},u:"Use I wish, hadn’t and the participle.",e:"I wish you [hadn’t told] everyone."},
    {n:"It’s a habit",v:{s:[["I wish","n"],["you’d","k"],["stop","v"],["calling so early","n"]]},u:"Use I wish, would and the verb.",e:"I wish you[’d stop] calling me at seven."}],
  bad:["I'd rather you don't tell anyone.",'I\'d rather you <b class="gsy">didn\'t tell</b> anyone.'],
  tip:'Portuguese also goes back to a past form: “Preferia que você não <b>contasse</b>” is I\'d rather you <b class="gsy">didn\'t tell</b> anyone. There is no to here, and that is usually left out.',
  qs:[["I'd rather you ___ my surname online.",["didn't use","don't use","not to use"]],
      ["Your friend gave your number to a stranger yesterday. What do you say?",["I wish you hadn't done that.","I wish you won't do that again.","I wish you didn't do that yesterday."]],
      ["“I'd rather you left it.” What should Priya do about the chat?",["Nothing more.","Write an apology.","Leave the group."]]]};
 if(typeof PTX_CAN!=="undefined")PTX_CAN[id]="Eu consigo contar uma história que prende a atenção e impor um limite com gentileza a alguém de quem gosto.";
 if(typeof LESSON_GAME!=="undefined")LESSON_GAME[id]=["penalty","kwt"];
 /* Key Word Squeeze: own sentences */
 [["My uncle doesn't sell ice cream any more.","USED","My uncle","ice cream.",["used to sell"],["sold","selling","was"],"Used to and the verb show a habit that is over."],
  ["She always waited for silence before the best part.","WOULD","She","for silence before the best part.",["would always wait"],["used","waited","to"],"Would and the verb show a repeated action in the past."],
  ["Speaking in front of strangers feels normal to me.","USED","I'm","in front of strangers.",["used to speaking"],["speak","get","use"],"Be used to needs a noun or -ing."],
  ["After a week, his jokes no longer surprised us.","GOT","After a week, we","his jokes.",["got used to"],["use","were","with"],"Get used to something means it becomes normal."],
  ["The village had one telephone in those days.","BE","In those days, there","one telephone in the village.",["used to be"],["was","would","have"],"For something that existed, use there used to be."],
  ["Please don't call me during dinner.","RATHER","I'd","me during dinner.",["rather you didn't call"],["don't","to","won't"],"I'd rather and another person need a past form."],
  ["I'm sorry that you read my messages.","WISH","I","my messages.",["wish you hadn't read"],["didn't","weren't","would"],"For something already done, use wish and the past perfect."],
  ["It annoys me that you never knock.","WOULD","I wish","on the door.",["you would knock"],["knocked","will","had"],"For a habit that annoys you, use wish and would."],
  ["I regret not saying no at the start.","ONLY","If","no at the start!",["only I had said"],["would","say","have"],"If only and the past perfect show a strong regret."],
  ["I'd prefer to talk about it face to face.","RATHER","I","about it face to face.",["would rather talk"],["to","talking","prefer"],"The verb comes right after rather, with no to."]
 ].forEach(function(r){KWT.push(r.concat([id]))});
 /* no mini exam in the Lab, nor for a Lab student in the other modules (c1-6 is the optional exam module); formal register (lift) comes after c1-4 */
 (function(){var hg=hasGame;hasGame=function(m,k){if(m&&k==="mock"&&(m.trk==="lab"||m.id!=="c1-6"&&typeof obLab==="function"&&obLab()))return false;if(m&&k==="lift"&&(m.id===id||m.id==="lab-ideas"))return false;return hg.apply(this,arguments)}})();
 /* Advanced Lab, and every module of a Lab student: the same game, with no exam words (the Cambridge version stays in the other modules) */
 if(typeof wkwt==="function"&&GAMES.kwt){var s=String(wkwt);
  [["🎓 Part 4 · Key word transformation","🗜️ Say it another way"],['"Task "+Math.min(ri+1,ROUNDS)+" / "+ROUNDS+" · "+marks+" marks"','"Sentence "+Math.min(ri+1,ROUNDS)+" / "+ROUNDS'],["Two marks! Perfect.","Perfect!"],["Exactly what the examiner wants.","That sounds really natural."],["Half right: 1 mark! Look at the other half.","Half right! Look at the other half."],['"✓ Correct · 2 marks":hm?"½ 1 mark · Answer":"✗ Answer · 0 marks"','"✓ Correct":hm?"½ Half right":"✗ Answer"'],['" transformations · "+marks+" / "+(2*ROUNDS)+" marks"','" sentences"']
  ].forEach(function(r){if(s.indexOf(r[0])<0)console.error("lab kwt: "+r[0]);s=s.split(r[0]).join(r[1])});
  var labK=(0,eval)("("+s+")"),k0=GAMES.kwt,h0=HOW.kwt,c0=COACH.kwt,isLab=function(m){m=m&&(m.base||m);return !!m&&(m.trk==="lab"||m.id!=="c1-6"&&typeof obLab==="function"&&obLab())},
   c1=[[".kwtask","The same meaning, in different words."]].concat(c0.slice(1));
  GAMES.kwt=function(m){var L=isLab(m);COACH.kwt=L?c1:c0;return (L?labK:k0).apply(this,arguments)};
  HOW.kwt=function(){var a=h0.apply(this,arguments);return cur&&isLab(mod(cur.m))?a.map(function(x){return [x[0],x[1].replace(" per task, like a real exam"," per sentence")]}):a};
  var g0=gD;gD=function(m,k){return k==="kwt"&&isLab(m)?"Say the same thing in 3 to 6 words, with the key word.":g0.apply(this,arguments)}}
})();
