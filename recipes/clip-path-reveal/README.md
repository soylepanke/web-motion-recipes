# Clip-path image reveal

The frame is wiped open with `clip-path` while the picture inside settles from a slight zoom, driven by scroll. Three variants: up, side and iris.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/clip-path-reveal/)** · [All recipes](../../README.md)

## Use it

Copy `style.css`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<div class="reveal reveal--up">
  <img class="reveal__media" src="…" alt="…">
</div>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Editorial pages, case studies and galleries.
- Large images that deserve an entrance.

## When not to

- Thumbnails in a dense grid: dozens of wipes at once feel busy.
- Images that carry key information above the fold (they start hidden while scrolling in).

## Browser support

CSS scroll-driven animations (`animation-timeline`): Chrome and Edge 115+, Firefox 159+, Safari 26+. Baseline since October 2026. `clip-path` itself is supported everywhere.

**Fallback:** Without scroll-driven animations the images are simply visible.

## Reduced motion

The images are simply visible.

## Tokens

`--ease-move` (applied to the scroll progress).

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
