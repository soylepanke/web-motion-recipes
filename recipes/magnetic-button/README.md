# Magnetic button

A button that leans towards the pointer when it comes close, and springs back when it leaves.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/magnetic-button/)** · [All recipes](../../README.md)

## Use it

Copy `style.css` and `script.js`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<a class="magnetic" href="…" data-magnetic="0.35"><span class="magnetic__label">Start a project</span></a>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- One or two key calls to action on a landing page or portfolio.
- Playful brands where a little physicality fits.

## When not to

- Navigation, forms and dense UI: a moving target is harder to hit.
- Lots of buttons on one screen: the page starts to wobble.
- Touch screens (the script switches itself off there).

## Browser support

Any modern browser. The spring uses CSS `linear()`: Chrome and Edge 113+, Firefox 112+, Safari 17.2+.

**Fallback:** Without `linear()`, the return uses the browser default `ease`. Without JavaScript, the button is a normal button with the hover fill.

## Reduced motion

No pull and no rising fill: the fill simply fades in.

## Tokens

`--spring-bouncy` + `--spring-bouncy-duration` (letting go), `--ease-standard` + `--duration-quick` (following), `--ease-enter` + `--duration-slow` (hover fill).

## Why JavaScript

CSS cannot know where the pointer is. The script only writes two custom properties per frame; CSS does the motion.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
