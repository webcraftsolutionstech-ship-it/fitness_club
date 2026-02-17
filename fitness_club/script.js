
// CUSTOM CURSOR
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animateCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(2.5)'; ring.style.borderColor = 'rgba(255,69,0,0.9)'; });
  el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; ring.style.borderColor = 'rgba(255,69,0,0.5)'; });
});

// PARTICLES
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });

const particles = [];
for (let i = 0; i < 60; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    r: Math.random() * 1.5 + 0.3,
    alpha: Math.random() * 0.4 + 0.05,
    color: Math.random() > 0.6 ? '#FF4500' : '#FFD700'
  });
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.fill();
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;
    if (p.y < 0) p.y = canvas.height;
    if (p.y > canvas.height) p.y = 0;
  });
  ctx.globalAlpha = 1;

  // Draw subtle connecting lines
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = 'rgba(255,69,0,' + (0.05 * (1 - dist / 120)) + ')';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

// INTERSECTION OBSERVER
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // progress bars
      e.target.querySelectorAll && e.target.querySelectorAll('.progress-bar').forEach(bar => {
        setTimeout(() => bar.classList.add('animated'), 400);
      });
      // ring
      const ringFill = e.target.querySelector && e.target.querySelector('.ring-fill');
      if (ringFill) {
        setTimeout(() => {
          ringFill.classList.add('animated');
          // animate number
          let start = 0;
          const target = 14;
          const dur = 2000;
          const step = (timestamp) => {
            if (!start) start = timestamp;
            const prog = Math.min((timestamp - start) / dur, 1);
            document.getElementById('ringNum').textContent = Math.round(prog * target);
            if (prog < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }, 300);
      }
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up, .why-card, .stat-item, .transform-text, .transform-visual').forEach(el => observer.observe(el));

// CAROUSEL
const track = document.getElementById('reviewTrack');
let current = 0;
function getVisible() {
  return window.innerWidth <= 900 ? 1 : 3;
}
function getCardWidth() {
  const card = track.querySelector('.review-card');
  return card.offsetWidth + 24;
}
function updateCarousel() {
  const visible = getVisible();
  const max = track.children.length - visible;
  current = Math.max(0, Math.min(current, max));
  const offset = current * getCardWidth();
  track.style.transform = `translateX(-${offset}px)`;
}
document.getElementById('nextBtn').addEventListener('click', () => { current++; updateCarousel(); });
document.getElementById('prevBtn').addEventListener('click', () => { current--; updateCarousel(); });

// Auto advance carousel
setInterval(() => { current++; updateCarousel(); }, 4000);

window.addEventListener('resize', updateCarousel);

// STAGGER stat items
setTimeout(() => {
  document.querySelectorAll('.stat-item').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 150);
  });
}, 500);
