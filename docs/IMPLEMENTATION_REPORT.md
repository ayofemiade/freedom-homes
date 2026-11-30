# Implementation report: The Board

Freedom Homes homepage concept by MoyoCode, built 30 Nov 2026. It is a single route (`/`), statically rendered.

## The idea
The website is built like a Lagos property signboard: lettering that says what is for sale, the papers, and a phone number. A line drawing of one Lagos street (warehouse, filling station, block of flats with its water tank, duplex with BQ, terrace, fenced plot with a "LAND FOR SALE" board) is the search. One family (Archivo, condensed like a sign-writer's alphabet), one sign-writer's red reserved for contacting Freedom Homes, and no photographs until Freedom Homes permits them.

## Sections, as built
| # | Section | What it does |
| :-- | :-- | :-- |
| 1 | Concept strip | States that this is an independent concept, not the official site, using snapshot data |
| 2 | Nav | Sticky; solid once scrolled; underlines the section in view; phone/tablet menu with focus trap and Esc |
| 3 | Board (hero) | Hand-set lettering (separate line sets for wide and narrow screens), facts block (89 / 10 / 44), WhatsApp and call. The street navigator sets the register filter. |
| 4 | The Range | Six real listings, ₦3m a year → ₦7bn, each lettered as a board with its price; sticky price ladder (desktop) |
| 5 | Find | Register of all 99 listings: mode, kind, area, budget, title document, sort; live count; show more; empty state turns into a prefilled WhatsApp request; GSAP Flip re-order |
| 6 | Areas | Street directory of 12 areas (counts, sale range, top localities) plus 8 single-listing areas. Every name is a filter. |
| 7 | Commercial and land | Eko Atlantic land board at full scale, the commercial counts, and a register of 5 commercial and land listings |
| 8 | Papers | Night field: "In Lagos, people paint 'This house is not for sale' on their walls", the four documents with counts and filters, and the lawyer-review notice |
| 9 | Enquiry | The phone number, lettered; WhatsApp and call; a letter-style composer that writes the WhatsApp message; office address and map link |
| 10 | Footer | Title-block cells: name, office, phones, links, data note, concept credit |

## Defects found in the browser and fixed
- **Hero lettering:** wrapped into orphan lines, so lines are now hand-set and never wrap, with a separate phone line set. The street was below the fold at 1440×900, 1265×598 and on phones; the lead paragraph moved below the street and the type is sized by the longest line.
- **Range boards:** read as six identical boxed cards. The price is now lettered on each board, and the three-cell table became one facts line.
- **Register glyphs:** filling stations and the office showed a warehouse drawing, so glyphs now follow the NPC type.
- **Default sort:** put a "₦100,000 per square (as listed)" warehouse first; now newest posted.
- **Phone layout:**
  - range facts wrapped into columns;
  - register rows were four lines (now three);
  - the papers statement broke mid-quote (now hand-set narrow lines);
  - the composer control wrapped;
  - "Omole Phase 1" appeared twice on the Ikeja row.
- **Red discipline:** the skip link was red, so it is now ink. Red is used only on contact actions (checked in a script).
- **Sticky filter bar:** covered focused register rows (WCAG 2.4.11), so it is no longer sticky.
- **Accessible names (WCAG 2.5.3):** names didn't contain the visible text. Visible label plus sr-only context now.
- **Touch targets:** register title links were 19px tall; now ≥ 24px.
- **Street animation:** about 150 stroke animations were replaced with one clip reveal, whose horizontal insets reach past the box so the ground line still bleeds to the screen edges.
- **Nav underline:** "Papers" stayed underlined after scrolling back to the hero. It now clears.
- **1024×700:** "FOR SALE" wrapped. Fixed.
- **Landscape phones:** the lettering filled the screen. It is now sized by height.

## Measured results (local production build, Edge, 30 Nov 2026)
| Check | Result |
| :-- | :-- |
| `typecheck`, `lint`, `build` | Pass |
| Interaction script (`qa-shots/interaction-results.txt`) | **32/32 pass**, 0 console errors |
| Horizontal overflow | None at 1265×598@1.5, 1440×900, 1536×730, 1920×1080, 3440×1440, 1024×700, 768×1024, 844×390, 390×844@3, 375×667 |
| No-JS first frame | Complete (hero, street, facts, CTA) |
| Reduced motion | All content visible; no wipes or reveals |
| Lighthouse desktop | Performance 86–100 across runs (the machine adds variance); Accessibility 100; Best Practices 100; LCP 0.4–0.5s; CLS 0 |
| Lighthouse mobile (simulated) | Performance 72–82; Accessibility 97–100; LCP 1.1–1.9s; CLS 0; **TBT 730–1,860ms** (high) |
| SEO 60 | Intentional: `noindex, nofollow` while the site is an unapproved concept |
| Text contrast | Every text node ≥ 4.5:1 against its rendered background (script). The exception is the outlined quote, drawn as paper strokes on ink (15.4:1) with sr-only text. |
| First-load transfer | HTML 27KB, CSS 10KB, JS 151KB, fonts 172KB |
| Page length | Desktop 12.6 screens; phone 16.2 screens |

## Deviations and open items
- **JavaScript:** 151KB, over the 90KB target. Mobile TBT is high under 4× CPU throttling, mainly the initial style/layout of a long page (about 1,560 elements) plus hydrating the register. `content-visibility: auto` was tried, gave no measurable gain across runs and confused automated accessibility auditing, so it was removed.
  - **Next step:** render the register's first rows on the server and hydrate only the controls.
- **Fonts:** 172KB, Archivo variable with the width axis, latin + latin-ext. latin-ext is needed for ₦.
  - **Next step:** subset to the characters used at the self-hosting stage. Check first whether the font declares a Reserved Font Name, which limits how modified copies may be named.
- **Not tested:** a real phone, Safari/iOS, and screen readers (NVDA/VoiceOver). Emulation doesn't show real GPU, memory or address-bar behaviour.
- **No OG image yet.** The metadata has text-only Open Graph.
- **Photographs:** none (see ASSETS_AND_SOURCES.md).

Other deviations from the blueprint are listed at the end of DESIGN_BLUEPRINT.md.
