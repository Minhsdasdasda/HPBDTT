/**
 * fireworks.js — Chinese-style fireworks bursts
 */

(function () {
  const canvas = document.getElementById('firework-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H;
  let particles = [];
  let running   = false;
  let frame;
  let nextBurst  = 0;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  /* Red/gold Chinese palette */
  const COLORS = [
    '#ff4500','#ff6030','#ffd700','#ff8c00',
    '#ff3030','#ffe44d','#ff6600','#ffc107',
    '#ff1744','#ffeb3b','#e91e63','#ff9800',
  ];

  function burst(bx, by) {
    const count = 60 + Math.floor(Math.random() * 50);
    const col   = COLORS[Math.floor(Math.random() * COLORS.length)];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 2 + Math.random() * 5;
      particles.push({
        x: bx, y: by,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        alpha: 1,
        color: col,
        size: 2 + Math.random() * 2.5,
        trail: [],
        gravity: 0.07 + Math.random() * 0.05,
        decay: 0.012 + Math.random() * 0.012,
      });
    }
    /* Star center flash */
    particles.push({
      x: bx, y: by,
      vx: 0, vy: 0,
      alpha: 1,
      color: '#fff',
      size: 12,
      trail: [],
      gravity: 0,
      decay: 0.06,
    });
  }

  function scheduleBurst() {
    if (!running) return;
    const delay = 1800 + Math.random() * 3200;
    nextBurst = setTimeout(() => {
      burst(
        W * (0.1 + Math.random() * 0.8),
        H * (0.05 + Math.random() * 0.45)
      );
      scheduleBurst();
    }, delay);
  }

  function tick() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.trail.push({ x: p.x, y: p.y, a: p.alpha });
      if (p.trail.length > 5) p.trail.shift();

      p.vx *= 0.97;
      p.vy += p.gravity;
      p.x  += p.vx;
      p.y  += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0) { particles.splice(i, 1); continue; }

      /* trail */
      p.trail.forEach((t, ti) => {
        const ta = t.a * (ti / p.trail.length) * 0.4;
        ctx.globalAlpha = ta;
        ctx.fillStyle   = p.color;
        ctx.beginPath();
        ctx.arc(t.x, t.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      });

      /* particle */
      ctx.globalAlpha = p.alpha;
      const pg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
      pg.addColorStop(0,   p.color);
      pg.addColorStop(0.5, p.color);
      pg.addColorStop(1,   'rgba(0,0,0,0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    frame = requestAnimationFrame(tick);
  }

  window.FireworkShow = {
    start() {
      if (running) return;
      running = true;
      /* First burst immediately */
      burst(W * 0.25, H * 0.3);
      burst(W * 0.75, H * 0.25);
      scheduleBurst();
      frame = requestAnimationFrame(tick);
    },
    stop() {
      running = false;
      clearTimeout(nextBurst);
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, W, H);
      particles = [];
    }
  };
})();
