// Dark/Light Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Image Slider (Carousel)
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.querySelector('.slider-dots');
if (slides.length > 0) {
    // Create dots
    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => showSlide(i));
        dotsContainer.appendChild(dot);
    });
    
    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        document.querySelectorAll('.dot').forEach(dot => dot.classList.remove('active'));
        slideIndex = (n + slides.length) % slides.length;
        slides[slideIndex].classList.add('active');
        document.querySelectorAll('.dot')[slideIndex].classList.add('active');
    }
    
    function nextSlide() { showSlide(slideIndex + 1); }
    function prevSlide() { showSlide(slideIndex - 1); }
    
    document.querySelector('.prev')?.addEventListener('click', prevSlide);
    document.querySelector('.next')?.addEventListener('click', nextSlide);
    setInterval(nextSlide, 5000);
}

// Real-time Clock & Dynamic Greeting
function updateClockAndGreeting() {
    const now = new Date();
    const hours = now.getHours();
    let greeting = '';
    if (hours < 12) greeting = 'Good Morning ☀️';
    else if (hours < 18) greeting = 'Good Afternoon 🌤️';
    else greeting = 'Good Evening 🌙';
    const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const greetingElem = document.getElementById('greeting');
    const clockElem = document.getElementById('clock');
    if (greetingElem) greetingElem.textContent = greeting + ', welcome to RAI!';
    if (clockElem) clockElem.textContent = timeStr;
}
setInterval(updateClockAndGreeting, 1000);
updateClockAndGreeting();

// Gallery Modal Popup
const modal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
const closeModal = document.querySelector('.close-modal');
if (modal) {
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', () => {
            modal.style.display = 'block';
            modalImg.src = img.src;
        });
    });
    closeModal.addEventListener('click', () => modal.style.display = 'none');
    window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
}

// Contact Form Validation
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');
        
        document.querySelectorAll('.error').forEach(el => el.textContent = '');
        
        if (!name.value.trim()) {
            document.getElementById('nameError').textContent = 'Name is required';
            isValid = false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailRegex.test(email.value)) {
            document.getElementById('emailError').textContent = 'Valid email is required';
            isValid = false;
        }
        if (!subject.value.trim()) {
            document.getElementById('subjectError').textContent = 'Subject is required';
            isValid = false;
        }
        if (!message.value.trim()) {
            document.getElementById('messageError').textContent = 'Message cannot be empty';
            isValid = false;
        }
        
        if (isValid) {
            document.getElementById('formSuccess').textContent = '✅ Message sent successfully!';
            contactForm.reset();
            setTimeout(() => document.getElementById('formSuccess').textContent = '', 3000);
        }
    });
}

// Application Form Validation & localStorage
const applyForm = document.getElementById('applicationForm');
if (applyForm) {
    applyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const fullname = document.getElementById('fullname');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const program = document.getElementById('program');
        
        document.querySelectorAll('#applicationForm .error').forEach(el => el.textContent = '');
        
        if (!fullname.value.trim()) {
            document.getElementById('nameError').textContent = 'Full name required';
            valid = false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailRegex.test(email.value)) {
            document.getElementById('emailError').textContent = 'Valid email required';
            valid = false;
        }
        const phoneRegex = /^[\+\d\s\-\(\)]{10,}$/;
        if (!phone.value.trim() || !phoneRegex.test(phone.value)) {
            document.getElementById('phoneError').textContent = 'Valid phone number required';
            valid = false;
        }
        if (!program.value) {
            document.getElementById('programError').textContent = 'Please select a program';
            valid = false;
        }
        
        if (valid) {
            const application = {
                name: fullname.value,
                email: email.value,
                phone: phone.value,
                program: program.value,
                message: document.getElementById('message')?.value || '',
                date: new Date().toISOString()
            };
            let apps = JSON.parse(localStorage.getItem('applications')) || [];
            apps.push(application);
            localStorage.setItem('applications', JSON.stringify(apps));
            document.getElementById('applySuccess').textContent = '✅ Application submitted successfully! We will contact you soon.';
            applyForm.reset();
            setTimeout(() => document.getElementById('applySuccess').textContent = '', 4000);
        }
    });
}

// Counter Animation for About Page Stats
const counters = document.querySelectorAll('.counter');
if (counters.length) {
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const updateCounter = () => {
                count += Math.ceil(target / 50);
                if (count < target) {
                    counter.innerText = count;
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    };
    animateCounters();
}