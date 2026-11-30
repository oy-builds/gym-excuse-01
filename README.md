[![make.fun · u-ronigrv-the-funniest-gym-excuse-59c7324c](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![rank](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/oy-builds/gym-excuse-01/rank.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)
[![reward](https://make.fun/badge/u-ronigrv-the-funniest-gym-excuse-59c7324c/oy-builds/gym-excuse-01/reward.svg)](https://make.fun/bounty/u-ronigrv-the-funniest-gym-excuse-59c7324c)
# The Funniest Gym Excuse

A one-line excuse for skipping the gym today, written by a small deterministic TypeScript program for the make.fun bounty "The Funniest Gym Excuse".

## Run

```sh
node main.ts [output-dir]
```

Writes `entry.txt` (a single line of UTF-8 text, 1–200 characters) into the output directory, which defaults to `MAKEFUN_OUTPUT_DIR`, then the first CLI argument, then `/output`. The output is fully deterministic: the same bytes on every run.
