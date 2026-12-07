# Sentences for two games, LESSON 1 of each module (Talk It Out, English course for Brazilians, A1–C1)
Folder: this one. Your batch file bN.txt lists 4 modules: level, Lesson 1 points, allowed labels, how many lines to WRITE, conversation and existing sentences (do not repeat or paraphrase).
OUTPUT: NN.tsv (N1.tsv for batch 1…), TAB-separated, no header.

**Z = Bug zapper.** Single sentences fall on the screen; the student zaps the WRONG ones and lets the right ones fall. Both versions are shown alone, with no context.
`Z<TAB>module<TAB>label<TAB>wrong sentence|right sentence`
- The wrong one must be WRONG ENGLISH ON ITS OWN, for any reader, British or American, in any situation. Test it alone: "She lived here for two years", "I go to Rio tomorrow", "You must to…": the first is correct English, so useless. Not wrong: a different tense that also makes sense, a/the that could both work, odd meaning only. If the point depends on meaning, add a word that makes the wrong version impossible ("since 2019", "yesterday", "right now").
- One mistake only, minimal change, about the label's point; mostly what Brazilians really say (✗ I have 30 years. ✗ Is cold today. ✗ People is nice. ✗ She didn't went. ✗ I'm agree. ✗ It depends of you.).
- The right one must be perfect, natural English. Max 64 characters each, better ≤ 45; A1 ≤ 8 words.
- Vary the mistakes: same mistake type at most 8 times per module.

**B = Sentence race.** The student drives into the lane with the next word, building the sentence word by word from an emoji clue and a task.
`B<TAB>module<TAB>label<TAB>Sentence.<TAB>tags<TAB>Task in English.<TAB>Portuguese translation.<TAB>emoji clue` (A1, A2, B1 modules: 8 columns; B2 and C1: 7 columns, no emoji)
- 3 to 10 words (A1 3–7), one sentence, natural, uses the label's point, only ONE possible word order (avoid adverbs or time phrases that could also come first or in the middle with the same words).
- tags = one letter per word (split by spaces), no spaces: s subject / who (with its my, the…) · v verb and auxiliaries, not/n't, to + verb, modals · a adjective · d adverb, when, where, how (the whole phrase "on Sundays" = dd) · q question word · l linker (and, because, if, when, who/which/that) · o the rest (objects). Examples: "She doesn't work on Sundays." = svvdd; "Did you have a good weekend?" = vsvoao; "I was sleeping when you called." = svvlsv; "The woman who lives next door is a nurse." = sslvddvoo.
- Task = a short instruction (≤ 60 characters) that tells the student WHAT to say without giving the words: "Say when you moved.", "Ask about the weekend.", "Explain why you can't open the door." Simple English for the level.
- Portuguese: natural Brazilian Portuguese.
- Emoji clue: a short sequence that suggests the sentence in order, as in: "I usually have lunch at noon." 🙋 🔁(80%) 🍽️ 🕛 · "She is going to buy a new phone." 👩 ➡️(plan) 🛒 📱✨ · "I lost my keys yesterday." 🙋 ❌🔑🔑 ⏪ · "Where are you from?" ❓📍🌎 👉🧑 · we = 👫, they = 👥, he = 👨, she = 👩, past = ⏪, question = ❓, not = ❌, possessives read in order: (my) 👨.

RULES FOR BOTH
- Only grammar and vocabulary at or below that lesson's place in the course (a1-1 Lesson 1 = be in statements, negatives and WH-questions, no yes/no questions, no other verbs; a1-2 Lesson 1 = I/you/we/they, not he/she -s; a1-3 Lesson 1 = there is/are statements, not questions). Never the points of later lessons.
- All sentences NEW and different from each other, from the existing ones and from the multiple-choice ones; Z and B do not share sentences. Real, varied everyday life in the module's world: vary people, places, verbs, affirmative/negative/question. No template series ("He is a cook. She is a nurse. He is a doctor."). Spread over the allowed labels.
- Understandable without the lesson's story. British spelling. Family friendly (no alcohol, cigarettes, drugs, violence, sex, dieting). No real people.
- Write by judgement, no generator script. Validate with `node check.js NN.tsv`; fix everything. Then re-read EVERY line as a strict reviewer: is each Z wrong sentence truly impossible English on its own? is each right sentence natural? tags correct? and fix. Work alone, no sub-agents, create only your file. Final reply ≤ 4 lines.
