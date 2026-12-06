#!/usr/bin/env node
// Local tests — no network, no API key, no submission.
// Run: node test/run-tests.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isEvidenceOpen, scoreEvidence, runAgent, MAX_ITEMS_PER_SUBMISSION, MIN_SCORE_TO_DRAFT } from '../src/agent.mjs';

const NOW = new Date('2026-11-29T14:30:00Z');
const markets = JSON.parse(readFileSync(new URL('../data/practice-markets.json', import.meta.url), 'utf8'));
const candidates = JSON.parse(readFileSync(new URL('../data/evidence-candidates.json', import.meta.url), 'utf8'));
const byId = id => markets.find(m => m.id === id);
const cand = (marketId, i) => candidates.filter(c => c.marketId === marketId)[i];

let passed = 0;
function check(name, fn) { fn(); passed++; console.log(`ok ${passed} - ${name}`); }

check('October headline print is HIGH duplicate risk and below the draft threshold (batch-1 lesson)', () => {
  // Batch 1: the October headline print was rejected as duplicate
  // ("We already have this information"). It used to score >= 70 and be
  // drafted; now the headline penalty (-25) must push it below 60 and the
  // agent must never draft it.
  const s = scoreEvidence(cand('de-cpi-nov-2026', 0), byId('de-cpi-nov-2026'), NOW);
  assert.equal(s.duplicateRisk, 'high', `expected risk high, got ${s.duplicateRisk}`);
  assert.ok(s.score < MIN_SCORE_TO_DRAFT, `expected <${MIN_SCORE_TO_DRAFT}, got ${s.score}: ${s.reasons.join('; ')}`);
});

check('opinion without source/date is rejected (< 40)', () => {
  const s = scoreEvidence(cand('de-cpi-nov-2026', 3), byId('de-cpi-nov-2026'), NOW);
  assert.ok(s.score < 40, `expected <40, got ${s.score}`);
});

check('generic statement with no new information is rejected (< 60)', () => {
  const s = scoreEvidence(cand('de-cpi-nov-2026', 4), byId('de-cpi-nov-2026'), NOW);
  assert.ok(s.score < 60, `expected <60, got ${s.score}`);
});

check('Turkey survey evidence (30.10% vs 30.00% threshold) scores >= 70 — medium risk only because the Turkey pot is 9.7% spent (root-cause rule: saturation floor is 5%)', () => {
  const s = scoreEvidence(cand('tr-cpi-nov-2026', 1), byId('tr-cpi-nov-2026'), NOW);
  assert.ok(s.score >= 70, `expected >=70, got ${s.score}`);
  // The survey itself is the accepted archetype (1 day old, private point
  // estimate, +10 fresh bonus kept: score 74). The medium label comes
  // from runAgent's saturation floor, not from scoreEvidence — see the
  // wave-2 counts test. scoreEvidence alone still rates it low.
  assert.equal(s.duplicateRisk, 'low', `expected risk low from scoreEvidence alone, got ${s.duplicateRisk}`);
});

check('Swiss Gerlach model evidence scores >= 60 but is medium risk with no fresh bonus (batch-1 lesson: public model duplicated at 6 days old)', () => {
  const s = scoreEvidence(cand('ch-cpi-nov-2026', 1), byId('ch-cpi-nov-2026'), NOW);
  assert.ok(s.score >= 60, `expected >=60, got ${s.score}`);
  assert.equal(s.score, 61, `expected 61 (71 minus the removed +10 fresh bonus), got ${s.score}`);
  assert.equal(s.duplicateRisk, 'medium', `expected risk medium, got ${s.duplicateRisk}`);
});

check('closed market is skipped', () => {
  assert.equal(isEvidenceOpen(byId('de-cpi-closed-example'), NOW), false);
  assert.equal(isEvidenceOpen(byId('de-cpi-nov-2026'), NOW), true);
});

check('agent drafts only passing evidence, max 3 per market, no closed market', () => {
  const r = runAgent(markets, candidates, NOW);
  for (const m of r.perMarket) assert.ok(m.drafts.length <= MAX_ITEMS_PER_SUBMISSION);
  const closed = r.perMarket.find(m => m.market.id === 'de-cpi-closed-example');
  assert.equal(closed.drafts.length, 0);
  // 7 drafts across 5 markets (was 30/16): RETHINK 30 Nov 2026
  // (all 31 verdicts) — runAgent now drafts LOW risk only (LOW 5/12
  // accepted, MEDIUM 0/8), the fresh window is 6 days (was 7), and
  // niche-model + singleton facts are medium. The 7 survivors are
  // exactly the accepted archetype: CA 2 (RBC + consensus), BLS 2
  // (WSJ + ADP), UK 1 (CBI), Fjord 1 (Kalshi), Rosemont 1
  // (Polymarket). 5 of the 6 live accepts are in this set; the 6th
  // (Turkey survey) is the documented n=1 saturation exception —
  // 1-day-old, 9.7% spent — and stays in `scored` for a human
  // override. The stale pool is exhausted under the revised gate:
  // meeting the prize minimum again needs fresh research, not
  // re-sending mediums (see docs/RETHINK.md).
  assert.equal(r.totalDrafts, 7, `expected 7 drafts, got ${r.totalDrafts}`);
  assert.equal(r.marketsCovered, 5, `expected 5 markets covered, got ${r.marketsCovered}`);
});

check('every wave-2 market drafts only passing, LOW-risk evidence (expected counts)', () => {
  const r = runAgent(markets, candidates, NOW);
  // RETHINK 30 Nov 2026: runAgent drafts LOW risk only (LOW 5/12
  // accepted, MEDIUM 0/8). Mediums stay in `scored` with their
  // reasons; they are not drafted. PH keeps 0 (Chinabank 18d stale
  // medium, BSP canonical high, driver dataSource high); CN keeps 0
  // (both drivers medium); CA and BLS keep 2 (fresh NO forecasts
  // displace the stale YES October drivers, no hedging); Go keeps 0
  // — the backport is 17 days old and scores 59 < 60 under the 7-day
  // backport window (batch 3: it duplicated); cadence/4-patches cite
  // go.dev, a listed dataSource of that market, so they are high
  // risk; MX keeps 0 (Banxico 72 medium — official content on a
  // 12.5%-spent market); BoC keeps 0 (Macklem speech 5d medium under
  // the 2d window; statcan driver 78 medium); FOMC keeps 0 (minutes
  // 60 medium, analysis 67 medium — both duplicated live).
  const expected = {
    'ph-cpi-nov-2026': 0, 'ca-unemp-nov-2026': 2, 'us-nfp-nov-2026': 2,
    'cn-ppi-nov-2026': 0, 'go-1-27-5': 0, 'mx-cpi-nov-2026': 0,
    'boc-rate-dec-2026': 0, 'fomc-dissent-dec-2026': 0,
  };
  for (const [id, n] of Object.entries(expected)) {
    const m = r.perMarket.find(x => x.market.id === id);
    assert.ok(m, `missing market ${id}`);
    assert.equal(m.drafts.length, n, `market ${id} has ${m.drafts.length} drafts, expected ${n}`);
    assert.ok(m.drafts.every(d => d.score >= MIN_SCORE_TO_DRAFT), `market ${id} has a draft below ${MIN_SCORE_TO_DRAFT}`);
    assert.ok(m.drafts.every(d => d.duplicateRisk === 'low'), `market ${id} has a non-low-risk draft (RETHINK: LOW only)`);
  }
});

check('every draft note states its direction explicitly (the API has no position field)', () => {
  const r = runAgent(markets, candidates, NOW);
  for (const m of r.perMarket) for (const d of m.drafts) {
    assert.ok(d.note.includes('Direction:'), `draft for ${m.market.id} has no Direction line`);
  }
});

check('no hedging: at most one direction kept per market when both sides present', () => {
  // Swiss pool has both "no" candidates; German pool has a "yes" base-effect
  // candidate plus neutral ones. Assert no market draft set contains both yes and no.
  const r = runAgent(markets, candidates, NOW);
  for (const m of r.perMarket) {
    const dirs = new Set(m.drafts.map(d => d.direction).filter(d => d !== 'neutral'));
    assert.ok(!(dirs.has('yes') && dirs.has('no')), `market ${m.market.id} hedges both sides`);
  }
});

check('every draft has a date, a source URL, and a note naming the question', () => {
  const r = runAgent(markets, candidates, NOW);
  for (const m of r.perMarket) for (const d of m.drafts) {
    assert.ok(d.date && d.sourceUrl && d.note.includes(m.market.question));
  }
});

check('prize minimum is NOT met with the revised set (7 drafts across 5 markets) — the stale pool is exhausted under the LOW-only gate', () => {
  const r = runAgent(markets, candidates, NOW);
  assert.equal(r.meetsPrizeMinimum, false, `expected prize minimum NOT met with the revised gate, got ${r.totalDrafts} drafts across ${r.marketsCovered} markets`);
  assert.equal(r.totalDrafts, 7, `expected 7 drafts, got ${r.totalDrafts}`);
  assert.equal(r.marketsCovered, 5, `expected 5 markets covered, got ${r.marketsCovered}`);
  // The live account already met the prize minimum via the 31 sent
  // submissions. This test is about the dry-run pool: under the
  // rethought rules (LOW only, 6-day window, no niche-model, no
  // singletons) the existing candidate pool yields only 7 drafts.
  // Meeting the minimum again requires FRESH research — the batch-7
  // directions in docs/RETHINK.md — not re-sending mediums.
});

check('no draft anywhere is high duplicate risk, and no headline/base-effect/release candidate is drafted', () => {
  const r = runAgent(markets, candidates, NOW);
  for (const m of r.perMarket) for (const d of m.drafts) {
    assert.notEqual(d.duplicateRisk, 'high', `market ${m.market.id} drafted a high-risk draft (${d.sourceUrl})`);
  }
  const draftedKinds = new Set(r.perMarket.flatMap(m => m.drafts.map(d => d.kind)));
  for (const k of ['headline', 'base-effect', 'release']) {
    assert.ok(!draftedKinds.has(k), `a ${k} candidate was drafted`);
  }
});

check('fresh low-risk evidence flips a market instead of being vetoed by a stale opposite draft', () => {
  const r = runAgent(markets, candidates, NOW);
  // Canada: fresh RBC + consensus (NO, 6.5%/6.6%) displace the stale
  // October youth driver (YES). BLS: fresh WSJ + ADP (NO, +80k) displace
  // the stale October earnings driver (YES). No hedging either way.
  for (const id of ['ca-unemp-nov-2026', 'us-nfp-nov-2026']) {
    const m = r.perMarket.find(x => x.market.id === id);
    const dirs = new Set(m.drafts.map(d => d.direction));
    assert.ok(dirs.has('no') && !dirs.has('yes'), `market ${id} should draft only NO after the flip, got ${[...dirs]}`);
    assert.ok(m.drafts.every(d => d.duplicateRisk === 'low'), `market ${id} drafts should all be low risk after the flip`);
  }
});

check('sourced quote containing opinion wording is not hit by the opinion penalty (Macklem speech) — but the speech is 5 days old, so under the root-cause 2-day minutes/speech window it is medium risk, not low (batch 4: it duplicated)', () => {
  const s = scoreEvidence(candidates.find(c => (c.sourceUrl || '').includes('coincompass')), byId('boc-rate-dec-2026'), NOW);
  assert.ok(s.score >= 60, `expected >=60, got ${s.score}: ${s.reasons.join('; ')}`);
  assert.equal(s.score, 61, `expected 61 (71 minus the removed +10 fresh bonus), got ${s.score}`);
  assert.equal(s.duplicateRisk, 'medium', `expected risk medium, got ${s.duplicateRisk}`);
});

check('fresh ADP survey clears the threshold with low duplicate risk; FOMC minutes (10 days old) clear the threshold but are medium risk under the root-cause 2-day minutes window (batch 4: they duplicated)', () => {
  const minutes = scoreEvidence(candidates.find(c => (c.sourceUrl || '').includes('helious.io')), byId('fomc-dissent-dec-2026'), NOW);
  assert.ok(minutes.score >= 60, `minutes expected >=60, got ${minutes.score}`);
  assert.equal(minutes.score, 60, `minutes expected 60 (70 minus the removed +10 fresh bonus), got ${minutes.score}`);
  assert.equal(minutes.duplicateRisk, 'medium');
  const adp = scoreEvidence(candidates.find(c => (c.sourceUrl || '').includes('marketreview.com')), byId('us-nfp-nov-2026'), NOW);
  assert.ok(adp.score >= 60, `ADP expected >=60, got ${adp.score}`);
  assert.equal(adp.duplicateRisk, 'low');
});

check('same-source penalty: a second draft from the same host in one market loses 15 points', () => {
  const r = runAgent(markets, candidates, NOW);
  const go = r.perMarket.find(x => x.market.id === 'go-1-27-5');
  const fourPatches = go.scored.find(s => (s.candidate.claim || '').includes('four patch releases'));
  assert.ok(fourPatches.reasons.some(x => x.includes('same source host go.dev')), 'expected a same-source penalty reason');
  assert.ok(fourPatches.score < 80, `expected <80 after penalty, got ${fourPatches.score}`);
});

check('canonical official forecast is HIGH duplicate risk and never drafted (batch-2 lesson: BSP duplicated at 2 days old)', () => {
  const s = scoreEvidence(candidates.find(c => (c.sourceUrl || '').includes('context.ph')), byId('ph-cpi-nov-2026'), NOW);
  assert.equal(s.duplicateRisk, 'high', `expected risk high, got ${s.duplicateRisk}`);
  assert.ok(s.score < MIN_SCORE_TO_DRAFT, `expected <${MIN_SCORE_TO_DRAFT}, got ${s.score}: ${s.reasons.join('; ')}`);
  const r = runAgent(markets, candidates, NOW);
  const ph = r.perMarket.find(x => x.market.id === 'ph-cpi-nov-2026');
  assert.equal(ph.drafts.length, 0, `expected 0 PH drafts under LOW-only drafting (Chinabank is medium), got ${ph.drafts.length}`);
  assert.ok(!ph.drafts.some(d => d.sourceUrl.includes('context.ph')), 'BSP draft must not be drafted');
  assert.ok(!ph.drafts.some(d => d.sourceUrl.includes('psa.gov.ph')), 'Philippines driver (dataSource host) must not be drafted');
});

check('stale forecast outside its 6-day fresh window is medium risk with no bonus (batch-2 lesson: 18-day-old Chinabank duplicated; window narrowed 7d -> 6d in the RETHINK — exact-age cliff 5.79d to 6.65d)', () => {
  const s = scoreEvidence(candidates.find(c => (c.sourceUrl || '').includes('chinabank')), byId('ph-cpi-nov-2026'), NOW);
  assert.equal(s.duplicateRisk, 'medium', `expected risk medium, got ${s.duplicateRisk}`);
  assert.equal(s.score, 62, `expected 62 (72 minus the removed +10 fresh bonus), got ${s.score}`);
});

check('minutes 10 days old are medium risk with no fresh bonus (batch-4 lesson: FOMC minutes duplicated at 10 days old — public documents are a race, window is now 2 days, not 14)', () => {
  const s = scoreEvidence(candidates.find(c => (c.sourceUrl || '').includes('helious.io')), byId('fomc-dissent-dec-2026'), NOW);
  assert.equal(s.duplicateRisk, 'medium', `expected risk medium, got ${s.duplicateRisk}`);
  assert.equal(s.score, 60, `expected 60 (70 minus the removed +10 fresh bonus), got ${s.score}`);
});

check('backport 17 days old is medium risk with no fresh bonus and drops below the draft threshold (batch-3 lesson: Go #83034 duplicated at 17 days old — tracker records are a race, window is now 7 days, not 30)', () => {
  const s = scoreEvidence(candidates.find(c => (c.sourceUrl || '').includes('github.com/golang/go/issues/83034')), byId('go-1-27-5'), NOW);
  assert.equal(s.duplicateRisk, 'medium', `expected risk medium, got ${s.duplicateRisk}`);
  assert.equal(s.score, 59, `expected 59 (69 minus the removed +10 fresh bonus), got ${s.score}`);
  assert.ok(s.score < MIN_SCORE_TO_DRAFT, `expected <${MIN_SCORE_TO_DRAFT}, got ${s.score}`);
});

check('market saturation: a market with >5% of its judgement pot spent raises low-risk drafts to medium (re-checked on all 31 verdicts — <=5% spent went 5/11 accepted, >5% went 1/20; Mexico 12.5% and Brazil 5.5%); mediums are listed in scored, not drafted', () => {
  const r = runAgent(markets, candidates, NOW);
  const mx = r.perMarket.find(x => x.market.id === 'mx-cpi-nov-2026');
  assert.ok(mx.potSpentPct > 5, `expected potSpentPct > 5, got ${mx.potSpentPct}`);
  assert.equal(mx.drafts.length, 0, `expected 0 MX drafts under LOW-only drafting, got ${mx.drafts.length}`);
  assert.ok(mx.scored.some(s => s.duplicateRisk === 'medium' && s.score >= MIN_SCORE_TO_DRAFT), 'expected a medium MX entry in scored after the saturation floor');
  const br = r.perMarket.find(x => x.market.id === 'br-ipca-nov-2026');
  assert.ok(br.potSpentPct > 5 && br.potSpentPct < 6.6, `expected Brazil potSpentPct in (5, 6.6), got ${br.potSpentPct}`);
  assert.equal(br.drafts.length, 0, `expected 0 Brazil drafts under LOW-only drafting, got ${br.drafts.length}`);
  assert.ok(br.scored.every(s => s.duplicateRisk === 'medium'), `expected all Brazil scored entries medium after the saturation floor, got ${br.scored.map(s => s.duplicateRisk)}`);
});

check('same-host link fix: China PPI drafts 0 under LOW-only drafting (both drivers are medium); the same-host penalty still applies in scored and the lower-scored same-host draft drops below 60', () => {
  const r = runAgent(markets, candidates, NOW);
  const cn = r.perMarket.find(x => x.market.id === 'cn-ppi-nov-2026');
  assert.equal(cn.drafts.length, 0, `expected 0 CN drafts under LOW-only drafting, got ${cn.drafts.length}`);
  assert.ok(cn.scored.some(s => s.candidate.sourceUrl.includes('asiadaily.org')), 'expected a kept scored entry to link asiadaily');
  const dropped = cn.scored.find(s => (s.candidate.claim || '').includes('Jan-Oct 2026'));
  assert.ok(dropped.score < MIN_SCORE_TO_DRAFT, `expected the Jan-Oct averages draft below ${MIN_SCORE_TO_DRAFT}, got ${dropped.score}`);
  assert.ok(dropped.reasons.some(x => x.includes('same source host asiadaily.org')), 'expected a same-source penalty reason on the dropped draft');
});

check('16-day-old survey drops below the draft threshold outside its 6-day window (Turkey CBRT); the 28 Nov survey itself is medium by saturation (9.7% spent) and is not drafted under LOW-only drafting', () => {
  const r = runAgent(markets, candidates, NOW);
  const tr = r.perMarket.find(x => x.market.id === 'tr-cpi-nov-2026');
  assert.equal(tr.drafts.length, 0, `expected 0 TR drafts (28 Nov survey is medium by saturation; CBRT is stale), got ${tr.drafts.length}`);
  assert.ok(!tr.drafts.some(d => (d.note || '').includes('CBRT Survey')), 'CBRT draft must not be drafted');
  // Documented n=1 exception (RETHINK 30 Nov 2026): live, the
  // 1-day-old Turkey survey WAS accepted despite the 9.7% pot — the
  // only >5% accept in 31 verdicts. A human may override it; the
  // agent will not draft it.
  const survey = tr.scored.find(s => (s.candidate.sourceUrl || '').includes('restproperty'));
  assert.ok(survey, 'expected the 28 Nov Turkey survey in scored');
  assert.equal(survey.duplicateRisk, 'medium', `expected the Turkey survey medium by saturation, got ${survey.duplicateRisk}`);
  assert.equal(survey.score, 74, `expected the Turkey survey score 74, got ${survey.score}`);
});

check('dataSource-host evidence is HIGH duplicate risk and never drafted (batch-3 lesson: 0/5, Philippines driver from psa.gov.ph, China PPI from NBS)', () => {
  // A candidate whose source host IS one of the market's own listed
  // dataSources is a duplicate by construction — the forecaster already
  // has its content. This covers subdomains too (static.bankofcanada.ca
  // hosts the BoC MPR PDF).
  const cases = [
    ['ph-cpi-nov-2026', 'psa.gov.ph/price-indices/cpi-ir/node/1684084413', 'Philippines driver'],
    ['go-1-27-5', 'go.dev/doc/devel/release', 'Go cadence'],
    ['boc-rate-dec-2026', 'bankofcanada.ca/2026/10/fad-press-release', 'BoC Oct statement'],
    ['boc-rate-dec-2026', 'static.bankofcanada.ca/uploads/pdf/mpr-2026-10-28.pdf', 'BoC MPR (subdomain)'],
    ['fomc-dissent-dec-2026', 'federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm', 'FOMC Oct statement'],
  ];
  for (const [marketId, urlFrag, label] of cases) {
    const c = candidates.find(x => (x.sourceUrl || '').includes(urlFrag));
    assert.ok(c, `missing candidate ${label}`);
    const s = scoreEvidence(c, byId(marketId), NOW);
    assert.equal(s.duplicateRisk, 'high', `${label}: expected risk high, got ${s.duplicateRisk}`);
    assert.ok(s.score < MIN_SCORE_TO_DRAFT, `${label}: expected <${MIN_SCORE_TO_DRAFT}, got ${s.score}`);
  }
  const r = runAgent(markets, candidates, NOW);
  for (const [marketId, urlFrag, label] of cases) {
    const m = r.perMarket.find(x => x.market.id === marketId);
    assert.ok(!m.drafts.some(d => (d.sourceUrl || '').includes(urlFrag)), `${label} must not be drafted`);
  }
});

check('proprietary leading indicator: fresh IGP-M keeps its fresh bonus (score 66) but is medium risk because the Brazil pot is 5.5% spent (saturation floor is 5%) and is therefore listed in scored, not drafted; stale NIESR is medium without the bonus (wave-3 rule)', () => {
  const igpm = scoreEvidence(candidates.find(c => (c.sourceUrl || '').includes('wisewallet.eu')), byId('br-ipca-nov-2026'), NOW);
  assert.equal(igpm.score, 66, `IGP-M expected 66, got ${igpm.score}: ${igpm.reasons.join('; ')}`);
  assert.equal(igpm.duplicateRisk, 'low', `IGP-M expected risk low from scoreEvidence alone (saturation is applied by runAgent), got ${igpm.duplicateRisk}`);
  const r = runAgent(markets, candidates, NOW);
  const br = r.perMarket.find(x => x.market.id === 'br-ipca-nov-2026');
  assert.equal(br.drafts.length, 0, `expected 0 Brazil drafts under LOW-only drafting, got ${br.drafts.length}`);
  assert.ok(br.scored.some(s => s.candidate.sourceUrl.includes('wisewallet.eu') && s.duplicateRisk === 'medium'), 'IGP-M must be medium in scored after the 5% saturation floor');
  const niesr = scoreEvidence(candidates.find(c => (c.sourceUrl || '').includes('newsquawk.com')), byId('uk-gdp-oct-2026'), NOW);
  assert.equal(niesr.duplicateRisk, 'medium', `NIESR expected risk medium, got ${niesr.duplicateRisk}`);
  assert.equal(niesr.score, 61, `NIESR expected 61, got ${niesr.score}: ${niesr.reasons.join('; ')}`);
});

check('wave-3 new markets under the rethought gate (RETHINK 30 Nov 2026: LOW only, 6-day window, niche-model demoted, singleton flag) — Brazil 0, UK 1 (CBI only; PMI is 6.6d old, outside the 6d window, score 59 < 60), Fjord 1, Brantford 0 (Vote-Scope singleton, medium), Rosemont 1 (Polymarket only; Vote-Scope singleton, medium), Cyprus 0, Japan 0', () => {
  const r = runAgent(markets, candidates, NOW);
  const expected = {
    'br-ipca-nov-2026': { n: 0, risks: [] },
    'uk-gdp-oct-2026': { n: 1, risks: ['low'] },
    'gg-fjord-drama-2026': { n: 1, risks: ['low'] },
    'ca-byelect-brantford-2026': { n: 0, risks: [] },
    'ca-byelect-rosemont-2026': { n: 1, risks: ['low'] },
    'cy-ctp-ubp-2026': { n: 0, risks: [] },
    'jp-gdp-q3-2026': { n: 0, risks: [] },
  };
  for (const [id, e] of Object.entries(expected)) {
    const m = r.perMarket.find(x => x.market.id === id);
    assert.ok(m, `missing market ${id}`);
    assert.equal(m.drafts.length, e.n, `market ${id} has ${m.drafts.length} drafts, expected ${e.n}`);
    assert.deepEqual(m.drafts.map(d => d.duplicateRisk).sort(), [...e.risks].sort(), `market ${id} risks mismatch`);
    assert.ok(m.drafts.every(d => d.score >= MIN_SCORE_TO_DRAFT), `market ${id} has a draft below ${MIN_SCORE_TO_DRAFT}`);
  }
  // The UK PMI draft that was sent live and duplicated at 7.04d old
  // is now below the threshold (59) — the revised agent would not
  // have drafted it. The Japan JCER survey (18d) and Cyprus survey
  // (9d) stay in scored as medium, flagged do-not-send-yet in the
  // run plan; re-research 1-2 Dec (Japan FSSC capex) and 4-5 Dec
  // (Reuters second-preliminary poll).
  const uk = r.perMarket.find(x => x.market.id === 'uk-gdp-oct-2026');
  const pmi = uk.scored.find(s => (s.candidate.sourceUrl || '').includes('investinglive'));
  assert.ok(pmi, 'expected the UK PMI candidate in scored');
  assert.equal(pmi.duplicateRisk, 'medium', `PMI expected risk medium outside the 6d window, got ${pmi.duplicateRisk}`);
  assert.equal(pmi.score, 59, `PMI expected 59 (69 minus the removed +10 fresh bonus), got ${pmi.score}`);
  const jp = r.perMarket.find(x => x.market.id === 'jp-gdp-q3-2026');
  assert.equal(jp.drafts.length, 0, 'Japan should draft nothing under the revised gate');
  const jcer = jp.scored.find(s => s.candidate.sourceUrl.includes('jcer.or.jp'));
  assert.ok(jcer, 'expected the JCER ESP survey in scored');
  assert.equal(jcer.duplicateRisk, 'medium', `JCER expected risk medium, got ${jcer.duplicateRisk}`);
  assert.equal(jcer.score, 63, `JCER expected 63, got ${jcer.score}`);
  // Vote-Scope is now a singleton (medium) in scored, not drafted.
  const brant = r.perMarket.find(x => x.market.id === 'ca-byelect-brantford-2026');
  const vs = brant.scored.find(s => (s.candidate.sourceUrl || '').includes('vote-scope'));
  assert.ok(vs, 'expected the Vote-Scope candidate in scored');
  assert.equal(vs.duplicateRisk, 'medium', `Vote-Scope expected risk medium (singleton), got ${vs.duplicateRisk}`);
  assert.ok(vs.reasons.some(x => x.includes('singleton')), 'expected a singleton reason on Vote-Scope');
});

check('prediction-market prices stay a fresh kind; niche-model forecasts are DEMOTED (RETHINK 30 Nov 2026: Vote-Scope went 0/2 at 1-2 days old — a niche model is a singleton and the race is already lost; the batch-5 test FAILED for this kind)', () => {
  // Kalshi 38% (Fjord, 29 Nov, 0d old at NOW) is kind 'forecast' in
  // the candidate file, so it already gets the fresh bonus. The new
  // kinds cover future candidates filed as predmarket / niche-model.
  // Predmarket stays fresh (the Polymarket static-table price was
  // ACCEPTED); the Kalshi failure was verifiability (4search mirror,
  // unverifiable), not kind — that is a manual pre-send gate (static
  // text table + read timestamp), not a scorer rule, because the
  // scorer cannot see whether a page renders statically.
  const mk = (kind, date) => ({
    marketId: 'gg-fjord-drama-2026', kind, date, direction: 'no',
    claim: 'Fjord traded at 38% on Kalshi on 29 Nov 2026, 7th of 13 films, with only 6 nomination slots.',
    figure: 'Kalshi Fjord 38%, 7th of 13',
    sourceUrl: 'https://www.4search.com/predictions/kalshi/kxggnom-dra26/',
    whyItMatters: 'live money-backed price outside the forecaster dataSource.',
  });
  const fresh = scoreEvidence(mk('predmarket', '2026-11-29'), byId('gg-fjord-drama-2026'), NOW);
  assert.equal(fresh.duplicateRisk, 'low', `fresh predmarket expected risk low, got ${fresh.duplicateRisk}`);
  assert.ok(fresh.score >= 60, `fresh predmarket expected >=60, got ${fresh.score}`);
  const niche = scoreEvidence(mk('niche-model', '2026-11-28'), byId('gg-fjord-drama-2026'), NOW);
  assert.equal(niche.duplicateRisk, 'medium', `niche-model expected risk medium after demotion, got ${niche.duplicateRisk}`);
  assert.ok(niche.score < fresh.score, `niche-model expected to score below fresh predmarket (no +10 bonus), got ${niche.score} vs ${fresh.score}`);
  assert.ok(niche.reasons.some(x => x.includes('niche-model')), 'expected a niche-model demotion reason');
  const stale = scoreEvidence(mk('predmarket', '2026-11-20'), byId('gg-fjord-drama-2026'), NOW);
  assert.equal(stale.duplicateRisk, 'medium', `9-day-old predmarket expected risk medium, got ${stale.duplicateRisk}`);
});

check('singleton flag: a fresh forecast published by exactly one source is medium risk with no fresh bonus (RETHINK 30 Nov 2026: Vote-Scope 0/2 at 1-2 days old — H2 proven, the race was already lost)', () => {
  const mk = (singleton) => ({
    marketId: 'ca-byelect-brantford-2026', kind: 'forecast', date: '2026-11-28', direction: 'no',
    claim: 'Vote-Scope gives O\u2019Donnell 45.8% and a 92% chance of winning the Brantford by-election.',
    figure: 'Vote-Scope: O\u2019Donnell 45.8% / 92%',
    sourceUrl: 'https://vote-scope.com/en/canada/byelections/brantford-brant-sud/',
    whyItMatters: 'the only by-election-specific forecast for this riding.',
    ...(singleton ? { singleton: true } : {}),
  });
  const flagged = scoreEvidence(mk(true), byId('ca-byelect-brantford-2026'), NOW);
  assert.equal(flagged.duplicateRisk, 'medium', `singleton forecast expected risk medium, got ${flagged.duplicateRisk}`);
  assert.ok(flagged.reasons.some(x => x.includes('singleton')), 'expected a singleton reason');
  const unflagged = scoreEvidence(mk(false), byId('ca-byelect-brantford-2026'), NOW);
  assert.equal(unflagged.duplicateRisk, 'low', `same forecast without the flag expected risk low, got ${unflagged.duplicateRisk}`);
  assert.ok(unflagged.score > flagged.score, `unflagged expected to score above flagged (fresh bonus), got ${unflagged.score} vs ${flagged.score}`);
});

console.log(`\n${passed} tests passed.`);
