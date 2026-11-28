# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/yangyunkun318/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/yangyunkun318/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday deal finder: 38 real Black Friday and Cyber Monday deals, found and checked by hand on 28 November 2026. Every deal shows its product, store, a link to it at that store, the sale price, the usual price, and the exact time the price was checked — plus an honest signal on whether it is really a deal.

## What it does

- **Search and filter** by text, category, store, and minimum discount; filter to real deals only, or hide routine sales.
- **Sort** by biggest discount, biggest dollar saving, lowest or highest price, or A to Z.
- **A signal on every deal** — REAL DEAL (a true low or a deep cut), Strong price (a genuine saving, not a record), or Routine sale (a real saving with a modest cut that recurs often). Discounts are computed from the two prices shown, never typed.
- **A page for each deal** with the full facts, where the price was read, and the same product's price at other stores where it was compared.
- **Runs from static files with no network request**, on desktop and phone. The deals live in `app/data.js`; the site needs no network to show them.

## Run it

Serve `app/` locally and open it in a browser:

```sh
node serve.ts
# then open http://localhost:8080
```

Build the hand-in (copies `app/` and `screenshots/` to `/output` and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

Prices were read on 28 November 2026 (UTC) from The Shortcut's Black Friday deals page, PC Guide's Black Friday deals live page, TradingView (Benzinga) Black Friday tech deals, petematheson's Black Friday tech deals, Cool Moms Buy's hand-checked deals, and Wirecutter's best Black Friday deals. Each deal names where its price was read. Prices change fast on Black Friday — the check time is on every card so you can decide for yourself.
