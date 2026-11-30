import { CATEGORY_LABEL, type Listing } from "@/data/inventory";
import { nairaFull, periodLabel } from "@/lib/format";
import { EnquireLink, SourceLink } from "@/components/ui/Action";

/** Inverse ink label, as painted on a board: FOR SALE / TO LET. */
export function ModeTag({
  mode,
  className = "",
}: {
  mode: Listing["mode"];
  className?: string;
}) {
  return (
    <span
      className={`t-label bg-ink text-paper inline-block px-2.5 py-1.5 ${className}`}
    >
      {mode === "sale" ? "For sale" : "To let"}
    </span>
  );
}

export function PlaceLabel({ listing }: { listing: Listing }) {
  const parts = [listing.locality, listing.area].filter(Boolean);
  return <p className="t-label text-ink-2">{parts.join(" · ")}</p>;
}

/**
 * One listing, lettered as a board. Photographs take the image field when Freedom Homes
 * supplies them (listing.photos); until then the board is lettering only, as Lagos boards are.
 */
export default function Board({
  listing,
  id,
}: {
  listing: Listing;
  id?: string;
}) {
  const period = periodLabel(listing.pricePeriod);
  const kind = [
    listing.bedrooms ? `${listing.bedrooms} bedrooms` : null,
    CATEGORY_LABEL[listing.category],
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      id={id}
      data-reveal
      aria-labelledby={`${id}-title`}
      className="board border-ink/80 bg-paper scroll-mt-28 border"
    >
      <div className="flex items-center justify-between gap-4 px-[clamp(20px,3vw,44px)] pt-[clamp(20px,2.6vw,36px)]">
        <ModeTag mode={listing.mode} />
        <span className="t-meta text-ink-2">Ref {listing.ref}</span>
      </div>

      <div className="px-[clamp(20px,3vw,44px)] pt-[clamp(18px,2.4vw,32px)] pb-[clamp(22px,2.8vw,40px)]">
        <h3 id={`${id}-title`} className="board-title t-board text-balance">
          <span className="letter-line">{listing.title}</span>
        </h3>
        <p className="board-price t-board mt-[0.35em]">
          <span
            className="letter-line"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            <span className="sr-only">
              {listing.mode === "sale" ? "Asking price " : "Rent "}
            </span>
            {nairaFull(listing.priceNaira)}
            {period ? (
              <span className="t-label text-ink-2 ml-3 align-middle">
                {period}
              </span>
            ) : null}
          </span>
        </p>
        <div className="mt-5">
          <PlaceLabel listing={listing} />
        </div>
      </div>

      <dl className="border-rule flex flex-wrap gap-x-8 gap-y-1.5 border-t px-[clamp(20px,3vw,44px)] py-4 text-[0.9375rem]">
        <div>
          <dt className="text-ink-2 inline">Title document </dt>
          <dd className="inline font-semibold [font-stretch:90%]">
            {listing.titleDocument ? (
              <>
                {listing.titleDocument}{" "}
                <span className="text-ink-2 font-normal">
                  (stated in listing)
                </span>
              </>
            ) : (
              <>
                Not stated{" "}
                <span className="text-ink-2 font-normal">
                  (ask before inspecting)
                </span>
              </>
            )}
          </dd>
        </div>
        <div>
          <dt className="text-ink-2 inline">Kind </dt>
          <dd className="inline font-semibold [font-stretch:90%]">{kind}</dd>
        </div>
      </dl>

      <div className="border-ink/80 flex items-center justify-between gap-x-4 border-t px-[clamp(20px,3vw,44px)] py-1.5">
        <EnquireLink listing={listing} />
        <SourceLink listing={listing} className="text-ink-2" />
      </div>
    </article>
  );
}
