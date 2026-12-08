# Brief: B1, B2, C1, interest modules and Advanced Lab (owner approved 08/12)

**PLAUSIBLE, ALWAYS (owner, 08/12).** Every situation is something that really happens to ordinary people, with sentences the student will really need. Humour is welcome when it is real life: the wrong order and a polite complaint, missing a tour, the wrong train, a misspelt name, an email to the wrong person. Never absurd plots, odd coincidences, funny animals, eccentric characters or surprise endings. What holds the student is a real problem and the feeling "this will happen to me, and I will know what to say".
You own ONE unit folder `tools/lessons/units/<unit>/` and deliver FINISHED work (level of a good Cambridge coursebook). The owner will see everything together and wants no rework: pedagogy, layout, labels and games right the first time.

## Read first, in this order
1. `tools/lessons/BRIEF.md` and `tools/lessons/BRIEF-A2.md` completely (format, technique, helpers, banks, checks). Everything applies, with the changes below. `BRIEF-questions.md`, `BRIEF-zap-race.md` for the games.
2. With the Projects tool (ToolSearch): `claude/mapa-producao-a2-c1.md` = THE PLAN: your row in section 3, 4 or 7 (situation, label, what it adds, what it recycles, games) and the lines of section 5 (spiral) that name your lessons: every retake listed there goes into the conversation and 1–2 practice items. Then `claude/manual/pedagogia.md` and `claude/manual/design.md`.
3. Your data in `/home/claude/talk-it-out/.nw/lv/` : `old-<module>.md` and `raw-<module>.json` (if a module is missing, make it: `node tools/lessons/raw.js <page> <outdir> "id"` and `dump.js`). Models of finished units: `units/core-a24`, `units/core-a25` (main path), `units/wk-1-team`, `units/tr-1-hotel` (modules).
Write only in your unit folder. No git, no sub-agents, no generator scripts for language. The machine has 2 CPUs shared by everybody: run ONE browser test at a time, 2–3 lessons per run, timeout 600000.

## Level
- B1: conversation lines ≤ 20 words (max 24); B2 ≤ 24 (max 28); C1 ≤ 28 (max 32). 10–14 lines, pieces of 2–5 lines. Natural people talking, a reason to talk. Questions: mostly inference, paraphrase, attitude, true/false/not given. From B2 the wrong options are close in meaning (Cambridge style) but clearly wrong in the text.
- Language: B1 and above everything visible is English; explanations in English. Portuguese is behind a button: conversation lines keep their 3rd item (PT), `sit.pt`, slide decks keep `pt` (contrast), `bad` and `ptx` (or `GSPTX`) when the level's existing decks have them: copy what the neighbours in raw have. `PTX_LS` exists only for A1–A2: not needed from B1 on (the checker's "PT layer" warnings do not count from B1 on). C1 has no Portuguese boxes: follow the existing C1 decks.
- B2 and C1 `B` lines of the bank still have 9 columns; leave the emoji column as "-"? NO: write a short emoji clue at B1; at B2/C1 leave it empty but keep the TAB.

## Final order and exact titles (the title is the key of the labels; use it exactly)
B1 · b1-1 L1 "Used to" · L2 "For / since + present perfect or past simple?" · L3 "Present perfect continuous: How long have you been…?"
b1-2 L1 NEW "Zero conditional: what always happens" · L2 "First conditional" · L3 "Second conditional" · L4 "Time clauses: when, as soon as, until" · L5 NEW "I wish + past"
b1-3 L1 "Predictions: will, might, may, could" · L2 "Guessing about now: must be, can't be, might be" · L3 "Be likely to" · L4 NEW "I'd rather… than"
b1-4 L1 "Passive voice" · L2 "Past perfect: the earlier past" · L3 NEW "Reported speech" · L4 "More passives: can be done · get + participle · have something done"
b1-5 L1 "Verb + -ing or to + verb" · L2 "Relative clauses, level 2" · L3 "Indirect questions" · L4 NEW "Contrast: although, even though, despite" · L5 "Purpose: to, so that, in order to"
b1-6 L1 "Question tags" · L2 "Verb + preposition: depend on, wait for, listen to" · L3 "Phrasal verbs: turn it off, look after" · L4 NEW "Prepositional phrases: at first, on time, by mistake…" · L5 NEW "Tricky tags: I'm…, Let's…, there is, nobody"
B2 · b2-1 L1 "Extra information: , who · , which · whose" · L2 NEW "Preposition + whom / which" · L3 NEW "Participle clauses: Having finished…" · L4 "Verb, noun and preposition: discuss / a discussion about"
b2-2 L1 "Third conditional" · L2 "Must have, can't have, might have: guesses about the past" · L3 "Past perfect continuous: I'd been waiting for hours" · L4 "Should have, could have: regrets and criticism" · L5 NEW "I wish I had…: regrets"
b2-3 L1 "Causative: have / get something done" · L2 "Have / get something done for bad experiences" · L3 "Polite indirect requests: Could you let me know whether…?" · L4 NEW "Remember, stop, try + to or -ing"
b2-4 Plans & the future (new module) L1 "Future continuous: will be doing" (the Japan lesson, today b2-1 Lesson 2, rewritten as a Lesson 1 with one point) · L2 "Future perfect: will have done" · L3 "Be about to, be due to" · L4 "Was going to: plans that changed"
b2-5 Word gets around (new module) L1 "Reporting verbs: advise, suggest, apologise" · L2 "Passive reporting: It is said that… / He is believed to…" · L3 "Phrasal verbs: three-part verbs" · L4 "Rather, quite, pretty, fairly"
C1 unchanged: c1-1 past habits · wish/rather · past patterns | c1-2 mixed conditionals · inversion · conditional linkers | c1-3 word formation · nouns · collocations | c1-4 formal register · essay · report | c1-5 criticism · annoyance · softening · cleft · regret | c1-6 exam.
A lesson TESTS only points up to itself in this order.

## Main path modules
Same job as BRIEF-A2: new lessons + every old lesson of the module with ONE point, bold only on it, hand-made `brk`/`ans`, "Do you remember?" = grammar of the previous lesson in the FINAL order, slides from its own conversation, 50/50/50 of its own label in Lesson 1 and ≥ 14/10/10 in the others, old ones too. `LSORD` in `units/0-help/core.js` already holds the final order of b1-2 … b2-3: you only write `LSNEW[id]={position:{…}}` for the positions with 0. Lesson 1 is always the base object of the module. `R` lines change labels (e.g. cond0 sentences with until/as soon as → `timecl`; linkers of purpose → `purp`, contrast → `link`).
If a title changes, use GRSET; new points need GR (GRADD) + deck. GXWHY and CU move with the helpers. Other per-point data sits in GSLX, USUK, CUV, CAN: check whether your module uses them (search the raw file or the page with a small script) and keep them right. Lesson game: check that it opens in the module (`hasGame(mod(id),"race")`).
An old game sentence whose wrong version is possible English, or that has two right answers: remove or fix it.

## Interest modules (2 lessons, like `units/wk-1-team`) and Advanced Lab
Unit files: `mod.js` (addTopic…), `late.js` (decks, `LESSON_GAME`), `bank.tsv`, `titles.json` when the title of the point is new (map it to the plan's label). Module ids and track are given in your task. The point is RECYCLED from the main path, with something added (column "Soma" of the plan): the title should say it (e.g. "Talking about arrangements: I'm meeting the team at ten"). Slides short, centred on the situation and the added part. Lesson 1: 52 Q + 52 Z + 52 B of its label; Lesson 2: 16 Q + 12 Z + 12 B. "You" = man or woman, no name.
`trk`: "work", "living", "travel", "talk" (Conversation) or "lab". End `mod.js` with one line, `XREG("your-id");`: position, goals and map come from the table XPOS (README). New core modules: `addCore("b2-4",{…})`. A lesson can bring its own emojis: `sit.pic`.
Old interest modules that are being adjusted: one point per lesson (the plan says which, section 5 types 2 and 3); Lesson 2 uses a point in a harder problem; warm/brk/ans/labels/games as above.

## Lessons learned from the first units
- `ans` = index of the very last line makes the gist question take its place: use an earlier line of the same piece.
- `whereas` is NOT B1 (owner, 08/12): it appears for the first time at B2, in b2-5 Lesson 4 (conversation and 1–2 practice items).
- Build main-path units together with the finished earlier ones so labels move correctly: `bld.py <unit> 0-help core-a21 core-a22 core-a23 core-a24 core-a25 core-a267 core-b11 … <unit>`.
- Temporary files only in `.nw/<unit>/` or a scratch folder named after your unit, never short names in the shared scratchpad.
- Names already used for Ana's world: Leo = husband, Bia = daughter, Sam = flatmate. Give new people other names. No real brands, bands or channels.
- Each new lesson brings `sit.pic` = 3 emojis of its situation.

## Final reply ≤ 10 lines: new, changed, counts per lesson (Q/Z/B of the own label), tests, real doubts only.
