// sidebar toggle variables
const menuToggler = document.querySelector('.menu-toggler');
const sideBar = document.querySelector('.side-bar');

// page navigation variables
const navItemLinks = document.querySelectorAll('.nav li a');
const pages = document.querySelectorAll('.page');
function applyTheme(light) {
  document.body.classList.toggle('light-mode', light);
  const label = light ? 'Dark mode' : 'Light mode';
  document.querySelectorAll('.theme-toggle').forEach(button => {
    button.setAttribute('aria-label', label);
    button.querySelector('.theme-icon').textContent = light ? '☾' : '☀';
  });
  document.querySelector('.theme-text').textContent = label;
}

try { applyTheme(localStorage.getItem('theme') === 'light'); }
catch { applyTheme(false); }
document.querySelectorAll('.theme-toggle').forEach(button => {
  button.addEventListener('click', () => {
    const light = !document.body.classList.contains('light-mode');
    applyTheme(light);
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); }
    catch { /* Theme still works when storage is blocked. */ }
  });
});

function showMenu(open) {
  sideBar.classList.toggle('active', open);
  menuToggler.setAttribute('aria-expanded', String(open));
}
menuToggler.addEventListener('click', () => showMenu(!sideBar.classList.contains('active')));
document.addEventListener('click', e => {
  if (!menuToggler.contains(e.target) && !sideBar.contains(e.target)) showMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') showMenu(false);
});

function navigate() {
  const current = [...navItemLinks].find(link => link.hash === location.hash) || navItemLinks[0];
  for (const link of navItemLinks) {
    link.classList.toggle('active', link === current);
    if (link === current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  for (const page of pages) {
    const active = page.classList.contains(current.hash.slice(1));
    page.classList.toggle('active', active);
    page.inert = !active;
    if (active) {
      page.scrollTop = 0;
      page.focus({preventScroll:true});
    }
  }
  showMenu(false);
}
window.addEventListener('hashchange', navigate);
navItemLinks.forEach(link => link.addEventListener('click', () => showMenu(false)));
navigate();

const search = document.querySelector('.search input');
const groups = document.querySelectorAll('.topics button');
const cards = document.querySelectorAll('[data-group]');
const featured = document.querySelector('.portfolio-items-group');
let group = 'All';

function filterProjects() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  for (const card of cards) {
    card.hidden = (group !== 'All' && group !== card.dataset.group) ||
      !card.textContent.toLowerCase().includes(query);
    if (!card.hidden) count++;
  }
  featured.hidden = !featured.querySelector('[data-group]:not([hidden])');
  document.querySelector('.search output').textContent = count + (count === 1 ? ' project' : ' projects');
  document.querySelector('.empty').hidden = count !== 0;
  groups.forEach(button => button.setAttribute('aria-pressed', String(button.textContent === group)));
}
groups.forEach(button => button.addEventListener('click', () => {
  group = button.textContent;
  filterProjects();
}));
search.addEventListener('input', filterProjects);
document.querySelector('.empty button').addEventListener('click', () => {
  group = 'All';
  search.value = '';
  filterProjects();
  search.focus();
});
filterProjects();
