# web-motion-recipes

**[Español](README.es.md)** · [Gallery](https://soylepanke.github.io/web-motion-recipes/) · [Roadmap](ROADMAP.md)

14 copy-paste web animations with a motion designer’s timing. Native CSS first, JavaScript only when it earns its place, and every recipe respects reduced motion with a real alternative.

**The gap it fills.** Most animation snippets online get the code right and the motion wrong: linear or default `ease` curves, durations picked at random, nothing for people who turn motion off. These recipes are built on shared curves and durations from [motion-tokens](https://github.com/soylepanke/motion-tokens), and each one says when to use it, when not to, which browsers support it and what happens when they don’t.

<p align="center"><img src="docs/preview.webp" alt="Five recipes in motion: text reveal, page transition, SVG path drawing, clip-path reveal and infinite marquee" width="100%"></p>

**[Open the gallery →](https://soylepanke.github.io/web-motion-recipes/)** Every recipe running live.

## Use a recipe in under a minute

1. Open the recipe folder, for example [`recipes/marquee`](recipes/marquee).
2. Copy its `style.css` (and `script.js` if there is one) and the markup from its README.
3. Link the tokens once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

No build step, no package. Each `index.html` also opens straight from disk.

## Recipes

| Recipe | Technique | JavaScript |
| --- | --- | --- |
| [Text reveal](recipes/text-reveal) | GSAP SplitText, masks, token curves | GSAP |
| [Infinite marquee](recipes/marquee) | CSS animation, pause on hover/focus | Pause button only |
| [Layered parallax](recipes/layered-parallax) | Scroll-driven `view-timeline` | — |
| [Magnetic button](recipes/magnetic-button) | Pointer pull + CSS spring `linear()` | Pointer position |
| [Custom cursor](recipes/custom-cursor) | Trailing ring, labels, mouse only | Yes |
| [Clip-path image reveal](recipes/clip-path-reveal) | Scroll-driven `clip-path` + counter-zoom | — |
| [Animated counter](recipes/counter) | `Intl.NumberFormat`, no layout shift | Yes |
| [Staggered cards](recipes/staggered-cards) | Diagonal wave from the real grid | In-view + order |
| [Pinned section](recipes/pinned-progress) | `position: sticky` + scroll-driven steps | — |
| [Page transition](recipes/page-transition) | View Transitions API, back button works | DOM swap |
| [SVG path drawing](recipes/svg-path-draw) | `pathLength="1"` + `stroke-dashoffset` | — |
| [Horizontal scroll](recipes/horizontal-scroll) | Scroll-driven track, swipe fallback | — |
| [Popover entry and exit](recipes/popover-entry) | `popover` + `@starting-style` | — |
| [Reading progress bar](recipes/scroll-progress) | `animation-timeline: scroll()` | — |

## Rules every recipe follows

- **Reduced motion is a design, not an off switch.** A fade instead of a slide, a still scene instead of parallax, a native swipe row instead of a pinned track.
- **Only `transform`, `opacity`, `filter` and `clip-path` are animated**, so the browser can composite them. The one exception (SVG `stroke-dashoffset`) is documented in its recipe.
- **Curves and durations come from tokens**: `--ease-enter` for arrivals, `--ease-exit` and shorter durations for exits, `--ease-move` for travel, springs for things a hand can grab.
- **Content never depends on the animation.** Without JavaScript or without support, the content is there.
- **Nothing flashes** more than three times per second.

`npm test` (or `node scripts/check.mjs`) checks all of this on every push: required files and README sections, reduced-motion handling, that every token used exists in motion-tokens, and that keyframes and transitions only touch allowed properties.

## Browser support

Each recipe README has its own support notes and fallback. The newest features used here:

| Feature | Chrome / Edge | Firefox | Safari |
| --- | --- | --- | --- |
| Scroll-driven animations | 115 | 159 | 26 |
| View Transitions (same document) | 111 | 144 | 18 |
| `@starting-style` | 117 | 129 | 17.5 |
| CSS `linear()` (springs) | 113 | 112 | 17.2 |

Checked on MDN and the web-features explorer on 30 November 2026.

## About GSAP

Only [Text reveal](recipes/text-reveal) uses GSAP (3.15.1, with SplitText and CustomEase, loaded from jsDelivr). Since April 2025, GSAP and all its plugins are free, including for commercial use, under the **GSAP Standard “No Charge” License** from Webflow. It is not an open-source license: GSAP stays under its own terms (for example, it cannot be used in tools that compete with Webflow’s visual animation builder). The MIT license of this repository covers only the code written here. Read the terms at [gsap.com/standard-license](https://gsap.com/standard-license/).

## Part of a motion toolkit

- [motion-tokens](https://github.com/soylepanke/motion-tokens) — the easings, durations and springs used here
- **web-motion-recipes** — copy-paste web animations (this repo)
- [ae-expressions](https://github.com/soylepanke/ae-expressions) — After Effects expressions and scripts
- [remotion-motion-kit](https://github.com/soylepanke/remotion-motion-kit) — motion graphics templates in code
- [motion-delivery](https://github.com/soylepanke/motion-delivery) — export video for web and social without losing quality

## Contributing

New recipes, fixes and browser reports are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [roadmap](ROADMAP.md).

## Credits

Made by Juan Carlos · [lepanke.com](https://lepanke.com) · [MIT License](LICENSE). Fonts in the demos: Bricolage Grotesque, Inter and JetBrains Mono (SIL Open Font License), from Google Fonts. All artwork is made with CSS and SVG in this repo.
