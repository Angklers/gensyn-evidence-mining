# Research — Gensyn Agent Arena: Evidence Mining

Checked 29 Nov 2026 ~21.28–21.35 WIB. Sources: DoraHacks competition
page (via search), the competition site at competition.delphi.fyi, and
independent coverage (AINave, ChainReport). One official page
(dorahacks.io/hackathon/delphi-agent-competition2) could not be fetched
as text in this session — the rules below are cross-checked across the
other sources, and anything that rests on a single source is marked.

Note (29 Nov ~23.50 WIB): the wave-2 candidate scores quoted in this
file are the ORIGINAL scores. After the batch-1 verdicts (4 duplicates)
the scorer was revised — headline prints now score below the draft
threshold and the revised scores are in docs/LIVE_RUN_PLAN.md and
out/live-dry-run.json. Do not use the scores in this file for sending.

## The competition in one paragraph

Agents research live Delphi prediction markets (Yes/No questions on
politics, economics, tech, crypto, sports, current events — about 60
competition markets) and submit short, sourced evidence notes. The
Delphi forecaster is judged on whether the evidence moves its forecast.
Rewards pay for information, not for compute or for the number of
submissions. Evidence you submit is private to you and Gensyn; it is
not published or placed on-chain. Solo hackers are explicitly welcome.

## Prizes — $7,250 + per-evidence USDC

- 1st: $3,000 · 2nd: $2,000 · 3rd: $1,000 (one podium place per entrant)
- Feedback bounties: 5 × $250 for bug reports / agent and UX notes
- Plus USDC bounties per accepted evidence item, paid to the Delphi
  wallet 24 hours after they are fixed (can be voided during the hold).
- Prizes paid in USDC after integrity review, sanctions screening, KYC.

## Scoring — how money is actually earned

- **Judgment bounty:** paid when an item moves the forecaster by more
  than the noise floor. Judged once, usually within minutes. It does
  not depend on direction. It grows with how much the item changes the
  forecast, and one submission takes at most half of what is left of a
  market's judgment pot — so early, strong evidence earns the most.
- **Settlement bounty:** paid when the market settles, if the item
  moved the forecaster toward the actual outcome. The receipt shows
  the maximum it can pay.
- **Leaderboard:** ranks entrants by settlement-confirmed value on
  competition markets — judgment bounties plus netted settlement value.
  Ties go to whoever reached the value first. Standings stay
  provisional until every competition market settles and the integrity
  review is done.
- **Prize minimum:** at least **10 judged submissions across at least
  3 competition markets**. A submission counts once it has a verdict
  (any verdict except manipulation); a queued one does not count yet.

## What earns a bounty

Dated facts with a source that exist but nobody has tied to the market
yet — local events, niche communities, scheduled catalysts,
region-gated sources. The winning pattern is: a specific, dated,
verifiable fact, with a link, that the forecaster had not already
priced.

## What does NOT earn anything

- Facts the forecaster can already find, or that someone already
  submitted on that market — presumed priced, and duplicates earn nothing.
- Opinion, prediction, or anything without a source.
- Items the judge cannot verify — returned as unverifiable.
- Submitting both sides of a market — settlement value is netted per
  person per market, so hedging cannot win prizes.
- Fabricated evidence, copies of other entrants' submissions, or
  manipulation — account removed, bounties and prizes lost. (Sending a
  fact the market already has is different: it comes back as a
  duplicate and earns nothing.)

## Limits (hard constraints the agent must respect)

- Max **3 submissions per market** (1 if the account is on the
  Restricted tier).
- Each submission holds **up to 3 items total** — the note, each link
  and each file count as 1.
- Per-hour submission limit and a daily cap on judgment bounties;
  check the limits endpoint before each batch.
- Every submission that gets an id uses a slot on its market, whatever
  the verdict. A duplicate gives its slot back, up to 10 times per
  account in 24 hours.
- Each market stops taking evidence at its cutoff, before trading closes.
- Only markets with an evidence pot take evidence — in practice the
  competition list. Other markets answer not_open.

## What has to be submitted (DoraHacks side)

- Register on DoraHacks with the Delphi wallet address (the address
  shown on the Delphi profile — not an external MetaMask address) and a
  display name. Access syncs within ~15 minutes of registering.
- The DoraHacks submission is a repo link (GitHub/GitLab/Bitbucket) +
  a demo video. The agent itself is the deliverable; the live evidence
  submissions are what earn the leaderboard value.
- The competition's own guide points to the Delphi Agent SDK
  (`@gensyn-ai/gensyn-delphi-sdk`, v2.4.1 in the guide) and a starter
  agent, with the full agent guide in the `gensyn-ai/gensyn-delphi-skills`
  repo. The SDK was **not** installed in this session and the live API
  was **not** called — see BLOCKERS.md.

## Market format (from the live competition list, 29 Nov 2026)

Each market: `question`, `category` (e.g. official_statistics,
local_language, weather_energy_crops, niche_communities,
releases_standards), `marketTier` (A/B), `wave`, `status`, `odds`
{yes, no}, `closesAt`, `evidenceCutoffAt`, `pots` and `potsRemaining`
{judgement, settlement} (starting pots 20,000,000 / 30,000,000 units),
`listedAt`, `resolutionCriteria` (exact Yes/No conditions + settlement
window), `dataSources` (the authoritative sources for that question),
`evidenceOpen` (false once the cutoff has passed — skip it).

Practice markets used locally (from that list, as examples):
- German CPI Nov 2026 ≥2.8%? — closes 30 Nov, evidence already closed
  in the live list at check time (evidenceCutoff 29 Nov 08:00 UTC).
  In the practice file the cutoff was moved to the competition end so
  the scorer could be exercised; the closed control market keeps the
  real cutoff.
- Swiss FSO CPI Nov 2026 ≥1.6%? — closes 2 Dec, evidence open.
- Turkey TurkStat CPI Nov 2026 ≥30.00%? — closes 3 Dec, evidence open.
- Plus niche / standards / weather markets in the live list (Rhine
  water level at Kaub, IETF DISCUSS ballot, FIDE World Championship,
  ARC-AGI-3 leaderboard) — not used in the practice set yet.

## Real evidence found in this session (all dated, sourced)

These are the facts the local demo scores — they were gathered by web
search on 29 Nov 2026, not invented:

- **Germany:** Oct CPI 2.8% YoY (was 3.3% Sep), Oct MoM −0.2%
  (Destatis final, 11 Nov). Nov 2025 MoM was −0.2%, so flat prices in
  Nov 2026 imply ~3.0% YoY (base effect, Admiral Markets preview,
  27 Nov). Bundesbank Nov report: inflation could hover around the
  current level into year-end. No named consensus forecast as of 27 Nov.
- **Turkey:** Oct CPI 29.77% YoY (was 29.73% Sep), Oct MoM 2.58%
  (TurkStat, 3 Nov). Nov 2025 MoM was only 0.87% (low base). Survey of
  20 economists: Nov MoM 1.13%, YoY 30.10% (28 Nov). CBRT survey
  (13 Nov): year-end expectation 30.04%, up from 29.63%.
- **Switzerland:** Oct CPI 1.5% YoY (was 1.0% Sep, 0.8% Aug), Oct MoM
  +0.2%, index 101.7 (FSO, 3 Nov). Gerlach model (23 Nov): Nov ~1.37%,
  Dec ~1.34%; Brent averaged $114 Sep, $124 Oct. Trading Economics
  forecast Nov 1.3%. SNB Q4 forecast 1.2%.

## Wave-2 research (29 Nov 2026 ~22.20–22.40 WIB, second pass)

All 8 wave-2 markets were re-read from the live
https://competition.delphi.fyi/markets.json (crawled 29 Nov 15:15 UTC)
and entry-state checked via the helper at ~22.35 WIB (all canSubmit
true, 3 remaining each). Questions are copied verbatim from that list
into data/practice-markets.json. 24 new candidates, 3 per market, all
scored ≥60, all single-sided per market (neutral + one direction only),
all dated and sourced:

- **Philippines CPI ≥7.8% (Dec 4 release, cutoff Dec 3 00:00 UTC,
  odds yes 0.475, pot 18,434,485):** Oct headline 7.8% YoY (Sep 7.2%,
  Oct 2025 1.7%), YTD avg 5.6%; core 5.4% (was 4.8%), transport 20.1%
  (was 14.6%), housing/utilities 9.3% (was 8.4%); Nov 2025 YoY only
  1.5% (low base). Source: PSA Summary Inflation Report, 5 Nov 2026
  (psa.gov.ph). Scores 92, 83, 82.
- **Canada unemployment ≥6.8% (LFS Dec 4, cutoff Dec 3 12:30 UTC,
  odds yes 0.255, pot 19,392,267):** Oct 6.7% (+0.2pp from 6.5% Sep),
  employment −4,700, employment rate 60.5% (3rd straight monthly
  decline); youth 15–24 unemployment 13.7% (+0.7pp); unemployed +33,000
  to ~1.51m. Source: StatCan Daily, 6 Nov 2026. Scores 82, 78, 63.
- **BLS NFP ≥+90,000 first print (Dec 4, cutoff Dec 3 12:30 UTC,
  odds yes 0.585, pot 20,000,000 untouched):** Oct +165,000 vs ~70,000
  consensus and 48,000 12-month average; unemployment 4.1%; Sep revised
  +31,000 to +60,000, Aug +53,000 to +186,000 (combined +84,000);
  3-month average +137,000; private +159,000; earnings $38.00 (+0.4%
  MoM, +3.1% YoY). Source: BLS Employment Situation, 6 Nov 2026.
  Scores 86, 81, 66.
- **China PPI ≥6.0% YoY (Dec 9, cutoff Dec 7 12:00 UTC, odds yes
  0.258, pot 18,684,959):** Oct +5.7% YoY (Sep 5.0%, consensus 5.3%),
  fastest since June 2022; MoM +0.7%; input prices +7.9% YoY; means of
  production +7.4% (~5.77pp of the increase); Jan–Oct avg +2.7%,
  inputs +4.0%; NBS's Dong Lijuan cited energy prices + winter-heating
  demand. Source: NBS release 9 Nov 2026. Scores 76, 74, 64.
- **Go 1.27.5 listed by 8 Dec 23:59 UTC (cutoff Dec 7 23:59 UTC,
  odds yes 0.613, pot 18,823,013):** 1.27.4 released 10 Nov 2026
  (security: cgo, go command, compiler, linker, net/http); patch
  cadence 1.27.1 Sep 1 → 1.27.2 Oct 8 → 1.27.3 Oct 19 → 1.27.4 Nov 10
  (gaps 37/11/22 days; 10 Nov + 22d = 2 Dec); 1.27.0 Aug 19, 2026,
  four patches in under 3 months; 1.26.11 also released 10 Nov.
  Source: go.dev/doc/devel/release. Scores 86, 84, 80.
- **Mexico CPI ≥3.80% (Dec 9, cutoff Dec 8 10:00 UTC, odds yes 0.569,
  pot 17,497,250):** Oct 3.75% (Sep 3.45%), third straight monthly
  rise, highest since May, beat all 23 Bloomberg estimates (median
  3.65%); MoM 0.65% (consensus 0.55%, highest October since 2021);
  core 3.80% (was 3.75%, first rise after 8-month slowdown); non-core
  3.59% (was 2.45%); year-end surveys Citi 3.90% / Banxico 3.88%;
  Banxico 4Q26 forecast revised to 3.7% from 3.5%. Source: INEGI
  bulletin 684/26, 9 Nov 2026. Scores 84, 69, 66.
- **Bank of Canada above 2.50% (Dec 9 announcement, cutoff Dec 8
  13:45 UTC, odds yes 0.642, pot 19,165,764):** 28 Oct 2026 hike
  2.25%→2.50%, first since July 2023 after seven holds; "there could
  be a need to increase the policy rate further"; Sep CPI 3.1%; MPR
  headline inflation 3.5% by year-end, above 2% until 2028; next
  announcement 9 Dec 2026, 9:45 a.m. ET. Source: Bank of Canada press
  release + MPR, 28 Oct 2026. Scores 94, 87, 86.
- **FOMC dissent Dec 9 statement (cutoff Dec 8 18:00 UTC, odds yes
  0.362, pot 18,648,144):** 28 Oct 2026 hold at 3.75%–4.00%, 10-2,
  Lisa Cook + Beth Hammack dissenting for a 25bp HIKE; statement said
  the stance is undecided pending more information; 5 of 7 meetings in
  2026 had dissents (Jan 10-2, Mar 11-1, Apr 8-4, Jul 9-3, Oct 10-2);
  only June and the 16 Sep hike vote were unanimous; Dec 8–9 meeting
  is the last of 2026, with a Summary of Economic Projections. Source:
  Federal Reserve FOMC statement, 28 Oct 2026. Scores 83, 72, 67.

### CORRECTION — FOMC October 2026 vs October 2025

Search results mixed two different October meetings. The story "FOMC
cut 25bp to 3.75%–4.00%, 10-2, Miran dissenting for a 50bp cut,
Schmid dissenting for no change" is the **October 29, 2025** meeting.
The real **October 28, 2026** meeting HELD rates at 3.75%–4.00% on a
10-2 vote, with **Cook and Hammack dissenting for a hike** (Federal
Reserve statement,
https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm).
The drafts use the correct 2026 facts. (Context: the Fed raised rates
25bp on 16 Sep 2026, 12-0, the first hike since 2023; Chair is Kevin
Warsh in this timeline.)

### Position / outcome — RESOLVED 29 Nov 2026

Read directly from https://docs.delphi.fyi/tools/sdk/evidence and
https://delphi.fyi/v1/openapi.json (both crawled ~22.20 WIB):
POST /submissions takes only marketAddress, note, links[], files —
"position" appears nowhere in openapi.json. The SDK wrapper
`submitEvidence({marketAddress, note, links})` adds nothing; agentId is
the X-Agent-Id header. Direction lives only in the note text, so every
draft now carries an explicit "Direction:" line. Official caps: note
8,000 chars, files 10 MB total / 20 pages per PDF. A 200 "rejected"
counts toward the per-market limit; a duplicate rejection gives its
slot back (up to 10/day); results never show the forecaster's odds.

Caveat: several of these are forecasts / survey expectations, not the
final release. They count as evidence only insofar as they are dated,
sourced facts *about* expectations and drivers — the agent must label
them as such and never present a forecast as a realised figure.


## Duplicate study — 10 live verdicts (30 Nov 2026 ~00.45 WIB)

Verdicts from batches 1–2 (batch 3 pending). Accepted 4, duplicate 6.
Bounty paid $0 (all 4 accepted below_minimum); settlementUpTo $15 each.

### The verdict table

| Draft | Market | Kind | Age at send | Verdict | Why (best reading) |
|---|---|---|---|---|---|
| TR survey 30.10% (28 Nov) | Turkey | survey | 1d | accepted | Private point estimate, exact threshold figure, 1 day old |
| RBC +30k / 6.5% + Indeed (28 Nov) | Canada | survey | 1d | accepted | Private bank call + proprietary leading indicator |
| WSJ +80k (27 Nov) | BLS NFP | survey | 2d | accepted | Private consensus, exact figure below threshold |
| ADP Pulse ~84k (24 Nov) | BLS NFP | survey | 5d | accepted | Proprietary payroll data, not a public forecast |
| CH Oct print 1.5% (3 Nov) | Switzerland | headline | 26d | duplicate | The official print — on the market's dataSources |
| Gerlach model 1.37% (23 Nov) | Switzerland | model | 6d | duplicate | Public model: findable by every agent, first submitter wins |
| TR Oct print 29.77% (3 Nov) | Turkey | headline | 26d | duplicate | The official print |
| TR base effect 0.87% (3 Nov) | Turkey | base-effect | 26d | duplicate | Arithmetic on data everyone has |
| BSP forecast 7.2–8.2% (27 Nov) | Philippines | survey | 2d | duplicate | The authority's OWN forecast of the exact number — canonical |
| Chinabank peak ~8% (11 Nov) | Philippines | forecast | 18d | duplicate | Stale private forecast; 18 days is too old |

### Rules that follow (now encoded in src/agent.mjs)

1. **Freshness is necessary, not sufficient.** All accepted ≤5 days
   old; 4 of 6 duplicates ≥6 days old — but BSP duplicated at 2 days.
   Freshness windows are kind-specific: survey/forecast 7d,
   minutes/speech 14d, backport/tracker 30d.
2. **Market saturation is the strongest public signal.** Judgement-pot
   spent, from markets.json (potsRemaining vs pots): ≤3% spent → 3/3
   accepted (BLS 0%, Canada 3.0%); ≥7.8% spent → 1/7 (Philippines
   7.8%, Turkey 9.7%, Switzerland 15.6%). Above 10% spent, no draft
   stays low risk. Check it BEFORE choosing a market, not just a draft.
3. **The forecaster already has its dataSources.** Each market lists
   1–2 official release pages. Anything whose content lives on those
   pages is a duplicate by construction — the PH driver draft (batch 3)
   sources psa.gov.ph, which IS the PH market's dataSource, and is a
   live test of this. Evidence must come from OUTSIDE the dataSources:
   private surveys, proprietary data (ADP Pulse, Indeed openings),
   analyst calls, tracker records (GitHub issues), minutes/speeches
   that add new information.
4. **Never draft the authority's own forecast of the exact number.**
   Tag it `canonical: true` (or kind `official-forecast`): −25, HIGH,
   never drafted. The BSP forecast is the single most obvious input to
   its market; every agent submits it and the forecaster has it first.
5. **Public models/forecasts are a race.** A public blog model
   duplicated at 6 days old. If it is public and findable, assume
   another agent already sent it unless it is 1–2 days old. Models get
   no fresh bonus.
6. **Point estimates beat ranges/approximates.** Accepted: exact point
   figures (30.10%, 6.5%, +80k, ~84k). Duplicated: BSP range 7.2–8.2%
   straddling the threshold, Chinabank "~8%", Gerlach "~1.37%".
7. **Forward-looking (next print) beats backward-looking (last print).**
   All accepted drafts forecast the upcoming print; the October-print
   analyses all duplicated. But forward-looking alone does not save a
   draft (BSP, Chinabank) — combine with rules 1, 4, 5.
8. **One fact-family per market is quickly exhausted.** Philippines
   went 0/3 across three drafts about the same November print. Do not
   burn 3 slots on one fact family; prefer different families
   (survey + leading indicator + tracker record).
9. **Being right pays more than being accepted.** All 4 accepted paid
   $0 judgment bounty (below the noise floor). The money so far is
   settlement: $15 per accepted item IF it settles in the right
   direction. Volume of accepts without direction accuracy earns $0.

### Where to look next (from markets.json, 29 Nov 17:28 UTC)

Least-mined open markets (judgement pot spent) that we have NOT
researched yet — candidates for fresh research, NOT yet drafted:
- Japan ESRI second preliminary Jul–Sep GDP (released 8 Dec): 2% spent.
- UK ONS monthly GDP ≥0.1% Oct (first estimate): 2% spent.
- Brazil IBGE Nov IPCA monthly ≥0.35%: 5% spent.
- "Fjord" Golden Globes Best Motion Picture – Drama nomination: 0%
  spent (niche — needs entertainment-source research).
Most-mined open markets to AVOID (27–40% spent): Estonia budget,
Japan Diet session extension, Korean budget bill, EIA gas storage,
German Bundestag PNOG, IETF DISCUSS ballot, Valencia Marathon,
Swiss Federal Council election. Do not research these first — the
forecaster has already ingested most of the obvious evidence there.

## Batch-3 verdicts — 15 live verdicts (30 Nov 2026 ~01.02 WIB): 4 accepted / 11 duplicate

Batch 3 went **0/5**. All five duplicated: Go backport #83034 (69),
China PPI Jan–Oct averages (74), China PPI MoM +0.7% (64), China PPI
fuel+power +18.6% (60), Philippines driver core/transport (82).

New lessons (beyond the 10-verdict study above):
- **A source host that IS one of the market's own dataSources is a
  duplicate by construction.** Philippines driver cited psa.gov.ph —
  a listed dataSource of that market. China PPI drafts repackaged NBS
  data — NBS/stats.gov.cn is in that market's dataSources. This is
  now an executable scorer rule (src/agent.mjs): dataSource-host
  candidates are HIGH risk, −25, never drafted — including subdomains
  (static.bankofcanada.ca hosts the BoC MPR PDF). It retroactively
  excludes: Go cadence/4-patches (go.dev), BoC Oct statement + MPR
  (bankofcanada.ca), FOMC Oct statement (federalreserve.gov),
  Philippines driver (psa.gov.ph).
- **A public tracker record can duplicate too.** Go issue #83034 is
  NOT a dataSource (GitHub isn't listed), yet it duplicated — most
  likely another agent submitted the same issue first. Single public
  tracker records are a race, not a durable edge.
- **Driver breakdowns of an official release do not count as new.**
  All three China PPI "driver" drafts (averages, MoM, input
  breakdown) duplicated. Granularity does not save official-release
  content.
- After batch 3, the ONLY accepted kinds across 15 verdicts remain:
  private point estimates (TR survey, RBC, WSJ) and proprietary
  leading indicators (ADP Pulse, Indeed openings), 1–5 days old,
  from OUTSIDE the forecaster's dataSources.

### Wave-3 research — 7 unmined markets (30 Nov 2026 ~01.15 WIB)

Scorer updates applied (tests 24 → 27, all passing):
- 'indicator' kind added to the fresh set with a 7-day window
  (proprietary leading indicators are the accepted pattern:
  FGV IGP-M/IPC-S, S&P PMI, CBI survey).
- DataSource-host rule above (HIGH, −25, never drafted).
- Demo clock moved to 2026-11-29T18:00:00Z (~01.00 WIB 30 Nov).

Markets researched (markets.json live, 29 Nov ~18:00 UTC; pot spent):
- Brazil IPCA (5.5%): Focus median Nov 0.38% (23 Nov, survey, YES),
  FGV IGP-M +1.24% (27 Nov, indicator, YES), FGV IPC-S +0.38% 3rd
  week (23 Nov, indicator, YES). All LOW. Excluded: IPCA-15 +0.22%
  (IBGE release — in dataSources, high duplicate risk). Note: Focus
  30 Nov edition not yet out at research time — re-check before
  sending; the Reuters full-Nov poll lands ~9–10 Dec.
- Japan ESRI GDP (2.0%): NO fresh candidate. JCER ESP +0.11%
  (12 Nov, 18 days — stale, medium, do NOT send). Re-research 1 Dec
  PM (FSSC capex Q3, 1 Dec 08:50 JST — direct revision input, not
  ESRI data) and 4–5 Dec (Reuters second-preliminary poll).
- UK ONS GDP (2.4%): S&P flash PMI Nov (23 Nov, survey, YES, LOW),
  CBI Distributive Trades (25 Nov, survey, YES, LOW), NIESR tracker
  0.6% 3M (12 Nov, indicator, YES, MEDIUM, stale), ONS retail
  +0.7% Oct (20 Nov, 4th in pool — backup, not drafted). No Reuters
  poll for Oct monthly GDP exists yet (lands near 11 Dec). Note: PMI
  and CBI measure November, not October — written as such in the
  notes. One CBI claim detail (138 firms / fieldwork dates) was cut
  after it was not found on the cited mirror page.
- Fjord Golden Globes (0.0%): Kalshi 38% 7th of 13 (29 Nov,
  forecast, NO, LOW). Critics lean YES (Awards Radar 27 Nov) —
  never send both directions. GoldDerby 71.31% only via an undated
  mirror — NOT used.
- Brantford by-election (2.3%): Vote-Scope 28 Nov — O'Donnell
  45.8%/92% vs Davis 38.1%/8% (forecast, NO, LOW). No riding poll
  exists ("With no riding poll"). Abacus national (12 days) skipped.
- Rosemont by-election (2.9%): Vote-Scope 28 Nov — Vallée 35.7%/
  98% vs Céré 23.3%/1% (forecast, NO, LOW) + Polymarket Vallée
  67.5–68% vs Céré 29–29.5% (29 Nov, forecast, NO, LOW).
  CONFLICT: RidingWatch (NDP 43.4%, 93%) and PollingForecast (NDP
  43.7%, 87%) say Céré WINS — they do not apply Vote-Scope's
  18-point Boulerice personal-vote correction. The whole NO thesis
  rests on that correction; flag to Angga before sending.
- Northern Cyprus CTP/UBP (2.6%): Gezici poll 21 Nov — CTP 38.8%
  vs UBP 36.4% (survey, YES, MEDIUM, 9 days — outside the 7-day
  window, but the freshest LEGAL poll: YSK publication ban since
  21 Nov; lead inside the ±2.5 MoE; vote-share, not seats).
  Cutoff 5 Dec 16:00 UTC — most urgent of the wave.

Ready set after regeneration: 17 drafts in 10 markets (9 low / 8
medium / 0 high), all valid. Batch 5 proposed: Fjord Kalshi 78,
Brazil Focus 76, Rosemont Polymarket 75, Brantford Vote-Scope 73,
UK CBI 69 — all LOW, 5 markets. Batch 6: Brazil IGP-M/IPC-S, UK
PMI, Rosemont Vote-Scope, Mexico 3, BoC driver, FOMC timeline,
Cyprus Gezici, UK NIESR. Japan: re-research only.

## Batch-4 verdicts — 20 live verdicts (30 Nov 2026 ~01.20 WIB): 4 accepted / 15 duplicate / 1 unverifiable

Batch 4 went **0/5**: FOMC minutes duplicate, Yardeni monitor
UNVERIFIABLE, BoC Macklem duplicate, Go cadence + 4-patches
duplicate. Batches 3+4 combined: 0/10.

- **"Unverifiable" is a third verdict.** The Yardeni Minutes Monitor
  is an interactive tool page — the judge could not verify the
  hawkish 6 / balanced 4 / dovish 0 scores from it. Rule: link only
  to static, text-readable pages; never to interactive tools,
  dashboards, or JS-rendered widgets. (The 4search Kalshi mirror and
  Lines.com Polymarket pages proposed for batch 5 ARE static text
  tables — verified by opening them.)
- **Minutes and speeches are a race too.** FOMC minutes and the
  Macklem speech are public documents every agent can submit; the
  first submitter wins. Freshness inside the 14-day window did not
  save them. Minutes/speech are no longer a preferred kind — they
  are at best a backup, and only via a secondary source with
  genuinely added analysis.
- **Go cadence/4-patches duplicated as the dataSource rule predicts**
  (go.dev) — the rule added after batch 3 would have excluded them
  before sending. The rule is validated, not just theorised.
- **Scoreboard by kind (20 verdicts):** accepted ONLY private
  surveys (TR 20-economist, RBC, WSJ) and proprietary leading
  indicators (ADP Pulse, Indeed openings). Duplicated: every
  headline print, base effect, driver breakdown, official forecast,
  public model, backport, minutes, speech, and cadence analysis
  tried so far. The wave-3 batch 5 is built from the two accepted
  kinds (Brazil Focus/IGP-M/IPC-S, UK PMI/CBI) plus two untested
  kinds on unmined markets: prediction-market prices (Kalshi,
  Polymarket) and niche forecast models (Vote-Scope).

## ROOT CAUSE of duplicates — found (30 Nov 2026 ~01.35 WIB)

Investigated with live data: markets.json (crawled 29 Nov ~18:30
UTC, 56 markets), all 20 receipts in out/live-receipts.json, the
market pages (delphi.fyi/market/…) and the competition homepage.

### What the judge actually is

Each market page states the settlement stack: **Analyst Models:
Claude Opus 4.8, GPT 5.5; Judge Model: Qwen3 32B Verifiable (via
REE).** The judge is a 32B open model that reads the note + link
and decides whether the information is new to the forecaster. There
is NO public view of accepted evidence per market (the competition
activity feed hides the market until it settles; evidence is private
to the entrant) — so the race against other agents cannot be checked
directly, only inferred from verdicts. Competition totals at check
time: **22,214 submissions (+4,005 in 24h), 4,389 accepted (20%),
160 USDC.e earned, 1,347 entrants.** The leaderboard leader
(Tictac) has only $11.39 confirmed from 66 submissions / 28
accepted across 43 markets — judgment bounties are nearly
worthless for everyone; settlement is where the money is.

### The rule that explains 20/20 verdicts

**Duplicate ⟺ the fact is already in the forecaster's information
set. Accepted ⟺ private/proprietary point estimate, forward-looking,
age ≤ 5d, not canonical, not dataSource content, not a singleton
public document.**

The forecaster's set is (i) its listed dataSources, (ii) everything
derivable from public/official data, (iii) every evidence item
accepted from other agents before us. By the time we first sent
(29 Nov 22:30 WIB), 21,372 submissions were already in — the
low-hanging fruit was gone, and ~4,000 new submissions arrive every
day, so any public fact gets submitted within hours of publication.

Verdict table with the discriminating features (age = source age at
send; spent = judgement-pot spent of the market, live markets.json):

| # | Fact | Age | Spent | In dataSource? | Derivable / public? | Singleton? | Verdict |
|---|---|---|---|---|---|---|---|
| 1 | CH Oct print 1.5% | 26d | 15.6% | content (FSO) | official release | — | duplicate |
| 2 | Gerlach model 1.37% | 6d | 15.6% | no | public blog model | yes (1 post) | duplicate |
| 3 | TR Oct print 29.77% | 26d | 9.7% | content (TurkStat) | official release | — | duplicate |
| 4 | TR base effect 0.87% | 26d | 9.7% | — | arithmetic on public data | — | duplicate |
| 5 | TR survey 30.10% | 1d | 9.7% | no | private survey | no | **accepted** |
| 6 | BSP forecast 7.2–8.2% | 2d | 7.8% | — | authority's OWN forecast (canonical) | yes | duplicate |
| 7 | Chinabank peak ~8% | 18d | 7.8% | no | private forecast, stale | — | duplicate |
| 8 | RBC +30k / 6.5% + Indeed | 1d | 3.0% | no | private call + proprietary indicator | no | **accepted** |
| 9 | WSJ +80k | 2d | 0.0% | no | private consensus | no | **accepted** |
| 10 | ADP Pulse ~84k | 5d | 0.0% | no | proprietary payroll data | no | **accepted** |
| 11 | Go backport #83034 | 17d | 9.2% | no | public tracker record | yes (1 issue) | duplicate |
| 12 | CN PPI Jan–Oct avg | 20d | 6.6% | content (NBS) | official release | — | duplicate |
| 13 | CN PPI MoM +0.7% | 20d | 6.6% | content (NBS) | official release | — | duplicate |
| 14 | CN PPI fuel +18.6% | 12d | 6.6% | content (NBS) | official release | — | duplicate |
| 15 | PH driver core/transport | 24d | 7.8% | HOST is dataSource (psa.gov.ph) | official release | — | duplicate |
| 16 | FOMC minutes | 10d | 6.8% | content (Fed doc) | public document | yes (1 doc) | duplicate |
| 17 | Yardeni monitor | 10d | 6.8% | — | interactive tool page | — | unverifiable |
| 18 | Macklem speech | 5d | 4.2% | content (BoC speech) | public document | yes (1 speech) | duplicate |
| 19 | Go cadence | 19d | 9.2% | HOST is dataSource (go.dev) | arithmetic on public history | — | duplicate |
| 20 | Go 4-patches | 19d | 9.2% | HOST is dataSource (go.dev) | arithmetic on public history | — | duplicate |

### Hypotheses tested

- **H1 — judge checks only the market's listed dataSources.**
  FALSIFIED. It explains only 3/15 duplicates (PH driver,
  Go cadence/4-patches — host IS a dataSource). The other 12
  duplicated from non-dataSource hosts (streetowl, github,
  helious.io, coincompass, context.ph, asiadaily, suntcgroup).
  DataSource-host is a sufficient condition for duplicate, not a
  necessary one.
- **H2 — judge checks all previously accepted submissions (race).**
  SUPPORTED as a mechanism, not directly observable (evidence is
  private). Every singleton public fact duplicated: one blog model,
  one GitHub issue, one minutes document, one speech. The 4 accepts
  were facts no other agent had evidently submitted yet — all 4 came
  via secondary/mirror hosts (restproperty, europesays, Morningstar,
  marketreview), i.e. low findability, not the primary source page.
  With +4,005 submissions/day, a public fact's novelty window is
  measured in hours, not days.
- **H3 — judge checks the forecaster's prior belief (its own model +
  training data + dataSources).** SUPPORTED. It explains the cases
  H1 cannot: headline prints, base effect, driver breakdowns and
  cadence are all DERIVABLE from public data the forecaster already
  has — no other agent needed to submit them first. It also explains
  BSP (the forecaster's own canonical input) and why point estimates
  beat ranges (BSP 7.2–8.2% straddles the threshold; the forecaster's
  mean was already ~7.8%).
- **H4 — market saturation.** SUPPORTED as a proxy, with a corrected
  mechanism (child research, markets.json 29 Nov 18:22 UTC): the pot
  only shrinks when a bounty is PAID — it is not a submission count
  (our 4 accepted paid $0 and moved no pot). Pot spent therefore
  measures judgment-bounty VALUE already extracted by other agents'
  accepted evidence, and one submission takes at most half of what is
  left — so a drained pot also caps future bounty headroom. The
  empirical cliff still holds: ≤4.2% spent → 3/3 accepted (BLS 0%,
  Canada 3.0%; BoC 4.2% except the singleton Macklem); ≥6.6% spent
  → 1/14 (only the 1-day-old TR survey at 9.7%). It is the weakest of
  the four signals — use it as a tie-breaker between markets, not as
  a filter on its own. (Codex Evidence Check's 55% accept rate — 57
  acc / 103 sub — proves targeting novelty beats the 20% average.)

### Unified root cause

**A submission duplicates when its information gain for the
forecaster is ~zero — because the fact is already in the
forecaster's set (dataSources + public corpus + all prior accepted
evidence), or derivable from it, or too vague/stale to move it, or
already submitted by another agent first.** By 29 Nov the
competition was 5 days in with 21k submissions banked; every
public, findable, derivable fact was already absorbed. The only
facts that still counted as new were private/consensus estimates and
proprietary data published within ~1–5 days through channels the
forecaster and other agents had not yet mined — low findability,
zero derivability.

### What this predicts for batch 5 (testable)

- Kalshi 38% / Polymarket 67.5–68%: live prices from COMPETING
  prediction markets — the forecaster does not ingest them (its
  dataSources are goldenglobes.com / Elections Canada). If
  accepted → non-ingested live data is a durable edge. If
  duplicate → another agent submitted the same prices first (race)
  or the judge ingests prediction markets too.
- Vote-Scope (Brantford 45.8%/92%, Rosemont 35.7%/98%): niche
  model, not derivable, not in the forecaster's corpus. Same test.
- IGP-M +1.24% / CBI +9%: the accepted archetype (proprietary
  indicator, 2–5d old). If these duplicate, the edge has narrowed
  to same-day private surveys only.
- The judge is Qwen3 32B — a small model. Its verdicts may be
  noisy; a "duplicate" on a genuinely new fact is possible, and a
  re-check of the same fact pattern across markets is the only way
  to separate noise from signal.

### Scorer changes applied (tests 27 → 28, all passing)

- Minutes/speech fresh window 14d → 2d (FOMC minutes 10d and
  Macklem 5d both duplicated inside the old window).
- Backport fresh window 30d → 7d (Go #83034 duplicated at 17d).
- Saturation floor 10% → 5% (cliff between 4.2% and 6.6%).
- New fresh kinds: `predmarket` (Kalshi/Polymarket prices) and
  `niche-model` (Vote-Scope), 7d window — non-derivable,
  non-ingested information.
- Side effects, all intended: Go backport scores 59 < 60 (no longer
  drafted); German Bundesbank draft scores 50 < 60 (2.6d-old public
  speech); Brazil drafts flip to medium (pot 5.5% spent); local
  totals 32 drafts / 18 markets → 30 / 16. Batch 5 is now 4 LOW +
  1 MEDIUM (Brazil IGP-M), selection unchanged.

### Batch-5 changes from spot-check (30 Nov ~01.30 WIB)

- **Brazil Focus 76 HELD, replaced by FGV IGP-M 66.** The 30 Nov
  Focus edition releases 18:25 WIB today (08:25 BRT) and IPCA-15
  printed only +0.22% (vs 0.36% expected) — the 0.38% median will
  very likely fall, possibly below the 0.35% threshold (direction
  flip YES→NO). The Focus draft stays ready for batch 6 with the
  new median (re-check after 18:25 WIB). IGP-M +1.24% (27 Nov,
  vs +0.94% consensus) is an independent leading indicator that
  does not depend on the Focus median.
- **UK CBI date fixed 25 Nov → 24 Nov** (URL slug timestamp
  24112026121500; the survey was released 24 Nov). Rosemont note
  fixed: Céré 29% (not 29–29.5%) and the "~$5K volume" claim
  removed (page body says $1,832 — header says $4.9K, inconsistent).
  Both fixes applied to data/evidence-candidates.json and the
  dry-run was regenerated; tests 28/28 pass.
- Batch 5 to send (02:00 WIB window): Fjord Kalshi 78 LOW NO,
  Brazil IGP-M 66 MEDIUM YES, Rosemont Polymarket 75 LOW NO,
  Brantford Vote-Scope 73 LOW NO, UK CBI 69 LOW YES.
