# Brief: the same lesson in the student's interest (travel or work)

**PLAUSIBLE, ALWAYS (owner, 08/12).** Every situation is something that really happens to ordinary people, with sentences the student will really need. Humour is welcome when it is real life: the wrong order and a polite complaint, missing a tour, the wrong train, a misspelt name, an email to the wrong person. Never absurd plots, odd coincidences, funny animals, eccentric characters or surprise endings. What holds the student is a real problem and the feeling "this will happen to me, and I will know what to say".
The site teaches the same grammar, in the same order, to everybody. What changes is the CONTEXT: a traveller learns the past simple telling a trip, a professional telling a week at work. You write the version of existing lessons for one goal. Rules, games and warm-up are shared: do not touch them. Finished work: the owner is an experienced teacher.

**Be economical.** Read only this file and `.nw/src/<module>.md` (general lessons: point, conversation, slides, tasks). Do not read other briefs, the site, or screenshots folders. Write the file in one or two goes, run the checker, fix, finish. No sub-agents, no git. One scratch folder: `.nw/<unit>`.

## Output: `tools/lessons/units/zv-<goal>-<level><part>/late.js`, one call per lesson
```js
V("travel","a2-5",3,{who:"Friend",name:"Tom",
 sit:{t:"Packing day",en:"Two or three short sentences.",pt:"…",pic:"🧳📋🚕"},           // L1: also who:"Friend" inside sit
 conv:[["them","Have you **packed** your bag **yet**?","Você já fez a mala?"],["me","…","…"]],  // 10–14 lines
 brk:[0,4,8], ans:[-1,2,6,10],
 convQs:[["What is the conversation about?",["right","wrong","wrong"],"gist","short English explanation"], …],   // gist first, 3–4 in all
 nuEx:["3 sentences of this conversation, without **"],
 gs:{story:"You {help} Tom. “[Have] you [packed] your bag [yet]?” …",      // ≤ 45 words, [target] {other verbs}
     rep:[["old text","new text"]],                                        // replaces text inside the slide picture (VIS TEXT) or timeline (TL, VROWS): every fragment of the general story
     ex:["2 sentences with [target]"],bad:["wrong sentence","right [sentence]"],qs:[["gap ___ about the story",["right","w","w"]],[…],["question about the story?",["right","w","w"]]]},
 // lessons 2+ only:
 prodStep:"Your turn: …",prodTitle:["EN","PT"],prodIntro:["EN","PT"],prodDone:["Real task: …","Tarefa real: …"],prod:[["EN","PT","Model sentence."],×3],  // same structures in the same order as PROD, so the general NEED regex still works; give need:[[regex,EN,PT]×3] only if not
 prac:[["gap ___ sentence",["right","w","w"],"grammar","why, short English"]×6],     // 5 of the point, 1 of an earlier lesson
 // lesson 1 only:
 text:{genre:"Message",title:"…",body:"60–110 words, the point in **bold**",pt:"…"},textQs:[[…3 questions like convQs]],exp:["c|expression|simple definition|PT|Example sentence.",×3],can:["do something concrete (completes: I can …)","Eu sei … ."],
 // A1 and A2 only: Portuguese of everything the student reads (A1: 4th item of questions also in Portuguese; A2: English there, PT as 3rd item here)
 pt:{sit:{t:"…"},who:"amigo",convQs:[["question PT",["3 options PT"],"explanation PT"]…],prac:[[null,null,"explanation PT"]…],textQs:[…]}});
```
B1 and above: no `pt`. The strings are normal JS; escape quotes.

Also check and override when they still tell the general story: `gs.tip`, `gs.leg`, `gs.vnow`, `nuX` ("Useful expressions" card) and the examples inside `need` hints. A `rep` pair must not contain emojis: give the full `vis` instead. Models: `units/zv-travel-a2b/late.js`, `units/zv-travel-b1/late.js` (read one lesson, not the file).

## Quality
- A real situation of that goal, with a reason to talk. People talking, not a drill. The point ≥ 5 times in **bold**, and only the point in bold. Short lines: A1 ≤ 12 words, A2 ≤ 14, B1 ≤ 18, B2 ≤ 22. British English. "me" = the student: no name, no gender ("Obrigado(a)"), except A1/a2-1 work: Ana is fine only if the general lesson uses her.
- ONE right answer, first in the array. Put every wrong option in the gap: if it is possible English (US too), change it. Same size and form; the right one is not usually the longest. Questions: inference, paraphrase, true/false/not given ("True","False","The text doesn't say"), at most one detail; never word matching.
- `brk`: pieces of 2–5 lines; never between a question and its answer. `ans` = line where each question can be answered (-1 gist); one question per piece; not the very last line.
- Grammar and words only up to that lesson (order A1→B2 in `.nw/src`); explanations say why. Portuguese natural. One idea per sentence, no "·" or "—" chains.
- Different situations from each other inside a level and goal: no second airport, hotel or late-project story. Travel: hostels, trains, markets, trails, boats, museums, food, photos, weather, travel friends, border, rental, festivals, home stay. Work: different jobs (shop, clinic, kitchen, studio, farm, school, lab, garage, newsroom, charity), not only offices. Family friendly; no real brands or people; no alcohol; `whereas` only from B2.
- The goal's student should feel "this course is for me" in the title, the conversation, the examples and the task.

## Check
From the repo root: `python3 tools/lessons/bld.py <unit> $(ls tools/lessons/units | grep -v "^zv-") <unit>` and `node tools/lessons/ver.js <unit> <goal> "<modules>"` (timeout 600000). Fix everything it says about YOUR lessons (accept: conversation ≤ 740 px on the notebook, "right option is the longest" when it is "The text doesn't say"). Then re-read your file once as a strict examiner and fix. Reply ≤ 6 lines.
Lessons that already exist as versions (from the interest modules) but lack practice / "Your turn" / text: write a fill: `VMAP("travel","b1-1",3,"tr-locals",1,{prodStep…,prodTitle…,prodIntro…,prodDone…,prod…,need…,prac…})`, after reading that module's conversation in `units/<x>/mod.js`.
