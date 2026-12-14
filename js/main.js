/* =========================================================
   Patrick.dev — Interações
   ========================================================= */

/* ---------- 1. Alternância de tema (claro / escuro) ---------- */
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  });
}

/* ---------- 2. Menu mobile (hambúrguer) ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  });

  // fecha ao clicar em um link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- 3. Reveal on scroll ---------- */
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));

/* ---------- 4. Barra de progresso + sombra do header ---------- */
const header = document.querySelector(".header");
const progress = document.getElementById("scrollProgress");
const sections = document.querySelectorAll("section[id]");
const menuLinks = document.querySelectorAll(".nav-links a");

function onScroll() {
  const scrollTop = window.scrollY;

  // barra de progresso
  if (progress) {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? (scrollTop / h) * 100 : 0) + "%";
  }

  // sombra do header
  if (header) {
    header.style.boxShadow =
      scrollTop > 30 ? "0 10px 30px rgba(0,0,0,.25)" : "none";
  }

  // link ativo (bug do espaço corrigido)
  let current = "";
  sections.forEach((section) => {
    if (scrollTop >= section.offsetTop - 120) {
      current = section.getAttribute("id");
    }
  });

  menuLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- 5. Spotlight nos cards (bug do espaço corrigido) ---------- */
document.querySelectorAll(".card, .case-card, .stat-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - rect.left}px`);
    card.style.setProperty("--y", `${e.clientY - rect.top}px`);
  });
});

/* ---------- 6. Pulso animado do dashboard ---------- */
const lines = document.querySelectorAll(".line");

setInterval(() => {
  lines.forEach((line) => {
    line.style.width = `${Math.floor(Math.random() * 40) + 60}%`;
  });
}, 2500);

/* ---------- 7. Abas da Trajetória ---------- */
const tabBtns = document.querySelectorAll(".tab-btn");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;

    tabBtns.forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", String(on));
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === "tab-" + target);
    });
  });
});

/* ---------- 8. Contador de visitas (serviço externo gratuito) ---------- */
(function () {
  const box = document.getElementById("visits");
  const out = document.getElementById("visitsCount");
  if (!box || !out) return;

  // Abacus: contador gratuito, sem cadastro, com CORS. 1 "hit" por carregamento.
  fetch("https://abacus.jasoncameron.dev/hit/patrick-dev-portfolio/home")
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((d) => {
      const n = d && (d.value ?? d.count);
      if (typeof n !== "number") return Promise.reject();
      out.textContent = n.toLocaleString("pt-BR");
      box.hidden = false;
    })
    .catch(() => {
      /* serviço fora do ar: mantém o rodapé limpo */
    });
})();

/* ---------- 9. Brincadeira no console ---------- */
console.log(
  "%c Patrick Lima %c Sistemas • IA • Automação ",
  "background:#d9b872;color:#1a1308;padding:4px 8px;border-radius:3px 0 0 3px;font-weight:bold",
  "background:#1a1308;color:#d9b872;padding:4px 8px;border-radius:0 3px 3px 0"
);
console.log(
  "%cEi, dev curioso(a)! 👀 Inspecionando o código? Respeito. 🤝",
  "color:#d9b872;font-size:13px"
);
console.log(
  "%cDigite %cpatrick()%c aqui no console pra uma surpresa…",
  "color:#9a9388", "color:#e8c874;font-weight:bold", "color:#9a9388"
);

window.patrick = function () {
  console.log(
    "%c🚀 Bora construir algo juntos?",
    "font-size:16px;font-weight:bold;color:#d9b872"
  );
  console.log("📱 WhatsApp : https://wa.me/5561985828533");
  console.log("💼 LinkedIn : https://www.linkedin.com/in/patrick-ferreira-lima/");
  console.log("📧 E-mail   : patrick.almeida.lima@gmail.com");
  console.log(
    "%cP.S.: se você leu até aqui, já tá contratado pra tomar um café. ☕",
    "color:#10b981"
  );
  return "😎";
};
