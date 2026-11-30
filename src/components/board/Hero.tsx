import { business } from "@/data/business";
import { hero } from "@/data/copy";
import { totals } from "@/data/inventory";
import { GENERAL_MESSAGE, telLink, waLink } from "@/lib/whatsapp";
import { NewTab } from "@/components/ui/Icons";
import Street from "./Street";

/** Hand-set lines never wrap: one set for wide boards, one for narrow ones. */
function Lettering({
  lines,
  className,
}: {
  lines: string[];
  className: string;
}) {
  return (
    <span aria-hidden="true" className={className}>
      {lines.map((line, i) => (
        <span
          key={line}
          className="letter-line whitespace-nowrap"
          style={{ "--i": i } as React.CSSProperties}
        >
          {line}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="hero flex flex-col"
    >
      <div className="wrap grid grid-cols-4 gap-x-[var(--gutter)] pt-[clamp(24px,5svh,64px)] md:grid-cols-6 lg:grid-cols-12">
        <h1
          id="hero-title"
          className="hero-board t-board col-span-4 md:col-span-6 lg:col-span-8"
        >
          <span className="sr-only">Freedom Homes: {hero.lines.join(" ")}</span>
          <Lettering lines={hero.lines} className="hidden sm:block" />
          <Lettering lines={hero.linesNarrow} className="block sm:hidden" />
        </h1>

        <div className="order-3 col-span-4 mt-8 md:col-span-6 lg:order-none lg:col-span-4 lg:mt-[0.2rem]">
          {/* The board's facts: what a Lagos board always states. */}
          <aside
            aria-label="At a glance"
            className="border-ink/80 bg-paper border"
          >
            <dl className="grid grid-cols-2">
              <div className="border-rule flex items-baseline justify-between gap-2 border-r border-b px-4 py-3 xl:px-5">
                <dt className="t-label whitespace-nowrap">For sale</dt>
                <dd className="t-price text-[1.6rem] leading-none">
                  {totals.sale}
                </dd>
              </div>
              <div className="border-rule flex items-baseline justify-between gap-2 border-b px-4 py-3 xl:px-5">
                <dt className="t-label whitespace-nowrap">To let</dt>
                <dd className="t-price text-[1.6rem] leading-none">
                  {totals.rent}
                </dd>
              </div>
              <div className="col-span-2 flex items-baseline justify-between gap-4 px-5 py-3">
                <dt className="text-[0.9375rem] leading-snug">
                  Listings that state a title document
                </dt>
                <dd className="t-price text-[1.6rem] leading-none">
                  {totals.withDocument}
                </dd>
              </div>
            </dl>
            <div className="border-ink/80 border-t p-4 lg:p-5">
              <a
                href={waLink(GENERAL_MESSAGE)}
                target="_blank"
                rel="noopener"
                className="act-red w-full justify-between text-[1.05rem]"
              >
                <span>WhatsApp</span>
                <span className="t-price text-[1.2rem]">
                  {business.whatsapp.display}
                </span>
                <NewTab />
              </a>
              <p className="text-ink-2 mt-3 text-[0.9375rem]">
                or call{" "}
                <a
                  href={telLink(business.phone.e164)}
                  className="link-quiet text-ink tabular-nums"
                >
                  {business.phone.display}
                </a>
              </p>
            </div>
          </aside>
        </div>

        <div className="order-2 col-span-4 mt-[clamp(28px,5svh,56px)] md:col-span-6 lg:order-none lg:col-span-12">
          <Street caption={hero.streetCaption} hint={hero.streetHint} />
        </div>

        <p className="text-ink-2 order-4 col-span-4 mt-8 mb-[clamp(48px,9svh,112px)] max-w-[46ch] text-[1.125rem] leading-[1.5] md:col-span-5 lg:order-none lg:col-span-6 lg:mt-10">
          {hero.lead}
        </p>
      </div>
    </section>
  );
}
