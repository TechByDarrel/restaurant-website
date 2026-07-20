// ===============================
// Sticky Navigation
// ===============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

});
// ======================================
// Mobile Navigation
// ======================================

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

navToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const icon = navToggle.querySelector("i");

    if (navMenu.classList.contains("active")) {

        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    }

});

// Close menu when a link is clicked

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        const icon = navToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});
// ======================================
// Active Navigation on Scroll
// ======================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }

    });

});
// ======================================
// Back To Top Button
// ======================================

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});
// ======================================
// Scroll Reveal Animations
// ======================================

const sr = ScrollReveal({

    origin: "bottom",
    distance: "60px",
    duration: 1200,
    delay: 200,
    reset: false

});

sr.reveal(".hero-content");
sr.reveal(".hero-image", { origin: "right" });

sr.reveal(".about-content", { origin: "left" });
sr.reveal(".about-images", { origin: "right" });

sr.reveal(".dish-card", {
    interval: 200
});

sr.reveal(".gallery-item", {
    interval: 150
});

sr.reveal(".testimonial-card", {
    interval: 200
});

sr.reveal(".reservation-content", {
    origin: "left"
});

sr.reveal(".reservation-form", {
    origin: "right"
});

sr.reveal(".contact-card", {
    interval: 200
});

sr.reveal(".footer-container");
// ======================================
// Gallery Lightbox
// ======================================

const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const closeLightbox = document.querySelector(".close-lightbox");

galleryItems.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.classList.add("active");

        lightboxImage.src = image.src;

        lightboxImage.alt = image.alt;

    });

});

closeLightbox.addEventListener("click", () => {

    lightbox.classList.remove("active");

});

lightbox.addEventListener("click", (e) => {

    if(e.target === lightbox){

        lightbox.classList.remove("active");

    }

});

document.addEventListener("keydown", (e) => {

    if(e.key === "Escape"){

        lightbox.classList.remove("active");

    }

});
// ======================================
// Reservation Form Validation
// ======================================

const reservationForm = document.getElementById("reservationForm");
const formMessage = document.querySelector(".form-message");

reservationForm.addEventListener("submit", function(e){

    e.preventDefault();

    const formData = new FormData(this);

    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const date = formData.get("date");
    const time = formData.get("time");
    const guests = formData.get("guests");

    if(!fullName || !email || !phone || !date || !time || !guests){

        formMessage.style.color = "#ff4d4d";

        formMessage.textContent = "Please complete all required fields.";

        return;

    }

    formMessage.style.color = "#4CAF50";

    formMessage.textContent =
        "🎉 Reservation request submitted successfully!";

    this.reset();

});