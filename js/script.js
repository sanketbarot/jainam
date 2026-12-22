/**
 * Jay Ambe Decorators — Interactive JavaScript
 * Includes: Mozar-style Launching Preloader, Sticky Navbar & Scrollspy,
 * Mobile Drawer, Gallery Filtering, Lightbox with Next/Prev,
 * WhatsApp Enquiry Generator, 3D Tilt, Petals, Echo Headings & Carousel.
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- 0. Launching Preloader (Light Sweep + Logo + 1-by-1 Text + Orbit Rings) ---
  const introPreloader = document.getElementById('introPreloader');
  const preloaderTitle = document.getElementById('preloaderTitle');
  const preloaderSkipBtn = document.getElementById('preloaderSkipBtn');

  const finishPreloader = () => {
    if (!introPreloader || introPreloader.classList.contains('is-done')) return;
    introPreloader.classList.add('is-done');
    document.body.classList.remove('is-preload');
    document.body.classList.add('site-ready');
    setTimeout(() => {
      introPreloader.style.display = 'none';
    }, 1000);
  };

  if (introPreloader && preloaderTitle) {
    if (prefersReducedMotion) {
      finishPreloader();
    } else {
      const brandWords = ['JAY', 'AMBE', 'DECORATORS'];
      let charIndex = 0;
      const baseDelay = 0.65;
      const stepDelay = 0.065;

      brandWords.forEach((word) => {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'preloader-word';

        Array.from(word).forEach((char) => {
          const charSpan = document.createElement('span');
          charSpan.className = 'preloader-char';
          charSpan.textContent = char;
          charSpan.style.setProperty('--char-delay', `${(baseDelay + charIndex * stepDelay).toFixed(3)}s`);
          wordSpan.appendChild(charSpan);
          charIndex++;
        });

        preloaderTitle.appendChild(wordSpan);
      });

      const preloaderPercent = document.getElementById('preloaderPercent');
      if (preloaderPercent) {
        const totalDur = 3300;
        const startTs = performance.now();
        const tickPercent = (now) => {
          if (introPreloader.classList.contains('is-done')) return;
          const pct = Math.min(Math.round(((now - startTs) / totalDur) * 100), 100);
          preloaderPercent.textContent = `${pct}%`;
          if (pct < 100) requestAnimationFrame(tickPercent);
        };
        requestAnimationFrame(tickPercent);
      }

      const preloaderTimer = setTimeout(finishPreloader, 3550);

      if (preloaderSkipBtn) {
        preloaderSkipBtn.addEventListener('click', () => {
          clearTimeout(preloaderTimer);
          finishPreloader();
        });
      }
    }
  } else {
    document.body.classList.remove('is-preload');
    document.body.classList.add('site-ready');
  }

  // --- 1. Sticky Navbar, Scroll Progress Bar, Scrollspy & Back to Top ---
  const header = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTop');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  const sections = document.querySelectorAll('section[id]');

  let sectionOffsets = [];
  const cacheSectionOffsets = () => {
    sectionOffsets = Array.from(sections).map(sec => ({
      id: sec.getAttribute('id'),
      top: sec.offsetTop - 140
    }));
  };
  cacheSectionOffsets();
  window.addEventListener('resize', cacheSectionOffsets, { passive: true });

  let scrollTicking = false;
  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 50);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 400);
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    let currentSectionId = 'hero';
    for (let i = 0; i < sectionOffsets.length; i++) {
      if (scrollY >= sectionOffsets[i].top) {
        currentSectionId = sectionOffsets[i].id;
      }
    }
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
    });

    scrollTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(handleScroll);
      scrollTicking = true;
    }
  }, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- 2. Mobile Menu Drawer Navigation ---
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  const mobileBackdrop = document.getElementById('mobileNavBackdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const openMobileMenu = () => {
    mobileDrawer.classList.add('open');
    mobileBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    mobileDrawer.classList.remove('open');
    mobileBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openMobileMenu);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeMobileMenu);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // --- 3. Gallery Filtering ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  let activeFilter = 'all';

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      activeFilter = btn.getAttribute('data-filter');

      let visibleIdx = 0;
      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        item.classList.remove('is-filtering-in');
        if (activeFilter === 'all' || itemCategory === activeFilter || itemCategory.includes(activeFilter)) {
          item.style.display = 'block';
          item.classList.remove('hidden');
          item.style.animationDelay = `${Math.min(visibleIdx * 0.04, 0.35)}s`;
          void item.offsetWidth;
          item.classList.add('is-filtering-in');
          visibleIdx++;
        } else {
          item.style.display = 'none';
          item.classList.add('hidden');
        }
      });
    });
  });

  // --- 4. Lightbox Modal with Next / Previous Controls ---
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentVisibleItems = [];
  let currentIndex = 0;

  const updateVisibleGalleryItems = () => {
    currentVisibleItems = Array.from(galleryItems).filter(item => {
      return item.style.display !== 'none' && !item.classList.contains('hidden');
    });
  };

  const openLightbox = (index) => {
    updateVisibleGalleryItems();
    if (currentVisibleItems.length === 0) return;

    currentIndex = index;
    const currentItem = currentVisibleItems[currentIndex];
    const imgEl = currentItem.querySelector('.gallery-img');
    const titleEl = currentItem.querySelector('.gallery-item-title');
    const catEl = currentItem.querySelector('.gallery-cat-badge');

    lightboxImg.src = imgEl.src;
    lightboxImg.alt = imgEl.alt || 'Jay Ambe Decorators Setup';
    lightboxTitle.textContent = titleEl ? titleEl.textContent : 'Decoration Setup';
    lightboxCategory.textContent = catEl ? catEl.textContent : '';

    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  const showNextImage = () => {
    if (currentVisibleItems.length === 0) return;
    currentIndex = (currentIndex + 1) % currentVisibleItems.length;
    openLightbox(currentIndex);
  };

  const showPrevImage = () => {
    if (currentVisibleItems.length === 0) return;
    currentIndex = (currentIndex - 1 + currentVisibleItems.length) % currentVisibleItems.length;
    openLightbox(currentIndex);
  };

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      updateVisibleGalleryItems();
      const itemIndex = currentVisibleItems.indexOf(item);
      if (itemIndex !== -1) {
        openLightbox(itemIndex);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', (e) => { e.stopPropagation(); showNextImage(); });
  if (lightboxPrev) lightboxPrev.addEventListener('click', (e) => { e.stopPropagation(); showPrevImage(); });

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });

  // --- 5. WhatsApp Enquiry Form Handler ---
  const enquiryForm = document.getElementById('enquiryForm');
  const targetWhatsAppNumber = '916358111321';

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullName = document.getElementById('fullName').value.trim();
      const phoneNum = document.getElementById('phoneNum').value.trim();
      const eventType = document.getElementById('eventType').value;
      const eventDate = document.getElementById('eventDate').value;
      const venueLocation = document.getElementById('venueLocation').value.trim() || 'Not Specified';
      const userMessage = document.getElementById('userMessage').value.trim() || 'Interested in complete decoration package';

      if (!fullName || !phoneNum || !eventType) {
        alert('Please enter your full name, mobile number, and select an event type.');
        return;
      }

      let msg = `🌸 *New Decoration Enquiry — Jay Ambe Decorators*\n\n`;
      msg += `👤 *Client Name:* ${fullName}\n`;
      msg += `📞 *Phone Number:* ${phoneNum}\n`;
      msg += `🎉 *Event Type:* ${eventType}\n`;
      if (eventDate) msg += `📅 *Event Date:* ${eventDate}\n`;
      msg += `📍 *Venue / Location:* ${venueLocation}\n`;
      msg += `📝 *Decoration Requirement:*\n${userMessage}\n\n`;
      msg += `✨ _Hello Jay Ambe Decorators, I would like to get a quote and discuss the decoration setup._`;

      const encodedMsg = encodeURIComponent(msg);
      const whatsappUrl = `https://wa.me/${targetWhatsAppNumber}?text=${encodedMsg}`;

      window.open(whatsappUrl, '_blank');
    });
  }

  // --- 6. Hero Ambient Golden Particles ---
  const heroParticles = document.getElementById('heroParticles');
  if (heroParticles && !prefersReducedMotion) {
    const particleCount = window.innerWidth < 768 ? 12 : 22;
    for (let i = 0; i < particleCount; i++) {
      const p = document.createElement('span');
      p.className = 'hero-particle';
      const size = (Math.random() * 4 + 3).toFixed(1);
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      p.style.setProperty('--p-duration', `${(Math.random() * 8 + 8).toFixed(1)}s`);
      p.style.setProperty('--p-delay', `${(Math.random() * 8).toFixed(1)}s`);
      p.style.setProperty('--p-drift', `${((Math.random() - 0.5) * 80).toFixed(0)}px`);
      p.style.setProperty('--p-opacity', (Math.random() * 0.45 + 0.35).toFixed(2));
      heroParticles.appendChild(p);
    }
  }

  // --- 6b. Depth-of-Field Floating Floral Petals ---
  const floatingPetals = document.getElementById('floatingPetals');
  if (floatingPetals && !prefersReducedMotion) {
    const petalCount = window.innerWidth < 768 ? 7 : 12;
    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement('span');
      petal.className = 'floating-petal';
      const isForeground = i % 3 === 0;
      const w = isForeground ? (Math.random() * 10 + 16) : (Math.random() * 8 + 8);
      const h = w * 0.65;
      petal.style.width = `${w.toFixed(1)}px`;
      petal.style.height = `${h.toFixed(1)}px`;
      petal.style.left = `${(Math.random() * 96 + 2).toFixed(1)}%`;
      petal.style.setProperty('--petal-dur', `${(Math.random() * 6 + 9).toFixed(1)}s`);
      petal.style.setProperty('--petal-delay', `${(Math.random() * 7).toFixed(1)}s`);
      petal.style.setProperty('--petal-sway', `${((Math.random() - 0.5) * 120).toFixed(0)}px`);
      petal.style.setProperty('--petal-blur', isForeground ? '2px' : '0.4px');
      petal.style.setProperty('--petal-opacity', isForeground ? '0.65' : '0.82');
      floatingPetals.appendChild(petal);
    }
  }

  // --- 7. Animated Number Counters (.count-up) ---
  const countUpElements = document.querySelectorAll('.count-up');
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;

    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };
    requestAnimationFrame(step);
  };

  // --- 8. Scroll Reveal, Staggered Cards & Stacked Echo Headings ---
  document.querySelectorAll('.section-header .section-title').forEach(title => {
    if (!title.hasAttribute('data-echo')) {
      title.setAttribute('data-echo', title.textContent.trim());
    }
  });

  const registerStaggerGroup = (selector, extraClass = '', stepDelay = 0.07, maxDelay = 0.5) => {
    const items = document.querySelectorAll(selector);
    items.forEach((el, idx) => {
      el.classList.add('anim-reveal');
      if (extraClass) el.classList.add(extraClass);
      const delay = Math.min(idx * stepDelay, maxDelay);
      el.style.setProperty('--reveal-delay', `${delay.toFixed(2)}s`);
    });
  };

  registerStaggerGroup('.section-header', '', 0, 0);
  registerStaggerGroup('.experience-card-box', 'anim-slide-left', 0, 0);
  registerStaggerGroup('.exp-story-content', 'anim-slide-right', 0.1, 0.2);
  registerStaggerGroup('.speciality-card', 'anim-scale-in', 0.15, 0.3);
  registerStaggerGroup('.service-card', '', 0.06, 0.48);
  registerStaggerGroup('.gallery-item', 'anim-scale-in', 0.05, 0.4);
  registerStaggerGroup('.why-us-feature-box', 'anim-slide-left', 0, 0);
  registerStaggerGroup('.pillar-card', '', 0.06, 0.42);
  registerStaggerGroup('.custom-cta-box', 'anim-scale-in', 0, 0);
  registerStaggerGroup('.testimonial-card', '', 0.12, 0.36);
  registerStaggerGroup('.enquiry-wrapper', 'anim-scale-in', 0, 0);
  registerStaggerGroup('.contact-card', '', 0.1, 0.3);

  const revealElements = document.querySelectorAll('.reveal-on-scroll, .anim-reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active', 'is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    countUpElements.forEach(el => counterObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active', 'is-visible'));
    countUpElements.forEach(el => animateCounter(el));
  }

  // --- 9. Subtle 3D Perspective Tilt on Featured Cards (Desktop Only) ---
  if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    const tiltCards = document.querySelectorAll('.hero-bento-blob-card, .speciality-card, .experience-card-box');
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // --- 10. Testimonial Carousel Arrows ---
  const testimonialsTrack = document.getElementById('testimonialsTrack');
  const testiPrevBtn = document.getElementById('testiPrevBtn');
  const testiNextBtn = document.getElementById('testiNextBtn');
  if (testimonialsTrack && testiPrevBtn && testiNextBtn) {
    const rotateTestimonials = (direction) => {
      const cards = Array.from(testimonialsTrack.querySelectorAll('.testimonial-card'));
      if (cards.length < 2) return;
      if (direction === 'next') {
        testimonialsTrack.appendChild(cards[0]);
      } else {
        testimonialsTrack.insertBefore(cards[cards.length - 1], cards[0]);
      }
      testimonialsTrack.querySelectorAll('.testimonial-card').forEach((card, idx) => {
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = `galleryPopIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.06}s both`;
      });
    };
    testiNextBtn.addEventListener('click', () => rotateTestimonials('next'));
    testiPrevBtn.addEventListener('click', () => rotateTestimonials('prev'));
  }

  // --- 11. Hero Quick-Event Pill Bar -> Auto-Filter Gallery ---
  const quickBarPills = document.querySelectorAll('.quick-bar-pill[data-quick-filter]');
  quickBarPills.forEach(pill => {
    pill.addEventListener('click', () => {
      quickBarPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const targetFilter = pill.getAttribute('data-quick-filter');
      const matchingFilterBtn = document.querySelector(`.filter-btn[data-filter="${targetFilter}"]`);
      if (matchingFilterBtn) {
        matchingFilterBtn.click();
      }
    });
  });
});
