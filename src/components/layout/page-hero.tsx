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
 * THE WASH IS TWO LAYERS. A flat #1F3634 over this photograph casts the
 * frame sickly - it is a warm, wood-lit room and a saturated green at high
 * opacity turns the timber grey-green. A near-black green does the
 * darkening and a thin green tint sits over it.
 *
 * The height is deliberately shorter than the home hero: an inner page
 * should get the visitor to its content, not hold them at a title.
 */
export function PageHero({
  script,
  title,
  description,
}: {
  /** The decorative script line. Never the only place something is said. */
  script: string;
  title: string;
  description?: string;
}) {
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
        <div className="absolute inset-0 bg-[#0d1716]/76" />
        <div className="absolute inset-0 bg-[#1f3634]/28" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1716]/55 via-transparent to-[#182b29]/92" />
      </div>

      <div className="container-page flex min-h-[22rem] items-center justify-center py-16 text-center sm:min-h-[26rem] sm:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="rise font-script text-[2rem] leading-none text-accent sm:text-[2.5rem]">
            {script}
          </p>

          <h1 className="mt-4 font-display text-[1.75rem] font-normal uppercase leading-[1.2] tracking-[0.12em] text-white sm:text-[2.5rem] sm:tracking-[0.14em]">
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
