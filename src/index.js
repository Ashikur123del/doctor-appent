 const cursorDot = document.getElementById('cursor-dot');
        const cursorOutline = document.getElementById('cursor-outline');

        document.addEventListener('mousemove', (e) => {
            if (cursorDot && cursorOutline) {
                cursorDot.style.left = e.clientX + 'px';
                cursorDot.style.top = e.clientY + 'px';
                
                cursorOutline.style.left = e.clientX + 'px';
                cursorOutline.style.top = e.clientY + 'px';
            }
        });

        // Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });

        // Scroll Reveal Animation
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
        revealOnScroll(); // Initial check

        // Counter Animation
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

                if (counterTop < windowHeight - 100) {
                    animateCounters();
                }
            }
        };

        window.addEventListener('scroll', checkCounters);
        checkCounters();

        // Carousel System
        const carousels = {
            doctor: { currentIndex: 0, totalSlides: 4 },
            testimonial: { currentIndex: 0, totalSlides: 3 },
            event: { currentIndex: 0, totalSlides: 3 }
        };

        function initCarousel(type) {
            const track = document.getElementById(`${type}Track`);
            const dotsContainer = document.getElementById(`${type}Dots`);
            
            if (!track || !dotsContainer) return;

            // Create dots
            for (let i = 0; i < carousels[type].totalSlides; i++) {
                const dot = document.createElement('div');
                dot.className = 'w-2 h-2 rounded-full transition-all duration-300 cursor-pointer';
                dot.style.backgroundColor = i === 0 ? '#06b6d4' : '#cbd5e1';
                dot.onclick = () => goToSlide(type, i);
                dotsContainer.appendChild(dot);
            }

            // Auto-scroll
            setInterval(() => {
                moveCarousel(type, 1);
            }, 5000);
        }

        function moveCarousel(type, direction) {
            const carousel = carousels[type];
            carousel.currentIndex += direction;

            if (carousel.currentIndex < 0) {
                carousel.currentIndex = carousel.totalSlides - 1;
            } else if (carousel.currentIndex >= carousel.totalSlides) {
                carousel.currentIndex = 0;
            }

            updateCarousel(type);
        }

        function goToSlide(type, index) {
            carousels[type].currentIndex = index;
            updateCarousel(type);
        }

        function updateCarousel(type) {
            const track = document.getElementById(`${type}Track`);
            const dotsContainer = document.getElementById(`${type}Dots`);
            const carousel = carousels[type];

            if (!track) return;

            // Calculate slide width based on screen size
            let slidesToShow = 1;
            if (window.innerWidth >= 1024) {
                slidesToShow = type === 'doctor' ? 3 : 1;
            } else if (window.innerWidth >= 768) {
                slidesToShow = type === 'doctor' ? 2 : 1;
            }

            const slideWidth = 100 / slidesToShow;
            const offset = -carousel.currentIndex * slideWidth;
            track.style.transform = `translateX(${offset}%)`;

            // Update dots
            if (dotsContainer) {
                const dots = dotsContainer.children;
                for (let i = 0; i < dots.length; i++) {
                    dots[i].style.backgroundColor = i === carousel.currentIndex ? '#06b6d4' : '#cbd5e1';
                    dots[i].style.width = i === carousel.currentIndex ? '2rem' : '0.5rem';
                }
            }
        }

        // Initialize all carousels
        initCarousel('doctor');
        initCarousel('testimonial');
        initCarousel('event');

        // Update carousel on window resize
        window.addEventListener('resize', () => {
            updateCarousel('doctor');
            updateCarousel('testimonial');
            updateCarousel('event');
        });

        // Active Navigation Link
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('text-white');
                link.classList.add('text-slate-300');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.remove('text-slate-300');
                    link.classList.add('text-white');
                }
            });
        });


         function openModal() {
    document.getElementById('appointmentModal').classList.remove('hidden');
  }
  function closeModal() {
    document.getElementById('appointmentModal').classList.add('hidden');
  }