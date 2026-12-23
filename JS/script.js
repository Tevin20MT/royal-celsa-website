// Keep the links pinned while the stacked logo scrolls away on narrow screens.
const header = document.querySelector('header');
const navigation = header.querySelector('nav');

function measureNavigation() {
  const stacked = getComputedStyle(header).display !== 'flex';
  const offset = stacked ? Math.max(0, navigation.offsetTop - 8) : 0;
  header.style.setProperty('--header-offset', -offset + 'px');
  document.documentElement.style.setProperty(
    '--navigation-height', header.offsetHeight - offset + 8 + 'px'
  );
}

measureNavigation();
if ('ResizeObserver' in window) {
  const headerObserver = new ResizeObserver(measureNavigation);
  headerObserver.observe(header);
  headerObserver.observe(navigation);
} else {
  window.addEventListener('resize', measureNavigation);
}

const topButton = document.createElement('button');
topButton.type = 'button';
topButton.className = 'back-to-top';
topButton.setAttribute('aria-label', 'Back to top');
topButton.title = 'Back to top';
topButton.innerHTML = `
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M5 11l7-7 7 7M12 4v16"/>
  </svg>`;
document.body.append(topButton);

function updateTopButton() {
  topButton.hidden = window.scrollY < 250;
}

topButton.addEventListener('click', () => {
  document.querySelector('header .logo').focus({ preventScroll: true });
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
});

window.addEventListener('scroll', updateTopButton, { passive: true });
updateTopButton();

// Animate each section once, leaving content visible without JavaScript.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    let order = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.style.setProperty('--delay', Math.min(order++, 4) * 65 + 'ms');
      if (!entry.target.matches(':focus-within')) {
        entry.target.classList.add('reveal');
        entry.target.addEventListener('focusin', () => entry.target.classList.remove('reveal'), { once: true });
      }
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.hero > div, section > h1, figure, .split, .grid article, .gal button')
    .forEach(element => observer.observe(element));
}
