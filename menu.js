const toggle = document.querySelector('.toggle');
const header = document.querySelector('header');
header.classList.add('interactive');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) setMenu(false);
});
