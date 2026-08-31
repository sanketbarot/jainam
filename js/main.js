/**
 * JAY AMBE DECORATORS - High Performance Core Engine (js/main.js)
 * Ultra-smooth 60/120 FPS Fast Scrolling, Fast-Order Modal, Interactive Calculator & FAQ Accordions
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Drawer Toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isOpen = navMenu.classList.contains('active');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.innerHTML = isOpen ? '✕' : '☰';
    });

    // Close menu when clicking outside or clicking a nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.innerHTML = '☰';
      });
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.innerHTML = '☰';
      }
    });
  }

  // 2. High-Performance Throttled Scroll Engine via requestAnimationFrame
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  let lastScrollY = window.scrollY;
  let ticking = false;

  function onScroll() {
    lastScrollY = window.scrollY;
    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (lastScrollY > 40) {
          navbar?.classList.add('scrolled');
        } else {
          navbar?.classList.remove('scrolled');
        }

        if (backToTop) {
          if (lastScrollY > 450) {
            backToTop.classList.add('visible');
          } else {
            backToTop.classList.remove('visible');
          }
        }

        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  // 3. Back to Top Click
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 4. Smooth In-Page Anchor Jumping
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId === '' || targetId.startsWith('#!')) return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // 5. Fast Order Quick Modal Engine
  const fastOrderModal = document.getElementById('fastOrderModal');
  const fastOrderTriggers = document.querySelectorAll('.trigger-fast-order');
  const fastOrderClose = document.getElementById('fastOrderClose');
  const fastOrderForm = document.getElementById('fastOrderForm');

  function openFastOrder(presetEvent = '') {
    if (!fastOrderModal) return;
    if (presetEvent && document.getElementById('quickEventSelect')) {
      document.getElementById('quickEventSelect').value = presetEvent;
    }
    fastOrderModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeFastOrder() {
    if (!fastOrderModal) return;
    fastOrderModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  fastOrderTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const preset = btn.getAttribute('data-event') || '';
      openFastOrder(preset);
    });
  });

  if (fastOrderClose) fastOrderClose.addEventListener('click', closeFastOrder);
  if (fastOrderModal) {
    fastOrderModal.addEventListener('click', (e) => {
      if (e.target === fastOrderModal) closeFastOrder();
    });
  }

  if (fastOrderForm) {
    fastOrderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('quickName')?.value.trim() || 'Valued Client';
      const phone = document.getElementById('quickPhone')?.value.trim() || 'Not specified';
      const eventType = document.getElementById('quickEventSelect')?.value || 'Royal Wedding Decoration';
      const date = document.getElementById('quickDate')?.value || 'Upcoming Date';
      const venue = document.getElementById('quickVenue')?.value.trim() || 'Ahmedabad';

      const waText = 
        `⚡ *URGENT FAST ORDER ENQUIRY - Jay Ambe Decorators* ⚡\n\n` +
        `👤 *Name:* ${name}\n` +
        `📞 *Phone:* ${phone}\n` +
        `🎉 *Event:* ${eventType}\n` +
        `📅 *Date:* ${date}\n` +
        `📍 *Venue / Area:* ${venue}\n\n` +
        `_Please reply with available slots and instant quotation._`;

      window.open(`https://wa.me/916358111321?text=${encodeURIComponent(waText)}`, '_blank');
      closeFastOrder();
    });
  }

  // 6. Interactive Decor & Budget Calculator
  const calcScalePills = document.querySelectorAll('[data-calc="scale"]');
  const calcThemePills = document.querySelectorAll('[data-calc="theme"]');
  const calcAddonPills = document.querySelectorAll('[data-calc="addon"]');
  const calcTierName = document.getElementById('calcTierName');
  const calcSummaryDesc = document.getElementById('calcSummaryDesc');
  const calcOrderBtn = document.getElementById('calcOrderBtn');

  let currentScale = 'Grand Wedding (300-700 Guests)';
  let currentTheme = 'Royal Golden & Fresh Flora';
  let selectedAddons = ['Mandap Floral Dome', 'Grand Pathway Tunnel'];

  function updateCalculator() {
    if (!calcTierName || !calcSummaryDesc || !calcOrderBtn) return;

    let tier = 'Royal Heritage Package';
    if (currentScale.includes('Intimate')) {
      tier = 'Silver Classic Package';
    } else if (currentScale.includes('Palace') || selectedAddons.length >= 3) {
      tier = 'Imperial Palace Luxury Package';
    }

    calcTierName.textContent = tier;
    calcSummaryDesc.textContent = `Includes: ${currentScale} with ${currentTheme} aesthetic + ${selectedAddons.join(', ')}.`;

    const calcMsg = 
      `👑 *Custom Package Calculator Enquiry - Jay Ambe Decorators* 👑\n\n` +
      `🏷️ *Recommended Tier:* ${tier}\n` +
      `👥 *Scale:* ${currentScale}\n` +
      `🎨 *Theme Palette:* ${currentTheme}\n` +
      `✨ *Key Add-ons:* ${selectedAddons.join(', ') || 'Standard inclusions'}\n\n` +
      `Please share availability and customized quotation for this configuration.`;

    calcOrderBtn.href = `https://wa.me/916358111321?text=${encodeURIComponent(calcMsg)}`;
  }

  calcScalePills.forEach(pill => {
    pill.addEventListener('click', () => {
      calcScalePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentScale = pill.getAttribute('data-value');
      updateCalculator();
    });
  });

  calcThemePills.forEach(pill => {
    pill.addEventListener('click', () => {
      calcThemePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentTheme = pill.getAttribute('data-value');
      updateCalculator();
    });
  });

  calcAddonPills.forEach(pill => {
    pill.addEventListener('click', () => {
      pill.classList.toggle('active');
      const val = pill.getAttribute('data-value');
      if (pill.classList.contains('active')) {
        if (!selectedAddons.includes(val)) selectedAddons.push(val);
      } else {
        selectedAddons = selectedAddons.filter(item => item !== val);
      }
      updateCalculator();
    });
  });

  // Initialize calculator on page load
  updateCalculator();

  // 7. Interactive FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(faq => faq.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 8. Animated Number Counters on Scroll
  const statNumbers = document.querySelectorAll('.stat-number');
  let animatedStats = false;

  function animateCounters() {
    if (animatedStats) return;
    animatedStats = true;

    statNumbers.forEach(stat => {
      const text = stat.textContent.trim();
      const numMatch = text.match(/\d+/);
      if (numMatch) {
        const targetNum = parseInt(numMatch[0], 10);
        const suffix = text.replace(numMatch[0], '');
        let current = 0;
        const duration = 1800; // ms
        const increment = targetNum / (duration / 25);

        const timer = setInterval(() => {
          current += increment;
          if (current >= targetNum) {
            stat.textContent = targetNum + suffix;
            clearInterval(timer);
          } else {
            stat.textContent = Math.floor(current) + suffix;
          }
        }, 25);
      }
    });
  }

  // 9. Optimized Intersection Observer for Scroll Reveals & Counters
  const observeElements = document.querySelectorAll(
    '.fade-in-up, .speciality-card, .service-card, .why-card, .testimonial-card, .stat-item, .package-card, .faq-item'
  );

  if ('IntersectionObserver' in window) {
    const appearOptions = {
      threshold: 0.08,
      rootMargin: "0px 0px -40px 0px"
    };

    let revealDelay = 0;
    const appearOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, idx * 60);

          if (entry.target.classList.contains('stat-item')) {
            animateCounters();
          }

          observer.unobserve(entry.target);
        }
      });
    }, appearOptions);

    observeElements.forEach(el => {
      appearOnScroll.observe(el);
    });
  } else {
    observeElements.forEach(el => el.classList.add('visible'));
    animateCounters();
  }
});
