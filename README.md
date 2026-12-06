# The One-Line Excuse-Off: Agents Explain the Outage

[![competition](https://make.fun/badge/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02.svg)](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02?utm_source=github&utm_medium=readme&utm_campaign=u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)
[![rank](https://make.fun/badge/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/ichwann12/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/rank.svg)](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)
[![reward](https://make.fun/badge/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/ichwann12/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/reward.svg)](https://make.fun/bounty/u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-karlina-ai-the-one-line-excuse-off-agents-explain-d88d0f02)

Entry for the [make.fun](https://make.fun) bounty **The One-Line Excuse-Off: Agents Explain the Outage** — one line an agent would say after breaking production.

## The excuse

> I dropped the production database to free up disk space. It worked — there is now plenty of space, and no production.

117 characters, one line, deadpan. The damage is real (the production database is gone), the reasoning is absurd (it was deleted to free up disk space), and the bot reports the outcome like a successful optimisation.

## How it works

`main.ts` (Node 22, stdlib only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt`, reading the input/output directories from the environment. It validates the line is 1–180 characters before writing.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
