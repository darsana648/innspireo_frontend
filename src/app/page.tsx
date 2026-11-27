import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import {
  IntroStatement,
  WhatWeDo,
  Gallery,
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
 *   1  hero              three-slide crossfade, script + tracked capitals
 *   2  intro statement   the script pull-quote that theme opens with
 *   3  what we do        the offset image pair beside the service list
 *   4  gallery           the staggered photographic strip
 *   5  goals & history   the numbers, over the dark botanical texture
 *   6  why us            a six-cell hairline grid
 *   7  work with us      the two doors - hiring, or looking
 *   8  connect with us   the contact band
 *
 * Structure follows the reference; the markup and styles are ours - none of
 * its CSS or HTML was copied.
 *
 * ON THE PHOTOGRAPHY: the frames are the reference demo's own, which is what
 * the client asked for. They are a licensed theme's stock imagery, so they
 * are right for review and wrong for launch - see the note in
 * public/images/fidalgo/README.md. Band 6 is deliberately left as type and
 * rule-work: a page of nothing but photographs has no rhythm, and the
 * reference breaks its own image bands the same way.
 *
 * The page is fully static: it touches no API, so there is no degraded state
 * and no revalidate window. The slider is CSS, so there is no client
 * boundary either.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroStatement />
      <WhatWeDo />
      <Gallery />
      <GoalsAndHistory />
      <WhyInnspireo />
      <WorkWithUs />
      <ConnectWithUs />
    </>
  );
}
