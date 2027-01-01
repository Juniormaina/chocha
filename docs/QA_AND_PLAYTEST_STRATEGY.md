# CHOCHA — QA & Playtest Strategy

> **Current Reality Check:** The repository currently has **zero automated unit or E2E tests** (`package.json` contains only `tsc --noEmit` via `npm run lint` and `vite build`), and **no formal human playtest logs exist yet**. Never fabricate pass rates or player data.

---

## 1. Automated Quality Assurance Layers (To Introduce in Phase 1)

| Layer | Tooling (Low Cost) | What It Verifies | Gate |
| :--- | :--- | :--- | :--- |
| **Type Safety** | `tsc --noEmit` (`strict: true` enabled in Phase 1) | Zero undefined symbols, exhaustive union switches across `RoomId`, `ItemId`, `PuzzleId`. | Every commit |
| **Production Build** | `vite build` | Clean bundle, valid ES asset imports, subpath compatibility. | Every commit |
| **Unit Logic Tests** | `Vitest` | `gameReducer` state transitions, `migrations.ts` handling corrupt/old `localStorage`, `hintsUsed` non-inflation, multi-ending evaluators, `dependencyGraph` **soft-lock & cycle detection**. | Every PR |
| **E2E Smoke Test** | `Playwright` | Automated golden-path run solving Room 1 → Room 2 → Room 3 → Victory Screen on desktop (`1440×900`) and mobile (`375×812`), checking zero console errors and zero broken `<img>` tags (`naturalWidth > 0`). | Before every release |

### Mandatory Soft-Lock Graph Test
Every room definition must pass an automated check confirming:
1. No circular dependency between puzzle flags/items.
2. Every `consumeItem` is never required by any *other* unsolved puzzle.
3. Every `PuzzleId` referenced by a hotspot renders a valid component.
4. Every `solvedWhenFlag` matches the exact flag emitted by its puzzle component.

---

## 2. Human Playtest Protocol (The Real Puzzle Test)

Automated tests prove code doesn't crash; **only unprompted humans prove a puzzle is actually fun and fair.**

### Recruitment Mix (Target: 6–8 Playtesters per Major Phase)
- 2–3 **Kenyan urban/diaspora players** (tests cultural authenticity, slang naturalness, and geography accuracy).
- 2–3 **Global casual mystery/escape fans** (tests whether historical references remain 100% understandable without insider trivia).
- 1–2 **Hardcore puzzle/deduction players** (tests satisfaction, depth, and whether locks feel too obvious or gimmicky).

### Observation Rules (Silent Playtest)
1. Share the live link; ask the tester to **think aloud** while sharing their screen.
2. **Do not intervene** unless the player hits a literal bug or has been completely stuck for **>4 minutes** on one puzzle.
3. Track on a simple sheet:
   - Time per room and per puzzle.
   - Exact object clicked *first* in each room (validates visual sightlines).
   - Moments of visible delight (*"Ooh!"*, laughing, leaning forward).
   - Moments of confusion (*"Wait — why didn't that click?"*, *"Where did that number come from?"*).
   - Every hint tier unlocked and whether `Outline clickable objects` was toggled.

### Post-Session Debrief Questions
1. *What did you think the mystery was about?* (Tests whether narrative lands without exposition.)
2. *Which puzzle felt the most satisfying — and which felt weakest or most tedious?*
3. *Did any historical detail confuse you or feel inaccurate?*
4. *Would you recommend this to a friend — and how would you describe it in one sentence?*

---

## 3. Accessibility & Device QA Matrix

| Check | Target Standard | How Verified |
| :--- | :--- | :--- |
| **Desktop Viewports** | `1440×900`, `1280×720` | Visual inspection: zero clipped modals, room fits comfortably with Satchel tray visible above fold. |
| **Tablet / Landscape Phone** | `1024×768`, `844×390` | Hotspots stay accurately anchored inside `aspect-[16/9]` frame. |
| **Portrait Mobile** | `375×812`, `390×844` | Room switcher accessible, touch targets ≥`44×44px`, puzzle modals scroll cleanly without horizontal overflow. |
| **Keyboard Only** | `Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, Arrows | Full critical path completable without mouse; focus trap keeps Tab inside open modal and restores focus on close. |
| **Audio-Off / Deaf Accessibility** | System muted | Every puzzle (including future audio/Morse clues) 100% solvable via visual cues/captions. |
| **Colorblindness** | Deuteranopia / Protanopia simulation | No state signaled by hue alone (`FlagChest`, solved ticks, error states all paired with text/icon). |
| **Reduced Motion** | `prefers-reduced-motion: reduce` | Disables shakes, ambient drifts, and long fades cleanly. |
| **Network Resilience** | Slow 3G throttle | Graceful loading skeleton/fallback cards; zero permanently broken `imageFailed` sticky state. |

---

## 4. Milestone 6 Acceptance Criteria (Pre-Release Gate)
- [ ] All 15 audit items (`AUD-01`–`AUD-15`) resolved or formally waived in `DECISIONS_AND_OPEN_QUESTIONS.md`.
- [ ] `npm run lint`, `npm run build`, Vitest suite, and Playwright golden path all pass.
- [ ] At least 6 first-time playtesters finish the game with **0 soft-locks** and **<15% reliance on Tier 3 hints**.
- [ ] Median playtest rating ≥ **4.0 / 5.0** on *"fun"* and *"would recommend to a friend."*
- [ ] Zero console errors or unhandled promise rejections across Safari, Chrome, and Firefox.

---

## 5. Related Documents
- [Technical Architecture](./TECHNICAL_ARCHITECTURE.md)
- [Puzzle Design Guidelines](./PUZZLE_DESIGN_GUIDELINES.md)
- [Product Roadmap](./PRODUCT_ROADMAP.md)
