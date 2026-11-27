import Image from "next/image";

/**
 * The page masthead, on the Fidalgo pattern.
 *
 * Every inner page of that reference opens the same way: a full-bleed
 * photograph, a script line, the title in tracked-out capitals and a short
 * rule. Using one component for all of them is the point - the repetition is
 * what makes a set of unrelated pages read as one site, and it replaces four
 * different mastheads that had grown up across this app (two navy panels,
 * two tinted bands, three different heading sizes).
 *
 * THE WASH IS TWO LAYERS. A flat #1F3634 over a warm, wood-lit room turns
 * the timber grey-green. A near-black green does the darkening and a thin
 * green tint sits over it.
 *
 * `image` IS SAFE TO CHANGE PER PAGE. #0d1716 at 76% over pure white gives
 * rgb(71,78,77), and #1f3634 at 28% over that gives rgb(60,70,69) - relative
 * luminance 0.0577, darker than the home hero's ceiling of 0.0718 because
 * this layer is 76% rather than 72%. White is therefore at least 9.5:1 here,
 * and --accent (#ced8d8) at least 6.4:1, against ANY photograph. The bound
 * comes from the wash, not the file, which is why each page can carry its
 * own frame without re-measuring. Do not lower the wash opacities.
 *
 * The height is deliberately shorter than the home hero: an inner page
 * should get the visitor to its content, not hold them at a title.
 */
export function PageHero({
  script,
  title,
  description,
  image = "/images/fidalgo/h1-img2.jpg",
}: {
  /** The decorative script line. Never the only place something is said. */
  script: string;
  title: string;
  description?: string;
  /**
   * The masthead photograph. Pages pass their own so the set does not read
   * as one picture repeated six times; the default keeps older call sites
   * working. Any 1920px-wide frame will do - see the note above.
   */
  image?: string;
}) {
  return (
    <section className="theme-dark relative isolate -mt-[4.75rem] overflow-hidden pt-[4.75rem] sm:-mt-20 sm:pt-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-page">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="ken-burns object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#0d1716]/76" />
        <div className="absolute inset-0 bg-[#1f3634]/28" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1716]/55 via-transparent to-[#182b29]/92" />
      </div>

      <div className="container-page flex min-h-[22rem] items-center justify-center py-16 text-center sm:min-h-[26rem] sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="rise font-script text-[2rem] leading-none text-secondary sm:text-[2.5rem]">
            {script}
          </p>

          {/* Tracking drops with the change to Cormorant, for the reason
              given on the home hero. Scale rises: a fine serif needs more
              size than a geometric sans to hold the same presence. */}
          <h1 className="mt-4 font-display text-[2.125rem] font-medium uppercase leading-[1.12] tracking-[0.04em] text-white sm:text-[3.25rem] sm:tracking-[0.05em]">
            <span className="line-mask">
              <span>{title}</span>
            </span>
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
