"use strict";

function setupCarousel(carousel) {
    const track = carousel.querySelector(".carousel-track, .review-track");
    const slides = carousel.querySelectorAll(".work-slide, .review-card");
    const status = carousel.querySelector(".carousel-status");
    const buttons = carousel.querySelectorAll(".carousel-button");
    let currentIndex = 0;

    function showSlide(index) {
        currentIndex = (index + slides.length) % slides.length;
        track.style.transform = `translateX(-${currentIndex * 100}%)`;

        slides.forEach((slide, slideIndex) => {
            slide.classList.toggle("is-active", slideIndex === currentIndex);
        });

        status.textContent = `${currentIndex + 1} / ${slides.length}`;
    }

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const change = button.dataset.direction === "next" ? 1 : -1;
            showSlide(currentIndex + change);
        });
    });
}

document.querySelectorAll("[data-carousel]").forEach(setupCarousel);

const quoteForm = document.querySelector(".quote-form");
const formMessage = document.querySelector(".form-message");

if (quoteForm && formMessage) {
    quoteForm.addEventListener("submit", (event) => {
        event.preventDefault();
        formMessage.textContent = "Thank you — your quote request is ready to be connected to the business inbox.";
        quoteForm.reset();
    });
}
