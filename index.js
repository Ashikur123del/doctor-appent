

  // ================== Scroll Reveal ==================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealOnScroll = () => {
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (elementTop < windowHeight - 100) {
        element.classList.add('revealed');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  // ================== Counter Animation ==================
  const counters = document.querySelectorAll('.counter');
  let counterAnimated = false;

  const animateCounters = () => {
    if (counterAnimated) return;
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;
      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      };
      updateCounter();
    });
    counterAnimated = true;
  };

  const checkCounters = () => {
    const firstCounter = counters[0];
    if (firstCounter) {
      const counterTop = firstCounter.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (counterTop < windowHeight - 100) animateCounters();
    }
  };
  window.addEventListener('scroll', checkCounters);
  checkCounters();

  // ================== Swiper Carousels ==================
  const doctorSwiper = new Swiper('#doctorSwiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: {
      768: { slidesPerView: 2, spaceBetween: 30 },
      1024: { slidesPerView: 3, spaceBetween: 40 },
    },
  });

  const eventSwiper = new Swiper('#eventSwiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      768: { slidesPerView: 2, spaceBetween: 30 },
      1024: { slidesPerView: 3, spaceBetween: 40 },
    },
  });

  const testimonialSwiper = new Swiper('#testimonialSwiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: { delay: 4000, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
  });




    const cursorDot = document.getElementById('cursor-dot');
  const cursorOutline = document.getElementById('cursor-outline');

  let mouseX = 0;
  let mouseY = 0;
  let outlineX = 0;
  let outlineY = 0;

  const delay = 8; // smoothness

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // dot follows immediately
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
  });

  function animateOutline() {
    outlineX += (mouseX - outlineX) / delay;
    outlineY += (mouseY - outlineY) / delay;
    cursorOutline.style.left = outlineX + 'px';
    cursorOutline.style.top = outlineY + 'px';
    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  // Optional: scale cursor when hovering clickable elements
  const hoverElements = document.querySelectorAll('a, button, .swiper-slide');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.style.transform = 'translate(-50%, -50%) scale(2)';
      cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
    });
  });