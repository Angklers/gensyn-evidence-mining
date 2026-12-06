// Dry-run builder: maps local prototype drafts to LIVE market addresses
// and validates the exact multipart payloads that WOULD be sent.
// It sends nothing. Run: node src/dry-run.mjs
import { readFileSync, writeFileSync } from "node:fs";

// Live market state, read 29 Nov 2026 ~22.16 WIB from
// https://competition.delphi.fyi/markets.json and verified with
// GET /markets/{address}/entry-state (canSubmit true, 3 remaining).
const LIVE = {
  "de-cpi-nov-2026": {
    address: "0x0d79f61a3cf6c6a83501fcb6abd22eddb4ab6a58",
    evidenceOpen: false,
    evidenceCutoffAt: "2026-11-29T08:00:00.000Z",
    judgementPotRemaining: "14191356",
  },
  "tr-cpi-nov-2026": {
    address: "0x48c2f4d761be00f8d9342a7de34d54673c506631",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-02T05:00:00.000Z",
    judgementPotRemaining: "18066418",
  },
  "ch-cpi-nov-2026": {
    address: "0xecace7b63b2e044dd339e7512cf4360713a8e156",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-01T07:00:00.000Z",
    judgementPotRemaining: "16876334",
  },
  // Wave-2 markets, read 29 Nov 2026 ~22.35 WIB from
  // https://competition.delphi.fyi/markets.json and verified with
  // GET /markets/{address}/entry-state (canSubmit true, 3 remaining).
  "ph-cpi-nov-2026": {
    address: "0x04442be66b75030e192651cafc4aaf7426182164",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-03T00:00:00.000Z",
    judgementPotRemaining: "18434485",
  },
  "ca-unemp-nov-2026": {
    address: "0x96fd040517bbf73b2980e700e9a164d6efe672ec",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-03T12:30:00.000Z",
    judgementPotRemaining: "19392267",
  },
  "us-nfp-nov-2026": {
    address: "0x6d14f2291c886a3469e988a7f80d307802a40c0a",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-03T12:30:00.000Z",
    judgementPotRemaining: "20000000",
  },
  "cn-ppi-nov-2026": {
    address: "0x71917b135a4702a3ae7276acbb2c42509e72ea8c",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-07T12:00:00.000Z",
    judgementPotRemaining: "18684959",
  },
  "go-1-27-5": {
    address: "0xf640443d15af94932e1a7294c15312f0ad9e1136",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-07T23:59:00.000Z",
    judgementPotRemaining: "18823013",
  },
  "mx-cpi-nov-2026": {
    address: "0xb50e81264ad92791f9849f7f83e0dbad03a39861",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-08T10:00:00.000Z",
    judgementPotRemaining: "17497250",
  },
  "boc-rate-dec-2026": {
    address: "0x61be752b093bb2ac3b7019360543fa97056eb2b6",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-08T13:45:00.000Z",
    judgementPotRemaining: "19165764",
  },
  "fomc-dissent-dec-2026": {
    address: "0x94a46dbc0e0a16e7177b792062b3786d94983179",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-08T18:00:00.000Z",
    judgementPotRemaining: "18648144",
  },
  // Wave-3 markets (new, unmined), read 30 Nov 2026 ~01.10 WIB from
  // https://competition.delphi.fyi/markets.json. All have <=5.5% of the
  // judgement pot spent — the lowest-saturation open markets.
  "br-ipca-nov-2026": {
    address: "0x829818f0b3fdf066746c9824331f9f9c6f5b14f0",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-10T12:00:00.000Z",
    judgementPotRemaining: "18903950",
  },
  "jp-gdp-q3-2026": {
    address: "0x55224cfb33522244ac64f969e5a38a5d4413fc23",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-06T12:00:00.000Z",
    judgementPotRemaining: "19599806",
  },
  "uk-gdp-oct-2026": {
    address: "0x10d5075e3fb5b43f3d67205cd89694b97a92d0e1",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-10T06:00:00.000Z",
    judgementPotRemaining: "19520181",
  },
  "gg-fjord-drama-2026": {
    address: "0xb1469a81604d3ba252d641f30559745e021426df",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-06T13:00:00.000Z",
    judgementPotRemaining: "20000000",
  },
  "ca-byelect-brantford-2026": {
    address: "0xda797f5fc37731b07b798635d33018e495968ce1",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-07T02:30:00.000Z",
    judgementPotRemaining: "19535674",
  },
  "ca-byelect-rosemont-2026": {
    address: "0x15c403b726a5a713b1879268dd0191b7c2ae3cbf",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-07T02:30:00.000Z",
    judgementPotRemaining: "19417100",
  },
  "cy-ctp-ubp-2026": {
    address: "0xc99496a87eaaf0c38b9788be1336a5ab0f04a04b",
    evidenceOpen: true,
    evidenceCutoffAt: "2026-12-05T16:00:00.000Z",
    judgementPotRemaining: "19472284",
  },
};

const drafts = JSON.parse(
  readFileSync(new URL("../out/evidence-drafts.json", import.meta.url), "utf-8")
);

const ready = [];
const skipped = [];
const optional = [];
// Drafts already sent live must never be listed as ready again. Read the
// live receipts and exclude by (marketId, link, note). The note text is
// the stable identity: scores change when the scorer is revised (e.g.
// Chinabank was sent at score 72 but now rescores 62 after losing its
// fresh bonus), so matching on score would miss it — while matching on
// link alone would wrongly exclude a DIFFERENT fact that happens to cite
// the same URL (the Swiss Trading Economics forecast cites the same
// swissfinancialtime.ch article as the already-sent Swiss headline
// draft, but states a different fact). Batches sent so
// far: batch 1 (CH 64/61, TR 73/70/64) 29 Nov ~22.32 WIB; batch 2 (PH
// 77/72, CA RBC 71, BLS 73/70) 29 Nov ~23.35 WIB; batch 3 (Go 69, CN
// 74/64/60, PH driver 82) 30 Nov ~00.27 WIB. Duplicates return their
// slots, but the DRAFT is spent — a replacement draft is needed, never a
// resend. The CN-74 receipt carries the swapped asiadaily link, matching
// the fixed candidate link, so it is excluded too.
const SENT = new Set();
try {
  const rec = JSON.parse(readFileSync(new URL("../out/live-receipts.json", import.meta.url), "utf-8"));
  for (const r of rec.receipts || []) SENT.add(`${r.marketId}|${r.link}|${(r.response && r.response.note) || ''}`);
} catch { /* no receipts yet — nothing sent */ }
// Drafts that failed spot-check and must never be sent, even though the
// scorer still drafts them locally.
const NEVER_SEND = new Set([
  // Canada consensus (forexfundamentals): its +20.3K jobs / Oct -4.7K
  // figures do NOT appear on its source page (failed spot-check, batch 2).
  "ca-unemp-nov-2026|https://forexfundamentals.com/economic-calendar/ca-unemployment/2026-11-26",
]);
const isSent = (m, d) => SENT.has(`${m}|${d.sourceUrl}|${d.note}`);
const isBlocked = (m, d) => NEVER_SEND.has(`${m}|${d.sourceUrl}`);
// Batch 1 used Swiss 2/3 slots and Turkey 3/3 slots (29 Nov ~22.32 WIB).
// Both markets are therefore OUT of the revised ready set: Turkey has no
// nominal slot left, and the Swiss 3rd slot is held as optional — the two
// Swiss verdicts were duplicates, and duplicates return their slot (up to
// 10/day), so the live remaining count must be re-checked with
// GET /markets/{address}/entry-state before any 3rd Swiss submission.
// Never resend the 4 duplicate drafts.
const BATCH1_SENT = { "tr-cpi-nov-2026": 3, "ch-cpi-nov-2026": 2 };
for (const per of drafts.perMarket) {
  const live = LIVE[per.market.id];
  // Spent and blocked drafts are recorded first, with their own reason,
  // so they never reappear as ready/optional under a market-level rule.
  for (const d of per.drafts) {
    if (isSent(per.market.id, d)) {
      skipped.push({ marketId: per.market.id, score: d.score, duplicateRisk: d.duplicateRisk, kind: d.kind, reason: "already sent live — never resend (see out/live-receipts.json)" });
    } else if (isBlocked(per.market.id, d)) {
      skipped.push({ marketId: per.market.id, score: d.score, duplicateRisk: d.duplicateRisk, kind: d.kind, reason: "FAILED spot-check in batch 2 (+20.3K jobs / Oct -4.7K not on source page) — never send" });
    }
  }
  const remaining = per.drafts.filter(d => !isSent(per.market.id, d) && !isBlocked(per.market.id, d));
  if (!live || !live.evidenceOpen) {
    for (const d of remaining) {
      skipped.push({ marketId: per.market.id, score: d.score, duplicateRisk: d.duplicateRisk, kind: d.kind, reason: "live evidence window closed" });
    }
    continue;
  }
  const sent = BATCH1_SENT[per.market.id] || 0;
  if (sent >= 3) {
    for (const d of remaining) {
      skipped.push({ marketId: per.market.id, score: d.score, duplicateRisk: d.duplicateRisk, kind: d.kind, reason: "batch 1 already used all 3 slots; duplicates may have returned slots — re-check entry-state live, never resend the same drafts" });
    }
    continue;
  }
  if (sent > 0) {
    // Swiss: 1 nominal slot left. Held as optional, not ready: it is a
    // later-hour decision, after a live entry-state re-check, and the
    // revised batch 2 (Philippines + Canada) comes first. The Gerlach
    // draft is already sent (batch 1, duplicate), so only the Trading
    // Economics forecast remains optional here.
    for (const d of remaining) {
      optional.push({ marketId: per.market.id, marketAddress: live.address, question: per.market.question, evidenceCutoffAt: live.evidenceCutoffAt, judgementPotRemainingBaseUnits: live.judgementPotRemaining, score: d.score, duplicateRisk: d.duplicateRisk, kind: d.kind, date: d.date, direction: d.direction, note: d.note, noteChars: d.note.length, links: [d.sourceUrl], items: 2, reason: "3rd Swiss slot (batch 1 used 2/3); optional, needs live entry-state re-check first; cutoff 2026-12-01T07:00:00Z" });
    }
    continue;
  }
  for (const d of remaining) {
    const items = 1 + 1; // note (1) + one link (1)
    const problems = [];
    if (d.note.length > 8000) problems.push("note over 8000 chars (official API cap)");
    if (items > 3) problems.push("over 3 items");
    if (!d.sourceUrl.startsWith("https://")) problems.push("source is not https");
    ready.push({
      marketId: per.market.id,
      marketAddress: live.address,
      question: per.market.question,
      evidenceCutoffAt: live.evidenceCutoffAt,
      judgementPotRemainingBaseUnits: live.judgementPotRemaining,
      score: d.score,
      duplicateRisk: d.duplicateRisk,
      duplicateRiskReason: (d.reasons || []).find(r => /duplicate|fresh|same source|saturation/i.test(r)) || "",
      kind: d.kind,
      date: d.date,
      direction: d.direction,
      note: d.note,
      noteChars: d.note.length,
      links: [d.sourceUrl],
      items,
      valid: problems.length === 0,
      problems,
    });
  }
}

const marketsCovered = new Set(ready.map((r) => r.marketId)).size;
const report = {
  generatedAt: new Date().toISOString(),
  note: "DRY RUN ONLY. Nothing was sent to Delphi. Payloads follow the raw OpenAPI: multipart with marketAddress, note, links[]. The raw API has no position/outcome fields — direction is stated explicitly in each note (Direction: line). Note cap is the official 8,000 chars. Revised 30 Nov 2026 ~01.15 WIB after batch 3 went 0/5 duplicate: a candidate whose source host IS one of the market's own listed dataSources is high duplicate risk and never drafted (Philippines driver from psa.gov.ph, China PPI from NBS, Go cadence/4-patches from go.dev, BoC statement/MPR from bankofcanada.ca, FOMC statement from federalreserve.gov); proprietary leading indicators ('indicator' kind) get the 7-day fresh treatment like surveys. Wave-3 adds 7 unmined markets (pot spent 0-5.5%): Brazil IPCA, Japan ESRI GDP, UK ONS GDP, Fjord Golden Globes, Brantford + Rosemont by-elections, Northern Cyprus CTP/UBP. Every ready draft is low or medium duplicate risk.",
  readySubmissions: ready.length,
  marketsCovered,
  meetsPrizeMinimum: ready.length >= 10 && marketsCovered >= 3,
  gap: "Batches 1-4 already sent live (20 submissions in 8 markets; prize minimum MET on count). This dry run lists only what is still UNSENT. Japan JCER is stale (18 days) — do NOT send yet; re-research 1-2 Dec (FSSC capex) and 4-5 Dec (Reuters second-preliminary poll). Cyprus Gezici is 9 days old (outside the 7-day survey window, but the freshest legal poll — YSK ban) and its lead is inside the MoE; Rosemont NO rests entirely on Vote-Scope's 18-point personal-vote correction while swing models say NDP wins — flag both to Angga before sending. Refresh pots from markets.json and re-check entry-state + limits immediately before the next send.",
  skipped,
  optional,
  submissions: ready,
};
writeFileSync(
  new URL("../out/live-dry-run.json", import.meta.url),
  JSON.stringify(report, null, 2)
);
console.log(`ready: ${ready.length} submissions across ${marketsCovered} markets`);
console.log(`skipped (closed live window / batch-1 slots used): ${skipped.length}`);
console.log(`optional (Swiss 3rd slot, needs live re-check): ${optional.length}`);
console.log(`meets prize minimum: ${report.meetsPrizeMinimum}`);
for (const r of ready) {
  console.log(`  [${r.marketId}] score ${r.score} risk ${r.duplicateRisk} (${r.kind}) note ${r.noteChars} chars valid=${r.valid} -> ${r.marketAddress}`);
}
for (const s of skipped) {
  console.log(`  SKIP [${s.marketId}] score ${s.score} risk ${s.duplicateRisk}: ${s.reason}`);
}
for (const o of optional) {
  console.log(`  OPTIONAL [${o.marketId}] score ${o.score} risk ${o.duplicateRisk}: ${o.reason}`);
}
