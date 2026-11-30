import type { Listing } from "@/data/inventory";
import { listingMessage, waLink } from "@/lib/whatsapp";
import { Arrow, ArrowOut, NewTab } from "./Icons";

/** The listing's one action: WhatsApp, prefilled with title and reference. */
export function EnquireLink({
  listing,
  label = "Enquire on WhatsApp",
  className = "act-text",
}: {
  listing: Listing;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={waLink(listingMessage(listing))}
      target="_blank"
      rel="noopener"
      className={className}
    >
      {label}
      <span className="sr-only">: {listing.title}</span>
      <Arrow />
      <NewTab />
    </a>
  );
}

/** Transparency: the listing as published on Nigeria Property Centre. */
export function SourceLink({
  listing,
  className = "",
}: {
  listing: Listing;
  className?: string;
}) {
  return (
    <a
      href={listing.sourceUrl}
      target="_blank"
      rel="noopener"
      className={`link-quiet inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem] ${className}`}
    >
      <span>
        Source<span className="hidden sm:inline"> listing</span>
      </span>
      <span className="sr-only">
        {" "}
        listing on Nigeria Property Centre for {listing.title}
      </span>
      <ArrowOut />
      <NewTab />
    </a>
  );
}
