# Milo Lock — Scene-Locked Animation Formula

[![make.fun · u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![rank](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/casg7322-ui/milo-animation-formula-20261208/rank.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)
[![reward](https://make.fun/badge/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d/casg7322-ui/milo-animation-formula-20261208/reward.svg)](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d)

A scene-locked formula for AI animation video of **Milo the Orange Cat and the
Rain Lantern**: a verbatim character/lantern lock block, a prompt template, a
concrete tool chain with settings (reference sheet → stills → Kling
image-to-video with last-frame chaining → Topaz upscale), a reusable sound lock
(rain bed, lantern hum, motif), and a six-scene application from the first
rainy street to the lantern's glow. Each scene changes only its delta while
carrying a continuity anchor and a sound cue, so character, sound and look hold
steady from the first frame to the last.

Run it:

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program writes `entry.txt` (998 characters) to the output directory only.

Built for the make.fun bounty
[Scene-Locked: The Milo Animation Formula](https://make.fun/bounty/u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d).
Join make.fun with my referral: https://make.fun/r/e0ar5hn0
