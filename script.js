document.documentElement.classList.add('js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const header = document.querySelector('.site-header');
const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const sections = navLinks.map((link) => document.querySelector(link.hash));

const closeMenu = () => {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
};

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !isOpen);
});

// Keep same-page navigation and keyboard focus at the same destination.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = document.getElementById(link.hash.slice(1));
  if (!target) return;

  event.preventDefault();
  closeMenu();
  if (window.location.hash !== link.hash) history.pushState(null, '', link.hash);
  const focusTarget = target.matches('main') ? target : target.querySelector('h1, h2') || target;
  focusTarget.setAttribute('tabindex', '-1');
  focusTarget.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('.nav-wrap')) closeMenu();
});
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('.nav-wrap')) closeMenu();
});
window.matchMedia('(min-width: 641px)').addEventListener('change', closeMenu);

// Choose by document position, so rapid scrolling cannot reorder the active link.
let scrollFrame = 0;
const updateCurrentSection = () => {
  scrollFrame = 0;
  const readingLine = header.getBoundingClientRect().height + window.innerHeight * 0.25;
  let current = -1;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= readingLine) current = index;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};
const queueSectionUpdate = () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateCurrentSection);
};
const syncHeader = () => {
  document.documentElement.style.setProperty('--header-height', `${header.getBoundingClientRect().height}px`);
  queueSectionUpdate();
};
if ('ResizeObserver' in window) {
  new ResizeObserver(syncHeader).observe(header);
}
window.addEventListener('scroll', queueSectionUpdate, { passive: true });
window.addEventListener('resize', syncHeader);
window.addEventListener('load', syncHeader);
window.addEventListener('hashchange', queueSectionUpdate);
if (document.fonts) document.fonts.ready.then(syncHeader);
syncHeader();

const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
if (navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('ploynitipiyaroj@gmail.com');
      copyStatus.textContent = 'Email address copied.';
    } catch {
      copyStatus.textContent = 'Select the email address above to copy it.';
    }
  });
}
document.querySelector('#year').textContent = new Date().getFullYear();
