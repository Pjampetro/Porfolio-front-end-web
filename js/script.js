
// =================================
// MP PRO - MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

let navItems = [];

if (navLinks) {
    navItems = navLinks.querySelectorAll("a");
}

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navItems.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

}



// =================================
// ACTIVE NAVIGATION ON SCROLL
// =================================

const sections = document.querySelectorAll("main section");

function updateActiveLink() {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach((link) => {
        link.classList.remove("active-link");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active-link");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();


// =================================
// SCROLL REVEAL
// =================================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .about-card, .skill-card, .focus-card, .project-card, .timeline-item, .contact-info, .contact-form, .social-card"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});


const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});



// =================================
// CONTACT FORM - FORMSPREE EMAIL DELIVERY
// =================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = contactForm.querySelector(
            'button[type="submit"]'
        );

        // Validate form fields
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {
            showMessage("Please complete all fields.", "error");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            showMessage("Please enter a valid email address.", "error");
            return;
        }

        // Prevent repeated submissions
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            const result = await response.json();

            if (response.ok) {
                showMessage(
                    "Thank you! Your message has been sent successfully.",
                    "success"
                );

                contactForm.reset();

            } else {
                showMessage(
                    result.errors
                        ? result.errors.map(error => error.message).join(" ")
                        : "Something went wrong. Please try again.",
                    "error"
                );
            }

        } catch (error) {
            showMessage(
                "Network error. Please check your internet connection and try again.",
                "error"
            );

        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML = 'Send Message <span>→</span>';
        }
    });

}

function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
}


// =================================
// BACK TO TOP FUNCTIONALITY
// =================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
