// ======================
// MOBILE MENU
// ======================

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// ======================
// NAVBAR SHADOW
// ======================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.background = "rgba(15,15,25,.9)";
        navbar.style.boxShadow = "0 15px 40px rgba(0,0,0,.35)";
    } else {
        navbar.style.background = "rgba(255,255,255,.05)";
        navbar.style.boxShadow = "none";
    }
});

// ======================
// FADE ANIMATION
// ======================

const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll(".card").forEach((card)=>{
    observer.observe(card);
});