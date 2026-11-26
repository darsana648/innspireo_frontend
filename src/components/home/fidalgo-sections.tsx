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
          <span
            aria-hidden
            className="draw-line mx-auto mt-10 block h-px w-14 bg-accent"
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
          {/* Decorative beside the copy, so alt="". */}
          <Reveal variant="left" className="min-w-0">
            <div className="img-zoom relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/hero-hospitality.jpg"
                alt=""
                aria-hidden
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="drift-y object-cover object-center"
              />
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
      <div aria-hidden className="absolute inset-0 -z-10">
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
                  {stat.prefix ? (
                    <span className="text-sm text-content-subtle">{stat.prefix}</span>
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
              <div className="flex h-full flex-col p-8 transition-colors duration-500 hover:bg-accent-soft">
                <span
                  aria-hidden
                  className="font-display text-3xl font-light tabular text-line-strong"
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
    },
    {
      script: "Looking?",
      title: "Find your next job",
      body: "Kitchens, dining rooms, front desks and housekeeping, across the Gulf and Europe. We check every vacancy before we list it, and you never pay us a fee.",
      href: jobsUrl("/jobs"),
      action: "Browse open jobs",
    },
  ];

  return (
    <section className="bg-surface-muted py-20 sm:py-28">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-px overflow-hidden border border-line-strong/40 bg-line-strong/40 lg:grid-cols-2">
          {doors.map((door, i) => (
            <Reveal
              key={door.title}
              variant={i === 0 ? "left" : "right"}
              delay={i * 110}
              className="bg-page"
            >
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
                <Link
                  href={door.href}
                  className={buttonClass("outline", "lg", "mt-9 self-start")}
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
