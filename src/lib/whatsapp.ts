import { business } from "@/data/business";
import type { Listing } from "@/data/inventory";
import { nairaFull, periodLabel, placeLine } from "./format";

export function waLink(text: string): string {
  return `https://wa.me/${business.whatsapp.wa}?text=${encodeURIComponent(text)}`;
}

// pending: "through your website" is only true once Freedom Homes publishes the site.
export const GENERAL_MESSAGE =
  "Hello Freedom Homes, I found you through your website and I'd like to ask about a property.";

export function listingMessage(l: Listing): string {
  const price = [nairaFull(l.priceNaira), periodLabel(l.pricePeriod)]
    .filter(Boolean)
    .join(" ");
  const mode = l.mode === "sale" ? "for sale" : "to let";
  return (
    `Hello Freedom Homes, I'm interested in: ${l.title}, ${placeLine(l.locality, l.area)} ` +
    `(${mode}, ${price}). Ref ${l.ref} / NPC ${l.npcRef}. Is it still available?`
  );
}

export const telLink = (e164: string) => `tel:${e164}`;
