# Roadmap

What comes next. Items marked **good first issue** are small and self-contained.

## New recipes

- **Shared-element gallery** with cross-document View Transitions (`@view-transition`), with the same-document recipe as fallback where it is not supported.
- **Accordion** that animates its height with `interpolate-size` / `::details-content`, with an instant fallback where they are not supported.
- **Scroll-snapped story** (full-screen steps) with `scroll-snap` and scroll-driven entrances.
- **Morphing button** (label → spinner → tick) with a spring.
- **Number ticker** (rolling digits) as an alternative to the counter.
- **Text scramble** for short labels.
- **Loading skeleton shimmer** that respects reduced motion (**good first issue**).

## Quality

- **Automated visual checks**: record each recipe headlessly and compare frames, so a regression in timing shows up in CI.
- **Real-device checks** in Safari (iOS and macOS) and Firefox for every recipe, written down in each README.
- **Per-recipe GIF/WebP** previews in the recipe READMEs (**good first issue**).
- **React and Vue wrappers** for the JavaScript recipes, without adding dependencies to the CSS ones.

## Docs

- Spanish versions of the recipe READMEs (**good first issue**).
- A short guide: *choosing between CSS, scroll-driven, View Transitions and GSAP*.

Ideas and requests: [open an issue](https://github.com/soylepanke/web-motion-recipes/issues/new/choose).
