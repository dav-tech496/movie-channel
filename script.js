/* ===== Mobile nav toggle ===== */
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

function setNavOpen(open) {
  if (!mainNav) return;
  if (open) {
    mainNav.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
  } else {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
}

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.contains('open');
  setNavOpen(!isOpen);
});

/* Close nav when a nav link is clicked (mobile) */
mainNav?.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    if (window.innerWidth <= 900) setNavOpen(false);
  });
});

/* Ensure nav resets to closed on resize to desktop */
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) setNavOpen(false);
});

/* Header shadow on scroll */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (!header) return;
  if (window.scrollY > 8) {
    header.style.boxShadow = '0 6px 18px rgba(2,3,7,0.35)';
  } else {
    header.style.boxShadow = 'none';
  }
});
