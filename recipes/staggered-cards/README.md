# Staggered cards

A grid that enters as one diagonal wave from the top-left corner. The delay comes from each card’s real row and column, so the wave keeps its shape with any number of columns.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/staggered-cards/)** · [All recipes](../../README.md)

## Use it

Copy `style.css` and `script.js`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<ul class="stagger" data-stagger>
  <li>…</li>
  <li>…</li>
</ul>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Feature grids, project lists and pricing tables entering the screen.
- The first view of a collection.

## When not to

- Long lists and infinite scroll: people wait for items that should already be there.
- Content people come back to often (the wave gets old fast); run it once.

## Browser support

Any modern browser. Cards are hidden only under `@media (scripting: enabled)`.

**Fallback:** Where that media query or JavaScript is not available, the cards are simply visible.

## Reduced motion

No travel, a shorter fade and a shorter beat between cards.

## Tokens

`--ease-enter`, `--ease-standard`, `--duration-slower`, `--duration-slow`, `--duration-base`.

## Why JavaScript

Only to detect when the grid enters the screen and to give each card its place in the wave. The motion is CSS transitions.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
