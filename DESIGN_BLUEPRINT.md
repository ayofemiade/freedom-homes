# Design blueprint: The Board

The homepage is one street, read from top to bottom. Copy marked *(pending)* is MoyoCode's draft and needs Freedom Homes' approval. Every figure comes from the 30 Nov 2026 snapshot.

Grid: 12 columns from 1024px, gutter `clamp(20px, 3.4vw, 44px)`, max content width 1680px; 6 columns on tablet, 4 on phones.

**Sequence**

| # | Section | Anchor | Purpose |
| :-- | :-- | :-- | :-- |
| 0 | Concept strip | none | Honesty: this is an independent concept, not the official site |
| 1 | Navigation | | Identity, wayfinding, the one action |
| 2 | The Board (hero) | `#top` | Who, what, where, the phone number; the street navigator |
| 3 | The Range | `#range` | Breadth: every budget is lettered with equal care |
| 4 | Find | `#find` | The working register of all 99 listings |
| 5 | Areas | `#areas` | Reach: 20 areas, each one a filter |
| 6 | Commercial and land | `#commercial` | Serious assets, given their own weight |
| 7 | Papers | `#papers` | Trust without claims |
| 8 | Enquiry | `#enquire` | The last line of the board: one tap to WhatsApp |
| 9 | Footer | | The title block |

---

## 0. Concept strip
- A single line on ink, 12px: "Independent design concept by MoyoCode. Not the official Freedom Homes website. Listings from a 30 Nov 2026 snapshot, not live."
- Static and never sticky. It wraps to two lines on phones.

## 1. Navigation
- **Desktop (≥1024px):** a 68px bar.
  - Left: the wordmark "FREEDOM HOMES" in `board` style at 22px, with "Omole Phase 1, Ikeja" in `meta` beneath.
  - Centre: Range · Find a property · Areas · Commercial & land · Papers (body 15px, 500).
  - Right: the red action "WhatsApp 0803 319 5765".
- **Behaviour:**
  - Sticky. It is transparent over the wall at the top and becomes paper with a 1px rule once the page scrolls 8px.
  - It is always visible, because the action must always be reachable.
  - The current section's link gets an ink underline (IntersectionObserver).
- **Phone and tablet (<1024px):**
  - The wordmark, then a red 44×44 WhatsApp icon button labelled "WhatsApp Freedom Homes", then "Menu".
  - The menu is a full-height paper panel, revealed from the top with `clip-path`. It contains:
    - the links in `head` style, 2.4rem;
    - both phone numbers;
    - the office address.
  - Focus is trapped while it's open; Esc closes it; body scroll is locked.
- Anchors are offset by `scroll-padding-top: 84px`, so focus is never hidden under the bar.

## 2. The Board (hero)
**Idea:** a Lagos property board, lettered properly, standing on the street it advertises.

**Desktop composition (1440×900):**
- **Columns 1–8: the board lettering** in `board` style, ink, four lines:
  > HOUSES, FLATS, LAND
  > AND WAREHOUSES.
  > FOR SALE AND TO LET
  > ACROSS LAGOS.
- **Below it, the lead** (body width): *"Freedom Homes lists 99 properties across 20 areas of Lagos, from a ₦3m-a-year mini flat to development land at Eko Atlantic. Our office is on Adeyemo Akapo Street, Omole Phase 1."* *(pending)*
- **Columns 9–12, top-aligned with the lettering's first line: the board's facts block.** It is a paper panel with a hairline frame and three ruled rows:
  1. "For sale 89 · To let 10"
  2. "Title document stated on 44 listings"
  3. The phone line: the red WhatsApp button "WhatsApp 0803 319 5765", plus "or call 0802 896 5257".
- **Bottom of the viewport, full bleed: the street.** An ink-line elevation about 26svh tall (capped at 260px), standing on the ground rule, with labels in `meta` beneath each building:
  - Commercial · 6
  - Flats · 35
  - Houses · 33
  - Terraces & semis · 17
  - Land · 8

  These counts are computed in `src/data/inventory.ts`. The first draft of this blueprint estimated 34 / 36 / 15, and those figures were wrong.

  Caption at the right end: "Drawing of property types, not specific listings."
- **Street interaction:**
  - Each building is a `<button>` with an accessible name, e.g. "Show 36 detached houses".
  - Hover or focus fills the building's faces with paper, sets its strokes in ink at 1.5px, and underlines its label.
  - Click: the Find filter is set to the category and the page scrolls to `#find`.

**At 1265×598 (150% scaled laptop):** the lettering drops to 13.5svh. The facts block stays beside it. The street is 24svh, and its base sits at the bottom of the viewport.

**Tablet (768×1024):**
- The lettering spans all 6 columns.
- The facts block sits below it as a full-width row with three cells.
- The street spans full width, with labels in two rows.

**Phone (390×844):**
- The lettering is set at 12.4vw.
- The facts block becomes a stack: count line, papers line, then a full-width red WhatsApp button (52px tall).
- The street becomes a horizontal strip you can swipe (overflow-x with scroll-snap per building, `aria-label="Property types, scroll sideways"`). A visible "Swipe the street →" hint fades after the first scroll.

**First frame:** fully server-rendered. The lettering wipe and the street draw are CSS animations, so nothing waits for JavaScript.

## 3. The Range
**Idea:** six real listings from ₦3m a year to ₦7bn, each given the same board.

**Desktop composition:**
- **Columns 1–4, sticky (top 120px):** a `head` "THE RANGE" and the lead *"Six listings from the inventory, cheapest first. Each gets the same board."* *(pending)*, plus a small vertical price ladder: ₦3m p.a. → ₦7bn, with a ticked rule whose current tick follows the board in view.
- **Columns 5–12: six boards stacked**, each separated by 56px and a ground rule.
- **Board anatomy** (paper panel, hairline frame, padding 32–48px):
  - Top row: an inverse ink label ("TO LET" / "FOR SALE"), and the reference `FH-3759846` (meta) at the right.
  - Lettering: the listing title in `board` style at clamp(2rem, 3.6vw, 3.4rem), up to 3 lines.
  - Locality line in `label` style, e.g. "MENDE · MARYLAND".
  - A ruled facts row in three cells: Price (`price`) · Title document (stated or "Not stated in listing") · Bedrooms (only where the title states them).
  - Action row:
    - the red "Enquire on WhatsApp" text-button (message prefilled with the title and reference);
    - "Source listing ↗" (ink link to NPC; opens in a new tab with an sr-only notice).
- **Selection** (ascending price):

  | Ref | Listing | Price | Title document |
  | :-- | :-- | :-- | :-- |
  | FH-3759846 | Mini Flat, Mende, Maryland | ₦3m p.a. | not stated |
  | FH-3591241 | Newly Built 3 Bedroom Apartment, Gbagada | ₦135m | Registered Conveyance |
  | FH-3723413 | 4 Bedroom Terraced Duplex, Opebi, Ikeja | ₦380m | C of O |
  | FH-3590236 | Newly Built 5 Bedroom Detached House, Omole Phase 1 | ₦700m | C of O |
  | FH-3759852 | 6 Bedroom Fully Detached Smart House, Banana Island | ₦4.5bn | Governor's Consent |
  | FH-3557289 | Newly Built 5 Bedroom Detached House with BQ and Swimming Pool, Banana Island | ₦7bn | C of O |
- **Motion:** each board's lettering wipes on once on entry; nothing else moves.
- **Tablet and phone:**
  - The heading is not sticky; it sits above the boards.
  - The ladder is hidden.
  - Boards are full width; facts cells stack 2+1; actions are full-width rows, with the red button 52px tall.

## 4. Find (the register)
**Idea:** the whole inventory, as a register you can read quickly, not a card grid.

**Controls**, on a paper bar that sticks under the nav while the register is in view (desktop only):
- **Mode:** segmented control (radio group) with All 99 · For sale 89 · To let 10.
- **Kind:** a select of All kinds, Detached houses, Terraces & semis, Flats, Land, Commercial.
- **Area:** a select with all 20 areas, each with its count.
- **Budget:** a select with bands that follow the mode:
  - sale: under ₦100m, ₦100m–₦300m, ₦300m–₦1bn, over ₦1bn;
  - rent: under ₦5m, ₦5m–₦15m, over ₦15m p.a.
- **Papers:** a checkbox, "Title document stated".
- **Sort:** price low–high (default), price high–low, newest posted.
- A live count ("23 listings"), plus "Clear filters" when any filter is active.

**Rows** (rules between them, no boxes):

| Cell | Width (desktop) | Content |
| :-- | :-- | :-- |
| Glyph | 56px | The street drawing of its kind, at small size |
| Title | | Body 600; the locality and area in `meta` below |
| Mode | | `label`: FOR SALE / TO LET |
| Price | | `price`, right-aligned, "per annum" in `meta` for rentals |
| Papers | | The stated document, or "Not stated" in `ink-2` |
| Action | | "Enquire", a red text-button to WhatsApp with the title and reference |

- **Paging:** 10 rows show, then "Show 10 more (34 left)".
- **Re-ordering:** when filters change, rows re-order with a GSAP Flip settle (220ms; instant under reduced motion). Focus stays on the control that changed.
- **Empty state** (a full-width paper panel):
  - "No listings in the snapshot match these filters."
  - "Clear filters"
  - the red "Ask on WhatsApp", prefilled with the criteria, e.g. *"I'm looking to buy land in Lekki under ₦300m."*
- **Data note under the register:** "Listings as recorded on Nigeria Property Centre on 30 Nov 2026. Availability and prices may have changed. Confirm with Freedom Homes."
- **Phone:**
  - The controls collapse into a "Filters (2)" disclosure button that opens an inline panel, not a modal.
  - The Mode segmented control stays visible.
  - Rows become two lines: glyph and title on the first; price, papers and Enquire on the second.

## 5. Areas
**Idea:** reach, read as a street directory. Each area is a working filter.

- **Desktop:**
  - **Columns 1–4:** the `head` "AREAS" and the lead *"The office is in Omole Phase 1. The listings reach 20 areas of Lagos."* *(pending)*
  - **Columns 6–12:** a directory of the 12 areas with two or more listings.
    - Each row: area name in `head` style at 2rem; count; sale price range in `meta` (e.g. "₦100m – ₦4.9bn"); and a "See 29 →" button that sets the Area filter and scrolls to Find.
    - Ikeja carries a sub-line: "Including Omole Phase 1 (10), where the office is."
  - Below the directory: "Also: Ojodu, Eko Atlantic City, Ilupeju, Ajah, Ojo, Ipaja, Ikorodu, Obafemi Owode (Ogun State)". Each name is a filter button.
- **Hover/focus:** the row's rule thickens to 2px ink and the arrow moves 4px.
- **Phone:** single column; area names at 1.6rem; count and range on one meta line.

## 6. Commercial and land
**Idea:** the board Lagos knows best, "LAND FOR SALE", at full scale, with the real assets beside it.

- **Desktop:**
  - **Columns 1–8:** the Eko Atlantic land board as a wide board (min 520px tall). Inverse label "FOR SALE". Lettering:
    > LAND
    > 3,356 SQM
    > EKO ATLANTIC CITY
    
    Then "Prime development land · Global C of O (stated in listing) · ₦7,500,000,000", and the actions.
  - **Columns 9–12:** the lead *"Warehouses in Ikeja and Ilupeju, two filling stations in Ketu, land in Lekki and Eko Atlantic, and an office to let in Omole."* *(pending)*, the street drawings of the warehouse and the filling station, and the counts: Commercial 6 · Land 8.
  - **Below:** a register of five entries with a Size column (only where the title states it):
    - FH-3757338: Industrial Warehouse and Land, Ikeja, ₦4.9bn, not stated
    - FH-3539242: 5300 SQM of Warehouse, Ilupeju, ₦3.8bn, C of O
    - FH-3560314: A Functional Filling Station, Alapere, Ketu, ₦1.5bn, C of O
    - FH-3739202: Residential Land, Ikate, Lekki, ₦1.5bn, Governor's Consent
    - FH-3760369: Open Terrace Office Space, Omole Phase 1, ₦15m p.a., not stated

    Then "See all commercial and land (14) →", which sets the Find filter.
- **Phone:** the land board goes full width, the lettering at 15vw; the register becomes two-line rows.

## 7. Papers (night field: ink ground, paper text)
**Idea:** in Lagos, owners paint their protection on the wall. This board writes down the papers instead, and says honestly what that is worth.

- **Desktop:**
  - **Columns 1–7:** the statement in `head` style, paper colour:
    > IN LAGOS, PEOPLE PAINT
    > "THIS HOUSE IS NOT FOR SALE"
    > ON THEIR WALLS.

    Then the lead: *"We'd rather letter what the papers say."* *(pending)*
  - **Columns 8–12:** five ruled rows. Each row has the document name (`price` style, paper), a plain one-line meaning, the count, and "Show these 31 →" (paper text link; it sets the papers filter and scrolls to Find):
    - **C of O (31):** a Certificate of Occupancy issued by the state under the Land Use Act. *(pending legal wording)*
    - **Global C of O (6):** one C of O covering a larger parcel, such as an estate, from which plots are sold. *(pending)*
    - **Governor's Consent (5):** the governor's consent to a transfer of an interest in titled land. *(pending)*
    - **Registered Conveyance (2):** a registered deed of conveyance, common for titles that predate the Land Use Act of 1978. *(pending)*
    - **Not stated (55):** the listing names no document. Ask which papers exist before you inspect.
  - **Full width below,** in an outlined paper-dim box:
    > Documents are as stated in each listing on 30 Nov 2026. This website does not verify them. Before you pay anything, have your own lawyer search the title at the Lagos State Lands Registry.
- **Contrast:** text is paper on ink (15.40:1); secondary text is paper-dim (9.24:1). The action here is paper-coloured, never red.
- **Phone:** a single column with the statement at 9vw.

## 8. Enquiry
**Idea:** the last line of every board is a phone number.

- **Composition** (wall ground, the only centred section):
  - `head`: "THE LAST LINE OF EVERY BOARD IS A PHONE NUMBER." *(pending)*
  - Below, very large (`board` style, clamp(3rem, 9vw, 8rem)) in ink: **0803 319 5765**.
  - Under it, two equal actions:
    - the red "WhatsApp Freedom Homes" (wa.me/2348033195765 with a general message);
    - the outline "Call 0802 896 5257" (tel:+2348028965257).
- **Below, a letter-style composer** (paper panel, max 760px):
  - "I want to (Buy / Rent / Sell or let my property) a [kind] in [area], budget [optional free text]. My name is [optional]."
  - Then "Write my WhatsApp message", which shows a preview of the exact text and opens WhatsApp.
  - Nothing is stored or sent anywhere else, and the form says so: "This opens WhatsApp with your message. Nothing is sent from this page."
- **Office:** "Adeyemo Akapo Street, Omole Estate Phase 1, Ikeja, Lagos" with "Open in Google Maps ↗". Opening hours are not listed, because they're unknown.

## 9. Footer: the title block
A grid of ruled cells, like the title block of a drawing:

| Cell | Content |
| :-- | :-- |
| Freedom Homes | The wordmark, plus "Listed as a developer on Nigeria Property Centre" |
| Office | The address |
| Phones | WhatsApp and Call links |
| This page | The anchor links |
| Data | "99 listings · 30 Nov 2026 snapshot · not live · title documents as stated in listings" |
| Concept | "Independent design concept by MoyoCode. Not the official Freedom Homes website." |

There are no social links, because none are verified. The footer reserves no space for a floating button, because there isn't one: the nav carries the action.

## WhatsApp messages (all prefilled)
- **General:** "Hello Freedom Homes, I found you through your website and I'd like to ask about a property."
- **Listing:** "Hello Freedom Homes, I'm interested in: {title}, {locality, area} ({mode}, {price}). Ref {FH-ref} / NPC {npcRef}. Is it still available?"
- **Empty search:** "Hello Freedom Homes, I'm looking to {buy/rent} {kind} in {area} {budget}. Do you have anything suitable?"
- **Composer:** built from the visitor's own choices.

The "found you through your website" line is pending: it is true only once the site is live.

---

## Deviations made during the build (and why)
| Blueprint | Built | Reason |
| :-- | :-- | :-- |
| "Detached houses" category | **Houses** | The group also holds 2 bungalows and 1 house whose listing doesn't say "detached". |
| Street draws on line by line (stroke dash per path) | **One left-to-right reveal of the whole drawing** | About 150 animated paths cost 1.4s of style/layout and 1.3s of paint under Lighthouse mobile throttling. One clip animation reads the same: the street painted along its length. |
| Lead paragraph beside or under the lettering | **Below the street** | At 1265×598 the street must stay in the first view. |
| Find filter bar sticky on desktop | **Not sticky** | It covered register rows that had keyboard focus (WCAG 2.4.11). |
| Papers filter as a checkbox | **A select**: any / any stated / each document | One control serves "stated" and each specific document; the Papers section links straight to each. |
| Default sort: price low to high | **Newest posted** | Price-first put a "₦100,000 per square (as listed)" warehouse at the top of the default view. |
| Range boards with a three-cell facts table | **Price lettered on the board, plus one facts line** | The table made six identical boxed cards. Lettered prices lengthen down the page (₦3,000,000 → ₦7,000,000,000), so the range is visible without inventing a scale. |
| Register glyph by category only | **By NPC type where a drawing exists** | Filling stations and the office were showing a warehouse drawing, which misrepresented them. |
| Composer option "Sell or let my property" | **"Sell or let"** | It wrapped the segmented control on phones; the message preview spells out the full sentence. |
