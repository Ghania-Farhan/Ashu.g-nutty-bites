const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;

function nextSlide() {
    // Move current slide to the left
    slides[currentSlide].style.transform = "translateX(-100%)";
    slides[currentSlide].classList.remove("active");

    // Move to next slide
    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    // Put next slide on the right first
    slides[currentSlide].style.transition = "none";
    slides[currentSlide].style.transform = "translateX(100%)";

    // Force browser to register the position
    slides[currentSlide].offsetHeight;

    // Animate next slide into the screen
    slides[currentSlide].style.transition = "transform 1s ease-in-out";
    slides[currentSlide].classList.add("active");
    slides[currentSlide].style.transform = "translateX(0)";

    // Update dots
    dots.forEach(dot => dot.classList.remove("active"));
    dots[currentSlide].classList.add("active");
}

// Change slide every 4 seconds
setInterval(nextSlide, 4000);