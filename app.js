(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const config = window.LR_CONFIG;
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const appointmentBase = 'Hello La Reine Wedding Garden, I’d like to schedule a visit to see the venue.\nPreferred visit date and time:';
  const enquiryBase = 'Hello La Reine Wedding Garden, I’d like to ask about availability for my wedding.\nWedding date:';
  const appointmentArabic = 'مرحباً حديقة لا رين للأعراس، أرغب بتحديد موعد لزيارة المكان.\nاليوم والساعة المفضلان:';
  const enquiryArabic = 'مرحباً، أرغب بالاستفسار عن توفر تاريخ زفافي.\nتاريخ الزفاف:';

  function makeWhatsAppUrl(message) { return `${config.venue.whatsapp}?text=${encodeURIComponent(message)}`; }
  function currentMessage(kind, lang) {
    const date = document.querySelector('#visit-date')?.value.trim() || '';
    const guests = document.querySelector('#guest-count')?.value.trim() || '';
    const isArabic = lang === 'ar';
    let message = kind === 'visit' ? (isArabic ? appointmentArabic : appointmentBase) : (isArabic ? enquiryArabic : enquiryBase);
    if (date) message += ` ${date}`;
    if (kind === 'visit' && guests) message += isArabic ? `\nعدد الضيوف المتوقع: ${guests}` : `\nEstimated guest count: ${guests}`;
    message += isArabic ? '\nشكراً!' : '\nThank you!';
    return makeWhatsAppUrl(message);
  }
  function bindDrafts() {
    document.querySelectorAll('[data-draft]').forEach((link) => link.addEventListener('click', () => { link.href = currentMessage(link.dataset.draft, link.dataset.lang || 'en'); }));
    document.querySelectorAll('[data-date-link]').forEach((link) => link.addEventListener('click', () => { link.href = currentMessage('date', link.dataset.lang || 'en'); }));
  }
  function setLanguage(lang) {
    const isArabic = lang === 'ar';
    root.lang = lang;
    root.dir = isArabic ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-lang-panel]').forEach((panel) => { panel.hidden = panel.dataset.langPanel !== lang; });
    document.querySelectorAll('[data-lang-choice]').forEach((link) => { link.setAttribute('aria-current', link.dataset.langChoice === lang ? 'page' : 'false'); });
    localStorage.setItem('lr-language', lang);
    bindDrafts();
  }
  function bindLanguage() {
    document.querySelectorAll('[data-lang-choice]').forEach((link) => link.addEventListener('click', (event) => { event.preventDefault(); setLanguage(link.dataset.langChoice); document.querySelector(`#${link.dataset.langChoice}-content`)?.focus({ preventScroll: true }); }));
    setLanguage(localStorage.getItem('lr-language') || 'en');
  }
  function renderGallery() {
    document.querySelectorAll('[data-gallery]').forEach((gallery) => {
      gallery.innerHTML = config.gallery.map((item, index) => `<figure class="gallery-item reveal"><a href="${item.src}" data-pswp-width="${item.width}" data-pswp-height="${item.height}" data-cropped="true"><img src="${item.src}" alt="${item.alt}" loading="${index < 2 ? 'eager' : 'lazy'}"><figcaption>${item.title}</figcaption></a></figure>`).join('');
    });
  }
  function bindMotion() {
    const elements = document.querySelectorAll('.reveal');
    if (reducedMotion || !('IntersectionObserver' in window)) { elements.forEach((element) => element.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver((entries, obs) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); } }), { threshold: .12 });
    elements.forEach((element) => observer.observe(element));
  }
  function bindHeroMotion() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    if (reducedMotion) { hero.classList.add('is-ready'); return; }
    requestAnimationFrame(() => hero.classList.add('is-ready'));
  }
  async function bindLightbox() {
    const gallery = document.querySelector('[data-gallery]');
    if (!gallery) return;
    try {
      const { default: PhotoSwipeLightbox } = await import('./assets/photoswipe/photoswipe-lightbox.esm.min.js');
      const lightbox = new PhotoSwipeLightbox({ gallery: '[data-gallery]', children: 'a', pswpModule: () => import('./assets/photoswipe/photoswipe.esm.min.js'), bgOpacity: .94, wheelToZoom: true });
      let lastTrigger = null;
      gallery.addEventListener('click', (event) => { const link = event.target.closest('a'); if (link) lastTrigger = link; });
      lightbox.on('close', () => { lastTrigger?.focus(); });
      lightbox.init();
    } catch (error) { console.warn('PhotoSwipe could not initialize; gallery links remain usable.', error); }
  }
  renderGallery(); bindLanguage(); bindDrafts(); bindMotion(); bindHeroMotion(); bindLightbox();
})();
