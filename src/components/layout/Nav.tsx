"use client";
import { useEffect, useRef, useState } from "react";
import { addressLine, business } from "@/data/business";
import { GENERAL_MESSAGE, telLink, waLink } from "@/lib/whatsapp";
import { NewTab } from "@/components/ui/Icons";

const LINKS = [
  { href: "#range", label: "The range" },
  { href: "#find", label: "Find a property" },
  { href: "#areas", label: "Areas" },
  { href: "#commercial", label: "Commercial & land" },
  { href: "#papers", label: "Papers" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Solid bar once the page has moved.
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Underline the section in view.
  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    // Track every section crossing the middle band; none (e.g. the hero) → no underline.
    const inBand = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          e.isIntersecting
            ? inBand.add(e.target.id)
            : inBand.delete(e.target.id),
        );
        setActive(ids.find((id) => inBand.has(id)) ?? "");
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Menu: lock scroll, Esc closes, focus stays inside, focus returns to the toggle.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const toggle = toggleRef.current;
    document.documentElement.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panel) {
        const f = [...panel.querySelectorAll<HTMLElement>("a,button")];
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        solid || open
          ? "border-rule bg-paper border-b"
          : "bg-wall border-b border-transparent"
      }`}
    >
      <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
        <a href="#top" className="group flex flex-col leading-none">
          <span className="t-board text-[1.45rem] tracking-[0.01em]">
            Freedom Homes
          </span>
          <span className="t-meta text-ink-2 mt-1">Omole Phase 1, Ikeja</span>
          <span className="sr-only">, back to top</span>
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex gap-7 text-[0.9375rem] font-medium">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.href.slice(1) ? "true" : undefined}
                  className="hover:border-ink aria-[current]:border-ink border-b-2 border-transparent py-1 transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink(GENERAL_MESSAGE)}
            target="_blank"
            rel="noopener"
            className="act-red min-h-[44px] px-3 text-[0.9375rem] lg:px-4"
          >
            <span>WhatsApp</span>
            <span className="hidden tabular-nums xl:inline">
              {business.whatsapp.display}
            </span>
            <NewTab />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="act-line min-h-[44px] px-3 text-[0.9375rem] lg:hidden"
            aria-expanded={open}
            aria-controls="menu-panel"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <div
        id="menu-panel"
        ref={panelRef}
        hidden={!open}
        className="menu-panel bg-paper fixed inset-x-0 top-[var(--nav-h)] bottom-0 overflow-y-auto lg:hidden"
      >
        <nav
          aria-label="Sections"
          className="wrap flex min-h-full flex-col justify-between py-8"
        >
          <ul>
            {LINKS.map((l) => (
              <li key={l.href} className="border-rule border-b">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="t-head block py-4 text-[2.4rem]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-3">
            <a
              href={waLink(GENERAL_MESSAGE)}
              target="_blank"
              rel="noopener"
              className="act-red w-full justify-between"
            >
              WhatsApp{" "}
              <span className="tabular-nums">{business.whatsapp.display}</span>
              <NewTab />
            </a>
            <a
              href={telLink(business.phone.e164)}
              className="act-line w-full justify-between"
            >
              Call{" "}
              <span className="tabular-nums">{business.phone.display}</span>
            </a>
            <p className="t-meta text-ink-2 pt-2">{addressLine}</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
