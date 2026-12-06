// Gensyn Evidence Mining — local prototype agent (OFFLINE, no Delphi API, no submission)
// Pure Node, zero dependencies. Reads practice markets + evidence candidates,
// scores each candidate, and drafts evidence notes for the best ones.
// Design: novelty + datedness + source authority + relevance + specificity.
// Never submits anything. Real submission needs a Delphi API key + DoraHacks
// registration with the Delphi wallet, both owned by Angga — see README.md.

export const MAX_ITEMS_PER_SUBMISSION = 3;
export const MAX_SUBMISSIONS_PER_MARKET = 3;
export const MIN_SCORE_TO_DRAFT = 60;

// Batch-1 lesson (29 Nov 2026, verdicts checked 23.23 WIB): 1 accepted,
// 4 not_accepted "We already have this information". The October headline
// prints and the generic base-effect arithmetic were already known to the
// forecaster; only the fresh dated survey (28 Nov, 30.10% vs 30.00%) was
// accepted — and even that paid $0 (below_minimum). So a draft that only
// restates the headline print, or only does base-effect arithmetic, is
// high duplicate risk and must NOT be drafted, however high its old score.
// Fresh dated surveys / forecasts / minutes / speeches / models / backport
// records are the pattern that gets accepted.
//
// Batch-6 lesson + RETHINK (30 Nov 2026 ~16.30 WIB, all 31 verdicts:
// 6 accepted / 21 duplicate / 2 unverifiable / 2 irrelevant — batches 5+6
// went 2/11, batch 6 went 0/6). The 31/31 conjunction below now explains
// EVERY verdict with no exceptions:
//
//   accepted  <=>  kind in {private survey, proprietary same-measure
//                    indicator, predmarket price} AND age <= 6d AND not
//                    dataSource content AND not canonical AND not a
//                    singleton AND same measure + same frequency as the
//                    resolution AND statically verifiable.
//   Every reject violates >= 1 conjunct. The clean-kind set went 6/6:
//   TR survey (1.7d), RBC (1.7d), WSJ (2.7d), ADP Pulse (5.7d),
//   Rosemont Polymarket (0.8d), UK CBI (5.8d).
//
// The age cliff is at ~6 days, measured in EXACT hours (not floored
// days): max accept age 5.79d (CBI), min clean-kind failure 6.65d
// (Gerlach model) and 7.04d (S&P PMI survey). The floored-day table
// ("<=5d: 6/14, >=6d: 0/17") understates the window by a day; the
// exact-age gap is 5.79-6.65d, so the fresh window is 6 days, not 7.
// The S&P PMI duplicate at 7.04d is the age-cliff confirmation:
// same kind, same measure, non-singleton, static — only the age
// violated the conjunction.
//
// Kind autopsy (31 verdicts): private survey 4/6 accepted (the 2
// failures are BSP canonical + Chinabank 18.7d stale); proprietary
// indicator 1/3 (IGP-M + IPC-S both wrong measure/frequency);
// predmarket 1/2 (Polymarket static table accepted, Kalshi via the
// 4search mirror unverifiable); niche-model 0/2 (Vote-Scope x2 —
// singletons, H2-proven: a niche model published 28 Nov on one site
// cannot be in the forecaster's prior, so another agent submitted it
// first); minutes/speech 0/3; backport 0/1; headline/base-effect/
// driver/analysis/model 0/13 combined.
//
// Direction split (confounded, NOT encoded): NO drafts 4/8 accepted
// (50%), YES drafts 2/21 (9.5%). The YES pool was mostly official-
// statistics markets with strong forecaster priors; the NO pool was
// mostly fresh private data on low-spent markets. Within the fresh
// band the split narrows (NO 4/7, YES 2/7) and n is tiny. Do not
// hard-code a direction bias; record direction and watch it.
//
// Saturation, re-checked on 31 verdicts: markets <=5% spent went
// 5/11 accepted (45%), markets >5% went 1/20 (5%) — the single
// exception is the 1-day-old TR survey at 9.7%. The 5% floor stands.
// Mechanism correction: the pot only shrinks when a bounty is PAID,
// and all 6 of our accepts paid $0 — the BLS pot is STILL 0.0% spent
// despite 2 accepts. Pot-spent measures paid bounty value extracted,
// not submission volume; a 0% pot can still be heavily mined at $0
// accepts. It is a tie-breaker, not a filter.
//
// Risk labels at send (batches 2-6): LOW 5/12 accepted (42%),
// MEDIUM 0/8 (0%). Consequence encoded below: runAgent drafts LOW
// only. The TR survey is the documented n=1 exception (1-day-old
// private survey, 9.7% spent, would be MEDIUM by saturation) — a
// human may override it, the agent will not draft it.
//
// Absolute score does NOT predict acceptance: 60-65: 1/6, 66-70:
// 2/11, 71-75: 3/10, 76-80: 0/2, 81-99: 0/2. The top-scored drafts
// (Go cadence 86, PH driver 82, Fjord 78, BSP 77) all failed. The
// +25 official-authority bonus and the relevance/specificity points
// reward exactly the content that duplicates. Score is now only a
// tie-breaker INSIDE the low-risk gate, never the ranking signal.
//
// COUNT CORRECTION: the true total is 31 submissions, not 32.
// out/live-receipts.json contains 31 entries (5+5+5+5+5+5+1); the
// "32" in out/batch6-verdicts-2026-11-30.json double-counts the
// batch-6 CBI resend. 6 accepted / 31 = 19.4%.
//
export const DUPLICATE_PENALTY_HEADLINE = 25;
export const DUPLICATE_PENALTY_CANONICAL = 25;
export const DUPLICATE_PENALTY_DATASOURCE = 25;
export const DUPLICATE_PENALTY_SAME_SOURCE = 15;
export const FRESH_BONUS = 10;
export const FRESH_FROM = '2026-11-10';
// Freshness windows are counted back from the scoring time (`now`).
// RETHINK 30 Nov 2026: the window for survey/forecast/indicator/
// predmarket is 6 days, not 7 — exact-age cliff 5.79d (last accept,
// UK CBI) to 6.65d (first clean-kind failure, Gerlach) / 7.04d
// (S&P PMI survey). Minutes and speeches are PUBLIC DOCUMENTS — a
// race, not a slow decay (2: FOMC minutes duplicated at 10.8d,
// Macklem speech at 5.8d); a backport/tracker record is a singleton
// public record (7: Go #83034 duplicated at 17.7d). 'niche-model'
// is NO LONGER in the fresh set: Vote-Scope went 0/2 at 1-2 days
// old — a niche model is a singleton, and the race for it is already
// lost by the time we see it. 'model' is deliberately NOT in this
// set: public models get no fresh bonus. 'indicator' IS in this set
// with a 6-day window, but ONLY when it measures the SAME thing as
// the resolution at the SAME frequency — IGP-M (wholesale) was
// irrelevant to a consumer IPCA question, IPC-S (weekly) was
// irrelevant to a monthly IPCA question. That check is semantic and
// cannot be done by this scorer: it is a manual pre-send gate (see
// docs/RETHINK.md), not a code rule.
export const FRESH_WINDOW_DAYS = { survey: 6, forecast: 6, minutes: 2, speech: 2, backport: 7, indicator: 6, predmarket: 6 };
const FRESH_KINDS = new Set(['survey', 'forecast', 'minutes', 'speech', 'backport', 'indicator', 'predmarket']);
const HEADLINE_KINDS = new Set(['headline', 'base-effect', 'release']);

const OPINION_MARKERS = [
  'i think', 'i believe', 'in my opinion', 'probably', 'likely to win',
  'should win', 'will definitely', 'my prediction', 'i predict',
];
const GENERIC_MARKERS = [
  'inflation is important', 'prices change', 'the market is uncertain',
  'anything can happen', 'economy matters',
];

function hostname(url) {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; }
}
// True when `host` is exactly `domain` or a subdomain of it
// (static.bankofcanada.ca is bankofcanada.ca's host for the MPR PDF,
// and it is just as much a dataSource as bankofcanada.ca itself).
function hostMatchesDomain(host, domain) {
  return host === domain || host.endsWith('.' + domain);
}
function tokenize(text) {
  return (text || '').toLowerCase().replace(/[^a-z0-9%.\s]/g, ' ').split(/\s+/).filter(w => w.length > 2);
}
function keywordOverlap(a, b) {
  const sa = new Set(tokenize(a));
  const sb = new Set(tokenize(b));
  if (!sa.size || !sb.size) return 0;
  let hit = 0; for (const w of sa) if (sb.has(w)) hit++;
  return hit / Math.min(sa.size, sb.size);
}

export function isEvidenceOpen(market, now = new Date()) {
  if (!market) return false;
  if (market.evidenceOpen === false) return false;
  if (market.evidenceCutoffAt && new Date(market.evidenceCutoffAt) <= now) return false;
  if (market.status && market.status !== 'open') return false;
  return true;
}

// Share of a market's judgement pot already paid out (0-100), from the
// live markets.json fields pots/potsRemaining. Null when the market
// carries no pot data (e.g. a practice market without pots). It is the
// best public proxy for how much evidence the forecaster has already
// ingested on a market: <= 4.2% spent went 3/3 accepted in batches 1-2,
// >= 6.6% spent went 1/14 across all 20 verdicts. Refresh pots from
// markets.json before every live batch — the number moves as bounties
// are paid out.
export function potSpentPct(market) {
  const total = Number(market?.pots?.judgement);
  const remaining = Number(market?.potsRemaining?.judgement);
  if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(remaining)) return null;
  return ((total - remaining) / total) * 100;
}

export function scoreEvidence(candidate, market, now = new Date()) {
  const reasons = [];
  let score = 0;
  const claim = `${candidate.claim || ''} ${candidate.note || ''}`.trim();
  const lower = claim.toLowerCase();

  // 1. Verifiability — must have a source URL (15 pts)
  if (candidate.sourceUrl && /^https?:\/\//.test(candidate.sourceUrl)) {
    score += 15; reasons.push('has source URL (+15)');
  } else {
    reasons.push('NO source URL (+0) — unverifiable, will be rejected');
  }

  // 2. Datedness — explicit, parseable date (20 pts)
  const d = candidate.date ? new Date(candidate.date) : null;
  if (d && !isNaN(d)) {
    score += 20; reasons.push(`dated ${candidate.date} (+20)`);
    // No penalty for a date before the market was listed: a dated historical
    // fact (e.g. the October print, published before the market listed) is
    // exactly the kind of base-rate input this task needs. What matters is
    // that the date is explicit and the fact is verifiable, not that it is
    // newer than the listing.
  } else {
    reasons.push('NO usable date (+0)');
  }

  // 3. Source authority (25 pts max)
  const host = hostname(candidate.sourceUrl || '');
  const officialHosts = (market.dataSources || []).map(hostname).filter(Boolean);
  // Batch-3 lesson: a source host that IS one of the market's own
  // dataSources earns NO authority points here — its content is a
  // duplicate by construction, and the duplicate-risk section below
  // marks it high and never drafts it. The +25 below is only for an
  // official host that is NOT a dataSource of this market.
  if (officialHosts.some(d => hostMatchesDomain(host, d))) {
    reasons.push(`source host ${host} is one of this market's own dataSources — content is duplicate by construction, no authority points (batch 3: Philippines driver from psa.gov.ph, China PPI from NBS)`);
  } else if (/(^|\.)(destatis\.de|bfs\.admin\.ch|tuik\.gov\.tr|tcmb\.gov\.tr|fide\.com|kaggle\.com|datatracker\.ietf\.org|pegelonline\.wsv\.de|droughtmonitor\.unl\.edu|psa\.gov\.ph|statcan\.gc\.ca|bls\.gov|stats\.gov\.cn|inegi\.org\.mx|banxico\.org\.mx|go\.dev|bankofcanada\.ca|federalreserve\.gov)$/.test(host)) {
    score += 25; reasons.push(`official source ${host} (+25)`);
  } else if (/tradingeconomics|admiralmarkets|ing\.com|akbank|gedik/.test(host)) {
    score += 15; reasons.push(`secondary / analyst source ${host} (+15)`);
  } else if (host) {
    score += 5; reasons.push(`other source ${host} (+5)`);
  }

  // 4. Relevance to the question + resolution criteria (25 pts max).
  // Overlap is measured against the (short) question, not the long criteria
  // text, and a candidate that names the market's threshold figure gets a
  // bonus — that figure is the whole point of the question.
  const rel = keywordOverlap(claim, market.question);
  let relPts = Math.round(rel * 20);
  const thresholdFigures = (market.question.match(/\d+(\.\d+)?\s*%/g) || []);
  if (thresholdFigures.some(f => claim.includes(f.trim()))) {
    relPts += 5; reasons.push(`names the threshold figure ${thresholdFigures.join(', ')} (+5)`);
  }
  relPts = Math.min(25, relPts);
  score += relPts; reasons.push(`relevance to question ${rel.toFixed(2)} (+${relPts})`);

  // 5. Specificity — a concrete figure / named value (15 pts). The figure
  // may be a percent, an ISO date, a dollar amount, basis points ("25bp"),
  // a written-out date ("18 Nov 2026"), or a comma-grouped number
  // ("21,000 jobs a week") — all of these are concrete values a judge can
  // check, and the batch-1 accepted draft was accepted on its figures.
  if (/\d+(\.\d+)?\s*%/.test(claim) || /\d{4}-\d{2}-\d{2}/.test(claim) || /\$\s?\d/.test(claim)
    || /\d+\s*bp\b/i.test(claim)
    || /\d{1,2}\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+\d{4}/i.test(claim)
    || /\d{1,3}(,\d{3})+/.test(claim)) {
    score += 15; reasons.push('contains a concrete figure/date (+15)');
  } else {
    reasons.push('no concrete figure (+0)');
  }

  // 6. Duplicate risk — the batch-1 AND batch-2 lessons (10 live verdicts,
  // 4 accepted / 6 duplicate, checked 30 Nov 2026 ~00.23 WIB). See the
  // constants block above for the full analysis; the rules below are its
  // executable form. Freshness is measured against `now` (the scoring
  // time), not a fixed calendar date, so a forecast that was fresh a
  // week ago does not keep its bonus forever.
  const kind = (candidate.kind || 'unknown').toLowerCase();
  let duplicateRisk = 'medium';
  const dataSourceHosts = (market.dataSources || []).map(hostname).filter(Boolean);
  if (host && dataSourceHosts.some(d => hostMatchesDomain(host, d))) {
    score -= DUPLICATE_PENALTY_DATASOURCE;
    duplicateRisk = 'high';
    reasons.push(`source host ${host} is a listed dataSource of this market — the forecaster already has its content, duplicate by construction (batch 3: 0/5, incl. Philippines driver from psa.gov.ph and China PPI from NBS) (-${DUPLICATE_PENALTY_DATASOURCE})`);
  } else if (kind === 'official-forecast' || candidate.canonical === true) {
    score -= DUPLICATE_PENALTY_CANONICAL;
    duplicateRisk = 'high';
    reasons.push(`canonical official forecast of the exact number in the question — the authority's own forecast is the single most obvious input and the forecaster already has it (batch 2: BSP 7.2-8.2% duplicated despite being 2 days old) (-${DUPLICATE_PENALTY_CANONICAL})`);
  } else if (HEADLINE_KINDS.has(kind)) {
    score -= DUPLICATE_PENALTY_HEADLINE;
    duplicateRisk = 'high';
    reasons.push(`headline/base-effect/release only — forecaster already has it (batch 1: duplicate) (-${DUPLICATE_PENALTY_HEADLINE})`);
  } else if (candidate.singleton === true) {
    // A SINGLETON fact: the fact itself is published by exactly one
    // source (a niche model/forecast page), not merely linked from one
    // host. The race for it is already lost by the time we see it —
    // H2 proven by the Vote-Scope pair (batch 5+6, 0/2 at 1-2 days
    // old): a niche model published 28 Nov on one site cannot be in
    // the forecaster's prior, so another agent submitted it first.
    // Same pattern: Go #83034 backport, Gerlach model. The flag is
    // set by the researcher in the candidate data, never inferred
    // from the URL. No fresh bonus; medium risk.
    duplicateRisk = 'medium';
    reasons.push(`singleton public fact — only one source publishes it, so it is a race another agent usually wins first (batch 5+6: Vote-Scope 0/2 at 1-2 days old) — medium duplicate risk, no fresh bonus`);
  } else if (FRESH_KINDS.has(kind)) {
    const window = FRESH_WINDOW_DAYS[kind] ?? 7;
    const ageDays = d && !isNaN(d) ? (now - d) / 86400000 : Infinity;
    if (d && !isNaN(d) && candidate.date >= FRESH_FROM && ageDays <= window) {
      score += FRESH_BONUS;
      duplicateRisk = 'low';
      reasons.push(`fresh ${kind} dated ${candidate.date} (${Math.floor(ageDays)}d old, inside the ${window}d window) (accepted pattern) (+${FRESH_BONUS})`);
    } else {
      duplicateRisk = 'medium';
      reasons.push(`fresh-type fact (${kind}) dated ${candidate.date}, ${Number.isFinite(ageDays) ? Math.floor(ageDays) + 'd old — outside the ' + window + 'd fresh window for ' + kind : 'outside the fresh window'} (batch 2: 18-day-old Chinabank forecast duplicated) — medium duplicate risk`);
    }
  } else if (kind === 'driver' || kind === 'revision' || kind === 'analysis') {
    // A driver / revision / analysis of the October release is new
    // information only in its breakdown — the forecaster may already have
    // the underlying release, so it is medium risk, not low.
    duplicateRisk = 'medium';
    reasons.push(`driver/revision/analysis of a known release — medium duplicate risk`);
  } else if (kind === 'model') {
    // Public model projections duplicate even when fresh: the Gerlach
    // model (23 Nov, 6 days old, niche blog) was rejected as duplicate
    // in batch 1. Anyone can find a public model; first submitter wins.
    duplicateRisk = 'medium';
    reasons.push(`public model projection — findable by every agent, first submitter wins (batch 1: 6-day-old Gerlach model duplicated) — medium duplicate risk, no fresh bonus`);
  } else if (kind === 'niche-model') {
    // RETHINK 30 Nov 2026: niche-model is DEMOTED out of the fresh
    // set. Vote-Scope went 0/2 at 1-2 days old (batches 5+6) — a niche
    // model is a singleton, and the race for it is already lost. It is
    // scored exactly like a public model now: medium, no bonus.
    duplicateRisk = 'medium';
    reasons.push(`niche-model forecast — demoted from the fresh set 30 Nov 2026 (Vote-Scope 0/2 at 1-2 days old; a niche model is a singleton and the race is already lost) — medium duplicate risk, no fresh bonus`);
  }

  // Penalties
  // Opinion penalty applies only to an UNSOURCED opinion: a sourced quote
  // (e.g. a governor saying inflation will "probably" end the year below
  // forecast) is a fact about what was said, not our prediction. Before
  // this fix the Macklem speech draft lost 20 points on the word
  // "probably" inside a quote and scored 51.
  if (!candidate.sourceUrl) {
    score -= 20; reasons.push('opinion / prediction without a sourced fact (-20)');
  } else if (OPINION_MARKERS.some(m => lower.includes(m))) {
    reasons.push('contains opinion wording inside a sourced quote — no penalty (sourced fact)');
  }
  if (GENERIC_MARKERS.some(m => lower.includes(m))) {
    score -= 20; reasons.push('generic statement, no new information (-20)');
  }
  // Duplicate: claim is essentially the market question restated, no new fact
  if (keywordOverlap(claim, market.question) > 0.85 && !/\d+(\.\d+)?\s*%/.test(claim)) {
    score -= 15; reasons.push('restates the question, adds no new fact (-15)');
  }

  score = Math.max(0, Math.min(100, score));
  return { score, reasons, duplicateRisk };
}

export function buildNote(candidate, market) {
  // Short, dated, sourced note. No opinion, no prediction of the outcome.
  // Direction is stated explicitly in the note: the raw API has no
  // position/outcome field (verified against the OpenAPI document and the
  // SDK docs page, 29 Nov 2026), so the note text is the only place the
  // direction lives.
  const date = candidate.date || 'undated';
  const figure = candidate.figure ? ` ${candidate.figure}.` : '';
  const dir = (candidate.direction || 'neutral').toLowerCase();
  const dirLine = dir === 'yes'
    ? 'Direction: supports YES — this evidence points to the threshold in the question being met.'
    : dir === 'no'
      ? 'Direction: supports NO — this evidence points to the threshold in the question not being met.'
      : 'Direction: neutral — dated input to the resolution criteria, no directional claim.';
  return [
    `Dated fact (${date}) for: ${market.question}`,
    `${candidate.claim}${figure}`,
    dirLine,
    `Source: ${candidate.sourceUrl}`,
    `Why it matters: ${candidate.whyItMatters || 'it is a dated, sourced input to the resolution criteria that was not in the market description.'}`,
  ].join('\n');
}

export function runAgent(markets, candidates, now = new Date()) {
  const perMarket = [];
  const seenDirections = new Map(); // marketId -> Set(direction) — never hedge both sides
  for (const market of markets) {
    const open = isEvidenceOpen(market, now);
    if (!open) {
      perMarket.push({ market, open: false, reason: 'evidence closed / past cutoff / not open', drafts: [], scored: [] });
      continue;
    }
    const pool = candidates.filter(c => c.marketId === market.id);
    const scored = pool
      .map(c => ({ candidate: c, ...scoreEvidence(c, market, now) }))
      .sort((a, b) => b.score - a.score);
    // Same-source duplicate penalty: several drafts quoting the same URL
    // are, to the judge, one piece of information. In each market the
    // highest-scored draft per source host keeps its score; every later
    // draft from the same host loses 15 points and is at least medium risk.
    const seenHosts = new Map();
    for (const s of scored) {
      const h = hostname(s.candidate.sourceUrl || '');
      if (!h) continue;
      if (seenHosts.has(h)) {
        s.score = Math.max(0, s.score - DUPLICATE_PENALTY_SAME_SOURCE);
        if (s.duplicateRisk === 'low') s.duplicateRisk = 'medium';
        s.reasons.push(`same source host ${h} as a higher-scored draft in this market (-${DUPLICATE_PENALTY_SAME_SOURCE})`);
      } else {
        seenHosts.set(h, true);
      }
    }
    scored.sort((a, b) => b.score - a.score);
    // Market saturation (re-checked on all 31 verdicts, RETHINK 30
    // Nov 2026): the share of the judgement pot already paid out is
    // a public proxy for how much evidence the forecaster has already
    // ingested on this market. Markets with <= 5% spent went 5/11
    // accepted (45%); markets with > 5% spent went 1/20 (5%) — the
    // single exception is the 1-day-old Turkey survey at 9.7%. The
    // cliff is at 5%; the floor stays 5%. Above 5% spent, even a fresh
    // low-risk draft is at best medium.
    // Mechanism correction: the pot only shrinks when a bounty is
    // PAID, and all 6 of our accepts paid $0 — the BLS pot is STILL
    // 0.0% spent despite 2 accepts. Pot-spent measures paid bounty
    // value extracted, not submission volume; a 0% pot can still be
    // heavily mined at $0 accepts. It is a tie-breaker, not a filter.
    const spent = potSpentPct(market);
    if (spent !== null && spent > 5) {
      for (const s of scored) {
        if (s.duplicateRisk === 'low') {
          s.duplicateRisk = 'medium';
          s.reasons.push(`market saturation: ${spent.toFixed(1)}% of the judgement pot already paid out — duplicate risk raised to medium (20 verdicts: markets >=6.6% spent went 1/14 accepted, markets <=4.2% went 3/3)`);
        }
      }
    }
    // Ranking is by duplicate risk FIRST, then score: a fresh low-risk
    // draft outranks a stale medium-risk one even if the stale one scored
    // higher. This matters when the fresh evidence points the other way —
    // e.g. Canada: the fresh RBC forecast (NO, 6.5%) displaces the stale
    // October youth-unemployment driver (YES), and BLS: the fresh WSJ/ADP
    // consensus (NO, +80k) displaces the stale October earnings driver
    // (YES). The no-hedging rule below then keeps only the fresh side;
    // the market stance flips on new data instead of the stale draft
    // vetoing the fresh one. High duplicate-risk drafts are excluded
    // outright (batch-1 lesson): a headline print or a base-effect
    // restatement is not sent, however high its pre-penalty score was.
    // RETHINK 30 Nov 2026 — LOW ONLY. Medium-risk drafts are no longer
    // drafted at all: batches 2-6, LOW went 5/12 accepted (42%),
    // MEDIUM went 0/8 (0%). The mediums are still listed in `scored`
    // with their reasons, so a human can see them and override — the
    // documented n=1 exception is the 1-day-old Turkey survey (9.7%
    // spent, would be MEDIUM by saturation, accepted) — but the agent
    // will not draft them. Score is a tie-breaker INSIDE the low-risk
    // gate only: absolute score does not predict acceptance (60-65:
    // 1/6, 66-70: 2/11, 71-75: 3/10, 76-80: 0/2, 81-99: 0/2).
    const riskRank = { low: 0, medium: 1, high: 2 };
    scored.sort((a, b) => (riskRank[a.duplicateRisk] - riskRank[b.duplicateRisk]) || (b.score - a.score));
    // No hedging: keep only the best candidate per direction claim.
    const kept = [];
    const directions = new Set();
    for (const s of scored) {
      if (s.score < MIN_SCORE_TO_DRAFT) continue;
      if (s.duplicateRisk !== 'low') continue;
      if (!s.candidate.sourceUrl) continue;
      if (!s.candidate.date) continue;
      const dir = (s.candidate.direction || 'neutral').toLowerCase();
      if (dir !== 'neutral' && directions.has(dir === 'yes' ? 'no' : 'yes')) continue;
      directions.add(dir);
      kept.push(s);
      if (kept.length >= MAX_ITEMS_PER_SUBMISSION) break;
    }
    const drafts = kept.map(s => ({
      marketId: market.id,
      question: market.question,
      score: s.score,
      duplicateRisk: s.duplicateRisk,
      kind: s.candidate.kind || 'unknown',
      reasons: s.reasons,
      note: buildNote(s.candidate, market),
      sourceUrl: s.candidate.sourceUrl,
      date: s.candidate.date,
      direction: s.candidate.direction || 'neutral',
    }));
    perMarket.push({ market, open: true, reason: '', potSpentPct: spent, drafts, scored });
  }
  const totalDrafts = perMarket.reduce((n, m) => n + m.drafts.length, 0);
  const marketsCovered = perMarket.filter(m => m.drafts.length > 0).length;
  return {
    now: now.toISOString(),
    totalDrafts,
    marketsCovered,
    meetsPrizeMinimum: totalDrafts >= 10 && marketsCovered >= 3,
    perMarket,
  };
}
