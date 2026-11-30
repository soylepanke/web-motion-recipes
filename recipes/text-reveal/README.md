# Text reveal

Text that rises from behind a mask by lines, words or letters, each piece a beat after the one before.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/text-reveal/)** · [All recipes](../../README.md)

## Use it

Copy `script.js`, `style.css`, the three GSAP scripts and the one-line `reveal-pending` script from `<head>`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<h1 data-reveal="lines">Your headline</h1>
<p data-reveal="words">A paragraph…</p>
<p data-reveal="chars">Word</p>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Hero headlines and section titles, where the reveal sets the rhythm of the page.
- Short text that people read once, on load or when it enters the screen.

## When not to

- Body copy and anything people need to read quickly: a 40-word reveal is a 2-second wait.
- Text that changes often (prices, live data).
- More than one or two reveals on screen at the same time; they compete.

## Browser support

GSAP 3.13+ (SplitText `mask` and `autoSplit`) in any modern browser. GSAP is loaded from jsDelivr.

**Fallback:** Without JavaScript, or if GSAP fails to load, the text is shown normally (a 3-second safety net removes the hiding class).

## Reduced motion

No movement: the text fades in as a whole (`gsap.matchMedia`).

## Tokens

`--ease-enter`, `--duration-slower`, `--duration-slow`, `--duration-base` (read from CSS by the script, so GSAP and CSS share the same curve).

## Why JavaScript

Splitting text into lines that re-flow on resize, with masks and accessible labels, is what SplitText does well. CSS alone cannot find line breaks.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
