# CHOCHA — Product Roadmap

> **Guiding Principle:** Make the **first game (*Nairobi Dispatch*) genuinely excellent** before building an oversized multi-game platform. Milestones advance by **acceptance criteria**, not arbitrary calendar deadlines or assumed team headcount.

```text
M1: Docs & Validation → M2: Prototype Corrections → M3: Core Gameplay Polish
                                                         │
                                                         ▼
                                            M4: Narrative & Historical Lock
                                                         │
                                                         ▼
                                            M5: Art, Sound & Atmosphere
                                                         │
                                                         ▼
                                            M6: Playtesting & Accessibility
                                                         │
                                                         ▼
                                            M7: First Public Release
                                                         │
                                                         ▼
                                            M8: Post-Release Review & Case 02
```

---

## Milestone 1 — Documentation & Concept Validation
- **Deliverables:**
  - Complete root `README.md` and 13-file `docs/` blueprint grounded in the audited repository.
  - Tiered source registry (`SRC-01`–`SRC-11`, separating directly verified claims, secondary sources, and unresolved items) and competitor fact-vs-strategy separation.
  - Founder sign-off on P0 unresolved decisions in [`DECISIONS_AND_OPEN_QUESTIONS.md`](./DECISIONS_AND_OPEN_QUESTIONS.md) (`D-01` brand, `D-02` name clearance, `D-04` target audience, `D-05` first release scope).
- **Dependencies:** None.
- **Acceptance Criteria:**
  - All P0 decisions marked resolved or deliberately deferred with documented rationale.
  - No internal documentation contradictions or unverified marketing claims remain active.
- **Explicit Exclusions:** Zero application code edits, no new artwork generation, no backend setup, no public rebrand.

---

## Milestone 2 — Prototype Corrections
- **Deliverables:**
  - Fix every verified codebase bug & structural fragility (`AUD-01`–`AUD-15` in [`TECHNICAL_ARCHITECTURE.md`](./TECHNICAL_ARCHITECTURE.md)):
    - Resolve `9 Tactile Puzzles` vs. 10 implemented puzzle components (`D-07`).
    - Move `setTimeExpiredOpen(true)` out of the `setSave` updater in `App.tsx:132`.
    - Fix `hintsUsed` double-counting (`App.tsx:289`) and add idempotent hint tracking.
    - Make the Room Switcher usable on mobile viewports (`< 640px`, removing `hidden sm:flex` deadlock).
    - Reset `imageFailed` state when switching rooms (`GameScene.tsx:18`).
    - Add schema-versioned save validation separating `profile` and `activeRun` in `localStorage`.
    - Split 1,339-line `PuzzleModals.tsx` into one module per puzzle + reusable `BaseDialog`.
    - Replace root-relative `/src/assets/images/...` paths with Vite ES imports (subpath-safe).
    - Make `hs_2019_drawer` accurately reflect unlocking before pickup (`AUD-12`).
    - Set `package.json` name accurately (pending `D-01`) and establish minimal `Vitest` test baseline for reducer, save migrations, and soft-lock graph check.
- **Dependencies:** M1 sign-off on `D-01`, `D-05`, and `D-07`.
- **Acceptance Criteria:**
  - `npm run lint` (`tsc --noEmit`), `npm run build`, and `Vitest` suite pass cleanly.
  - Corrupt or outdated `localStorage` payloads recover safely with zero crashes.
  - Full 3-room path completable on a `375px`-wide mobile viewport.
- **Explicit Exclusions:** Evidence Board UI, alternate endings, new rooms, accounts, cloud sync, multiplayer.

---

## Milestone 3 — Core Gameplay Polish
- **Deliverables:**
  - Upgrade tactile & puzzle variety per [`PUZZLE_DESIGN_GUIDELINES.md`](./PUZZLE_DESIGN_GUIDELINES.md):
    - Replace passive `shutter_2007` checklist if `D-07` selects 9 puzzles; reduce reliance on verbatim 4-digit code transcription.
    - Implement intentional item usage (select-to-use **plus** low-friction socket prompt for mobile accessibility).
    - Build the **3-tier progressive hint ladder** (Nudge → Method → Direct).
    - Add keyboard digit/Enter input and `>=44px` touch targets across `NumericTumblers`, `SplitFlapPuzzle`, and `PaceClockPuzzle`.
    - Fix `selectedItem` unused prop warnings cleanly.
- **Dependencies:** M2 modular puzzle structure.
- **Acceptance Criteria:**
  - Zero dead clicks or soft-locks across all puzzle paths (verified by automated dependency-graph test).
  - Every item pickup and use feels responsive on both mouse and touch devices.
- **Explicit Exclusions:** Cross-chapter crafting, procedural/AI-generated puzzles, leaderboards.

---

## Milestone 4 — Narrative & Historical Verification
- **Deliverables:**
  - Correct every historical precision gap logged in [`HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md`](./HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md):
    - Separate **1963 Independence Day (*Uhuru*)** from **1964 Republic Day (*Jamhuri*)**.
    - Update simplified flag SVG in `ArtifactModal.tsx:41–52` to include symmetrical **shield and crossed white spears**.
    - Apply resolved **March 6, 2007 M-Pesa framing** (`D-08`: STK menu simulation or explicit modern-vs-2007 note).
    - Verify and correct **SGR station elevations** (`Syokimau` vs. Nairobi city; `Miritini` vs. `0 m`).
    - Verify via direct World Athletics and INEOS 1:59 sources (`SRC-09`) and clarify **Eliud Kipchoge's Oct 12, 2019 `1:59:40`** run as an unofficial exhibition challenge, not an official World Athletics world record.
    - Verify matatu corridors (`046 · 111 · 033`) and Wangari Maathai quote attribution with local Kenyan reviewers.
  - *(Conditional on `D-05` = Option B)* Add lightweight **Unsent Ledger** narrative thread (Muthoni, Tariq, Ndegwa notes, optional Evidence Board, hidden Acacia Seals, and alternate endings).
- **Dependencies:** M1 decisions `D-03` and `D-08`; availability of 2 Kenyan cultural reviewers.
- **Acceptance Criteria:**
  - Every real date/symbol/elevation traces to `SRC-xx` in the source registry.
  - Two independent Kenyan reviewers sign off on tone, accuracy, and respectful separation of history from fiction.
- **Explicit Exclusions:** Adding fictional villains based on real historical figures; writing Case 02 scripts before Case 01 clears QA.

---

## Milestone 5 — Art, Sound & Atmosphere
- **Deliverables:**
  - Convert raster images to optimized `.webp` with `.jpg` fallback (preload next room silently).
  - Add compositor-only flag-driven **prop state overlays** inside room scenes (lit radio needle, live `046 · 111 · 033` board, glowing `01:59:40` chronograph, unlocked drawer gleam).
  - Add concise, skippable era transition cards between rooms.
  - Persist audio mute & volume preferences; add subtle looping **ambient soundscapes** per room + recurring 3-note chime motif + filtered radio static hiss replacing raw sawtooth pings.
  - Provide visual caption/pulse equivalents for any puzzle-relevant audio cue.
- **Dependencies:** M2 asset-import refactor; M4 confirmed visual fixes (flag spears, era cards).
- **Acceptance Criteria:**
  - Total first-load asset weight stays lean for mobile connections (target ≤1 MB initial viewport payload).
  - Zero distracting flashes/flickers; full `prefers-reduced-motion` compliance.
- **Explicit Exclusions:** Migrating to 3D/Three.js, full voice-acting cast, heavy video cutscenes.

---

## Milestone 6 — Playtesting & Accessibility
- **Deliverables:**
  - Run silent think-aloud playtests with **6–8 first-time players** (mix of Kenyan and non-Kenyan players per [`QA_AND_PLAYTEST_STRATEGY.md`](./QA_AND_PLAYTEST_STRATEGY.md)).
  - Execute full accessibility & device matrix (`1440×900`, `1024×768`, `375×812`, keyboard-only, muted audio, colorblind simulation, reduced motion, slow 3G).
  - Add `Playwright` golden-path E2E smoke test covering full game completion without console errors.
  - Calibrate `TIMED_LIMIT_SECONDS` (`D-09`) based on actual observed median completion time.
  - Fix top usability/confusion bottlenecks discovered in playtesting.
- **Dependencies:** M3–M5 complete.
- **Acceptance Criteria:**
  - 0 soft-locks, 0 broken images, 0 console errors across Chrome, Safari, and Firefox.
  - Median enjoyment ≥ 4.0 / 5.0; `< 15%` reliance on Tier 3 (direct answer) hints.
  - Full critical path completable via keyboard alone and with audio muted.
- **Explicit Exclusions:** Public marketing push or paid-storefront submission before playtest gates pass.

---

## Milestone 7 — First Public Release
- **Deliverables:**
  - Deploy static production build (zero-cost/low-cost CDN hosting such as Cloudflare Pages, Vercel, or GitHub Pages — subpath verified).
  - Clean SEO / OpenGraph preview metadata, favicon, and spoiler-free completion share text/card.
  - Lightweight privacy-respecting error/feedback channel (simple feedback form or email link; no bloated telemetry).
  - Soft announcement to Kenyan indie game/creative communities and puzzle-game players.
- **Dependencies:** M6 release gate passed; `D-02` name clearance & `D-06` pricing/distribution decision confirmed.
- **Acceptance Criteria:**
  - Live production link loads reliably on mobile and desktop.
  - Feedback intake works for players to report bugs or typos immediately.
- **Explicit Exclusions:** Native iOS/Android/Steam wrappers, accounts/cloud saves, multiplayer servers, ad networks.

---

## Milestone 8 — Post-Release Evaluation & Case 02 Planning
- **Deliverables:**
  - Review real player feedback, drop-off points, hint usage, and shareability.
  - Evaluate whether to ship a **Case 01.5 update** (if M7 launched without Phase 2 Evidence Board / alternate endings) **or** greenlight **Case 02** (`D-10`: *The Lamu Ledger*, *Rift Line 1901*, *Karura Zero*, *Gikomba After Hours*, or *Museum Night Shift*).
  - Only *after* proven repeat-player demand: evaluate optional cloud saves, PWA offline polish, regional store packaging, and asymmetric 2-player co-op experiments.
- **Dependencies:** Sufficient live post-release feedback from M7.
- **Acceptance Criteria:** Evidence-based Go / No-Go memo deciding next investment using real player signals rather than assumptions.
- **Explicit Exclusions:** Premature MMO/platform infrastructure, unvalidated subscription billing.

---

## Related Documents
- [Decisions & Open Questions](./DECISIONS_AND_OPEN_QUESTIONS.md)
- [QA & Playtest Strategy](./QA_AND_PLAYTEST_STRATEGY.md)
- [Technical Architecture](./TECHNICAL_ARCHITECTURE.md)
