const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => observer.observe(item));

document.querySelectorAll('.toggle-poem').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.poem-card');
    card.classList.toggle('open');
    button.textContent = card.classList.contains('open') ? 'Свернуть' : 'Читать';
  });
});

const canvas = document.getElementById('butterfly-canvas');
const ctx = canvas.getContext('2d');
const butterflies = Array.from({ length: 14 }, (_, i) => ({
  x: Math.random() * window.innerWidth,
  y: Math.random() * window.innerHeight,
  vx: (Math.random() - 0.5) * 0.7,
  vy: (Math.random() - 0.5) * 0.7,
  size: 8 + Math.random() * 8,
  phase: i * 0.6,
  trail: []
}));

const resize = () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
};

const drawButterfly = (b, t) => {
  const flap = Math.sin(t * 0.015 + b.phase) * 0.5;
  const wing = b.size * (1 + flap * 0.4);

  ctx.beginPath();
  ctx.fillStyle = 'rgba(160, 108, 255, 0.78)';
  ctx.ellipse(b.x - wing * 0.3, b.y, wing * 0.55, b.size * 0.42, -0.4, 0, Math.PI * 2);
  ctx.ellipse(b.x + wing * 0.3, b.y, wing * 0.55, b.size * 0.42, 0.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.strokeStyle = 'rgba(233, 214, 255, 0.65)';
  ctx.lineWidth = 1.2;
  ctx.moveTo(b.x, b.y - b.size * 0.55);
  ctx.lineTo(b.x, b.y + b.size * 0.55);
  ctx.stroke();
};

const animate = (t = 0) => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  butterflies.forEach((b) => {
    b.x += b.vx + Math.cos((t + b.phase * 100) * 0.002) * 0.15;
    b.y += b.vy + Math.sin((t + b.phase * 100) * 0.0022) * 0.15;

    if (b.x < -30) b.x = canvas.width + 20;
    if (b.x > canvas.width + 30) b.x = -20;
    if (b.y < -30) b.y = canvas.height + 20;
    if (b.y > canvas.height + 30) b.y = -20;

    b.trail.push({ x: b.x, y: b.y });
    if (b.trail.length > 12) b.trail.shift();

    b.trail.forEach((point, index) => {
      const alpha = index / b.trail.length;
      ctx.beginPath();
      ctx.fillStyle = `rgba(165, 107, 255, ${alpha * 0.24})`;
      ctx.arc(point.x, point.y, 1.8 + alpha * 1.8, 0, Math.PI * 2);
      ctx.fill();
    });

    drawButterfly(b, t);
  });

  requestAnimationFrame(animate);
};

resize();
window.addEventListener('resize', resize);
window.addEventListener('scroll', () => {
  const depth = window.scrollY * 0.04;
  butterflies.forEach((b, i) => {
    b.y += Math.sin((depth + i) * 0.2) * 0.15;
  });
});
animate();
