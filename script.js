document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
    });
  }

  // Hero interactive image showcase
  const heroMainImg = document.getElementById("hero-main-img");
  const heroCaption = document.getElementById("hero-photo-caption");
  const heroThumbs = Array.from(document.querySelectorAll(".hero-thumb"));
  let heroIndex = 0;

  function setHeroPhoto(idx) {
    if (!heroMainImg || !heroThumbs.length) return;
    heroIndex = (idx + heroThumbs.length) % heroThumbs.length;
    const activeThumb = heroThumbs[heroIndex];
    const src = activeThumb.dataset.src;
    const caption = activeThumb.dataset.caption;

    heroMainImg.style.opacity = "0.35";
    setTimeout(() => {
      heroMainImg.src = src;
      heroMainImg.alt = caption;
      if (heroCaption) heroCaption.textContent = caption;
      heroMainImg.style.opacity = "1";
    }, 140);

    heroThumbs.forEach((btn, i) => {
      btn.classList.toggle("active", i === heroIndex);
    });
  }

  heroThumbs.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      setHeroPhoto(idx);
      resetHeroTimer();
    });
  });

  let heroTimer = setInterval(() => setHeroPhoto(heroIndex + 1), 5000);
  function resetHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => setHeroPhoto(heroIndex + 1), 5000);
  }

  // Apartment filter tabs
  const filterBtns = document.querySelectorAll(".filter-pill");
  const roomCards = document.querySelectorAll(".room-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      roomCards.forEach((card) => {
        const type = card.dataset.room;
        if (target === "all" || type === target) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Instant WhatsApp Reservation Builder
  const resType = document.getElementById("res-type");
  const resDuration = document.getElementById("res-duration");
  const resGuests = document.getElementById("res-guests");
  const resWaBtn = document.getElementById("res-whatsapp-btn");

  function updateReservationLink() {
    if (!resType || !resDuration || !resGuests || !resWaBtn) return;
    const msg = `Merhaba, vangünlükdaire.com.tr üzerinden ulaşıyorum. ${resDuration.value} konaklama için ${resType.value} (${resGuests.value}) müsaitlik ve fiyat bilgisi alabilir miyim?`;
    resWaBtn.href = `https://wa.me/905523992065?text=${encodeURIComponent(msg)}`;
  }

  [resType, resDuration, resGuests].forEach((el) => {
    if (el) el.addEventListener("change", updateReservationLink);
  });
  updateReservationLink();

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-trigger");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      faqItems.forEach((other) => other.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });

  // Lightbox Gallery
  const lightbox = document.getElementById("gallery-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const galleryTriggers = Array.from(document.querySelectorAll(".gallery-trigger"));
  let currentGalleryIdx = 0;

  function openLightbox(idx) {
    if (!lightbox || !galleryTriggers.length) return;
    currentGalleryIdx = (idx + galleryTriggers.length) % galleryTriggers.length;
    const target = galleryTriggers[currentGalleryIdx];
    lightboxImg.src = target.dataset.src;
    lightboxImg.alt = target.dataset.caption;
    lightboxCaption.textContent = target.dataset.caption;
    lightbox.classList.remove("hidden");
    lightbox.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");
    document.body.style.overflow = "";
  }

  galleryTriggers.forEach((el, idx) => {
    el.addEventListener("click", () => openLightbox(idx));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => openLightbox(currentGalleryIdx - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => openLightbox(currentGalleryIdx + 1));

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentGalleryIdx - 1);
    if (e.key === "ArrowRight") openLightbox(currentGalleryIdx + 1);
  });
});
