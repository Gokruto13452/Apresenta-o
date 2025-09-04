// 🎴 Animação dos cards
const cards = document.querySelectorAll('.card');
window.addEventListener('scroll', () => {
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      card.classList.add('show');
    }
  });
});

// 🌗 Botão Dark/Light Mode
const btnToggle = document.createElement("button");
btnToggle.classList.add("toggle-mode");
btnToggle.textContent = "🌗 Modo";
document.body.appendChild(btnToggle);

// Salvar preferência no localStorage
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
}

btnToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  if (document.body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
});

// 🎨 Efeito Parallax no background (mais suave)
window.addEventListener('scroll', () => {
  const scroll = window.scrollY / 500; // antes era /200
  document.body.style.backgroundPosition = `center ${scroll * 30}px`;
});

// ✨ Partículas no fundo
const canvas = document.createElement("canvas");
canvas.id = "particles";
document.body.appendChild(canvas);
const ctx = canvas.getContext("2d");

let particles = [];
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// Criação inicial das partículas
function initParticles() {
  particles = [];
  for (let i = 0; i < 40; i++) { // antes 60
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 1, // menor tamanho
      dx: (Math.random() - 0.5) * 0.2, // mais lento
      dy: (Math.random() - 0.5) * 0.2
    });
  }
}
initParticles();

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    p.x += p.dx;
    p.y += p.dy;

    // Rebote
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// 📊 Animação das barras de progresso
document.addEventListener("DOMContentLoaded", () => {
  const progressBars = document.querySelectorAll(".progress");

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const value = bar.getAttribute("data-progress");
        bar.style.width = value + "%";
        observer.unobserve(bar); // anima só 1 vez
      }
    });
  }, { threshold: 0.5 });

  progressBars.forEach(bar => observer.observe(bar));
});
