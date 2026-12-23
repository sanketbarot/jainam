/**
 * Jay Ambe Decorators — Interactive JavaScript
 * Includes: Mozar-style Launching Preloader, Sticky Navbar & Scrollspy,
 * Mobile Drawer, Gallery Filtering, Lightbox with Next/Prev,
 * WhatsApp Enquiry Generator, 3D Tilt, Petals, Echo Headings & Carousel.
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- 0. Light-Theme Editorial Luxury Launching Preloader (Arch + Pearl + Gold) ---
  const introPreloader = document.getElementById('introPreloader');
  const preloaderTitle = document.getElementById('preloaderTitle');
  const preloaderSkipBtn = document.getElementById('preloaderSkipBtn');
  const preloaderDust = document.getElementById('preloaderDust');
  const preloaderBarFill = document.getElementById('preloaderBarFill');
  const preloaderBgNum = document.getElementById('preloaderBgNum');

  const finishPreloader = () => {
    if (!introPreloader || introPreloader.classList.contains('is-done')) return;
    introPreloader.classList.add('is-done');
    document.body.classList.remove('is-preload');
    document.body.classList.add('site-ready');
    setTimeout(() => {
      introPreloader.style.display = 'none';
    }, 1150);
  };

  if (introPreloader && preloaderTitle) {
    if (prefersReducedMotion) {
      finishPreloader();
    } else {
      if (preloaderDust) {
        const dustCount = window.innerWidth < 768 ? 14 : 24;
        for (let i = 0; i < dustCount; i++) {
          const d = document.createElement('span');
          d.className = 'preloader-dust-speck';
          const size = (Math.random() * 4 + 2).toFixed(1);
          d.style.width = `${size}px`;
          d.style.height = `${size}px`;
          d.style.left = `${(Math.random() * 94 + 3).toFixed(1)}%`;
          d.style.top = `${(Math.random() * 88 + 8).toFixed(1)}%`;
          d.style.setProperty('--d-dur', `${(Math.random() * 3.4 + 3.2).toFixed(1)}s`);
          d.style.setProperty('--d-delay', `${(Math.random() * 2).toFixed(2)}s`);
          d.style.setProperty('--d-drift', `${((Math.random() - 0.5) * 38).toFixed(0)}px`);
          d.style.setProperty('--d-op', (Math.random() * 0.45 + 0.25).toFixed(2));
          preloaderDust.appendChild(d);
        }
      }

      const brandWords = ['JAY', 'AMBE', 'DECORATORS'];
      let charIndex = 0;
      const baseDelay = 0.72;
      const stepDelay = 0.048;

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
      const totalDur = 3050;
      const startTs = performance.now();
      const tickPercent = (now) => {
        if (introPreloader.classList.contains('is-done')) return;
        const linear = Math.min((now - startTs) / totalDur, 1);
        const eased = 1 - Math.pow(1 - linear, 2.2);
        const pct = Math.round(eased * 100);
        if (preloaderPercent) preloaderPercent.textContent = `${pct}%`;
        if (preloaderBgNum) preloaderBgNum.textContent = String(pct).padStart(2, '0');
        if (preloaderBarFill) preloaderBarFill.style.transform = `scaleX(${eased.toFixed(4)})`;
        if (linear < 1) requestAnimationFrame(tickPercent);
      };
      requestAnimationFrame(tickPercent);

      const preloaderTimer = setTimeout(finishPreloader, 3250);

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

  // --- 1. Sticky Navbar, Scroll Progress Bar, Scrollspy, Back to Top & Tunnel Hero ---
  const header = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTop');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Tunnel Hero Elements
  const heroSection = document.getElementById('hero');
  const heroTunnelLayer = document.getElementById('heroTunnelLayer');
  const heroTunnelImg = document.getElementById('heroTunnelImg');
  const heroOverlay = document.getElementById('heroOverlay');
  const heroTunnelGlow = document.getElementById('heroTunnelGlow');
  const heroTunnelVignette = document.getElementById('heroTunnelVignette');
  const heroContent = document.getElementById('heroContent');
  const heroScrollHint = document.getElementById('heroScrollHint');
  const heroTunnelProgressFill = document.getElementById('heroTunnelProgressFill');
  const heroParticlesEl = document.getElementById('heroParticles');
  const floatingPetalsEl = document.getElementById('floatingPetals');

  const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

  const heartSection = document.getElementById('heartShowcase');
  const heartZoomWrapper = document.getElementById('heartZoomWrapper');
  const heartOutlinePath = document.getElementById('heartOutlinePath');
  const heartOverlayCopy = document.getElementById('heartOverlayCopy');
  const heartChapterPills = document.querySelectorAll('#heartChapterBar .chapter-pill');

  let sectionOffsets = [];
  let heroMaxScroll = 0;
  let heroEndScroll = 0;
  let heartTop = 0;
  let heartScrollSpan = 1;

  const cacheSectionOffsets = () => {
    sectionOffsets = Array.from(sections).map(sec => ({
      id: sec.getAttribute('id'),
      top: sec.offsetTop - 140
    }));
    if (heroSection) {
      heroMaxScroll = Math.max(heroSection.offsetHeight - window.innerHeight, 1);
      heroEndScroll = heroSection.offsetTop + heroMaxScroll;
    }
    if (heartSection) {
      heartTop = heartSection.offsetTop - window.innerHeight * 0.35;
      heartScrollSpan = Math.max(heartSection.offsetHeight - window.innerHeight * 0.55, 1);
    }
  };
  cacheSectionOffsets();
  window.addEventListener('resize', cacheSectionOffsets, { passive: true });
  window.addEventListener('load', cacheSectionOffsets, { passive: true });

  // Smooth Lerp Scroll-Zoom Controller for Wedding Tunnel Hero
  let targetTunnelProgress = 0;
  let currentTunnelProgress = 0;
  let tunnelRafId = null;
  let hasTunnelSnapped = false;

  const applyTunnelFrame = (p) => {
    if (!heroSection || prefersReducedMotion) return;

    const isMobile = window.innerWidth <= 768;
    const eased = p * p * (3 - 2 * p);
    const maxScale = isMobile ? 1.32 : 1.44;

    // 1. Crisp, restrained forward zoom straight into the red-carpet vanishing point (zero pixel blur!)
    const tunnelScale = 1 + eased * (maxScale - 1);
    const driftY = -1.2 * eased;
    if (heroTunnelLayer) {
      heroTunnelLayer.style.transform = `translate3d(0, ${driftY.toFixed(3)}%, 0) scale(${tunnelScale.toFixed(4)})`;
    } else if (heroTunnelImg) {
      heroTunnelImg.style.transform = `translate3d(0, ${driftY.toFixed(3)}%, 0) scale(${tunnelScale.toFixed(4)})`;
    }

    // 2. Lift dark scrim smoothly so chandeliers, roses & deep red carpet stay vivid and crisp
    if (heroOverlay) {
      const overlayFade = clamp01((p - 0.04) / 0.55);
      heroOverlay.style.opacity = (1 - overlayFade * 0.72).toFixed(3);
    }

    // 3. Subtle warm sparkle at the far doorway (no milky screen haze!)
    if (heroTunnelGlow) {
      const glowOpacity = 0.16 + eased * 0.22;
      heroTunnelGlow.style.opacity = glowOpacity.toFixed(3);
    }

    // 4. Gentle rich edge vignette for natural depth
    if (heroTunnelVignette) {
      heroTunnelVignette.style.opacity = (0.34 + Math.sin(p * Math.PI) * 0.22).toFixed(3);
    }

    // 5. Rush ambient golden particles & petals outward past camera
    const particleScale = 1 + eased * 0.65;
    const particleOpacity = clamp01(1 - (p - 0.75) / 0.25);
    if (heroParticlesEl) {
      heroParticlesEl.style.transformOrigin = '50% 60%';
      heroParticlesEl.style.transform = `scale(${particleScale.toFixed(3)})`;
      heroParticlesEl.style.opacity = particleOpacity.toFixed(3);
    }
    if (floatingPetalsEl) {
      floatingPetalsEl.style.transformOrigin = '50% 60%';
      floatingPetalsEl.style.transform = `scale(${(1 + eased * 0.5).toFixed(3)})`;
      floatingPetalsEl.style.opacity = particleOpacity.toFixed(3);
    }

    // 6. Scale hero text forward & fade out cleanly so tunnel shines unobstructed
    if (heroContent) {
      const textFade = clamp01((p - 0.02) / 0.42);
      const textEased = textFade * textFade * (3 - 2 * textFade);
      const textOpacity = 1 - textEased;
      const textScale = 1 + textEased * 0.12;
      const textY = -30 * textEased;
      heroContent.style.opacity = textOpacity.toFixed(3);
      heroContent.style.transform = `translate3d(0, ${textY.toFixed(2)}px, 0) scale(${textScale.toFixed(4)})`;
      heroContent.style.pointerEvents = textOpacity < 0.08 ? 'none' : 'auto';
    }

    // 7. Hide "Scroll to Enter" cue right after scrolling begins
    if (heroScrollHint) {
      if (p > 0.001 || document.body.classList.contains('site-ready')) {
        const hintFade = clamp01(p / 0.12);
        const hintOpacity = 1 - hintFade;
        heroScrollHint.style.opacity = hintOpacity.toFixed(3);
        heroScrollHint.style.transform = `translate3d(-50%, ${(hintFade * 12).toFixed(2)}px, 0)`;
      }
    }

    // 8. Tunnel depth progress indicator
    if (heroTunnelProgressFill) {
      heroTunnelProgressFill.style.transform = `scaleX(${p.toFixed(4)})`;
    }
  };

  const tickTunnel = () => {
    const delta = targetTunnelProgress - currentTunnelProgress;
    if (!hasTunnelSnapped || Math.abs(delta) < 0.0005) {
      currentTunnelProgress = targetTunnelProgress;
      hasTunnelSnapped = true;
      applyTunnelFrame(currentTunnelProgress);
      tunnelRafId = null;
      return;
    }
    currentTunnelProgress += delta * 0.15;
    applyTunnelFrame(currentTunnelProgress);
    tunnelRafId = window.requestAnimationFrame(tickTunnel);
  };

  let scrollTicking = false;
  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (heroSection && !prefersReducedMotion) {
      const rect = heroSection.getBoundingClientRect();
      targetTunnelProgress = clamp01(-rect.top / heroMaxScroll);
      if (tunnelRafId === null) {
        tunnelRafId = window.requestAnimationFrame(tickTunnel);
      }
    }

    // Scroll-Time Dynamic Zoom-In / Zoom-Out & Parallax on Photos + Depth Pop on Cards
    if (!prefersReducedMotion) {
      const vh = window.innerHeight;
      const halfVh = vh * 0.5;

      const zoomImgs = document.querySelectorAll('.bento-blob-img, .speciality-img, .gallery-img');
      zoomImgs.forEach(img => {
        const r = img.getBoundingClientRect();
        if (r.bottom > -80 && r.top < vh + 80) {
          const centerOffset = (r.top + r.height * 0.5 - halfVh) / halfVh; // -1 (top) .. 0 (center) .. +1 (bottom)
          const clamped = Math.max(-1, Math.min(1, centerOffset));
          const zoom = 1.15 - Math.abs(clamped) * 0.14; // Zooms IN to 1.15x at center, OUT to 1.01x at edges
          const shiftY = clamped * -14;
          img.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${zoom.toFixed(4)})`;
        }
      });

      const depthCards = document.querySelectorAll('.service-card, .testimonial-card');
      depthCards.forEach(card => {
        if (card.matches(':hover')) return;
        const r = card.getBoundingClientRect();
        if (r.bottom > -40 && r.top < vh + 40 && card.classList.contains('is-visible')) {
          const centerOffset = Math.abs((r.top + r.height * 0.5 - halfVh) / halfVh);
          const cardScale = 1.02 - Math.min(centerOffset, 1) * 0.05; // 1.02x at center -> 0.97x at edges
          card.style.transform = `scale(${cardScale.toFixed(4)}) translateZ(0)`;
        }
      });
    }

    if (header) {
      const navThreshold = heroSection && !prefersReducedMotion
        ? Math.max(heroEndScroll - 140, 120)
        : 50;
      header.classList.toggle('scrolled', scrollY > navThreshold);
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

    // Phibonacci-Style Scroll-Scrubbed Deep-Zoom Heart Showcase
    if (heartSection && heartZoomWrapper && !prefersReducedMotion) {
      const hp = clamp01((scrollY - heartTop) / heartScrollSpan);

      // Phase 1 (0 -> 0.42): 0.55 -> 1.12 | Phase 2 (0.42 -> 1.0): zoom deep inside 1.12 -> 3.65
      let hScale;
      if (hp <= 0.42) {
        const t1 = hp / 0.42;
        hScale = 0.55 + t1 * 0.57;
      } else {
        const t2 = (hp - 0.42) / 0.58;
        const easeIn = t2 * t2 * (3 - 2 * t2);
        hScale = 1.12 + easeIn * 2.55;
      }
      heartZoomWrapper.style.transform = `scale(${hScale.toFixed(4)}) translateZ(0)`;

      if (heartOutlinePath) {
        const drawP = Math.min(hp * 2.4, 1);
        heartOutlinePath.style.strokeDashoffset = `${(290 * (1 - drawP)).toFixed(1)}`;
        const outlineFade = hp > 0.45 ? 1 - clamp01((hp - 0.45) / 0.25) : 1;
        heartOutlinePath.style.opacity = outlineFade.toFixed(3);
      }

      if (heartOverlayCopy) {
        const fadeInP = clamp01((hp - 0.1) / 0.26);
        const fadeOutP = hp > 0.72 ? 1 - clamp01((hp - 0.72) / 0.24) : 1;
        const copyOpacity = fadeInP * fadeOutP;
        const copyY = (1 - fadeInP) * 24 - (hp > 0.72 ? (hp - 0.72) * 40 : 0);
        const copyScale = 1 + Math.max(hp - 0.45, 0) * 0.22;
        heartOverlayCopy.style.opacity = copyOpacity.toFixed(3);
        heartOverlayCopy.style.transform = `translateY(${copyY.toFixed(1)}px) scale(${copyScale.toFixed(3)})`;
      }

      if (heartChapterPills.length) {
        const activeStep = hp < 0.35 ? 0 : hp < 0.72 ? 1 : 2;
        heartChapterPills.forEach((pill, idx) => {
          pill.classList.toggle('active', idx === activeStep);
        });
      }
    } else if (heartZoomWrapper && heartOverlayCopy && prefersReducedMotion) {
      heartZoomWrapper.style.transform = 'scale(1)';
      if (heartOutlinePath) heartOutlinePath.style.strokeDashoffset = '0';
      heartOverlayCopy.style.opacity = '1';
      heartOverlayCopy.style.transform = 'translateY(0)';
    }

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

  // --- 12. Magnetic Cursor Halo & Magnetic CTA Buttons (Desktop Only) ---
  const cursorHalo = document.getElementById('cursorHalo');
  if (!prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    if (cursorHalo) {
      let mx = -100, my = -100, cx = -100, cy = -100;
      let haloActive = false;

      document.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!haloActive) {
          haloActive = true;
          cursorHalo.classList.add('is-active');
        }
      }, { passive: true });

      document.addEventListener('mouseleave', () => {
        haloActive = false;
        cursorHalo.classList.remove('is-active');
      });

      const tickHalo = () => {
        cx += (mx - cx) * 0.16;
        cy += (my - cy) * 0.16;
        const offset = cursorHalo.classList.contains('is-hovering') ? 28 : 17;
        cursorHalo.style.transform = `translate3d(${(cx - offset).toFixed(1)}px, ${(cy - offset).toFixed(1)}px, 0)`;
        requestAnimationFrame(tickHalo);
      };
      requestAnimationFrame(tickHalo);

      document.querySelectorAll('a, button, .gallery-item, .service-card, .speciality-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursorHalo.classList.add('is-hovering'));
        el.addEventListener('mouseleave', () => cursorHalo.classList.remove('is-hovering'));
      });
    }

    document.querySelectorAll('.btn-primary, .quick-bar-search-btn, .testi-arrow-btn').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }
});
