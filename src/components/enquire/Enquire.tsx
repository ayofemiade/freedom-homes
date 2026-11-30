import { addressLine, business } from "@/data/business";
import { enquire } from "@/data/copy";
import { GENERAL_MESSAGE, telLink, waLink } from "@/lib/whatsapp";
import { ArrowOut, NewTab } from "@/components/ui/Icons";
import Composer from "./Composer";

export default function Enquire() {
  return (
    <section
      id="enquire"
      aria-labelledby="enquire-title"
      className="py-[clamp(72px,11vw,160px)] text-center"
    >
      <div className="wrap">
        <h2 id="enquire-title" className="t-head mx-auto max-w-[18ch]">
          {enquire.title}
        </h2>

        <p className="enquire-number t-board mt-[clamp(28px,4vw,48px)]">
          <a
            href={waLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener"
            className="hover:underline hover:decoration-2 hover:underline-offset-[0.12em]"
          >
            <span className="sr-only">WhatsApp </span>
            {business.whatsapp.display}
            <NewTab />
          </a>
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={waLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener"
            className="act-red justify-center"
          >
            WhatsApp Freedom Homes
            <NewTab />
          </a>
          <a
            href={telLink(business.phone.e164)}
            className="act-line justify-center"
          >
            Call <span className="tabular-nums">{business.phone.display}</span>
          </a>
        </div>

        <div className="mt-[clamp(48px,7vw,96px)]">
          <Composer note={enquire.composerNote} />
        </div>

        <address className="mt-12 not-italic">
          <p className="t-label text-ink-2">The office</p>
          <p className="mt-2 text-[1.0625rem]">{addressLine}</p>
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener"
            className="link-quiet mt-1 inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem]"
          >
            Open in Google Maps <ArrowOut />
            <NewTab />
          </a>
        </address>
      </div>
    </section>
  );
}
