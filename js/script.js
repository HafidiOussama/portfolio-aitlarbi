// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1000);
});

// Theme Toggle
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('i');

// Check for saved theme or prefered color scheme
const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.classList.remove('bx-moon');
    themeIcon.classList.add('bx-sun');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('bx-moon');
        themeIcon.classList.add('bx-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.remove('bx-sun');
        themeIcon.classList.add('bx-moon');
        localStorage.setItem('theme', 'light');
    }
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const closeMenu = document.querySelector('.close-menu');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
    nav.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    nav.classList.remove('active');
});

// Navigation
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

function setActiveLink() {
    let index = sections.length;

    while(--index && window.scrollY + 100 < sections[index].offsetTop) {}

    navLinks.forEach(link => link.classList.remove('active'));
    if (navLinks[index]) {
        navLinks[index].classList.add('active');
    }
}

setActiveLink();
window.addEventListener('scroll', setActiveLink);

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        // Close mobile menu if open
        nav.classList.remove('active');

        // Update active nav link
        navLinks.forEach(navLink => navLink.classList.remove('active'));
        link.classList.add('active');

        // Scroll to section
        window.scrollTo({
            top: targetSection.offsetTop - 80,
            behavior: 'smooth'
        });
    });
});

// Typing Animation
const typingText = document.querySelector('.typing-text');
const phrases = [
    "Ingénieure en Systèmes Embarqués et Électronique Automobile",
    "Développeuse de Solutions Embarquées pour Véhicules Intelligents",
    "Ingénieure en Systèmes Embarqués & Technologies Automobile"
];
let phraseIndex = 0;
let letterIndex = 0;
let currentPhrase = [];
let isDeleting = false;
let isEnd = false;

function type() {
    isEnd = false;

    if (phraseIndex === phrases.length) {
        phraseIndex = 0;
    }

    const currentPhraseChars = phrases[phraseIndex].split('');

    if (!isDeleting && letterIndex <= currentPhraseChars.length) {
        currentPhrase.push(currentPhraseChars[letterIndex]);
        letterIndex++;
        typingText.innerHTML = currentPhrase.join('');
    }

    if (isDeleting && letterIndex >= 0) {
        currentPhrase.pop();
        letterIndex--;
        typingText.innerHTML = currentPhrase.join('');
    }

    if (letterIndex === currentPhraseChars.length) {
        isEnd = true;
        isDeleting = true;
    }

    if (isDeleting && letterIndex === 0) {
        currentPhrase = [];
        isDeleting = false;
        phraseIndex++;
    }

    const speedUp = Math.random() * 80 + 50;
    const normalSpeed = Math.random() * 150 + 50;
    const time = isEnd ? 2000 : isDeleting ? speedUp : normalSpeed;

    setTimeout(type, time);
}

type();

// Resume Tabs
const resumeTabs = document.querySelectorAll('.resume-tab');
const resumeSections = document.querySelectorAll('.resume-section');

resumeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabId = tab.getAttribute('data-tab');
        
        resumeTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        resumeSections.forEach(section => {
            section.classList.remove('active');
            if (section.id === `${tabId}-content`) {
                section.classList.add('active');
            }
        });
    });
});

// Portfolio Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        portfolioItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Contact Form
const contactForm = document.getElementById('contact-form');
const popupMessage = document.querySelector('.popup-message');

contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    const formData = new FormData(contactForm);

    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        if (response.ok) {
            popupMessage.classList.add('show');
            
            setTimeout(() => {
                popupMessage.classList.remove('show');
            }, 5000);

            contactForm.reset();
        } else {
            alert("Oops! Quelque chose s'est mal passé. Veuillez réessayer.");
        }
    } catch (error) {
        alert("Une erreur s'est produite. Veuillez réessayer plus tard.");
    }
});

// Scroll Animations
function animateOnScroll() {
    const serviceCards = document.querySelectorAll('.service-card');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const contactItems = document.querySelectorAll('.contact-item');
    const contactFormEl = document.querySelector('.contact-form');
    const formGroups = document.querySelectorAll('.form-group');
    const submitBtn = document.querySelector('.submit-btn');
    const resumeItems = document.querySelectorAll('.resume-item');
    const skillItems = document.querySelectorAll('.skill-item');

    // Service Cards Animation
    serviceCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (cardTop < windowHeight - 100) {
            card.classList.add('animate');
        }
    });

    // Portfolio Items Animation
    portfolioItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (itemTop < windowHeight - 100) {
            item.classList.add('animate');
        }
    });

    // Contact Section Animation
    const contactTop = document.getElementById('contact').getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (contactTop < windowHeight - 100) {
        contactItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animate');
            }, index * 200);
        });
        
        contactFormEl.classList.add('animate');
        
        formGroups.forEach((group, index) => {
            setTimeout(() => {
                group.classList.add('animate');
            }, index * 100);
        });
        
        setTimeout(() => {
            submitBtn.classList.add('animate');
        }, 600);
    }

    // Resume Items Animation
    const resumeTop = document.getElementById('resume').getBoundingClientRect().top;
    
    if (resumeTop < windowHeight - 100) {
        resumeItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animate');
            }, index * 200);
        });
        
        skillItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animate');
            }, index * 100);
        });
    }
}

window.addEventListener('scroll', animateOnScroll);
animateOnScroll(); // Run once on load

// Progress Bar
const progressBar = document.querySelector('.progress-bar');

function updateProgressBar() {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrollTop = window.pageYOffset;
    const progress = (scrollTop / documentHeight) * 100;
    
    progressBar.style.width = `${progress}%`;
}

window.addEventListener('scroll', updateProgressBar);

// Back to Top Button
const backToTop = document.querySelector('.back-to-top');

function toggleBackToTop() {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
}

window.addEventListener('scroll', toggleBackToTop);

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Section Transitions
function handleSectionTransitions() {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight - 100 && sectionTop > -100) {
            section.classList.add('active');
        }
    });
}

window.addEventListener('scroll', handleSectionTransitions);
handleSectionTransitions(); // Run once on load