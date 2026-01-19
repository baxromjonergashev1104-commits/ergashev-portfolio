// 1) Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 2) Mobile menu
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// 3) Active nav link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

function setActiveLink() {
  let currentId = "home";

  sections.forEach((sec) => {
    const top = sec.offsetTop - 90;
    const bottom = top + sec.offsetHeight;

    if (window.scrollY >= top && window.scrollY < bottom) {
      currentId = sec.getAttribute("id");
    }
  });

  navLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
  });
}

window.addEventListener("scroll", setActiveLink);
setActiveLink();

// 4) Projects filter (kept)
const projectFilter = document.getElementById("projectFilter");
const projectCards = document.querySelectorAll(".project-card");

projectFilter.addEventListener("change", () => {
  const value = projectFilter.value;

  projectCards.forEach((card) => {
    const type = card.getAttribute("data-type");
    const show = value === "all" || value === type;
    card.style.display = show ? "block" : "none";
  });
});

// 5) Contact form (demo)
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !message) {
    formMsg.textContent = "Please enter your name and message.";
    return;
  }

  formMsg.textContent = "Message received (demo). Thank you!";
  contactForm.reset();
});
