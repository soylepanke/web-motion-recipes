# Infinite marquee

A seamless, endless row of items. Two identical groups move by exactly one group width, so the loop has no seam.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/marquee/)** · [All recipes](../../README.md)

## Use it

Copy `style.css` and, for the pause button, `script.js`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<section class="marquee" aria-label="…">
  <div class="marquee__track">
    <ul class="marquee__group">…items…</ul>
    <ul class="marquee__group" aria-hidden="true">…the same items…</ul>
  </div>
</section>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Client or tool lists, taglines, ambient brand moments.
- Places where the content is decorative or repeated elsewhere.

## When not to

- Essential information: people cannot read moving text at their own pace.
- Next to long-form reading; constant motion pulls the eye.
- When each group is narrower than the container: repeat the items until one group is wider than the screen.

## Browser support

CSS animations, supported everywhere. `mask-image` (soft edges) is decorative.

**Fallback:** Without `mask-image` the edges are simply hard.

## Reduced motion

No autoplay. The row stands still and can be scrolled by hand with snap points; the duplicate group is hidden.

## Tokens

None for the loop itself: a marquee must move at constant speed (`linear`).

## Why JavaScript

Only the pause button. Moving content that lasts more than 5 seconds needs a way to stop it (WCAG 2.2.2). Hover and keyboard focus also pause it, in CSS.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
