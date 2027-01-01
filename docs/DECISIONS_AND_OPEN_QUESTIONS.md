# CHOCHA — Founder Decisions & Open Questions

> **Governance Rule:** **NO decision below is approved yet.** Recommendations are clearly separated from approvals so nobody treats proposed ideas as settled founder choices. Do not implement rebrands, canon locks, or monetization changes until the founder confirms them here.

---

## 1. Core Unresolved Decisions (Awaiting Founder Sign-Off)

### D-01 · Brand Architecture — *CHOCHA Umbrella vs. Standalone Nairobi Dispatch* `[UNRESOLVED — P0]`
- **Why it matters:** Drives repository naming, domain choice, title screen hierarchy, future chapter planning, and marketing identity.
- **Available options:**
  - **Option A:** **CHOCHA** as the umbrella anthology brand, with **Nairobi Dispatch** as Case 01 in a shared universe.
  - **Option B:** **CHOCHA** as an umbrella anthology publishing *independent* standalone mysteries (no shared canon).
  - **Option C:** Keep **Nairobi Dispatch** as a single standalone product brand (defer umbrella brand indefinitely).
- **Advantages & disadvantages:**
  - *Option A:* Builds cumulative brand equity and enables exciting cross-chapter clues, **but** requires stricter continuity tracking and commits early to multi-game branding.
  - *Option B:* Maximizes creative freedom per case, **but** forfeits the connected-mystery hype across releases.
  - *Option C:* Simplest messaging matching the current codebase (`metadata.json`, `index.html`, `TitleScreen.tsx`), **but** constrains expansion outside Nairobi.
- **Recommendation (NOT approved):** Option A *only if* committing to 2+ linked adventures; otherwise ship Case 01 as **Nairobi Dispatch** first and introduce the **CHOCHA** umbrella when Case 02 enters production.
- **Evidence needed:** Founder long-term commitment + player response to Case 01's cliffhanger hook.

---

### D-02 · Final *CHOCHA* Name Clearance `[UNRESOLVED — P0]`
- **Why it matters:** Prevents costly rebranding after building audience recognition or encountering trademark/cultural friction.
- **Available options:**
  - **Option A:** Retain **CHOCHA** pending clearance.
  - **Option B:** Prepare 2–3 backup brand names if conflicts or negative connotations surface.
- **Advantages & disadvantages:**
  - *Option A:* Short, bold, memorable, unmistakably Kenyan slang energy; **however**, slang words can carry mixed connotations across generations/regions (e.g., exciting/hyping up vs. misleading/overhyping).
  - *Option B:* Reduces legal/PR risk, **but** slows momentum if done endlessly.
- **Recommendation (NOT approved):** Run a quick legal/trademark + domain + social handle check **and** ask 10+ Kenyan and international respondents what `"CHOCHA"` feels like as a mystery-game brand before public launch.
- **Evidence needed:** KIPI/global trademark check, `.com`/`.co.ke` availability, and 10-person connotation pulse check.

---

### D-03 · The Central Mystery Behind *The Unsent Ledger* `[UNRESOLVED — P1]`
- **Why it matters:** *Nairobi Dispatch* currently has **no overarching fictional plot** (`src/game/roomsData.ts`). Choosing what the hidden dispatch actually *is* sets the emotional tone, clues, character motives, and endings for Phase 2.
- **Available options:**
  - **Option A — Lost Civilian Voices:** Hidden midnight recordings/letters from ordinary Kenyans on Independence night preserved off-network across decades.
  - **Option B — Suppressed Survey / Heritage Map:** An unacknowledged expedition/survey ledger linking coastal, highland, and Rift sites.
  - **Option C — Land / Community Deed Proof:** A fictional dispute over who protected a community site (higher dramatic stakes, higher political/sensitivity risk).
  - **Option D — Purely Fictional Mystery Artifact:** Keep historical rooms grounded while making the secret MacGuffin a completely fictional courier cipher.
- **Advantages & disadvantages:**
  - *Option A/B:* Emotionally compelling, celebratory, low political risk, naturally connects 1963 → 2007 → 2019 (and future cases).
  - *Option C:* Very resonant locally, **but** requires careful sensitivity review to avoid mirroring real contested cases unintentionally.
  - *Option D:* Safest legally, **but** risks feeling slightly disconnected from the Kenyan setting.
- **Recommendation (NOT approved):** Option A or B — warm, intriguing, culturally grounded, and cleanly separated from real-world partisan disputes.
- **Evidence needed:** Founder creative preference + feedback from 2 Kenyan cultural reviewers on drafted 1-page synopsis.

---

### D-04 · Primary Target Audience `[UNRESOLVED — P0]`
- **Why it matters:** Shapes puzzle difficulty, cultural onboarding (how much context must be explained inside clues vs. assumed), language/slang density, payment methods, and marketing channels.
- **Available options:**
  - **Option A — Kenyan & Diaspora Urban Players First:** Lean into insider delight, subtle Sheng/Swahili flavor, WhatsApp/TikTok sharing, M-Pesa-friendly future checkout.
  - **Option B — Global Indie Mystery / Escape Fans First:** Keep every clue universally legible without Kenyan background knowledge; pitch to Steam / itch.io / mystery streamers.
  - **Option C — Dual Track (Balanced Design):** Kenyan specificity as texture + **100% self-contained in-game clues** so international players never feel locked out.
- **Advantages & disadvantages:**
  - *Option A:* Deep local passion and press hook, **but** smaller immediate global paid-storefront reach.
  - *Option B:* Larger established puzzle-buying pool, **but** risks flattening Kenyan character if over-explained.
  - *Option C:* Broadest upside, **but** requires stricter playtesting with **both** local and non-Kenyan players.
- **Recommendation (NOT approved):** Option C in design mechanics (zero insider trivia required to solve puzzles), while testing marketing resonance separately with Kenyan vs. global playtest cohorts.
- **Evidence needed:** Playtest comparison across 3–4 Kenyan players and 3–4 non-Kenyan mystery fans.

---

### D-05 · First Public Release Scope — *Is the 3-Room Prototype Complete as Case 01?* `[UNRESOLVED — P0]`
- **Why it matters:** Determines whether we ship a sharp, polished **3-room** *Nairobi Dispatch* soon to gather real player feedback, or delay launch until Phase 2's Evidence Board, characters, and alternate endings are built.
- **Available options:**
  - **Option A — Ship Polished 3-Room Release First (Phase 1 Scope):** Fix all audit bugs (`AUD-01`–`AUD-15`), correct historical errors, upgrade sound/atmosphere, diversify puzzles — then expand via a major **Director's Cut / Case 01.5** update (Evidence Board + endings).
  - **Option B — Hold Public Release Until Deeper Mystery Complete (Phase 1 + Phase 2):** Launch only once recurring characters, Evidence Board, secrets, and 3 endings are live.
  - **Option C — Expand to 4–5 Rooms Before First Launch.**
- **Advantages & disadvantages:**
  - *Option A:* Fastest real-world validation, avoids building Evidence Board features on untested rooms, **but** first-impression reviewers see a shorter 15–25 min escape.
  - *Option B:* Much stronger "unforgettable mystery" first impression for press/streamers, **but** significantly longer pre-launch development with delayed player learning.
  - *Option C:* Longer runtime, **but** highest scope-creep and burn-out risk.
- **Recommendation (NOT approved):** Soft-launch **Option A** privately/unlisted to 20–50 testers to validate puzzles and fun, then decide whether **Option B** should be the *public* debut.
- **Evidence needed:** Completion rate, median runtime, and spontaneous replay/recommendation scores from Phase 1 testers.

---

### D-06 · Business & Monetization Model for Case 01 `[UNRESOLVED — P1]`
- **Why it matters:** Governs distribution platform, checkout engineering, legal requirements, and expectation of runtime/polish.
- **Available options:**
  - **Option A — Free Web Release (Loss-Leader Pilot):** Free to play in browser with no ads; build mailing list/community for paid Case 02+.
  - **Option B — Paid Standalone Game / Bundle:** Upfront purchase (e.g., itch.io, Steam, mobile store, or local M-Pesa web checkout).
  - **Option C — Sponsored / Cultural Grant Partnership:** Funded by heritage, arts, or institutional sponsors (keeping Case 01 free to players).
- **Advantages & disadvantages:**
  - *Option A:* Zero friction for viral sharing and playtesting, **but** generates $0 direct revenue until Case 02 exists.
  - *Option B:* Direct revenue validation from day one, **but** raises payment friction (especially cross-border card vs. M-Pesa) and demands longer polished runtime upfront.
  - *Option C:* Non-dilutive funding + institutional credibility, **but** introduces sponsor timelines and potential risk of drifting toward educational mandates over pure entertainment.
- **Recommendation (NOT approved):** Option A during Phase 1 validation; evaluate Option B or C *only after* verifying strong player delight and completion data (with clear editorial-independence clauses if sponsored).
- **Evidence needed:** Audience willingness-to-pay survey post-completion + distribution fee comparison.

---

## 2. Secondary Technical & Content Decisions `[UNRESOLVED]`

| ID | Topic | Options | Current State / Note |
| :--- | :--- | :--- | :--- |
| **D-07** | **9 vs. 10 Puzzles Copy (`AUD-01`)** | Fold `shutter_2007` checklist into direct world-key click (**9 puzzles**) **vs.** change title copy to **"10 Interactive Mechanisms"**. | Unresolved; **do not edit code yet**. |
| **D-08** | **2007 M-Pesa Interface (`SRC-06`)** | Simulate authentic **March 2007 SIM Toolkit (STK) menu** **vs.** keep keypad `*334#` with explicit archival note explaining modern vs. 2007 UI. | Unresolved; STK simulation is historically stronger. |
| **D-09** | **Timed Mode Countdown Duration** | Keep `20:00` (`TIMED_LIMIT_SECONDS = 1200`) **vs.** recalibrate after human playtests (`25:00` / `30:00`?). | Uncalibrated today — wait for playtest timing data. |
| **D-10** | **Case 02 Setting Selection** | *The Lamu Ledger* (Coast) · *Rift Line 1901* (Railway) · *Karura Zero* (Forest) · *Gikomba After Hours* (Market) · *Museum Night Shift*. | Deferred until post-release evaluation of Case 01. |
| **D-11** | **Artwork Production Pipeline** | Commission Kenyan illustrator · hybrid AI concept + human paint-over · stay fully generated. | Impacts visual uniqueness, licensing clarity, and press appeal. |
| **D-12** | **Unused Starter Packages** | Remove `@google/genai`, `express`, `dotenv`, `@types/express` from `package.json` if going standalone static, or keep while in AI Studio template. | No backend or AI calls exist today. |

---

## 3. Working Assumptions (Verify Before Phase 1 Execution)
- Remote repository `https://github.com/Juniormaina/chocha` matches or will be reconciled with this audited workspace snapshot before coding begins.
- No runtime generative AI features are planned (deterministic, human-verified puzzles preserve fairness, cost control, and offline play).
- Initial release remains browser-first (`React + TypeScript + Vite`) with zero required backend.

---

## 4. Related Documents
- [Project Vision](./PROJECT_VISION.md)
- [Competitive & Market Analysis](./COMPETITIVE_AND_MARKET_ANALYSIS.md)
- [Product Roadmap](./PRODUCT_ROADMAP.md)
- [Historical Research & Cultural Integrity](./HISTORICAL_RESEARCH_AND_CULTURAL_INTEGRITY.md)
