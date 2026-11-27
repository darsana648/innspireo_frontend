import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { jobsUrl } from "@/lib/constants";

/**
 * The hero, on the Fidalgo pattern.
 *
 * That reference opens every page the same way: a full-bleed photograph, and
 * centred on it a script line, the name in large tracked-out capitals, a
 * short rule and one line of tagline. No panel, no form, nothing behind the
 * navigation. Its home hero is a three-slide crossfade, which this now is
 * too - see `.slide-fade` in globals.css for why it is CSS and not a slider
 * library. The page stays a server component.
 *
 * THE WASH IS TWO LAYERS, NOT ONE. A flat #1F3634 over a warm, wood-lit
 * room at high opacity turns the timber grey-green. A near-black green does
 * the darkening and a thin green tint sits over it, which keeps each room's
 * own colour while still tying the band to the palette.
 *
 * WHY THESE OPACITIES ARE SAFE FOR ANY PHOTOGRAPH - this replaces the
 * "re-measure whenever the image changes" note that used to sit here, and it
 * is a stronger guarantee than a measurement of one file:
 *
 *   #0d1716 at 72% over the lightest possible pixel (pure white) gives
 *   rgb(81,88,87); #1f3634 at 28% over that gives rgb(67,78,77), relative
 *   luminance 0.0718. The gradient is `via-transparent`, so it only ever
 *   darkens further and cannot raise that figure.
 *
 *   Against that ceiling: white is 8.62:1, white/95 is 8.0:1 and --accent
 *   (#ced8d8 on this theme) is 5.93:1. All pass AA, and they pass it for
 *   EVERY image, because the bound does not depend on the image at all.
 *
 * So the three slides below can be swapped freely. What must not change
 * without redoing that arithmetic is the opacity of the two wash layers.
 */

/** 1920px-wide frames from the reference's own slider. All three are washed
 *  to the same ceiling, so no single file carries the contrast. */
const SLIDES = [
  "/images/fidalgo/fs-menu-img.jpg",
  "/images/fidalgo/h1-slider-img2.jpg",
  "/images/fidalgo/h1-slider-img3.jpg",
] as const;

export function Hero() {
  return (
    <section className="theme-dark relative isolate -mt-[4.75rem] overflow-hidden pt-[4.75rem] sm:-mt-20 sm:pt-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-page">
        {SLIDES.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            /* Only the first slide is a loading priority - it is the LCP
               candidate. Preloading all three would make the browser fight
               itself for bandwidth on first paint for two images nobody
               sees for eight seconds. */
            priority={i === 0}
            loading={i === 0 ? undefined : "lazy"}
            sizes="100vw"
            className={
              i === 0
                ? "ken-burns object-cover object-center"
                : "slide-fade object-cover object-center"
            }
            style={i === 0 ? undefined : { animationDelay: `${i * 8}s` }}
          />
        ))}

        <div className="absolute inset-0 bg-[#0d1716]/72" />
        <div className="absolute inset-0 bg-[#1f3634]/28" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1716]/55 via-transparent to-[#182b29]/92" />
      </div>

      <div className="container-page relative flex min-h-[calc(100svh-4.75rem)] flex-col items-center justify-center py-20 text-center sm:min-h-[calc(100svh-5rem)]">
        <div className="mx-auto max-w-4xl">
          {/* The script accent. Decorative - "Innspireo" below says the same
              thing in plain type, so nothing is lost if it cannot be read. */}
          {/* The script is the reference's, down to the colour: it sets this
              line in Mrs Saint Delafield at 55px in #C49871. On the hero
              wash that tan is 3.77:1, which clears the 3:1 large text needs
              - and it is decorative regardless, because "Innspireo" below
              says the same thing in plain type. */}
          <p
            className="rise font-script text-[2.75rem] leading-none text-secondary sm:text-[3.5rem]"
            style={{ animationDelay: "0.1s" }}
          >
            Welcome to
          </p>

          {/* Cormorant, and BIG - the reference runs this at 100px. The
              tracking drops from 0.12em to 0.04em with the change of face:
              a serif this fine comes apart when it is tracked like the
              geometric sans that used to be here. */}
          <h1 className="mt-4 font-display text-[3.25rem] font-medium uppercase leading-[1.04] tracking-[0.04em] text-white sm:text-[5rem] sm:tracking-[0.05em] lg:text-[6.5rem]">
            <span className="line-mask">
              <span>Innspireo</span>
            </span>
          </h1>

          <span
            aria-hidden
            className="draw-line mx-auto mt-8 block h-px w-16 bg-white/60"
          />

          <p
            className="rise mx-auto mt-8 max-w-2xl text-base leading-relaxed tracking-[0.04em] text-white/95 sm:text-lg"
            style={{ animationDelay: "0.5s" }}
          >
            A 360&deg; hospitality solutions provider in Kochi &mdash;
            recruitment, training, projects and profit, for hotels and
            restaurants here and abroad.
          </p>

          <div
            className="rise mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "0.6s" }}
          >
            <Link href="/hire-with-us" className={buttonClass("white", "lg")}>
              Find the right staff
              <ArrowRight />
            </Link>
            <Link href={jobsUrl("/jobs")} className={buttonClass("inverse", "lg")}>
              Browse open jobs
            </Link>
          </div>
        </div>

        {/* The scroll cue the reference puts at the foot of every hero. */}
        <span
          aria-hidden
          className="float-slow absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-white/55 sm:block"
        >
          <ChevronDown className="size-6" />
        </span>
      </div>
    </section>
  );
}
