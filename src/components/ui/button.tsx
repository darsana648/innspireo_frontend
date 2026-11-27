import * as React from "react";
import { cn } from "@/lib/utils";

type Variant =
  | "primary"
  | "navy"
  | "secondary"
  | "outline"
  | "ghost"
  | "inverse"
  | "white"
  | "cta";
export type Size = "sm" | "md" | "lg";

/**
 * Buttons on this theme are small uppercase capitals, tracked out, in a
 * near-square box - the reference's own treatment, and the same move as its
 * headings one size down. It is the opposite of the sentence-case product
 * button used on earlier passes here, and it is deliberate: on a page this
 * image-led, a loud button competes with the photography.
 */
// Joined with an explicit separator rather than `+`, so a missing trailing
// space can never silently glue two class names into one that Tailwind drops.
const base = [
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap",
  "text-xs font-medium uppercase tracking-[0.18em] rounded-field",
  "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
  "disabled:pointer-events-none disabled:opacity-50",
  "active:translate-y-px [&_svg]:shrink-0",
  // A trailing arrow slides on hover. Scoped to svg:last-child so a leading
  // icon stays put and buttons without an arrow are untouched.
  "[&>svg:last-child]:transition-transform [&>svg:last-child]:duration-500",
  "hover:[&>svg:last-child]:translate-x-1",
].join(" ");

/**
 * Green fills on light grounds, sage fills on green ones - both come from
 * `--accent`/`--accent-fg`, which swap with the theme, so one class gives the
 * right pairing on either band.
 *
 * `inverse` and `white` carry literal colours on purpose. They exist for
 * ground the theme system cannot see - type sitting directly on a photograph
 * - where `text-content` resolves against the band rather than the image and
 * comes out invisible.
 */
const variants: Record<Variant, string> = {
  primary: "btn-sweep bg-accent text-accent-fg hover:bg-accent-strong",
  cta: "btn-sweep bg-accent text-accent-fg hover:bg-accent-strong",
  navy: "btn-sweep bg-panel text-panel-fg hover:bg-panel/90",
  secondary:
    "bg-secondary-soft text-secondary border border-secondary/25 hover:border-secondary/60",
  outline:
    "border border-line-strong bg-transparent text-content hover:border-accent hover:bg-accent hover:text-accent-fg",
  ghost: "text-content-muted hover:text-secondary",
  // Literal colours on purpose - see the note above.
  //
  // THE EDGE IS white/60, NOT white/40. WCAG 1.4.11 asks 3:1 of the boundary
  // of an interactive control, and this one is measured against the washed
  // photograph it sits on, whose lightest possible ground is rgb(67,78,77)
  // (the arithmetic is in hero.tsx). white/40 composites to rgb(142,148,148)
  // there - 2.82:1, a fail. white/60 gives rgb(180,184,184), 4.31:1, and
  // holds for any image because the wash, not the photograph, sets the bound.
  inverse:
    "border border-white/60 text-white backdrop-blur-sm hover:bg-white hover:text-[#1f3634]",
  white: "bg-white text-[#1f3634] hover:bg-white/90",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 [&_svg]:size-3.5",
  md: "h-11 px-6 [&_svg]:size-4",
  lg: "h-13 px-8 text-[0.8125rem] [&_svg]:size-4",
};

export function buttonClass(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonClass(variant, size, className)} {...props} />;
}
