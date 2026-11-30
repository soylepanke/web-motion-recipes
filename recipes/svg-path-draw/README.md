# SVG path drawing

A line that draws itself, ending with a spring pop. `pathLength="1"` makes every path 1 unit long, so there is nothing to measure.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/svg-path-draw/)** · [All recipes](../../README.md)

## Use it

Copy `style.css` (the script is only the demo Replay button), and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<svg viewBox="…">
  <path class="draw__path" pathLength="1" d="…"/>
</svg>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Signatures, diagrams, maps and illustrations that build up.
- One drawing per view.

## When not to

- Icons in UI (they should be there, not arrive).
- Very long or very many paths: the stroke is repainted every frame.

## Browser support

SVG `pathLength` and `stroke-dashoffset` are widely supported. Checked in Chromium; Safari and Firefox still to check by hand.

**Fallback:** Where it fails, the line is simply drawn.

## Reduced motion

The drawing fades in already complete.

## Tokens

`--ease-move`, `--duration-cinematic`, `--duration-slow`, `--spring-bouncy` + `--spring-bouncy-duration`.

## Performance note

Animating `stroke-dashoffset` repaints the stroke on each frame (it is not one of the compositor-only properties). It is one SVG drawn once, so the cost is small.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
