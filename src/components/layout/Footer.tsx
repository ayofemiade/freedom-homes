import { addressLine, business } from "@/data/business";
import { SNAPSHOT_DATE, totals } from "@/data/inventory";
import { GENERAL_MESSAGE, telLink, waLink } from "@/lib/whatsapp";
import { NewTab } from "@/components/ui/Icons";

const LINKS = [
  ["#range", "The range"],
  ["#find", "Find a property"],
  ["#areas", "Areas"],
  ["#commercial", "Commercial & land"],
  ["#papers", "Papers"],
  ["#enquire", "Enquire"],
];

/** Set as the title block of a drawing: ruled cells, facts only. */
export default function Footer() {
  return (
    <footer className="border-ink bg-paper border-t">
      <div className="wrap border-rule grid grid-cols-1 border-x sm:grid-cols-2 lg:grid-cols-12">
        <Cell className="lg:col-span-4">
          <p className="t-board text-[clamp(2.4rem,4vw,3.4rem)] leading-[0.9]">
            Freedom Homes
          </p>
          <p className="t-meta text-ink-2 mt-3">
            Listed as a developer on Nigeria Property Centre
          </p>
        </Cell>
        <Cell title="Office" className="lg:col-span-3">
          <address className="not-italic">{addressLine}</address>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener"
            className="link-quiet mt-1 inline-block py-2"
          >
            Map
            <NewTab />
          </a>
        </Cell>
        <Cell title="Phones" className="lg:col-span-2">
          <a
            href={waLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener"
            className="link-quiet block py-1.5"
          >
            WhatsApp{" "}
            <span className="tabular-nums">{business.whatsapp.display}</span>
            <NewTab />
          </a>
          <a
            href={telLink(business.phone.e164)}
            className="link-quiet block py-1.5"
          >
            Call <span className="tabular-nums">{business.phone.display}</span>
          </a>
        </Cell>
        <Cell title="This page" className="lg:col-span-3">
          <ul className="grid grid-cols-2 gap-x-4">
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="link-quiet inline-block py-1.5">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </Cell>
        <Cell title="Data" className="sm:col-span-2 lg:col-span-7">
          <p className="text-ink-2 max-w-[70ch]">
            {totals.all} listings from a Nigeria Property Centre research
            snapshot taken on {SNAPSHOT_DATE}. Not live, not synchronised.
            Prices and availability may have changed. Title documents are as
            stated in each listing and have not been verified.
          </p>
        </Cell>
        <Cell title="Concept" className="sm:col-span-2 lg:col-span-5">
          <p className="text-ink-2">
            Independent design concept by MoyoCode. Not the official Freedom
            Homes website. Drawings show property types, not specific listings.
          </p>
        </Cell>
      </div>
    </footer>
  );
}

function Cell({
  title,
  children,
  className = "",
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`border-rule border-b px-5 py-6 text-[0.9375rem] sm:odd:border-r lg:border-r lg:last:border-r-0 ${className}`}
    >
      {title ? <p className="t-label text-ink-2 mb-3">{title}</p> : null}
      {children}
    </div>
  );
}
