/**
 * JAY AMBE DECORATORS - Gallery & Lightbox (js/gallery.js)
 */

document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxWaBtn = document.getElementById('lightboxWaBtn');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentFilteredItems = Array.from(galleryItems);
  let currentIndex = 0;

  // Filter functionality
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });

      // Update current filtered items list
      currentFilteredItems = Array.from(galleryItems).filter(item => {
        return filterValue === 'all' || item.getAttribute('data-category') === filterValue;
      });
    });
  });

  // Open Lightbox
  function openLightbox(index) {
    if (!lightbox || !currentFilteredItems[index]) return;
    currentIndex = index;
    const item = currentFilteredItems[currentIndex];
    const img = item.querySelector('img');
    const title = item.getAttribute('data-title') || img.alt || 'Decoration Setup';
    const category = item.getAttribute('data-category-label') || 'Jay Ambe Decorators';
    const src = img.src;

    lightboxImg.src = src;
    lightboxTitle.textContent = title;
    lightboxCategory.textContent = category;

    if (lightboxWaBtn) {
      const waMessage = encodeURIComponent(
        `Hello Jay Ambe Decorators, I really liked this decoration design from your gallery:\n\n` +
        `📸 Design: ${title}\n` +
        `🏷️ Category: ${category}\n\n` +
        `Can you please share pricing and availability details for this setup?`
      );
      lightboxWaBtn.href = `https://wa.me/916358111321?text=${waMessage}`;
    }

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // Close Lightbox
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Next & Prev
  function showNext() {
    if (currentFilteredItems.length === 0) return;
    currentIndex = (currentIndex + 1) % currentFilteredItems.length;
    openLightbox(currentIndex);
  }

  function showPrev() {
    if (currentFilteredItems.length === 0) return;
    currentIndex = (currentIndex - 1 + currentFilteredItems.length) % currentFilteredItems.length;
    openLightbox(currentIndex);
  }

  // Bind click on gallery items
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const indexInFiltered = currentFilteredItems.indexOf(item);
      if (indexInFiltered !== -1) {
        openLightbox(indexInFiltered);
      }
    });
  });

  // Lightbox controls
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', showNext);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);

  // Close on background click
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
});
