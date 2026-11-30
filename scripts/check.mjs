// Checks every recipe. No dependencies: node scripts/check.mjs
//  - each recipe has index.html, style.css and a README with the required sections
//  - local files referenced by index.html exist
//  - reduced motion is handled
//  - every motion token used exists in motion-tokens
//  - keyframes and transitions only animate compositor-friendly properties
//    (exceptions must be listed below, with the reason in the recipe README)

import { readFile, readdir, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const TOKENS_URL = 'https://cdn.jsdelivr.net/gh/soylepanke/motion-tokens@1/dist/tokens.css';

const ALLOWED = new Set(['transform', 'translate', 'scale', 'rotate', 'opacity', 'filter', 'clip-path', 'offset-distance']);
const DISCRETE = new Set(['display', 'overlay', 'content-visibility']); // allow-discrete helpers, not painted frames
const EXCEPTIONS = { 'svg-path-draw': ['stroke-dashoffset'] };
const README_SECTIONS = ['## Use it', '## When to use it', '## When not to', '## Browser support', '## Reduced motion', '## Tokens'];

const errors = [];
const fail = (recipe, msg) => errors.push(`${recipe}: ${msg}`);
const exists = (p) => access(p).then(() => true, () => false);

const tokensCss = process.env.TOKENS_CSS
  ? await readFile(process.env.TOKENS_CSS, 'utf8')
  : await fetch(TOKENS_URL).then((r) => {
      if (!r.ok) throw new Error(`Could not load ${TOKENS_URL}: ${r.status}`);
      return r.text();
    });
const definedTokens = new Set([...tokensCss.matchAll(/(--(?:ease|duration|spring)-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));

// properties animated by @keyframes and transition declarations
function animatedProperties(css) {
  const props = new Set();
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of clean.matchAll(/@keyframes\s+[\w-]+\s*\{((?:[^{}]*\{[^{}]*\})*[^{}]*)\}/g)) {
    for (const d of m[1].matchAll(/([a-z-]+)\s*:/g)) {
      if (d[1] !== 'animation-timing-function') props.add(d[1]);
    }
  }
  for (const m of clean.matchAll(/(?:^|[;{\s])transition\s*:\s*([^;}]+)/g)) {
    // split on top-level commas only
    let depth = 0;
    let part = '';
    const parts = [];
    for (const ch of m[1]) {
      if (ch === '(') depth++;
      if (ch === ')') depth--;
      if (ch === ',' && depth === 0) { parts.push(part); part = ''; } else part += ch;
    }
    parts.push(part);
    for (const p of parts) {
      const first = p.trim().split(/\s+/)[0];
      if (first && first !== 'none' && first !== 'inherit') props.add(first);
    }
  }
  for (const m of clean.matchAll(/transition-property\s*:\s*([^;}]+)/g)) {
    m[1].split(',').forEach((p) => props.add(p.trim()));
  }
  return props;
}

const recipes = (await readdir(join(root, 'recipes'), { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name);

for (const recipe of recipes) {
  const dir = join(root, 'recipes', recipe);
  for (const f of ['index.html', 'style.css', 'README.md']) {
    if (!(await exists(join(dir, f)))) fail(recipe, `missing ${f}`);
  }
  const html = await readFile(join(dir, 'index.html'), 'utf8').catch(() => '');
  const css = await readFile(join(dir, 'style.css'), 'utf8').catch(() => '');
  const js = await readFile(join(dir, 'script.js'), 'utf8').catch(() => '');
  const readme = await readFile(join(dir, 'README.md'), 'utf8').catch(() => '');

  if (!html.includes(TOKENS_URL)) fail(recipe, 'index.html does not link motion-tokens');
  for (const m of html.matchAll(/(?:src|href)="(?!https?:|#|data:|mailto:)([^"]+)"/g)) {
    const target = join(dir, m[1].split(/[?#]/)[0]);
    if (!(await exists(target.endsWith('/') ? join(target, 'index.html') : target))) fail(recipe, `index.html links a missing file: ${m[1]}`);
  }

  for (const s of README_SECTIONS) if (!readme.includes(s)) fail(recipe, `README is missing "${s}"`);

  if (!/prefers-reduced-motion/.test(css + js)) fail(recipe, 'no prefers-reduced-motion handling in style.css or script.js');

  for (const m of (css + js).matchAll(/--(?:ease|duration|spring)-[a-z0-9-]+/g)) {
    if (!definedTokens.has(m[0])) fail(recipe, `uses ${m[0]}, which motion-tokens does not define`);
  }

  const allowed = new Set([...ALLOWED, ...DISCRETE, ...(EXCEPTIONS[recipe] ?? [])]);
  for (const p of animatedProperties(css)) {
    if (!allowed.has(p)) fail(recipe, `animates "${p}" (only transform, opacity, filter and clip-path, unless documented)`);
  }
}

// the gallery links every recipe
const gallery = await readFile(join(root, 'index.html'), 'utf8');
for (const recipe of recipes) {
  if (!gallery.includes(`recipes/${recipe}/`)) fail('index.html', `gallery does not link ${recipe}`);
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${recipes.length} recipes checked against ${definedTokens.size} motion tokens`);
