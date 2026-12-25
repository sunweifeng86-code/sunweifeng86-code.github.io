// Keep the section selected in the navigation when switching languages.
const alternate = document.querySelector('.languages a[hreflang]');
function syncSection() {
  alternate.hash = location.hash;
}
syncSection();
window.addEventListener('hashchange', syncSection);
