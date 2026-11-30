# Business research and source validation

Snapshot date: **30 November 2026**. Every figure here is from that snapshot. None of it is live.

## Sources
| Source | Status |
| :-- | :-- |
| `FreedomHomes_listings.xlsx` (99 rows: title, sale/rent, type, area, price, title document, premium, 30-day views, posted, link) | **Inspected in full.** Converted to `research/listings-snapshot-2026-11-30.json`. |
| `FreedomHomes_brief.md` (MoyoCode's own notes) | Read. |
| Nigeria Property Centre (NPC) profile and listings | Two pages opened in an automated browser before the terms were read (one listing page, then the terms). Automation stopped after that; see the restrictions below. |
| Web search for an official site or social accounts | **None found.** Search results return only NPC pages. This is *not* proof that none exist; ask Freedom Homes. |

## NPC terms of use: what they mean for this project
- **No automated viewing:** "You agree not to use any automated software to view the Services without consent." The market-data pages are the only exception.
- **Listing photos and descriptions are not licensed.** The CC BY 4.0 licence covers market data and glossary text only, and "does not cover property listings, photos, descriptions or other content supplied by advertisers".
- **So:** listing photos belong to Freedom Homes or their photographers. They can't be taken from NPC for this demo. **They need Freedom Homes' permission, ideally with the originals supplied directly.**
- Until then, every image position on the site is a **labelled placeholder** ("Listing photograph · FH-xxxx · awaiting permission"). No stock photography and no AI-generated houses are used.
- The brief already said the same: "Don't scrape their portal photos without asking."

## Confirmed business facts (usable)
- **Name:** Freedom Homes. Listed as a *developer* on NPC; on NPC for 9 years (per the brief).
- **Office:** Adeyemo Akapo Street, Omole Estate Phase 1, Ikeja, Lagos.
- **Phones:** WhatsApp 0803 319 5765 (+2348033195765), the number that replied; alternative 0802 896 5257.
- **Unknown, never to be invented:** contact name, founding year, staff, completed deals, logo, brand colours, domain, social accounts.

## The inventory (computed from the workbook)
| | |
| :-- | :-- |
| Listings | 99: **89 for sale, 10 for rent**; 20 marked Premium on NPC |
| Sale prices | ₦18,000,000 – ₦7,500,000,000; **median ₦350,000,000** |
| Rent prices | ₦3,000,000 – ₦30,000,000 per annum (plus one warehouse at ₦100,000 "per square") |
| Coverage | **20 areas**: 98 in Lagos, 1 in Ogun State |
| Main areas | Ikeja 29 (of which Omole Phase 1: 10), Lekki 23, Ketu 8, Gbagada 6, Ikoyi 5, Magodo 5, Surulere 3, Victoria Island 3, Yaba 3, Maryland 2, Ogudu 2, Isheri North 2 |
| Types | Detached duplexes 31, flats 16, blocks of flats 14, terraced duplexes 11, land 8 (residential 5, mixed-use 2, other 1), mini flats 4, semi-detached 4, warehouses 3, filling stations 2, detached bungalows 2, office 1, houses (unspecified) 3 |
| Title document stated | **44 of 99**: C of O 31, Global C of O 6, Governor's Consent 5, Registered Conveyance 2. **Not stated: 55** |

The brief's hand count of documents (C of O ×18 + ×11, Global ×5, Consent ×3) differs slightly. The figures above are normalised from the workbook and are the ones used.

**30-day views (17 listings recorded).** Examples:

| Listing | Price | Views |
| :-- | :-- | --: |
| Mini flat, Maryland | ₦3m per annum | 52 |
| 3-bed bungalow, Ipaja | ₦100m | 39 |
| 2-bed flat, Omole Phase 1 | ₦5m per annum | 30 |
| Filling station, Ketu | ₦1.5bn | 12 |
| Omole 5-bed duplexes | ₦700m each | 6 and 5 |

The commercial hypothesis is that the portal's audience doesn't fully match the audience for the top-end assets. **This is our reasoning, not a verified fact.** It belongs in the sales conversation, never on the website.

## Data anomalies (shown as stated, kept out of the featured selection)
- **#99 "2779 Plots of Land", Owode, Ogun, ₦18m:** most likely a per-plot price. This is the lowest price in the inventory, so the "from ₦18m" figure rests on it. Prefer "from ₦20m" or show the range for Lagos only, and ask Freedom Homes.
- **#97 "918,291 SQM of Land", Isheri North, ₦70m:** the size is implausible for the price, probably a typo in the listing.
- **#10 warehouse in Ketu for rent, "₦100,000 per square":** the unit is unclear (per square metre?).
- **#51 "2 Bedroom Flat", Victoria Island:** typed as "Houses" on NPC.
- **#46 and #81, #90:** posted in October 2025. They may be stale.
- **Bedrooms and sizes appear only inside titles** (79 titles name bedrooms, 8 name an area in sqm). They are parsed from the title and labelled as such in the data (`bedroomsFromTitle`, `sizeSqmFromTitle`).
- **Bathrooms, full descriptions and exact sizes** were not captured in the workbook. They are left blank rather than guessed.

## Asset inventory
| Asset | Status |
| :-- | :-- |
| Listing photographs | **Not available.** Needs permission from Freedom Homes (see above). |
| Logo / brand colours | **None known.** The demo uses a typographic wordmark, clearly a concept. |
| Office photograph | None. |
| Map data | None needed unless Concept 2 is chosen. Then it would be a schematic, labelled "not to scale". |
