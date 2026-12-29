
/* =========================================
   SWASTIK PAT TNAIK - PORTFOLIO JAVASCRIPT
========================================= */

// Update footer year automatically
const footer = document.querySelector(".footer p");

if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} Swastik Pattnaik. Built with passion and code.`;
}


// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// Scroll reveal animation
const revealElements = document.querySelectorAll(
    ".about-wrapper, .skill-card, .project-card, .learning-card, .about-info-card"
);

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// Active navigation link on scroll
const sections = document.querySelectorAll(
    "#home, #about, #skills, #projects, #learning, #contact"
);

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

});


// Console welcome message
console.log(
    "%cWelcome to Swastik Pattnaik's Portfolio!",
    "color: #39D5FF; font-size: 18px; font-weight: bold;"
);

console.log(
    "%cCode • Learn • Build • Repeat",
    "color: #2589FF; font-size: 13px;"
);
