window.LR_CONFIG = {
  venue: {
    name: 'La Reine Wedding Garden',
    arabicName: 'حديقة لا رين للأعراس',
    location: 'Maghdoucheh, near Saïda / Sidon, South Lebanon',
    arabicLocation: 'مغدوشة، بالقرب من صيدا، جنوب لبنان',
    phone: '+961 3 250 795',
    phoneHref: 'tel:+9613250795',
    instagram: 'https://www.instagram.com/lareineweddinggarden/',
    maps: 'https://www.google.com/maps/search/?api=1&query=La+Reine+Wedding+Garden+Maghdoucheh&query_place_id=ChIJkeonPNzxHhUR5XEdudyXQIk',
    whatsapp: 'https://wa.me/96170618210',
    whatsappPreview: true
  },
  gallery: [
    { src: 'assets/garden-overlook.jpeg', width: 1020, height: 1124, alt: 'Garden aisle and reception tables framed by vines', title: 'Garden aisle at dusk', arAlt: 'ممر الحديقة وطاولات الاستقبال بين الكروم', arTitle: 'ممر الحديقة عند الغروب' },
    { src: 'assets/ceremony-entrance.jpeg', width: 1440, height: 1920, alt: 'Couple walking through a flower-framed entrance with sparklers', title: 'Ceremony entrance', arAlt: 'عروسان يعبران مدخلاً مزيناً بالزهور والشرارات', arTitle: 'مدخل المراسم' },
    { src: 'assets/celebration-stage.jpeg', width: 1440, height: 1080, alt: 'Evening celebration on the venue dance floor', title: 'Evening celebration', arAlt: 'احتفال مسائي في ساحة الرقص', arTitle: 'احتفال مسائي' },
    { src: 'assets/garden-evening.jpeg', width: 1600, height: 900, alt: 'Garden tables and illuminated stage after sunset', title: 'Garden after sunset', arAlt: 'طاولات الحديقة والمنصة المضيئة بعد الغروب', arTitle: 'الحديقة بعد الغروب' },
    { src: 'assets/vine-entrance.jpeg', width: 853, height: 1280, alt: 'Vine-covered entrance opening onto the wedding garden', title: 'Vine-covered arrival', arAlt: 'مدخل مغطى بالكروم يطل على حديقة الأعراس', arTitle: 'الوصول بين الكروم' }
  ],
  scenes: [
    { key: 'ceremony', label: 'Ceremony', image: 'assets/ceremony-entrance.jpeg', alt: 'A flower-framed ceremony entrance lit by sparklers', caption: 'Ceremony · the aisle comes into view' },
    { key: 'dinner', label: 'Dinner', image: 'assets/garden-evening.jpeg', alt: 'Dinner tables arranged across the garden after sunset', caption: 'Dinner · tables gather under the evening light' },
    { key: 'night', label: 'Night Celebration', image: 'assets/celebration-stage.jpeg', alt: 'Night celebration on the garden dance floor', caption: 'Night celebration · the garden turns toward the dance floor' }
  ]
};

// Use the public Instagram profile image as the local brand mark while keeping
// the existing text labels in the HTML for accessibility and no-JS fallback.
(() => {
  const style = document.createElement('style');
  style.textContent = '@keyframes lr-hero-zoom{from{transform:scale(1)}to{transform:scale(1.055)}}@keyframes lr-hero-rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}.brand{display:block;width:165px;height:54px;background:url("assets/logo-transparent.png") center/contain no-repeat;font-size:0;color:transparent;flex:0 0 auto}.social-mark{background:url("assets/logo-transparent.png") center/cover no-repeat;color:transparent}.hero{background:none;position:relative;isolation:isolate;overflow:hidden}.hero::before{content:"";position:absolute;inset:-3%;z-index:-2;background:linear-gradient(90deg,#0b1b11d6 0%,#0b1b116d 55%,#0b1b1117),url("assets/garden-overlook.jpeg") center/cover no-repeat}.hero::after{z-index:-1}.hero.is-ready::before{animation:lr-hero-zoom 12s ease-out both}.hero.is-ready .hero-content h1,.hero.is-ready .hero-content p,.hero.is-ready .hero-content .actions{animation:lr-hero-rise .7s ease-out both}.hero.is-ready .hero-content h1{animation-delay:.12s}.hero.is-ready .hero-content p{animation-delay:.24s}.hero.is-ready .hero-content .actions{animation-delay:.36s}@media(max-width:760px){.brand{width:115px;height:44px}}@media(prefers-reduced-motion:reduce){.hero.is-ready::before{animation:none}.hero.is-ready .hero-content h1,.hero.is-ready .hero-content p,.hero.is-ready .hero-content .actions{animation:none}}';
  document.head.appendChild(style);
  const sequenceStyle = document.createElement('style');
  sequenceStyle.textContent = '.hero::before{background-image:linear-gradient(90deg,#0b1b11d6 0%,#0b1b116d 55%,#0b1b1117),url("assets/vine-entrance.jpeg")} .wedding-sequence{background:#172a1d;color:#f8f4ed;padding-top:clamp(4rem,8vw,7rem);padding-bottom:clamp(4rem,8vw,7rem)}.wedding-sequence h2{color:#fff}.wedding-sequence .lead{color:#d5dfd4}.sequence-layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(280px,.95fr);gap:clamp(2rem,7vw,6rem);align-items:start}.sequence-stage{position:sticky;top:1.5rem;min-height:clamp(460px,67vh,720px);display:flex;flex-direction:column;justify-content:flex-end}.sequence-frame{position:absolute;inset:0;overflow:hidden;border-radius:1.2rem;background:#102016}.sequence-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.035);transition:opacity .65s ease,transform 1s ease}.sequence-frame img.is-active{opacity:1;transform:scale(1)}.sequence-scrim{position:absolute;inset:0;background:linear-gradient(180deg,#0b1b1110 45%,#0b1b11d9)}.sequence-caption{position:relative;z-index:1;padding:1.2rem;color:#fff}.sequence-caption p{margin:0;font-weight:800}.sequence-caption small{display:block;color:#d5dfd4;margin-top:.25rem}.scene-tabs{position:relative;z-index:2;display:flex;flex-wrap:wrap;gap:.55rem;margin-bottom:1rem}.scene-tab{border:1px solid #d9c18f99;background:transparent;color:#f8f4ed;border-radius:999px;padding:.6rem .85rem;font:800 .86rem/1.1 inherit;cursor:pointer}.scene-tab[aria-pressed=true],.scene-tab:hover,.scene-tab:focus-visible{background:#c5a15d;color:#182a1c;border-color:#c5a15d}.sequence-steps{display:grid;gap:1rem}.sequence-step{min-height:65vh;display:flex;flex-direction:column;justify-content:center;border-top:1px solid #ffffff26;padding:2rem 0}.sequence-step h3{font:normal clamp(2rem,4vw,3.5rem)/1 Georgia,serif;margin:0 0 .65rem;color:#fff}.sequence-step p{max-width:34rem;color:#d5dfd4;margin:0}.sequence-note{color:#aebdaf;font-size:.82rem;margin-top:1rem}@media(max-width:760px){.sequence-layout{display:block}.sequence-stage{position:relative;top:auto;min-height:430px;margin-bottom:1.5rem}.sequence-step{min-height:auto;padding:2rem 0}.scene-tabs{margin-bottom:0}.scene-tab{flex:1;min-width:0}.sequence-frame{border-radius:1rem}}@media(prefers-reduced-motion:reduce){.sequence-frame img{transition:none}}';
  document.head.appendChild(sequenceStyle);
})();
