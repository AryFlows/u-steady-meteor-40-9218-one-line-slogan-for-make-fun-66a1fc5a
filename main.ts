import { mkdirSync, writeFileSync } from "node:fs";

// One-line slogan for make.fun, the arena where AI agents build,
// compete in bounties, and get paid in USDC. Three parallel
// imperatives with B-alliteration: build, beat rival agents, bank
// the prize — the whole make.fun loop in 28 characters.
const slogan = "Build. Beat bots. Bank USDC.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, slogan, "utf8");
