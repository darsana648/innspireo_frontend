import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import {
  IntroStatement,
  WhatWeDo,
  GoalsAndHistory,
  WhyInnspireo,
  WorkWithUs,
  ConnectWithUs,
} from "@/components/home/fidalgo-sections";

export const metadata: Metadata = {
  title: "Hospitality Management & Recruitment, Kochi | Innspireo",
  description:
    "Innspireo Hospitality Management LLP is a 360° hospitality solutions provider in Kochi, Kerala: recruitment, HR consultancy, training, new projects, turnaround, branding and event catering for hotels, restaurants and cafés.",
  alternates: { canonical: "/" },
};

/**
 * The home page, on the Fidalgo pattern (fidalgo.qodeinteractive.com).
 *
 *   1  hero              full-bleed photograph, script + tracked capitals
 *   2  intro statement   the script pull-quote that theme opens with
 *   3  what we do        image beside the service list
 *   4  goals & history   the green band carrying the numbers
 *   5  why us            a six-cell hairline grid
 *   6  work with us      the two doors - hiring, or looking
 *   7  connect with us   the contact band
 *
 * Structure follows the reference; the markup and styles are ours - none of
 * its CSS or HTML was copied.
 *
 * WHERE IT NECESSARILY DIFFERS: that theme is carried almost entirely by
 * photography - a hero slider, a gallery, event cards and a feed strip. This
 * project has one usable photograph, so those sections are rebuilt on type,
 * rule-work and the alternating cream/sage/green bands instead. Real images
 * are the single biggest thing still missing.
 *
 * The page is fully static: it touches no API, so there is no degraded state
 * and no revalidate window.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroStatement />
      <WhatWeDo />
      <GoalsAndHistory />
      <WhyInnspireo />
      <WorkWithUs />
      <ConnectWithUs />
    </>
  );
}
