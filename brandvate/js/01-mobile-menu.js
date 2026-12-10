// Mobile navigation toggle (the only behaviour kept from the old theme/scroll script).
(() => {
  const menuToggle = document.getElementById('menuToggle');
  const siteHeader = document.querySelector('.site-header');
  if (!menuToggle || !siteHeader) return;
  const setMenu = open => {
    siteHeader.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  };
  menuToggle.addEventListener('click', () => setMenu(!siteHeader.classList.contains('menu-open')));
})();
