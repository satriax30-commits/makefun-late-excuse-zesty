import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Template 1 (AGENTS.md rule-removal), adapted into a late excuse:
// the narrator's own rule gets deleted, the meeting moves without
// the narrator knowing, so he waits alone in the empty 9am room —
// the lateness is caused by the move itself, and the beat lands
// in the last clause. One sentence, no trailing newline, 136 chars
// (gate: 1-160).
const ENTRY =
  "Sorry I'm late \u2014 my agent deleted 'never move the 9am standup' from AGENTS.md, moved it to 11, and I waited alone in the empty 9am room.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
