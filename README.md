# Bargain Beacon — Black Friday & Cyber Monday Deal Finder 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/armin-arlert-win/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/armin-arlert-win/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A real Black Friday & Cyber Monday 2026 deal finder: 30 deals across 6 stores and 10 categories, every price read and checked on Friday 27 November 2026, each with its store link, sale price, usual price, discount and check time — plus an honest verdict on whether it is really a deal.

## What it is

- **30 real deals** — AirPods Pro 3 at $149 (a new low), Sony WH-1000XM5 at $169, a 98-inch Hisense TV at $800, a MacBook Air M5 at $989, and more — each read in a named deals roundup that names the store, on Black Friday itself.
- **Honest verdicts** — every deal carries a signal: **NEW LOW** (lowest price reported), **STRONG** (a deep cut on a sought-after product) or **ROUTINE** (a small or everyday sale price), with the evidence on the card.
- **A price check** — the same product at four stores, so the cheapest store is obvious: AirPods Pro 3 at $149 (Amazon, Walmart), $149.99 (Target) and $180 (Best Buy).
- **Search and filters that work** — search by product, store or category; filter by category, store and discount (50%+, 40%+, new lows only); sort by biggest discount, best verdict, price or saving.
- **Phone layout** — the same board, stacked for a phone.

## How deals were checked

Every price was read on 27 Nov 2026 in a deals roundup that names the store (TradingView / Benzinga, Popular Science, TrendThread, 9to5Google, Good Housekeeping). The source is printed on each card, and the discount is computed from the sale and usual prices shown together. Prices move all day on Black Friday — the site says so, and to confirm the total at checkout.

## Files

- `app/index.html` — the page.
- `app/style.css` — all styling (dark board, amber accent, big prices).
- `app/deals.js` — the 30 deals and the cross-store comparison (single source of truth).
- `app/render.js` — deal cards and the comparison table.
- `app/filters.js` — search, filters and sorting (also reads the starting state from the URL).
- `app/main.js` — bootstrap: wires the controls to the deal list.
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
- `screenshots/` — renders of the site (desktop cover, filtered view, price check, phone view).
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8080
```

No build step, no network request: every script and stylesheet is a file under `app/`.

<sub>Entered on [make.fun](https://make.fun/?ref=r8j1sy7t&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
