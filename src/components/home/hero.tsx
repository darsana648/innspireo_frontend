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
 * navigation.
 *
 * THE WASH IS TWO LAYERS, NOT ONE. A flat #1F3634 over this photograph casts
 * the whole frame sickly - it is a warm, wood-lit room and a saturated green
 * at high opacity turns the timber grey-green. A near-black green does the
 * darkening and a thin green tint sits over it, which keeps the room's own
 * colour while still tying it to the band. The reference never has to make
 * this compromise because its photography is shot cool to begin with; ours
 * is not, which is one more reason real images matter here.
 *
 * HEIGHT: the section is pulled up under the sticky header and pushes its
 * content back down with matching padding, so the box is `header + content`.
 * For the photograph to end at the fold the content must therefore be a
 * viewport MINUS that header. `svh` not `vh`, because on mobile `vh` is the
 * large viewport and a 100vh hero hides the next section's first line.
 *
 * IMPORTANT: the opacities below were solved against this exact photograph.
 * If /images/hero-hospitality.jpg is swapped, re-measure - do not assume.
 */
export function Hero() {
  return (
    <section className="theme-dark relative isolate -mt-[4.75rem] overflow-hidden pt-[4.75rem] sm:-mt-20 sm:pt-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-page">
        <Image
          src="/images/hero-hospitality.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="ken-burns object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0d1716]/72" />
        <div className="absolute inset-0 bg-[#1f3634]/28" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1716]/55 via-transparent to-[#182b29]/92" />
      </div>

      <div className="container-page relative flex min-h-[calc(100svh-4.75rem)] flex-col items-center justify-center py-20 text-center sm:min-h-[calc(100svh-5rem)]">
        <div className="mx-auto max-w-4xl">
          {/* The script accent. Decorative - "Innspireo" below says the same
              thing in plain type, so nothing is lost if it cannot be read. */}
          <p
            className="rise font-script text-[2.75rem] leading-none text-accent sm:text-[3.5rem]"
            style={{ animationDelay: "0.1s" }}
          >
            Welcome to
          </p>

          <h1 className="mt-5 font-display text-[2.25rem] font-normal uppercase leading-[1.1] tracking-[0.12em] text-white sm:text-[3.5rem] sm:tracking-[0.16em] lg:text-[4.5rem]">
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
