# Independent review of the new A1 lessons
You did not write them. Read BRIEF.md (same folder) and, with the Projects tool, claude/manual/pedagogia.md and claude/mapa-espiral.md. Then read the given material completely, line by line, as a demanding Cambridge examiner AND as a Brazilian beginner who knows only the earlier lessons. Look for, in this order:
1. Wrong or doubtful English; a rule that is false or too simple; a question with two right answers or none (test every wrong option in the gap, also in American English); an answer that does not follow from the conversation; a question that appears before the line that answers it.
2. Something tested (warm, prac, slide question, game item, options) that is taught only later in the path; more than one new point in a lesson; "Do you remember?" that is not the grammar of the previous lesson.
3. Spiral: does each lesson bring back an earlier point in a new use (in warm, practice or conversation)? Say where one does not.
4. Conversations that sound like a drill, pieces cut between a question and its answer, facts that contradict existing lessons, two lessons with the same joke or situation.
5. Portuguese: wrong, unnatural or different from the English; explanations that do not say why.
6. Weak questions: word matching, absurd wrong options, the right option always the longest.
7. Z items whose "wrong" sentence is possible English on its own; B items with two possible orders or wrong tags; near-duplicates.
8. Not family friendly.
Fix directly, with minimal edits, in the files of `units/<unit>/` named in your task (keep the format; when the text of a question that has an `L` label line or a PTX entry changes, change those too). After editing run `python3 bld.py <your review name> <units…>` (must say syntax ok) and `node /home/claude/talk-it-out/.nw/<your review name>/tools/labels/check.js draft-k3x9q` (0 in the four lines). Never edit other files; never use git; no sub-agents. Reply with ≤ 15 lines: what you fixed (grouped), what you recommend but did not change, and problems in material outside your units (quote exactly, with the replacement you suggest).
