# Animated counter

Numbers that count up the first time they come into view, formatted for the page language, with no layout shift.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/counter/)** · [All recipes](../../README.md)

## Use it

Copy `style.css` and `script.js`, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<span class="counter" data-to="98.6" data-decimals="1" data-suffix="%">98.6%</span>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Key figures on landing pages and reports (three or four, not twenty).

## When not to

- Data people compare or copy: animated numbers are slower to read.
- Values that update live.
- Small numbers (counting to 7 adds nothing).

## Browser support

Any modern browser (`Intl.NumberFormat`, `IntersectionObserver`).

**Fallback:** The final value is written in the HTML, so it is correct without JavaScript.

## Reduced motion

The final number is shown straight away.

## Tokens

`--ease-enter` and `--duration-cinematic` (× 1.5), read from CSS by the script.

## Why JavaScript

CSS cannot format numbers with thousand separators and decimals for every locale. Tabular figures and a reserved width keep the layout still.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
