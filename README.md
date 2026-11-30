# Freedom Homes · "The Board"

An independent homepage concept by MoyoCode for Freedom Homes, a Lagos property business. **It is not the official Freedom Homes website.** Listing data is a research snapshot from 30 November 2026 and is not live.

## Run it locally
1. Install Node 20 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

For production, run `npm run build && npm start`. After any build, restart `npm run dev`.

Checks: `npm run typecheck`, `npm run lint`, `npm run build`.

## Where things are
| What | Where |
| :-- | :-- |
| Creative direction, blueprint, plan | `CREATIVE_DIRECTION.md`, `DESIGN_BLUEPRINT.md`, `IMPLEMENTATION_PLAN.md` |
| Research, references, assets, report | `docs/` |
| Property data (99 listings, stable `FH-` refs) | `src/data/listings.json` + `src/data/inventory.ts` |
| Copy (`// pending` = awaiting approval) | `src/data/copy.ts` |
| Contact facts | `src/data/business.ts` |

## Working interactions
- Street drawing: five building buttons filter the register and scroll to it.
- Register:
  - filters: buy/rent, kind, area, budget (follows mode), title document;
  - sort, live count, show more, clear;
  - empty state → prefilled WhatsApp with the criteria.
- "See" buttons in Areas (20 areas), Commercial & land, and Papers (each document) set the register.
- WhatsApp enquiry on every listing, prefilled with title, place, price, FH ref and NPC ref.
- Source-listing links to Nigeria Property Centre (new tab).
- WhatsApp and call links everywhere (wa.me/2348033195765, tel:+2348028965257).
- Message composer (buy / rent / sell or let) that writes and opens a WhatsApp message.
- Nav:
  - active section;
  - phone/tablet menu with focus trap, Esc, and scroll lock;
  - skip link.
- Google Maps link to the office.

## Needs confirmation from Freedom Homes
1. **Permission to use their listing photographs**, ideally the original files. NPC's terms exclude listing photos from reuse.
2. Approval of all copy marked `// pending`, especially the hero lettering and the papers statement.
3. A Nigerian property lawyer's review of the four title-document descriptions.
4. Whether the listings are still current, and the odd records:
   - "2779 Plots of Land", Owode, ₦18m;
   - "918,291 SQM of Land", Isheri North, ₦70m;
   - the Ketu warehouse at "₦100,000 per square".
5. A logo, brand colours and a domain, if they have them.
6. Social media accounts. None were found, which is not proof that none exist.
7. A contact person's name, office hours, and whether they want enquiries by email too.
8. How they work with buyers abroad (inspections, video tours, payments), to add a section that is true.
