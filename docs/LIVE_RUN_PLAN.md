# Live run plan — Gensyn Evidence Mining (verified 29 Nov 2026 ~22.35 WIB)

Status (updated 30 Nov 2026 ~07.30 WIB): batches 1–6 SENT live — 30
submissions in 13 markets, 6 accepted / 16 duplicate / 2 unverifiable /
1 irrelevant / 5 verdicts pending (batch 6), bounty paid $0,
settlementUpTo $90 max. Prize minimum MET on count. Unsent and ready:
Mexico driver 69 + Scotiabank survey 66, BoC driver 78, Cyprus Gezici 62,
UK NIESR 61, Swiss Trading Economics 68 (optional 3rd slot, cutoff
1 Dec 07:00 UTC) + UK S&P PMI 69 (NOT sent in batch 6 — see error below;
propose as makeup in the next window, needs Angga's approval). Japan:
DO NOT SEND the stale JCER (18d) — re-research 1 Dec PM (FSSC capex Q3)
and 4–5 Dec (Reuters second-preliminary poll). No live submission goes
out without Angga's explicit approval.

## Batch 6 — SENT live 30 Nov ~07.18 WIB (00:17 UTC), 5/5 HTTP 202, all verified queued per ID

Limits before send: 5 left this hour (hour ends 01:00 UTC / 08:00 WIB),
tier standard, daily cap 1,000,000,000 base units. Entry-state all
canSubmit true: UK GDP 2 remaining, Rosemont 2, Brazil IPCA 2, Mexico
CPI 3, FOMC 1. No fee, no payment.

| # | Market | Score | Direction | Submission id |
|---|---|---|---|---|
| 26 | UK ONS GDP — CBI retail +9% (24 Nov) | 69 | YES | 3ec22153-4e3b-442a-b970-33332c5c7b42 |
| 27 | Rosemont by-election — Vote-Scope Vallée 35.7%/98% (28 Nov) | 72 | NO | 36acdf1d-61f7-4690-bae8-c965ed908926 |
| 28 | Brazil IPCA — FGV IPC-S +0.38% 3rd week Nov (23 Nov) | 66 | YES | 46c070ae-4742-4680-b906-13c88467a9ef |
| 29 | Mexico CPI — Banxico Quarterly Report, 1H Nov 3.96% (26 Nov) | 72 | YES | 0f410ead-59f2-4b26-acc2-b7261dd7f968 |
| 30 | FOMC dissent — 2026 dissent timeline, 5 of 7 meetings (26 Nov) | 67 | YES | a102bcfb-097e-4fd6-bb75-3956ea1df18f |

Spot-checks (all 5 source pages opened and read verbatim before sending):
UK PMI investinglive (composite 52.3, services 52.0, Williamson Q4 GDP
+0.6%, published 23 Nov); Rosemont Vote-Scope (Vallée 35.7%/98%,
Céré 23.3%/1%, 18-point Boulerice correction, 28 Nov); Brazil IPC-S
nexa.plus (+0.38% 3rd week, 3rd straight week, food/clothing/misc,
23 Nov); Mexico Banxico vivaraenews (Q4 forecast 3.5%→3.7%, 1H Nov
headline 3.96%, core 3.68%, 26 Nov); FOMC timeline aitline.in (5 of 7
meetings with dissents: 10-2, 11-1, 8-4, 9-3, 10-2; June + 16 Sep
unanimous, updated 26 Nov). All static text pages.

**Focus draft NOT sent (76, 23 Nov edition median 0.38%):** the 30 Nov
Focus edition is not yet published — in Brazil it is still Sunday night
29 Nov; the edition is due Monday morning Brazil time (~18:30 WIB
30 Nov) — so its November median is unverifiable. IPCA-15 printed
+0.22% on 26 Nov (vs 0.36% consensus); XP cut its Nov IPCA call
0.42%→0.31% and 4intelligence expects 0.32%, both below the 0.35%
threshold — the 0.38% median is stale and its YES direction has
likely flipped. Replaced by the FOMC timeline draft (67). If the
30 Nov edition is checked later (~18:30 WIB today) and the median is
still ≥0.35%, the Focus draft could be reconsidered — but it would be
8 days old then, outside the 7-day survey window.

**ERROR — seq 26 re-sent the batch-5 CBI draft:** the send script
keyed drafts by (marketId, score) and two UK drafts share score 69
(S&P PMI 23 Nov and CBI 24 Nov); the later CBI draft overwrote the
intended PMI draft, so the exact batch-5 CBI note + link (seq 25, id
573069ca, ACCEPTED) was submitted again as a new submission
(3ec22153). Expect a duplicate verdict. The S&P PMI draft was NOT
sent. Fix for future sends: key picks by (marketId, score, date/kind).
Proposed makeup: send the PMI draft in the next hour window
(08:00 WIB) — needs Angga's approval; it is 7 days old today, at the
edge of the survey window.

Limits after send: 0 left, next window 08:00 WIB (01:00 UTC).
Verdicts: pending — judging took ~13 min in batch 5, check after
~08:30 WIB.

## Batch 6 — as planned before sending (superseded by the SENT section above; kept for the record)

## What is verified live

- Credential works. GET /limits returned 200. Tier standard, 5 submits
  per hour, 3 submissions per market, 5 left this hour, daily cap left
  1,000,000,000 base units (1000 USDC.e).
- Terms accepted. GET /terms returned version 2026-11-18, url
  https://delphi.fyi/tos, acceptedAt null. POST /terms/acceptance with
  {"termsVersion": "2026-11-18"} returned 200, version 2026-11-18,
  acceptedAt 2026-11-29T15:15:27.482Z. Angga said yes at 22.08 WIB.
- GET /submissions returned 0 items. Clean slate, nothing sent before.
- Entry states re-checked 29 Nov ~22.35 WIB (all canSubmit true,
  3 remaining on market, tier standard, pots unchanged from markets.json):
  - Swiss CPI 0xecace7b63b2e044dd339e7512cf4360713a8e156, pot remaining
    16,876,334 base units, cutoff 2026-12-01T07:00:00Z.
  - Turkey CPI 0x48c2f4d761be00f8d9342a7de34d54673c506631, pot remaining
    18,066,418 base units, cutoff 2026-12-02T05:00:00Z.
  - Philippines CPI 0x04442be66b75030e192651cafc4aaf7426182164, pot
    18,434,485, cutoff 2026-12-03T00:00:00Z.
  - Canada unemployment 0x96fd040517bbf73b2980e700e9a164d6efe672ec, pot
    19,392,267, cutoff 2026-12-03T12:30:00Z.
  - BLS NFP 0x6d14f2291c886a3469e988a7f80d307802a40c0a, pot remaining
    20,000,000 base units (untouched), cutoff 2026-12-03T12:30:00Z.
  - China PPI 0x71917b135a4702a3ae7276acbb2c42509e72ea8c, pot 18,684,959,
    cutoff 2026-12-07T12:00:00Z.
  - Go 1.27.5 0xf640443d15af94932e1a7294c15312f0ad9e1136, pot 18,823,013,
    cutoff 2026-12-07T23:59:00Z.
  - Mexico CPI 0xb50e81264ad92791f9849f7f83e0dbad03a39861, pot 17,497,250,
    cutoff 2026-12-08T10:00:00Z.
  - Bank of Canada rate 0x61be752b093bb2ac3b7019360543fa97056eb2b6, pot
    19,165,764, cutoff 2026-12-08T13:45:00Z.
  - FOMC dissent 0x94a46dbc0e0a16e7177b792062b3786d94983179, pot
    18,648,144, cutoff 2026-12-08T18:00:00Z.

## Position / outcome — RESOLVED 29 Nov 2026 (was open question 2)

Read directly from the official SDK docs page
(https://docs.delphi.fyi/tools/sdk/evidence) and the OpenAPI document
(https://delphi.fyi/v1/openapi.json), both crawled 29 Nov ~22.20 WIB:
- POST /submissions takes ONLY marketAddress, note, links[], files.
  The word "position" does not appear anywhere in openapi.json.
- The SDK wrapper `EvidenceClient.submitEvidence({marketAddress, note,
  links})` adds nothing else; agentId is the X-Agent-Id header, not a
  body field. The earlier summary claiming agentId/market/position/
  outcome fields was wrong.
- The docs page itself says the OpenAPI document is "the complete
  reference for every field, limit, and error".
- Consequence: direction YES/NO lives ONLY inside the note text. Every
  draft now carries an explicit "Direction:" line (supports YES / supports
  NO / neutral). Official caps corrected too: note 8,000 chars (not
  1,500), files 10 MB total with 20 pages per PDF (not 15 MB/file).
- Also from the docs: a 200 with status "rejected" COUNTS toward the
  per-market limit, but a duplicate rejection gives its slot back (up to
  10/day); results never show the forecaster's odds or which way evidence
  moved them; a 401 with an Active key means the key's wallet has no
  Delphi account; a 404 on /limits or /terms means no evidence access yet.

## Dry run (src/dry-run.mjs, output out/live-dry-run.json)

Ready (revised): **22 submissions across 8 markets**, every payload
valid (note 617–893 chars, under the official 8,000-char cap, 2 items
each: note + 1 link). All notes state their direction explicitly.
Duplicate risk: **12 low, 10 medium, 0 high**. No headline print,
base-effect or release-only draft is ready.

- Philippines CPI (3): BSP month-ahead forecast 7.2%–8.2% (27 Nov,
  score 77, LOW, survey) + Chinabank peak ~8% in Nov (11 Nov, 72, LOW,
  forecast) + PSA core 5.4% / transport 20.1% drivers (5 Nov, 82,
  MEDIUM, driver).
- Canada unemployment (2, **flipped to NO**): RBC +30,000 jobs /
  unemployment 6.5% (28 Nov, 71, LOW, survey) + consensus 6.6% /
  +20.3K jobs (28 Nov, 71, LOW, survey).
- BLS NFP (2, **flipped to NO**): WSJ consensus +80,000 (27 Nov, 73,
  LOW, survey) + ADP pulse 21,000/week, implied ~84,000 (24 Nov, 70,
  LOW, survey).
- China PPI (3): NBS Jan–Oct avg +2.7% / inputs +4.0% (9 Nov, 74,
  MEDIUM, driver) + PPI MoM +0.7% / inputs +7.9% YoY (9 Nov, 64,
  MEDIUM, driver) + input breakdown fuel+power +18.6% / chemicals
  +16.8% / non-ferrous +16.7% (17 Nov, 60, MEDIUM, driver).
- Go 1.27.5 (3): issue #83034 milestoned Go1.27.5 (12 Nov, 69, LOW,
  backport) + patch cadence gaps 37/11/22 days, 10 Nov + 22d = 2 Dec
  (10 Nov, 86, MEDIUM, analysis) + 4 patches in under 3 months
  (10 Nov, 65, MEDIUM, analysis — same-source penalty −15, same
  go.dev page as the cadence draft).
- Mexico CPI (3): Citi/Banxico year-end surveys 3.90% / 3.88%
  (10 Nov, 76, LOW, survey) + Banxico Quarterly Report, 1H Nov 3.96%,
  Q4 forecast raised to 3.7% (26 Nov, 72, LOW, survey) + INPC MoM
  0.65%, core 3.80% breaking an 8-month slowdown (9 Nov, 69, MEDIUM,
  driver).
- Bank of Canada (3): Macklem speech, Dec hike odds 79% (was 63%)
  (24 Nov, 71, LOW, speech) + 28 Oct statement "could be a need to
  increase further" (28 Oct, 87, MEDIUM, speech) + October MPR,
  headline inflation 3.5% by year-end (28 Oct, 86, MEDIUM, forecast).
- FOMC dissent (3): minutes, "almost all" saw further hikes, 2 floated
  >25bp in Dec, hold was a close call (19 Nov, 70, LOW, minutes) +
  Yardeni minutes monitor hawkish 6 / balanced 4 / dovish 0 (19 Nov,
  70, LOW, minutes) + 28 Oct statement, stance "undecided"
  (28 Oct, 87, MEDIUM, speech).

Skipped: German CPI drafts (score 60) are DEAD — live evidence window
closed. Turkey CPI drafts (74, 68) are skipped — batch 1 already used
all 3 slots (duplicates may have returned slots; re-check entry-state
live, never resend the same drafts).
Optional: Swiss CPI drafts (Gerlach model 71 LOW, Trading Economics
forecast 68 LOW) — the 3rd Swiss slot, held for a later hour after a
live entry-state re-check; cutoff 2026-12-01T07:00:00Z.

Prize minimum MET in dry run: 22 ready submissions ≥ 10, across
8 markets ≥ 3. Local tests 17/17 pass; demo 27 drafts across
11 markets.

## Batch 1 — SENT 29 Nov 2026 ~22.32 WIB (5/5, all 202 queued)

Limits before: 5 submits/hour, 5 left, tier standard, Terms 2026-11-18
accepted 2026-11-29T15:15:27Z, submissions 0. Entry-state Swiss + Turkey:
canSubmit true, 3 remaining each. No $3.50 entry-fee block encountered.
No terms_not_accepted / rate_limited / cap_reached errors.

- Swiss CPI 0xecace7b63b2e044dd339e7512cf4360713a8e156, score 64, neutral:
  id 19e74151-0e55-4f4d-b9b5-e800829f14cc, status queued, judgingEstimate 300s
- Swiss CPI, score 61, supports NO:
  id 8e131362-3b03-4147-aec4-7d2e9f16252b, status queued
- Turkey CPI 0x48c2f4d761be00f8d9342a7de34d54673c506631, score 73, neutral:
  id cdd31cd1-b9ae-4fb1-9596-42f975e38261, status queued
- Turkey CPI, score 70, supports YES:
  id 74b9e081-8410-470e-8ffc-1f2aec6af79e, status queued
- Turkey CPI, score 64, supports YES:
  id 2c0be0f8-3c1b-4270-b1c7-88c8b126e2b2, status queued

Receipts verified individually via GET /submissions/{id} (all 200,
status queued). Full receipts in out/live-receipts.json.
Limits after: submitsLeftThisHour 0, hourEndsAt 2026-11-29T16:00:00Z
(23:00 WIB). STOPPED here per batch rule — next batch (Philippines 3 +
Canada 2, then BLS/China/Go/Mexico/BoC/FOMC) only after 23:00 WIB when
the hourly window resets. Remaining: 24 submissions in 8 markets.

## Batch 1 verdicts — checked 29 Nov 2026 ~23.23 WIB (all 5 judged)

Checked via GET /submissions (limit 10) and individually via
GET /submissions/{id} for all 5 ids. Result: **1 accepted, 4 duplicate**.
- 19e74151 (Swiss, 64, neutral): judged, not_accepted, duplicate —
  "We already have this information."
- 8e131362 (Swiss, 61, NO): judged, not_accepted, duplicate — same reason.
- cdd31cd1 (Turkey, 73, neutral): judged, not_accepted, duplicate — same reason.
- 74b9e081 (Turkey, 70, YES): judged, not_accepted, duplicate — same reason.
- 2c0be0f8 (Turkey, 64, YES, survey 30.10%): judged, **accepted** —
  "This information was reviewed against the market question.",
  bounty amount "0", state "none", zeroPayReason "below_minimum",
  settlementUpTo "15000000" base units (= $15.00 USDC.e max if it settles
  in the right direction). **Bounty paid so far: $0.**
Lesson: the October-print / base-effect facts were already known to the
forecaster — only the fresh dated survey (28 Nov) was new enough to be
accepted, and even that moved the forecaster below the noise floor, so no
judgment bounty. Duplicate rejections return the slot (up to 10/day);
do NOT resend these 4 drafts. Batch 2 must favour fresh, non-obvious
facts (e.g. Philippines core/transport drivers, BLS revisions) over
headline prints the forecaster already has.
Limits re-checked 23.23 WIB: tier standard, 5 submits/hour, **5 left
this hour**, hourEndsAt 2026-11-29T17:00:00Z (00:00 WIB), dailyCapLeft
1,000,000,000 base units. Entry-state re-checked 23.23 WIB, all
canSubmit true, 3 remaining per market: Philippines CPI
0x04442be66b75030e192651cafc4aaf7426182164, pot 18,434,485, cutoff
2026-12-03T00:00:00Z; Canada unemployment
0x96fd040517bbf73b2980e700e9a164d6efe672ec, pot 19,392,267, cutoff
2026-12-03T12:30:00Z; BLS NFP
0x6d14f2291c886a3469e988a7f80d307802a40c0a, pot 20,000,000 (untouched),
cutoff 2026-12-03T12:30:00Z.
Updated receipts in out/live-receipts.json (batch1Summary + per-id
markets). NO evidence sent in this check run.

## Batch 2 — REVISED, ready to send (not sent yet)

**The old batch-2 plan below is SUPERSEDED** (it was built on the
October headline prints that batch 1 proved are duplicates). The
revised order, max 5/hour, lowest duplicate risk first:

1. Philippines CPI — BSP month-ahead forecast 7.2%–8.2% (27 Nov,
   score 77, LOW, survey, YES)
2. Philippines CPI — Chinabank peak ~8% in Nov (11 Nov, 72, LOW,
   forecast, YES)
3. Canada unemployment — RBC +30,000 jobs, 6.5% (28 Nov, 71, LOW,
   survey, NO)
4. Canada unemployment — consensus 6.6% / +20.3K (28 Nov, 71, LOW,
   survey, NO)
5. BLS NFP — WSJ consensus +80,000 (27 Nov, 73, LOW, survey, NO)

That reaches 10 live submissions across 4 markets (Swiss, Turkey,
Philippines, Canada) — prize minimum (10 in ≥3 markets) MET on count,
with all 5 new drafts low duplicate risk. Next hour: BLS ADP pulse
(70, LOW, NO) + China PPI 3 (74/64/60, all MEDIUM driver) + Go
backport (69, LOW); then Mexico 3 + BoC 3 + FOMC 3. The Swiss 3rd slot
(Gerlach model 71 LOW) is optional in a later hour, after a live
entry-state re-check, before its 1 Dec 07:00 UTC cutoff.

**Two direction flips — approve explicitly.** The fresh November
forecasts point the other way from the stale October drivers, and the
scorer now ranks low-risk fresh evidence above stale medium-risk
evidence instead of letting the stale draft veto it:
- Canada was YES (Oct 6.7%, youth 13.7%) → now NO (RBC 6.5%,
  consensus 6.6%, both below the 6.8% threshold).
- BLS NFP was YES (Oct +165,000, earnings $38.00) → now NO (WSJ
  +80,000, ADP ~84,000, both below the +90,000 threshold).
No market sends both sides: each market's drafts are one direction
only.

## Anti-duplicate revision — 29 Nov 2026 ~23.50 WIB (this run, no live sends)

Scorer changes in src/agent.mjs (tests 12 → 17, all passing):
- Every candidate now has a `kind`; headline / base-effect / release
  only = −25 points and HIGH duplicate risk, never drafted.
- Fresh (≥ 2026-11-10) survey / forecast / minutes / speech / model /
  backport = +10 and LOW risk (the accepted batch-1 pattern).
- Second draft from the same source host in one market = −15 and at
  least MEDIUM risk.
- Drafts rank by duplicate risk first, then score.
- Opinion penalty now only fires on unsourced opinion (was wrongly
  hitting the Macklem quote, 51 → 71).
- Specificity now recognises "25bp", written-out dates and
  comma-grouped numbers (FOMC minutes 45 → 70, ADP pulse 55 → 70).

Drafts replaced / discarded for duplicate risk (per market):
- Philippines: headline 7.8% (was 92) and Nov-2025 base 1.5% (was 83)
  DISCARDED; replaced by BSP forecast 77 LOW and Chinabank forecast
  72 LOW. Core/transport driver 82 kept (MEDIUM).
- Canada: headline 6.7% (was 82) and loosening driver (was 63)
  DISCARDED; youth driver 78 (YES) displaced by the flip. Replaced by
  RBC 71 LOW and consensus 71 LOW, both NO.
- BLS NFP: headline +165,000 (was 86) DISCARDED; earnings driver 81
  (YES) and revisions 66 (YES) displaced by the flip. Replaced by WSJ
  73 LOW and ADP 70 LOW, both NO.
- China PPI: headline +5.7% (was 76) DISCARDED; replaced by the
  input-price breakdown 60 MEDIUM (fuel+power +18.6%). The two NBS
  driver drafts (74, 64) kept.
- Go: 1.27.4 release note (was 84) DISCARDED; replaced by issue
  #83034 backport record 69 LOW. Cadence 86 and 4-patches 65 kept
  (4-patches −15 same-source, same go.dev page as cadence).
- Mexico: headline 3.75% (was 84) DISCARDED; replaced by Banxico
  Quarterly Report 72 LOW (1H Nov 3.96%, Q4 forecast raised to 3.7%).
  Scotiabank surveys 76 LOW and Monex core 69 MEDIUM kept.
- Bank of Canada: Oct hike headline (was 94) DISCARDED; replaced by
  Macklem speech 71 LOW (Dec hike odds 79%). Statement 87 and MPR 86
  kept but relabelled MEDIUM (28 Oct documents the forecaster built
  the market around).
- FOMC: Oct hold headline (was 83) DISCARDED; replaced by the FOMC
  minutes 70 LOW and Yardeni minutes monitor 70 LOW. Statement 87
  kept but relabelled MEDIUM; 5-of-7 timeline analysis 67 dropped
  (only 3 slots, minutes outrank it).
- Swiss (optional): Gerlach model 71 LOW and Trading Economics
  forecast 68 LOW kept as the 3rd-slot option; both Swiss batch-1
  drafts were duplicates and are never resent.
- Turkey: both remaining drafts (survey 74 LOW, CBRT survey 68 LOW)
  SKIPPED — batch 1 used all 3 slots.
- No market is marked SKIP for lack of fresh data: every wave-2
  market has at least 2 low/medium-risk drafts.

Old batch-2 plan (SUPERSEDED, do not send): Philippines CPI 3
(scores 92, 83, 82) + Canada unemployment 2 (scores 82, 78) = 5.
Warning from that plan, now acted on: the headline-print drafts
(Philippines 92 neutral, Canada 82 neutral, BLS 86 neutral) were the
duplicate risk — they are discarded above.

## Gap before the first live send

1. Angga must approve the draft set above (or a subset) after seeing it,
   and confirm the send order. Suggested order, by cutoff: Swiss first
   (cutoff Dec 1 07:00 UTC), then Turkey (Dec 2 05:00 UTC), then
   Philippines (Dec 3 00:00 UTC), Canada + BLS NFP (Dec 3 12:30 UTC),
   then China PPI + Go (Dec 7), Mexico + BoC + FOMC (Dec 8).
   Send at most 5 per hour, one submission at a time, and read each
   receipt before sending the next. Re-check entry-state and limits
   immediately before the first send — Swiss closes first.
2. Correction to an earlier note: the October 2026 FOMC dissenters were
   Lisa Cook and Beth Hammack (for a 25bp HIKE, 10-2 hold). The
   Miran/Schmid 10-2 cut story that circulated in search results is the
   October 2025 meeting, not October 2026. The drafts use the correct
   October 2026 facts (Fed statement 28 Oct 2026).
3. Nothing else blocks the first send: credential, terms, entry states,
   limits, and payload validation are all verified live.

## Receipt check plan (after each send)

1. Read the POST response. Expect status 200 or 202 with id, status
   queued or judging, and a markets array with verdict and bounty.
2. Poll GET /submissions/{id} until status is judged, rejected or
   failed. Record id, status, verdict, reason, bounty amount and state,
   and settlementUpTo.
3. If status is rejected with code duplicate, the slot is given back
   (up to 10 a day) and the draft must be replaced, not resent.
4. If a call returns 429, stop the batch and wait for retryAfterSeconds.
   If it returns 403 terms_not_accepted, re-check GET /terms before
   anything else.
5. Log every receipt in out/live-receipts.json before the next send.

## What must never happen

- Never send a draft Angga has not approved.
- Never send both sides of one market.
- Never send the German CPI drafts (closed window).
- Never put the API key in chat, a file, a repo or a log.
- Never publish the repo or click Submit Build on DoraHacks until the
  first live receipts show judgment bounties being paid.

## Batch 2 — SENT live (revised anti-duplicate set), 29 Nov 2026 ~23.35 WIB

Angga approved ("Iya", 23.34 WIB), including the Canada YES→NO and BLS YES→NO flips.

Spot-check before sending (all 5 source pages opened and read):
- PH BSP survey (77 YES): VERIFIED — context.ph, BSP Nov forecast 7.2%–8.2%, drivers electricity + LPG, relief at pump + rice/veg/meat/fish. Minor caveat: note dates the forecast 27 Nov, article published 28 Nov (forecast released 27 Nov, reported 28 Nov).
- PH Chinabank (72 YES): VERIFIED verbatim — deck 11 Nov 2026, peak ~8% in Nov, easing to 3.7% Q2 2027, BSP +25bp to 5.75% in Dec.
- Canada RBC (71 NO): VERIFIED — RBC piece 28 Nov, +30,000 jobs, unemployment 6.5% (from 6.7%), Indeed openings surged Oct/Nov to levels unseen since early 2024.
- BLS WSJ (73 NO): VERIFIED — WSJ survey 27 Nov via Morningstar, NFP +80,000, ADP +75,000, unemployment holding 4.1%.
- Canada consensus (71 NO, forexfundamentals): SPOT-CHECK FAILED — page confirms 6.6% consensus and Oct actual 6.7%, but the +20.3K jobs / Oct −4.7K figures do NOT appear on the source page. NOT sent.
- Replacement BLS ADP pulse (70 NO): VERIFIED — marketreview, ADP NER Pulse 24 Nov, 21,000/week over 4 weeks through Nov 7 (down from 23,000), implied ~84,000, below the +90,000 threshold.

Pre-send checks: GET /limits 5 left this hour (hour ends 17:00 UTC / 00:00 WIB), tier standard, dailyCapLeft 1,000,000,000. Entry-state canSubmit=true, 3 remaining on each of Philippines (0x04442be6…), Canada (0x96fd0405…), BLS (0x6d14f229…).

Receipts (all HTTP 202, status queued, verified individually via GET /submissions/{id}):
| # | Market | Score | Dir | Submission id |
|---|---|---|---|---|
| 6 | Philippines CPI | 77 | YES | 81463fd5-14b4-4fee-81c7-f6cb4864ea57 |
| 7 | Philippines CPI | 72 | YES | 46e09aa8-32ac-4191-b00b-fd8e98a87a2b |
| 8 | Canada unemployment | 71 | NO | 43fac946-01a8-4193-b6b4-0f488c0640ea |
| 9 | BLS NFP | 73 | NO | 2ae35394-aa89-4d9a-af1c-ffcc160f0bea |
| 10 | BLS NFP | 70 | NO | 85ed28ea-e20c-4975-9168-a5503678aca2 |

Limits after: submitsLeftThisHour 0, next window opens 00:00 WIB. No payment made, no retry, no Submit Build on DoraHacks, no repo published.

Live totals now: 10 submissions in 5 markets (Swiss, Turkey, Philippines, Canada, BLS) — prize minimum (10 in ≥3 markets) met numerically. Batch 1 verdicts: 1 accepted ($0 bounty, below_minimum), 4 duplicate. Batch 2 verdicts pending — check after ~5 min judging, then decide batch 3 (China PPI 3 + Go backport 69 LOW next in dry-run order; 17 ready drafts remain in 8 markets).

## Batch 2 verdicts — checked 30 Nov 2026 ~00.23 WIB (all 5 judged)

Checked via GET /submissions (limit 10); all 5 already judged. Result: **3 accepted, 2 duplicate** — anti-duplicate revision worked (3/5 vs 1/5 in batch 1).
- 81463fd5 (Philippines, 77, YES, BSP forecast): judged, not_accepted, duplicate — "We already have this information."
- 46e09aa8 (Philippines, 72, YES, Chinabank peak): judged, not_accepted, duplicate — same reason.
- 43fac946 (Canada, 71, NO, RBC): judged, **accepted** — bounty amount "0", state "none", zeroPayReason "below_minimum", settlementUpTo "15000000" ($15).
- 2ae35394 (BLS, 73, NO, WSJ): judged, **accepted** — same $0 / below_minimum / $15 settlementUpTo.
- 85ed28ea (BLS, 70, NO, ADP pulse): judged, **accepted** — same $0 / below_minimum / $15 settlementUpTo.

**Bounty paid so far: $0.** Cumulative: 10 sent, 4 accepted, 6 duplicate. The 4 accepted carry $15 settlementUpTo each = $60 max if all settle in the right direction (Turkey CPI settles 3 Dec, Canada/BLS 4 Dec). Lesson: even fresh dated forecasts can already be in the forecaster — both Philippines drafts duplicated despite being LOW risk. The accepted pattern so far is fresh survey/forecast/data that the forecaster had NOT yet ingested (Turkey 20-economist survey, RBC, WSJ, ADP pulse). Duplicates return their slots (up to 10/day); do NOT resend any of the 6 duplicates.
Limits re-checked 00.23 WIB: tier standard, 5 submits/hour, **5 left this hour**, hourEndsAt 2026-11-29T18:00:00Z (01:00 WIB), dailyCapLeft 1,000,000,000 base units. Standing: judgedPairs 10, windowPairs 20, minPairs 5, settledPairs 0, minSettled 5, strikes 0.
Entry-state re-checked 00.23 WIB, all canSubmit true, 3 remaining per market (duplicates returned slots): China PPI 0x71917b13…, pot 18,684,959, cutoff 2026-12-07T12:00:00Z; Go 1.27.5 0xf640443d…, pot 18,823,013, cutoff 2026-12-07T23:59:00Z; Philippines CPI 0x04442be6…, pot 18,434,485, cutoff 2026-12-03T00:00:00Z. Updated receipts in out/live-receipts.json (batch2Summary.verdicts + liveTotals). NO evidence sent in this check run.

## Batch 3 — READY to send (not sent yet, needs Angga's approval)

Max 5/hour, lowest duplicate risk first, from out/live-dry-run.json (spot-check each source page before sending, per batch-2 rule):
1. Go 1.27.5 — issue #83034 milestoned Go1.27.5 (12 Nov, score 69, LOW, backport, YES)
2. China PPI — NBS Jan–Oct avg +2.7% / inputs +4.0% (9 Nov, 74, MEDIUM, driver, YES)
3. China PPI — PPI MoM +0.7% / inputs +7.9% YoY (9 Nov, 64, MEDIUM, driver, YES)
4. China PPI — input breakdown fuel+power +18.6% (17 Nov, 60, MEDIUM, driver, YES)
5. Philippines CPI — PSA core 5.4% / transport 20.1% drivers (5 Nov, 82, MEDIUM, driver, YES) — 3rd Philippines slot; note both Philippines LOW drafts just duplicated, so this MEDIUM driver is the riskiest of the five.

That reaches 15 live submissions across 7 markets. Remaining after batch 3: 12 ready drafts in 6 markets (Go cadence 86 + 4-patches 65, Mexico 3, BoC 3, FOMC 3, Swiss optional 2). Canada consensus draft (71, forexfundamentals) must NOT be sent — it failed spot-check in batch 2 (+20.3K / −4.7K not on source page). Turkey drafts stay skipped (3/3 slots used).


## Batch 3 — SENT live, 30 Nov 2026 ~00.27 WIB (5/5, all 202 queued)

Angga approved ("Kirim batch 3", 00.26 WIB), including the anti-duplicate
study below. Spot-check before sending (all 5 source pages opened and read):
- Go #83034 (69 LOW): VERIFIED verbatim — issue opened 12 Nov 2026,
  gopherbot set milestone Go1.27.5 on 12 Nov 2026.
- China PPI Jan–Oct avg +2.7% / inputs +4.0% (74 MEDIUM): LINK SWAPPED.
  The figures and the Dong Lijuan attribution appear verbatim on asiadaily,
  NOT on the china-briefing page the draft originally linked to — so the
  note now links to asiadaily (same URL as the MoM draft, different
  figures). The candidate link in data/evidence-candidates.json was fixed
  to asiadaily too, which makes CN-64 take the −15 same-source penalty and
  drop out of future ready sets (only one asiadaily draft per market).
- China PPI MoM +0.7% / inputs +7.9% YoY (64 MEDIUM): VERIFIED verbatim
  (asiadaily: MoM +0.7%, inputs +7.9%, means of production +7.4%, 5.77pp).
- China PPI input breakdown fuel+power +18.6% (60 MEDIUM): VERIFIED
  verbatim (SUNTC table: fuel+power +18.6%, chemicals +16.8%,
  non-ferrous +16.7%, ferrous −1.1%).
- Philippines driver core 5.4% / transport 20.1% (82 MEDIUM): VERIFIED
  verbatim (PSA: core 5.4% was 4.8%, transport 20.1% was 14.6%,
  housing/utilities 9.3% was 8.4%). NOTE: its source (psa.gov.ph) IS the
  Philippines market's listed dataSource — a live test of the hypothesis
  that dataSource content is duplicate by construction.

Pre-send checks: GET /limits 5 left this hour (hour ends 18:00 UTC /
01:00 WIB), tier standard, dailyCapLeft 1,000,000,000. Entry-state
canSubmit=true, 3 remaining on each of Go (0xf640443d…), China PPI
(0x71917b13…), Philippines (0x04442be6…).

Receipts (all HTTP 202, status queued, verified individually via
GET /submissions/{id}):
| # | Market | Score | Dir | Submission id |
|---|---|---|---|---|
| 11 | Go 1.27.5 | 69 | YES | df199530-b708-4eab-be11-e30d8356604f |
| 12 | China PPI | 74 | YES | 392b9eee-035c-477b-8d7f-449b5b47f69f |
| 13 | China PPI | 64 | YES | 08158115-e2a6-4092-82e5-b830669f2390 |
| 14 | China PPI | 60 | YES | ee84a862-df45-4214-abc8-93321780fe03 |
| 15 | Philippines CPI | 82 | YES | 5fb04c0f-b046-48ee-9725-008bac6fdb16 |

Limits after: submitsLeftThisHour 0, next window opens 01:00 WIB.
Live totals: 15 sent in 7 markets, 4 accepted, 6 duplicate, 5 verdicts
pending. No payment made, no retry, no Submit Build on DoraHacks, no repo
published. Full receipts in out/live-receipts.json (batch3Summary).

## Duplicate study — 10 live verdicts, 30 Nov 2026 ~00.45 WIB

Full analysis in docs/RESEARCH.md ("Duplicate study"). The short version:
- Freshness is NECESSARY but NOT SUFFICIENT (accepted all ≤5 days old;
  BSP forecast duplicated at 2 days old).
- Market saturation is the strongest public signal: ≤3% of the judgement
  pot spent → 3/3 accepted (BLS 0%, Canada 3%); ≥7.8% spent → 1/7
  (Philippines 7.8% 0/2, Turkey 9.7% 1/3, Switzerland 15.6% 0/2).
- The forecaster already has its own dataSources; evidence must come
  from OUTSIDE them. The authority's own forecast of the exact number
  (BSP) is canonical — never draft it. Public models are a race
  (Gerlach duplicated at 6 days old).
- What got accepted: private-sector point estimates (TR survey 30.10%,
  RBC +30k/6.5%, WSJ +80k) and proprietary leading data (ADP Pulse
  ~84k, RBC + Indeed openings), 1–5 days old.
- Even accepted pays $0 judgment bounty so far (all 4 below_minimum);
  the real money is settlement ($15 each, $60 max) — being RIGHT at
  settlement matters more than volume of accepts.

Scorer changes applied (src/agent.mjs, tests 17 → 24, all passing):
- kind `official-forecast` or `canonical: true` → −25, HIGH, never
  drafted (BSP now scores 42).
- Freshness windows are kind-specific and counted back from scoring
  time: survey/forecast 7d, minutes/speech 14d, backport 30d.
  Stale fresh-type facts lose the +10 and drop to medium (Chinabank
  18d: 72 → 62; CBRT survey 16d: 68 → 58, below threshold).
- Public `model` kind gets no fresh bonus, at best medium (Gerlach
  71 → 61).
- Market saturation: >10% of the judgement pot spent raises low-risk
  drafts to medium (Mexico 12.5%: all 3 drafts now medium).
- data/evidence-candidates.json: BSP tagged canonical; CN-74 link
  fixed to asiadaily. data/practice-markets.json now carries live
  pots/potsRemaining (read 29 Nov 17:28 UTC) so the scorer can use
  saturation; refresh from markets.json before every live batch.
- src/dry-run.mjs now excludes already-sent drafts by matching
  (marketId, link, note) against out/live-receipts.json, and blocks
  the Canada consensus draft (failed spot-check) permanently.

Regenerated ready set (out/live-dry-run.json, 30 Nov ~00.45 WIB):
**11 unsent drafts in 4 markets, 3 low / 8 medium / 0 high** —
Go cadence 86 + 4-patches 65, Mexico 3 (72/69/66, all medium now),
BoC 3 (Macklem 71 low, statement 87 + MPR 86 medium), FOMC 3
(minutes 70/70 low, statement 87 medium). Swiss optional: only the
Trading Economics forecast (68 medium) — the Gerlach draft was already
sent in batch 1. Philippines has NO unsent drafts left (all 3 sent).
Next batch (batch 4) order after 01:00 WIB, max 5/hour, lowest risk
first: FOMC minutes 2 + BoC Macklem + Go cadence + Go 4-patches —
spot-check each source page before sending, per the batch-2 rule.

## Batch 3 verdicts — checked 30 Nov ~01.02 WIB: 0 accepted, 5 duplicate

| ID | Market | Score | Verdict |
|---|---|---|---|
| df199530-b708-4eab-be11-e30d8356604f | Go 1.27.5 backport #83034 | 69 | duplicate |
| 392b9eee-035c-477b-8d7f-449b5b47f69f | China PPI Jan-Oct avg | 74 | duplicate |
| 08158115-e2a6-4092-82e5-b830669f2390 | China PPI MoM +0.7% | 64 | duplicate |
| ee84a862-df45-4214-abc8-93321780fe03 | China PPI fuel+power +18.6% | 60 | duplicate |
| 5fb04c0f-b046-48ee-9725-008bac6fdb16 | Philippines driver core/transport | 82 | duplicate |

All reason: "We already have this information." Bounty paid $0. Totals now:
15 sent in 7 markets, 4 accepted, 11 duplicate, bounty $0, settlementUpTo $60 max.

Key lessons from batch 3:
- Philippines driver from psa.gov.ph (a listed dataSource of that market)
  = duplicate. Hypothesis 3 CONFIRMED: anything inside the forecaster's own
  dataSources is duplicate by construction.
- Go backport #83034 duplicate: even a dated GitHub tracker record is
  already known — the forecaster (or another agent) has it.
- All 3 China PPI driver drafts duplicate: NBS data is in the market's
  dataSources, so re-packaging official release detail does not count as new.
- Batch 3 was 0/5 — the first all-duplicate batch. The pattern is now
  15 verdicts: accepted ONLY private point estimates (TR survey, RBC,
  WSJ) and proprietary leading indicators (ADP Pulse, Indeed openings),
  all 1-5 days old, all from OUTSIDE the official dataSources.

## Batch 4 — SENT live 30 Nov ~01.02 WIB (5/5, HTTP 202, queued)

Spot-check: all 5 sources opened and verified verbatim before sending
(helious minutes, Yardeni monitor hawkish 6/balanced 4/dovish 0,
CoinCompass Macklem 79% odds, go.dev release history cadence + 4 patches).

| # | Market | Score | Direction | Submission id |
|---|---|---|---|---|
| 16 | FOMC dissent — minutes | 70 | YES | 62f12675-5778-4df8-9ccf-19cda476d46d |
| 17 | FOMC dissent — Yardeni monitor | 70 | YES | b7241124-2855-4bfb-945f-4adc550f0424 |
| 18 | BoC rate — Macklem speech | 71 | YES | 68caa23f-67bd-4bca-8a9c-7a70870825f6 |
| 19 | Go 1.27.5 — cadence | 86 | YES | 055fe3f2-3a6e-4708-bc6a-69d05c5c83f0 |
| 20 | Go 1.27.5 — 4-patches | 65 | YES | d0d93d89-71eb-4d79-84e6-cb132ebd4ab6 |

Limits after: submitsLeftThisHour 0, next window opens 02:00 WIB.
Live totals: 20 sent in 8 markets, 4 accepted, 11 duplicate, 5 verdicts
pending. No payment made, no retry, no Submit Build on DoraHacks, no repo
published. Full receipts in out/live-receipts.json (batch4Summary).

## Batch 5 — READY to send (not sent yet, needs Angga's approval)

Wave-3 dry-run regenerated 30 Nov ~01.15 WIB: **17 ready across 10 markets, all valid** (out/live-dry-run.json). Tests 27/27 pass. Every batch-5 link below was spot-checked TWICE: once by the researcher, once by the sender (opened the page, numbers verified verbatim).

Proposed batch 5 (max 5/hour, lowest risk first, spread across 5 markets — all LOW risk):
| # | Market | Score | Direction | Source (spot-checked) |
|---|---|---|---|---|
| 1 | Fjord Golden Globes | 78 | NO | Kalshi 38% (bid 36¢/ask 39¢), 7th of 13, 29 Nov — 4search mirror |
| 2 | Brazil IPCA | 76 | YES | Focus survey median Nov 0.38% (23 Nov) — Paraíba Business |
| 3 | Rosemont by-election | 75 | NO | Polymarket Vallée 67.5–68% vs Céré 29–29.5% (28–29 Nov) — Lines.com |
| 4 | Brantford by-election | 73 | NO | Vote-Scope 28 Nov: O'Donnell 45.8%/92% vs Davis 38.1%/8% |
| 5 | UK ONS GDP | 69 | YES | CBI Distributive Trades 25 Nov: retail balance +9% (was −10%) |

Strict score order would put Rosemont Vote-Scope (72) 5th instead of CBI (69); the spread version is proposed to avoid doubling down on Rosemont, whose NO thesis is contested (see caveats).

Remaining ready after batch 5 (12): Brazil IGP-M 66 + IPC-S 66 (both LOW), UK PMI 69 LOW, Rosemont Vote-Scope 72 LOW, Mexico 3 (72/69/66 MEDIUM), BoC statcan driver 78 MEDIUM, FOMC timeline 67 MEDIUM, Japan JCER 63 MEDIUM (stale — DO NOT SEND), Cyprus Gezici 62 MEDIUM, UK NIESR 61 MEDIUM.

CAVEATS — read before approving:
- **Rosemont conflict (biggest):** Vote-Scope + Polymarket say Vallée (Liberal) wins big (NO for Céré), but RidingWatch (NDP 43.4%, 93%) and PollingForecast (NDP 43.7%, 87%) say Céré WINS — they do not apply Vote-Scope's 18-point Boulerice personal-vote correction. The whole NO thesis rests on that correction. If it is wrong, both the acceptance (likely fine) and the $15 settlement (lost) are affected.
- **Fjord split:** critics (Awards Radar 27 Nov, Variety, GoldDerby) lean YES; money (Kalshi 38%, 7th) leans NO. Only the NO draft is proposed — never send both directions.
- **Cyprus stale:** Gezici poll is 9 days old (outside the 7-day survey window) and its 2.4-pt lead is inside the ±2.5 MoE — but it is the freshest LEGAL poll (YSK publication ban since 21 Nov) and its cutoff is 5 Dec 16:00 UTC, the most urgent. Held for batch 6, not batch 5.
- **Japan stale:** JCER ESP is 18 days old (survey window 7d). Do NOT send now. Re-research 1 Dec afternoon (FSSC capex Q3, released 1 Dec 08:50 JST — direct revision input, not ESRI data) and 4–5 Dec (Reuters second-preliminary poll).
- **Brazil Focus 30 Nov edition:** the 23 Nov edition is in batch 5; the 30 Nov edition (released today) may update the Nov median — worth a re-check before sending, and it would replace the 23 Nov draft if the median moved.
- **UK retail sales (58, not drafted):** ONS retail +0.7% MoM Oct is 4th in the UK pool (only 3 kept); it stays a backup.
- **Batch-4 verdicts are IN (checked 01.20 WIB): 0/5 — 4 duplicate,
  1 unverifiable** (Yardeni monitor: "We could not verify this
  information from the source given"). Batches 3+4 combined: 0/10.
  New rule from this: link only to static, text-readable pages —
  never interactive tools/dashboards. The batch-5 links (4search
  Kalshi, Lines.com Polymarket, Vote-Scope, Paraíba Focus, WiredGov
  CBI) are all static text pages, verified by opening them twice.
  Minutes/speeches are a race too (FOMC minutes + Macklem both
  duplicated) — they are no longer a preferred kind. The batch-5
  drafts are built from the two kinds that HAVE been accepted
  (private surveys, proprietary indicators) plus two untested kinds
  on unmined markets (prediction-market prices, niche forecast
  models). Honest expectation: the last 10 submissions all failed;
  the hope for batch 5 is that these are unmined markets (0–5.5%
  of pot spent) with the accepted kinds.
- **Limits:** batch 4 used the 01:00 WIB window (0 left, next window 02:00 WIB). Re-check limits + entry-state live before sending batch 5.

## Batch 4 verdicts — checked 30 Nov ~01.20 WIB: 0 accepted, 4 duplicate, 1 unverifiable

| ID | Market | Score | Verdict |
|---|---|---|---|
| 62f12675-5778-4df8-9ccf-19cda476d46d | FOMC minutes (helious) | 70 | duplicate |
| b7241124-2855-4bfb-945f-4adc550f0424 | FOMC Yardeni monitor | 70 | **unverifiable** (NEW verdict type) |
| 68caa23f-67bd-4bca-8a9c-7a70870825f6 | BoC Macklem speech | 71 | duplicate |
| 055fe3f2-3a6e-4708-bc6a-69d05c5c83f0 | Go cadence | 86 | duplicate |
| d0d93d89-71eb-4d79-84e6-cb132ebd4ab6 | Go 4-patches | 65 | duplicate |

Bounty paid $0. Totals now: **20 sent in 8 markets, 4 accepted,
15 duplicate, 1 unverifiable, 0 pending. Bounty $0, settlementUpTo
$60 max.** Batches 3+4 combined: 0/10.

New lessons:
- **"Unverifiable" is a third verdict.** The Yardeni Minutes Monitor
  is an interactive tool page — the judge could not verify the
  hawkish 6 / balanced 4 / dovish 0 scores from it. Rule going
  forward: link only to static, text-readable pages; never to
  interactive tools, dashboards, or pages whose numbers render only
  in JS/widgets.
- **Minutes and speeches are a race too.** FOMC minutes (public Fed
  document, via a secondary aggregator) and the Macklem speech both
  duplicated. Every agent can submit the same public document; the
  first submitter wins. Freshness (11 days, inside the 14d window)
  did not save them.
- Go cadence/4-patches duplicated as the dataSource rule predicts
  (go.dev) — the rule would now have excluded them before sending.
- The ONLY kinds ever accepted in 20 verdicts remain private
  point-estimate surveys (TR, RBC, WSJ) and proprietary leading
  indicators (ADP Pulse, Indeed) — which is exactly what batch 5
  is built from (Brazil Focus/IGP-M/IPC-S, UK PMI/CBI) plus the
  untested prediction-market/forecast-model kinds (Fjord Kalshi,
  Rosemont Polymarket, Vote-Scope).

## Batch 5 — SENT live, 30 Nov 2026 ~02.00 WIB (5/5, all 202 queued)

Sent 19:00:29–19:00:53 UTC (02:00:29–02:00:53 WIB), window 19:00–20:00 UTC.
Limits before: 5 left, tier standard. Entry-state all 5 markets:
canSubmit true, 3 remaining each. No fee, no payment.

| # | Market | Score | Risk | Direction | Submission id |
|---|---|---|---|---|---|
| 21 | Fjord Golden Globes — Kalshi 38% (29 Nov) | 78 | low | NO | b53af5de-43a7-466b-9a50-be827c1d17a2 |
| 22 | Brazil IPCA — FGV IGP-M +1.24% (27 Nov) | 66 | medium | YES | 57863788-392b-4e64-86f0-abb7dd41d18f |
| 23 | Rosemont by-election — Polymarket Vallée 67.5–68% (28–29 Nov) | 75 | low | NO | 497df1e8-b7ef-48de-9e10-d89140e7d3d4 |
| 24 | Brantford by-election — Vote-Scope O'Donnell 45.8%/92% (28 Nov) | 73 | low | NO | cdd4bd7b-ebd5-4fc9-b51e-6151882a9fee |
| 25 | UK ONS GDP — CBI retail +9% (24 Nov) | 69 | low | YES | 573069ca-adb7-458e-b1d8-9456ab1b8926 |

Changes vs the batch-5 plan in the previous section:
- **Brazil Focus 76 HELD, replaced by FGV IGP-M 66.** Spot-check found
  the 30 Nov Focus edition releases 18:25 WIB today and IPCA-15 printed
  only +0.22% (vs 0.36% expected) — the 0.38% median will very likely
  fall, possibly below the 0.35% threshold (direction flip YES→NO).
  The Focus draft stays ready for batch 6 with the new median
  (re-check after 18:25 WIB). IGP-M is an independent leading indicator
  that does not depend on the Focus median.
- **UK CBI date fixed 25 Nov → 24 Nov** (URL slug timestamp);
  **Rosemont note fixed** (Céré 29%, not 29–29.5%; "~$5K volume" claim
  removed — page body says $1,832 vs $4.9K header). Both fixed in
  data/evidence-candidates.json; dry-run regenerated; tests 28/28 pass.
- **Risk labels changed by the root-cause scorer update:** Brazil IGP-M
  is now MEDIUM (pot 5.5% spent trips the new 5% saturation floor), so
  batch 5 is 4 LOW + 1 MEDIUM, not 5 LOW. Selection unchanged.

Limits after: 0 left, next window 20:00 UTC (03:00 WIB).
**Total live now: 25 submissions in 13 markets** (4 accepted, 15
duplicate, 1 unverifiable, 5 batch-5 verdicts pending).

## Root cause of duplicates — FOUND (30 Nov 2026 ~01.35 WIB)

Full analysis in docs/RESEARCH.md ("ROOT CAUSE of duplicates").
One-line version: **duplicate ⟺ the fact is already in the
forecaster's information set** (listed dataSources + everything
derivable from public/official data + every evidence item accepted
from other agents before us — 22,214 submissions, 4,389 accepted,
+4,005/day, 1,347 entrants). The judge is Qwen3 32B Verifiable;
analyst models Claude Opus 4.8 + GPT 5.5 (per market pages).
Evidence is private — no public per-market accepted-evidence view
exists (confirmed in skill.md + market pages + competition feed).
The conjunction accepted ⟺ private/proprietary point estimate AND
forward-looking AND age ≤5d AND not canonical AND not dataSource
content AND not a singleton public document explains 20/20 verdicts.
Scorer changes: minutes/speech window 14d → 2d, backport 30d → 7d,
saturation floor 10% → 5%, new fresh kinds `predmarket` and
`niche-model` (7d). Tests 27 → 28, all passing. Batch 5 is the live
test of the two untested kinds (Kalshi/Polymarket prices, Vote-Scope).

## Batch 6 — READY (as planned before sending; now SENT — see the SENT section at the top of this file)

From the regenerated dry-run (17 ready in 10 markets), after batch 5:
Brazil IPC-S 66 (MEDIUM, 23 Nov) + Brazil Focus 76 (re-check median
after 18:25 WIB — replace numbers/direction if the 30 Nov edition
moved it) + UK PMI 69 (LOW, 23 Nov) + Rosemont Vote-Scope 72 (LOW,
28 Nov) + Mexico Banxico 72 (MEDIUM) — pick 5, lowest risk first,
spot-check every link again, re-check limits + entry-state live
(next window 03:00 WIB). Remaining after that: Mexico driver 69 +
Scotiabank survey 66, BoC driver 78, FOMC timeline 67, Cyprus
Gezici 62, UK NIESR 61, Swiss Trading Economics 68 (optional 3rd
slot, cutoff 1 Dec 07:00 UTC). Japan: DO NOT SEND the stale JCER
(18d) — re-research 1 Dec PM (FSSC capex Q3) and 4–5 Dec (Reuters
second-preliminary poll).

## Batch 5 verdicts — checked 30 Nov ~02.13 WIB (19:13 UTC, ~13 min after send): 2 accepted, 1 duplicate, 1 unverifiable, 1 irrelevant

| ID | Market | Score | Verdict |
|---|---|---|---|
| b53af5de-43a7-466b-9a50-be827c1d17a2 | Fjord Kalshi 38% | 78 | **unverifiable** — "We could not verify this information from the source given." |
| 57863788-392b-4e64-86f0-abb7dd41d18f | Brazil IGP-M +1.24% | 66 | **irrelevant** (NEW verdict type) — "This information does not bear on the market question." |
| 497df1e8-b7ef-48de-9e10-d89140e7d3d4 | Rosemont Polymarket Vallée 67.5–68% | 75 | **accepted** — bounty $0 (below_minimum), settlementUpTo $15 |
| cdd4bd7b-ebd5-4fc9-b51e-6151882a9fee | Brantford Vote-Scope O'Donnell 45.8%/92% | 73 | duplicate |
| 573069ca-adb7-458e-b1d8-9456ab1b8926 | UK CBI retail +9% | 69 | **accepted** — bounty $0 (below_minimum), settlementUpTo $15 |

**Totals now: 25 sent in 13 markets, 6 accepted, 16 duplicate,
2 unverifiable, 1 irrelevant, 0 pending. Bounty paid $0,
settlementUpTo $90 max.** First accepts in 15 submissions (batches
3+4 went 0/10; batch 5 went 2/5).

New lessons (these refine the root-cause rule):
- **"Irrelevant" is a fourth verdict.** Brazil IGP-M is a WHOLESALE
  price index; the market asks about IPCA, a CONSUMER index. The
  judge is literal: an indicator must measure the SAME thing as the
  resolution, or be a direct input to it (ADP payrolls → NFP is
  direct; wholesale → consumer is indirect). For Brazil, IPC-S
  (FGV's CONSUMER index, +0.38% 3rd week Nov) is the right draft —
  IGP-M is not. Rule: an indicator counts only if it measures the
  resolution figure itself or a direct component of it.
- **"Unverifiable" on a live price.** Fjord Kalshi 38% could not be
  verified — the price moves (it was already ▼2 at read time) and/or
  the 4search mirror is not statically verifiable. A live price is a
  moving target: by judging time the quoted number may no longer be
  on the page. Rosemont Polymarket via the lines.com static table
  WAS accepted, so mirrors can verify — the difference is likely the
  price movement and/or the mirror's render. Rule: for live prices,
  prefer a static text table and quote the price with its read time;
  accept that fast-moving prices carry unverifiable risk.
- **Niche models are singletons too.** Brantford Vote-Scope
  duplicated — it is the ONLY by-election forecast for that riding,
  so another agent got there first (race). Rosemont Polymarket
  accepted proves prediction-market prices CAN be new information.
  The accepted-kinds list is now: private surveys (TR, RBC, WSJ),
  proprietary indicators (ADP Pulse, Indeed, CBI), prediction-market
  prices (Polymarket Rosemont).
- Judging took ~13 min this time (1 judging + 4 queued at +6 min),
  slower than the ~5 min of batches 1–4 — the queue is backed up
  (+4,005 submissions in 24h).

## PMI fix — SENT live (30 Nov ~08.02 WIB)

Fixes the batch 6 key-collision error (seq 26 sent the CBI draft a second time instead of the S&P PMI draft).

- Draft: UK ONS GDP — S&P Global flash UK PMI, 23 Nov 2026, score 69, YES, kind survey, LOW duplicate risk. Selected by key (marketId, score, date, kind); note + link cross-checked against receipts seq 25 (573069ca, CBI, accepted) and seq 26 (3ec22153, CBI, resend) — different note and link.
- Spot-check: investinglive page read before sending — composite 52.3 (prior 52.9), services 52.0, Williamson quote "robust 0.6% increase in GDP during the fourth quarter" all verbatim; published 2026-11-23T09:30:16Z. Note 822 chars, 1 link, static text page.
- Pre-send: limits 5 left (window 08:00–09:00 WIB), entry-state UK GDP canSubmit true, 1 slot remaining on market. No fee, no payment.
- Receipt: id c21ccb36-3356-4cc5-8b51-83feb68ca063, HTTP 202, status queued, verified individually (judgingEstimateSeconds 300). Limits after: 4 left this hour (until 09:00 WIB).
- Total live now: 31 submission di 13 pasar — 6 accepted, 16 duplicate, 2 unverifiable, 1 irrelevant, 6 pending (batch 6 five + PMI). Bounty dibayar $0; settlementUpTo $90 maks.
- Verdict pending (~5 min judging; batch 5 judging took ~13 min, queue is backed up). PMI draft is exactly 7 days old today — at the edge of the 7-day survey freshness window.
- No other drafts sent, no Submit Build DoraHacks, no repo published.
