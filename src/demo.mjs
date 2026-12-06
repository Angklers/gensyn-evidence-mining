#!/usr/bin/env node
// Demo runner: node src/demo.mjs  (run from the project root)
// Reads data/practice-markets.json + data/evidence-candidates.json,
// runs the agent at a fixed "now" (2026-11-29T14:30:00Z, i.e. 21.30 WIB),
// writes out/evidence-drafts.json and prints a summary.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { runAgent } from './agent.mjs';

const NOW = new Date('2026-11-29T18:00:00Z'); // ~01.00 WIB 30 Nov 2026 (batch-4 send time)
const markets = JSON.parse(readFileSync(new URL('../data/practice-markets.json', import.meta.url), 'utf8'));
const candidates = JSON.parse(readFileSync(new URL('../data/evidence-candidates.json', import.meta.url), 'utf8'));

const result = runAgent(markets, candidates, NOW);
mkdirSync(new URL('../out', import.meta.url), { recursive: true });
writeFileSync(new URL('../out/evidence-drafts.json', import.meta.url), JSON.stringify(result, null, 2));

console.log(`now: ${result.now}`);
console.log(`drafts: ${result.totalDrafts} across ${result.marketsCovered} markets`);
console.log(`prize minimum (10 judged across >=3 markets): ${result.meetsPrizeMinimum ? 'MET' : 'NOT MET — need more markets in a real run'}`);
for (const m of result.perMarket) {
  console.log(`\n[${m.market.id}] open=${m.open} drafts=${m.drafts.length} ${m.reason || ''}`);
  for (const d of m.drafts) console.log(`  score ${d.score} | ${d.date} | ${d.sourceUrl}\n    ${d.note.split('\n')[1]}`);
  for (const s of m.scored.filter(s => s.score < 60)) {
    console.log(`  REJECTED score ${s.score} | ${(s.candidate.claim || '').slice(0, 80)}`);
  }
}
