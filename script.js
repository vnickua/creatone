// CreaTone Landing Page Interactive Logic

document.addEventListener('DOMContentLoaded', () => {
  // --- state variables ---
  let currentLang = 'ua'; // 'ua' or 'en'
  let currentSlide = 0;
  let carouselInterval = null;
  const AUTOPLAY_DELAY = 4000; // 4 seconds

  // --- screenshot slide data ---
  const slides = [
    {
      filename: '1.jpg',
      ua: '1. Головний екран — вставляй посилання та витягуй звук миттєво.',
      en: '1. Home Screen — paste links and extract audio instantly.'
    },
    {
      filename: '2.jpg',
      ua: '2. Зручне обрізання аудіо — вибирай потрібний момент з точністю до мілісекунди.',
      en: '2. Easy audio trimmer — select the perfect moment with millisecond precision.'
    },
    {
      filename: '3.jpg',
      ua: '3. Плавний початок та згасання — налаштовуй Fade-In та Fade-Out.',
      en: '3. Smooth fade-in & fade-out — customize transitions for professional sound.'
    },
    {
      filename: '4.jpg',
      ua: '4. Професійні аудіоефекти — Bass Boost та 3D об\'ємний звук.',
      en: '4. Professional audio effects — Bass Boost and 3D Surround sound.'
    },
    {
      filename: '5.jpg',
      ua: '5. Експорт та збереження — прості інструкції зі встановлення рінгтону.',
      en: '5. Export & Save — simple setup instructions for your custom tone.'
    },
    {
      filename: '6.jpg',
      ua: '6. Швидкі налаштування додатку — кастомізуй усе під себе.',
      en: '6. Quick settings — adjust preferences to make it your own.'
    }
  ];

  // --- DOM Elements ---
  const body = document.body;
  const html = document.documentElement;
  const langUaBtn = document.getElementById('lang-ua-btn');
  const langEnBtn = document.getElementById('lang-en-btn');
  
  const carouselImg = document.getElementById('carousel-screen');
  const carouselCaption = document.querySelector('#carousel-desc-text');
  const prevBtn = document.getElementById('phone-carousel-prev');
  const nextBtn = document.getElementById('phone-carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');
  const dots = dotsContainer ? Array.from(dotsContainer.querySelectorAll('.dot')) : [];
  


  // --- Language Switching ---
  function setLanguage(lang) {
    if (lang === currentLang) return;
    currentLang = lang;

    if (lang === 'ua') {
      langUaBtn.classList.add('active');
      langEnBtn.classList.remove('active');
      body.classList.remove('lang-en');
      body.classList.add('lang-ua');
      html.setAttribute('lang', 'uk');
    } else {
      langEnBtn.classList.add('active');
      langUaBtn.classList.remove('active');
      body.classList.remove('lang-ua');
      body.classList.add('lang-en');
      html.setAttribute('lang', 'en');
    }

    // Refresh current slide if it exists
    if (carouselImg) {
      updateSlide(currentSlide);
    }
  }

  langUaBtn.addEventListener('click', () => setLanguage('ua'));
  langEnBtn.addEventListener('click', () => setLanguage('en'));

  // --- iPhone Mockup Carousel Logic ---
  function updateSlide(index) {
    if (!carouselImg || !carouselCaption) return;

    // Bounds check
    if (index < 0) {
      currentSlide = slides.length - 1;
    } else if (index >= slides.length) {
      currentSlide = 0;
    } else {
      currentSlide = index;
    }

    const slide = slides[currentSlide];
    const imagePath = `img/${currentLang}/${slide.filename}`;

    // Apply smooth opacity transition
    carouselImg.style.opacity = '0';
    carouselImg.style.transform = 'scale(0.95)';

    setTimeout(() => {
      // Swap source and restore scaling
      carouselImg.src = imagePath;
      carouselImg.alt = currentLang === 'ua' ? slide.ua : slide.en;
      
      // Update Caption text
      carouselCaption.innerHTML = `
        <span class="ua-text">${slide.ua}</span>
        <span class="en-text">${slide.en}</span>
      `;

      // Update dots
      if (dots && dots.length > 0) {
        dots.forEach((dot, idx) => {
          if (idx === currentSlide) {
            dot.classList.add('active');
          } else {
            dot.classList.remove('active');
          }
        });
      }

      carouselImg.style.opacity = '1';
      carouselImg.style.transform = 'scale(1)';
    }, 200); // matches transition time
  }

  // Prev / Next button handlers
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      updateSlide(currentSlide - 1);
      resetAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      updateSlide(currentSlide + 1);
      resetAutoplay();
    });
  }

  // Indicator dots click handler
  if (dotsContainer) {
    dotsContainer.addEventListener('click', (e) => {
      const targetDot = e.target.closest('.dot');
      if (!targetDot) return;
      
      const index = parseInt(targetDot.getAttribute('data-index'), 10) - 1;
      updateSlide(index);
      resetAutoplay();
    });
  }

  // Autoplay functionality
  function startAutoplay() {
    if (!carouselImg) return;
    carouselInterval = setInterval(() => {
      updateSlide(currentSlide + 1);
    }, AUTOPLAY_DELAY);
  }

  function resetAutoplay() {
    if (carouselInterval) {
      clearInterval(carouselInterval);
    }
    startAutoplay();
  }



  // Initialize
  if (carouselImg) {
    updateSlide(0);
    startAutoplay();
  }
});
