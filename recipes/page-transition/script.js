// Page transition with the View Transitions API (same document).
// The URL hash is the "page" (#dune = detail, empty = list), so links,
// reload and the browser's back button all work.

const list = document.querySelector('[data-view="list"]');
const detail = document.querySelector('[data-view="detail"]');
const hero = detail.querySelector('.pt-hero');
const title = detail.querySelector('.pt-title');
const body = detail.querySelector('.pt-body');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

const cardFor = (id) => list.querySelector(`[data-id="${CSS.escape(id)}"]`);

// Name the two pieces that should morph. Names must be unique on the page,
// so they are set only on the card that is moving and on the detail page.
function name(id) {
  document.querySelectorAll('[style*="view-transition-name"]').forEach((el) => (el.style.viewTransitionName = ''));
  if (!id || reduced.matches) return;
  const card = cardFor(id);
  if (!card) return;
  const visible = !detail.hidden;
  (visible ? hero : card.querySelector('.pt-art')).style.viewTransitionName = 'pt-image';
  (visible ? title : card.querySelector('.pt-name')).style.viewTransitionName = 'pt-title';
  if (visible) body.style.viewTransitionName = 'pt-body';
}

function render(id) {
  const card = id && cardFor(id);
  list.hidden = !!card;
  detail.hidden = !card;
  if (card) {
    hero.className = `pt-art pt-hero ${card.querySelector('.pt-art').className.match(/pt-art--\w+/)[0]}`;
    title.textContent = card.querySelector('.pt-name').textContent;
  }
}

let current = location.hash.slice(1);
render(current);

function go(id) {
  const from = current;
  current = id;
  if (!document.startViewTransition) {
    render(id); // no support: the page simply changes
    return;
  }
  const moving = id || from; // the project that is opening or closing
  name(moving); // old state
  const transition = document.startViewTransition(() => {
    render(id);
    name(moving); // new state
  });
  transition.finished.finally(() => name(null));
}

addEventListener('hashchange', () => go(location.hash.slice(1)));

// After going back to the list, return focus to the card that was open.
detail.querySelector('.pt-back').addEventListener('click', (e) => {
  e.preventDefault();
  const id = current;
  history.pushState(null, '', location.pathname + location.search);
  go('');
  cardFor(id)?.focus();
});
