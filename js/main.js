/* ============================================
   TRAVELLO - Main JavaScript
   All interactions and functionality
   ============================================ */

// ===== LOADER =====
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
    }, 1200);
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== MOBILE MENU =====
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });
}

// ===== ANIMATED COUNTERS =====
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        if (counter.dataset.animated) return;
        counter.dataset.animated = 'true';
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
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.querySelector('.counter')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    scrollObserver.observe(el);
});

// ===== CALENDAR =====
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedDate = null;

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function getAvailability(year, month, day) {
    const seed = (year * 100 + month * 10 + day) % 10;
    if (seed < 5) return 'available';
    if (seed < 8) return 'limited';
    return 'booked';
}

function renderCalendar() {
    const grid = document.getElementById('calendarGrid');
    if (!grid) return;
    
    grid.querySelectorAll('.calendar-day').forEach(d => d.remove());

    const monthEl = document.getElementById('calendarMonth');
    if (monthEl) monthEl.textContent = `${monthNames[currentMonth]} ${currentYear}`;

    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const startDay = firstDay === 0 ? 6 : firstDay - 1;

    for (let i = 0; i < startDay; i++) {
        const empty = document.createElement('div');
        empty.className = 'calendar-day empty';
        grid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        const avail = getAvailability(currentYear, currentMonth, day);
        dayEl.className = `calendar-day ${avail}`;
        dayEl.textContent = day;

        if (avail !== 'booked') {
            dayEl.addEventListener('click', () => {
                document.querySelectorAll('.calendar-day.selected').forEach(d => d.classList.remove('selected'));
                dayEl.classList.add('selected');
                selectedDate = day;
                showBookingInfo(day);
            });
        }

        grid.appendChild(dayEl);
    }
}

function showBookingInfo(day) {
    const info = document.getElementById('bookingInfo');
    if (!info) return;
    info.classList.add('active');
    const dateStr = `${day} ${monthNames[currentMonth]} ${currentYear}`;
    const titleEl = info.querySelector('.booking-info-title');
    if (titleEl) titleEl.textContent = `Safari Experience — ${dateStr}`;
}

const calPrev = document.getElementById('calPrev');
const calNext = document.getElementById('calNext');

if (calPrev) {
    calPrev.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) { currentMonth = 11; currentYear--; }
        renderCalendar();
    });
}

if (calNext) {
    calNext.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) { currentMonth = 0; currentYear++; }
        renderCalendar();
    });
}

renderCalendar();

// ===== TESTIMONIALS CAROUSEL =====
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const testimonialDots = document.querySelectorAll('.testimonial-dot');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialSlides.forEach(s => s.classList.remove('active'));
    testimonialDots.forEach(d => d.classList.remove('active'));
    if (testimonialSlides[index]) testimonialSlides[index].classList.add('active');
    if (testimonialDots[index]) testimonialDots[index].classList.add('active');
    currentTestimonial = index;
}

testimonialDots.forEach(dot => {
    dot.addEventListener('click', () => {
        showTestimonial(parseInt(dot.getAttribute('data-index')));
    });
});

if (testimonialSlides.length > 0) {
    setInterval(() => {
        const next = (currentTestimonial + 1) % testimonialSlides.length;
        showTestimonial(next);
    }, 5000);
}

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const answer = item.querySelector('.faq-answer');
        const isActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(faq => {
            faq.classList.remove('active');
            const ans = faq.querySelector('.faq-answer');
            if (ans) ans.style.maxHeight = '0';
        });

        if (!isActive) {
            item.classList.add('active');
            if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
        }
    });
});

// ===== MULTI-STEP FORM =====
let currentFormStep = 1;
const formSteps = document.querySelectorAll('.form-step');
const stepIndicators = document.querySelectorAll('.form-step-indicator');

function showFormStep(step) {
    formSteps.forEach(s => s.classList.remove('active'));
    stepIndicators.forEach(s => s.classList.remove('active'));

    const activeStep = document.querySelector(`.form-step[data-step="${step}"]`);
    if (activeStep) activeStep.classList.add('active');
    
    for (let i = 1; i <= step; i++) {
        const indicator = document.querySelector(`.form-step-indicator[data-step="${i}"]`);
        if (indicator) indicator.classList.add('active');
    }
    currentFormStep = step;
}

// Business type selection
document.querySelectorAll('#businessType .form-option').forEach(opt => {
    opt.addEventListener('click', () => {
        document.querySelectorAll('#businessType .form-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
    });
});

// Service need selection
document.querySelectorAll('#serviceNeed .form-option').forEach(opt => {
    opt.addEventListener('click', () => {
        document.querySelectorAll('#serviceNeed .form-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
    });
});

const step1Next = document.getElementById('step1Next');
const step2Back = document.getElementById('step2Back');
const step2Next = document.getElementById('step2Next');
const step3Back = document.getElementById('step3Back');

if (step1Next) step1Next.addEventListener('click', () => showFormStep(2));
if (step2Back) step2Back.addEventListener('click', () => showFormStep(1));
if (step2Next) step2Next.addEventListener('click', () => showFormStep(3));
if (step3Back) step3Back.addEventListener('click', () => showFormStep(2));

// Form submission
const enquiryForm = document.getElementById('enquiryForm');
if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(enquiryForm);
        const businessType = document.querySelector('#businessType .form-option.selected')?.getAttribute('data-value') || '';
        const serviceNeed = document.querySelector('#serviceNeed .form-option.selected')?.getAttribute('data-value') || '';

        const subject = encodeURIComponent(`New Enquiry from ${formData.get('name') || 'Website Visitor'} — ${businessType}`);
        const body = encodeURIComponent(
            `Business Type: ${businessType}\nService Needed: ${serviceNeed}\n\nName: ${formData.get('name') || 'N/A'}\nCompany: ${formData.get('company') || 'N/A'}\nEmail: ${formData.get('email') || 'N/A'}\nPhone: ${formData.get('phone') || 'N/A'}\n\nMessage:\n${formData.get('message') || 'N/A'}`
        );

        window.location.href = `mailto:graphiczandwebdezign@gmail.com?subject=${subject}&body=${body}`;
        
        // Show success message
        const formContainer = document.querySelector('.enquiry-form-container');
        if (formContainer) {
            formContainer.innerHTML = `
                <div style="text-align: center; padding: 60px 20px;">
                    <div style="font-size: 3rem; margin-bottom: 20px;">✅</div>
                    <h3 style="color: var(--white); font-size: 1.5rem; margin-bottom: 12px;">Thank You!</h3>
                    <p style="color: rgba(255,255,255,0.7); font-size: 1rem; margin-bottom: 24px;">Your enquiry is on its way. We'll get back to you within 24 hours.</p>
                    <p style="color: rgba(255,255,255,0.5); font-size: 0.85rem;">Your email client should have opened. If not, please email us directly at graphiczandwebdezign@gmail.com</p>
                </div>
            `;
        }
    });
}

// ===== CTA POPUP =====
let popupShown = false;
const ctaPopup = document.getElementById('ctaPopup');

if (ctaPopup) {
    setTimeout(() => {
        if (!popupShown && !sessionStorage.getItem('popupDismissed')) {
            ctaPopup.classList.add('show');
            popupShown = true;
        }
    }, 30000);

    const ctaClose = document.getElementById('ctaPopupClose');
    const ctaDismiss = document.getElementById('ctaPopupDismiss');
    const ctaPrimary = ctaPopup.querySelector('.cta-popup-btn.primary');

    if (ctaClose) {
        ctaClose.addEventListener('click', () => {
            ctaPopup.classList.remove('show');
            sessionStorage.setItem('popupDismissed', 'true');
        });
    }

    if (ctaDismiss) {
        ctaDismiss.addEventListener('click', (e) => {
            e.preventDefault();
            ctaPopup.classList.remove('show');
            sessionStorage.setItem('popupDismissed', 'true');
        });
    }

    if (ctaPrimary) {
        ctaPrimary.addEventListener('click', () => {
            ctaPopup.classList.remove('show');
        });
    }
}

// ===== PORTFOLIO MODAL =====
const portfolioData = {
    safari: {
        title: 'Wild Africa Safaris',
        industry: 'Safari & Wildlife',
        img: 'images/hero-safari.jpg',
        description: 'A premium safari booking platform featuring live availability calendars, detailed tour packages with itineraries, and a seamless enquiry system. Built to showcase African wildlife experiences and convert visitors into booked guests.',
        features: ['Live Booking Calendar', 'Tour Package Management', 'WhatsApp Integration', 'Mobile-First Design', 'Guest Reviews Section', 'Enquiry Form System']
    },
    beach: {
        title: 'Coastal Escape Travel',
        industry: 'Luxury Beach Holidays',
        img: 'images/beach-destination.jpg',
        description: 'A luxury beach holiday platform designed to showcase tropical destinations and exclusive resort packages. Features destination search, package comparison and direct booking enquiries.',
        features: ['Destination Search', 'Package Comparison', 'Resort Gallery', 'Price Calculator', 'Booking Enquiry System', 'Travel Insurance Integration']
    },
    city: {
        title: 'Urban Explorer',
        industry: 'City Experiences',
        img: 'images/city-tours.jpg',
        description: 'An interactive city tours platform with integrated maps, experience categories, and event booking. Designed to help tourists discover and book city experiences seamlessly.',
        features: ['Interactive Maps', 'Experience Categories', 'Event Booking', 'Multi-Language Support', 'Review System', 'Group Bookings']
    },
    alpine: {
        title: 'Alpine Adventures',
        industry: 'Adventure Tourism',
        img: 'images/mountain-adventure.jpg',
        description: 'An adventure tourism website featuring activity difficulty ratings, group booking management, and seasonal availability. Built for thrill-seekers and adventure companies alike.',
        features: ['Difficulty Ratings', 'Group Bookings', 'Seasonal Calendar', 'Equipment Lists', 'Weather Integration', 'Safety Information']
    },
    horizon: {
        title: 'Horizon Travel Co.',
        industry: 'International Tours',
        img: 'images/cruise-travel.jpg',
        description: 'A multi-destination international tour platform with package comparisons, detailed itineraries, and a sophisticated booking enquiry system for global travel experiences.',
        features: ['Multi-Destination Search', 'Package Comparison', 'Detailed Itineraries', 'Currency Support', 'Testimonial System', 'Blog/Travel Guides']
    },
    island: {
        title: 'Island Routes',
        industry: 'Luxury Island Travel',
        img: 'images/tropical-island.jpg',
        description: 'A luxury island hopping and cruise platform with itinerary builder, accommodation packages, and exclusive experience bookings for discerning travellers.',
        features: ['Itinerary Builder', 'Accommodation Packages', 'Cruise Schedules', 'Experience Add-Ons', 'VIP Services', 'Concierge Integration']
    },
    europe: {
        title: 'EuroVoyage Tours',
        industry: 'European Travel',
        img: 'images/destination-europe.jpg',
        description: 'A comprehensive European tour platform featuring multi-country itineraries, guided tour bookings, and cultural experience packages across 20+ destinations.',
        features: ['Multi-Country Itineraries', 'Guided Tour Booking', 'Cultural Packages', 'Transport Integration', 'Accommodation Matching', 'Seasonal Deals']
    },
    wine: {
        title: 'Vineyard Escapes',
        industry: 'Wine Tourism',
        img: 'images/wine-tour.jpg',
        description: 'A specialized wine tourism platform showcasing estate tours, tasting experiences, and wine route packages across premium wine regions.',
        features: ['Estate Profiles', 'Tasting Bookings', 'Wine Route Maps', 'Event Calendar', 'Membership System', 'Gift Vouchers']
    },
    lodge: {
        title: 'Serengeti Lodge',
        industry: 'Luxury Accommodation',
        img: 'images/luxury-resort.jpg',
        description: 'A luxury lodge booking website with room availability, seasonal packages, and exclusive safari experience add-ons integrated with a direct booking engine.',
        features: ['Room Availability', 'Seasonal Packages', 'Safari Add-Ons', 'Direct Booking', 'Gallery Tours', 'Guest Portal']
    }
};

document.querySelectorAll('.portfolio-card').forEach(card => {
    card.addEventListener('click', () => {
        const project = card.getAttribute('data-project');
        const data = portfolioData[project];
        if (!data) return;

        const modal = document.getElementById('portfolioModal');
        if (!modal) return;

        const modalImg = document.getElementById('modalImg');
        const modalTitle = document.getElementById('modalTitle');
        const modalIndustry = document.getElementById('modalIndustry');
        const modalDescription = document.getElementById('modalDescription');
        const modalFeatures = document.getElementById('modalFeatures');

        if (modalImg) modalImg.style.backgroundImage = `url('${data.img}')`;
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalIndustry) modalIndustry.textContent = data.industry;
        if (modalDescription) modalDescription.textContent = data.description;
        if (modalFeatures) {
            modalFeatures.innerHTML = data.features.map(f => `<div class="modal-feature"><i class="fas fa-check-circle"></i> ${f}</div>`).join('');
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

const modalClose = document.getElementById('modalClose');
const portfolioModal = document.getElementById('portfolioModal');

if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

if (portfolioModal) {
    portfolioModal.addEventListener('click', (e) => {
        if (e.target === portfolioModal) closeModal();
    });
}

function closeModal() {
    const modal = document.getElementById('portfolioModal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== DEMO DATE PICKER =====
const demoDatePicker = document.getElementById('demoDatePicker');
const demoCalendarPopup = document.getElementById('demoCalendarPopup');
const demoCalDays = document.getElementById('demoCalDays');
const demoCalMonthYear = document.getElementById('demoCalMonthYear');
const demoDateDisplay = document.getElementById('demoDateDisplay');

let demoSelectedDate = new Date(2027, 2, 15); // March 15, 2027
let demoCurrentMonth = 2; // March (0-indexed)
let demoCurrentYear = 2027;

const demoMonthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const demoShortMonthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Toggle calendar popup
demoDatePicker.addEventListener('click', (e) => {
    e.stopPropagation();
    demoCalendarPopup.style.display = demoCalendarPopup.style.display === 'none' ? 'block' : 'none';
    if (demoCalendarPopup.style.display === 'block') {
        renderDemoCalendar();
    }
});

// Close calendar when clicking outside
document.addEventListener('click', (e) => {
    if (!demoDatePicker.contains(e.target)) {
        demoCalendarPopup.style.display = 'none';
    }
});

// Prevent calendar from closing when clicking inside it
demoCalendarPopup.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Navigate months
document.getElementById('demoCalPrev').addEventListener('click', () => {
    demoCurrentMonth--;
    if (demoCurrentMonth < 0) {
        demoCurrentMonth = 11;
        demoCurrentYear--;
    }
    renderDemoCalendar();
});

document.getElementById('demoCalNext').addEventListener('click', () => {
    demoCurrentMonth++;
    if (demoCurrentMonth > 11) {
        demoCurrentMonth = 0;
        demoCurrentYear++;
    }
    renderDemoCalendar();
});

// Render demo calendar
function renderDemoCalendar() {
    demoCalMonthYear.textContent = `${demoMonthNames[demoCurrentMonth]} ${demoCurrentYear}`;
    demoCalDays.innerHTML = '';

    const firstDay = new Date(demoCurrentYear, demoCurrentMonth, 1).getDay();
    const daysInMonth = new Date(demoCurrentYear, demoCurrentMonth + 1, 0).getDate();
    const startDay = firstDay === 0 ? 6 : firstDay - 1; // Adjust for Monday start

    // Add empty cells for days before month starts
    for (let i = 0; i < startDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.style.cssText = 'text-align: center; padding: 8px; font-size: 0.85rem; color: transparent;';
        demoCalDays.appendChild(emptyCell);
    }

    // Add day cells
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        const date = new Date(demoCurrentYear, demoCurrentMonth, day);
        const isSelected = date.toDateString() === demoSelectedDate.toDateString();
        const isPast = date < new Date();
        
        dayCell.textContent = day;
        dayCell.style.cssText = `
            text-align: center; 
            padding: 8px; 
            font-size: 0.85rem; 
            cursor: ${isPast ? 'not-allowed' : 'pointer'}; 
            border-radius: 50%;
            transition: all 0.2s ease;
            ${isPast ? 'color: #d1d5db;' : 'color: var(--charcoal);'}
            ${isSelected ? 'background: var(--ocean-blue); color: white; font-weight: 700;' : ''}
        `;

        if (!isPast) {
            dayCell.addEventListener('mouseenter', () => {
                if (!isSelected) {
                    dayCell.style.background = 'var(--pastel-blue)';
                }
            });
            dayCell.addEventListener('mouseleave', () => {
                if (!isSelected) {
                    dayCell.style.background = 'transparent';
                }
            });
            dayCell.addEventListener('click', () => {
                demoSelectedDate = date;
                demoDateDisplay.innerHTML = `<span>${day} ${demoShortMonthNames[demoCurrentMonth]} ${demoCurrentYear}</span><i class="fas fa-calendar" style="color: var(--ocean-blue); font-size: 0.85rem;"></i>`;
                demoCalendarPopup.style.display = 'none';
                renderDemoCalendar();
            });
        }

        demoCalDays.appendChild(dayCell);
    }
}

// ===== DEMO WIDGET =====
let guestCount = 2;
const guestCountEl = document.getElementById('guestCount');
const demoPriceEl = document.getElementById('demoPrice');

const guestPlus = document.getElementById('guestPlus');
const guestMinus = document.getElementById('guestMinus');

if (guestPlus) {
    guestPlus.addEventListener('click', () => {
        if (guestCount < 10) {
            guestCount++;
            if (guestCountEl) guestCountEl.textContent = guestCount;
        }
    });
}

if (guestMinus) {
    guestMinus.addEventListener('click', () => {
        if (guestCount > 1) {
            guestCount--;
            if (guestCountEl) guestCountEl.textContent = guestCount;
        }
    });
}

const demoBookBtn = document.getElementById('demoBookBtn');
if (demoBookBtn) {
    demoBookBtn.addEventListener('click', () => {
        const msg = encodeURIComponent(`Hi Travello, I'm interested in booking the Kruger Safari Experience for ${guestCount} guest(s). Could you please provide more details?`);
        window.open(`https://wa.me/27780650069?text=${msg}`, '_blank');
    });
}

// ===== BOOKING ENQUIRY FROM CALENDAR =====
const bookingEnquiryBtn = document.querySelector('.booking-enquiry-btn');
if (bookingEnquiryBtn) {
    bookingEnquiryBtn.addEventListener('click', () => {
        if (selectedDate) {
            const dateStr = `${selectedDate} ${monthNames[currentMonth]} ${currentYear}`;
            const msg = encodeURIComponent(`Hi Travello, I'd like to book a Safari Experience on ${dateStr} for 2 guests. Please send me more details.`);
            window.open(`https://wa.me/27780650069?text=${msg}`, '_blank');
        } else {
            alert('Please select a date on the calendar first.');
        }
    });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ===== KEYBOARD ACCESSIBILITY =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        if (ctaPopup) ctaPopup.classList.remove('show');
    }
});

// ===== PLUGIN TABS (for services page) =====
function initPluginTabs() {
    const tabs = document.querySelectorAll('.plugin-tab');
    const panels = document.querySelectorAll('.plugin-panel');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-tab');
            
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            
            tab.classList.add('active');
            const panel = document.querySelector(`.plugin-panel[data-panel="${target}"]`);
            if (panel) panel.classList.add('active');
        });
    });
}

initPluginTabs();

// ===== INTERACTIVE PACKAGE TOGGLE =====
function initPackageToggle() {
    const toggleBtns = document.querySelectorAll('.package-toggle-btn');
    const toggleContents = document.querySelectorAll('.package-toggle-content');
    
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-package');
            
            // Update button styles
            toggleBtns.forEach(b => {
                b.style.background = 'transparent';
                b.style.color = 'var(--ocean-blue)';
            });
            btn.style.background = 'var(--ocean-blue)';
            btn.style.color = 'var(--white)';
            
            // Show/hide content
            toggleContents.forEach(c => {
                c.style.display = 'none';
            });
            const content = document.querySelector(`.package-toggle-content[data-content="${target}"]`);
            if (content) {
                content.style.display = 'block';
                content.style.animation = 'fadeIn 0.4s ease';
            }
        });
    });
}

initPackageToggle();

// ===== PARALLAX EFFECTS =====
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    
    // Parallax for sky elements
    const clouds = document.querySelectorAll('.cloud');
    clouds.forEach((cloud, i) => {
        const speed = 0.1 + (i * 0.02);
        cloud.style.transform = `translateX(${scrolled * speed}px)`;
    });
});

// ===== IMAGE LAZY LOADING =====
if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imgObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imgObserver.observe(img);
    });
}

// ===== ACTIVE NAV LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});
