const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

const words = ["technology", "engineering", "creative ideas", "collaboration"];
const typed = document.getElementById("typed-word");
let wordIndex = 0, charIndex = 0, deleting = false;
function typeEffect() {
  if (!typed) return;
  const word = words[wordIndex];
  typed.textContent = word.substring(0, charIndex);
  if (!deleting && charIndex < word.length) { charIndex++; setTimeout(typeEffect, 95); }
  else if (!deleting) { deleting = true; setTimeout(typeEffect, 1250); }
  else if (charIndex > 0) { charIndex--; setTimeout(typeEffect, 45); }
  else { deleting = false; wordIndex = (wordIndex + 1) % words.length; setTimeout(typeEffect, 250); }
}
typeEffect();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".section-heading, .about-grid, .timeline-entry, .experience-card, .project-card, .skill-group, .contact-panel").forEach(el => {
  el.classList.add("reveal");
  observer.observe(el);
});
document.getElementById("year").textContent = new Date().getFullYear();