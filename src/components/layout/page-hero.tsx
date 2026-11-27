import { MastheadMedia, MASTHEAD } from "./masthead-media";
import { SplitText } from "@/components/ui/split-text";

/**
 * The page masthead, on the Fidalgo pattern.
 *
 * Every inner page of that reference opens the same way: a full-bleed
 * photograph, a script line, the title in tracked-out capitals and a short
 * rule. Using one component for all of them is the point - the repetition is
 * what makes a set of unrelated pages read as one site.
 *
 * `image` IS SAFE TO CHANGE PER PAGE, and the arithmetic that makes it safe
 * now lives in MastheadMedia, which every masthead on the site shares. This
 * component no longer carries its own copy of the overlay stack.
 *
 * The height is deliberately shorter than the home hero: an inner page
 * should get the visitor to its content, not hold them at a title.
 */
export function PageHero({
  script,
  title,
  description,
  image = MASTHEAD.about,
}: {
  /** The decorative script line. Never the only place something is said. */
  script: string;
  title: string;
  description?: string;
  /**
   * The masthead photograph. Pages pass their own from the MASTHEAD map so
   * the set does not read as one picture repeated. Any 1920px-wide frame
   * will do - the wash, not the file, carries the contrast.
   */
  image?: string;
}) {
  return (
    <section className="theme-dark relative isolate -mt-[4.75rem] overflow-hidden pt-[4.75rem] sm:-mt-20 sm:pt-20">
      <MastheadMedia image={image} />

      <div className="container-page flex min-h-[22rem] items-center justify-center py-16 text-center sm:min-h-[26rem] sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="rise font-script text-[2rem] leading-none text-secondary sm:text-[2.5rem]">
            {script}
          </p>

          {/* Tracking drops with the change to Cormorant: a fine serif comes
              apart when tracked like the geometric sans that used to be
              here. Scale rises for the same reason. */}
          {/* Letter by letter, like the home hero, but on a faster step:
              these titles are sentences rather than one word, and a 0.06s
              step on "Frequently asked questions" would still be arriving
              two seconds after the page settled. */}
          <h1 className="mt-4 font-display text-[2.125rem] font-medium uppercase leading-[1.12] tracking-[0.04em] text-white sm:text-[3.25rem] sm:tracking-[0.05em]">
            <SplitText text={title} step={0.022} delay={0.18} />
          </h1>

          <span
            aria-hidden
            className="draw-line mx-auto mt-7 block h-px w-14 bg-white/60"
          />

          {description ? (
            <p
              className="rise mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/95"
              style={{ animationDelay: "0.4s" }}
            >
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
