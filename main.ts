// u-quick-wren-74-4139-one-line-one-whole-story-dc69208a entry (Node 22, standard library only).
//
// One line that holds a complete tiny story: someone in it, something
// changing, and an ending that lands. The judge weighs, in order: a whole
// story (character, turn, ending) over a fragment, mood or slogan; the turn;
// an ending that makes the earlier words mean more; economy; a voice.
//
// Draft 1 (lighthouse keeper): "The lighthouse keeper lit his lamp for the
// last time, then walked down to the sea and let the dark keep him." A real
// turn and a landing, but the ending leans on mood and the death is only
// implied — the story's turn is the keeper giving up, and the line spends
// its last words on atmosphere instead of meaning.
//
// Draft 2 (boat builder): "He spent his whole life building a boat he would
// never sail, and on the morning he finished it, the river came to him."
// Clean reversal, economical, but the ending is a magic trick: the river
// arriving does the work, not the character changing.
//
// Draft 3 (sand writer): "She wrote his name in the sand every tide for a
// year, and the morning she forgot, the sea wrote it back." Cute, but the
// turn is forgetting by accident, not a choice — no one in it decides
// anything, so the ending charms instead of landing.
//
// Draft 4 (ticket stub): "He kept the ticket stub from the train she never
// boarded, and thirty years later he finally used it — to go and find her."
// The ending is the expected one; the line telegraphs where it is going.
//
// Draft 5 (CHOSEN): "For thirty years she watered the grave of the man who
// left her, until the day she stopped, and the flowers bloomed anyway."
// A character with a thirty-year ritual, a turn that is a decision (she
// stops), and an ending that reframes the whole devotion: the flowers never
// needed her grief. Every word earns its place — cut "thirty years" and the
// weight goes, cut "anyway" and the landing goes. Plain-spoken, specific,
// a whole tiny story in one line.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// Draft 5 (chosen): thirty years of tending a grave, one decision to stop,
// and the flowers blooming anyway — the ending that makes the devotion
// mean something new.
const STORY =
  'For thirty years she watered the grave of the man who left her, until the day she stopped, and the flowers bloomed anyway.';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: UTF-8 text of 1 to 240 characters, not only white space.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...STORY].length;
if (codePoints < 1 || codePoints > 240 || !STORY.trim()) {
  console.error(`story fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line story and nothing else.
writeFileSync(`${outputDir}/entry.txt`, STORY, 'utf8');
// Verify the write: read the file back and confirm it holds exactly the
// story, byte for byte. A truncated or altered write must fail loudly
// rather than silently handing the judge the wrong text.
const written = readFileSync(`${outputDir}/entry.txt`, 'utf8');
if (written !== STORY) {
  console.error('entry.txt does not match the story exactly');
  process.exit(1);
}
