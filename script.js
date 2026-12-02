document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle (dark / light)
const toggleBtn = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
  toggleBtn.textContent = "☾";
}

toggleBtn.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  toggleBtn.textContent = isLight ? "☾" : "☀";
  localStorage.setItem("theme", isLight ? "light" : "dark");
});

// Typing animation for hero subtitle
const roles = [
  "Full Stack Developer",
  "React & React Native Engineer",
  "NestJS & TypeScript Builder",
  "Web & Mobile Architect"
];
const typedEl = document.getElementById("typed-role");
let roleIndex = 0;
let charIndex = roles[0].length;
let isDeleting = true;

function typeLoop() {
  const current = roles[roleIndex];
  if (isDeleting) {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeLoop, 320);
      return;
    }
    setTimeout(typeLoop, 40);
  } else {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    setTimeout(typeLoop, 70);
  }
}

setTimeout(typeLoop, 1800);

// Cursor spotlight glow on cards
document.querySelectorAll(".spotlight-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

// Click-to-expand project cards
const projectCards = document.querySelectorAll(".project-card");
projectCards.forEach((card) => {
  const toggleCard = () => {
    const isOpen = card.classList.toggle("is-open");
    card.setAttribute("aria-expanded", String(isOpen));
    const hint = card.querySelector(".expand-hint");
    if (hint) {
      hint.innerHTML = isOpen
        ? 'Hide details <i class="chevron">&#9662;</i>'
        : 'Click for details <i class="chevron">&#9662;</i>';
    }
  };

  card.addEventListener("click", toggleCard);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCard();
    }
  });
});

// Project category filter
const filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    projectCards.forEach((card) => {
      const cats = (card.dataset.category || "").split(" ");
      const show = filter === "all" || cats.includes(filter);
      card.classList.toggle("is-hidden", !show);
      if (show) {
        card.classList.add("is-visible");
      }
    });
  });
});

// Scroll reveal with staggered delays inside grids
const revealTargets = document.querySelectorAll(".section .card, .section-header, .section-header-row");
revealTargets.forEach((el) => {
  el.classList.add("reveal");
  const parent = el.parentElement;
  if (parent && (parent.classList.contains("skills-grid") || parent.classList.contains("projects-grid"))) {
    const idx = Array.from(parent.children).indexOf(el);
    el.style.setProperty("--reveal-delay", `${(idx % 3) * 80}ms`);
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealTargets.forEach((el) => observer.observe(el));

// Scroll progress bar & active nav link
const progressBar = document.getElementById("scroll-progress");
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const sections = Array.from(navLinks)
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${pct}%`;

    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 120) {
        currentId = `#${sec.id}`;
      }
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === currentId);
    });
  },
  { passive: true }
);
