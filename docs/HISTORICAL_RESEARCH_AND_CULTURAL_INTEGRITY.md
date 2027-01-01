# CHOCHA — Historical Research & Cultural Integrity Framework

> **Core Standard:** Real Kenyan events, dates, people, and geography must be **verified against reliable sources**. Fictional intrigue may inhabit real historical settings, but the line between **documented history** and **fictional storytelling** must always remain clear, respectful, and honest.

---

## 1. Current Historical Fact-Check Audit of *Nairobi Dispatch* `[IMPLEMENTED]`

Auditing every date, code, and cultural reference currently written inside `src/game/roomsData.ts` and `src/components/PuzzleModals.tsx` surfaced three important precision adjustments for Phase 1:

| Fact in Codebase | File Reference | Verified Reality | Action Needed |
| :--- | :--- | :--- | :--- |
| **December 12, 1963 — "Jamhuri Day begins"** | `roomsData.ts:53, 283` | Kenya gained **independence** from Britain on **December 12, 1963** (*Uhuru*), and formally became a **republic** (*Jamhuri*) exactly one year later on **December 12, 1964**. Today, Jamhuri Day commemorates both milestones. | Clarify copy to read *"Independence Day (December 12, 1963) — celebrated today as Jamhuri Day alongside Kenya's 1964 republic anniversary."* |
| **National Flag description & symbolism** | `roomsData.ts:67, 92` | Constitution of Kenya (Article 9, **Second Schedule**): Black (top), Red (middle), Green (bottom), separated by narrow white strips, with symmetrical black/red/white Maasai shield and crossed white spears. Meanings (people, struggle, fertile land, peace, defense of freedom) are widely recognized official interpretations. | **Verified accurate.** Note: Add crisp crossed spears to the simplified `ArtifactModal.tsx` banner graphic so it mirrors the real symbol accurately. |
| **Wangari Maathai — 2004 Nobel Peace Prize** | `roomsData.ts:118` | Awarded the **2004 Nobel Peace Prize** (announced October 2004), becoming the first African woman to win the prize for sustainable development, democracy, and peace through the Green Belt Movement. | **Verified accurate.** Add exact link to archival citation in the optional postcard. |
| **M-Pesa launch & `*334#` USSD code** | `roomsData.ts:140–148`, `PuzzleModals.tsx:639` | Safaricom launched M-Pesa on **March 6, 2007**. `*334#` IS Safaricom's real personal M-Pesa USSD menu (while `*234#` serves self-service/business). **Anachronism note:** In 2007, early M-Pesa transactions ran mainly via **SIM Toolkit (STK)** menus before `*334#` became widespread later. | Update flyer date to `"March 6, 2007"` and frame `*334#` honestly (either place a small archival note acknowledging STK heritage or set Room 2's keypad interaction as a nod to modern Kenyan mobile money). |
| **Matatu Routes `046`, `111`, `033`** | `roomsData.ts:132`, `PuzzleModals.tsx:841` | **Route 46** serves **Kawangware** (via Valley Rd/Kilimani/Lavington); **Route 111** serves **Ngong** (via Ngong Rd/Karen); **Route 33** serves **Eastlands** corridors (Pipeline/Fedha/Embakasi/Utawala via Jogoo Rd/Outering Rd). | **Verified accurate.** Note that Route 33 has estate variants (e.g., 33F, 33-Pipeline) — nice authentic flavor detail to add! |
| **Madaraka Express (SGR) Inauguration** | `roomsData.ts:171, 493` | Passenger service launched **May 31, 2017** connecting Mombasa and Nairobi. | **Verified accurate.** |
| **SGR Station Elevations** | `PuzzleModals.tsx:952–957` | Code currently lists `Mombasa Terminus: 0 m · Coast`, `Voi: 560 m`, `Mtito Andei: 760 m`, `Nairobi Terminus: 1,795 m`. **Actual approximate elevations:** Mombasa Terminus (Miritini) **~50–60 m** on mainland ridge; Voi **~550 m**; Mtito Andei **~700–730 m**; Nairobi Terminus (Syokimau) **~1,500–1,600 m** (*1,795 m is Nairobi city proper*). | **Correct in Phase 1** so knowledgeable Kenyan players and geographers smile instead of noticing an error! |
| **Eliud Kipchoge `1:59:40` (Oct 12, 2019)** | `roomsData.ts:157` | Historic sub-2-hour marathon run in Vienna during the INEOS 1:59 Challenge on **October 12, 2019**, finishing in **1:59:40** under `"No Human Is Limited"`. | **Verified accurate.** Note clearly that it was an unofficial exhibition/record-breaking effort in Vienna (not a World Athletics standard race record). |

---

## 2. Reliable Source Registry (Internal Verification Baseline)

Every historical fact in a shipped chapter requires at least **two independent citations** (or one primary legal/institutional record) logged in this registry before content lock:

- **Kenya National Flag & Constitutional Symbols:** Kenya Law Reform Commission — *Constitution of Kenya, Article 9 & Second Schedule (National Symbols)* (`klrc.go.ke`).
- **Independence / Jamhuri Day (1963 / 1964):** Kenya National Archives / official republic records (to verify specific primary broadcast details for Room 1 during Phase 1 research).
- **Wangari Maathai & Green Belt Movement (2004):** Nobel Prize official archive (`nobelprize.org`) & Green Belt Movement records (to cite verbatim when adding optional Room 2 postcards).
- **M-Pesa Launch (March 6, 2007):** Vodafone / Safaricom historical release records (`vodafone.com`), Safaricom official USSD documentation (`*334#` personal M-Pesa, `*234#` self-service/business).
- **Madaraka Express / SGR (May 31, 2017):** Kenya Railways official station maps & topographic survey data (to finalize exact meter figures before Phase 1 edit).
- **Eliud Kipchoge 1:59:40 (October 12, 2019):** Official INEOS 1:59 Challenge timing records (`ineos159challenge.com` / World Athletics distinction).
- **Nairobi Matatu Route Corridors:** Nairobi public transit mapping (`moovitapp.com`, `nairobimaps.com`, local commuter checks).

> **Research Integrity Rule:** Do **not** cite Wikipedia alone for contested historical claims, and never fabricate quotes, dates, or institutional endorsements.

---

## 3. Research Reference: Existing Kenyan Historical Games

CHOCHA builds within a growing East African interactive storytelling ecosystem. We explicitly recognize existing pioneers and **never claim to be the first Kenyan historical game**:

- ***Umoja* by Jiwe Studios (Kenya):** An interactive narrative adventure exploring untold stories of resistance to slavery along the Swahili Coast across nine coastal locations. Built through rigorous partnerships with **SOAS University of London** (Dr. Marie Rodet), **Pwani University**, **UNESCO Regional Office for Eastern Africa**, and local communities (Takaungu, Witu, Kipini, Mancini).
  - **What we learn from *Umoja*:** Community collaboration and ethnographic grounding turn heritage into living agency rather than passive tragedy.
  - **How we stay distinct:** We will **not** overlap *Umoja*'s subject matter, storylines, or characters — and any future coastal chapter (*The Lamu Ledger* concept) will undergo explicit uniqueness & sensitivity review before greenlighting.

---

## 4. Separating History from Fiction (Player-Facing Standard)

1. **In-Game Archive Toggle / Tag:** Subtle `"Verified History"` vs. `"Fictional Case Record"` markers inside the **Archive / Victory Screen** — *never* breaking immersion with disclaimers inside active puzzles, while making the boundary transparent to curious players and educators.
2. **Real People Rule:** Real historical figures (e.g., Wangari Maathai, Eliud Kipchoge) are **honored factually**, never depicted as suspects, villains, or speaking invented political/commercial dialogue.
3. **Fictional Characters:** All conspiracies, secret clerks, and moral ambiguities belong exclusively to clearly fictional characters (*Muthoni Wanjiru*, *Tariq Omondi*, *Director A. K. Ndegwa*).

---

## 5. Cultural Sensitivity & Consultation Protocol (Before Every Chapter)

Especially when expanding into pre-independence history, coastal towns, highland communities, or difficult events (e.g., colonial labour, land dispossession, post-independence trauma):

1. **Local Cultural Review:** Minimum 2 Kenyan readers familiar with the specific region/era review scripts, humor, slang, and visual details for authenticity and tone.
2. **Language Accuracy:** Verify Swahili, Sheng, or regional phrases with fluent speakers — avoid outdated, clunky literal translations or mocking dialect spelling.
3. **No Trauma Tourism:** Difficult historical chapters must emphasize human dignity, nuance, and agency — never sensationalize violence or suffering for cheap shock value.
4. **Community Voices (Phase 3 Expansions):** For chapters grounded in living communities (e.g., Lamu, Karura, Gikomba), engage local historians, archivists, or cultural practitioners early during **outline phase** (not as a late rubber-stamp).

---

## 6. Related Documents
- [Narrative Bible](./NARRATIVE_BIBLE.md)
- [Competitive & Market Analysis](./COMPETITIVE_AND_MARKET_ANALYSIS.md)
- [Decisions & Open Questions](./DECISIONS_AND_OPEN_QUESTIONS.md)
