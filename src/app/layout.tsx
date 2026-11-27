import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE } from "@/lib/constants";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AuthProvider } from "@/components/auth/auth-provider";

/**
 * Jost, self-hosted, for everything.
 *
 * The face the Fidalgo reference is built on - a geometric sans in the
 * Futura line. One family carries display and UI both, as it does there; the
 * difference between a heading and a label is capitalisation, tracking and
 * weight rather than a second typeface.
 *
 * `next/font/google` downloads the font at build time, which makes every
 * build depend on fonts.googleapis.com - and from this network that host is
 * unreachable, so the call would fail the build outright. Serving the file
 * ourselves removes that dependency, drops a third-party request from every
 * page load, and keeps visitor IPs away from Google.
 *
 * Licensed under the SIL Open Font License 1.1 - see ./fonts/JOST-LICENSE.txt.
 */
const jost = localFont({
  src: [
    {
      path: "./fonts/jost-latin-wght-normal.woff2",
      style: "normal",
      weight: "100 900",
    },
    {
      path: "./fonts/jost-latin-ext-wght-normal.woff2",
      style: "normal",
      weight: "100 900",
    },
  ],
  variable: "--font-jost",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

/**
 * Cormorant, self-hosted, for LARGE display type only.
 *
 * This is the reference's own display face - it sets its headings in
 * Cormorant at 100px, which is why it is here. It is deliberately NOT the
 * UI face.
 *
 * A NOTE, BECAUSE THIS LOOKS LIKE A REVERSAL: Cormorant was tried and
 * rejected on an earlier round of this project, along with Playfair and
 * Fraunces. The recorded reason was specific - it sets small, and its thin
 * strokes break up below roughly 20px, so it stopped working as UI. That
 * objection is about small sizes and does not apply to a 100px headline,
 * which is the only place it is used now. Everything under 20px is still
 * Jost. If the client dislikes it here too, change `--font-display` back to
 * `--font-jost` in globals.css; nothing else references it.
 *
 * Licensed under the SIL Open Font License 1.1 - see ./fonts/CORMORANT-LICENSE.txt.
 */
const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-latin-wght-normal.woff2",
      style: "normal",
      weight: "300 700",
    },
    {
      path: "./fonts/cormorant-latin-ext-wght-normal.woff2",
      style: "normal",
      weight: "300 700",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
  fallback: ["ui-serif", "Georgia", "serif"],
});

/**
 * Mrs Saint Delafield, self-hosted, for the script accent.
 *
 * The reference uses a joined script for one decorative phrase per section
 * and nothing else, and that restriction is deliberate here too: a script is
 * genuinely hard to read, and a large part of this audience is reading in a
 * second language. It never carries body copy, never sits below about 28px,
 * and never carries meaning that is not also stated in plain type nearby.
 *
 * ONE WEIGHT ONLY (400) - there is no variable cut, so nothing may ask this
 * face for bold; the browser would smear it.
 *
 * Licensed under the SIL Open Font License 1.1 - see ./fonts/DELAFIELD-LICENSE.txt.
 */
const delafield = localFont({
  src: [
    {
      path: "./fonts/mrs-saint-delafield-400.woff2",
      style: "normal",
      weight: "400",
    },
  ],
  variable: "--font-delafield",
  display: "swap",
  fallback: ["cursive"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name} Careers`,
  },
  description: SITE.description,
  applicationName: `${SITE.name} Careers`,
  keywords: [
    "hospitality jobs",
    "hotel jobs",
    "chef jobs abroad",
    "Gulf hospitality careers",
    "Kuwait hotel jobs",
    "Qatar hospitality jobs",
    "Oman hotel jobs",
    "F&B jobs",
    "overseas placement Kerala",
  ],
  authors: [{ name: SITE.legalName, url: SITE.parentUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: `${SITE.name} Careers`,
    title: SITE.title,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  /* The page ground. Left on the old cream this paints a white bar above a
     black site in mobile browser chrome, which is the most visible possible
     place to leave the palette half-changed. */
  themeColor: "#102b2a",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.legalName,
  alternateName: SITE.name,
  url: SITE.url,
  sameAs: [SITE.parentUrl, SITE.social.linkedin, SITE.social.facebook],
  description:
    "Hospitality recruitment and management firm placing hotel, culinary and F&B professionals with employers across the Gulf and Europe.",
  email: SITE.email,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.addressParts.street,
    addressLocality: SITE.addressParts.locality,
    addressRegion: SITE.addressParts.region,
    postalCode: SITE.addressParts.postalCode,
    addressCountry: SITE.addressParts.country,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "recruitment",
    email: SITE.email,
    telephone: SITE.phone,
    availableLanguage: ["en", "ml", "hi"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // The font variables go on <html>, NOT <body>. `@theme` in globals.css
  // emits --font-* at :root, i.e. on <html>; declared one level below that,
  // the var() references resolve to nothing and every family silently falls
  // back to a system face. That shipped unnoticed once already.
  return (
    <html
      lang="en"
      className={`${jost.variable} ${cormorant.variable} ${delafield.variable}`}
    >
      <head>
        {/* Scroll-reveal starts hidden and is released by JavaScript. With
            JavaScript off that never happens, so unhide everything. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        {/* A bronze reading-progress bar across the top. It is a CSS scroll
            timeline, so there is no listener and no client component; where
            the browser lacks scroll timelines the rule does not exist at
            all and no bar is drawn. See globals.css. */}
        <div aria-hidden className="scroll-progress" />

        <AuthProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </AuthProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
