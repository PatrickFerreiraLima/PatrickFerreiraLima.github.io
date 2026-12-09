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

/* ---------- 8. Fundo animado: rede neural / fluxo de dados ---------- */
(function () {
  const canvas = document.getElementById("bgCanvas");
  if (!canvas) return;

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = canvas.getContext("2d");
  let w, h, points, raf;

  function colors() {
    const s = getComputedStyle(root);
    return {
      dot: (s.getPropertyValue("--primary") || "#3b82f6").trim(),
      line: (s.getPropertyValue("--accent") || "#8b5cf6").trim(),
    };
  }
  let palette = colors();

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    // densidade proporcional à tela (menos partículas no mobile)
    const count = Math.min(90, Math.floor((w * h) / 16000));
    points = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }));
  }

  function hexToRgb(hex) {
    const m = hex.replace("#", "");
    const n = m.length === 3 ? m.split("").map((c) => c + c).join("") : m;
    const int = parseInt(n, 16);
    return `${(int >> 16) & 255}, ${(int >> 8) & 255}, ${int & 255}`;
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    const dotRgb = hexToRgb(palette.dot);
    const lineRgb = hexToRgb(palette.line);

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      // ponto (um "neurônio")
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dotRgb}, 0.7)`;
      ctx.fill();

      // conexões = sinais fluindo entre eles
      for (let j = i + 1; j < points.length; j++) {
        const q = points[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${0.18 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);

  if (reduce) {
    // sem movimento: desenha um quadro estático
    frame();
    cancelAnimationFrame(raf);
  } else {
    frame();
  }

  // acompanha a troca de tema
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      setTimeout(() => (palette = colors()), 50);
    });
  }
})();

/* ---------- 9. Contador de visitas (serviço externo gratuito) ---------- */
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

/* ---------- 10. Brincadeira no console ---------- */
console.log(
  "%c Patrick Ferreira Lima %c Sistemas • IA • Automação ",
  "background:#3b82f6;color:#fff;padding:4px 8px;border-radius:6px 0 0 6px;font-weight:bold",
  "background:#8b5cf6;color:#fff;padding:4px 8px;border-radius:0 6px 6px 0"
);
console.log(
  "%cEi, dev curioso(a)! 👀 Inspecionando o código? Respeito. 🤝",
  "color:#60a5fa;font-size:13px"
);
console.log(
  "%cDigite %cpatrick()%c aqui no console pra uma surpresa…",
  "color:#94a3b8", "color:#8b5cf6;font-weight:bold", "color:#94a3b8"
);

window.patrick = function () {
  console.log(
    "%c🚀 Bora construir algo juntos?",
    "font-size:16px;font-weight:bold;color:#3b82f6"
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
