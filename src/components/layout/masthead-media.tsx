import Image from "next/image";

/**
 * The photographic backdrop every page masthead sits on.
 *
 * ONE COMPONENT, ONE WASH, ONE PROOF. Before this, only four pages had a
 * photograph and each wrote its own overlay stack; the rest opened on a flat
 * band. Both problems are the same problem - the backdrop was markup copied
 * from page to page rather than a thing. Changing the wash now means
 * changing it here.
 *
 * WHY THE WASH IS 82% AND NOT THE 76% THE PAGE MASTHEAD USED.
 *
 * The bound has to hold for the WEAKEST tone any masthead prints, not just
 * for white. The four original mastheads printed white and the script, so
 * 76% was enough. The bands now wrapped in this - /jobs, /blogs, the job
 * detail page, the dashboard - carry real content in --content-subtle, the
 * dimmest tone in the system, and that tone is the one that sets the
 * ceiling:
 *
 *   --content-subtle is #9BADAB, luminance 0.3977. For 4.5:1 the ground
 *   may not exceed luminance 0.0495.
 *
 *   #0D1716 at 82% over a pure-white pixel gives rgb(57,65,64); #1F3634 at
 *   28% over that gives rgb(49,62,61) - luminance 0.0443. Under the ceiling.
 *
 *   At the old 76% the same sum lands on 0.0605, and --content-subtle comes
 *   out at 4.05:1. A fail, and an invisible one: it still looks fine.
 *
 * Against 0.0443 every token clears AA for any photograph: white 10.1:1,
 * --content 7.65:1, --content-muted 5.40:1, --content-subtle 4.75:1,
 * --secondary 4.87:1, and --line-strong 3.76:1 for a control edge. None of
 * those figures depends on the image, which is the point - the wash sets
 * them, so frames can be swapped freely. DO NOT lower the opacities.
 *
 * The gradient is `via-transparent`: it only ever darkens, so it cannot
 * raise the ceiling.
 */
export function MastheadMedia({
  image,
  priority = true,
}: {
  image: string;
  /** Off for a masthead that is not the page's LCP candidate. */
  priority?: boolean;
}) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 bg-page">
      <Image
        src={image}
        alt=""
        fill
        priority={priority}
        sizes="100vw"
        className="ken-burns object-cover object-center"
      />
      <div className="absolute inset-0 bg-[#0d1716]/82" />
      <div className="absolute inset-0 bg-[#1f3634]/28" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1716]/55 via-transparent to-[#182b29]/92" />
    </div>
  );
}

/**
 * Which frame each route opens on, in one place.
 *
 * There are six 1920px-wide frames in the reference's set and more pages
 * than that, so some are shared. They are paired rather than cycled: the
 * pages a visitor is most likely to see one after another get different
 * frames, and the repeats are pushed onto pages nobody visits in sequence
 * (privacy, terms). Using a 900px-wide portrait instead would give every
 * page its own picture, but at better than 2x upscale - softness the wash
 * hides unevenly. A shared sharp frame beats a unique soft one.
 */
export const MASTHEAD = {
  about: "/images/fidalgo/h1-img2.jpg",
  services: "/images/fidalgo/h1-img8.jpg",
  contact: "/images/fidalgo/h1-slider-img3.jpg",
  faqs: "/images/fidalgo/h1-slider-img2.jpg",
  jobs: "/images/fidalgo/fs-menu-img.jpg",
  jobDetail: "/images/fidalgo/h1-testtimonials-bc-img.jpg",
  hire: "/images/fidalgo/h1-img8.jpg",
  blogs: "/images/fidalgo/h1-img2.jpg",
  privacy: "/images/fidalgo/h1-slider-img2.jpg",
  terms: "/images/fidalgo/h1-slider-img3.jpg",
  dashboard: "/images/fidalgo/fs-menu-img.jpg",
  auth: "/images/fidalgo/h1-testtimonials-bc-img.jpg",
} as const;
