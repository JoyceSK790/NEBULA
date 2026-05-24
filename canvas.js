// ======================================
// NEBULA HEALTH — CANVAS ANIMATION
// Particle nebula background effect
// ======================================

(function() {
  const canvas = document.getElementById('nebulaCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animFrame;
  let particles = [];
  let mouse = { x: -1000, y: -1000 };

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.opacity = Math.random() * 0.6 + 0.1;
      this.life = Math.random() * 200 + 100;
      this.maxLife = this.life;
      const colors = ['#00f5d4', '#7b2ff7', '#0066ff', '#ffffff', '#00b0ff'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life--;
      // Mouse repulsion
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        this.x += (dx / dist) * 1.2;
        this.y += (dy / dist) * 1.2;
      }
      if (this.life <= 0 || this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }
    draw() {
      const alpha = (this.life / this.maxLife) * this.opacity;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Draw nebula clouds
  function drawNebulaClouds(t) {
    const clouds = [
      { x: 0.7, y: 0.3, r: 280, c1: 'rgba(123,47,247,0.06)', c2: 'rgba(0,102,255,0.03)' },
      { x: 0.85, y: 0.7, r: 200, c1: 'rgba(0,245,212,0.05)', c2: 'rgba(0,180,255,0.02)' },
      { x: 0.5, y: 0.5, r: 350, c1: 'rgba(123,47,247,0.04)', c2: 'transparent' }
    ];
    clouds.forEach(cloud => {
      const cx = canvas.width * cloud.x + Math.sin(t * 0.0003 + cloud.x) * 30;
      const cy = canvas.height * cloud.y + Math.cos(t * 0.0002 + cloud.y) * 20;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cloud.r);
      grad.addColorStop(0, cloud.c1);
      grad.addColorStop(1, cloud.c2);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, cloud.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // Draw connection lines between nearby particles
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / 80) * 0.12;
          ctx.strokeStyle = '#00f5d4';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  let t = 0;
  function animate() {
    animFrame = requestAnimationFrame(animate);
    t++;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawNebulaClouds(t);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
  }

  function init() {
    resize();
    particles = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 6000), 150);
    for (let i = 0; i < count; i++) particles.push(new Particle());
    if (animFrame) cancelAnimationFrame(animFrame);
    animate();
  }

  window.addEventListener('resize', () => { resize(); init(); });
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.addEventListener('mouseleave', () => { mouse.x = -1000; mouse.y = -1000; });

  // Start after preloader
  setTimeout(init, 1200);
})();