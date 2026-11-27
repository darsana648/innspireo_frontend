import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Phone, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { buttonClass } from "@/components/ui/button";
import { COMPANY, SERVICES, WHY_CHOOSE, ABOUT_COPY } from "@/lib/content";
import { SITE, jobsUrl } from "@/lib/constants";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Shared: the centred section intro                                           */
/* -------------------------------------------------------------------------- */

/**
 * Script line, tracked capitals, short rule.
 *
 * This is the reference's one structural tic, repeated on every section, and
 * repeating it is what makes a page of unrelated blocks read as one design.
 * The script is always decorative: the heading beneath states the same thing
 * in plain capitals, so nothing is lost if the script cannot be read.
 */
function SectionIntro({
  script,
  title,
  description,
  className,
}: {
  script: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <Reveal variant="up" className={cn("mx-auto max-w-3xl text-center", className)}>
      <p className="font-script text-[2rem] leading-none text-secondary sm:text-[2.5rem]">
        {script}
      </p>
      <h2 className="mt-4 text-[1.5rem] uppercase sm:text-[2rem]">{title}</h2>
      <span aria-hidden className="draw-line mx-auto mt-6 block h-px w-14 bg-accent" />
      {description ? (
        <p className="mt-6 text-base leading-relaxed text-content-muted">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

/* -------------------------------------------------------------------------- */
/* Intro statement                                                             */
/* -------------------------------------------------------------------------- */

export function IntroStatement() {
  return (
    <section className="border-b border-line bg-page py-20 sm:py-28">
      <div className="container-page">
        <Reveal variant="up" className="mx-auto max-w-4xl text-center">
          <p className="font-script text-[2.25rem] leading-none text-secondary sm:text-[3rem]">
            Innspireo is for
          </p>
          <p className="mt-5 text-xl font-light leading-relaxed tracking-[0.02em] text-content sm:text-[1.75rem] sm:leading-[1.5]">
            every hotel, restaurant and caf&eacute; that would rather get it
            right the first time &mdash; and every hospitality professional
            who deserves an honest route abroad.
          </p>
          {/* The reference closes this block with a line-art sunburst rather
              than a rule. It is the theme's own ornament, drawn in sage, so
              it sits in the palette without being given a colour here.
              Decorative: it says nothing the copy above has not said. */}
          <Image
            src="/images/fidalgo/h1-icon-img.png"
            alt=""
            aria-hidden
            width={248}
            height={88}
            className="rise mx-auto mt-10 h-auto w-[9.5rem] opacity-80"
            style={{ animationDelay: "0.3s" }}
          />
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* What we do - image beside the service list                                  */
/* -------------------------------------------------------------------------- */

export function WhatWeDo() {
  return (
    <section className="bg-surface-muted py-20 sm:py-28">
      <div className="container-page">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* The reference pairs a tall frame with a smaller one overlapping
              its foot, rather than using a single rectangle. Both decorative,
              so alt="".

              THE OVERLAP IS DESKTOP-ONLY. Below lg the small frame would
              cover a third of an already-narrow image, so it is hidden
              rather than scaled down - at phone width one good photograph
              beats two cramped ones. */}
          <Reveal variant="left" className="min-w-0">
            <div className="relative">
              <div className="img-zoom relative aspect-[3/4] w-full overflow-hidden lg:w-[86%]">
                <Image
                  src="/images/fidalgo/h1-img4.jpg"
                  alt=""
                  aria-hidden
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="drift-y object-cover object-center"
                />
              </div>

              <div className="img-zoom absolute -bottom-10 right-0 hidden aspect-[3/4] w-[46%] overflow-hidden border-8 border-surface-muted lg:block">
                <Image
                  src="/images/fidalgo/h1-img1.jpg"
                  alt=""
                  aria-hidden
                  fill
                  sizes="22vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={100} className="min-w-0">
            <p className="font-script text-[2rem] leading-none text-secondary sm:text-[2.5rem]">
              What we do
            </p>
            <h2 className="mt-4 text-[1.5rem] uppercase sm:text-[2rem]">
              Only the finest people &amp; a business that runs
            </h2>
            <span aria-hidden className="draw-line mt-6 block h-px w-14 bg-accent" />

            <p className="mt-7 text-base leading-relaxed text-content-muted">
              {ABOUT_COPY.keyServicesIntro}
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="group flex items-start gap-3 py-1 text-sm leading-relaxed text-content-muted transition-colors duration-300 hover:text-content"
                  >
                    <Check
                      aria-hidden
                      className="mt-0.5 size-4 shrink-0 text-secondary"
                    />
                    <span className="[overflow-wrap:anywhere]">{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <Link href="/services" className={buttonClass("primary", "lg", "mt-9")}>
              All services
              <ArrowRight />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Gallery - the staggered photographic strip                                  */
/* -------------------------------------------------------------------------- */

/**
 * Five frames, alternating tall and short, with the short ones dropped down
 * the page. That stagger is the whole trick: five equal rectangles read as a
 * contact sheet, and the offset is what makes it read as a designed band.
 *
 * This section did not exist before. It is the one part of the reference
 * that could not be rebuilt in type and rule-work, so it was left out
 * entirely while the project had a single photograph.
 *
 * NOTE ON THE COPY: these are a theme demo's interiors, not Innspireo's own
 * premises, so the wording says "the places we recruit for" rather than
 * claiming them as the client's. Keep it that way until real photography
 * replaces them.
 */
const GALLERY = [
  { src: "/images/fidalgo/h1-gallery-img1.png", tall: true },
  { src: "/images/fidalgo/h1-gallery-img2.jpg", tall: false },
  { src: "/images/fidalgo/h1-gallery-img3.png", tall: true },
  { src: "/images/fidalgo/h1-gallery-img4.jpg", tall: false },
  { src: "/images/fidalgo/h1-gallery-img5.png", tall: true },
] as const;

export function Gallery() {
  return (
    <section className="overflow-hidden bg-page py-20 sm:py-28">
      <div className="container-page">
        <SectionIntro
          script="A look inside"
          title="The rooms our people run"
          description="Kitchens, dining rooms, bars and front desks — the places we recruit for, train in and help open, here and across the Gulf."
        />

        <ul className="mt-16 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5">
          {/* `clip`, not `up`: a curtain wipe uncovers a photograph rather
              than sliding it, which is what the reference does and what
              reads properly when five frames arrive in sequence. Sliding
              five images at once looks like a loading glitch. */}
          {GALLERY.map((item, i) => (
            <Reveal
              as="li"
              key={item.src}
              variant="clip"
              delay={i * 110}
              className={cn(
                /* The fifth frame has no partner on a two-column phone
                   layout, so it spans the row and takes a landscape crop
                   rather than dangling at half width. */
                i === GALLERY.length - 1
                  ? "col-span-2 aspect-[16/9] lg:col-span-1 lg:aspect-[6/7]"
                  : item.tall
                    ? "aspect-[6/7]"
                    : "aspect-[6/5] lg:mt-12",
              )}
            >
              <div className="img-zoom relative size-full overflow-hidden">
                <Image
                  src={item.src}
                  alt=""
                  aria-hidden
                  fill
                  sizes="(min-width: 1024px) 19vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Goals and history - the green band with the numbers                         */
/* -------------------------------------------------------------------------- */

export function GoalsAndHistory() {
  const stats = [
    { value: COMPANY.placements, label: "Placements made" },
    { value: COMPANY.countries, label: "Countries served" },
    { value: "30", label: "Years in hospitality", prefix: "Nearly" },
  ];

  return (
    <section className="theme-dark relative isolate overflow-hidden bg-page py-20 sm:py-28">
      {/* The reference runs its numbers over a dark botanical texture rather
          than a flat fill. This frame arrives already tinted to #1F3634, so
          it sits in the palette with no colour correction.

          WHY THE WASH IS #042726 AT 88%. It was #1F3634 at 85%, solved when
          --content-muted was #b9c9c7. The palette inversion made the muted
          tone DARKER (#a8b8b6), and the old wash dropped to 3.90:1 against
          it - a fail that no amount of looking would have caught, because
          the band still reads fine to the eye.

          Re-solved against the strictest tone actually printed here, which
          is --secondary (#c9a581, luminance 0.4091) in the stat labels at
          12px: the ground may not exceed luminance 0.0548. Washing with the
          reference's own band colour #042726 at 88% composites a pure-white
          pixel to rgb(34,65,64) = 0.0449, giving 4.84:1 on the tan, 5.37:1
          on muted and 7.61:1 on the body tone. As always the bound ignores
          the photograph, so any frame may be dropped in here. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Image
          src="/images/fidalgo/h1-testtimonials-bc-img.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#042726]/88" />
        <div className="float-slow absolute -right-40 -top-32 size-[34rem] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container-page">
        <SectionIntro
          script="Our goals"
          title="&amp; history"
          description={COMPANY.missionTitle}
        />

        <dl className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              variant="up"
              delay={i * 110}
              className="text-center"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="flex items-baseline justify-center gap-2">
                  {/* --content-muted, NOT --content-subtle. This band now
                      has a photograph behind it, and subtle (#93a8a5) only
                      reaches 4.28:1 against the washed ground - short of the
                      4.5:1 that 14px text needs. Muted is 6.25:1 there. */}
                  {stat.prefix ? (
                    <span className="text-sm text-content-muted">{stat.prefix}</span>
                  ) : null}
                  <CountUp
                    value={stat.value}
                    className="font-display text-5xl font-light tabular text-white sm:text-6xl"
                  />
                </span>
                <span className="mt-4 block eyebrow-rule text-secondary">
                  {stat.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>

        <Reveal variant="up" delay={200} className="mx-auto mt-16 max-w-3xl text-center">
          <p className="text-base leading-relaxed text-content-muted">
            {COMPANY.missionProof}
          </p>
          <Link href="/about" className={buttonClass("primary", "lg", "mt-9")}>
            Our story
            <ArrowRight />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Why Innspireo                                                               */
/* -------------------------------------------------------------------------- */

export function WhyInnspireo() {
  return (
    <section className="bg-page py-20 sm:py-28">
      <div className="container-page">
        <SectionIntro script="Why us" title="What working with us gets you" />

        <ul className="mt-16 grid grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE.slice(0, 6).map((reason, i) => (
            <Reveal
              as="li"
              key={reason.title}
              variant="up"
              delay={Math.min(i, 5) * 80}
              className="bg-surface"
            >
              {/* `group` so the number can react to a hover anywhere on
                  the cell, not just on itself. */}
              <div className="group flex h-full flex-col p-8 transition-colors duration-500 hover:bg-accent-soft">
                <span
                  aria-hidden
                  className="font-display text-3xl font-light tabular text-line-strong transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-secondary"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg uppercase tracking-[0.06em]">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-content-muted">
                  {reason.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Work with us - the two-door call to action                                  */
/* -------------------------------------------------------------------------- */

export function WorkWithUs() {
  const doors = [
    {
      script: "Hiring?",
      title: "Find the right staff",
      body: "Tell us the role and the package. Every candidate is interviewed and trade-tested before they reach your interview, and our fee is paid by you on placement — never by them.",
      href: "/hire-with-us",
      action: "Send a hiring brief",
      image: "/images/fidalgo/link-bg-vertical.jpg",
    },
    {
      script: "Looking?",
      title: "Find your next job",
      body: "Kitchens, dining rooms, front desks and housekeeping, across the Gulf and Europe. We check every vacancy before we list it, and you never pay us a fee.",
      href: jobsUrl("/jobs"),
      action: "Browse open jobs",
      image: "/images/fidalgo/quote-bg-vertical.jpg",
    },
  ];

  // bg-page, NOT bg-surface-muted. The doors are washed with #042726 and
  // surface-muted IS #042726, so on the old ground the panels and the band
  // were the same colour and the two doors stopped reading as two doors. On
  // the page green they are a clear step darker. It also keeps the band that
  // follows (Connect, which is the pit) distinct from this one.
  return (
    <section className="bg-page py-20 sm:py-28">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-px overflow-hidden border border-line-strong/40 bg-line-strong/40 lg:grid-cols-2">
          {doors.map((door, i) => (
            <Reveal
              key={door.title}
              variant={i === 0 ? "left" : "right"}
              delay={i * 110}
              className="theme-dark relative isolate overflow-hidden bg-page"
            >
              {/* The reference backs these two blocks with its botanical
                  stills - the hibiscus and the feather - which ship already
                  tinted to the palette green. Same #042726/88 wash and same
                  reasoning as the numbers band above.

                  The section around them was moved to bg-page for this to
                  work at all - see the note on the section tag above. */}
              <div aria-hidden className="absolute inset-0 -z-10">
                <Image
                  src={door.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-[#042726]/88" />
              </div>

              <div className="flex h-full flex-col p-10 sm:p-14">
                <p className="font-script text-[2rem] leading-none text-secondary sm:text-[2.5rem]">
                  {door.script}
                </p>
                <h2 className="mt-4 text-[1.375rem] uppercase sm:text-[1.75rem]">
                  {door.title}
                </h2>
                <span aria-hidden className="mt-6 block h-px w-14 bg-accent" />
                <p className="mt-6 flex-1 text-base leading-relaxed text-content-muted">
                  {door.body}
                </p>
                {/* `white`, not `outline`. An outline button's edge here is
                    --line-strong (#6a8884), which is 3.34:1 on flat green
                    but only 2.24:1 once a washed photograph is behind it -
                    under the 3:1 WCAG 1.4.11 asks of a control boundary. A
                    solid fill is 8.03:1 against the same ground. */}
                <Link
                  href={door.href}
                  className={buttonClass("white", "lg", "mt-9 self-start")}
                >
                  {door.action}
                  <ArrowRight />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Connect with us                                                             */
/* -------------------------------------------------------------------------- */

export function ConnectWithUs() {
  const lines = [
    { icon: <Phone />, label: SITE.phone, href: `tel:${SITE.phoneHref}` },
    { icon: <Mail />, label: SITE.email, href: `mailto:${SITE.email}` },
    { icon: <MapPin />, label: SITE.address, href: null },
  ];

  return (
    <section className="theme-dark bg-page py-20 sm:py-28">
      <div className="container-page">
        <SectionIntro script="Say hello" title="Connect with us" />

        <ul className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-10 sm:grid-cols-3">
          {lines.map((line, i) => (
            <Reveal
              as="li"
              key={line.label}
              variant="up"
              delay={i * 90}
              className="text-center"
            >
              <span
                aria-hidden
                className="mx-auto grid size-14 place-items-center rounded-full border border-line-strong text-secondary [&_svg]:size-5"
              >
                {line.icon}
              </span>
              {line.href ? (
                <a
                  href={line.href}
                  className="link-underline mt-5 inline-block text-sm leading-relaxed text-content-muted transition-colors hover:text-content [overflow-wrap:anywhere]"
                >
                  {line.label}
                </a>
              ) : (
                <p className="mt-5 text-sm leading-relaxed text-content-muted">
                  {line.label}
                </p>
              )}
            </Reveal>
          ))}
        </ul>

        <Reveal variant="up" delay={260} className="mt-14 text-center">
          <Link href="/contact" className={buttonClass("primary", "lg")}>
            Contact the team
            <ArrowUpRight />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
