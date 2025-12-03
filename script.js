// Typewriter effect for hero role
const roles = [
  "Cyber Security Placement Seeker",
  "Computer Science Undergraduate",
  "Content Creator & Tech Blogger",
  "Aspiring Junior Information Security Analyst"
];

let roleIndex = 0;
let charIndex = 0;
const typewriterEl = document.getElementById("typewriter");

function type() {
  const current = roles[roleIndex];
  const visible = current.slice(0, charIndex);
  typewriterEl.textContent = visible;

  if (charIndex < current.length) {
    charIndex++;
    setTimeout(type, 70);
  } else {
    setTimeout(erase, 1600);
  }
}

function erase() {
  const current = roles[roleIndex];
  const visible = current.slice(0, charIndex);
  typewriterEl.textContent = visible;

  if (charIndex > 0) {
    charIndex--;
    setTimeout(erase, 40);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, 400);
  }
}

if (typewriterEl) {
  type();
}

// Reveal on scroll using IntersectionObserver
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  // Fallback for older browsers
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Parallax effect on cyber-orbit
const orbit = document.querySelector(".parallax");
if (orbit) {
  window.addEventListener("mousemove", (e) => {
    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;
    orbit.style.transform = `translate(${x}px, ${y}px)`;
  });
}

// Dynamic year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
