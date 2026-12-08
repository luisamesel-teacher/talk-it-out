# Brief: old interest modules and C1, one point per lesson (08/12)
Read first: BRIEF.md, BRIEF-A2.md, BRIEF-B1B2.md (same folder) and what they tell you to read; README.md (XREG, sit.pic, path.js). Data in `.nw/lv/` (`old-<id>.md`, `raw-<id>.json`). Your unit folder holds `late.js` (all changes), `bank.tsv`, `titles.json` if a title is new, and `core.js` only for LSNEW. Keep what is good: situation, people, jokes. Change what breaks the standard:
1. ONE point per lesson, as in the table. Lesson 1: `INPUT2[id].grN=1` and `GR[id].pts[0]` = its point (GRMOVE/GRSET/GRADD). Lesson 2: `nuT` (string) = its point with a real slide deck. The slides of a point taught in both lessons today stay only in its lesson. Points that leave the lessons stay in the guide (GR) at the end if they are useful.
2. Conversation: bold only on the point (≥ 5 times), hand-made `brk`/`ans`, 3–4 questions with one gist first, no word-matching. Fix lines only where needed so that the point is really there and each lesson feels different from the other.
3. Lesson 2: "Do you remember?" = the grammar of Lesson 1 of the module (Lesson 1 has no warm-up); practice 6–7 items (5 of the point + 1–2 retakes of the main path up to that position); "Your turn" with `need`/`checks` that accept every natural right answer; `cans`; `sit.pic`.
4. Uses only grammar of the main path up to the module's position (README/path.js: position n = after the n-th core module of the level).
5. Games: Lesson 1 ≥ 50/50/50 of its own label, the others ≥ 14/10/10. R lines to correct labels. Old sentences with two right answers or a "wrong" version that is possible English: fix or remove. No real brands/bands.
6. A2 modules: Portuguese layer (`PTX_LS[id].l1/l2`) for everything, explanations included; B1+ none.
7. Build `python3 tools/lessons/bld.py <unit> $(ls tools/lessons/units | grep -E "^(0-help|core-|tr-|lv-|wk-|a-l123|z-rest)" | tr '\n' ' ') <unit>` (do not repeat a unit; leave out units of other people that are still broken). Checks as in BRIEF-A2.
| Module (position) | Lesson 1 | Lesson 2 |
|---|---|---|
| transport (A2, 1) | By, on, in: transport; How long does it take? (`trans`) | Timetables: present simple (`timetable`), a delay or a missed connection |
| airport (A2, 2) | Anything, nothing, everything: answering at security and customs (`neg1`) | Questions that end with a preposition: Who are you staying with? (`modq`), passport control |
| market (A2, 3) | Containers and quantities (`contain`) | Where can I find…? How much is / are…? (`price`) |
| eatout (A2, 4) | Ordering politely (`order`) | Very or absolutely? describing the food (`intens`), a problem with the dish |
| doctor (A2, 5) | Talking about symptoms (`symptom`); "How long have you had it?" only a ready phrase | Should: the doctor's advice (`should`) |
| pharmacy (A2, 6) | At the pharmacy counter (`symptom`) | Instructions: take, don't take, how often (`instr`) |
| money (A2, 6/7) | Borrow × lend, owe, afford (`borrow`) | Prices and paying (`price`) |
| renting (A2, 2) | Asking about a room (`price`,`thereq`) | Dates and time: on, for, from… to (`timeprep`) |
| health (A2, 4) | Making an appointment (`likewant`,`order`,`can` as today) | Arrangements: I'm working on Tuesday. Can I come on Friday? (`futch`) |
| office (A2, 1) | Routines and right now at work (`pspc`) | Polite requests (`request`) · Lesson 3: your job and your company (`job`) |
| flatmates (B1, 1) | House rules (`oblig`,`mustnt`) | Polite requests, complaints (`request`) |
| work (B1, 1) | Talking about your experience (`pp`,`forsince`,`job` as one point) | Polite requests and offers (`request`,`will`) |
| meetings (B1, 2) | Opinions and agreeing (`opinion`) | Suggestions (`suggest`) |
| planet (B1, 2) | Cause and result: If we…, we'll… (`cond1`) | Environment nouns: uncountable, no article (`count`,`articles`) |
| safety (B1, 4) | Steal × rob: My phone was stolen (`steal`,`passive`) | Telling the police what happened (`pastc`) |
| bankreg (B1, 5) | News: just, already, yet (`jay`) | Polite questions (`indq`) |
| tech (B1, 6) | Talking about tech problems (`techp`) | Tech phrasal verbs (`phr`) |
| calls (B2, 3) | Phone and video call language (`phone`) | Polite indirect requests on a call (`politeq`) |
| abroad (B2, 4) | Plans abroad: will be doing (`fut2`) | Looking back: should have (`shouldh`) |
| results (B2, 1), persuade (C1, 5) | points stay; bring everything else to the standard | |
| halloween (A2, fun) | Past simple: telling the night (`past`) | Past continuous: what were you doing when…? (`pastc`) |
| christmas (A2, fun) | Going to: Christmas plans (`going`) | Will: offers and promises (`will`) |
| fifteen (B1, fun) | Both: comparing two parties (`both`) | Less, fewer, not as … as (`asas`). `whereas` is B2: take it out (while or but instead) |
| sp-football, sp-volley, sp-swim, sp-basket, sp-tennis, sp-surf, sp-f1, sp-mma | Lesson 1 keeps its first point | Lesson 2 keeps ONE: whoq · oblig in questions (Do we have to…?) · asas · usedto · cond1 · ingmean · passrep · repv |

## C1 main path (c1-1 to c1-6)
One point per lesson already. Bring to the standard: hand-made `brk`/`ans` in every lesson, gist first, "Do you remember?" = previous lesson's grammar, the spiral retakes that claude/mapa-producao-a2-c1.md section 5 puts in C1 lessons (conversation + 1–2 practice items), c1-5 L5 adds "I'd rather you hadn't…" and compares the uses of rather, c1-6 L1 only Reading and Use of English (`exam`), c1-6 L2 Writing, Listening and Speaking (`examw`), games ≥ 50/50/50 in Lesson 1 and ≥ 14/10/10 elsewhere, two right answers fixed, `sit.pic`.
