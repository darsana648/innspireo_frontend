import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buttonClass, type Size } from "./button";
import { jobsUrl } from "@/lib/constants";

/**
 * "Create profile", everywhere, in one style.
 *
 * WHAT WAS WRONG. This button existed three times and looked three ways:
 * solid white in the header on `/`, box-green in the header on every other
 * page (`buttonClass(overlay ? "white" : "navy", ...)`), and an outline
 * button in the signed-out account gate. The header one changing with the
 * route is the worst of the three - the same control in the same place
 * changed colour as you moved around the site.
 *
 * WHY BRONZE AND NOT OUTLINE. The canonical style has to survive the
 * hardest ground it is ever placed on, which is the transparent header over
 * a photograph. An outline button's edge there is --line-strong at 2.24:1,
 * and tan text on the same ground is 3.77:1 - both fail. A solid fill does
 * not depend on the ground for its label: dark type on the bronze is
 * 4.93:1 wherever it sits.
 *
 * WHY THE RING. A solid fill still needs its EDGE to clear 3:1 against
 * whatever is behind it (WCAG 1.4.11). Bronze against the worst case the
 * hero wash allows is 2.84:1 - marginally short. The tan hairline is
 * 3.77:1 against that same ceiling, so the control always has a visible
 * boundary. On the normal dark grounds the ring is nearly invisible against
 * the bronze, which is the point: it costs nothing where it is not needed.
 *
 * `size` is the only knob. Layout may change between a cramped header and a
 * page body; style may not.
 */
export function CreateProfileButton({
  size = "md",
  className,
  next,
}: {
  size?: Size;
  className?: string;
  /** Path to return to after registering, if the context has one. */
  next?: string;
}) {
  const href = next
    ? `/register?next=${encodeURIComponent(next)}`
    : jobsUrl("/register");

  return (
    <Link
      href={href}
      className={buttonClass(
        "primary",
        size,
        `ring-1 ring-[#c9a581] ${className ?? ""}`,
      )}
    >
      Create profile
      <ArrowUpRight />
    </Link>
  );
}
