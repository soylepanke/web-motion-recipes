# Layered parallax

Depth from scroll: while the header scrolls away, each layer is pushed down by its own `--lag`, so far layers drift and near ones keep up.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/layered-parallax/)** · [All recipes](../../README.md)

## Use it

Copy `style.css`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<header class="px-hero">
  <svg class="px-layer" style="--lag: 0.6">…far hills…</svg>
  <svg class="px-layer" style="--lag: 0.15">…near hills…</svg>
</header>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Hero sections and chapter openers with illustrated or photographic layers.
- Storytelling pages where depth supports the content.

## When not to

- Text-heavy sections: moving backgrounds behind reading text are tiring.
- Many parallax blocks in one page; once is a moment, five times is noise.
- Big lags (> 0.8) on large layers: they look stuck and reveal the edges.

## Browser support

CSS scroll-driven animations (`animation-timeline`): Chrome and Edge 115+, Firefox 159+, Safari 26+. Baseline since October 2026.

**Fallback:** Browsers without scroll-driven animations show the same scene standing still.

## Reduced motion

The scene stands still.

## Tokens

None: scroll-linked motion follows the finger, so the timing is the scroll itself.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
