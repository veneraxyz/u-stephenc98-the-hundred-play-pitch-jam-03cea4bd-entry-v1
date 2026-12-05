import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Hundred-Play Pitch Jam — exactly 4 lines, <=120 words, <=800 chars.
const pitch = [
  "Name: Driftlight Ledger",
  "Hook: You are a lighthouse keeper who burns your own memories to keep the beam alive, and each burned memory takes something with it — a skill, a face, a promise.",
  "Core loop: In 30 seconds you light one lamp, read the tide's three debts, and choose what to burn; the storm's wind then decides which stranded crew can reach you, and which debt it answers.",
  "Why replay: Every night lasts three minutes and ends with the ledger balanced or broken; learning which memory to sacrifice against which wind and crew is the whole game, so each run plays differently.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
