# Test results

Real local run, Node v24.22.1, 2026-12-09.

## Run

Command: `MAKEFUN_OUTPUT_DIR=/tmp/out-milo-final node main.ts`

Output (stdout, exit 0):

```
LOCK Milo: round orange tabby, head 1/3 body, cream muzzle/belly, green eyes, torn left ear, teal scarf, brass bell; ref sheet+street master every prompt. LANTERN: brass hexagonal, frosted glass. SET: awning L, drain R, cobbles. STYLE: 2D watercolor, indigo rain, amber lantern light only, 16:9, eye-level, no text. PROMPT: '[master] [Milo lock], brass hexagonal lantern, [action], awning L, drain R, rain, puddle reflections, indigo+amber, watercolor --cref [sheet] --cw 80 --sref [master] --ar 16:9 --v 6.1 --seed 4217'. WORKFLOW: Midjourney 5 stills, reroll ear/scarf/lantern drift > Runway Gen-4 I2V 5s/scene '[action]; slow push-in; rain falls', reject morphing > CapCut 24fps, match poses. SOUND LOCK: one rain bed -18dB, 3-note piano/scene, hum 120Hz -30dB>-24dB lit, bell/cut, no voice. SCENES: 1 Milo under awning, sees dark lantern; 2 rain rolls it to drain, Milo chases; 3 stops it, paws glass, spark dies; 4 curls around it, warmth relights core; 5 sleeps in amber glow, rain softens.
```

- Exit code 0, zero errors.
- `cmp` of the written `entry.txt` against the repo `entry.txt`:
  identical.
- Python check of the written file: 996 characters, 996 UTF-8 bytes
  (pure ASCII, so the cap holds under either counting), 1 line, no
  trailing newline (gate: 1000 characters).
- `.makefun/owner.json`: 58 bytes, wallet
  `G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod`.
- `README.md` contains 3 live make.fun badges (bounty, rank, reward).
- Package files: `.makefun/owner.json`, `LICENSE`, `README.md`,
  `entry.txt`, `main.ts`, `TEST_RESULTS.md`.

## Validation inside main.ts

The entrypoint rejects, before writing anything: length outside
1–1000 characters, any line break, edge/only whitespace, double
spaces, and any missing element (character/lantern/set locks, prompt
flags, Midjourney/Runway/CapCut stages, sound lock, scenes 1 and 5).
After writing, it reads `entry.txt` back and fails if the round-trip
differs.
