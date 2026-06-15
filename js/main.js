// Reveal Animation

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => {
  observer.observe(element);
});

// Header Shadow on Scroll

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    header.style.boxShadow =
      "0 10px 30px rgba(0,0,0,.25)";
  } else {
    header.style.boxShadow = "none";
  }
});

// Smooth Active Menu

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;


    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }


  });

  navLinks.forEach((link) => {
    link.classList.remove("active");


    const href = link.getAttribute("href");

    if (href === `#${currentSection} `) {
      link.classList.add("active");
    }


  });
});

// Spotlight Effect

const cards = document.querySelectorAll(
  ".card, .case-card, .stat-card"
);

cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();


    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--x", `${x} px`);
    card.style.setProperty("--y", `${y} px`);


  });
});

// Typing Effect Hero

const badge = document.querySelector(".badge");

if (badge) {
  const originalText = badge.textContent;

  badge.textContent = "";

  let i = 0;

  const typing = setInterval(() => {
    badge.textContent += originalText[i];


    i++;

    if (i >= originalText.length) {
      clearInterval(typing);
    }


  }, 40);
}

// Dashboard Pulse Animation

const lines = document.querySelectorAll(".line");

setInterval(() => {
  lines.forEach((line) => {
    const randomWidth =
      Math.floor(Math.random() * 40) + 60;


    line.style.width = `${randomWidth}% `;


  });
}, 2500);

// CTA Button Hover Glow

const buttons = document.querySelectorAll(
  ".btn-primary"
);

buttons.forEach((button) => {
  button.addEventListener("mouseenter", () => {
    button.style.boxShadow =
      "0 0 30px rgba(59,130,246,.45)";
  });

  button.addEventListener("mouseleave", () => {
    button.style.boxShadow = "none";
  });
});

// Console Signature

console.log(`
╔════════════════╗
║----Patrick Ferreira Lima----║
║-Sistemas • IA • Automação║
║---------Está perdido?--------║
║-----Achou o cara certo!-----║
╚════════════════╝`);
