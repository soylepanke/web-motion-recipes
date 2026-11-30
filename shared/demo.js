// Demo page helper (not part of any recipe): hides the top bar when the page
// is shown inside the gallery, which loads it as `index.html?embed`.
if (new URLSearchParams(location.search).has('embed')) {
  document.documentElement.classList.add('is-embed');
}
