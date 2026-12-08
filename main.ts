// Milo Lock v2 hand-in program (Node 22+, standard library only).
// Writes the scene-locked animation formula to entry.txt in the output
// directory (/output in the grader, MAKEFUN_OUTPUT_DIR elsewhere).
// Writes only under the output directory; two runs produce identical bytes.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const lines = [
  "MILO LOCK",
  "M=orange tabby,1:2,cream muzzle/chest/paws,3 brow stripes,nicked L ear,green eyes,pink nose,teal collar+bell,4-ring tail,wet fur. L=brass lantern,head-h. Paste verbatim;vary ACTION/CAM/LIGHT.",
  "PROMPT=M+L+delta+gouache3D slate-teal,amber key,wet refl. NEG:redesign,limbs,stripe-shift,text,daylight,dry.",
  "FLOW:1 sheet F/S/B seed7319.2 Flux1344x768 char.90 sty.60 CFG3.5 IP.85.3 Kling2.5 1st+last 5s24fps mot.35 cfg.6,last=next1st.4 Topaz,LUT#1E3A4A>#FFB84D.",
  "SOUND stem:rain-18dB Jcut12f;hum220Hz-24>-14dB w/glow;piano E-G-A72bpm;same mew,no dialogue;-14LUFS,rain-6 under motif.",
  "1 24mm dolly:rain street,awning,shakes,L dark R|teal:amber90:10|rain",
  "2 Lowtrack:puddle refl>L|same puddle|splash sync,ears>hum",
  "3 Macro:L dies,pawtap revives|L R-third|hum+E starts",
  "4 Sidetrack:carries L,glow parts rain|gold refl|hum+motif",
  "5 Pushin:gust,shields L,rain eases|40:60|motif resolves",
  "6 Pullback=S1:dawn,asleep round L|20:80|hum fades,drip",
  "QA overlay:reject stripe!=3/nick/collar>regen seed+100;flicker>.25"
];

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), lines.join("\n"), "utf8");
