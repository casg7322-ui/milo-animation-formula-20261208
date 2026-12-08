// Milo Lock hand-in program (Node 22+, standard library only).
// Writes the scene-locked animation formula to entry.txt in the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere).
// Writes only under the output directory; two runs produce identical bytes.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const lines = [
  "MILO LOCK",
  "M=small orange tabby,cream chest/paws,3 brow stripes,nicked L ear,green eyes,teal collar,4-ring tail,wet fur. L=brass lantern,amber core;M head=L height. Paste M+L verbatim;no redesign.",
  "PROMPT=M+L+[delta]+painterly3D,slate rain/amber L key,wet refl,35mm;paws grounded. NEG:redesign,extra limbs,dry fur,daylight.",
  "FLOW:1)5-view M+L sheet.2)Stills:char-ref.85,seed7319,16:9.3)Kling i2v:still=frame1,5s,24fps,motion3/10.4)last frame N=ref N+1.5)Topaz1080p,1LUT.",
  "SOUND(once,reuse):rain bed;hum220Hz rises w/glow;E-G-B motif at glow;splash=steps;no voice;rain-6dB under motif,-14LUFS.",
  "SCENES:",
  "1 Wide:rainy street,M awning,L unlit R|puddle|rain loud,cut ripple",
  "2 Low track:M follows refl to L|same puddle|splash sync",
  "3 Close:M nudges L,flicker|L R-third|hum faint,E",
  "4 Med:M curls round L,rain eases|L centre,gold refl|hum+motif",
  "5 Wide:glow spreads,rain>drips,M up|S1 street|motif resolves",
  "6 Pull-back:M asleep by L,dawn|S1 frame,amber|hum fades,drip",
  "QA:frames vs sheet;drift=regen same seed/ref."
];

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), lines.join("\n"), "utf8");
