# Fidalgo demo imagery — provenance and licensing

## Where these came from

Every file in this folder was downloaded from the public demo of **Fidalgo**,
a commercial WordPress restaurant theme by Qode Interactive:

    https://fidalgo.qodeinteractive.com/wp-content/uploads/...

They were taken on request, to match the reference design the client pointed
at. The two botanical stills (`link-bg-vertical.jpg`, `quote-bg-vertical.jpg`,
`h1-testtimonials-bc-img.jpg`) arrive already tinted to `#1F3634`, which is
why they drop into the palette without colour correction.

## This matters before launch

**These are a commercial theme's demo photographs. They are not licensed to
this project.** Theme demo imagery is almost always licensed to the theme
author for demonstration only; it does not transfer to sites built with or
inspired by the theme, and it is not covered by buying the theme.

So: fine for a design review, for showing the client the layout, and for
getting sign-off on the look. Not fine on a live innspireo.com.

Replace before the site goes public, with either

- photography of Innspireo's own placements, venues and training rooms —
  the better answer, because the gallery band currently shows rooms the
  company has no connection to; or
- stock licensed to Innspireo (Unsplash and Pexels are free for commercial
  use; Getty, Adobe Stock and Shutterstock are paid).

The copy around the gallery was written to avoid claiming these rooms as the
client's own. If the images change, that wording can get more specific.

## Swapping them out

Replacing a file in place needs no code change, as long as the aspect ratio
is close. What the layout assumes:

| Slot | Files | Native size |
| --- | --- | --- |
| Home hero slider | `fs-menu-img.jpg`, `h1-slider-img2.jpg`, `h1-slider-img3.jpg` | 1920 wide |
| Inner page mastheads | `h1-img2.jpg`, `h1-img8.jpg`, `h1-slider-img2.jpg`, `h1-slider-img3.jpg` | 1920 wide |
| "What we do" pair | `h1-img4.jpg` (tall), `h1-img1.jpg` (inset) | 3:4 portrait |
| Gallery strip | `h1-gallery-img1…5` | 600 wide, alternating 6:7 and 6:5 |
| Numbers band | `h1-testtimonials-bc-img.jpg` | 1920 wide, must be dark |
| The two doors | `link-bg-vertical.jpg`, `quote-bg-vertical.jpg` | 828×1064, must be dark |
| Intro ornament | `h1-icon-img.png` | 248×88, transparent |

**Contrast does not depend on the photograph.** Every band that prints type
over an image sits under a wash heavy enough to bound the result on its own —
the arithmetic is in `hero.tsx`, `page-hero.tsx` and the numbers band in
`fidalgo-sections.tsx`. You can swap any frame without re-measuring. What you
cannot do is lower a wash opacity, which is what those bounds rest on.

Unused here, kept for pages that may want them: `events-img*`, `dd-menu-img*`,
`h1-img3/5/6/7/9/10`, `testimonials-img1`, `h1-testimonials-img2/3`.

`../hero-hospitality.jpg` is also now unreferenced — it was the single
photograph the site ran on before this set arrived. It has been left in place
deliberately rather than deleted, because unlike everything in this folder it
may be the client's own picture and is the one image here that could survive
to launch.
