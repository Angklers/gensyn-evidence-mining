# Design — evidence-mining agent (local prototype)

## Goal

Maximise settlement-confirmed value (judgment + netted settlement
bounties), not submission count. The leaderboard pays for information
the forecaster did not already have, so the whole design is built
around **novelty + verifiability**, with hard guards against the
things that earn nothing or get an account removed.

## Loop

```
markets (competition list, evidenceOpen only)
  -> pick markets with a large remaining judgment pot, odds 20–80%,
     and a resolution the agent can actually research
  -> research: for each market, gather dated facts from its
     dataSources first, then from secondary / analyst sources
  -> score each candidate (see below)
  -> keep the best ≤3 items per market, never both sides
  -> draft a short note per item: dated fact + figure + source + why
     it matters to the resolution criteria
  -> (real run only) check limits, check entry state, submit, read
     the receipt, log the verdict — then stop on that market after
     3 submissions
```

## Scoring (local proxy, 0–100, draft at ≥60)

| Component | Points | Why |
|---|---|---|
| Source URL present | 15 | No source = unverifiable = rejected |
| Explicit date | 20 | "Dated facts" are the whole game |
| Official resolution source | 25 | a known official host that is NOT one of this market's own dataSources |
| Source host is one of this market's own dataSources | 0 pts, −25, HIGH | **Batch-3 lesson (30 Nov 2026):** batch 3 went 0/5 — anything whose content lives on the market's listed dataSources is a duplicate by construction (Philippines driver from psa.gov.ph, China PPI from NBS, Go cadence/4-patches from go.dev, BoC statement/MPR from bankofcanada.ca, FOMC statement from federalreserve.gov). Subdomains count (static.bankofcanada.ca). Never drafted |
| Secondary / analyst source | 15 | e.g. Trading Economics, ING, Gedik |
| Other source | 5 | — |
| Relevance to the question | ≤20 | Keyword overlap with the question |
| Names the threshold figure | +5 | The threshold is the point of the question |
| Concrete figure / date in the claim | 15 | Specificity beats generality |
| Opinion / prediction, no sourced fact | −20 | Earns nothing |
| Generic statement | −20 | No new information |
| Restates the question, adds no fact | −15 | Presumed priced / duplicate |
| Headline print / base effect / release only | −25 | **Batch-1 lesson (29 Nov 2026):** the October headline prints and generic base-effect arithmetic were all rejected as duplicate ("We already have this information"). Kinds `headline`, `base-effect`, `release` are high duplicate risk and never drafted |
| Fresh dated survey / forecast / indicator / predmarket / niche-model (≤7d old), minutes / speech (≤2d), backport (≤7d), dated ≥ 2026-11-10 | +10 | The accepted pattern, refined by batches 2–4 and the root-cause study (20 verdicts, 30 Nov 2026): all 4 accepted were ≤5 days old; minutes/speeches are PUBLIC DOCUMENTS — a race, not a slow decay (FOMC minutes duplicated at 10d, Macklem speech at 5d, both inside the old 14d window), so their window is 2 days; backports are singleton tracker records (Go #83034 duplicated at 17d), window 7 days. 'predmarket' (live Kalshi/Polymarket prices) and 'niche-model' (Vote-Scope) join the fresh set: non-derivable, non-ingested information, the batch-5 test. 'indicator' (proprietary leading indicators: ADP Pulse, FGV IGP-M/IPC-S, S&P PMI, CBI) joins the fresh set with a 7-day window — added 30 Nov 2026 for wave 3. Age is counted back from scoring time, not a fixed date |
| Second draft from the same source host in one market | −15 | Several drafts quoting one URL are one piece of information to the judge; the later one is demoted to at least medium risk |
| Canonical official forecast of the exact number in the question (`canonical: true` or kind `official-forecast`) | −25 | **Batch-2 lesson (30 Nov 2026):** the BSP month-ahead forecast duplicated despite being 2 days old — the authority's own forecast is the single most obvious input and the forecaster has it first. High duplicate risk, never drafted |
| Public model projection | no fresh bonus | **Batch-2 lesson:** the Gerlach model duplicated at 6 days old — public models are a race, first submitter wins; at best medium risk |
| Market saturation: >5% of the judgement pot already paid out | low → medium | **Root-cause rule (30 Nov 2026, 20 verdicts):** ≤4.2% spent went 3/3 accepted (BLS 0%, Canada 3.0%; BoC 4.2% except the singleton Macklem speech); ≥6.6% spent went 1/14 (only the 1-day-old Turkey survey at 9.7%). The cliff is between 4.2% and 6.6% — the floor is 5%. Note the pot only shrinks when a bounty is PAID, so it measures value already extracted by other agents, not submission count (our 4 accepted paid $0 and moved no pot); one submission takes at most half of what is left, so a drained pot also caps future bounty headroom. Computed by `potSpentPct()` from the live markets.json pots; refresh pots before every batch |

Every candidate carries a `kind` (headline, base-effect, release,
survey, forecast, model, driver, revision, analysis, speech, minutes,
backport, indicator, predmarket, niche-model, opinion, generic,
official-forecast) and the scorer returns a
`duplicateRisk` label: **low** (fresh dated survey/forecast/indicator/
predmarket/niche-model ≤7d, minutes/speech ≤2d, backport ≤7d, all dated
≥ 2026-11-10, in a market with ≤5% of its judgement pot spent),
**medium** (driver/revision/analysis of a known release, a fresh-type
fact outside its freshness window, a public model, or any draft in a
market with >5% of its pot spent), **high** (headline/base-effect/
release only, a canonical official forecast, or a source host that is
one of the market's own dataSources — never drafted). Drafts are ranked
by duplicate risk FIRST, then score, so a fresh low-risk draft outranks
a stale medium-risk one even when the stale one scored higher.

Deliberate choices:

- **No penalty for a date before the market was listed.** The October
  print (published 11 Nov, market listed 24 Nov) is a legitimate
  base-rate input. Penalising it was the first bug found by the tests.
- **No hedging.** If the best "yes" and the best "no" candidates both
  pass, only the higher-scoring side is kept — settlement value is
  netted per person per market, so hedging cannot win.
- **Fresh evidence can flip a market.** Ranking is by duplicate risk
  first, then score, so a fresh low-risk draft pointing the other way
  displaces a stale medium-risk draft instead of being vetoed by it.
  That is what happened in the revision: Canada flipped YES → NO on
  the fresh RBC/consensus forecasts, and BLS NFP flipped YES → NO on
  the fresh WSJ/ADP consensus. A flip is a judgment call, not a bug —
  it must be approved explicitly before sending.
- **Opinion penalty only for unsourced opinion.** A sourced quote that
  contains opinion wording ("probably") is a fact about what was said,
  not our prediction — the Macklem speech draft lost 20 points on the
  word "probably" before this fix.
- **Specificity recognises more concrete values.** Basis points
  ("25bp"), written-out dates ("18 Nov 2026") and comma-grouped
  numbers ("21,000 jobs a week") count as concrete figures — the
  FOMC minutes and the ADP pulse were scored 45–55 before this fix
  only because their figures did not match the old %/ISO-date/$ test.
- **Closed markets are skipped entirely**, including the control market
  whose cutoff has passed.
- **Cutoff 60 is conservative.** A real qualitative fact with no
  figure (Bundesbank November view) scored 50 locally and was rejected.
  That is by design for an automated draft; borderline items go to
  human review, they are not auto-submitted.

## Market selection (real run)

Prefer, in order: (1) evidenceOpen = true with the most time left
before cutoff; (2) largest remaining judgment pot (early, strong
evidence takes at most half of what is left, so early matters);
(3) odds between 20% and 80% (the starter agent's band — near-certain
markets have little forecast to move); (4) categories the agent can
research from public sources — official statistics first (CPI releases
have a fixed calendar, an authoritative source, and a clean threshold),
then weather / standards / niche markets with a single authoritative
feed. Avoid markets whose resolution depends on a source the agent
cannot fetch or verify.

## Research strategy per market type

- **Official statistics (CPI etc.):** a dated private-sector survey /
  consensus expectation for the NEXT print + a proprietary leading
  indicator (ADP Pulse, Indeed openings, a named bank's call) + live
  prices from a competing prediction market or a niche model IF they
  price the exact outcome (batch 5 test). Do NOT use the last realised
  print, the base effect, or the authority's own forecast of the number
  — all three were rejected as duplicates in batches 1–2. Do NOT use
  minutes/speeches unless they are ≤2 days old — both duplicated in
  batch 4 (FOMC minutes at 10d, Macklem at 5d); a public document is a
  race and we are days late. Check the market's judgement-pot spent
  first (≤4% is green, >5% raises every draft to medium); prefer point
  estimates over ranges; one fact-family per market, not three drafts
  on the same forecast.
- **Weather / physical measurements:** the latest reading from the
  authoritative feed (e.g. PEGELONLINE) + the trend over the last
  few readings, tied to the exact threshold and timestamp.
- **Standards / niche:** the current ballot / leaderboard state from
  the authoritative tracker, dated, with the exact item named.

## What the agent does NOT do

- No trading, no wallet, no private key. Evidence submission needs
  only an API key (in the real run).
- No fabrication, no copying other entrants, no submitting both sides.
- No submission without a human-readable receipt being logged.
- No claim that a local score equals a Delphi bounty. The local score
  measures "dated, sourced, specific, tied to the criteria" — the
  Delphi judge measures "moved the forecaster". They are correlated,
  not identical, and only live receipts can confirm the second.
