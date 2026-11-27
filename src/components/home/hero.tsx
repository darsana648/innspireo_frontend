import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { SplitText } from "@/components/ui/split-text";
import { jobsUrl } from "@/lib/constants";

/**
 * The hero, on the Fidalgo pattern.
 *
 * A full-bleed three-slide crossfade, and centred on it a script line, the
 * name in large Cormorant capitals, a short rule and one line of tagline.
 * No panel, no form, nothing behind the navigation. See `.slide-fade` in
 * globals.css for why the slider is CSS and not a library - the page stays
 * a server component with no hydration.
 *
 * THE WASH IS BLACK, AND IS NOW A SINGLE LAYER. It used to be #0D1716 at
 * 72% with a #1F3634 tint at 28% over it; the tint was there only to stop a
 * flat green from turning warm, wood-lit rooms grey-green. Black has no hue
 * to cast, so there is nothing for a second layer to correct, and the
 * photographs keep their own colour rather than being pulled toward the
 * band.
 *
 * WHY 78%, AND WHY IT IS SAFE FOR ANY PHOTOGRAPH. Black at 78% over a
 * pure-white pixel composites to rgb(56,56,56) - luminance 0.0395, the
 * lightest ground this section can ever present. The gradient is
 * `via-transparent`, so it only darkens and cannot raise that.
 *
 *   white 11.73:1 · white/95 11.1:1 · --secondary (the script) 5.13:1 ·
 *   white/60 (the rule and the outline button's edge) 5.35:1
 *
 * The script is the one worth noting: it was 3.77:1 against the old green
 * wash - passing only because it is large - and is 5.13:1 here. The green
 * tint had been lightening the ground without darkening the type.
 *
 * Swap the slides freely. Do not lower the 78%.
 */

/** 1920px-wide frames from the reference's own slider. */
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
               itself on first paint for two images nobody sees for eight
               seconds. */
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

        <div className="absolute inset-0 bg-black/78" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/85" />
      </div>

      <div className="container-page relative flex min-h-[calc(100svh-4.75rem)] flex-col items-center justify-center py-20 text-center sm:min-h-[calc(100svh-5rem)]">
        <div className="mx-auto max-w-4xl">
          {/* The script accent, in the reference's own tan. Decorative -
              "Innspireo" below says the same thing in plain type. */}
          <p
            className="rise font-script text-[2.75rem] leading-none text-secondary sm:text-[3.5rem]"
            style={{ animationDelay: "0.1s" }}
          >
            Welcome to
          </p>

          {/* Letter by letter, which is how the reference animates its own
              headings. A slower step than the inner pages use: this is nine
              characters at the top of the site and it can afford the time. */}
          <h1 className="mt-4 font-display text-[3.25rem] font-medium uppercase leading-[1.04] tracking-[0.04em] text-white sm:text-[5rem] sm:tracking-[0.05em] lg:text-[6.5rem]">
            <SplitText text="Innspireo" step={0.06} delay={0.25} />
          </h1>

          <span
            aria-hidden
            className="draw-line mx-auto mt-8 block h-px w-16 bg-white/60"
          />

          <p
            className="rise mx-auto mt-8 max-w-2xl text-base leading-relaxed tracking-[0.04em] text-white/95 sm:text-lg"
            style={{ animationDelay: "0.9s" }}
          >
            A 360&deg; hospitality solutions provider in Kochi &mdash;
            recruitment, training, projects and profit, for hotels and
            restaurants here and abroad.
          </p>

          <div
            className="rise mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "1.05s" }}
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
