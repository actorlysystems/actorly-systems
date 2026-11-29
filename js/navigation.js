/**
 * Actorly Systems — Accessible Navigation & Mobile Drawer
 */
export function initNavigation() {
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Desktop Dropdowns
  const navItems = document.querySelectorAll('.nav-item[data-dropdown]');
  let closeTimer = null;

  const closeAllDropdowns = (exceptItem = null) => {
    navItems.forEach((item) => {
      if (item === exceptItem) return;
      const trigger = item.querySelector('.nav-trigger');
      const panel = item.querySelector('.nav-dropdown');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
      if (panel) panel.classList.remove('is-open');
    });
  };

  navItems.forEach((item) => {
    const trigger = item.querySelector('.nav-trigger');
    const panel = item.querySelector('.nav-dropdown');
    if (!trigger || !panel) return;

    const open = () => {
      clearTimeout(closeTimer);
      closeAllDropdowns(item);
      trigger.setAttribute('aria-expanded', 'true');
      panel.classList.add('is-open');
    };

    const scheduleClose = () => {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        trigger.setAttribute('aria-expanded', 'false');
        panel.classList.remove('is-open');
      }, 140);
    };

    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', scheduleClose);

    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        trigger.setAttribute('aria-expanded', 'false');
        panel.classList.remove('is-open');
      } else {
        open();
      }
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllDropdowns();
        trigger.focus();
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item[data-dropdown]')) {
      closeAllDropdowns();
    }
  });

  // Mobile Drawer
  const menuBtn = document.querySelector('[data-mobile-open]');
  const closeBtn = document.querySelector('[data-mobile-close]');
  const drawer = document.getElementById('mobile-drawer');

  if (menuBtn && drawer) {
    const setDrawer = (open) => {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) {
        closeBtn.focus();
      } else if (!open) {
        menuBtn.focus();
      }
    };

    menuBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));

    drawer.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setDrawer(false);
    });
  }
}
