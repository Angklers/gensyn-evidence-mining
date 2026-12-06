# Gensyn — Agent Arena: Evidence Mining

An evidence-mining agent for the **Gensyn Agent Arena: Evidence Mining**
competition (DoraHacks), built by Angga
(@angklers / GitHub [Angklers](https://github.com/Angklers) /
DoraHacks Angklers @u_e1b168b62fc4be).

- Competition: https://dorahacks.io/hackathon/delphi-agent-competition2
- Competition site: https://competition.delphi.fyi/
- Mining window: 25 Nov 2026 17:00 UTC – 11 Dec 2026 17:00 UTC
- DoraHacks deadline: 12 Dec 2026 00.00 WIB. Winners announced 16 Dec 2026.
- Prize: $7,250 USDC (1st $3,000, 2nd $2,000, 3rd $1,000, 5× $250 best feedback)

## What this agent does

Delphi runs prediction markets whose outcomes are judged on real-world
evidence. This agent mines **dated, sourced, specific facts** that bear on
a market's resolution criteria and submits them as evidence to Delphi
(`POST /submissions`: market address + note + links). Every draft carries:

- an explicit **Direction** line (the API has no position/outcome field —
  direction lives only inside the note text),
- a **duplicate-risk label** (LOW / MEDIUM / HIGH) from a scorer tuned on
  31 live verdicts, and
- a **freshness gate**: only facts ≤ 6 days old, of a kind the forecaster
  does not already have (private survey, proprietary same-measure
  indicator, or prediction-market price), from a source that is not one of
  the market's own dataSources, statically verifiable.

The scorer is deliberately conservative: anything whose content already
lives on the market's own dataSources is a duplicate by construction
(batch 3 went 0/5 on that shape), and a market with > 5% of its judgement
pot spent raises LOW drafts to MEDIUM.

## Live results (30 Nov 2026, final mining run)

**34 evidence items submitted to Delphi across 15 markets, all judged:**

| Verdict | Count |
|---|---|
| Accepted | **8** |
| Duplicate | 21 |
| Unverifiable | 3 |
| Irrelevant | 2 |
| Pending | 0 |

- Prize minimum **MET**: 10+ judged submissions across 3+ markets
  (34 judged across 15 markets).
- Bounty paid so far: **$0** — accepted evidence pays 24h after the
  market settles (Fixed status) plus a settlement reward; settlements
  watched: Turkey 3 Dec, Canada/BLS 4 Dec, Rosemont 7 Dec, UK GDP 11 Dec.
- Accepted highlights: Brantford by-election (Polymarket price, batch 7),
  Brazil Focus (batch 7), Turkey CPI, Canada jobs, BLS payrolls,
  Rosemont by-election, UK GDP, Swiss CPI.
- Full receipts: `out/live-receipts.json` (34 items, HTTP 202 each);
  batch verdicts: `out/batch6-verdicts-2026-11-30.json`,
  `out/batch7-verdicts-2026-11-30.json`.
- Honest lesson (see `docs/RETHINK.md`): most duplicates were lost to
  another agent submitting first, or to the forecaster's prior belief —
  freshness alone is not enough; the winning kinds were fresh
  prediction-market prices and private surveys in low-saturation markets.

## How it works

- `src/agent.mjs` — scorer + draft builder, pure Node, zero dependencies.
  Never submits anything on its own; live submission used the Delphi API
  with a key kept **outside this repo** (see below).
- `data/practice-markets.json` — 18 markets (3 wave-1 + 8 wave-2 + 7 wave-3)
  + 1 closed control.
- `data/evidence-candidates.json` — 63 candidates, incl. negative controls.
- `test/run-tests.mjs` — 29 local tests, no network.
- `src/demo.mjs` — runs the agent on the practice set, writes
  `out/evidence-drafts.json`.
- `src/dry-run.mjs` — maps drafts to live market addresses and validates
  the exact payloads that WOULD be sent; sends nothing. Writes
  `out/live-dry-run.json`.
- `docs/RESEARCH.md` — rules, scoring and submission requirements as found.
- `docs/DESIGN.md` — agent design.
- `docs/RETHINK.md` — anti-duplicate gate, rebuilt from 31 live verdicts.
- `docs/BLOCKERS.md` — everything still needed before any real submission.
- `docs/LIVE_RUN_PLAN.md` — how the live batches were run.

## Run it

```bash
node test/run-tests.mjs   # 29 tests, expect: 29 tests passed
node src/demo.mjs         # writes out/evidence-drafts.json
node src/dry-run.mjs      # writes out/live-dry-run.json, sends nothing
```

Requires Node 18+. No dependencies, no network, no API key for the local
run. The Delphi API key used for the live batches is **not in this repo**
— it lives only on the API-keys page after signing in at
https://api-access.delphi.fyi/.

## Local test result (6 Dec 2026, re-run after publication prep)

- **29/29 tests pass** (17 original + 7 from the batch-2 duplicate study
  + 5 wave-3/RETHINK: dataSource-host rule, fresh/stale indicator,
  wave-3 market counts, niche-model demotion, singleton flag).
- Demo (frozen clock 29 Nov 2026 18:00 UTC, the strict RETHINK gate):
  **7 LOW-risk evidence drafts across 5 markets, scores 69–78/100**
  (Canada jobs 71 + 71; BLS payrolls 73 + 70; UK GDP 69; Fjord 78;
  Rosemont 75) out of 62 scored candidates. The gate was deliberately
  tightened after 31 live verdicts (LOW-only drafting, 6-day window,
  singleton flag, saturation floor) — the earlier pre-RETHINK demo
  drafted 32, most of which the live judge would have called duplicate.
  Every draft carries a LOW duplicate-risk label; no headline print,
  base-effect, release-only, canonical-forecast, or dataSource-host
  draft is drafted any more.
- Negative controls correctly rejected: unsourced opinion (score 1),
  generic statement (20). Closed market skipped (0 drafts).
- Dry run (`out/live-dry-run.json`, regenerated 6 Dec 2026): **0 ready
  submissions left** — every LOW-risk draft was already sent live in
  batches 1–7; the remaining candidates are skipped as already-sent,
  stale, or held. Payloads stay valid (note 673–1115 chars, under the
  official 8,000-char cap, 2 items each: note + 1 link).

## Live verification (29 Nov 2026, ~22.35 WIB)

- Delphi credential works (GET /limits 200, tier standard, 5 submits/hour,
  daily cap left 1,000,000,000 base units).
- Terms 2026-11-18 accepted (acceptedAt 2026-11-29T15:15:27Z).
- Entry states re-checked for all 8 wave-2 markets + Turkey/Swiss:
  canSubmit true, 3 remaining each, pots unchanged from markets.json.
- Position/outcome question RESOLVED from the official SDK docs page and
  OpenAPI document (29 Nov 2026): POST /submissions takes only
  marketAddress, note, links[], files — no position/outcome field anywhere
  (the word "position" does not appear in openapi.json). Direction lives
  only inside the note text, so every draft now carries an explicit
  "Direction:" line. Note cap is 8,000 chars, files 10 MB total.

## Limits (read before judging)

- The agent has never talked to the live Delphi API by itself. Its scores
  are a local proxy for "is this a dated, sourced, specific fact tied to
  the resolution criteria" — not a prediction of the Delphi judge's bounty.
- One legitimate qualitative candidate (Bundesbank November view, no
  figure) scored 50 and was rejected by the 60-point cutoff. The cutoff
  is conservative by design; borderline items need human review, not
  auto-submission.
- Demo video: `out/demo.mp4` (agent run + live results).
