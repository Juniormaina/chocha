# CHOCHA — Decisions & Open Questions Log

> Track key product, narrative, historical, and technical decisions requiring explicit founder confirmation before Phase 1–3 implementation begins.

---

## 1. Decisions Awaiting Approval

| ID | Priority | Topic | Options | Recommended Option | Impact |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **D-01** | **P0** | **Brand Architecture** | **A.** `CHOCHA` umbrella anthology with `Nairobi Dispatch` as Case 01.<br>**B.** Independent anthology under `CHOCHA` (no shared story).<br>**C.** Keep `Nairobi Dispatch` as a standalone single brand. | **Option A** — unlocks cross-chapter mystery payoff & brand equity. | Governs title screen, URL, repo metadata, and Case 02 planning. |
| **D-02** | **P0** | **CHOCHA Name Clearance & Tone** | Validate trademark, domain, social handles, and whether Kenyan/diaspora players read `"CHOCHA"` positively (exciting/hyping) vs. any unintended connotation (e.g., misleading/hyping up). | Run quick pulse check with 10 Kenyan players + trademark/domain check before public rebrand. | High brand/PR impact. |
| **D-03** | **P0** | **"9 vs. 10 Puzzles" Discrepancy** | **A.** Fold `shutter_2007` passive gate into a direct world-key click (leaving **9 real puzzles**).<br>**B.** Change title screen copy to `"10 Interactive Mechanisms"`. | **Option A** — better UX and matches the existing `"9 Tactile Puzzles"` promise truthfully. | Resolves `AUD-01`. |
| **D-04** | **P1** | **The Central MacGuffin (*The Unsent Ledger*)** | **A.** Missing community land/heritage archive protected by *"The Night Clerk"*.<br>**B.** Lost audio recordings of ordinary Kenyans on Independence night.<br>**C.** Suppressed scientific/survey map linking coastal & highland sites. | **Option B or C** — emotionally resonant, fictional-safe, naturally bridges 1963 → 2007 → 2019 without partisan risk. | Drives Phase 2 narrative writing & Evidence Board clues. |
| **D-05** | **P1** | **2007 M-Pesa USSD Accuracy Framing** | **A.** Frame phone keypad honestly with a small archive note explaining STK menus launched March 6, 2007 while `*334#` represents modern M-Pesa.<br>**B.** Convert keypad flow to an authentic simulated SIM Toolkit (`STK`) text menu. | **Option A** (Phase 1 quick fix) or **Option B** (even cooler tactile upgrade!). | Keeps cultural credibility spotless. |
| **D-06** | **P1** | **Countdown Timer Length** | Keep `20:00` default for Timed Mode or adjust after playtesting (`25:00` / `30:00`?). | **Calibrate from Phase 1 playtest median** (target: `1.25×` median relaxed completion time). | Prevents unfair time-outs on thoughtful players. |
| **D-07** | **P2** | **Case 02 Selection (Phase 3)** | **A.** *The Lamu Ledger* (Coast)<br>**B.** *Rift Line 1901* (Railway)<br>**C.** *Karura Zero* (Forest)<br>**D.** *Gikomba After Hours* (Urban craft market) | Decide after Phase 1–2 playtesters tell us what tone they loved most. Note: *Lamu Ledger* requires extra uniqueness review vs. Jiwe Studios' *Umoja*. | Determines next art & research budget. |
| **D-08** | **P2** | **Distribution & Monetization Model** | **A.** Free web Case 01 + paid Cases 02+.<br>**B.** Paid Season Bundle on Steam/mobile/itch.io.<br>**C.** Cultural/museum grant sponsorship. | **Option A** to maximize organic word-of-mouth first (evaluate M-Pesa-friendly checkout for paid packs later). | Determines hosting, checkout & store packaging work. |
| **D-09** | **P2** | **Unused Starter Dependencies** | Remove `@google/genai`, `express`, `dotenv` from `package.json` or retain for future backend. | Keep while inside AI Studio template; remove if exporting to a pure static frontend repo (keep bundle & install lean). | Maintenance hygiene. |

---

## 2. Explicit Working Assumptions (To Re-Verify)
1. **No runtime AI features** are planned; all puzzles, artifacts, and narrative twists are deterministically authored and verified.
2. **Solo or very lean team** capacity — roadmap prioritizes tight, high-impact phases over large parallel pipelines.
3. **Web-first delivery** (desktop + mobile browsers) precedes native iOS/Android/Steam wrappers.
4. **Repository state note:** Documentation assumes the audited codebase at the time of writing (`src/` files listed in [Technical Architecture](./TECHNICAL_ARCHITECTURE.md)). Because the prompt also referenced `https://github.com/Juniormaina/chocha`, verify whether any remote commits on GitHub diverge from this local workspace snapshot before starting Phase 1 edits.
5. **Languages:** Phase 1–2 launch in English with natural, authentic Kenyan expressions (verified by local reviewers); evaluate optional **Swahili localization** in Phase 3.

---

## 3. Open Questions Requiring Investigation
- **OQ-01:** Who is the intended primary audience split — Kenyan local players first, or global mystery/puzzle players first? (Shapes slang density and cultural onboarding.)
- **OQ-02:** Do we have access to 2+ Kenyan cultural/historical reviewers (and potentially a rail/broadcast/Botany advisor) before Phase 2 writing locks?
- **OQ-03:** Will future room artwork be commissioned from a Kenyan illustrator, built in-house, or hybrid? *(Commissioning a distinctive local illustrator for final key art could dramatically elevate brand credibility and press coverage.)*
- **OQ-04:** Should the **Evidence Board** be available directly from a persistent top-bar icon inside Room 1, or unlock gracefully once the player discovers their first contradiction?
- **OQ-05:** What is the target session length for Case 01 once Phase 2 secrets are added — a tight 25–35 min evening sit-down, or a 60–90 min multi-sitting investigation?

---

## 4. Related Documents
- [Documentation Index](./README.md)
- [Product Roadmap](./PRODUCT_ROADMAP.md)
- [Project Vision](./PROJECT_VISION.md)
