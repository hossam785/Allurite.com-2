/* ============================================================================
   ALLURITE - MAIN INTERACTIVITY & CORE UTILITIES
   ============================================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons if available
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // --- Header Scrolled State ---
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // --- Mobile Navigation Drawer ---
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  function closeMobileMenu() {
    if (!navMenu) return;
    navMenu.classList.remove('open');
    document.body.classList.remove('menu-open');
    if (mobileToggle) {
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.innerHTML = `<i data-lucide="menu"></i>`;
      if (window.lucide) window.lucide.createIcons();
    }
  }

  function openMobileMenu() {
    if (!navMenu) return;
    navMenu.classList.add('open');
    document.body.classList.add('menu-open');
    if (mobileToggle) {
      mobileToggle.setAttribute('aria-expanded', 'true');
      mobileToggle.innerHTML = `<i data-lucide="x"></i>`;
      if (window.lucide) window.lucide.createIcons();
    }
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close menu when clicking link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });
  }

  // --- FAQ Accordion Logic ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(otherItem => otherItem.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // --- Dynamic Tab Filtering (Tech Stack & Portfolio) ---
  const tabBtns = document.querySelectorAll('.tab-btn');
  const filterableItems = document.querySelectorAll('.tech-item, .portfolio-card, .filter-item');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category');
      
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      filterableItems.forEach(item => {
        const itemCat = item.getAttribute('data-category');
        if (category === 'all' || !itemCat || itemCat === category || itemCat.includes(category)) {
          item.style.display = item.classList.contains('tech-item') ? 'flex' : 'block';
          item.style.opacity = '1';
        } else {
          item.style.display = 'none';
          item.style.opacity = '0';
        }
      });
    });
  });

  // --- Stats Count-Up Animation ---
  const counterElements = document.querySelectorAll('.stat-counter');
  let animatedStats = false;

  function runCounters() {
    counterElements.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target') || '0', 10);
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';
      let current = 0;
      const step = Math.ceil(target / 40);

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        counter.textContent = `${prefix}${current}${suffix}`;
      }, 30);
    });
  }

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animatedStats) {
          animatedStats = true;
          runCounters();
        }
      });
    }, { threshold: 0.2 });
    observer.observe(statsSection);
  }

  // --- Contact Form Handling & Query Parameters ---
  const urlParams = new URLSearchParams(window.location.search);
  const selectedJob = urlParams.get('job');
  const selectedService = urlParams.get('service');
  const serviceSelect = document.getElementById('service');
  const messageInput = document.getElementById('message');

  if (serviceSelect && selectedService) {
    serviceSelect.value = selectedService;
  }
  if (selectedJob && messageInput) {
    messageInput.value = `أود التقديم على وظيفة: ${selectedJob}\n`;
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>جاري الإرسال...</span>`;

        setTimeout(() => {
          submitBtn.innerHTML = `<span>تم الإرسال بنجاح!</span> <i data-lucide="check"></i>`;
          if (window.lucide) window.lucide.createIcons();
          contactForm.reset();

          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            if (window.lucide) window.lucide.createIcons();
          }, 3000);
        }, 1200);
      }
    });
  }
});
