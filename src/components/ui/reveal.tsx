"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type RevealVariant = "up" | "fade" | "left" | "right" | "scale" | "clip" | "rule";

/**
 * Reveals a block as it scrolls into view.
 *
 * The brief asked for heavy animation, so there is a vocabulary here rather
 * than one fade everywhere: `up` for ordinary blocks, `left`/`right` for the
 * two halves of a split, `clip` for a curtain wipe over imagery, `rule` for a
 * line that draws itself, `scale` for cards. The motion itself lives in
 * globals.css keyed off `data-variant`, so nothing animates in JavaScript.
 *
 * SAFETY: the element starts hidden, so three separate things make sure it
 * cannot stay that way -
 *   1. no IntersectionObserver (very old browsers) reveals immediately;
 *   2. a timeout reveals everything after 1.2s whatever the observer did;
 *   3. a <noscript> rule in the root layout unhides all of them when
 *      JavaScript never runs at all.
 * `prefers-reduced-motion` is honoured by the stylesheet, not here.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = "up",
  id,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  /** Stagger, in milliseconds. Keep under ~400 or it feels sluggish. */
  delay?: number;
  variant?: RevealVariant;
  /** Anchor target, for pages that are deep-linked into. */
  id?: string;
  as?: "div" | "section" | "li" | "article" | "ul" | "ol";
}) {
  const ref = React.useRef<HTMLElement>(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      // Fire slightly before the block reaches the bottom edge, so the motion
      // has finished by the time it is properly in view.
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    observer.observe(node);

    const failsafe = window.setTimeout(() => setShown(true), 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  return (
    <Tag
      // One ref type for several possible tags; the cast keeps call sites
      // clean without widening the public prop type.
      ref={ref as React.Ref<never>}
      id={id}
      data-reveal={shown ? "in" : "out"}
      data-variant={variant}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn("reveal", className)}
    >
      {children}
    </Tag>
  );
}
