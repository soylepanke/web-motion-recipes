# Custom cursor

A dot that follows the mouse exactly and a ring that trails behind; links grow the ring, and elements with `data-cursor="View"` show a labelled disc.

**[Live demo](https://soylepanke.github.io/web-motion-recipes/recipes/custom-cursor/)** · [All recipes](../../README.md)

## Use it

Copy `style.css`, `script.js` and the `.cursor` markup, and link [motion-tokens](https://github.com/soylepanke/motion-tokens) once in your page:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css">
```

Markup:

```html
<div class="cursor" aria-hidden="true">
  <div class="cursor__ring"><span class="cursor__label"></span></div>
  <div class="cursor__dot"></div>
</div>
<a href="…" data-cursor="View">Project</a>
```

Colours and fonts use custom properties with fallbacks (`var(--accent, #ff6a3d)`), so the recipe works on its own. Change them to match your design.

## When to use it

- Portfolios, galleries and showcase pages for a mouse.
- Signalling a special action (View, Play, Drag) over media.

## When not to

- Apps, dashboards, forms and anything people use for work: never replace the system cursor where precision matters.
- Touch devices (the script leaves them alone).
- Long text: the blend mode and the trail compete with reading.

## Browser support

Any modern browser with a mouse (`(hover: hover) and (pointer: fine)`).

**Fallback:** On touch screens, or without JavaScript, the normal system cursor is used.

## Reduced motion

The ring sits on the dot (no trail) and states change by fading instead of growing.

## Tokens

`--ease-enter`, `--ease-standard`, `--duration-slow`, `--duration-fast`.

## Why JavaScript

Following the mouse needs its position. The trail is smoothed in a frame-rate independent way, so it feels the same at 60, 120 or 144 Hz.

Browser versions checked on MDN and the web-features explorer on 30 November 2026.
