/* ============================================================================
   ALLURITE - GSAP & ADVANCED MOTION ENGINE
   Universal Scroll Animations & Smooth Motion Across All Pages
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Universal Smooth Scrolling (Lenis)
  let lenisInstance = null;
  if (typeof Lenis !== 'undefined') {
    try {
      lenisInstance = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        smooth: true,
        smoothTouch: false,
      });

      function raf(time) {
        lenisInstance.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    } catch (e) {
      console.warn('Lenis scroll init:', e);
    }
  }

  // 2. GSAP Entrance Animations for Hero Elements
  if (typeof gsap !== 'undefined') {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      const tl = gsap.timeline({ defaults: { clearProps: "opacity,transform" } });
      tl.from('.hero-badge', { opacity: 0, y: -15, duration: 0.5 })
        .from('.hero-title', { opacity: 0, y: 20, duration: 0.6 }, '-=0.3')
        .from('.hero-subtitle', { opacity: 0, y: 15, duration: 0.5 }, '-=0.3')
        .from('.hero-actions', { opacity: 0, y: 15, duration: 0.5 }, '-=0.3')
        .from('.hero-visual-wrapper', { opacity: 0, scale: 0.96, duration: 0.6, ease: 'power2.out' }, '-=0.4');
    }
  }

  // 3. Universal Automatic Scroll Reveal for All Cards & Headers Across ALL Pages
  const autoRevealTargets = document.querySelectorAll(
    '.section-header, .glass-card, .service-card, .portfolio-card, .step-card, .testimonial-card, .tech-item, .faq-item'
  );

  autoRevealTargets.forEach((el) => {
    if (!el.classList.contains('reveal-element')) {
      el.classList.add('reveal-element');
    }
  });

  // IntersectionObserver to trigger smooth reveal on scroll
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.08
  });

  document.querySelectorAll('.reveal-element').forEach(el => revealObserver.observe(el));

  // 4. Micro-Interactions: Tilt Effect for Cards
  if (typeof VanillaTilt !== 'undefined') {
    const tiltElements = document.querySelectorAll('.service-card, .portfolio-card, .glass-card');
    if (tiltElements.length > 0) {
      VanillaTilt.init(tiltElements, {
        max: 5,
        speed: 350,
        glare: true,
        'max-glare': 0.08,
      });
    }
  }
});
