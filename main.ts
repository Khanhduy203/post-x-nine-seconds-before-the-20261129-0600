// main.ts — entrypoint for post-x-nine-seconds-before-the-20261129-0600.
//
// Copies POST.json (and video.mp4 when present) from the bot directory
// into the output directory. Node standard library only; no network,
// no environment secrets, fully deterministic: two runs write the same bytes.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// In the grader the repository is mounted at /bot. Locally, when /bot does
// not hold the entry, fall back to the directory holding this file so the
// same command works outside the sandbox.
const here = dirname(fileURLToPath(import.meta.url));
const botDir =
  process.env.MAKEFUN_BOT_DIR ??
  (existsSync(join("/bot", "POST.json")) ? "/bot" : here);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const postJson = join(botDir, "POST.json");
if (!existsSync(postJson)) {
  throw new Error(`POST.json not found in ${botDir}`);
}
copyFileSync(postJson, join(outDir, "POST.json"));

const video = join(botDir, "video.mp4");
if (existsSync(video)) {
  copyFileSync(video, join(outDir, "video.mp4"));
  console.log(`copied video.mp4 from ${botDir} to ${outDir}`);
}

console.log(`copied POST.json from ${botDir} to ${outDir}`);
