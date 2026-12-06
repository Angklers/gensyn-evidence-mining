# Blockers — what is still missing before any real submission

**Nothing has been submitted, registered, or published for this
competition. Do not treat the local prototype as an entry.**

## 1. Delphi account + API key — needs Angga, in his own browser

- Create / sign in to a Delphi account at delphi.fyi. This creates the
  Delphi wallet (the address shown on the Delphi profile).
- Create a Mainnet Delphi API key at the API-keys page, signed in the
  same way. The agent submits with that key and needs no private key.
- The key must never be pasted into chat or committed to a repo. It
  belongs in an environment variable on the machine that runs the agent.

## 2. DoraHacks registration for this competition — needs Angga

- Register at the competition page with the Delphi wallet address and
  a display name. Access syncs within ~15 minutes.
- The DoraHacks builder profile is currently only 15% complete
  (Community Affiliation and Short introduction are still blank, by
  Angga's choice). That does not block research, but check whether the
  competition registration needs a completed profile before submitting.

## 3. Terms acceptance — needs Angga's explicit yes

- The evidence API has terms that must be accepted before researching
  via the API. Accept only after Angga has seen the terms link and
  said yes.

## 4. Live API integration — not built yet

- Install the Delphi Agent SDK and wire the agent's draft output to
  the real evidence calls (entry state, submit, receipts), with the
  required headers and the limits check before each batch.
- Verify against the live market list (the practice set uses 3 markets
  from the list as of 29 Nov; the live list has ~60 and changes as
  markets are listed / cut off).
- The SDK was deliberately not installed in this session: one official
  documentation page failed a safety check on fetch, so no package
  from that page was installed or run. Install it only from the
  official repo / npm after Angga confirms, and verify the package
  name and version independently.

## 5. Scale to the prize minimum — RESOLVED 29 Nov 2026 (wave-2)

- Local demo: 32 drafts across 18 markets; dry run: 17 ready
  submissions across 10 live markets (9 low / 8 medium / 0 high),
  every payload valid, prize minimum MET in dry run (revised 30 Nov
  ~01.15 WIB after batch 3 went 0/5 duplicate and the wave-3
  research — see docs/LIVE_RUN_PLAN.md). See
  docs/LIVE_RUN_PLAN.md for the full set.
- Position/outcome question resolved from the official SDK docs page
  and OpenAPI document (29 Nov 2026): no position/outcome fields exist;
  direction lives only in the note text, and every draft now carries an
  explicit "Direction:" line. Official caps corrected: note 8,000 chars,
  files 10 MB total / 20 pages per PDF.
- Still needed before the first live send: Angga's explicit approval of
  the draft set and the send order. Nothing has been sent.

## 6. Repo + demo video (DoraHacks submission)

- Publish this repo to GitHub under Angklers (do not publish yet —
  Angga has not approved it, and it currently contains no API key,
  which is correct, but the README still needs a proper project
  description and a demo plan).
- Record a demo video: agent running on the practice set, a draft
  being produced, and (only after the live integration) a real receipt.
- Do not submit to DoraHacks until the local score is clearly good
  **and** the first live receipts show judgment bounties being paid —
  a local 61–79/100 is a proxy, not proof the judge pays.

## 7. Time check

- Mining ends 11 Dec 2026 17:00 UTC (12 Dec 00.00 WIB). As of
  29 Nov 21.30 WIB there are ~12 days left. The CPI markets in the
  practice set close 30 Nov – 3 Dec, so their evidence windows are
  already closing; the real run should target markets listed in the
  second wave (listed 27 Nov) and later waves, not only wave 1.
