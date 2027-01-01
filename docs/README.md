# CHOCHA — Master Project Documentation

> **Status:** Documentation & Audit Blueprint (Phase 0). **Zero application code was modified.**  
> **Root Overview:** See [`../README.md`](../README.md) for setup, local dev, and production build instructions.  
> **Status Labels Used Throughout:** `[IMPLEMENTED]` · `[PARTIAL]` · `[PROPOSED]` · `[NEEDS VERIFICATION]`

---

## Documentation Index (13 Core Blueprint Documents)

### Strategy, Market & Governance
1. **[PROJECT_VISION.md](./PROJECT_VISION.md)** — Mission, vision, core principles, brand architecture options, player personas, and entertainment-first positioning.
2. **[COMPETITIVE_AND_MARKET_ANALYSIS.md](./COMPETITIVE_AND_MARKET_ANALYSIS.md)** — Evidence-checked review of *The Room*, *Rusty Lake / Cube Escape*, *The Case of the Golden Idol*, and *Umoja: The Game* (Jiwe Studios), with unsupported claims removed/qualified and facts separated from strategy.
3. **[DECISIONS_AND_OPEN_QUESTIONS.md](./DECISIONS_AND_OPEN_QUESTIONS.md)** — All unresolved founder decisions (`D-01`–`D-12`) with options, trade-offs, clearly labeled non-binding recommendations, and evidence needed.

### Design, Narrative & Experience
4. **[GAME_DESIGN_DOCUMENT.md](./GAME_DESIGN_DOCUMENT.md)** — Core loop, modes, verbs, full breakdown of the **9 advertised vs. 10 implemented puzzles** discrepancy, 5-question feature scoring, and AI runtime stance.
5. **[NARRATIVE_BIBLE.md](./NARRATIVE_BIBLE.md)** — Proposed overarching mystery (*The Unsent Ledger*), recurring cross-era objects, fictional character cast, twist fairness rules, and exploratory future chapter concepts.
6. **[PUZZLE_DESIGN_GUIDELINES.md](./PUZZLE_DESIGN_GUIDELINES.md)** — Prototype critique, variety budget, diamond dependency rules, 3-clue fairness standard, accessibility rules, and pre-ship checklist.
7. **[WORLD_AND_LEVEL_DESIGN.md](./WORLD_AND_LEVEL_DESIGN.md)** — Audit of existing 3 rooms & 20 hotspots, environmental storytelling layers, hidden discovery tiers, and dynamic state overlay plan.
8. **[GAMEPLAY_SYSTEMS.md](./GAMEPLAY_SYSTEMS.md)** — Intentional inventory interactions, Evidence Board concept, 3-tier hint ladder, collectibles, alternate endings, achievements, and profile/run save split.
9. **[VISUAL_AND_AUDIO_DIRECTION.md](./VISUAL_AND_AUDIO_DIRECTION.md)** — Graphic-novel art direction, 60-30-10 color palette, typography (`Fraunces` / `Plus Jakarta Sans` / `IBM Plex Mono`), motion, room soundscapes, recurring motif, and mobile ergonomics.

### Engineering, Research, QA & Execution
10. **[TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md)** — Complete repository audit (`AUD-01`–`AUD-15`), exact file/count inventory, dependency check, lean React/Vite evolution plan, and deployment assumptions.
11. **[HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md](./HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md)** — Tiered source registry (`SRC-01`–`SRC-11`: directly verified, secondary source, needs verification), prototype fact-check fixes (1963 vs. 1964, flag spears, M-Pesa STK vs. `*334#`, SGR elevations, Kipchoge World Athletics distinction), and cultural review gate.
12. **[PRODUCT_ROADMAP.md](./PRODUCT_ROADMAP.md)** — 8-milestone roadmap from documentation & concept validation through first public release and Case 02 evaluation, with acceptance criteria and explicit exclusions.
13. **[QA_AND_PLAYTEST_STRATEGY.md](./QA_AND_PLAYTEST_STRATEGY.md)** — Automated test baseline (`tsc`, `vite build`, Vitest, Playwright), silent human playtest protocol, device/accessibility matrix, and release gate.

---

## Verified Current Codebase Snapshot

| Metric | Actual Codebase Value |
| :--- | :--- |
| **Brand Name in Code** | `Nairobi Dispatch` (`metadata.json`, `index.html`, `TitleScreen.tsx`) |
| **Stack** | React `19.0.1` · TypeScript `7.0.2` · Vite `8.3.0` · Tailwind CSS `4.3.3` · `lucide-react` `0.546.0` |
| **Unused Template Packages** | `@google/genai`, `express`, `dotenv`, `@types/express` (no `server.ts`, no AI calls) |
| **Rooms / Hotspots** | 3 rooms · 20 hotspots (`7` + `8` + `5`) |
| **Puzzles** | **10 `PuzzleId` components** vs. **`9 Tactile Puzzles`** on `TitleScreen.tsx:66` (`shutter_2007` is a 2-condition exit gate) |
| **Inventory / Artifacts** | 5 inventory items · 10 readable artifact cards |
| **Hints** | 10 `flagMissing` hint entries across 3 rooms (`hintsUsed` bug logged as `AUD-03`) |
| **Sound Engine** | `src/game/sound.ts` — 13 exported functions (2 mute helpers + 11 SFX triggers); no ambience/music |
| **Persistence** | Single `localStorage` key (`nairobi_dispatch_save_v1`); no schema validator or mute persistence |
| **Automated Tests** | None configured (`npm run lint` runs `tsc --noEmit` only) |
| **Audit Items Logged** | **15** (`AUD-01`–`AUD-15`) in [`TECHNICAL_ARCHITECTURE.md`](./TECHNICAL_ARCHITECTURE.md) |
