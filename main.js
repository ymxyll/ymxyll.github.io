const themeToggle = document.querySelector('#theme-toggle');
const themeColor = document.querySelector('meta[name="theme-color"]');

const applyTheme = (theme) => {
  const isDark = theme === 'dark';
  const nextLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', nextLabel);
  themeToggle.setAttribute('title', nextLabel);
  themeColor.setAttribute('content', isDark ? '#242424' : '#fdfdfd');
};

applyTheme(document.documentElement.dataset.theme);

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  try {
    localStorage.setItem('theme', nextTheme);
  } catch {}
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const groups = [
    ...document.querySelectorAll('.hero > *, .publications > h2, .publication, .footer > *')
  ];

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -24px'
  });

  groups.forEach((element, index) => {
    element.classList.add('reveal');
    if (element.closest('.hero')) {
      const heroIndex = [...element.parentElement.children].indexOf(element);
      element.style.setProperty('--reveal-delay', `${heroIndex * 55}ms`);
    }
    observer.observe(element);
  });

  document.documentElement.classList.add('reveal-enabled');
}

const cvMenu = document.querySelector('#cv-menu');
const cvToggle = document.querySelector('#cv-toggle');
const cvDropdown = document.querySelector('#cv-dropdown');

if (cvMenu && cvToggle && cvDropdown) {
  let cvOpen = false;
  const cvLinks = [...cvDropdown.querySelectorAll('a')];
  const setCvOpen = (open) => {
    cvOpen = open;
    cvMenu.classList.toggle('is-open', open);
    cvToggle.setAttribute('aria-expanded', String(open));
  };

  cvMenu.addEventListener('mouseenter', () => {
    if (window.matchMedia('(hover: hover)').matches) setCvOpen(true);
  });
  cvMenu.addEventListener('mouseleave', () => setCvOpen(false));
  cvMenu.addEventListener('focusout', () => {
    setTimeout(() => {
      if (!cvMenu.contains(document.activeElement)) setCvOpen(false);
    }, 0);
  });
  cvToggle.addEventListener('click', (event) => {
    const isKeyboard = event.detail === 0;
    const isTouch = window.matchMedia('(hover: none)').matches;
    setCvOpen(isKeyboard || isTouch ? !cvOpen : true);
  });
  cvToggle.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    setCvOpen(true);
    requestAnimationFrame(() => cvLinks[0]?.focus());
  });
  cvMenu.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    setCvOpen(false);
    cvToggle.focus();
  });
  cvLinks.forEach((link) => link.addEventListener('click', () => setCvOpen(false)));
  document.addEventListener('click', (event) => {
    if (!cvMenu.contains(event.target)) setCvOpen(false);
  });
}
