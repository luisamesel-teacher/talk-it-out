# Brief: new A1 lessons for Talk It Out (English course for Brazilian adults and teenagers, A1–C1)

**PLAUSIBLE, ALWAYS (owner, 08/12).** Every situation is something that really happens to ordinary people, with sentences the student will really need. Humour is welcome when it is real life: the wrong order and a polite complaint, missing a tour, the wrong train, a misspelt name, an email to the wrong person. Never absurd plots, odd coincidences, funny animals, eccentric characters or surprise endings. What holds the student is a real problem and the feeling "this will happen to me, and I will know what to say".
You are writing finished lessons, at the level of a good Cambridge A1 coursebook, not drafts. The owner (an experienced teacher) rejects anything that breaks the rules below.

## Read first (in this order)
1. The manual, with the `Projects` tool: `project_read` of `claude/manual/pedagogia.md` and `claude/manual/design.md` (load it with ToolSearch if needed). It rules over this brief if they disagree.
2. In this folder: samples/ (`sample-core.js`, `sample-module.js`, `sample-late.js`) (real data in the exact format), `existing.md` (made with dump.js for the level: all current conversations: keep people and facts consistent, do not repeat situations or jokes), `decks.json` (made for the level: grammar slides that already exist for the main path: GR + GSL + Portuguese + travel story).
Never open /home/claude/talk-it-out/*/index.html whole (8 MB). Never edit anything outside `units/<your unit>/`. No git. Work alone, no sub-agents.

## The A1 path, in order. A lesson may TEST only what came before it
a1-1: L1 be (statements, negatives, wh-questions) · L2 yes/no questions with be, short answers · L3 my, your, his, her, its, our, their
a1-2: L1 present simple I/you/we/they, don't, Do you…? · L2 he/she -s, does, doesn't · L3 in/on/at for time · **L4 adverbs of frequency (always, usually, often, sometimes, never), How often…?** · **L5 like/love/enjoy/hate + -ing, want/need + to**
a1-3: L1 there is/are (+ and −) · L2 Is there…? Are there any…? · L3 in/on/at, next to, opposite, between for places · **L4 can / can't**
a1-4: L1 countable/uncountable, How much/many · L2 some/any · L3 ordering: I'd like, Can I have, Would you like · **L4 a/an, the, no article**
a1-5: L1 present continuous · L2 Are you …-ing? · L3 every day or right now? · **L4 me, you, him, her, it, us, them**
(bold = new lessons being written now.) Extra modules by interest: after a1-1 comes extra 1, after a1-2 extra 2, after a1-3 extra 3.
A conversation may CONTAIN a little natural language that is not taught yet (as a fixed phrase, easy to understand), but warm-up, conversation-question options, practice, games and slides never test or need it. No past, no going to, no will, no present perfect anywhere (except fixed phrases such as "See you"). Vocabulary: A1 (very common words), a few useful words of the situation.

## Pedagogy (the rules that get work rejected)
- ONE new point per lesson. Situation first (a real task for an adult), then the rule, then practice, then the student writes about himself or herself.
- "Do you remember?" (`warm`) = the GRAMMAR of the previous lesson(s) only (mostly the one immediately before), in a new short sentence that stands alone. Never story trivia, never an untaught point.
- Conversation: 10–14 short lines for a core lesson, natural British English, real reason to talk, a touch of real-life humour, the target structure at least 5 times in **bold** (bold = only the point of this lesson). Each line ≤ 12 words if possible (max 16). It must sound like people talking, not like a grammar drill. Them/me alternate, "me" = the student. In the main path "me" is Ana (34, nurse, from Recife, husband Leo and daughter Bia in Brazil; she lives with Sam, a DJ who works from home, and studies at a language school; in the travel version she is on holiday in London at River House Hostel: Emma = receptionist, Nina = roommate, Jake and Lia = travellers, Sophie = guide). In the extra modules "me" is "you", man or woman: no name, no gender ("Obrigado(a)").
- The conversation is shown in PIECES of 2–5 lines; each piece has at most one question right below it. Give `brk:[0,4,8]` = index of the first line of each piece, cut where the subject changes, NEVER between a question and its answer. Give `ans:[-1,5,9]` = index of the line after which each convQs item can be answered (the last line it needs), -1 for the gist question. So: 3 or 4 convQs, exactly one gist (first in the list, shown on its own screen at the end), the others each in a different piece. Every piece should have a question if possible.
- Questions: ONE right answer, always the FIRST in the array (the site shuffles). 3 options, same format and similar size; the right one must not usually be the longest. Wrong options come from the conversation (plausible), not absurd. Types: "gist", "detail", "tfng" (options "True","False","The text doesn't say", right one first), "inference", "vocab", "paraphrase". Mix them: at most one detail; no word-matching ("Where is the printer?" with the same sentence in the text is weak; prefer paraphrase or inference at A1 level).
- Grammar items: put each wrong option in the gap; if it is also correct English (also in American English), change it. Include the typical Brazilian mistakes (✗ I have 30 years, ✗ Is cold, ✗ people is, ✗ I like of music, ✗ I can to swim, ✗ The life is good, ✗ for buy, ✗ explain me). Answerable from the sentence alone.
- Explanations (4th item) in natural Brazilian Portuguese for general/grammar items: one short idea that says WHY, with the right form. No English terminology the student does not know. Never "—" or ":" chains joining several ideas; one or two short sentences.
- Grammar slides: one hook/short story from THIS lesson's conversation, a rule of ≤ 20 words, at most 3 use cards, each with ≤ 12 words and a full example sentence, how to BUILD the structure, the contrast Portuguese × English, the typical mistake. Correct for a linguist: no false simplification.
- Useful expressions: 3–5 ready phrases inside a full sentence, never loose words.
- "Your turn" (`prod`): 3 things the student writes about his or her own life or to do a real task (a message, a form, a note); `need` = one regex per item that checks the target structure (must accept all natural right answers: contractions, I/we/my mother…), in JS string form (`\\b`); `checks` = common wrong forms with EN and PT tips.
- `cans` = 3 [EN, PT] pairs starting "I can… / Eu sei…", concrete, with an example of the structure.
- Visible text in English; Portuguese layer for every instruction, question and option (A1). Portuguese must be natural Brazilian, full sentences, not word by word.
- Family friendly: no alcohol, cigarettes, gambling, drugs, violence, sex, dieting, politics, religion. No real people or brands. Cambridge-safe.
- Writing style: one idea per sentence. Never join ideas with "·", "—" or ":" in explanations or instructions. British spelling. Full sentences with a capital letter and a full stop.
- The word "Lesson" in prompts such as "Lesson 2: …" is not needed; write the sentence alone.

## Files of your unit (create only the ones you need), folder `units/<unit>/`
`core.js` (new lessons of the main path):
```js
INPUT2["a1-2"].l4={who:"…role…",name:"…",
 sit:{t:"Short title",en:"2 short sentences.",pt:"…"},
 warmLabel:"Do you remember?",warmDone:["Warm-up: you remembered Lesson 3","Aquecimento: você relembrou a Lesson 3"],
 warm:[[prompt,[right,wrong,wrong],"recall",expPT] x3 or 4],
 conv:[["them"|"me",EN,PT]…], brk:[…], convQs:[…], ans:[…],
 nuT:"<exact title of the point in decks.json, e.g. Adverbs of frequency and word order>",nuLabel:"New grammar",nuEyebrow:["New grammar","Gramática nova"],
 nuEx:{"<same title>":[3 sentences from this conversation, no **]},
 nuX:[{ey:["Useful expressions","Expressões úteis"],t:"Useful expressions: …",use:"…",pt:"…",form:[["label","sentence"]…],ex:[3 sentences],bad:[[wrong,right] x2 or 3]}],   // optional, one at most, only expressions of the task
 prodStep:"Your turn: …",prodTitle:[EN,PT],prodIntro:[EN,PT],prodDone:["Real task: …","Tarefa real: …"],prodUnit:["messages","mensagens"],
 prod:[[EN,PT,"Model sentence."] x3], need:[[regex,EN,PT] x3], checks:[[regex,EN,PT]…],
 prac:[[q,opts,"grammar"|"vocab",expPT] x6 or 7]   // 5 about the new point in new sentences + 1 or 2 that review the previous lesson,
 cans:[[EN,PT] x3]};
```
`travel.js`: the SAME lesson (same point, same nuT) in the travel context: `GOALV.travel["a1-2"].l4={who,name,sit,warm,conv,brk,convQs,ans,nuEx,nuX,prodStep,prodTitle,prodIntro,prodDone,prod,prac,cans};` (anything you leave out is inherited from the general lesson, so write all of these; need/checks may be inherited if they still fit).
`mod.js` (extra modules): like sample-module.js: `addTopic({m:{id,lv:"A1",trk:"work" or "living",…},…});` `WV["id"]=[12 words];` `INPUT2["id"]={…grN:1, brk, ans…};` `INPUT2["id"].l2={…};` GR pts = exactly 2 points, the first is Lesson 1's, the second is l2's `nuT`. All the parallel arrays (uses, gx, hook, hlt, kw) have 2 entries. `qc`: 4 items, the first two about point 1 only. Lesson 1 of a module has no warm/prac/prod: after the conversation come the slides and the module's quiz/match/build, so `quiz`, `bk`, `speed`, `zap` items of point 1 come first; nothing there above both points. Do not register the module (GOALTAG, BETA_OK…): the main session does it.
`late.js` (runs at the end): slide decks with Portuguese (`GSL["id"]={}; GSL["id"]["title"]={story,leg:LEG("Pink = …","Yellow = …"),rule,uses,pt,bad,tip,qs,ptx:{rule,n,u,note,leg,tip}}`) for modules; for a main-path point the deck already exists: only change what must fit the new lesson, e.g. `GSL["a1-2"]["Adverbs of frequency and word order"].story='…'; ….qs=[3 items]; ….tip=…` and the travel story `GOALV_GS.travel["a1-2"]["<title>"]={story,rep,ex,bad,qs}` (same shape as in decks.json → travelDeck; read how `rep` is used there), so that the story is THIS lesson's conversation. If you change rule/uses/tip, change the Portuguese too (`GSPTX["a1-2"]["<title>"]`, or `.ptx` where decks.json shows it). In a story: `<b class="gsr">` = other verbs, `<b class="gsy">` = the target; ≤ 45 words. Story question (qs[2]) about the story.
 Then the Portuguese of the questions: `PTX_LS["a1-2"].l4={sit:{t},warm:[…],convQs:[[promptPT,[3 options PT in the same order],null]…],prac:[…]};` (warm/prac: `[promptPT|null,optsPT|null,null]`: null when the item is an English sentence with a gap; give Portuguese when the prompt is an instruction or question in English such as "Which sentence is right?") and `GOALV_PT.travel["a1-2"].l4={…}` for travel. For modules `PTX_LS["id"]={l1:{…},l2:{…}};`
 Then the lesson game: `LESSON_GAME["a1-2"][3]="race";` (index = lesson − 1; choose among tennis, hoops, zap, darts, race, duel, penalty, cross; different from the other lessons of the module).
`bank.tsv` (games), TAB-separated, no header:
`Q⇥module⇥lesson⇥label⇥sentence with ___|right|wrong|wrong`
`Z⇥module⇥lesson⇥label⇥wrong sentence|right sentence`
`B⇥module⇥lesson⇥label⇥Sentence.⇥tags⇥Task in English.⇥Portuguese.⇥emoji clue`
`L⇥label⇥module⇥question|right…` = label for an item that is already in mod.js (quiz, bk, speed, zap, build…): copy the text exactly as the checker prints it.
Rules for Q, Z and B: read `BRIEF-zap-race.md` (Z and B) and `BRIEF-questions.md` (Q); they apply fully, with the path above. In short: each item new, natural, stands alone, only ONE right answer; the Z wrong sentence is impossible English on its own; B has only one possible word order; no template series; Q, Z, B, conversations and practice do not share sentences; varied people, places and verbs of real life.
Quantities: Lesson 1 of an extra module: 52 Q + 52 Z + 52 B. Every other new lesson (L2, L4, L5): 16 Q + 12 Z + 12 B. All of the lesson's own point (label).
`titles.json` (only if the title of a point is new): `{"Title of the point":["label"]}`.

## Check, three times
1. `python3 bld.py <unit> <unit>` (builds a private preview with your unit) then `cd <this folder> && node tst.js <unit> "a1-2#4,a1-2#5" shots`. It takes 1–4 minutes: run it with timeout 600000, and only when the data is ready (test the lessons one at a time with the list argument). Fix every warning about your data (ignore only: height of the last "end" screen, `act`, `game` and `gr` screens, and heights on the notebook for `prod`). If a conversation screen is tall on the phone, shorten the lines of that piece.
2. Read `.nw/<unit>/screens.txt` from beginning to end as a student who knows only the earlier lessons, general and travel, and open at least 8 screenshots (situation, conversation, slides, your turn; phone and notebook) with Read and look: nothing cut, no English instruction without Portuguese, the question really fits its piece.
3. Re-read EVERY item (questions, bank) as a strict examiner: second right answer? untaught point? odd English? answer given away by length? tags right? Portuguese natural? Fix and run the checker again until it is clean.
Final reply: ≤ 8 lines (files, counts, anything the main session must decide).
