import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Name: Echo Bloom",
  "Hook: Plant seeds that grow copies of your last ten seconds, then choreograph your own ghosts to water a moon garden before the meteors land.",
  "Core loop: Dash around one crater, drop three echo seeds, dodge falling rocks, and nudge sprouts into ghost watering paths to spark bloom chains.",
  "Why replay: Seed order, meteor patterns, and mutations change each run, and every ghost route you invent becomes a fresh puzzle to beat and remix.",
].join("\n");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
