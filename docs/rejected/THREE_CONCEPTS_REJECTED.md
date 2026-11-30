# Three concepts: REJECTED by MoyoCode on 30 Nov 2026 (replaced by CREATIVE_DIRECTION.md, "The Board")

Comps are in `docs/comps/` (open the HTML files in a browser) and screenshots in `qa-shots/01-comps/`. All three use the real 99-listing data. **Every image is a labelled placeholder** until Freedom Homes gives permission for its photos.

## What the material allows
- 99 real listings with title, type, area, price, and (for 44) a stated title document. No descriptions, bathrooms or verified sizes.
- **No usable photographs yet.** NPC's terms exclude listing photos from reuse, so they need the owner's permission.
- No logo, brand colour, founding date, team, testimonials or press. Nothing about the firm beyond its name, office, phones and NPC record.
- A real range: from a ₦3m-a-year mini flat to ₦7.5bn of Eko Atlantic land, across 20 areas.

---

## Concept 1 · Title (recommended)
*What the papers say, before you ask.*

| | |
| :-- | :-- |
| **Central concept** | The page follows the questions a careful buyer asks, in order: *What is it? Where? What are the papers? Who is selling? How do I proceed?* The title document is the signature line on every property: "Title document stated in listing: C of O", or, where none is stated, "Not stated in listing. Ask us." The concept is the honesty itself. |
| **Visual identity** | A well-made property dossier. Limestone ground, paper inset panels, charcoal ink, 1px rules instead of boxes. A **laterite** accent (the red earth of Lagos land) reserved for **one action: the WhatsApp enquiry**. |
| **Typography** | **Newsreader** (OFL, optical sizes) in light weights for display, large and tight; **Public Sans** (OFL, originally designed for government documents) for text and figures, with tabular numerals for prices. |
| **Colour (measured)** | Ink #1F1D1A on limestone #ECE6DB 13.54:1 · secondary ink #5C564C on limestone 5.85:1 · paper #F6F2EA on laterite #9C4426 5.75:1 (the CTA) · laterite on limestone 5.17:1. The rule colour (1.74:1) is decorative only; field borders use the secondary ink (≥3:1). |
| **Photography** | A tall 4:5 plate per featured property with a "deed" block beneath it (title, area, mode, price, document). When photos are approved, one hero photograph runs large; until then, honest placeholders. |
| **Hero** | The headline "A property is only as good as its title." *(pending approval)*, a one-line standfirst, the Banana Island plate with its deed line, and a **sentence search**: "I want to [buy] [any property] in [anywhere in Lagos]" with a live count of matches. |
| **Layout** | Each section changes with its meaning: <br>• **Discovery:** a sentence-form search. <br>• **Featured:** a curated set of 6, staggered across a price range, not a grid. <br>• **Locations:** a typographic index of areas with counts. <br>• **Commercial and land:** a wide, horizontal register. <br>• **Papers:** an index of documents that filters the listings. <br>• **Enquiry:** set like a letter. |
| **Motion** | One verb: **settle**. Type and plates settle into place once on load; the deed line draws on; filter results re-order with a short FLIP transition. Nothing moves while the visitor reads. |
| **Why it suits them** | It answers the diaspora and high-value buyer's first question openly; it treats a ₦100m flat and a ₦7bn house with the same seriousness; and it doesn't depend on photos to feel finished. |
| **Memorable as** | "The estate agency site that shows you the papers first." |
| **Risks** | 1. *It could read as dry or bureaucratic.* Mitigation: large editorial type, generous space, and real photography once permitted. <br>2. *Showing documents could be read as verification.* Mitigation: the fixed wording "stated in listing" plus a lawyer-review note. <br>3. *55 listings state no document.* Mitigation: "Ask us" turns the gap into an enquiry rather than hiding it. <br>4. *At 1265×598 the search falls below the fold* (seen in the comp). Fix in the build: tighten the hero's vertical rhythm. |

## Concept 2 · Mainland to Atlantic
*From Omole to the Atlantic.*

| | |
| :-- | :-- |
| **Central concept** | Geography as structure. The page journeys from the Omole office south across the lagoon to Ikoyi, Lekki and Eko Atlantic; each area is a chapter, and discovery happens through a schematic map. |
| **Visual identity** | Sand ground, lagoon green #2F5D5A, ochre marks. |
| **Typography** | Gloock (display) + Figtree (text). |
| **Colour (measured)** | Ink on sand 11.84:1, lagoon on sand 5.55:1, sand on lagoon 6.41:1. **Ochre on sand is 3.39:1**, so it can be used for marks only, never text. |
| **Hero** | The headline beside a schematic map with counts per area; clicking a pin lists its properties. |
| **Motion** | The map pans along the journey as you scroll. |
| **Why it suits them** | It shows reach across Lagos at a glance. |
| **Risks** | 1. A hand-drawn Lagos map will be wrong somewhere, and locals will notice. <br>2. Labels collide even in the comp (Gbagada/Ilupeju, Surulere/Yaba), and Eko Atlantic and Ajah are clipped. <br>3. Maps are poor on phones and poor for keyboard and screen-reader users. <br>4. The pins read as a dashboard bubble chart. <br>5. It sells *places*, not the firm or the papers. |

## Concept 3 · The Range
*Every listing, on one scale.*

| | |
| :-- | :-- |
| **Central concept** | All 99 listings plotted on one logarithmic price scale, from "₦18m" to "₦7.5bn"; the visitor finds their own position and picks a tick to see the property. Built as a **working prototype** (hover, tap, tab, sale/rent toggle). |
| **Visual identity** | Bone ground, near-black ink, a clay accent; Bodoni Moda numerals as the hero. |
| **Colour (measured)** | Ink on bone 15.33:1, secondary ink on bone 4.92:1, clay on bone 6.47:1. |
| **Why it suits them** | It states the breadth of the business in one image, and it welcomes every budget. |
| **Memorable as** | "The site that put ₦18m and ₦7.5bn on one line." |
| **Risks** | 1. **The ₦18m endpoint is the doubtful "2779 Plots of Land" record**, so the hero would rest on the weakest data point. <br>2. Price-first framing feels transactional and puts asking prices at the centre (they may change). <br>3. A log scale needs explaining. <br>4. Long titles in Bodoni wrap heavily (seen in the comp). <br>5. It loses the documentation differentiator. <br>6. **Bodoni Moda has no ₦ glyph** (tested in Edge: it falls back), so the hero's naira signs come from another font. |

**Naira glyph test (Edge, Google Fonts):** Newsreader ✓, Public Sans ✓, Gloock ✓; Bodoni Moda, Figtree and Hanken Grotesk ✗ (they fall back to another font).

---

## Scores (1–5)
| | Originality | Brand relevance | Visual quality | Usability / conversion | Feasibility | Honesty with assets (gate) | Mobile | Total |
| :-- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| 1 · Title | 4 | **5** | 4 | **5** | 5 | **Pass** | 5 | **28** |
| 2 · Mainland to Atlantic | 3 | 4 | 3 | 3 | 3 | Pass, with a "schematic" label | 2 | 18 |
| 3 · The Range | **5** | 3 | **5** | 3 | 4 | At risk (the ₦18m record) | 3 | 23 |

**Recommendation: Concept 1, Title.** Its structure *is* the differentiator the brief names (documentation), it answers the high-value and diaspora buyer's first question, it treats every price point with equal seriousness, and it is the only concept that stays complete without photographs. It was not picked for being easy: Concept 3 is the more spectacular first view. But Concept 3's spectacle rests on prices, and in places on a doubtful record.

## Directions considered and rejected
- **Black and gold luxury:** forbidden by the brief, and the category's cliché.
- **Full-bleed hero photo slider:** there are no permitted photos, and sliders hide content.
- **"Verified homes" (the hero line in the original brief):** this claims a verification nobody has done. Replaced by "stated in listing".
- **Survey-plan costume (beacons and coordinates on every element):** labels worn as a concept, with a risk of fake-looking metadata.
- **3D or WebGL Lagos skyline:** technology in search of a reason, and heavy on mobile networks (see Hubtown).

## Decisions needed (see the summary message)
