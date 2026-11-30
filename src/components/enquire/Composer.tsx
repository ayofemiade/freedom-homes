"use client";
import { useId, useState } from "react";
import { CATEGORY_LABEL, areas, type Category } from "@/data/inventory";
import { waLink } from "@/lib/whatsapp";
import { Arrow, NewTab } from "@/components/ui/Icons";

type Intent = "buy" | "rent" | "sell";
const INTENTS: [Intent, string][] = [
  ["buy", "Buy"],
  ["rent", "Rent"],
  ["sell", "Sell or let"],
];

/** A letter, not a form: it writes the WhatsApp message. Nothing is sent from the page. */
export default function Composer({ note }: { note: string }) {
  const uid = useId();
  const [intent, setIntent] = useState<Intent>("buy");
  const [kind, setKind] = useState<Category | "">("");
  const [area, setArea] = useState("");
  const [budget, setBudget] = useState("");
  const [name, setName] = useState("");

  const kindText = kind ? CATEGORY_LABEL[kind].toLowerCase() : "a property";
  const place = area ? ` in ${area}` : " in Lagos";
  const message =
    "Hello Freedom Homes, " +
    (name.trim() ? `my name is ${name.trim()}. ` : "") +
    (intent === "sell"
      ? `I have ${kind ? kindText : "a property"}${place} to sell or let, and I'd like to talk to you about it.`
      : `I'm looking to ${intent} ${kindText}${place}` +
        (budget.trim() ? `, budget around ${budget.trim()}` : "") +
        ". Do you have anything suitable?");

  return (
    <form
      className="composer border-ink/80 bg-paper mx-auto max-w-[780px] border p-[clamp(22px,4vw,48px)] text-left"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(waLink(message), "_blank", "noopener");
      }}
    >
      <fieldset>
        <legend className="t-label text-ink-2 mb-3">I want to</legend>
        <div className="seg flex">
          {INTENTS.map(([v, l]) => (
            <label key={v}>
              <input
                type="radio"
                name={`${uid}-intent`}
                value={v}
                checked={intent === v}
                onChange={() => setIntent(v)}
              />
              <span>{l}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${uid}-kind`}
            className="t-meta text-ink-2 mb-1.5 block"
          >
            Kind of property
          </label>
          <select
            id={`${uid}-kind`}
            className="field w-full"
            value={kind}
            onChange={(e) => setKind(e.target.value as Category | "")}
          >
            <option value="">Any kind</option>
            {(Object.keys(CATEGORY_LABEL) as Category[]).map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABEL[c]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor={`${uid}-area`}
            className="t-meta text-ink-2 mb-1.5 block"
          >
            Area
          </label>
          <select
            id={`${uid}-area`}
            className="field w-full"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          >
            <option value="">Anywhere in Lagos</option>
            {areas
              .slice()
              .sort((a, b) => a.area.localeCompare(b.area))
              .map((a) => (
                <option key={a.area} value={a.area}>
                  {a.area}
                </option>
              ))}
          </select>
        </div>
        {intent !== "sell" ? (
          <div>
            <label
              htmlFor={`${uid}-budget`}
              className="t-meta text-ink-2 mb-1.5 block"
            >
              Budget <span className="font-normal">(optional)</span>
            </label>
            <input
              id={`${uid}-budget`}
              className="field-text w-full"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder={intent === "rent" ? "e.g. ₦5m a year" : "e.g. ₦300m"}
              autoComplete="off"
            />
          </div>
        ) : null}
        <div>
          <label
            htmlFor={`${uid}-name`}
            className="t-meta text-ink-2 mb-1.5 block"
          >
            Your name <span className="font-normal">(optional)</span>
          </label>
          <input
            id={`${uid}-name`}
            className="field-text w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
          />
        </div>
      </div>

      <div className="border-rule mt-7 border-t pt-5">
        <p className="t-meta text-ink-2" id={`${uid}-preview-label`}>
          Your message
        </p>
        <p
          className="mt-2 text-[1.0625rem] leading-relaxed"
          aria-describedby={`${uid}-preview-label`}
          aria-live="polite"
        >
          {message}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" className="act-red">
          Send on WhatsApp <Arrow />
          <NewTab />
        </button>
        <p className="t-meta text-ink-2 max-w-[36ch]">{note}</p>
      </div>
    </form>
  );
}
