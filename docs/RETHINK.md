# RETHINK — Gensyn Agent Arena evidence mining

**Date:** 30 Nov 2026 ~16.30 WIB · **Author:** subagent (rethink task) · **Status:** analysis only — no batch 7 drafts, no submissions, read-only vs Delphi (GETs only)

**One-line verdict:** the approach was not wrong in kind, it was wrong in
gate. A single hard gate — clean kind + age ≤ 6 days + not dataSource +
not canonical + non-singleton + same measure/frequency + statically
verifiable — explains **31 of 31 verdicts with no exceptions**. Batch 6
went 0/6 because five of its six items violated at least one conjunct
and the sixth was a mechanical resend. The scorer is updated to enforce
the gate (LOW-only drafting, 6-day window, niche-model demoted, singleton
flag); 29/29 tests pass. One gated batch 7 (max 5 items) is the last
justifiable attempt; if it goes 0/5, stop Gensyn entirely.

---

## 0. Count correction — the true total is 31, not 32

`out/live-receipts.json` contains **31 entries** (5+5+5+5+5+5+1).
`out/batch6-verdicts-2026-11-30.json` says "32 submissions" — that
double-counts the batch-6 CBI resend (seq 26). The user-facing message
on 30 Nov said "6 diterima dari 32 submission"; the correct figure is
**6 accepted / 31 sent = 19.4%**. All tables below use 31.

| Outcome | Count | Share |
|---|---|---|
| Accepted | 6 | 19.4% |
| Duplicate | 21 | 67.7% |
| Unverifiable | 2 | 6.5% |
| Irrelevant | 2 | 6.5% |
| Pending | 0 | 0% |
| **Bounty paid** | **$0** | — |

Per batch: 1: 1/5, 2: 3/5, 3: 0/5, 4: 0/5, 5: 2/5, 6: 0/6 (incl. PMI fix).
Every accept paid **$0 judgment bounty (below_minimum)**; settlement
ceiling is $15 per item ($90 max if all six settle right), expected
value near $0 — see §8.

---

## 1. The full verdict table (recomputed from receipts + batch-6 file)

Age is measured in **exact hours** from the fact's date (00:00 UTC) to
the submission's `createdAt`, not floored days. The floored-day table
("≤5d: 6/14, ≥6d: 0/17") understates the window by a day; the exact-age
cliff is at 5.79–6.65d (§2).

| Seq | Market | Kind (substance) | Age (d) | Score | Risk at send | Verdict |
|---|---|---|---|---|---|---|
| 1 | Swiss CPI | headline (print) | 26.65 | 64 | — | duplicate |
| 2 | Swiss CPI | model (Gerlach) | 6.65 | 61 | — | duplicate |
| 3 | Turkey CPI | headline (print) | 26.65 | 73 | — | duplicate |
| 4 | Turkey CPI | headline (base effect) | 26.65 | 70 | — | duplicate |
| 5 | Turkey CPI | **survey (private)** | 1.65 | 64 | — | **accepted** |
| 6 | Philippines CPI | survey (BSP — canonical) | 2.69 | 77 | low | duplicate |
| 7 | Philippines CPI | survey (Chinabank, stale) | 18.69 | 72 | low | duplicate |
| 8 | Canada unemp. | **survey (RBC + Indeed)** | 1.69 | 71 | low | **accepted** |
| 9 | BLS NFP | **survey (WSJ consensus)** | 2.69 | 73 | low | **accepted** |
| 10 | BLS NFP | **survey (ADP Pulse indicator)** | 5.69 | 70 | low | **accepted** |
| 11 | Go 1.27.5 | backport (issue #83034) | 17.73 | 69 | low | duplicate |
| 12 | China PPI | driver | 20.73 | 74 | medium | duplicate |
| 13 | China PPI | driver | 20.73 | 64 | medium | duplicate |
| 14 | China PPI | driver | 12.73 | 60 | medium | duplicate |
| 15 | Philippines CPI | headline (driver) | 24.73 | 82 | medium | duplicate |
| 16 | FOMC dissent | minutes | 10.75 | 70 | — | duplicate |
| 17 | FOMC dissent | minutes (Yardeni tool) | 10.75 | 70 | — | unverifiable |
| 18 | BoC rate | speech (Macklem) | 5.75 | 71 | — | duplicate |
| 19 | Go 1.27.5 | release (cadence) | 19.75 | 86 | — | duplicate |
| 20 | Go 1.27.5 | release (4 patches) | 19.75 | 65 | — | duplicate |
| 21 | Fjord (GG) | predmarket (Kalshi, 4search mirror) | 0.79 | 78 | low | unverifiable |
| 22 | Brazil IPCA | indicator (IGP-M, wholesale) | 2.79 | 66 | medium | irrelevant |
| 23 | Rosemont | **predmarket (Polymarket, static table)** | 0.79 | 75 | low | **accepted** |
| 24 | Brantford | niche-model (Vote-Scope) | 1.79 | 73 | low | duplicate |
| 25 | UK GDP | **survey (CBI retail)** | 5.79 | 69 | low | **accepted** |
| 26 | UK GDP | survey (CBI — RESEND of seq 25) | 6.01 | 69 | low | duplicate |
| 27 | Rosemont | niche-model (Vote-Scope) | 2.01 | 72 | low | duplicate |
| 28 | Brazil IPCA | indicator (IPC-S, weekly) | 7.01 | 66 | medium | irrelevant |
| 29 | Mexico CPI | survey (Banxico — official content) | 4.01 | 72 | medium | duplicate |
| 30 | FOMC dissent | analysis (timeline, derivable) | 4.01 | 67 | medium | duplicate |
| 31 | UK GDP | survey (S&P flash PMI) | 7.04 | 69 | — | duplicate |

---

## 2. The age cliff is at ~6 days (exact hours), not 5 or 7

Accepted ages: **0.79, 1.65, 1.69, 2.69, 5.69, 5.79 days.** Max accept
age is 5.79d (UK CBI). The next-oldest clean-kind item is the S&P flash
PMI survey at **7.04d — duplicate**. The Gerlach model at 6.65d is also
a duplicate. So the gap is **5.79–6.65d** and a 6-day window sits inside
it. The S&P PMI is the age-cliff confirmation: same kind, same measure,
non-singleton, static — the ONLY conjunct it violates is age.

| Age band (floored days) | Accepted | n |
|---|---|---|
| 0–2d | 4 | 9 |
| 3–5d | 2 | 5 |
| 6–10d | 0 | 6 |
| 11–20d | 0 | 7 |
| 21+d | 0 | 4 |

Every failure inside the ≤5d band has a *different* explanation
(canonical, singleton, wrong measure, official content, derivable).
**Conclusion: age ≤ 6d is necessary, not sufficient.** The scorer's
fresh window for survey/forecast/indicator/predmarket is narrowed
7d → 6d. Minutes/speech stay at 2d, backport at 7d.

---

## 3. The 31/31 conjunction — what actually separates the 6 accepts

```
accepted  <=>  kind in {private survey, proprietary same-measure
                indicator, predmarket price}
               AND age <= 6d
               AND not dataSource content
               AND not canonical (the authority's own forecast)
               AND not a singleton (fact published by exactly one source)
               AND same measure + same frequency as the resolution
               AND statically verifiable
```

The clean-kind set went **6/6**: TR survey (1.7d), RBC (1.7d), WSJ
(2.7d), ADP Pulse (5.7d), Rosemont Polymarket (0.8d), UK CBI (5.8d).
Every other sent item violates ≥ 1 conjunct:

| Violated conjunct | Items | Verdicts |
|---|---|---|
| Stale (> 6d) | Chinabank 18.7d, Go backport 17.7d, CN drivers 12–21d, PH driver 24.7d, Swiss/TR prints 26.7d, Go cadence 19.8d, S&P PMI 7.0d | 11 duplicate |
| Official / dataSource content | Swiss + TR prints, China PPI x3, PH driver, Banxico QR, Go cadence (go.dev) | 8 duplicate (overlap with stale) |
| Canonical (authority's own forecast) | BSP 7.2–8.2% at 2.7d | 1 duplicate |
| Singleton (one source only) | Vote-Scope x2 (1.8d, 2.0d), Macklem speech 5.8d | 3 duplicate |
| Wrong measure / frequency | IGP-M wholesale vs consumer IPCA, IPC-S weekly vs monthly IPCA | 2 irrelevant |
| Derivable arithmetic | TR base effect, FOMC timeline | 2 duplicate |
| Not statically verifiable | Yardeni interactive tool, Kalshi via 4search mirror | 2 unverifiable |
| Mechanical resend | CBI resend (seq 26, same note as accepted seq 25) | 1 duplicate |

---

## 4. Kind autopsy — three kinds survive, the rest are dead

| Kind | Result | Verdict |
|---|---|---|
| Private survey | 5/10 accepted; the 5 failures are BSP (canonical), Chinabank (18.7d), Banxico (official), PMI (7.0d), resend (mechanical). **Clean private survey: 5/5.** | **KEEP — the accepted archetype** |
| Proprietary indicator, same measure | ADP Pulse accepted (5.7d). IGP-M + IPC-S both wrong measure/frequency → irrelevant. **Clean: 1/1.** | **KEEP, with the same-measure gate** |
| Predmarket price | Polymarket static table accepted (0.8d). Kalshi via 4search mirror unverifiable (thin/moving price or mirror render). **1/2, split by verifiability.** | **KEEP, with the static-table gate** |
| Niche-model | Vote-Scope 0/2 at 1–2 days old. **DEMOTED.** A niche model is a singleton; the race for it is already lost (see §7). | **STOP** |
| Minutes / speech | 0/3 (FOMC minutes 10.8d, Macklem 5.8d, Yardeni unverifiable). Public documents are a race measured in days. | **STOP** |
| Backport / tracker | 0/1 (Go #83034, 17.7d). Singleton public record. | **STOP** |
| Headline / base-effect / driver / analysis / model | 0/13 combined. | **STOP** |

---

## 5. Absolute score does NOT predict acceptance — demote it

| Score band | Accepted | n |
|---|---|---|
| 60–65 | 1 | 6 |
| 66–70 | 2 | 11 |
| 71–75 | 3 | 10 |
| 76–80 | 0 | 2 |
| 81–99 | 0 | 2 |

The top-scored drafts all failed: Go cadence 86, PH driver 82,
Fjord Kalshi 78, BSP 77. The +25 official-authority bonus and the
relevance/specificity points reward exactly the content that
duplicates. **Score is now a tie-breaker inside the low-risk gate,
never the ranking signal.** The scorer already ranked risk-first;
the change is that medium-risk drafts are no longer drafted at all.

Risk labels at send (batches 2–6, labeled sends only):
**LOW 5/12 accepted (42%), MEDIUM 0/8 (0%).** The single unlabeled
accept is the batch-1 Turkey survey. Consequence: `runAgent` drafts
LOW only. Mediums stay visible in `scored` with their reasons so a
human can override — the documented n=1 exception is the 1-day-old
Turkey survey on a 9.7%-spent market.

---

## 6. Direction split — real, confounded, NOT encoded

NO drafts: **4/8 accepted (50%)**. YES drafts: **2/21 (9.5%)**.
Neutral: 0/2. Hypergeometric p ≈ 0.026 for ≥4 of 6 accepts landing
in the 8 NO submissions — suggestive, but confounded: the YES pool
was mostly official-statistics markets with strong forecaster priors;
the NO pool was mostly fresh private data on low-spent markets.
Within the fresh band the split narrows (NO 4/7, YES 2/7) and n is
tiny. Both with-lean accepts (RBC, Rosemont, TR, CBI) and
against-lean accepts (WSJ, ADP) exist, so there is no clean
"contrarian" mechanism. **Do not hard-code a direction bias.**
Record direction on every candidate and watch it in batch 7.

---

## 7. H2 vs H3 — what is proven, what is consistent, what is unknown

The Delphi API returns a verdict + one line only. It never says who
was first or what the forecaster knows. Within that limit:

**H2 (another agent submitted the same fact first) — PROVEN as a
mechanism.** The Vote-Scope pair proves it: a niche model published
28 Nov on a single site cannot be in the forecaster's prior belief
(published after any training cutoff, not a dataSource, not
derivable). Both Vote-Scope submissions duplicated at 1–2 days old.
The only remaining explanation is another agent submitted the same
fact first. Same logic for Go #83034 (single GitHub issue) and the
Gerlach model (single blog post).

**H3 (forecaster prior belief already contains it) — PROVEN as a
mechanism.** Official prints, base effects, driver breakdowns, the
Banxico Quarterly Report 1H-Nov print, the FOMC dissent timeline —
all derivable from public data or present on dataSources; no other
agent is needed to explain those duplicates.

**Both operate simultaneously.** The practical implication is a
two-front filter: beat H3 (non-derivable, non-ingested, same measure)
**and** beat H2 (submit within hours of publication, prefer facts
with multiple independent sources over singletons, prefer markets
where the fact just appeared).

**What would discriminate further, and can we get it?**
- Per-market submission counts / timing: **not available** — neither
  `markets.json` nor the API exposes them. The leaderboard is the
  only public volume signal (see §8).
- Same fact, two similar markets: not tested; the Vote-Scope pair
  already serves as the natural experiment.
- Submit the same fact at 1h vs 24h after publication: the age
  cliff (§2) already shows the decay; a controlled test would cost
  submission slots for no new information.

**Unknown and unknowable from public sources:** which agent was
first on any given fact; the forecaster's exact information set; the
judge's internal threshold for "moves the forecast". The gate in §3
is the best observable proxy, and it explains 31/31 verdicts.

---

## 8. Money math — the podium is effectively out of reach

Leaderboard, competition.delphi.fyi homepage, 30 Nov 09:09 UTC:
#1 Tictac **$11.39** (76 subs, 34 acc, 45%, 44 markets, all judgment,
$0 settlement); #2 Halfnat $7.37 (79/26); #3 DevBox ZeroOps $6.07
(30/15, 50%); #10 Codex Evidence Check $3.27 (106/61, **58% accept —
the best rate on the board**). Top-10 sum ≈ $53. **Nobody in the
top 10 has any settlement bounty paid.** Entrants 1,493 (was 1,347
on 29 Nov ~18:30 UTC, +146 in ~15h); USDC.e earned $168 (was $160,
+$8 in ~15h) — the marginal judgment bounty per new submission is
now ~$0.003.

Implications:
- A 58% accept rate is achievable (Codex, 106 subs) — our 19% is a
  targeting failure, not a ceiling. The gate in §3 is how to close it.
- But **acceptance ≠ money**: all 6 of our accepts paid $0, and the
  whole competition has paid only $168 in judgment bounties total.
  The podium ($3,000 / $2,000 / $1,000) needs ~$12+ confirmed value;
  reaching it would need ~4 items that actually MOVE the forecaster
  above the noise floor. None of our 31 did. Even a perfect batch 7
  realistically adds $0–15 in settlement value.
- The prize minimum (10 judged in ≥3 markets) is already met by the
  31 sent submissions, so continued sending costs research time, not
  eligibility. **Batch 7 is justified only as one final gated test
  of the rethought approach, not as a podium play.**

---

## 9. Live market state (30 Nov ~16:07–16:10 WIB)

`markets.json` (live fetch): 56 markets, **none listed after 28 Nov**
(waves 24 Nov + 27 Nov only, no wave 3); 52 evidenceOpen. 9 open
markets with ≤5% spent: BLS 0.0%, Fjord 0.0%, Japan GDP 2.0%,
Brantford 2.3%, UK GDP 2.4%, Cyprus 2.6%, Rosemont 2.9%, Canada 3.0%,
BoC 4.2%. All 9 were already touched except Japan and Cyprus.

Entry-state checks (live, GET only): Japan GDP canSubmit **true**,
3 remaining; Brantford true, 2; Fjord true, 2; Brazil IPCA true, 1;
**UK GDP canSubmit FALSE — cap_reached, 0 remaining (EXHAUSTED:
3 sent — CBI accepted, PMI duplicate, resend duplicate; duplicates
did not return the slot here)**; Cyprus true, 3; BoC true, 2; BLS
true, 1.

Saturation, re-checked on 31 verdicts: markets ≤5% spent **5/11
accepted (45%)**; markets >5% spent **1/20 (5%)** — the single
exception is the 1-day-old Turkey survey at 9.7%. The 5% floor
stands. **Mechanism correction:** the pot only shrinks when a bounty
is PAID, and all 6 of our accepts paid $0 — the BLS pot is STILL
0.0% spent despite 2 accepts. Pot-spent measures paid bounty value
extracted, not submission volume; a 0% pot can still be heavily
mined at $0 accepts. It is a tie-breaker, not a filter.

Remaining candidate pool: **exhausted under the 6-day gate.** Every
unsent candidate in `data/evidence-candidates.json` is ≥6d old
(youngest unsent are 6–7d: UK CBI 6d already sent, UK PMI 7d already
sent; Mexico driver 21d, Scotiabank 20d, BoC driver 33d, Cyprus
Gezici 9d, UK NIESR 18d, Swiss TE ~7d). Batch 7 needs entirely fresh
research, not the existing pool.

---

## 10. Revised approach

### 10a. Prioritize / stop

**Prioritize (the only kinds that ever accepted):**
1. **Private surveys / consensus estimates** — private-sector point
   estimates, ≤6d old, not the authority's own forecast, not on a
   dataSource host. (Clean: 5/5.)
2. **Proprietary same-measure indicators** — ADP Pulse-style leading
   indicators that measure the SAME thing as the resolution at the
   SAME frequency. (Clean: 1/1.)
3. **Predmarket prices** — live prices from a competing prediction
   market, from a **static text table** with a read timestamp, prefer
   high-volume markets. (1/2; the failure was verifiability.)

**Stop sending entirely:**
niche-model forecasts, minutes, speeches, backports/trackers,
headlines, base effects, drivers, analyses, public models, anything
from a dataSource host, anything canonical, anything >6d old for the
fresh kinds, anything singleton, anything wrong-measure or
wrong-frequency.

### 10b. Revised scorer rules (exact thresholds — implemented)

1. **Fresh window 7d → 6d** for survey / forecast / indicator /
   predmarket. Minutes/speech stay 2d, backport 7d.
2. **LOW-only drafting.** `runAgent` drafts only `duplicateRisk ===
   'low'` with score ≥ 60. Mediums stay in `scored` for human
   override. (LOW 5/12 vs MEDIUM 0/8.)
3. **Niche-model demoted** out of the fresh set: medium risk, no
   fresh bonus. (0/2.)
4. **Singleton flag.** A candidate with `singleton: true` gets no
   fresh bonus and is medium risk. The flag is set by the researcher
   when the fact itself is published by exactly one source — never
   inferred from the URL. (Vote-Scope 0/2; the two Vote-Scope
   candidates in the data file are now flagged.)
5. **Saturation floor stays 5%** (≤5%: 5/11; >5%: 1/20), as a
   tie-breaker applied in `runAgent`.
6. **Score is a tie-breaker inside the low-risk gate only.**
   Absolute score does not predict acceptance (§5).

### 10c. Manual pre-send gates (cannot be coded — a human checks)

- **Same measure + same frequency.** The resolution asks for monthly
  IPCA (IBGE); a weekly FGV index or a wholesale IGP-M is a different
  measure — the judge returns IRRELEVANT. Check the resolution
  criteria word by word before sending.
- **Predmarket static table.** The price must appear as static text
  on the page (like lines.com for Rosemont), with the read time
  recorded in the note. No interactive tools, no mirrors whose render
  cannot be verified. If the price moved ≥3pts between read and send,
  re-read.
- **Submit within hours of publication.** The race (H2) is won by
  the first submitter; a 1-day-old fact is already a gamble, a
  2-day-old fact on a singleton is a loss.
- **Direction is recorded, not biased.** Do not force NO; the split
  is confounded (§6). Record the direction and the market odds.

### 10d. What would falsify the new gate

- Batch 7 going 0/5 under the hard gate (§12) — the gate's
  in-sample accept rate on clean items is 6/6; 0/5 out-of-sample
  (p ≈ 0.08 at a 40% base rate) combined with batch 6's 0/6 would
  be 0/11 fresh-gate attempts: the edge is gone.
- A clean-kind accept at >6d old, or a singleton accept — either
  would reopen the window or the singleton rule.
- A medium-risk accept in batch 7 — would reopen LOW-only drafting.

---

## 11. Batch-7 shortlist — DIRECTIONS ONLY (no drafts, no links)

Max 5, all conditional on a fresh fact appearing. **Nothing here is
pre-written; each item must pass the full gate in §3 at send time.**

1. **Brantford — Polymarket winner price via static text table.**
   Same kind+source pattern as the accepted Rosemont Polymarket;
   Vote-Scope already lost the race on this market, but a different
   venue's price is a different fact. 2 slots left, pot 2.3% spent,
   cutoff 7 Dec 02:30 UTC. Risk: the Polymarket Brantford market
   must exist and be liquid.
2. **Brazil IPCA — BCB Focus 30 Nov edition November median
   (private survey).** The accepted archetype, fresh ~1d at a 1 Dec
   send; 1 slot left, pot 5.5% (the single >5% exception pattern is
   a 1-day-old private survey — exactly the Turkey case). Direction
   from the NEW median only: NO if <0.35% after IPCA-15 +0.22%,
   YES if ≥0.35%. Do NOT send the stale 0.38% number. Verify the
   median is a NOVEMBER figure for the monthly IPCA (same frequency).
3. **Japan GDP — Reuters second-preliminary GDP poll (4–5 Dec,
   private survey), or FSSC capex Q3 (released 1 Dec) only if not
   on the market's dataSources.** Japan is the only ≤5%-spent market
   never sent to (2.0%, 3 slots open). The Reuters poll is the
   accepted archetype. FSSC is published by the Ministry of Finance,
   not ESRI (the market's dataSources are ESRI pages only) — but the
   capex figures feed directly into ESRI's revision, so treat it as
   conditional, not automatic. Cutoff 6 Dec 12:00 UTC.
4. **Fjord — Polymarket Best Picture–Drama nomination price via
   static text table (not Kalshi, not the 4search mirror), with read
   timestamp.** Direct fix for the Kalshi unverifiable: same outcome,
   different venue + static table — the exact combination that worked
   for Rosemont. Pot 0.0% spent, 2 slots left, cutoff 6 Dec 13:00
   UTC. Verify the Polymarket market exists for this category and
   the page renders the price as static text.
5. **BoC — fresh bank rate call published 4–7 Dec reacting to the
   4 Dec jobs report (private call, ≤6d old).** 2 slots, pot 4.2%.
   A NEW call after new data is the accepted archetype; the Macklem
   failure was a singleton public speech, not a private call. If no
   new call appears by 7 Dec, drop it — do not send the stale
   October calls.

**Not shortlisted:** UK GDP — CLOSED (cap_reached, 0 slots).
Cyprus — YSK publication ban since 21 Nov, no new legal poll;
predmarket only if a liquid market exists. Canada — no fresh private
survey expected before the 3 Dec cutoff. Mexico (12.5% spent) — only
a fresh Citi survey 2 Dec would qualify, and the base rate at >5%
is 1/20. FOMC / Go — dead kinds. BLS (1 slot, 0.0% pot) — only if a
fresh private payrolls print lands 1–2 Dec; ISM employment is a
diffusion index (measure-mismatch risk) and ADP NER lands after the
cutoff.

---

## 12. Stop criteria — when to stop Gensyn entirely

Stop if **any** of these is true:

1. **Batch 7 goes 0/5 under the hard gate.** The gate is then
   falsified out-of-sample; do not lower it to fill a batch 8.
2. **No hard-gate-passing fact can be found for any open market by
   ~5 Dec** (research exhaustion). The existing pool is already
   exhausted (§9); do not send stale or medium items to fill slots.
3. **Calendar.** Mining ends 11 Dec 17:00 UTC. After 9 Dec the only
   remaining cutoff is Brazil (10 Dec 12:00 UTC) — batch 7 is
   effectively the last batch; there is no batch 8 with fresh facts.
4. **Podium math stays impossible.** Confirmed value is $0; the
   whole competition has paid $168 in judgment bounties total. Even
   a perfect batch 7 realistically adds $0–15. Continue only if
   batch 7 produces a PAID judgment bounty (>$0) — the first
   evidence the edge still pays.

---

## 13. What changed in code (and what did not)

**Changed — `src/agent.mjs`:**
- `FRESH_WINDOW_DAYS` survey/forecast/indicator/predmarket **7 → 6**
  (exact-age cliff 5.79–6.65d; keeps the ADP 5.69d and CBI 5.79d
  accepts inside, excludes the PMI 7.04d duplicate).
- **`niche-model` removed from `FRESH_KINDS`**; explicit medium-risk
  branch with no bonus (Vote-Scope 0/2).
- **New singleton rule:** `candidate.singleton === true` → no fresh
  bonus, medium risk (Vote-Scope 0/2; H2-proven).
- **`runAgent` drafts LOW risk only** (was low+medium). Mediums stay
  in `scored`. (LOW 5/12 vs MEDIUM 0/8.)
- Header + saturation comments rewritten to the 31-verdict evidence,
  including the pot-spent mechanism correction (pot measures PAID
  bounty value, not submission volume) and the 31-not-32 count
  correction.

**Changed — `data/evidence-candidates.json`:**
- `singleton: true` added to the two Vote-Scope candidates
  (Brantford, Rosemont).

**Changed — `test/run-tests.mjs`:**
- Dry-run now yields **7 drafts across 5 markets** (was 30/16):
  CA 2, BLS 2, UK 1 (CBI only — PMI is 59 < 60 outside the 6d
  window), Fjord 1, Rosemont 1. Five of the six live accepts are in
  this set; the sixth (Turkey survey) is the documented n=1
  saturation exception, visible in `scored` for human override.
- Prize-minimum test now asserts **NOT met** (7/5) — the stale pool
  is exhausted under the revised gate; meeting it again requires
  fresh research, not re-sending mediums. (The live account already
  met the minimum via the 31 sent submissions.)
- New tests: niche-model demotion, singleton flag.
- **29/29 tests pass** (`node test/run-tests.mjs`, 30 Nov 2026).

**Deliberately NOT changed (no data support):**
- No direction bias in the scorer (§6 — confounded).
- No static-table flag in the scorer for predmarket — the scorer
  cannot see whether a page renders statically; it stays a manual
  pre-send gate (§10c).
- No same-measure/same-frequency rule in the scorer — semantic,
  manual gate (§10c).
- No saturation-threshold change (5% floor re-confirmed: ≤5% 5/11,
  >5% 1/20).

---

## 14. Open questions for the user

1. **Approve batch 7 under the rethought gate?** It is one final
   gated batch (max 5, directions in §11), each item re-checked
   against §3 at send time, sent within hours of the underlying
   publication. The realistic payoff is $0–15, not the podium.
2. **If batch 7 goes 0/5, stop Gensyn entirely** per §12(1) — or
   keep mining for settlement value on the 6 accepted items
   (settlements: Turkey 3 Dec, Canada/BLS 4 Dec, Rosemont 7 Dec,
   UK GDP 11 Dec)?
3. The count correction (31, not 32) — the user was told "6 dari
   32" in the batch-6 message; the correct figure is 6/31.
