/* -------------------------------------------------------
   MARYAM K A — PORTFOLIO INTERACTIONS
   Vanilla JavaScript, kept intentionally beginner-friendly.
-------------------------------------------------------- */

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Active navigation item based on the section in view
const pageSections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
pageSections.forEach((section) => sectionObserver.observe(section));

// Reveal elements as the visitor scrolls down
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

// Simple typing animation in the hero heading
const typedText = document.getElementById("typedText");
const phrases = ["BCA 1st-Year Student", "Curious Learner", "Future Problem Solver"];
let phraseIndex = 0;
let characterIndex = phrases[0].length;
let deleting = true;

function typeRole() {
  const currentPhrase = phrases[phraseIndex];

  if (deleting) {
    characterIndex--;
    typedText.textContent = currentPhrase.substring(0, characterIndex);
  } else {
    characterIndex++;
    typedText.textContent = currentPhrase.substring(0, characterIndex);
  }

  let delay = deleting ? 45 : 85;
  if (!deleting && characterIndex === currentPhrase.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 350;
  }
  setTimeout(typeRole, delay);
}
setTimeout(typeRole, 1800);

// Light / dark theme toggle. The selected theme stays while this page is open.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
});

// Back-to-top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Certificate preview modal. Replace the placeholder text with a real link/image when ready.
const certificateModal = document.getElementById("certificateModal");
const modalText = document.getElementById("modalText");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".certificate-button").forEach((button) => {
  button.addEventListener("click", () => {
    modalText.textContent = button.dataset.certificate;
    certificateModal.hidden = false;
    modalClose.focus();
  });
});

function closeCertificateModal() {
  certificateModal.hidden = true;
}
modalClose.addEventListener("click", closeCertificateModal);
certificateModal.querySelectorAll("[data-close-modal]").forEach((item) => {
  item.addEventListener("click", closeCertificateModal);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCertificateModal();
});

// Contact form validation. No message is sent because there is no backend.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    showFormMessage("Please complete all fields before continuing.", "error");
  } else if (!emailPattern.test(email)) {
    showFormMessage("Please enter a valid email address.", "error");
  } else {
    showFormMessage("Looks good! This demo does not send messages. Add a backend or form service to receive submissions.", "success");
  }
});

function showFormMessage(message, status) {
  formFeedback.textContent = message;
  formFeedback.className = `form-feedback ${status}`;
}

// Automatically display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();
