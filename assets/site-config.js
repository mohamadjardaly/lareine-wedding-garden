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
  ]
};

// Use the public Instagram profile image as the local brand mark while keeping
// the existing text labels in the HTML for accessibility and no-JS fallback.
(() => {
  const style = document.createElement('style');
  style.textContent = '@keyframes lr-hero-zoom{from{transform:scale(1)}to{transform:scale(1.055)}}@keyframes lr-hero-rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}.brand{display:block;width:165px;height:54px;background:url("assets/logo-transparent.png") center/contain no-repeat;font-size:0;color:transparent;flex:0 0 auto}.social-mark{background:url("assets/logo-transparent.png") center/cover no-repeat;color:transparent}.hero{background:none;position:relative;isolation:isolate;overflow:hidden}.hero::before{content:"";position:absolute;inset:-3%;z-index:-2;background:linear-gradient(90deg,#0b1b11d6 0%,#0b1b116d 55%,#0b1b1117),url("assets/garden-overlook.jpeg") center/cover no-repeat}.hero::after{z-index:-1}.hero.is-ready::before{animation:lr-hero-zoom 12s ease-out both}.hero.is-ready .hero-content h1,.hero.is-ready .hero-content p,.hero.is-ready .hero-content .actions{animation:lr-hero-rise .7s ease-out both}.hero.is-ready .hero-content h1{animation-delay:.12s}.hero.is-ready .hero-content p{animation-delay:.24s}.hero.is-ready .hero-content .actions{animation-delay:.36s}@media(max-width:760px){.brand{width:115px;height:44px}}@media(prefers-reduced-motion:reduce){.hero.is-ready::before{animation:none}.hero.is-ready .hero-content h1,.hero.is-ready .hero-content p,.hero.is-ready .hero-content .actions{animation:none}}';
  document.head.appendChild(style);
  const languageNodes = document.querySelectorAll('.arabic, [data-lang-choice]');
  languageNodes.forEach((node) => node.remove());
})();
