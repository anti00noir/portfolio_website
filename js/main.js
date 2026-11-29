document.documentElement.classList.add('js');

document.getElementById('year').textContent = new Date().getFullYear();

// Palette toggle — color is the default, mono is opt-in and persisted
const themeToggle = document.getElementById('theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const root = document.documentElement;

const applyTheme = (theme, persist = true) => {
  const mono = theme === 'mono';
  if (mono) root.setAttribute('data-theme', 'mono');
  else root.removeAttribute('data-theme');

  if (themeMeta) themeMeta.setAttribute('content', mono ? '#2d2d2d' : '#e6e0d4');

  if (themeToggle) {
    const label = themeToggle.querySelector('.theme-toggle-label');
    const action = mono ? 'Switch to color palette' : 'Switch to monochrome palette';
    themeToggle.setAttribute('aria-pressed', String(mono));
    themeToggle.setAttribute('title', action);
    if (label) label.textContent = mono ? 'Color' : 'Mono';
  }

  if (persist) {
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }
};

let savedTheme = 'color';
try { savedTheme = localStorage.getItem('theme') === 'mono' ? 'mono' : 'color'; } catch (e) {}
applyTheme(savedTheme, false);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    applyTheme(root.getAttribute('data-theme') === 'mono' ? 'color' : 'mono');
  });
}

// Scrollspy — topbar nav ↔ bento tiles carry a data-section attribute
const navLinks = Array.from(document.querySelectorAll('#site-nav a'));
const spyTargets = Array.from(document.querySelectorAll('[data-section]'));

const setActive = (id) => {
  navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
};

if ('IntersectionObserver' in window && spyTargets.length){
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.dataset.section);
    });
  }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });
  spyTargets.forEach(t => spy.observe(t));
}

// Reveal-on-scroll
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length){
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealEls.forEach(el => reveal.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in-view'));
}
