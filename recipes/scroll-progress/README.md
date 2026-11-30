# Reading progress bar

A bar at the top of the page that fills as you read. Three lines of CSS on the root scroll.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/scroll-progress/)** · [All recipes](../../README.md)

## Use it

Copy `style.css`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<div class="progress" aria-hidden="true"></div>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Long articles, documentation and case studies.

## When not to

- Short pages (the bar jumps from empty to full).
- Pages with infinite scroll.

## Browser support

CSS scroll-driven animations (`animation-timeline`): Chrome and Edge 115+, Firefox 159+, Safari 26+. Baseline since October 2026.

**Fallback:** The bar stays hidden.

## Reduced motion

Kept: it does not move on its own, it mirrors the scroll the reader is already doing.

## Tokens

None: scroll-linked.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
