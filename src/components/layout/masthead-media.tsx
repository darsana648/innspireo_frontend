import Image from "next/image";

/**
 * The photographic backdrop every page masthead sits on.
 *
 * ONE COMPONENT, ONE WASH, ONE PROOF. Changing the wash means changing it
 * here, and every masthead on the site follows.
 *
 * THE WASH IS BLACK, NOT GREEN - asked for directly, and it is the better
 * answer. The old stack was #0D1716 at 76% plus a #1F3634 tint at 28%, and
 * the tint existed only to stop a flat green reading as sickly over warm,
 * wood-lit rooms. Black has no hue to cast, so the second layer has nothing
 * to correct and is gone: one layer now, and the photographs keep their own
 * colour instead of being pulled toward the band.
 *
 * WHY 78%. The bound has to hold for the WEAKEST tone any masthead prints,
 * which is --content-subtle (#9BADAB, luminance 0.3977) in the body copy on
 * /privacy, /terms and the dashboard. For 4.5:1 the ground may not exceed
 * luminance 0.0495, and solving black-over-white for that gives 75.3% as
 * the floor. 78% leaves a margin: a pure-white pixel composites to
 * rgb(56,56,56), luminance 0.0395.
 *
 * Against that ceiling every token clears AA for ANY photograph:
 *
 *   white            11.73:1      --content (#CED8D8)   8.06:1
 *   --content-muted   5.69:1      --content-subtle      5.00:1
 *   --secondary       5.13:1      --line-strong         3.96:1  (needs 3)
 *   bronze fill edge  4.42:1      white/60 border       5.35:1
 *
 * Note the tan: it was 3.77:1 on the old green wash and is 5.13:1 here.
 * Losing the green tint bought back a whole step of contrast, because the
 * tint was lightening the ground without darkening the type.
 *
 * None of those figures depends on the image. DO NOT lower the opacity.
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
      {/* The parallax lives on a wrapper, not on the <img>: the image
          already owns its `animation` for the Ken Burns drift, and two
          animations cannot share one property. Nesting the transforms
          costs nothing and keeps both. */}
      <div className="masthead-parallax absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority={priority}
          sizes="100vw"
          className="ken-burns object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 bg-black/78" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/85" />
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
