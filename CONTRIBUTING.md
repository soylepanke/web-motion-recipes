# Contributing

Thanks for helping. Recipes stay simple on purpose: one folder, no build step, no dependencies unless a recipe really needs one.

## Run it locally

```bash
git clone https://github.com/soylepanke/web-motion-recipes
cd web-motion-recipes
npm run dev     # http://localhost:4174 (Python's built-in server)
npm test        # checks every recipe (Node.js 22+)
```

## Adding a recipe

1. Create `recipes/<name>/` with `index.html`, `style.css`, `script.js` only if needed, and `README.md`.
2. Start from an existing recipe’s `index.html`: same `<head>`, the motion-tokens link and the demo bar.
3. Use tokens for timing (`var(--ease-enter)`, `var(--duration-slow)`, springs). Animate only `transform`, `opacity`, `filter` and `clip-path`; if you must animate something else, add it to `EXCEPTIONS` in `scripts/check.mjs` and explain why in the README.
4. Design the reduced-motion version. Removing the animation is not enough: what does the person see instead?
5. The README needs: Use it, When to use it, When not to, Browser support (with the fallback), Reduced motion and Tokens. Verify support on MDN and write the date.
6. Add a card to the gallery in `index.html` and a row to the README table.
7. `npm test`, then open a pull request with a short clip if you can.

## Commits

[Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `test:`, `chore:`.
