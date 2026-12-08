// Scene-Locked: The Milo Animation Formula — program/v1 entrypoint.
// Holds the formula as a const, validates it (one line, 1-1000
// characters, character/lantern/set/sound locks, prompt template,
// workflow and all five scenes present) and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), then prints it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Four locks carry the film: Milo (design + proportions + ref sheet
// in every prompt), the lantern (brass hexagonal, frosted glass),
// the set (awning L, drain R, street master as --sref), and the
// sound (one rain bed, piano motif, 120Hz hum rising with the glow,
// bell per cut, no voice). The workflow is executable without
// guessing — Midjourney stills with drift rejection, Runway Gen-4
// I2V at 5s/scene, CapCut 24fps — and the scenes form one causal
// chain: rain rolls the lantern to the drain, Milo stops it, the
// spark dies, his warmth relights it.
const ENTRY =
  "LOCK Milo: round orange tabby, head 1/3 body, cream muzzle/belly, green eyes, torn left ear, teal scarf, brass bell; ref sheet+street master every prompt. LANTERN: brass hexagonal, frosted glass. SET: awning L, drain R, cobbles. STYLE: 2D watercolor, indigo rain, amber lantern light only, 16:9, eye-level, no text. PROMPT: '[master] [Milo lock], brass hexagonal lantern, [action], awning L, drain R, rain, puddle reflections, indigo+amber, watercolor --cref [sheet] --cw 80 --sref [master] --ar 16:9 --v 6.1 --seed 4217'. WORKFLOW: Midjourney 5 stills, reroll ear/scarf/lantern drift > Runway Gen-4 I2V 5s/scene '[action]; slow push-in; rain falls', reject morphing > CapCut 24fps, match poses. SOUND LOCK: one rain bed -18dB, 3-note piano/scene, hum 120Hz -30dB>-24dB lit, bell/cut, no voice. SCENES: 1 Milo under awning, sees dark lantern; 2 rain rolls it to drain, Milo chases; 3 stops it, paws glass, spark dies; 4 curls around it, warmth relights core; 5 sleeps in amber glow, rain softens.";

const CHAR_LIMIT = 1000;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1-${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY || ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace or carry edge whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
// Every lock and workflow stage must be present: character, lantern,
// set, style, prompt flags, both generators, sound lock, five scenes.
for (const token of [
  "LOCK Milo:",
  "head 1/3 body",
  "LANTERN:",
  "SET:",
  "--cref [sheet] --cw 80 --sref [master] --ar 16:9 --v 6.1 --seed 4217",
  "Midjourney",
  "Runway Gen-4 I2V 5s/scene",
  "CapCut 24fps",
  "SOUND LOCK:",
  "120Hz",
  "SCENES: 1",
  "5 sleeps in amber glow",
]) {
  if (!ENTRY.includes(token)) {
    reject(`entry is missing a required formula element: ${token}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
