/**
 * Actorly Systems — Controlled Animations (GSAP + ScrollTrigger + Reduced Motion)
 */
export function initAnimations() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('[data-reveal]');

  if (prefersReduced) {
    reveals.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-enhanced');

  // Top hairline scroll progress bar
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progressBar);

  if (window.gsap && window.ScrollTrigger) {
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    // Scroll progress bar
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.15
      }
    });

    // Hero immediate stagger (above-the-fold)
    const heroEls = document.querySelectorAll('[data-hero-stagger]');
    if (heroEls.length) {
      gsap.fromTo(
        heroEls,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );
    }

    // Hero SVG nodes entrance
    const heroNodes = document.querySelectorAll('.hero-node');
    if (heroNodes.length) {
      gsap.fromTo(
        heroNodes,
        { opacity: 0, scale: 0.94, transformOrigin: 'center center' },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: 0.25,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform'
        }
      );
    }

    // Vertical timeline scroll-scrub fill
    const timelineFill = document.querySelector('.timeline__fill');
    const timeline = document.querySelector('.timeline');
    if (timelineFill && timeline) {
      gsap.to(timelineFill, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 75%',
          end: 'bottom 70%',
          scrub: 0.3
        }
      });
    }

    // Staggered grid & list groups
    const staggerContainers = document.querySelectorAll(
      '.grid-2, .grid-3, .process-steps, .editorial-list, .timeline'
    );
    const handled = new Set();

    staggerContainers.forEach((container) => {
      const items = [...container.querySelectorAll(':scope > [data-reveal]')];
      if (!items.length) return;
      items.forEach((item) => handled.add(item));

      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: container,
          start: 'top 86%',
          once: true
        }
      });
    });

    // Remaining standalone [data-reveal] elements
    reveals.forEach((el) => {
      if (handled.has(el)) return;
      const delay = Number(el.dataset.delay || 0);
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      });
    });

    // Subtle desktop parallax on visual containers
    if (window.matchMedia('(min-width: 900px)').matches) {
      document.querySelectorAll('[data-parallax]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: -14 },
          {
            y: 18,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6
            }
          }
        );
      });
    }
  } else if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Subtle magnetic button on desktop fine pointers
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.btn-magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }
}
