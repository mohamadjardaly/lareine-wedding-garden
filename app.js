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
  function renderWeddingDaySequence() {
    const hero = document.querySelector('.hero');
    if (!hero || !config.scenes?.length || document.querySelector('[data-wedding-sequence]')) return;
    const section = document.createElement('section');
    section.className = 'section wedding-sequence';
    section.dataset.weddingSequence = '';
    section.setAttribute('aria-labelledby', 'wedding-sequence-title');
    section.innerHTML = `<div class="section-inner"><div class="section-head reveal"><div class="kicker">A day at La Reine</div><h2 id="wedding-sequence-title">A Wedding at La Reine</h2><p class="lead">Move through three distinct stills from the supplied venue imagery: ceremony, dinner, and night celebration. These are intentional scene changes, not a matched-angle transformation.</p></div><div class="sequence-layout"><div class="sequence-stage"><div class="scene-tabs" role="group" aria-label="Wedding day scenes">${config.scenes.map((scene, index) => `<button class="scene-tab" type="button" data-scene-tab="${index}" aria-pressed="${index === 0 ? 'true' : 'false'}">${scene.label}</button>`).join('')}</div><div class="sequence-frame" aria-live="polite">${config.scenes.map((scene, index) => `<img data-scene-layer="${index}" class="${index === 0 ? 'is-active' : ''}" src="${scene.image}" alt="${scene.alt}" loading="${index === 0 ? 'eager' : 'lazy'}">`).join('')}<div class="sequence-scrim"></div><div class="sequence-caption"><p data-scene-caption>${config.scenes[0].caption}</p><small>Supplied venue imagery · confirm final usage and credits before launch.</small></div></div></div><div class="sequence-steps">${config.scenes.map((scene, index) => `<article class="sequence-step reveal" data-scene-step="${index}"><h3>${scene.label}</h3><p>${scene.caption}. Ask the venue directly about your preferred layout, timing, and practical details.</p></article>`).join('')}</div></div><p class="sequence-note">Keyboard: Tab to a scene button and press Enter or Space. On mobile, use the visible scene tabs without losing scroll position.</p></div>`;
    hero.insertAdjacentElement('afterend', section);
  }
  function bindWeddingDaySequence() {
    const section = document.querySelector('[data-wedding-sequence]');
    if (!section) return;
    const tabs = [...section.querySelectorAll('[data-scene-tab]')];
    const layers = [...section.querySelectorAll('[data-scene-layer]')];
    const caption = section.querySelector('[data-scene-caption]');
    let active = 0;
    const setScene = (index) => {
      const scene = config.scenes[index];
      if (!scene || index === active && layers[active]?.classList.contains('is-active')) return;
      const previous = active;
      active = index;
      layers[index].classList.add('is-active');
      layers[previous]?.classList.remove('is-active');
      caption.textContent = scene.caption;
      tabs.forEach((tab, tabIndex) => tab.setAttribute('aria-pressed', String(tabIndex === index)));
    };
    tabs.forEach((tab) => tab.addEventListener('click', () => setScene(Number(tab.dataset.sceneTab))));
    if (!reducedMotion && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setScene(Number(entry.target.dataset.sceneStep)); }), { rootMargin: '-38% 0px -42% 0px', threshold: 0 });
      section.querySelectorAll('[data-scene-step]').forEach((step) => observer.observe(step));
    }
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
  renderWeddingDaySequence(); renderGallery(); bindLanguage(); bindDrafts(); bindMotion(); bindHeroMotion(); bindWeddingDaySequence(); bindLightbox();
})();
