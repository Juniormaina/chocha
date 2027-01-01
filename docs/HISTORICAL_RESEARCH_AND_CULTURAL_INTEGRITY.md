# CHOCHA — Historical Research & Cultural Integrity

> **Standard:** Real dates, people, institutions, symbols, and geography must be verified against reliable institutional or primary sources. Fictional mysteries may inhabit real Kenyan settings, **but history and fiction must remain transparently separated**. Never invent sources, quotes, dates, or historical claims.

---

## 1. Authoritative Source Registry

Source status audited during documentation review. Entries distinguish three evidence tiers — **`Directly Verified`** (specific primary/official page retrieved directly), **`Secondary Source`** (supported by secondary/aggregated reporting or reference lookups, not a directly retrieved primary document), and **`Needs Verification`** (direct primary/official supporting page, engineering profile, or rule text still missing or inaccessible). **Generic institutional homepages are listed only as organization identifiers, never as direct evidence for specific technical or historical claims.**

| ID | Topic | Evidence Tier | Source & Institution | URL *(Page Type & Audit Status)* | What Is Supported vs. Unresolved |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **SRC-01** | **Kenya Independence (1963)** | **Needs Verification** | UK Legislation — *Kenya Independence Act 1963* (1963 c. 54, Royal Assent Dec 3, 1963) | Specific statute page: [legislation.gov.uk/ukpga/1963/54](https://www.legislation.gov.uk/ukpga/1963/54/contents) *(returned HTTP 503 to automated curl — verify in browser)* | Specific primary statute URL for Kenya attaining fully responsible status within the Commonwealth effective **December 12, 1963**. Statute body text was not retrieved during this automated check. |
| **SRC-02** | **Republic of Kenya (1964)** | **Needs Verification** | UK Legislation — *Kenya Republic Act 1965* (1965 c. 5, Royal Assent Mar 23, 1965) | Specific statute page: [legislation.gov.uk/ukpga/1965/5](https://www.legislation.gov.uk/ukpga/1965/5/contents) *(returned HTTP 503 to automated curl — verify in browser)* | Specific primary statute URL recognizing Kenya's transition to a **Republic** within the Commonwealth (established **December 12, 1964**). Statute body text was not retrieved during this automated check. |
| **SRC-03** | **Kenya National Flag & Symbols** | **Needs Verification** *(portal returned HTTP 202)* | Kenya Law — *Constitution of Kenya, 2010* (Article 9 & Second Schedule: National Symbols) | Specific legal text URL: [new.kenyalaw.org — Constitution of Kenya](https://new.kenyalaw.org/akn/ke/act/2010/constitution/eng@2010-09-03) *(HTTP 202 Akoma Ntoso portal; secondary `klrc.go.ke` check returned HTTP 500)* | Specific legal reference for the National Flag (black, red, green stripes, narrow white fimbriations, central black, red, and white **Maasai shield and crossed white spears**). Direct rendered text of the Second Schedule still needs browser confirmation. |
| **SRC-04** | **Wangari Maathai — 2004 Nobel Peace Prize** | **Directly Verified** | The Nobel Prize — Official Facts, Press Release & Nobel Lecture | Specific primary pages (all HTTP 200): [Facts](https://www.nobelprize.org/prizes/peace/2004/maathai/facts/) · [Press Release](https://www.nobelprize.org/prizes/peace/2004/press-release/) · [Lecture](https://www.nobelprize.org/prizes/peace/2004/maathai/lecture/) | Directly supports the 2004 Nobel Peace Prize *"for her contribution to sustainable development, democracy and peace,"* first African woman laureate, Green Belt Movement founding (1977), and >30 million trees planted by 2004. |
| **SRC-05** | **Green Belt Movement** | **Needs Verification** *(homepage only)* | Green Belt Movement (official organization) | Generic institutional homepage (identifier only, HTTP 200): [greenbeltmovement.org](https://www.greenbeltmovement.org/) | Identifies the official organization only. **Not** direct evidence for specific dates, tree counts, or exact quote attributions (e.g., hummingbird story); cite a specific GBM page before locking archival quotations. |
| **SRC-06** | **M-Pesa Launch (2007) & 32KB SIM / STK Detail** | **Directly Verified** *(2007 launch date)* / **Needs Verification** *(32KB SIM, STK & `*334#`)* | Vodafone Group (M-Pesa technology page); Safaricom (modern `*334#` page blocked) | Specific Vodafone page: [vodafone.com — M-Pesa](https://www.vodafone.com/about-vodafone/what-we-do/technology/m-pesa) *(HTTP 200)*. Safaricom `*334#` page returned HTTP 403. | **Directly verified:** Commercial launch date (**March 6, 2007**). **Still unresolved (`[NEEDS VERIFICATION]`):** Early **32KB SIM card / SIM Toolkit (STK) menu** technical detail (currently secondary summary only — archived Vodafone technical PDF/press release not directly retrieved) and Safaricom's official `*334#` documentation (blocked with HTTP 403). |
| **SRC-07** | **Madaraka Express (SGR) Service** | **Secondary Source** / **Needs Verification** *(exact launch press release)* | Kenya Railways Corporation (official operator) | Specific service page: [krc.co.ke/madaraka-express-passenger-service/](https://krc.co.ke/madaraka-express-passenger-service/) *(HTTP 200)*. *(Do not cite `krc.co.ke/` generic homepage as claim evidence.)* | Official operator passenger-service page for the Mombasa–Nairobi Madaraka Express corridor. Exact **May 31, 2017** inauguration date and complete station list should be cross-checked against an archived Kenya Railways press release or Ministry of Transport notice before final publication. |
| **SRC-08** | **SGR Station Elevations** | **Needs Verification** *(secondary lookups only)* | Topographic & Geographic Reference *(no primary source archived yet)* | `[NEEDS VERIFICATION — primary Kenya Railways engineering profile or Survey of Kenya topographic sheet missing]` | **Unresolved:** Secondary topographic lookups place **Mombasa Terminus (Miritini)** at **~35–68 m**, **Voi** at **~578–580 m**, **Mtito Andei** at **~731–756 m**, and **Nairobi Terminus (Syokimau)** at **~1,618–1,624 m** (distinct from Nairobi city proper ~1,795 m). **Do not ship exact single-meter claims as verified** until primary survey/engineering data is retrieved. |
| **SRC-09** | **Eliud Kipchoge — INEOS 1:59 Challenge (2019)** | **Secondary Source** / **Needs Verification** *(direct pages missing)* | INEOS 1:59 Challenge & World Athletics *(identifiers only — no deep links archived)* | Generic homepages (identifiers only, HTTP 200 — **NOT direct proof**): [ineos159challenge.com](https://www.ineos159challenge.com/) · [worldathletics.org](https://worldathletics.org/) | **Unresolved direct citation:** Secondary reporting gives **October 12, 2019** Vienna time of **1:59:40.2** (`1:59:40`), `"No Human Is Limited"` motto, and World Athletics' rule distinction (**not eligible as an official world record** due to non-open format, rotating pacemakers, laser pace car, and moving-bicycle hydration). Specific World Athletics rule/decision and INEOS 1:59 results URLs still must be retrieved before marking directly verified. |
| **SRC-10** | **Kenyan Historical Game Research Reference** | **Secondary Source** / **Needs Verification** *(direct project URLs missing)* | *Umoja: The Game* — Jiwe Studios, UNESCO, SOAS University of London | Generic institutional/studio homepages (identifiers only, HTTP 200 — **NOT direct proof**): [jiwe.studio](https://jiwe.studio/) · [unesco.org](https://www.unesco.org/) · [soas.ac.uk](https://www.soas.ac.uk/) | Identifies partner institutions only. Project-specific details (coastal locations, partner roles, narrative counts, Google Play link) require direct UNESCO/SOAS/Jiwe project pages or store URL verification. **CHOCHA does not claim to be the first Kenyan historical game.** |
| **SRC-11** | **Nairobi Matatu Route Corridors** | **Needs Verification** *(secondary listings only)* | Secondary transit listings (`moovitapp.com`, `nairobimaps.com`) | `[NEEDS VERIFICATION — official NTSA/County route registry + local commuter check missing]` | **Unresolved:** Secondary transit listings indicate corridors for Route **46** (Kawangware via Valley Rd/Kilimani/Lavington), Route **111** (Ngong via Ngong Rd/Karen), and Route **33** (Eastlands variants including Pipeline/Fedha/Embakasi/Utawala via Jogoo Rd/Outering Rd). Confirm official route status and stage naming before launch. |

> **Research Rule:** Primary/institutional sources (specific statutes, archives, Nobel Prize pages, official press releases, engineering profiles, and rule documents) always outrank blogs, encyclopedias, or generic homepages. Consult Kenya National Archives and National Museums of Kenya during Milestone 4 historical sign-off.

---

## 2. Historical Accuracy Audit of the Current Prototype (`Nairobi Dispatch`)

Every historical detail currently hardcoded in `src/` was inspected directly:

### A. Kenya's Independence (1963) vs. Republic (1964) — **NEEDS CORRECTION**
- **Current code:** `roomsData.ts:53` (`"Midnight — Uhuru Gardens"`), `roomsData.ts:80` (`"dial Jamhuri Day"`), `roomsData.ts:277` (`"1212 (Jamhuri Day, 12th December)"`), `roomsData.ts:282` (`"Independence & Jamhuri Day"`), `PuzzleModals.tsx:468` (`"Jamhuri Day code"`).
- **Issue:** Conflates **Independence Day (December 12, 1963 — *Uhuru*)** with **Republic Day (December 12, 1964 — *Jamhuri*)**. Today's Jamhuri Day holiday commemorates both dates together, but *on the night of December 12, 1963*, Kenya was newly independent **within the Commonwealth** and had not yet become a republic.
- **Required Fix (Phase 1):** Distinguish clearly in 1963-era in-world artifacts (`"Independence Day / Uhuru"` on the night of Dec 12, 1963) while noting in the historical archive summary that Kenya became a republic exactly one year later on Dec 12, 1964 (`Jamhuri Day`).

### B. Kenyan National Flag Visuals — **NEEDS CORRECTION**
- **Current code:** `src/game/roomsData.ts:67, 92` accurately describes the black, red, green, white strips, and *"shield and crossed spears"*. However, `src/components/ArtifactModal.tsx:41–52` renders only the horizontal stripes plus a **simple black oval inside a white border — omitting the crossed white spears and red/white shield detailing**.
- **Required Fix (Phase 1):** Update the SVG flag illustration in `ArtifactModal.tsx` to accurately depict the symmetrical black, red, and white **Maasai shield and two crossed white spears** matching the Constitution's Second Schedule (`SRC-03`).

### C. Wangari Maathai (2004 Nobel Peace Prize) — **DIRECTLY VERIFIED (`SRC-04`)**
- **Current code:** `src/game/roomsData.ts:118` states she won the **2004 Nobel Peace Prize** and became the first African woman to receive it for founding the **Green Belt Movement**.
- **Status:** Directly verified against specific Nobel Prize pages (`SRC-04`). `SRC-05` (`greenbeltmovement.org/`) is listed only as the organization's homepage identifier, not direct proof of specific claims. Verify the exact wording and source attribution of the *"I will do the best I can"* hummingbird story before quoting it verbatim as a direct quotation inside any historical archive card.

### D. M-Pesa in 2007 (SIM Toolkit vs. `*334#` USSD) — **NEEDS CORRECTION (`32KB SIM / STK` Detail `[NEEDS VERIFICATION]`)**
- **Current code:** `src/game/roomsData.ts:139–148` calls the flyer `"Crumpled March 2007 Flyer"` and instructs players to **`Dial *334# and press Send`**. `PuzzleModals.tsx:625, 639` requires `*334#`.
- **Issue:** While secondary accounts describe `*334#` as Safaricom's modern personal M-Pesa USSD shortcut (official Safaricom page blocked with HTTP 403), the original **March 6, 2007** M-Pesa service (`SRC-06`, Vodafone launch date directly verified) is reported in secondary summaries to have run via a **SIM Toolkit (STK) menu** on **32KB SIM cards** rather than `*334#` USSD. **The 32KB SIM / early STK technical detail remains `[NEEDS VERIFICATION]`** until a direct archived Vodafone/Safaricom technical source is retrieved.
- **Required Fix (Milestone 4):** Confirm the primary 2007 STK technical source first, then either:
  - *Option 1 (Highest authenticity):* Redesign the 2007 candybar phone interaction to simulate an authentic **SIM Toolkit (`STK`) text menu** (`Safaricom → M-PESA → Send Money → Enter PIN`), **or**
  - *Option 2 (Transitional fix):* Set the flyer date accurately to **March 6, 2007**, clearly label the kiosk phone note as a later-era upgrade / modern shortcut nod, and never claim `*334#` was the 2007 launch interface. *(Tracked in [D-08](./DECISIONS_AND_OPEN_QUESTIONS.md).)*

### E. Standard Gauge Railway (SGR) Dates, Stations & Elevations — **NEEDS CORRECTION (`[NEEDS VERIFICATION]`)**
- **Current code:** `roomsData.ts:171, 493` lists **May 31, 2017** (supported by secondary reporting; confirm via official press release per `SRC-07`). However, `src/components/PuzzleModals.tsx:952–957` lists:
  - `Mombasa Terminus: 0 m · Coast` *(unverified secondary topographic lookup for Miritini area: ~35–68 m)*
  - `Voi: 560 m` *(unverified secondary topographic lookup: ~578–580 m)*
  - `Mtito Andei: 760 m` *(unverified secondary topographic lookup: ~731–756 m)*
  - `Nairobi Terminus: 1,795 m` *(conflates Nairobi city proper's approximate elevation with the Syokimau terminus, which secondary lookups place lower around **~1,618–1,624 m**)*
- **Required Fix (Milestone 4):** Retrieve primary Kenya Railways engineering data or Survey of Kenya topographic sheets (`SRC-08` — **remains `[NEEDS VERIFICATION]`**) before publishing exact single-meter numbers, **or** omit exact meter values and display station order along the corridor from Coast to Highlands.

### F. Eliud Kipchoge (October 12, 2019 — INEOS 1:59 Challenge) — **NEEDS CLARIFICATION (`[NEEDS VERIFICATION]`)**
- **Current code:** `roomsData.ts:157` states `"On October 12, 2019, Kenyan champion Eliud Kipchoge broke the marathon barrier in Vienna — proving ... 'No Human Is Limited.'"` with time `01:59:40`.
- **Issue:** Secondary sources report **`1:59:40` (1:59:40.2) was NOT an official World Athletics marathon world record** because the INEOS 1:59 Challenge was a controlled, non-open exhibition with rotating pacemakers, a laser pace car, and moving-bicycle hydration. **Direct World Athletics rule/decision and INEOS 1:59 official results URLs have not yet been retrieved (`SRC-09` — remains `[NEEDS VERIFICATION]`).**
- **Required Fix (Milestone 4):** Retrieve direct World Athletics and INEOS 1:59 sources first, then add one concise, respectful clarifying sentence on the poster/archive card explaining the official-vs-unofficial record distinction.

### G. Matatu Routes (`046 · 111 · 033`) — **`[NEEDS VERIFICATION]`**
- **Unresolved:** Secondary public Nairobi transit listings (`SRC-11`) suggest Route **33** covers multiple Eastlands estate branches (e.g., Pipeline, Fedha, Embakasi, Utawala), alongside Routes **46** and **111**. Confirm against the official NTSA/County route registry and local Nairobi commuters during Milestone 4 cultural review.

---

## 3. Rules for Separating Documented History from Fiction

1. **Archive Labelling:** Label entries cleanly in the Victory/Archive view as either **`Verified History`** (with source reference) or **`Fictional Case File`** (*Muthoni Wanjiru*, *Tariq Omondi*, *Director Ndegwa*, *The Unsent Ledger*).
2. **Real Historical Figures:** Never cast real people (e.g., Wangari Maathai, Eliud Kipchoge) as suspects, villains, or speakers of fabricated dialogue.
3. **No Invented Primary Evidence:** Do not put fabricated quotes inside real archival newspaper/telegram dates without making it unmistakably clear the document is a fictional dispatch.
4. **Difficult History Protocol:** Any future chapter touching colonial repression, slavery, land conflict, or political violence must undergo **early local historian & community consultation**, emphasize human agency and dignity, and avoid gratuitous violence or partisan oversimplification.

---

## 4. Cultural Review Gate (Pre-Release Requirement)

Before publishing any chapter:
- [ ] Minimum **2 independent Kenyan cultural reviewers** familiar with the era/region sign off on dialogue, slang, geography, and visual depictions.
- [ ] Every date, person, symbol, and technical detail verified against Section 1 sources (`SRC-xx`).
- [ ] Every fictional character & conspiracy explicitly distinguished from verified history in documentation and the Archive screen.
- [ ] Flag, coats of arms, and national symbols visually checked for respectful, accurate geometry.
- [ ] Swahili/Sheng expressions reviewed by fluent speakers for naturalness and spelling.

---

## 5. Related Documents
- [Narrative Bible](./NARRATIVE_BIBLE.md)
- [Competitive & Market Analysis](./COMPETITIVE_AND_MARKET_ANALYSIS.md)
- [Decisions & Open Questions](./DECISIONS_AND_OPEN_QUESTIONS.md)
