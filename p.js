
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "🌙";
    } else {
        themeBtn.textContent = "☀️";
    }

});


const typing = document.getElementById("typing");

const words = [
    "BSc IT Student"
];

let wordIndex = 0;

setInterval(function() {

    wordIndex++;

    if (wordIndex >= words.length) {
        wordIndex = 0;
    }

    typing.textContent = words[wordIndex];

}, 2500);




const menuBtn = document.getElementById("menuBtn");

const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }

});


// Close menu after clicking a link

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});




const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function(section) {

    section.classList.add("reveal");

    observer.observe(section);

});



const topBtn = document.createElement("button");

topBtn.id = "topBtn";

topBtn.textContent = "↑";

topBtn.setAttribute("aria-label", "Back to top");

document.body.appendChild(topBtn);




window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});




topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});




console.log("Welcome to Kavipriya's Portfolio!");
console.log("JavaScript connected successfully!");