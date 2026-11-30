import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

/** One family, the sign-writer's widths (wdth 62–125). Contains ₦ (tested). */
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Freedom Homes · Property for sale and to let across Lagos (design concept)",
  description:
    "Houses, flats, land, warehouses and filling stations for sale and to let across Lagos, from Freedom Homes in Omole Phase 1, Ikeja. Independent design concept by MoyoCode.",
  // An unapproved concept must not compete with, or pose as, the business in search.
  robots: { index: false, follow: false },
  openGraph: {
    title: "Freedom Homes · Lagos property, lettered properly",
    description:
      "99 listings across 20 areas of Lagos, from a mini flat to land at Eko Atlantic. Independent design concept by MoyoCode.",
    type: "website",
    locale: "en_NG",
  },
};

export const viewport: Viewport = {
  themeColor: "#e2ddd2",
};

/** Hide below-the-fold lettering for its wipe only when the observer can reveal it. */
const revealGate = `if('IntersectionObserver' in window){document.documentElement.classList.add('js-reveal')}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealGate }} />
      </head>
      <body>
        <a
          href="#find"
          className="bg-ink text-paper sr-only px-4 py-3 font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100]"
        >
          Skip to property search
        </a>
        {children}
      </body>
    </html>
  );
}
