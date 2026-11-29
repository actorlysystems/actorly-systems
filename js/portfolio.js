/**
 * Actorly Systems — Portfolio Category Filtering with Smooth Transitions
 */
export function initPortfolioFilters() {
  const filterBar = document.querySelector('[data-portfolio-filters]');
  const cards = document.querySelectorAll('[data-project-card]');
  if (!filterBar || !cards.length) return;

  const buttons = filterBar.querySelectorAll('[data-filter]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('btn--primary', isActive);
        b.classList.toggle('btn--secondary', !isActive);
        b.setAttribute('aria-pressed', String(isActive));
      });

      cards.forEach((card) => {
        const category = card.dataset.category || '';
        const show = target === 'all' || category.split(',').includes(target);
        card.classList.remove('is-filtering-in');
        card.hidden = !show;
        if (show) {
          void card.offsetWidth;
          card.classList.add('is-filtering-in');
        }
      });
    });
  });
}
