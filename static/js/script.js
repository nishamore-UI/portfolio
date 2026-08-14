// ===== PREMIUM IMAGE SLIDER =====

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;
let autoSlide;

function showSlide(index){

    slides.forEach(slide=>slide.classList.remove("active"));
    dots.forEach(dot=>dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    currentSlide=index;
}

window.goToSlide=function(index){
    showSlide(index);
}

function nextSlide(){

    currentSlide++;

    if(currentSlide>=slides.length){
        currentSlide=0;
    }

    showSlide(currentSlide);
}

function previousSlide(){

    currentSlide--;

    if(currentSlide<0){
        currentSlide=slides.length-1;
    }

    showSlide(currentSlide);
}

function startSlider(){

    autoSlide=setInterval(nextSlide,3000);

}

function stopSlider(){

    clearInterval(autoSlide);


}

// ===== TYPING EFFECT =====

const text = "Python Backend Developer";
const typingText = document.getElementById("typing-text");

let i = 0;

function typeEffect() {
    if (!typingText) return;

    if (i < text.length) {
        typingText.innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 80);
    }
}


// ===== SCROLL REVEAL =====


const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

reveals.forEach(section => {
    observer.observe(section);
});

window.addEventListener("DOMContentLoaded", () => {

    showSlide(0);
    startSlider();

    const slider = document.querySelector(".slider");
    const nextBtn = document.querySelector(".next");
    const prevBtn = document.querySelector(".prev");

    if (slider) {
        slider.addEventListener("mouseenter", stopSlider);
        slider.addEventListener("mouseleave", startSlider);
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", previousSlide);
    }

    typeEffect();
});


const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");

    navLinks.classList.toggle("active");

});

// ===== ACTIVE NAVIGATION (Intersection Observer) =====

const navItems = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {
                    link.classList.remove("active");
                });

                const activeLink = document.querySelector(
                    `.nav-links a[href="#${entry.target.id}"]`
                );

                if (activeLink) {
                    activeLink.classList.add("active");
                }

            }

        });

    },

    {
        threshold: 0.45
    }

);


document.querySelectorAll("section").forEach(section => {
    navObserver.observe(section);
});

// Close mobile menu when a link is clicked

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        hamburger.classList.remove("active");

    });

});