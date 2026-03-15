/* ============================================
   INTERIORISMO DESIGN - JavaScript
   Navigation, Slider, Calendar, Booking System
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === Navigation ===
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');

    // Scroll behavior
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Navbar background
        if (scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top
        if (scrollY > 600) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }

        // Active nav link
        updateActiveNav();

        // Animate stats
        animateStats();

        // Reveal animations
        revealElements();
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    // Back to top
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Active nav based on scroll
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // === Hero Slider ===
    {
        const slides = document.querySelectorAll('.hero-slide');
        const dots = document.querySelectorAll('.slider-dot');
        let currentSlide = 0;
        let slideInterval;

        function goToSlide(index) {
            slides[currentSlide].classList.remove('active');
            dots[currentSlide].classList.remove('active');
            currentSlide = index;
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }

        function nextSlide() {
            goToSlide((currentSlide + 1) % slides.length);
        }

        function startSlider() {
            slideInterval = setInterval(nextSlide, 6000);
        }

        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                clearInterval(slideInterval);
                goToSlide(Number.parseInt(dot.dataset.slide, 10));
                startSlider();
            });
        });

        startSlider();
    }

    // === Stats Counter Animation ===
    let statsAnimated = false;

    function animateStats() {
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection || statsAnimated) return;

        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
            statsAnimated = true;
            const counters = document.querySelectorAll('.stat-number');

            counters.forEach(counter => {
                const target = Number.parseInt(counter.dataset.target, 10);
                const duration = 2000;
                const startTime = performance.now();

                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.round(eased * target);
                    counter.textContent = current;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }

                requestAnimationFrame(updateCounter);
            });
        }
    }

    // === Reveal Animations ===
    function revealElements() {
        const reveals = document.querySelectorAll('.service-card, .project-card, .testimonial-card, .about-feature, .contact-item');
        reveals.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.88) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    }

    // Initial styles for reveal elements
    document.querySelectorAll('.service-card, .project-card, .testimonial-card, .about-feature, .contact-item').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${i % 6 * 0.1}s, transform 0.6s ease ${i % 6 * 0.1}s`;
    });

    // === Projects Filter ===
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            projectCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // === Booking System ===
    const bookingState = {
        step: 1,
        projectType: null,
        budget: null,
        notes: '',
        selectedDate: null,
        selectedTime: null,
        clientName: '',
        clientEmail: '',
        clientPhone: '',
        clientCity: ''
    };

    // Elements
    const steps = document.querySelectorAll('.booking-steps .step');


    const step1 = document.getElementById('bookingStep1');
    const step2 = document.getElementById('bookingStep2');
    const step3 = document.getElementById('bookingStep3');
    const successStep = document.getElementById('bookingSuccess');

    const toStep2Btn = document.getElementById('toStep2');
    const toStep3Btn = document.getElementById('toStep3');
    const backToStep1Btn = document.getElementById('backToStep1');
    const backToStep2Btn = document.getElementById('backToStep2');
    const submitBtn = document.getElementById('submitBooking');

    // Step 1: Project type & budget selection
    const projectRadios = document.querySelectorAll('input[name="projectType"]');
    const budgetRadios = document.querySelectorAll('input[name="budget"]');
    const projectNotes = document.getElementById('projectNotes');

    function validateStep1() {
        const projectSelected = document.querySelector('input[name="projectType"]:checked');
        const budgetSelected = document.querySelector('input[name="budget"]:checked');
        toStep2Btn.disabled = !(projectSelected && budgetSelected);
    }

    projectRadios.forEach(r => r.addEventListener('change', () => {
        bookingState.projectType = r.value;
        validateStep1();
    }));

    budgetRadios.forEach(r => r.addEventListener('change', () => {
        bookingState.budget = r.value;
        validateStep1();
    }));

    projectNotes.addEventListener('input', () => {
        bookingState.notes = projectNotes.value;
    });

    // Navigate steps
    function showStep(stepNum) {
        bookingState.step = stepNum;

        [step1, step2, step3, successStep].forEach(s => s.classList.add('hidden'));

        steps.forEach((s, i) => {
            s.classList.remove('active', 'completed');
            if (i + 1 < stepNum) s.classList.add('completed');
            if (i + 1 === stepNum) s.classList.add('active');
        });

        switch (stepNum) {
            case 1: step1.classList.remove('hidden'); break;
            case 2: step2.classList.remove('hidden'); break;
            case 3:
                step3.classList.remove('hidden');
                updateSummary();
                break;
            case 4: successStep.classList.remove('hidden'); break;
        }
    }

    toStep2Btn.addEventListener('click', () => showStep(2));
    backToStep1Btn.addEventListener('click', () => showStep(1));
    toStep3Btn.addEventListener('click', () => showStep(3));
    backToStep2Btn.addEventListener('click', () => showStep(2));

    // === Calendar ===
    let calendarDate = new Date();
    const calMonth = document.getElementById('calMonth');
    const calDays = document.getElementById('calDays');
    const calPrev = document.getElementById('calPrev');
    const calNext = document.getElementById('calNext');
    const timeSlotsContainer = document.getElementById('timeSlots');
    const timeSlotsHint = document.getElementById('timeSlotsHint');

    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const timeSlotsMorning = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00'];
    const timeSlotsAfternoon = ['16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'];

    function renderCalendar() {
        const year = calendarDate.getFullYear();
        const month = calendarDate.getMonth();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        calMonth.textContent = `${monthNames[month]} ${year}`;
        calDays.innerHTML = '';

        const firstDay = new Date(year, month, 1);
        let startDay = firstDay.getDay(); // 0=Sun
        startDay = startDay === 0 ? 6 : startDay - 1; // Convert to Mon=0

        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Empty cells
        for (let i = 0; i < startDay; i++) {
            const empty = document.createElement('button');
            empty.className = 'cal-day empty';
            empty.disabled = true;
            calDays.appendChild(empty);
        }

        // Days
        for (let d = 1; d <= daysInMonth; d++) {
            const dayDate = new Date(year, month, d);
            const btn = document.createElement('button');
            btn.className = 'cal-day';
            btn.textContent = d;

            const dayOfWeek = dayDate.getDay();

            // Check if past or sunday
            if (dayDate < today || dayOfWeek === 0) {
                btn.classList.add('disabled');
                btn.disabled = true;
            } else {
                btn.addEventListener('click', () => selectDate(dayDate, btn));
            }

            // Today
            if (dayDate.getTime() === today.getTime()) {
                btn.classList.add('today');
            }

            // Selected
            if (dayDate.getTime() === bookingState.selectedDate?.getTime()) {
                btn.classList.add('selected');
            }

            calDays.appendChild(btn);
        }
    }

    function selectDate(date, btn) {
        bookingState.selectedDate = date;
        bookingState.selectedTime = null;
        toStep3Btn.disabled = true;

        // Update calendar UI
        document.querySelectorAll('.cal-day').forEach(d => d.classList.remove('selected'));
        btn.classList.add('selected');

        // Show time slots
        renderTimeSlots(date);
    }

    function renderTimeSlots(date) {
        timeSlotsHint.style.display = 'none';
        timeSlotsContainer.innerHTML = '';

        const dayOfWeek = date.getDay();
        let slots = [];

        if (dayOfWeek === 6) {
            // Saturday - cita previa, fewer slots
            slots = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];
        } else {
            slots = [...timeSlotsMorning, ...timeSlotsAfternoon];
        }

        // Randomly disable some slots to simulate availability
        const seed = date.getDate() + date.getMonth() * 31;
        const unavailable = new Set();
        for (let i = 0; i < 3; i++) {
            unavailable.add(slots[(seed * (i + 3) + i * 7) % slots.length]);
        }

        if (dayOfWeek === 6) {
            const label = document.createElement('div');
            label.className = 'slots-label';
            label.innerHTML = '<strong style="font-size:12px;color:#b8956a;text-transform:uppercase;letter-spacing:1px;">Sábado - Cita Previa</strong>';
            label.style.gridColumn = '1 / -1';
            label.style.marginBottom = '8px';
            timeSlotsContainer.appendChild(label);
        }

        slots.forEach(time => {
            const slot = document.createElement('button');
            slot.className = 'time-slot';
            slot.textContent = time;

            if (unavailable.has(time)) {
                slot.disabled = true;
                slot.style.opacity = '0.3';
                slot.style.cursor = 'not-allowed';
                slot.textContent = time + ' ✕';
            } else {
                slot.addEventListener('click', () => selectTime(time, slot));
            }

            timeSlotsContainer.appendChild(slot);
        });
    }

    function selectTime(time, btn) {
        bookingState.selectedTime = time;
        document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
        btn.classList.add('selected');
        toStep3Btn.disabled = false;
    }

    calPrev.addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        const now = new Date();
        if (calendarDate.getFullYear() < now.getFullYear() ||
            (calendarDate.getFullYear() === now.getFullYear() && calendarDate.getMonth() < now.getMonth())) {
            calendarDate = new Date(now.getFullYear(), now.getMonth(), 1);
        }
        renderCalendar();
    });

    calNext.addEventListener('click', () => {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        renderCalendar();
    });

    renderCalendar();

    // === Step 3: Contact Form ===
    const clientName = document.getElementById('clientName');
    const clientEmail = document.getElementById('clientEmail');
    const clientPhone = document.getElementById('clientPhone');
    const clientCity = document.getElementById('clientCity');
    const privacyCheck = document.getElementById('privacyCheck');

    function validateStep3() {
        const valid = clientName.value.trim() &&
            clientEmail.value.trim() &&
            clientPhone.value.trim() &&
            privacyCheck.checked;
        submitBtn.disabled = !valid;
    }

    [clientName, clientEmail, clientPhone, clientCity].forEach(input => {
        input.addEventListener('input', validateStep3);
    });
    privacyCheck.addEventListener('change', validateStep3);

    // Project type display names
    const projectTypeNames = {
        'reforma-integral': 'Reforma Integral',
        'cocina': 'Cocina',
        'bano': 'Baño',
        'ceramica': 'Cerámica',
        'carpinteria': 'Carpintería',
        'decoracion': 'Decoración'
    };

    function updateSummary() {
        const summary = document.getElementById('bookingSummary');
        const dateStr = bookingState.selectedDate ?
            bookingState.selectedDate.toLocaleDateString('es-ES', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            }) : '';

        summary.innerHTML = `
            <div class="summary-title">Resumen de tu cita</div>
            <div class="summary-row">
                <span class="summary-label">Tipo de proyecto</span>
                <span class="summary-value">${projectTypeNames[bookingState.projectType] || ''}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Presupuesto estimado</span>
                <span class="summary-value">${bookingState.budget || ''}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Fecha</span>
                <span class="summary-value">${dateStr}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Hora</span>
                <span class="summary-value">${bookingState.selectedTime || ''}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Ubicación</span>
                <span class="summary-value">Showroom - Polg. Ind. Poliviso, El Viso del Alcor</span>
            </div>
        `;
    }

    // Submit booking
    submitBtn.addEventListener('click', () => {
        bookingState.clientName = clientName.value.trim();
        bookingState.clientEmail = clientEmail.value.trim();
        bookingState.clientPhone = clientPhone.value.trim();
        bookingState.clientCity = clientCity.value.trim();

        // Simulate submission
        submitBtn.innerHTML = `
            <svg class="spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
                <circle cx="12" cy="12" r="10" stroke-dasharray="31.416" stroke-dashoffset="10"/>
            </svg>
            Procesando...
        `;
        submitBtn.disabled = true;

        setTimeout(() => {
            showStep(4);
            showSuccessDetails();
        }, 1500);
    });

    function showSuccessDetails() {
        const details = document.getElementById('successDetails');
        const dateStr = bookingState.selectedDate.toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        details.innerHTML = `
            <div class="summary-row">
                <span class="summary-label">Proyecto</span>
                <span class="summary-value">${projectTypeNames[bookingState.projectType]}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Fecha y hora</span>
                <span class="summary-value">${dateStr} a las ${bookingState.selectedTime}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Cliente</span>
                <span class="summary-value">${bookingState.clientName}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Contacto</span>
                <span class="summary-value">${bookingState.clientEmail}</span>
            </div>
            <div class="summary-row">
                <span class="summary-label">Ubicación</span>
                <span class="summary-value">Polg. Ind. Poliviso, C/ Hortelanos 36, El Viso del Alcor</span>
            </div>
        `;
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // Trigger initial checks
    setTimeout(() => {
        animateStats();
        revealElements();
    }, 100);

    // ===== Testimonials Carousel =====
    const carouselTrack = document.getElementById('carouselTrack');
    const carouselPrev = document.getElementById('carouselPrev');
    const carouselNext = document.getElementById('carouselNext');
    const carouselDotsContainer = document.getElementById('carouselDots');
    const carouselCards = carouselTrack?.querySelectorAll('.testimonial-card');

    if (carouselTrack && carouselCards?.length) {
        let currentSlide = 0;
        const totalSlides = carouselCards.length;
        let autoplayInterval;

        // Create dots
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.classList.add('carousel-dot');
            dot.setAttribute('aria-label', `Reseña ${i + 1}`);
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            carouselDotsContainer.appendChild(dot);
        }

        function goToSlide(index) {
            currentSlide = index;
            carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
            const dots = carouselDotsContainer.querySelectorAll('.carousel-dot');
            dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
        }

        function nextSlide() {
            goToSlide((currentSlide + 1) % totalSlides);
        }

        function prevSlide() {
            goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
        }

        carouselNext?.addEventListener('click', () => {
            nextSlide();
            resetAutoplay();
        });

        carouselPrev?.addEventListener('click', () => {
            prevSlide();
            resetAutoplay();
        });

        // Autoplay
        function startAutoplay() {
            autoplayInterval = setInterval(nextSlide, 6000);
        }

        function resetAutoplay() {
            clearInterval(autoplayInterval);
            startAutoplay();
        }

        startAutoplay();

        // Pause on hover
        carouselTrack.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
        carouselTrack.addEventListener('mouseleave', startAutoplay);

        // Swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        carouselTrack.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carouselTrack.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) nextSlide();
                else prevSlide();
                resetAutoplay();
            }
        }, { passive: true });

        // Keyboard navigation
        carouselTrack.setAttribute('tabindex', '0');
        carouselTrack.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') { nextSlide(); resetAutoplay(); }
            if (e.key === 'ArrowLeft') { prevSlide(); resetAutoplay(); }
        });
    }

});

// Spinner animation
const style = document.createElement('style');
style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
document.head.appendChild(style);
