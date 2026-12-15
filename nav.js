// Mobile hamburger menu for the sticky header.
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('rdMenuBtn');
  const links = document.getElementById('rdNavLinks');
  const header = document.querySelector('.rd-header');
  if (!btn || !links || !header) return;

  const setOpen = (open, returnFocus = false) => {
    header.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'סגירת תפריט' : 'פתיחת תפריט');
    if (!open && returnFocus) btn.focus();
  };

  btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('is-open')) setOpen(false, true);
  });
  document.addEventListener('click', (e) => {
    if (header.classList.contains('is-open') && !header.contains(e.target)) setOpen(false);
  });
  // Close if the window grows back to desktop width.
  window.matchMedia('(min-width: 641px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
});
