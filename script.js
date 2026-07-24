// =============================
// Typing Animation
// =============================

const typing = document.getElementById("typing");

const words = [
    "BBA Student",
    "Assistant Pharmacist",
    "Business Enthusiast",
    "Healthcare Professional"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

    }

    setTimeout(typeEffect, deleting ? 60 : 120);

}

typeEffect();


// =============================
// Sticky Navbar Shadow
// =============================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";
        header.style.background = "#ffffff";

    } else {

        header.style.boxShadow = "none";
        header.style.background = "rgba(255,255,255,.92)";

    }

});


// =============================
// Mobile Menu
// =============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

});


// =============================
// Close Menu After Click
// =============================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

    });

});


// =============================
// Active Navigation
// =============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// =============================
// Smooth Button Effect
// =============================

document.querySelectorAll("a").forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        if (this.getAttribute("href").startsWith("#")) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

    });

});


// =============================
// Fade-in Animation
// =============================

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

});

document.querySelectorAll(".timeline-box,.skill-card,.hobby-card,.info-box").forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = ".7s";

    observer.observe(el);

});
// ============================
// Dark Mode
// ============================

const themeBtn = document.querySelector(".theme-toggle");

themeBtn.addEventListener("click", () => {

document.body.classList.toggle("dark");

const icon = themeBtn.querySelector("i");

if(document.body.classList.contains("dark")){

icon.classList.remove("fa-moon");

icon.classList.add("fa-sun");

localStorage.setItem("theme","dark");

}else{

icon.classList.remove("fa-sun");

icon.classList.add("fa-moon");

localStorage.setItem("theme","light");

}

});

if(localStorage.getItem("theme")=="dark"){

document.body.classList.add("dark");

themeBtn.querySelector("i").classList.remove("fa-moon");

themeBtn.querySelector("i").classList.add("fa-sun");

}
