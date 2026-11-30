// Magnetic button: <a class="magnetic" data-magnetic="0.35">…</a>
// data-magnetic = how much of the pointer offset the button follows (0–1).
// Only for a real mouse or trackpad, and only when motion is welcome.

const RADIUS = 90; // px around the button where the pull starts

const canHover = matchMedia('(hover: hover) and (pointer: fine)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const buttons = [...document.querySelectorAll('[data-magnetic]')];

let frame = 0;
let pointer = null;

// Where the button sits at rest. offsetLeft/offsetTop ignore transforms, so the
// pull itself (or a spring still settling) never shifts the centre we measure from.
function restRect(el) {
  let x = 0;
  let y = 0;
  for (let n = el; n; n = n.offsetParent) {
    x += n.offsetLeft;
    y += n.offsetTop;
  }
  return { left: x - scrollX, top: y - scrollY, width: el.offsetWidth, height: el.offsetHeight };
}

function setPull(el, x, y) {
  el.style.setProperty('--mx', `${x}px`);
  el.style.setProperty('--my', `${y}px`);
}

function update() {
  frame = 0;
  for (const el of buttons) {
    const r = restRect(el);
    const strength = parseFloat(el.dataset.magnetic) || 0.3;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = pointer.x - cx;
    const dy = pointer.y - cy;
    // inside the button's box grown by RADIUS
    const near = Math.abs(dx) < r.width / 2 + RADIUS && Math.abs(dy) < r.height / 2 + RADIUS;

    el.classList.toggle('is-pulled', near);
    setPull(el, near ? dx * strength : 0, near ? dy * strength : 0);
  }
}

function onMove(event) {
  pointer = { x: event.clientX, y: event.clientY };
  if (!frame) frame = requestAnimationFrame(update); // at most once per frame
}

function release() {
  for (const el of buttons) {
    el.classList.remove('is-pulled');
    setPull(el, 0, 0);
  }
}

function sync() {
  if (canHover.matches && !reduced.matches) {
    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', release);
  } else {
    removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerleave', release);
    release();
  }
}

canHover.addEventListener('change', sync);
reduced.addEventListener('change', sync);
sync();
