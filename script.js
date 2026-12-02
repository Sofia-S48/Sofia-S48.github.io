// Reveal elements when they enter the screen

const revealElements = document.querySelectorAll(
    '.section, .project-card, .skill-card'
);

revealElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


// Navbar appearance when scrolling

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// Current year in footer

const footerText = document.querySelector('footer p');

if (footerText) {
    footerText.textContent =
        `Designed & developed by Sofia Saldumbide · ${new Date().getFullYear()}`;
}
